-- One profile per account, and saved progress on the built-in practice cases.
-- Patients people add themselves are deliberately not stored: only built-in case ids are accepted.

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default '' check (char_length(name) <= 60),
  role text not null default '' check (role in ('', 'Doctor', 'Doctor in training', 'Medical student', 'Other clinician')),
  avatar text not null default '' check (char_length(avatar) <= 40),
  -- which tutorial tips were seen. null means never recorded
  tutorial jsonb check (jsonb_typeof(tutorial) = 'object' and octet_length(tutorial::text) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.profiles is 'Display details people can edit themselves. Never use role to decide access.';

create table public.case_progress (
  user_id uuid not null references auth.users on delete cascade,
  case_id text not null check (case_id ~ '^(messy-[0-9]{3}|case-[a-z0-9-]{1,80})$'),
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 200000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, case_id)
);
comment on table public.case_progress is 'Answers and decisions on fictional cases, one row per person per case.';

alter table public.profiles enable row level security;
alter table public.case_progress enable row level security;

revoke all on public.profiles, public.case_progress from anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.case_progress to authenticated;

create policy "Read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "Add own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "Change own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "Read own progress" on public.case_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add own progress" on public.case_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change own progress" on public.case_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Clear own progress" on public.case_progress for delete to authenticated using ((select auth.uid()) = user_id);

-- helpers live outside the public API
create schema if not exists private;
revoke all on schema private from public;

create function private.touch() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;
create trigger touch before update on public.profiles for each row execute function private.touch();
create trigger touch before update on public.case_progress for each row execute function private.touch();

-- sign-up details become the first profile. Bad values are blanked, so they can never block a sign-up
create function private.new_profile() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  said_role text := coalesce(new.raw_user_meta_data ->> 'role', '');
begin
  insert into public.profiles (id, name, role, avatar)
  values (
    new.id,
    left(btrim(coalesce(new.raw_user_meta_data ->> 'name', '')), 60),
    case when said_role in ('Doctor', 'Doctor in training', 'Medical student', 'Other clinician') then said_role else '' end,
    left(coalesce(new.raw_user_meta_data ->> 'avatar', ''), 40)
  )
  on conflict (id) do nothing;
  return new;
end $$;
revoke all on function private.new_profile(), private.touch() from public;
create trigger new_profile after insert on auth.users for each row execute function private.new_profile();

-- accounts made before this table existed
insert into public.profiles (id, name, role, avatar)
select id,
  left(btrim(coalesce(raw_user_meta_data ->> 'name', '')), 60),
  case when raw_user_meta_data ->> 'role' in ('Doctor', 'Doctor in training', 'Medical student', 'Other clinician') then raw_user_meta_data ->> 'role' else '' end,
  left(coalesce(raw_user_meta_data ->> 'avatar', ''), 40)
from auth.users
on conflict (id) do nothing;
