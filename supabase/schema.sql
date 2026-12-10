-- Theoretik database schema for Supabase (Postgres).
-- Run once: Supabase dashboard > SQL Editor > New query > paste this whole file > Run.
-- Safe to re-run: it uses IF NOT EXISTS / OR REPLACE where it can.
--
-- Tables
--   profiles       one row per account: display name, school, course preference
--   user_progress  one row per account: concept progress, saved units, notes, mechanism progress (JSON)
--   feedback       contact / feedback form messages (anyone can send, nobody can read through the API)
--
-- Row Level Security is ON for every table, so each student can only read and change their own rows.

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 120),
  school       text not null default '' check (char_length(school) <= 160),
  course_pref  text not null default 'oc1' check (course_pref in ('oc1','oc2','both','none')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "profiles: read own"   on public.profiles;
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: read own"   on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profiles: update own" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- ---------------------------------------------------------------- user_progress
create table if not exists public.user_progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 512000),
  updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;

drop policy if exists "progress: read own"   on public.user_progress;
drop policy if exists "progress: insert own" on public.user_progress;
drop policy if exists "progress: update own" on public.user_progress;
create policy "progress: read own"   on public.user_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "progress: insert own" on public.user_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "progress: update own" on public.user_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------- feedback (contact form)
-- Email alerts for new messages: run supabase/feedback-alerts.sql after this file (see its header).
-- 24-month auto-delete of old messages (Privacy Policy): run supabase/feedback-cleanup.sql too.
create table if not exists public.feedback (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id    uuid references auth.users (id) on delete set null,
  name       text not null default '' check (char_length(name) <= 120),
  email      text not null default '' check (char_length(email) <= 254),
  topic      text not null default 'general' check (topic in ('general','mistake','bug','idea','account','privacy','other')),
  message    text not null check (char_length(message) between 5 and 5000),
  page       text not null default '' check (char_length(page) <= 300),
  page_title text not null default '' check (char_length(page_title) <= 200),   -- what the panel was opened about
  quote      text not null default '' check (char_length(quote) <= 500),        -- page text the student selected
  device     text not null default '' check (char_length(device) <= 300)        -- browser, system, window + screen size
);
-- Projects made before the feedback panel (Dec 2026): run supabase/feedback-panel.sql once to add the last three columns and 'bug'.
alter table public.feedback enable row level security;

drop policy if exists "feedback: anyone can send" on public.feedback;
create policy "feedback: anyone can send" on public.feedback for insert to anon, authenticated
  with check (user_id is null or user_id = (select auth.uid()));
-- No select policy: messages are read in the Supabase dashboard (Table Editor > feedback), never by the site.

-- ---------------------------------------------------------------- new account -> profile row
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, school, course_pref)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'name', ''), 120),
    left(coalesce(new.raw_user_meta_data ->> 'school', ''), 160),
    case when new.raw_user_meta_data ->> 'pref' in ('oc1','oc2','both','none') then new.raw_user_meta_data ->> 'pref' else 'oc1' end
  )
  on conflict (id) do nothing;
  insert into public.user_progress (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- keep updated_at fresh on profile edits
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- "Delete account" button
-- Deletes the signed-in user's auth record; profiles and user_progress go with it (on delete cascade).
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
