-- Guardline: database, access rules, storage and retention.
-- Run on a Supabase project in Southeast Asia (Singapore), ap-southeast-1.
-- Every table has row-level security (RLS) on. Anything not allowed by a policy is denied.
-- Staff-only changes go through SECURITY DEFINER functions that check the caller's role.

create extension if not exists pgcrypto;

-- ============ people ============
create table public.players (
  id uuid primary key default auth.uid() references auth.users on delete cascade,
  age_band text check (age_band in ('under13','13-15','16-17','18-24')),
  school_code text,
  privacy_ok_at timestamptz,
  created_at timestamptz not null default now()
);

-- Helpers, counsellors and admins. Added by an admin in the dashboard (invite-only accounts with MFA).
create table public.staff (
  user_id uuid primary key references auth.users on delete cascade,
  role text not null check (role in ('helper','counsellor','admin')),
  display_name text not null default 'Helper',
  created_at timestamptz not null default now()
);

create or replace function public.staff_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.staff where user_id = auth.uid()
$$;
create or replace function public.is_staff(want text default null) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff where user_id = auth.uid()
                 and (want is null or role = want or role = 'admin'))
$$;
-- Staff must have signed in with a second factor (aal2) before they can read anything sensitive.
create or replace function public.is_staff_mfa(want text default null) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_staff(want) and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
$$;

-- ============ game content ============
create table public.traps (
  id text primary key,
  act int not null check (act between 0 and 3),
  app text not null, sender text not null default '', ctx text not null, q text not null, tip text not null default '',
  by_handle text, real boolean not null default false,
  status text not null default 'review' check (status in ('draft','review','live','rejected')),
  author_id uuid references auth.users on delete set null default auth.uid(),
  event_id uuid, contest text check (contest in ('finalist','winner')),
  live_at timestamptz, created_at timestamptz not null default now()
);
-- Answer lists are never readable by players. The check-answer function reads them with the service role.
create table public.trap_answers (
  trap_id text references public.traps on delete cascade,
  idx int not null, label text not null, seed_pct numeric not null default 1, pattern text not null,
  primary key (trap_id, idx)
);
create table public.flag_messages (
  id text primary key,
  level int not null check (level between 1 and 3),
  app text not null, sender text not null, body text not null, tip text not null default '',
  by_handle text, real boolean not null default false,
  status text not null default 'review' check (status in ('draft','review','live','rejected')),
  author_id uuid references auth.users on delete set null default auth.uid(),
  event_id uuid, contest text check (contest in ('finalist','winner')),
  live_at timestamptz, created_at timestamptz not null default now()
);
create table public.flaw_puzzles (
  id text primary key,
  app text not null default '', image_path text not null, width int not null, height int not null,
  flags jsonb not null, tip text not null default '', by_handle text,
  status text not null default 'review' check (status in ('draft','review','live','rejected')),
  author_id uuid references auth.users on delete set null default auth.uid(),
  event_id uuid, contest text check (contest in ('finalist','winner')),
  live_at timestamptz, created_at timestamptz not null default now()
);

-- One live item per writer per calendar month (scheduled for variety, not popularity).
create or replace function public.one_live_per_month() returns trigger
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if new.status = 'live' and (old.status is distinct from 'live') then
    new.live_at := now();
    if new.author_id is not null then
      select count(*) into n from (
        select live_at from public.traps where author_id = new.author_id and status = 'live'
        union all select live_at from public.flag_messages where author_id = new.author_id and status = 'live'
        union all select live_at from public.flaw_puzzles where author_id = new.author_id and status = 'live'
      ) x where date_trunc('month', x.live_at) = date_trunc('month', now());
      if n > 0 then raise exception 'This writer already has a live item this month'; end if;
    end if;
  end if;
  return new;
end $$;
create trigger traps_live before update on public.traps for each row execute function public.one_live_per_month();
create trigger flags_live before update on public.flag_messages for each row execute function public.one_live_per_month();
create trigger flaws_live before update on public.flaw_puzzles for each row execute function public.one_live_per_month();

