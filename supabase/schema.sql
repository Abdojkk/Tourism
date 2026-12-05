create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  destination text not null check (char_length(destination) between 1 and 120),
  start_date date,
  duration_days integer not null check (duration_days between 1 and 30),
  budget text not null check (budget in ('budget', 'moderate', 'comfortable')),
  interests text[] not null default '{}',
  itinerary jsonb not null check (jsonb_typeof(itinerary) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists trips_user_created_idx
  on public.trips (user_id, created_at desc);

alter table public.trips enable row level security;

grant select, insert, update, delete on public.trips to authenticated;

create policy "Users can read their own trips"
  on public.trips for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can create their own trips"
  on public.trips for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own trips"
  on public.trips for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own trips"
  on public.trips for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.set_trip_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_trip_updated_at
  before update on public.trips
  for each row execute function public.set_trip_updated_at();
