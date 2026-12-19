-- hushh. player saves and progress for anonymous (and later, permanent) Supabase Auth users.
--
-- Every row belongs to auth.uid(). Row Level Security limits each signed-in user, including
-- anonymous users from supabase.auth.signInAnonymously(), to their own rows. The anon role
-- gets no access, and the app never uses the service-role key.

-- Player profile: what onboarding collects, plus bookmarked stories.
create table public.player_profiles (
  id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 24),
  pronouns text not null default 'they' check (pronouns in ('she', 'he', 'they')),
  age_confirmed boolean not null default false,
  sound boolean not null default true,
  onboarded boolean not null default false,
  save_prompt_seen boolean not null default false,
  saved_stories text[] not null default '{}' check (cardinality(saved_stories) <= 50),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One save slot per player per story. The columns mirror the parts of the save that are
-- useful to query; `state` holds the full client save (path, overrides, rewind snapshots).
create table public.story_saves (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  story_id text not null check (story_id ~ '^[a-z0-9-]{1,40}$'),
  version smallint not null check (version > 0),
  beat_id text not null check (char_length(beat_id) <= 40),
  act smallint not null check (act between 1 and 9),
  scene smallint not null check (scene between 1 and 99),
  tension smallint not null check (tension between 0 and 100),
  connection smallint not null check (connection between 0 and 100),
  flags jsonb not null default '{}'::jsonb check (jsonb_typeof(flags) = 'object'),
  choices jsonb not null default '{}'::jsonb check (jsonb_typeof(choices) = 'object'),
  act_break smallint,
  finished boolean not null default false,
  state jsonb not null check (jsonb_typeof(state) = 'object' and pg_column_size(state) < 524288),
  client_updated_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, story_id)
);

-- Each time a player finishes an act. Kept as history; replays add new rows.
create table public.story_completions (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  story_id text not null check (story_id ~ '^[a-z0-9-]{1,40}$'),
  act smallint not null check (act between 1 and 9),
  final_choice text not null check (char_length(final_choice) <= 20),
  tension smallint not null check (tension between 0 and 100),
  connection smallint not null check (connection between 0 and 100),
  flags jsonb not null default '{}'::jsonb check (jsonb_typeof(flags) = 'object'),
  completed_at timestamptz not null,
  created_at timestamptz not null default now(),
  unique (user_id, story_id, act, completed_at)
);

create index story_completions_user_story_idx on public.story_completions (user_id, story_id);

create function public.touch_updated_at() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger player_profiles_touch before update on public.player_profiles
  for each row execute function public.touch_updated_at();
create trigger story_saves_touch before update on public.story_saves
  for each row execute function public.touch_updated_at();

alter table public.player_profiles enable row level security;
alter table public.story_saves enable row level security;
alter table public.story_completions enable row level security;

revoke all on public.player_profiles, public.story_saves, public.story_completions from anon;
grant select, insert, update, delete on public.player_profiles, public.story_saves to authenticated;
grant select, insert, delete on public.story_completions to authenticated;

create policy "Players read their profile" on public.player_profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "Players create their profile" on public.player_profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "Players update their profile" on public.player_profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "Players delete their profile" on public.player_profiles
  for delete to authenticated using ((select auth.uid()) = id);

create policy "Players read their saves" on public.story_saves
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Players create their saves" on public.story_saves
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Players update their saves" on public.story_saves
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Players delete their saves" on public.story_saves
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Players read their completions" on public.story_completions
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Players record their completions" on public.story_completions
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Players delete their completions" on public.story_completions
  for delete to authenticated using ((select auth.uid()) = user_id);
