-- Mercen Parts — Supabase Auth + onaylı kayıt
-- SQL Editor'da bu dosyayı çalıştırın (Authentication > Email etkin olsun).

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  display_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists profiles_approved_idx on public.profiles (approved);
create index if not exists profiles_role_idx on public.profiles (role);

alter table public.profiles enable row level security;

-- RLS icinde profiles'a tekrar bakmak "infinite recursion" yapar; security definer kullan
grant usage on schema public to postgres, anon, authenticated, service_role;
grant select, update on table public.profiles to authenticated;
grant all on table public.profiles to service_role;

create or replace function public.is_approved_admin()
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  return exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and approved = true
  );
end;
$$;

alter function public.is_approved_admin() owner to postgres;
grant execute on function public.is_approved_admin() to authenticated;

-- Kendi profilini oku
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

-- Admin tüm profilleri okuyabilir
create policy "profiles_select_admin"
  on public.profiles for select
  to authenticated
  using (public.is_approved_admin());

-- Admin onay / rol güncelleyebilir
create policy "profiles_update_admin"
  on public.profiles for update
  to authenticated
  using (public.is_approved_admin())
  with check (public.is_approved_admin());

-- Kullanıcı kendi display_name güncelleyebilir
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, role, approved)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'display_name', ''),
    'user',
    false
  );
  return new;
end;
$$;

-- Kullanıcı kendi rol/onay alanını değiştiremesin (RLS update_own açığını kapatır)
create or replace function public.profiles_guard_sensitive()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_admin boolean;
begin
  -- Supabase SQL Editor / postgres: auth.uid() yok; ilk admin buradan atanir
  if auth.uid() is null then
    return new;
  end if;

  select (p.role = 'admin' and p.approved)
  into caller_admin
  from public.profiles p
  where p.id = auth.uid();

  if coalesce(caller_admin, false) then
    return new;
  end if;

  new.role := old.role;
  new.approved := old.approved;
  return new;
end;
$$;

drop trigger if exists profiles_guard_sensitive on public.profiles;
create trigger profiles_guard_sensitive
  before update on public.profiles
  for each row execute function public.profiles_guard_sensitive();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- İlk admin: kayıt olduktan sonra e-postanızı güncelleyin ve çalıştırın:
-- update public.profiles
-- set role = 'admin', approved = true
-- where email = 'SIZIN-ADMIN@EMAIL.com';