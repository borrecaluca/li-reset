create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.protocols (
  id text primary key,
  title text not null,
  description text not null,
  duration_minutes integer not null check (duration_minutes between 1 and 15),
  steps jsonb not null,
  final_question text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  protocol_id text not null references public.protocols(id) on delete restrict,
  stress_before smallint not null check (stress_before between 1 and 5),
  stress_after smallint check (stress_after between 1 and 5),
  focus_before smallint not null check (focus_before between 1 and 5),
  focus_after smallint check (focus_after between 1 and 5),
  energy_before smallint not null check (energy_before between 1 and 5),
  energy_after smallint check (energy_after between 1 and 5),
  created_at timestamptz not null default now()
);

create index if not exists sessions_user_created_at_idx
  on public.sessions (user_id, created_at desc);

create index if not exists sessions_protocol_id_idx
  on public.sessions (protocol_id);

alter table public.users enable row level security;
alter table public.protocols enable row level security;
alter table public.sessions enable row level security;

drop policy if exists "Users can read own profile" on public.users;
create policy "Users can read own profile"
  on public.users
  for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.users;
create policy "Users can update own profile"
  on public.users
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Protocols are readable" on public.protocols;
create policy "Protocols are readable"
  on public.protocols
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Users can read own sessions" on public.sessions;
create policy "Users can read own sessions"
  on public.sessions
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create own sessions" on public.sessions;
create policy "Users can create own sessions"
  on public.sessions
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own sessions" on public.sessions;
create policy "Users can delete own sessions"
  on public.sessions
  for delete
  to authenticated
  using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email)
  on conflict (id) do update
    set email = excluded.email;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
