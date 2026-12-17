-- Peoplearound — 0084 safety: report anything, block anyone, delete yourself
--
-- What an app store asks of any app where strangers can talk to each other,
-- and what the people on it deserve anyway:
--
--   1. REPORT any person, project, event, offer, idea or message, with a
--      reason. Reports go to a queue that only admins read (/admin/reports).
--      Nothing is auto-hidden by a report: removal stays a human decision,
--      the same rule as project flags (0019). A report about a child's safety
--      is marked urgent and sorts to the top.
--   2. BLOCK a person. Neither of you can message the other any more (checked
--      in the database, below, so no client can skip it), and the apps stop
--      showing you what they post. Blocking is silent: the blocked person is
--      never told, and cannot read who has blocked them.
--   3. DELETE YOUR ACCOUNT from inside the app. The website already could
--      (profile → Delete my account, via the admin API); the phone has no
--      server of its own, so it calls delete_my_account() below.
--
-- Idempotent. Safe to run twice, and safe to run over an earlier attempt
-- with the same table names.

-- ------------------------------------------------------------------
-- 1. Reports
-- ------------------------------------------------------------------
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles (id) on delete set null,
  target_kind text not null check (
    target_kind in ('person','project','event','offer','idea','message','other')
  ),
  -- Text, not a foreign key: a report must outlive what it reports (the
  -- whole point is that the thing may be deleted), and the kinds live in
  -- different tables.
  target_id text not null check (char_length(target_id) between 1 and 200),
  reason text not null check (
    reason in ('spam','harassment','hate','sexual','child_safety','violence',
               'self_harm','scam','impersonation','other')
  ),
  note text check (note is null or char_length(note) <= 1000),
  -- Where it was sent from, for the admin's context only.
  source text not null default 'web' check (source in ('web','android','ios')),
  status text not null default 'open' check (
    status in ('open','reviewing','actioned','dismissed')
  ),
  admin_note text check (admin_note is null or char_length(admin_note) <= 1000),
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists reports_open_idx
  on public.reports (status, created_at desc);
create index if not exists reports_target_idx
  on public.reports (target_kind, target_id);

alter table public.reports enable row level security;

-- File a report: only as yourself, always starting open and unreviewed.
drop policy if exists "report as self" on public.reports;
create policy "report as self"
  on public.reports for insert to authenticated
  with check (
    reporter_id = auth.uid()
    and status = 'open'
    and reviewed_by is null
    and reviewed_at is null
    and admin_note is null
  );

-- You can see what you reported (so the app can say "you reported this").
drop policy if exists "see own reports" on public.reports;
create policy "see own reports"
  on public.reports for select to authenticated
  using (reporter_id = auth.uid());

-- Admins read and work the queue.
drop policy if exists "admins read reports" on public.reports;
create policy "admins read reports"
  on public.reports for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));

drop policy if exists "admins update reports" on public.reports;
create policy "admins update reports"
  on public.reports for update to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));

-- 20 reports a day each: plenty for anyone in trouble, useless as a weapon.
create or replace function public.cap_reports()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null then
    perform public.assert_rate(auth.uid(), 'report', 20, interval '24 hours');
  end if;
  return new;
end;
$$;
drop trigger if exists reports_rate_cap on public.reports;
create trigger reports_rate_cap
  before insert on public.reports
  for each row execute function public.cap_reports();

-- ------------------------------------------------------------------
-- 2. Blocks
-- ------------------------------------------------------------------
create table if not exists public.user_blocks (
  blocker_id uuid not null references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);

create index if not exists user_blocks_blocked_idx
  on public.user_blocks (blocked_id);

alter table public.user_blocks enable row level security;

-- Your own list only. Nobody can find out who has blocked them.
drop policy if exists "see own blocks" on public.user_blocks;
create policy "see own blocks"
  on public.user_blocks for select to authenticated
  using (blocker_id = auth.uid());

drop policy if exists "block as self" on public.user_blocks;
create policy "block as self"
  on public.user_blocks for insert to authenticated
  with check (blocker_id = auth.uid());

drop policy if exists "unblock own" on public.user_blocks;
create policy "unblock own"
  on public.user_blocks for delete to authenticated
  using (blocker_id = auth.uid());

-- Either direction, for checks that must not reveal which side blocked.
create or replace function public.is_blocked_between(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_blocks
     where (blocker_id = a and blocked_id = b)
        or (blocker_id = b and blocked_id = a)
  );
$$;
revoke all on function public.is_blocked_between(uuid, uuid) from public, anon, authenticated;

-- A message into a conversation with anyone on either side of a block is
-- refused. The same words whichever side blocked, so the sender learns
-- nothing they could use. Covers the website, the app and anything else,
-- because it lives on the table.
create or replace function public.refuse_blocked_messages()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (
    select 1 from public.conversation_participants cp
     where cp.conversation_id = new.conversation_id
       and cp.user_id <> new.sender_id
       and public.is_blocked_between(new.sender_id, cp.user_id)
  ) then
    raise exception 'This conversation is closed.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists messages_refuse_blocked on public.messages;
create trigger messages_refuse_blocked
  before insert on public.messages
  for each row execute function public.refuse_blocked_messages();

-- My blocks, both directions, as bare ids — what the apps filter feeds and
-- people lists with. Returns the ids of people *I* should not see: those I
-- blocked and those who blocked me. It does not say which is which.
create or replace function public.my_hidden_people()
returns setof uuid
language sql
stable
security definer
set search_path = public
as $$
  select blocked_id from public.user_blocks where blocker_id = auth.uid()
  union
  select blocker_id from public.user_blocks where blocked_id = auth.uid();
$$;
revoke all on function public.my_hidden_people() from public, anon;
grant execute on function public.my_hidden_people() to authenticated;

-- ------------------------------------------------------------------
-- 3. Delete my account (for the app; the website uses the admin API)
-- ------------------------------------------------------------------
-- Removes the caller's auth user. Every foreign key cascades from the
-- profile, exactly as the website's "Delete my account" does. Only ever the
-- caller: the function takes no argument.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_me uuid := auth.uid();
begin
  if v_me is null then
    raise exception 'not signed in' using errcode = 'P0001';
  end if;
  delete from auth.users where id = v_me;
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
