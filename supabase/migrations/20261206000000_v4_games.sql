-- v4: Real or fake? pairs, richer Flagle messages, skill and scam-type tags, and the field guide.

alter table public.traps add column if not exists kind text;
alter table public.flag_messages add column if not exists profile text, add column if not exists act int, add column if not exists kind text;
-- flaw_puzzles now holds Real or fake? pairs: image_path is the fake version, real_path the genuine one.
alter table public.flaw_puzzles add column if not exists real_path text, add column if not exists real_height int,
  add column if not exists act int, add column if not exists kind text, add column if not exists alt text;

-- Field guide: the red-flag reasons and takeaways each player has uncovered.
create table if not exists public.field_guide (
  player_id uuid not null default auth.uid() references auth.users on delete cascade,
  entry_key text not null,
  entry jsonb not null,
  created_at timestamptz not null default now(),
  primary key (player_id, entry_key)
);
alter table public.field_guide enable row level security;
create policy "own field guide" on public.field_guide for all to authenticated using (player_id = auth.uid()) with check (player_id = auth.uid());
