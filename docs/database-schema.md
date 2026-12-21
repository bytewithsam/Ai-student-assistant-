# Database Schema Blueprint — Supabase PostgreSQL

This SQL blueprint defines the Day 1 starter schema to execute in your **Supabase SQL Editor** once your project is created. No data is seeded and no credentials are hardcoded.

## Initial Profiles Table + Row Level Security (RLS)

```sql
-- Student profile linked 1:1 with Supabase auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  department text,
  semester integer check (semester between 1 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Students can read only their own profile
create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

-- Students can update only their own profile
create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id);

-- Students can insert only their own profile row
create policy "Users can insert own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- Auto-create profile row on Supabase Auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

## Planned Domain Tables (Day 2+)

- `learning_sessions` / `learning_messages` (AI Learning Assistant)
- `studio_documents` (AI Content Studio)
- `communication_reviews` (English Communication Coach)
- `career_resumes` / `interview_sessions` (AI Career Assistant)
- `tasks` / `study_blocks` (Student Productivity Hub)

Every domain table will include `user_id uuid references auth.users(id)` with strict RLS policies enforcing per-user isolation.
