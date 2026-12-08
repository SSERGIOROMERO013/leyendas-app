-- Dropi por país: el miembro reporta el correo con el que se registró y el equipo aprueba (+20 pts por país).
create table if not exists public.dropi_signups(
  id bigserial primary key,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  country text not null,
  email text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  unique(user_id,country));
alter table public.dropi_signups enable row level security;
drop policy if exists "ver mis dropi" on public.dropi_signups;
create policy "ver mis dropi" on public.dropi_signups for select using (user_id=auth.uid() or is_admin());

create or replace function public.report_dropi(p_country text, p_email text) returns void
language plpgsql security definer set search_path to 'public' as $$
declare u uuid := _uid();
begin
  if coalesce(trim(p_email),'')='' or p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Escribe el correo con el que te registraste en Dropi'; end if;
  if not exists(select 1 from countries where name=p_country) then raise exception 'País no válido'; end if;
  insert into dropi_signups(user_id,country,email) values(u,p_country,lower(trim(p_email)))
  on conflict (user_id,country) do update set email=excluded.email, status='pending', created_at=now(), reviewed_at=null
  where dropi_signups.status='rejected';
end $$;

create or replace function public.admin_pending_dropi() returns json
language sql stable security definer set search_path to 'public' as $$
  select coalesce(json_agg(json_build_object('id',d.id,'country',d.country,'email',d.email,'name',p.name,'member_email',p.email,'created_at',d.created_at) order by d.created_at),'[]'::json)
  from dropi_signups d join profiles p on p.id=d.user_id where d.status='pending' and is_admin()
$$;

create or replace function public.admin_review_dropi(p_id bigint, p_ok boolean) returns void
language plpgsql security definer set search_path to 'public' as $$
declare r dropi_signups;
begin
  if not is_admin() then raise exception 'Solo el equipo'; end if;
  update dropi_signups set status=case when p_ok then 'approved' else 'rejected' end, reviewed_at=now()
   where id=p_id and status='pending' returning * into r;
  if found and p_ok then perform _award(r.user_id,20,'dropi',r.country); end if;
end $$;

grant execute on function public.report_dropi(text,text), public.admin_pending_dropi(), public.admin_review_dropi(bigint,boolean) to authenticated;
select 'listo' as resultado;
