-- Profile für jeden Login, Rolle Lehrer oder Schüler.

-- Setzt updated_at bei jedem Update. Auch für die Tabellen der anderen Module gedacht:
-- create trigger <tabelle>_set_updated_at before update on public.<tabelle>
--   for each row execute function public.set_updated_at();
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  email text,
  role text check (role in ('teacher', 'student')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Die Rolle darf nur einmal gesetzt werden, solange sie noch null ist.
create or replace function public.prevent_role_change()
returns trigger
language plpgsql
as $$
begin
  if old.role is not null and new.role is distinct from old.role then
    raise exception 'role is already set' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger profiles_prevent_role_change
  before update of role on public.profiles
  for each row execute function public.prevent_role_change();

-- Legt bei jedem neuen auth-User ein Profil an. Google liefert den Namen in full_name oder name.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.email
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS: alle eingeloggten sehen id, full_name und role aller Profile (für Namen in Listen),
-- die E-Mail nur über das Backend. Ändern darf jeder nur sein eigenes Profil.
alter table public.profiles enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select (id, full_name, role, created_at, updated_at) on public.profiles to authenticated;
grant update (full_name, role) on public.profiles to authenticated;

create policy "profiles are readable by logged in users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "users update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
