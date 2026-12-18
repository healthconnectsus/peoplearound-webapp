-- Peoplearound — 0084 safety: report, block, and agreeing to the rules
--
-- The mobile app needs three things a store will not list it without, and
-- that a place where strangers message each other ought to have anyway:
--   1. reporting any person or anything a person wrote,
--   2. blocking a person, and
--   3. agreeing to the terms (and being an adult) before posting.
-- Blocking lives in row-level security, so the website honors it on the day
-- this is applied without any page knowing about it.
-- Idempotent.

-- ------------------------------------------------------------------ blocks
create table if not exists public.blocks (
  blocker_id uuid not null references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
create index if not exists blocks_blocked_idx on public.blocks (blocked_id);
alter table public.blocks enable row level security;

-- Yours alone: nobody can find out that they were blocked.
drop policy if exists "own blocks" on public.blocks;
create policy "own blocks" on public.blocks for all to authenticated
  using (blocker_id = (select auth.uid()))
  with check (blocker_id = (select auth.uid()));

-- Whom have I blocked? Called as (select my_blocked()) in policies so it is
-- worked out once per query, not once per row.
create or replace function public.my_blocked()
returns uuid[] language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(blocked_id), '{}') from public.blocks where blocker_id = auth.uid();
$$;
revoke all on function public.my_blocked() from public, anon;
grant execute on function public.my_blocked() to authenticated;

-- Is there a block, in either direction, between me and this person? It says
-- only yes, and only from inside a policy or function that then refuses.
create or replace function public.blocked_with_me(p_other uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.blocks
    where (blocker_id = auth.uid() and blocked_id = p_other)
       or (blocker_id = p_other and blocked_id = auth.uid()));
$$;
revoke all on function public.blocked_with_me(uuid) from public, anon;
grant execute on function public.blocked_with_me(uuid) to authenticated;

create or replace function public.conversation_blocked(p_cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.conversation_participants cp
     where cp.conversation_id = p_cid and cp.user_id <> auth.uid()
       and public.blocked_with_me(cp.user_id));
$$;
revoke all on function public.conversation_blocked(uuid) from public, anon;
grant execute on function public.conversation_blocked(uuid) to authenticated;

-- What they wrote disappears for the person who blocked them.
drop policy if exists "not from people I blocked" on public.projects;
create policy "not from people I blocked" on public.projects as restrictive
  for select to authenticated using (owner_id <> all ((select public.my_blocked())::uuid[]));
drop policy if exists "not from people I blocked" on public.offers;
create policy "not from people I blocked" on public.offers as restrictive
  for select to authenticated using (user_id <> all ((select public.my_blocked())::uuid[]));
drop policy if exists "not from people I blocked" on public.project_updates;
create policy "not from people I blocked" on public.project_updates as restrictive
  for select to authenticated using (author_id <> all ((select public.my_blocked())::uuid[]));
drop policy if exists "not from people I blocked" on public.messages;
create policy "not from people I blocked" on public.messages as restrictive
  for select to authenticated using (sender_id <> all ((select public.my_blocked())::uuid[]));

-- And neither can reach the other.
drop policy if exists "no messages across a block" on public.messages;
create policy "no messages across a block" on public.messages as restrictive
  for insert to authenticated with check (not public.conversation_blocked(conversation_id));
drop policy if exists "no joining across a block" on public.memberships;
create policy "no joining across a block" on public.memberships as restrictive
  for insert to authenticated with check (not exists (
    select 1 from public.projects p
     where p.id = project_id and public.blocked_with_me(p.owner_id)));

create or replace function public.refuse_blocked_conversation()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and new.user_id <> auth.uid()
     and public.blocked_with_me(new.user_id) then
    raise exception 'You can''t message this neighbor.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists refuse_blocked_conversation on public.conversation_participants;
create trigger refuse_blocked_conversation before insert on public.conversation_participants
  for each row execute function public.refuse_blocked_conversation();

