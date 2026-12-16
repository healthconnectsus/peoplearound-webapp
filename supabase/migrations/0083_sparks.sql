-- Peoplearound — 0083 one sentence in, a whole project out
--
-- A spark is a project that does not exist yet: somebody typed a sentence
-- and the assistant wrote the rest — the story, a first get-together, the
-- jobs, a flyer. It has a page of its own (/spark/<token>) that works with
-- no account, so a stranger sees their idea built before being asked for
-- anything, and an organizer can be SENT their page instead of pitched it.
-- Whoever presses "Keep it" first makes it real and runs it.
--
-- The table is closed: row-level security on, no policies. The server reads
-- and writes it with the service role, by a 22-character random token.
--
-- Strangers can spend our money here, so the spending is capped in the
-- database and the slot is taken BEFORE the assistant is called: a failed
-- call still counts, and a burst cannot slip through between check and use.
--
-- Idempotent.

create table if not exists public.sparks (
  token text primary key check (token ~ '^[A-Za-z0-9_-]{22}$'),
  sentence text not null check (char_length(sentence) between 1 and 600),
  -- Null while the assistant is writing, and for good if it failed.
  kit jsonb,
  created_by uuid references auth.users (id) on delete set null,
  ip_hash text,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '60 days',
  claimed_by uuid references auth.users (id) on delete set null,
  claimed_at timestamptz,
  project_id uuid references public.projects (id) on delete set null
);

create index if not exists sparks_created_at_idx on public.sparks (created_at);

alter table public.sparks enable row level security;
revoke all on public.sparks from anon, authenticated;

-- Take a slot. 'ok', or which limit said no.
create or replace function public.reserve_spark(
  p_token text, p_sentence text, p_ip_hash text, p_user uuid)
returns text
language plpgsql
volatile
security definer
set search_path = public
as $$
begin
  -- One at a time, so two requests cannot both take the last slot.
  perform pg_advisory_xact_lock(hashtext('reserve_spark'));

  -- Old unclaimed drafts are nobody's: clear them as we go.
  delete from public.sparks where expires_at < now() and claimed_at is null;

  if p_user is not null then
    if (select count(*) from public.sparks
         where created_by = p_user and created_at > now() - interval '24 hours') >= 20 then
      return 'yours';
    end if;
  else
    if (select count(*) from public.sparks
         where created_by is null and ip_hash = p_ip_hash
           and created_at > now() - interval '24 hours') >= 5 then
      return 'yours';
    end if;
    if (select count(*) from public.sparks
         where created_by is null and created_at > now() - interval '24 hours') >= 200 then
      return 'everyone';
    end if;
  end if;

  insert into public.sparks (token, sentence, ip_hash, created_by)
  values (p_token, p_sentence, p_ip_hash, p_user);
  return 'ok';
end;
$$;

revoke all on function public.reserve_spark(text, text, text, uuid) from public, anon, authenticated;
grant execute on function public.reserve_spark(text, text, text, uuid) to service_role;

-- Make it real, as the caller: the project, its first event, the jobs on it
-- and the flyer, all or nothing. The kit was already cut to size by the
-- server; the casts and limits here are the second check.
create or replace function public.claim_spark(
  p_token text, p_starts_at timestamptz default null, p_place text default null)
returns uuid
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  s public.sparks%rowtype;
  v_project uuid;
  v_event uuid;
  k jsonb;
begin
  if v_user is null then
    raise exception 'sign in first' using errcode = '42501';
  end if;

  select * into s from public.sparks where token = p_token for update;
  if not found or s.kit is null or (s.claimed_at is null and s.expires_at < now()) then
    raise exception 'no such spark' using errcode = 'P0002';
  end if;
  -- Pressed twice? The same answer twice.
  if s.claimed_by = v_user and s.project_id is not null then
    return s.project_id;
  end if;
  if s.claimed_at is not null then
    raise exception 'already kept' using errcode = '23505';
  end if;
  if not exists (select 1 from public.profiles
                  where id = v_user and neighborhood_id is not null) then
    raise exception 'no community yet' using errcode = 'P0001', hint = 'neighborhood';
  end if;

  k := s.kit;

  insert into public.projects (owner_id, title, description, category, state, help, reach,
                               when_text, photo_url, photo_credit_name, photo_credit_url)
  values (v_user, left(k->>'title', 140), left(coalesce(k->>'description', ''), 4000),
          coalesce(nullif(k->>'category', ''), 'community'), 'idea', 'local', 'neighborhood',
          nullif(left(k->>'when_text', 80), ''),
          nullif(left(k#>>'{photo,url}', 500), ''),
          nullif(left(k#>>'{photo,credit_name}', 120), ''),
          nullif(left(k#>>'{photo,credit_url}', 500), ''))
  returning id into v_project;

  if p_starts_at is not null and p_starts_at > now() - interval '14 hours' then
    insert into public.events (project_id, title, starts_at, place, description)
    values (v_project, left(k#>>'{event,title}', 140), p_starts_at,
            left(coalesce(btrim(p_place), ''), 200),
            nullif(left(k#>>'{event,description}', 2000), ''))
    returning id into v_event;

    insert into public.event_roles (event_id, title, detail, needed, position, created_by)
    select v_event, left(j.value->>'title', 80), nullif(left(j.value->>'detail', 200), ''),
           least(20, greatest(1, (j.value->>'needed')::int)), j.ordinality::int, v_user
      from jsonb_array_elements(coalesce(k->'jobs', '[]'::jsonb)) with ordinality j
     where btrim(coalesce(j.value->>'title', '')) <> '';
  end if;

  insert into public.project_flyers (project_id, headline, subline, body, bullets, cta, style, generated_at, updated_by)
  values (v_project, left(k#>>'{flyer,headline}', 80), left(coalesce(k#>>'{flyer,subline}', ''), 160),
          left(coalesce(k#>>'{flyer,body}', ''), 600), coalesce(k#>'{flyer,bullets}', '[]'::jsonb),
          left(coalesce(k#>>'{flyer,cta}', ''), 120), coalesce(k#>>'{flyer,style}', 'teal'), now(), v_user);

  update public.sparks
     set claimed_by = v_user, claimed_at = now(), project_id = v_project
   where token = p_token;

  return v_project;
end;
$$;

revoke all on function public.claim_spark(text, timestamptz, text) from public, anon;
grant execute on function public.claim_spark(text, timestamptz, text) to authenticated;

-- Asking the search bar a question is cheaper than shaping a post and done
-- more often, so it has its own daily allowance rather than eating that one.
create or replace function public.consume_ask_credit()
returns boolean
language plpgsql
volatile
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then return false; end if;
  perform pg_advisory_xact_lock(hashtext('ask:' || auth.uid()::text));
  if (select count(*) from public.user_action_log l
       where l.user_id = auth.uid() and l.action = 'ask'
         and l.created_at > now() - interval '24 hours') >= 40 then
    return false;
  end if;
  insert into public.user_action_log (user_id, action) values (auth.uid(), 'ask');
  return true;
end;
$$;

revoke all on function public.consume_ask_credit() from public, anon;
grant execute on function public.consume_ask_credit() to authenticated;