create table public.ratings (
  player_id uuid not null default auth.uid() references auth.users on delete cascade,
  item_id text not null,
  rating text not null check (rating in ('clear','real','work')),
  created_at timestamptz not null default now(),
  primary key (player_id, item_id)
);
-- Counts stay hidden until you've rated: returns nothing if the caller hasn't rated the item.
create or replace function public.rating_counts(item text)
returns table (clear bigint, real bigint, work bigint)
language sql stable security definer set search_path = public as $$
  select count(*) filter (where rating = 'clear'), count(*) filter (where rating = 'real'), count(*) filter (where rating = 'work')
  from public.ratings
  where item_id = item and exists (select 1 from public.ratings r where r.item_id = item and r.player_id = auth.uid())
$$;

create table public.suggestions (
  id bigint generated always as identity primary key,
  player_id uuid not null default auth.uid() references auth.users on delete cascade,
  trap_id text not null, body text not null check (length(body) <= 80),
  created_at timestamptz not null default now()
);

-- ============ plays ============
create table public.plays (
  player_id uuid not null default auth.uid() references auth.users on delete cascade,
  game text not null check (game in ('reportle','flagle','flaws','boss')),
  day date not null,
  picks jsonb not null default '[]',
  score int not null default 0 check (score between 0 and 700),
  created_at timestamptz not null default now(),
  primary key (player_id, game, day)
);
-- Reportle answers, written only by the check-answer function. Scores for events come from here,
-- not from what the page says.
create table public.picks (
  player_id uuid not null references auth.users on delete cascade,
  day date not null, trap_id text not null,
  ans_idx int, label text, pts int not null default 0,
  started_at timestamptz not null default now(), answered_at timestamptz,
  tries int not null default 0,
  primary key (player_id, day, trap_id)
);
create index picks_day on public.picks (day, trap_id, ans_idx);

-- ============ cases (helper chats and reports are the same thing) ============
create table public.cases (
  id text primary key,
  player_id uuid not null default auth.uid() references auth.users on delete cascade,
  src text not null check (src in ('chat','form')),
  type text not null default 'other', category text,
  platform text, link text, description text check (length(description) <= 2000),
  anon boolean not null default true,
  for_friend boolean not null default false, friend_consent boolean not null default false,
  reuse_ok boolean not null default false,
  reported boolean not null default false,
  status text not null default 'open' check (status in ('open','waiting','closed')),
  step int not null default 0,
  timeline jsonb not null default '[]',
  authorisation boolean not null default false, authorised_at timestamptz,
  clock_started_at timestamptz,
  crisis boolean not null default false,
  counsellor_requested boolean not null default false,
  assigned_to uuid references auth.users on delete set null,
  outcome text check (outcome in ('removed','not_removed')),
  outcome_at timestamptz, closed_at timestamptz,
  checkin text,
  event_id uuid,
  created_at timestamptz not null default now()
);
create table public.case_messages (
  id bigint generated always as identity primary key,
  case_id text not null references public.cases on delete cascade,
  sender_role text not null check (sender_role in ('user','helper','counsellor','system')),
  sender_id uuid default auth.uid(),
  body text not null check (length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index case_messages_case on public.case_messages (case_id, id);
create table public.evidence (
  id bigint generated always as identity primary key,
  case_id text not null references public.cases on delete cascade,
  storage_path text not null unique,
  keep boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.can_see_case(cid text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.cases c where c.id = cid and (
    c.player_id = auth.uid()
    or (c.assigned_to = auth.uid() and public.is_staff_mfa())
    or public.is_staff_mfa('admin')))
$$;

-- Players can change only these columns of their own case; everything else goes through staff functions.
revoke update on public.cases from authenticated, anon;
grant update (authorisation, authorised_at, friend_consent, reuse_ok, counsellor_requested, checkin, reported, link, description, crisis)
  on public.cases to authenticated;

-- ============ audit log ============
create table public.audit_log (
  id bigint generated always as identity primary key,
  actor uuid default auth.uid(), action text not null, target text, detail jsonb,
  at timestamptz not null default now()
);
create or replace function public.audit(action text, target text, detail jsonb default null) returns void
language sql security definer set search_path = public as $$
  insert into public.audit_log (action, target, detail) values (action, target, detail)
$$;
revoke execute on function public.audit(text, text, jsonb) from public, anon, authenticated;

-- ============ events ============
create table public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null, starts_on date not null, ends_on date not null check (ends_on >= starts_on),
  tournament boolean not null default true,
  trap_contest boolean not null default false,
  scam_week boolean not null default false,
  created_by uuid default auth.uid(), created_at timestamptz not null default now()
);
create table public.event_schools (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events on delete cascade,
  name text not null,
  join_code text not null unique default upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 6))
);
create table public.event_members (
  event_id uuid not null references public.events on delete cascade,
  player_id uuid not null default auth.uid() references auth.users on delete cascade,
  school_id uuid not null references public.event_schools on delete cascade,
  class_name text check (length(class_name) <= 20),
  joined_at timestamptz not null default now(),
  primary key (event_id, player_id)
);
-- Scam Spotter Week entries: scams that arrived in the student's own inbox.
create table public.event_entries (
  id bigint generated always as identity primary key,
  event_id uuid not null references public.events on delete cascade,
  player_id uuid not null default auth.uid() references auth.users on delete cascade,
  case_id text references public.cases on delete set null,
  fingerprint text not null,
  status text not null default 'pending' check (status in ('pending','confirmed','rejected','duplicate','void')),
  quality int check (quality between 1 and 3),
  created_at timestamptz not null default now()
);