-- ----------------------------------------------------------------- reports
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles (id) on delete set null,
  kind text not null check (kind in ('person','project','event','offer','update','message','spark')),
  -- What was reported; text because a spark is known by its token.
  target_id text not null check (char_length(target_id) <= 64),
  target_user uuid references public.profiles (id) on delete set null,
  reason text not null check (reason in ('spam','harassment','unsafe','sexual','child_safety','other')),
  note text check (note is null or char_length(note) <= 500),
  -- The words as they were, in case they are edited or deleted afterwards.
  excerpt text check (excerpt is null or char_length(excerpt) <= 600),
  created_at timestamptz not null default now(),
  handled_at timestamptz,
  unique (reporter_id, kind, target_id)
);
create index if not exists reports_open_idx on public.reports (created_at desc) where handled_at is null;
-- No policies: written by the function below, read by admins server-side.
alter table public.reports enable row level security;

create or replace function public.report_content(p_kind text, p_id text, p_reason text, p_note text default null)
returns void language plpgsql volatile security definer set search_path = public as $$
declare
  v_me uuid := auth.uid();
  v_user uuid;
  v_text text;
  v_uuid uuid;
  a record;
begin
  if v_me is null then raise exception 'sign in first' using errcode = '42501'; end if;

  if p_kind = 'spark' then
    select claimed_by, concat_ws(' — ', kit->>'title', kit->>'description')
      into v_user, v_text from public.sparks where token = p_id;
  else
    v_uuid := p_id::uuid;
    case p_kind
      when 'person' then
        select id, concat_ws(' — ', display_name, bio) into v_user, v_text from public.profiles where id = v_uuid;
      when 'project' then
        select owner_id, concat_ws(' — ', title, description) into v_user, v_text from public.projects where id = v_uuid;
      when 'event' then
        select p.owner_id, concat_ws(' — ', e.title, e.description) into v_user, v_text
          from public.events e join public.projects p on p.id = e.project_id where e.id = v_uuid;
      when 'offer' then
        select user_id, concat_ws(' — ', title, description) into v_user, v_text from public.offers where id = v_uuid;
      when 'update' then
        select author_id, body into v_user, v_text from public.project_updates where id = v_uuid;
      when 'message' then
        -- Only someone in the conversation can report a line of it.
        select sender_id, body into v_user, v_text from public.messages
         where id = v_uuid and public.is_participant(conversation_id);
      else raise exception 'unknown kind' using errcode = '22023';
    end case;
  end if;
  if v_text is null then raise exception 'not found' using errcode = 'P0002'; end if;
  if v_user = v_me then raise exception 'that one is yours' using errcode = 'P0001'; end if;

  perform public.assert_rate(v_me, 'report', 20, interval '24 hours');

  insert into public.reports (reporter_id, kind, target_id, target_user, reason, note, excerpt)
  values (v_me, p_kind, p_id, v_user, p_reason, nullif(left(btrim(coalesce(p_note, '')), 500), ''), left(v_text, 600))
  on conflict (reporter_id, kind, target_id) do update
    set reason = excluded.reason, note = excluded.note, created_at = now(), handled_at = null;

  for a in select id from public.profiles where is_admin loop
    perform public.notify(a.id, 'insight', 'A neighbor reported a ' || p_kind || ' (' || replace(p_reason, '_', ' ') || '). Please look today.', '/admin');
  end loop;
end;
$$;
revoke all on function public.report_content(text, text, text, text) from public, anon;
grant execute on function public.report_content(text, text, text, text) to authenticated;

-- ------------------------------------------------------- agreeing to terms
create table if not exists public.terms_acceptances (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  version text not null check (char_length(version) <= 20),
  adult boolean not null check (adult),
  accepted_at timestamptz not null default now()
);
alter table public.terms_acceptances enable row level security;
drop policy if exists "own acceptance" on public.terms_acceptances;
create policy "own acceptance" on public.terms_acceptances for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
