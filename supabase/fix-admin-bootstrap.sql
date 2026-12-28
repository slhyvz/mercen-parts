-- Supabase SQL Editor → tek sefer Run

-- 1) Tablo izinleri (RLS acikken de authenticated erisebilmeli)
grant usage on schema public to postgres, anon, authenticated, service_role;
grant select, update on table public.profiles to authenticated;
grant all on table public.profiles to service_role;

-- 2) Admin kontrolu — profiles uzerinde RLS dongusu yok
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

-- 3) Politikalar
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "profiles_select_admin" on public.profiles;
create policy "profiles_select_admin"
  on public.profiles for select
  to authenticated
  using (public.is_approved_admin());

drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin"
  on public.profiles for update
  to authenticated
  using (public.is_approved_admin())
  with check (public.is_approved_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 4) Rol / onay kilidi (SQL Editor icin auth.uid() null iken serbest)
create or replace function public.profiles_guard_sensitive()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_admin boolean;
begin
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

-- 5) Ilk admin (e-postanızı kontrol edin)
insert into public.profiles (id, email, display_name, role, approved)
select
  u.id,
  coalesce(u.email, ''),
  coalesce(u.raw_user_meta_data->>'display_name', ''),
  'admin',
  true
from auth.users u
where u.email = 'salihyavuz1907@gmail.com'
on conflict (id) do update
set
  role = 'admin',
  approved = true,
  email = excluded.email;