create or replace function public.check_entry() returns trigger
language plpgsql security definer set search_path = public as $$
declare ev public.events; n int;
begin
  select * into ev from public.events where id = new.event_id;
  if ev is null or not ev.scam_week or current_date not between ev.starts_on and ev.ends_on then
    raise exception 'Scam Spotter Week is not running';
  end if;
  if not exists (select 1 from public.event_members where event_id = new.event_id and player_id = new.player_id) then
    raise exception 'Join the event first';
  end if;
  select count(*) into n from public.event_entries where event_id = new.event_id and player_id = new.player_id;
  if n >= 5 then raise exception 'You can send at most 5 entries'; end if;
  -- A duplicate counts once, credited to whoever reported it first.
  if exists (select 1 from public.event_entries where event_id = new.event_id and fingerprint = new.fingerprint
             and status not in ('rejected','void')) then
    new.status := 'duplicate';
  end if;
  new.quality := null;
  return new;
end $$;
create trigger event_entries_check before insert on public.event_entries for each row execute function public.check_entry();

create or replace function public.join_event(code text, p_class text default null)
returns table (ev_id uuid, ev_name text, school_name text)
language plpgsql security definer set search_path = public as $$
declare s public.event_schools; e public.events;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  select * into s from public.event_schools where join_code = upper(trim(code));
  if s is null then raise exception 'That code doesn''t match an event'; end if;
  select * into e from public.events where id = s.event_id;
  if current_date > e.ends_on then raise exception 'That event has ended'; end if;
  insert into public.event_members (event_id, player_id, school_id, class_name)
  values (s.event_id, auth.uid(), s.id, nullif(trim(p_class), ''))
  on conflict (event_id, player_id) do nothing;  -- one account per student per event: no switching schools
  return query select e.id, e.name, s.name;
end $$;

-- School and class averages, never individuals. Groups smaller than 3 are hidden.
create or replace function public.event_leaderboard(eid uuid)
returns table (school text, class_name text, members bigint, avg_score numeric, spotter_points bigint)
language sql stable security definer set search_path = public as $$
  with ev as (select * from public.events where id = eid),
  scores as (
    select m.player_id, m.school_id, m.class_name,
      coalesce((select sum(p.pts) from public.picks p, ev where p.player_id = m.player_id and p.day between ev.starts_on and ev.ends_on and p.answered_at is not null), 0)
      + coalesce((select sum(pl.score) from public.plays pl, ev where pl.player_id = m.player_id and pl.game in ('flagle','flaws') and pl.day between ev.starts_on and ev.ends_on), 0) as score,
      coalesce((select sum(e.quality) from public.event_entries e where e.event_id = eid and e.player_id = m.player_id and e.status = 'confirmed'), 0) as spot
    from public.event_members m where m.event_id = eid
  )
  select s.name, sc.class_name, count(*), round(avg(sc.score), 1), sum(sc.spot)
  from scores sc join public.event_schools s on s.id = sc.school_id
  group by grouping sets ((s.name), (s.name, sc.class_name))
  having count(*) >= 3
  order by 4 desc
$$;

