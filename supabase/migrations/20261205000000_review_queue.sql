-- Review queue v2: each player tests a small batch; ratings are a gate, not a rank; testers don't skew live games.

-- A pick by someone who tested the trap before it went live. It doesn't count toward rarity, and scores a flat Strong.
alter table public.picks add column if not exists tester boolean not null default false;

create or replace function public.answer_counts(t text, d date)
returns table (idx int, n bigint)
language sql stable security definer set search_path = public as $$
  select ans_idx, count(*) from public.picks
  where trap_id = t and day = d and ans_idx is not null and not tester
  group by ans_idx
$$;
revoke execute on function public.answer_counts(text, date) from public, anon, authenticated;

-- Your test batch: up to p_n items you haven't rated, that still need testers, in an order unique to you
-- (md5 of your id + the item id), plus the ones you've already rated. Never your own items.
create or replace function public.review_batch(p_n int default 3, p_testers int default 20)
returns table (id text, game text, payload jsonb, my_rating text)
language sql stable security definer set search_path = public as $$
  with pool as (
    select t.id, 'reportle'::text as game, t.author_id, t.created_at,
      jsonb_build_object('act', t.act, 'app', t.app, 'ctx', t.ctx, 'q', t.q, 'tip', t.tip, 'by', coalesce(t.by_handle, 'anonymous')) as payload
    from public.traps t where t.status = 'review'
    union all
    select f.id, 'flagle', f.author_id, f.created_at,
      jsonb_build_object('level', f.level, 'app', f.app, 'from', f.sender, 'text', f.body, 'tip', f.tip, 'by', coalesce(f.by_handle, 'anonymous'))
    from public.flag_messages f where f.status = 'review'
  ), scored as (
    select p.*, (select count(*) from public.ratings r where r.item_id = p.id) as cnt,
           (select r.rating from public.ratings r where r.item_id = p.id and r.player_id = auth.uid()) as mine
    from pool p where p.author_id is distinct from auth.uid()
  )
  (select s.id, s.game, s.payload, s.mine from scored s where s.mine is null and s.cnt < p_testers
   order by md5(auth.uid()::text || s.id) limit p_n)
  union all
  (select s.id, s.game, s.payload, s.mine from scored s where s.mine is not null)
$$;
revoke execute on function public.review_batch(int, int) from public, anon;
grant execute on function public.review_batch(int, int) to authenticated;

-- Rating totals for items in review, for admins deciding whether an item passes the gate.
create or replace function public.admin_rating_totals()
returns table (item_id text, clear bigint, real bigint, work bigint)
language sql stable security definer set search_path = public as $$
  select r.item_id, count(*) filter (where rating = 'clear'), count(*) filter (where rating = 'real'), count(*) filter (where rating = 'work')
  from public.ratings r where public.is_staff_mfa('admin') group by r.item_id
$$;
revoke execute on function public.admin_rating_totals() from public, anon;
grant execute on function public.admin_rating_totals() to authenticated;
