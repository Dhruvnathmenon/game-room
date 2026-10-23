-- Game Room schema. Run once in Supabase: Dashboard > SQL Editor > paste > Run.
-- Live gameplay uses Realtime Broadcast/Presence (no tables). Tables hold only durable data.

create table if not exists public.profiles (
  id uuid primary key,
  name text not null,
  avatar text not null,
  color text not null,
  games int not null default 0,
  wins int not null default 0,
  fooled int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.decks (
  id text primary key,
  name text not null,
  blurb text not null default '',
  color text not null default '#2f6fb3',
  emoji text not null default '🎲',
  sort int not null default 100
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  deck_id text not null references public.decks(id) on delete cascade,
  prompt text not null,
  answer text not null,
  category text,
  source text not null default 'custom',
  unique (deck_id, prompt)
);
create index if not exists questions_deck_idx on public.questions (deck_id);

-- Random pick without shipping the whole table to the client.
create or replace function public.random_questions(p_deck text, p_n int)
returns table (id uuid, prompt text, answer text, category text)
language sql stable as $$
  select q.id, q.prompt, q.answer, q.category
  from public.questions q
  where q.deck_id = p_deck
  order by random()
  limit least(greatest(p_n, 1), 50);
$$;

-- Row level security: friends can read decks, add questions and manage their own profile.
-- There are no passwords, so treat this as a friends-only app (see docs/ARCHITECTURE.md).
alter table public.profiles enable row level security;
alter table public.decks enable row level security;
alter table public.questions enable row level security;

drop policy if exists "profiles read" on public.profiles;
drop policy if exists "profiles write" on public.profiles;
drop policy if exists "profiles update" on public.profiles;
create policy "profiles read" on public.profiles for select using (true);
create policy "profiles write" on public.profiles for insert with check (true);
create policy "profiles update" on public.profiles for update using (true);

drop policy if exists "decks read" on public.decks;
drop policy if exists "decks write" on public.decks;
create policy "decks read" on public.decks for select using (true);
create policy "decks write" on public.decks for insert with check (true);

drop policy if exists "questions read" on public.questions;
drop policy if exists "questions write" on public.questions;
create policy "questions read" on public.questions for select using (true);
create policy "questions write" on public.questions for insert with check (true);

grant execute on function public.random_questions(text, int) to anon, authenticated;