-- ============ staff functions ============
create or replace function public.helper_queue()
returns table (id text, category text, crisis boolean, created_at timestamptz, for_friend boolean, assigned_to_me boolean, waiting boolean)
language sql stable security definer set search_path = public as $$
  select c.id, c.category, c.crisis, c.created_at, c.for_friend, c.assigned_to = auth.uid(),
    coalesce((select m.sender_role = 'user' from public.case_messages m where m.case_id = c.id order by m.id desc limit 1), false)
  from public.cases c
  where public.is_staff_mfa() and c.src = 'chat' and c.status <> 'closed'
    and (c.assigned_to is null or c.assigned_to = auth.uid())
    and (public.staff_role() <> 'counsellor' or c.counsellor_requested)
  order by c.crisis desc, c.created_at
$$;
create or replace function public.take_case(cid text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_staff_mfa() then raise exception 'Not allowed'; end if;
  update public.cases set assigned_to = auth.uid() where id = cid
    and (assigned_to is null or public.staff_role() in ('counsellor','admin'));
  if not found then raise exception 'Someone else has this case'; end if;
  insert into public.case_messages (case_id, sender_role, body)
    values (cid, 'system', case public.staff_role() when 'counsellor' then 'A counsellor has joined the chat.' else 'A volunteer helper has joined the chat.' end);
  perform public.audit('take_case', cid);
end $$;
create or replace function public.staff_update_case(cid text, patch jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not (public.is_staff_mfa('admin') or exists (select 1 from public.cases where id = cid and assigned_to = auth.uid() and public.is_staff_mfa())) then
    raise exception 'Not allowed';
  end if;
  update public.cases set
    step = coalesce((patch->>'step')::int, step),
    status = coalesce(patch->>'status', status),
    counsellor_requested = coalesce((patch->>'counsellor_requested')::boolean, counsellor_requested),
    clock_started_at = case when patch ? 'clock_started_at' then (patch->>'clock_started_at')::timestamptz else clock_started_at end,
    outcome = coalesce(patch->>'outcome', outcome),
    outcome_at = case when patch ? 'outcome' then now() else outcome_at end,
    closed_at = case when patch->>'status' = 'closed' then now() else closed_at end,
    assigned_to = case when patch ? 'assigned_to' and public.is_staff_mfa('admin') then (patch->>'assigned_to')::uuid else assigned_to end,
    timeline = timeline || coalesce(patch->'timeline_add', '[]'::jsonb)
  where id = cid;
  perform public.audit('update_case', cid, patch);
end $$;
create or replace function public.admin_stats()
returns table (players bigint, plays_today bigint, open_cases bigint, waiting_chats bigint, review_items bigint)
language sql stable security definer set search_path = public as $$
  select (select count(*) from public.players),
         (select count(*) from public.plays where day = current_date),
         (select count(*) from public.cases where status <> 'closed'),
         (select count(*) from public.cases where src = 'chat' and status <> 'closed' and assigned_to is null),
         (select count(*) from public.traps where status = 'review') + (select count(*) from public.flag_messages where status = 'review') + (select count(*) from public.flaw_puzzles where status = 'review')
  where public.is_staff_mfa('admin')
$$;

-- ============ row-level security ============
alter table public.players enable row level security;
alter table public.staff enable row level security;
alter table public.traps enable row level security;
alter table public.trap_answers enable row level security;
alter table public.flag_messages enable row level security;
alter table public.flaw_puzzles enable row level security;
alter table public.ratings enable row level security;
alter table public.suggestions enable row level security;
alter table public.plays enable row level security;
alter table public.picks enable row level security;
alter table public.cases enable row level security;
alter table public.case_messages enable row level security;
alter table public.evidence enable row level security;
alter table public.audit_log enable row level security;
alter table public.events enable row level security;
alter table public.event_schools enable row level security;
alter table public.event_members enable row level security;
alter table public.event_entries enable row level security;

create policy "own player row" on public.players for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "staff see own row" on public.staff for select to authenticated using (user_id = auth.uid() or public.is_staff_mfa('admin'));
create policy "admin manages staff" on public.staff for all to authenticated using (public.is_staff_mfa('admin')) with check (public.is_staff_mfa('admin'));

-- Game content: live items are public; writers see their own; admins see and edit everything.
-- Items in review are visible to signed-in players so they can rate them (answer lists stay hidden).
create policy "live traps public" on public.traps for select to anon, authenticated using (status = 'live' or (status = 'review' and auth.uid() is not null) or author_id = auth.uid() or public.is_staff_mfa('admin'));
create policy "write own trap" on public.traps for insert to authenticated with check (author_id = auth.uid() and status = 'review' and contest is null);
create policy "admin edits traps" on public.traps for update to authenticated using (public.is_staff_mfa('admin'));
create policy "admin reads answers" on public.trap_answers for select to authenticated using (public.is_staff_mfa('admin'));
create policy "write own answers" on public.trap_answers for insert to authenticated
  with check (exists (select 1 from public.traps t where t.id = trap_id and t.author_id = auth.uid() and t.status = 'review'));
-- Items in review are visible to signed-in players so they can rate them (answer lists stay hidden).
create policy "live flags public" on public.flag_messages for select to anon, authenticated using (status = 'live' or (status = 'review' and auth.uid() is not null) or author_id = auth.uid() or public.is_staff_mfa('admin'));
create policy "write own flag message" on public.flag_messages for insert to authenticated with check (author_id = auth.uid() and status = 'review' and contest is null);
create policy "admin edits flag messages" on public.flag_messages for update to authenticated using (public.is_staff_mfa('admin'));
-- Items in review are visible to signed-in players so they can rate them (answer lists stay hidden).
create policy "live flaws public" on public.flaw_puzzles for select to anon, authenticated using (status = 'live' or (status = 'review' and auth.uid() is not null) or author_id = auth.uid() or public.is_staff_mfa('admin'));
create policy "write own flaw puzzle" on public.flaw_puzzles for insert to authenticated with check (author_id = auth.uid() and status = 'review' and contest is null);
create policy "admin edits flaw puzzles" on public.flaw_puzzles for update to authenticated using (public.is_staff_mfa('admin'));

create policy "own ratings" on public.ratings for all to authenticated using (player_id = auth.uid()) with check (player_id = auth.uid());
create policy "send suggestion" on public.suggestions for insert to authenticated with check (player_id = auth.uid());
create policy "admin reads suggestions" on public.suggestions for select to authenticated using (public.is_staff_mfa('admin'));

create policy "own plays" on public.plays for all to authenticated using (player_id = auth.uid()) with check (player_id = auth.uid() and day between current_date - 1 and current_date + 1);
create policy "own picks" on public.picks for select to authenticated using (player_id = auth.uid());

create policy "see own or assigned case" on public.cases for select to authenticated using (public.can_see_case(id));
create policy "open own case" on public.cases for insert to authenticated
  with check (player_id = auth.uid() and assigned_to is null and status = 'open' and step = 0 and outcome is null
    and exists (select 1 from public.players p where p.id = auth.uid() and p.age_band is not null and p.age_band <> 'under13' and p.privacy_ok_at is not null));
create policy "update own case" on public.cases for update to authenticated using (player_id = auth.uid()) with check (player_id = auth.uid());

create policy "read case messages" on public.case_messages for select to authenticated using (public.can_see_case(case_id));
create policy "user writes to own case" on public.case_messages for insert to authenticated
  with check (sender_role = 'user' and sender_id = auth.uid()
    and exists (select 1 from public.cases c where c.id = case_id and c.player_id = auth.uid() and c.status <> 'closed'));
create policy "assigned staff write" on public.case_messages for insert to authenticated
  with check (sender_id = auth.uid() and public.is_staff_mfa()
    and sender_role = case public.staff_role() when 'counsellor' then 'counsellor' else 'helper' end
    and exists (select 1 from public.cases c where c.id = case_id and c.assigned_to = auth.uid()));

create policy "see evidence" on public.evidence for select to authenticated using (public.can_see_case(case_id));
create policy "add own evidence" on public.evidence for insert to authenticated
  with check (exists (select 1 from public.cases c where c.id = case_id and c.player_id = auth.uid())
    and storage_path like auth.uid()::text || '/' || case_id || '/%');
create policy "keep own evidence" on public.evidence for update to authenticated
  using (exists (select 1 from public.cases c where c.id = case_id and c.player_id = auth.uid()));
revoke update on public.evidence from authenticated;
grant update (keep) on public.evidence to authenticated;

create policy "admin reads audit" on public.audit_log for select to authenticated using (public.is_staff_mfa('admin'));

create policy "events public" on public.events for select to anon, authenticated using (true);
create policy "admin manages events" on public.events for all to authenticated using (public.is_staff_mfa('admin')) with check (public.is_staff_mfa('admin'));
-- Join codes are only visible to admins; students join through join_event().
create policy "admin manages schools" on public.event_schools for all to authenticated using (public.is_staff_mfa('admin')) with check (public.is_staff_mfa('admin'));
create policy "members see own membership" on public.event_members for select to authenticated using (player_id = auth.uid() or public.is_staff_mfa('admin'));
create policy "admin removes members" on public.event_members for delete to authenticated using (public.is_staff_mfa('admin'));
create policy "own entries" on public.event_entries for select to authenticated using (player_id = auth.uid() or public.is_staff_mfa('admin'));
create policy "send own entry" on public.event_entries for insert to authenticated with check (player_id = auth.uid());
create policy "admin reviews entries" on public.event_entries for update to authenticated using (public.is_staff_mfa('admin'));

-- Anonymous players are authenticated users too (Supabase anonymous sign-in), so "authenticated" covers them.
-- Lock down function execution to what the page needs.
-- Functions are executable by PUBLIC by default, so revoke from PUBLIC and grant back to signed-in users.
revoke execute on function public.helper_queue(), public.take_case(text), public.staff_update_case(text, jsonb), public.admin_stats(),
  public.join_event(text, text), public.event_leaderboard(uuid), public.rating_counts(text) from public, anon;
grant execute on function public.helper_queue(), public.take_case(text), public.staff_update_case(text, jsonb), public.admin_stats(),
  public.join_event(text, text), public.event_leaderboard(uuid), public.rating_counts(text) to authenticated;

-- ============ live chat ============
alter publication supabase_realtime add table public.case_messages;

-- ============ storage ============
-- Evidence: private, images only, 5 MB cap. Opened only through short-lived signed URLs.
-- The page strips EXIF (hidden camera and location data) before upload by re-encoding the image.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('evidence', 'evidence', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
-- Co-created mock-ups waiting for review: private. Live mock-ups are copied to the public "live" bucket.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('submissions', 'submissions', false, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('live', 'live', true, 2097152, array['image/jpeg','image/png','image/webp','image/svg+xml'])
on conflict (id) do nothing;

create policy "upload own evidence" on storage.objects for insert to authenticated
  with check (bucket_id = 'evidence' and (storage.foldername(name))[1] = auth.uid()::text
    and exists (select 1 from public.cases c where c.id = (storage.foldername(name))[2] and c.player_id = auth.uid()));
create policy "read evidence for visible case" on storage.objects for select to authenticated
  using (bucket_id = 'evidence' and public.can_see_case((storage.foldername(name))[2]));
create policy "upload own submission" on storage.objects for insert to authenticated
  with check (bucket_id = 'submissions' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "read own submission" on storage.objects for select to authenticated
  using (bucket_id = 'submissions' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_staff_mfa('admin')));
create policy "admin publishes images" on storage.objects for insert to authenticated
  with check (bucket_id = 'live' and public.is_staff_mfa('admin'));

-- ============ retention ============
-- Proposed defaults (configurable): chats deleted 90 days after a case closes; evidence 30 days after
-- the outcome unless the user chose to keep it. The "retention" Edge Function runs this daily and also
-- removes the evidence files from storage. Schedule it with pg_cron + pg_net (see README).
create or replace function public.retention_due(chat_days int default 90, evidence_days int default 30)
returns table (kind text, ref text)
language sql stable security definer set search_path = public as $$
  select 'chat', c.id from public.cases c where c.closed_at < now() - make_interval(days => chat_days)
    and exists (select 1 from public.case_messages m where m.case_id = c.id)
  union all
  select 'evidence', e.storage_path from public.evidence e join public.cases c on c.id = e.case_id
    where not e.keep and c.outcome_at < now() - make_interval(days => evidence_days)
$$;
revoke execute on function public.retention_due(int, int) from public, anon, authenticated;

-- Answer counts for rarity, used only by the check-answer function (service role).
create or replace function public.answer_counts(t text, d date)
returns table (idx int, n bigint)
language sql stable security definer set search_path = public as $$
  select ans_idx, count(*) from public.picks where trap_id = t and day = d and ans_idx is not null group by ans_idx
$$;
revoke execute on function public.answer_counts(text, date) from public, anon, authenticated;
