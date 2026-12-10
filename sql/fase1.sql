-- FASE 1 · Leyendas Ecom · 2026-12-10
-- Solo agrega columnas, tablas y reglas. No borra datos. Para deshacer: fase1-deshacer.sql

-- 1. ESTADOS DE MIEMBRO -------------------------------------------------------
alter table allowed_emails add column if not exists status text not null default 'active';
alter table allowed_emails add column if not exists status_note text;
alter table allowed_emails add column if not exists status_at timestamptz;
do $$ begin
  if not exists (select 1 from pg_constraint where conname='allowed_emails_status_chk') then
    alter table allowed_emails add constraint allowed_emails_status_chk check (status in ('active','suspended','revoked'));
  end if; end $$;

create table if not exists member_log(
  id bigint generated always as identity primary key,
  email text not null, action text not null, note text,
  by_email text, created_at timestamptz not null default now());
alter table member_log enable row level security;
drop policy if exists "equipo ve historial" on member_log;
create policy "equipo ve historial" on member_log for select to authenticated using (is_admin());

create or replace function is_active() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from profiles p where p.id=auth.uid() and (p.role in ('admin','support')
    or exists(select 1 from allowed_emails a where a.email=lower(p.email) and a.status='active')))
$$;

create or replace function my_access() returns text language sql stable security definer set search_path=public as $$
  select case when auth.uid() is null then 'none'
    when exists(select 1 from profiles where id=auth.uid() and role in ('admin','support')) then 'active'
    else coalesce((select a.status from allowed_emails a join profiles p on a.email=lower(p.email) where p.id=auth.uid()),'revoked') end
$$;

-- toda acción de miembro exige acceso activo
create or replace function _uid() returns uuid language plpgsql stable security definer set search_path=public as $$
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  if not is_active() then raise exception 'Tu acceso está pausado. Escríbele al equipo de Leyendas Ecom.'; end if;
  return auth.uid();
end $$;

-- regla restrictiva: sin acceso activo no se ve nada (excepto tu propio perfil)
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname='public' and rowsecurity and tablename not in ('profiles','member_log') loop
    execute format('drop policy if exists solo_activos on public.%I', t);
    execute format('create policy solo_activos on public.%I as restrictive for all to authenticated using ((select is_active())) with check ((select is_active()))', t);
  end loop; end $$;
drop policy if exists solo_activos on profiles;
create policy solo_activos on profiles as restrictive for all to authenticated using ((select is_active()) or id=auth.uid()) with check ((select is_active()) or id=auth.uid());

create or replace function admin_members() returns json language plpgsql stable security definer set search_path=public as $$
begin perform _admin();
return (select coalesce(json_agg(x order by x.added_at desc),'[]') from (
  select a.email, a.status, a.status_note, a.added_at, a.status_at, a.is_admin, a.is_support,
         p.name, p.country, p.whatsapp, p.created_at as joined_at, p.last_seen,
         coalesce((select sum(amount) from xp_ledger x where x.user_id=p.id),0) as points
  from allowed_emails a left join profiles p on lower(p.email)=a.email) x);
end $$;

create or replace function admin_set_status(p_emails text[], p_status text, p_note text default null) returns int language plpgsql security definer set search_path=public as $$
declare e text; n int := 0; me text;
begin
  if not is_owner() then raise exception 'Solo los administradores principales cambian accesos'; end if;
  if p_status not in ('active','suspended','revoked') then raise exception 'Estado no válido'; end if;
  select email into me from profiles where id=auth.uid();
  foreach e in array p_emails loop
    e := lower(trim(e));
    update allowed_emails set status=p_status, status_note=nullif(trim(coalesce(p_note,'')),''), status_at=now()
      where email=e and email<>coalesce(lower(me),'') and not coalesce(is_admin,false) and not coalesce(is_support,false)
        and not exists(select 1 from profiles p where lower(p.email)=e and p.role in ('admin','support'));
    if found then n := n+1; insert into member_log(email,action,note,by_email) values(e,p_status,p_note,me); end if;
  end loop;
  return n;
end $$;

create or replace function admin_member_log() returns json language plpgsql stable security definer set search_path=public as $$
begin perform _admin();
return (select coalesce(json_agg(l order by l.created_at desc),'[]') from (select * from member_log order by created_at desc limit 300) l);
end $$;

create or replace function admin_add_emails(p_emails text[]) returns int language plpgsql security definer set search_path=public as $$
declare n int; me text;
begin perform _admin();
  select email into me from profiles where id=auth.uid();
  with ins as (insert into allowed_emails(email) select distinct lower(trim(e)) from unnest(p_emails) e
    where trim(e) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' on conflict do nothing returning email)
  , lg as (insert into member_log(email,action,by_email) select email,'added',me from ins returning 1)
  select count(*) into n from lg;
  return n;
end $$;

-- el ranking solo muestra miembros activos
create or replace function leaderboard(p_period text) returns table(user_id uuid, name text, country text, points bigint, rank bigint, avatar_url text)
language sql stable security definer set search_path=public as $$
  with since as (select case p_period when 'semanal' then date_trunc('week', now() at time zone 'America/Bogota') at time zone 'America/Bogota'
    when 'mensual' then date_trunc('month', now() at time zone 'America/Bogota') at time zone 'America/Bogota' else '-infinity'::timestamptz end as t)
  select p.id, coalesce(nullif(p.name,''), split_part(p.email,'@',1)), p.country, sum(x.amount)::bigint, rank() over (order by sum(x.amount) desc), p.avatar_url
  from xp_ledger x join profiles p on p.id=x.user_id join allowed_emails a on a.email=lower(p.email) and a.status='active', since
  where x.created_at >= since.t and p.role='member' group by p.id order by 4 desc limit 100
$$;

-- 2. PUNTOS NUEVOS ------------------------------------------------------------
create or replace function open_chest() returns integer language plpgsql security definer set search_path=public as $$
begin perform _uid(); return 0; end $$;

create or replace function mark_class_viewed(p_class bigint) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); today int;
begin
  insert into class_views(user_id,class_id) values(u,p_class) on conflict do nothing;
  select count(*) into today from xp_ledger where user_id=u and reason='clase' and created_at > date_trunc('day', now() at time zone 'America/Bogota') at time zone 'America/Bogota';
  if today >= 5 then return false; end if;
  return _award(u,20,'clase',p_class::text);
end $$;

create or replace function ask_question(p_class bigint, p_body text) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); qid bigint; wk int;
begin
  insert into questions(user_id,class_id,body) values(u,p_class,trim(p_body)) returning id into qid;
  select count(*) into wk from xp_ledger where user_id=u and reason='pregunta' and created_at > date_trunc('week', now() at time zone 'America/Bogota') at time zone 'America/Bogota';
  if wk < 3 then perform _award(u,10,'pregunta',qid::text); return true; end if;
  return false;
end $$;

create or replace function mark_welcome_video() returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); begin update profiles set welcome_video_seen=true where id=u; return _award(u,20,'video_bienvenida','1'); end $$;
create or replace function mark_tutorial_video() returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); begin update profiles set tutorial_video_seen=true where id=u; return _award(u,20,'video_tutorial','1'); end $$;

-- los pasos de la ruta ya no pagan solos: paga la acción de adentro y el módulo completo (+100)
create or replace function _module_bonus(u uuid) returns int language plpgsql security definer set search_path=public as $$
declare m record; n int := 0;
begin
  for m in select rm.id from route_modules rm
    where exists(select 1 from route_steps s where s.module_id=rm.id)
      and not exists(select 1 from route_steps s where s.module_id=rm.id and s.auto is null and s.class_id is null)
      and not exists(select 1 from route_steps s where s.module_id=rm.id and s.id not in (select step_id from route_progress where user_id=u))
  loop if _award(u,100,'modulo',m.id::text) then n := n+100; end if; end loop;
  return n;
end $$;

create or replace function complete_route_step(p_step bigint) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); s route_steps;
begin
  select * into s from route_steps where id=p_step; if not found then return false; end if;
  if (s.auto is not null or s.class_id is not null) and not _step_done(u,s) then raise exception 'Este paso se marca solo cuando lo completes'; end if;
  insert into route_progress(user_id,step_id) values(u,p_step) on conflict do nothing;
  return _module_bonus(u) > 0;
end $$;

create or replace function sync_route() returns integer language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); s route_steps;
begin
  for s in select * from route_steps where (auto is not null or class_id is not null) and id not in (select step_id from route_progress where user_id=u) loop
    if _step_done(u,s) then insert into route_progress(user_id,step_id) values(u,s.id) on conflict do nothing; end if;
  end loop;
  return _module_bonus(u);
end $$;

-- semana activa: +30 si esta semana hiciste algo que te hace avanzar; +100 cada 4 semanas seguidas
create or replace function _wk(d date) returns text language sql immutable as $$ select to_char(d,'IYYY-IW') $$;
create or replace function _semanas(u uuid) returns int language plpgsql stable security definer set search_path=public as $$
declare d date := (now() at time zone 'America/Bogota')::date; n int := 0;
begin
  if not exists(select 1 from xp_ledger where user_id=u and reason='semana' and ref=_wk(d)) then d := d-7; end if;
  while exists(select 1 from xp_ledger where user_id=u and reason='semana' and ref=_wk(d)) loop n := n+1; d := d-7; end loop;
  return n;
end $$;

create or replace function checkin() returns json language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); d date := (now() at time zone 'America/Bogota')::date; pts int := 0; n int;
  wstart timestamptz := date_trunc('week', now() at time zone 'America/Bogota') at time zone 'America/Bogota';
begin
  if exists(select 1 from xp_ledger where user_id=u and created_at>=wstart and reason in ('clase','asistencia','reto','logro','pregunta','modulo','evaluacion'))
     and _award(u,30,'semana',_wk(d)) then pts := 30;
    n := _semanas(u);
    if n>0 and n%4=0 and _award(u,100,'semana4',_wk(d)) then pts := pts+100; end if;
  end if;
  return json_build_object('racha',_semanas(u),'pts',pts,'activa',exists(select 1 from xp_ledger where user_id=u and reason='semana' and ref=_wk(d)));
end $$;

-- redes y Dropi ya no dan puntos (se siguen validando)
create or replace function admin_review_follow(p_id bigint, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
begin perform _admin(); update social_follows set status=case when p_ok then 'approved' else 'rejected' end where id=p_id; end $$;
create or replace function admin_review_dropi(p_id bigint, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
begin if not is_admin() then raise exception 'Solo el equipo'; end if;
  update dropi_signups set status=case when p_ok then 'approved' else 'rejected' end, reviewed_at=now() where id=p_id and status='pending'; end $$;

-- logros: primera venta comprobada +300, otros +100
alter table achievements add column if not exists proof_url text;
create or replace function admin_review_achievement(p_id bigint, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare a achievements;
begin perform _admin();
  update achievements set status=case when p_ok then 'approved' else 'rejected' end where id=p_id returning * into a;
  if p_ok then
    if a.type='Primera venta' then perform _award(a.user_id,300,'logro','primera'); else perform _award(a.user_id,100,'logro',p_id::text); end if;
  end if;
end $$;

-- 3. ASISTENCIA CON CÓDIGO ----------------------------------------------------
alter table live_sessions add column if not exists attend_code text;
create or replace function mark_attendance(p_session bigint, p_code text) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); s live_sessions;
begin
  select * into s from live_sessions where id=p_session; if s.id is null then raise exception 'Clase no encontrada'; end if;
  if now() < s.starts_at - interval '15 minutes' or now() > s.starts_at + interval '18 hours' then raise exception 'La asistencia se confirma el día de la clase'; end if;
  if coalesce(s.attend_code,'')='' then raise exception 'El equipo todavía no ha dado el código de esta clase'; end if;
  if upper(trim(coalesce(p_code,''))) <> upper(trim(s.attend_code)) then raise exception 'Ese código no es. Lo dicen durante la clase en vivo.'; end if;
  insert into attendance(user_id,session_id) values(u,p_session) on conflict do nothing;
  return _award(u,40,'asistencia',p_session::text);
end $$;
create or replace function mark_attendance(p_session bigint) returns boolean language plpgsql security definer set search_path=public as $$
begin raise exception 'Escribe el código que dicen en la clase'; end $$;
-- los miembros no deben ver el código
revoke select on live_sessions from authenticated;
grant select (id,title,host,platform,meet_url,starts_at) on live_sessions to authenticated;
grant insert, update, delete on live_sessions to authenticated;
create or replace function admin_live_codes() returns json language plpgsql stable security definer set search_path=public as $$
begin perform _admin(); return (select coalesce(json_object_agg(id,attend_code),'{}') from live_sessions where attend_code is not null); end $$;
create or replace function admin_set_code(p_session bigint, p_code text) returns void language plpgsql security definer set search_path=public as $$
begin perform _admin(); update live_sessions set attend_code=nullif(upper(trim(p_code)),'') where id=p_session; end $$;

-- 4. RETOS PRÁCTICOS ----------------------------------------------------------
create table if not exists challenge_submissions(
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  challenge_id bigint not null references challenges(id) on delete cascade,
  body text, proof_url text, status text not null default 'pending',
  created_at timestamptz not null default now(), reviewed_at timestamptz);
alter table challenge_submissions enable row level security;
drop policy if exists "ver propias entregas" on challenge_submissions;
create policy "ver propias entregas" on challenge_submissions for select to authenticated using (user_id=auth.uid() or is_admin());
drop policy if exists solo_activos on challenge_submissions;
create policy solo_activos on challenge_submissions as restrictive for all to authenticated using ((select is_active())) with check ((select is_active()));

create or replace function submit_challenge(p_id bigint, p_body text, p_proof text) returns void language plpgsql security definer set search_path=public as $$
declare u uuid := _uid();
begin
  if not exists(select 1 from challenges where id=p_id and active and kind='proof') then raise exception 'Reto no disponible'; end if;
  if exists(select 1 from challenge_submissions where user_id=u and challenge_id=p_id and status in ('pending','approved')) then raise exception 'Ya enviaste este reto'; end if;
  if length(trim(coalesce(p_body,'')))<5 and coalesce(p_proof,'')='' then raise exception 'Cuéntanos qué hiciste o sube una captura'; end if;
  insert into challenge_submissions(user_id,challenge_id,body,proof_url) values(u,p_id,trim(p_body),nullif(p_proof,''));
end $$;

create or replace function admin_pending_challenges() returns json language plpgsql stable security definer set search_path=public as $$
begin perform _admin();
return (select coalesce(json_agg(x order by x.created_at),'[]') from (select s.id,s.body,s.proof_url,s.created_at,c.title,c.xp,p.name,p.email
  from challenge_submissions s join challenges c on c.id=s.challenge_id join profiles p on p.id=s.user_id where s.status='pending') x);
end $$;

create or replace function admin_review_challenge(p_id bigint, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare s challenge_submissions; c challenges;
begin perform _admin();
  update challenge_submissions set status=case when p_ok then 'approved' else 'rejected' end, reviewed_at=now() where id=p_id and status='pending' returning * into s;
  if found and p_ok then
    select * into c from challenges where id=s.challenge_id;
    insert into challenge_claims(user_id,challenge_id,status) values(s.user_id,c.id,'claimed') on conflict (user_id,challenge_id) do update set status='claimed';
    perform _award(s.user_id,c.xp,'reto',c.id::text);
  end if;
end $$;

alter table challenges drop constraint if exists challenges_kind_check;
alter table challenges add constraint challenges_kind_check check (kind in ('watched','attend','questions','route','follows','messages','manual','proof'));
update challenges set active=false where kind <> 'proof';
insert into challenges(icon,title,xp,goal,kind,active,position)
select * from (values
 ('📦','Encuentra 3 productos candidatos: escribe el nombre y el link de cada uno',150,1,'proof',true,10),
 ('💵','Calcula tu precio con fletes y devoluciones reales de tu país y sube la captura',100,1,'proof',true,11),
 ('💬','Escribe tu guion para confirmar pedidos por WhatsApp',100,1,'proof',true,12),
 ('🛒','Arma tu tienda y envía el link',150,1,'proof',true,13),
 ('📹','Graba 3 videos de tu producto con el celular y envía los links',150,1,'proof',true,14)
) v(icon,title,xp,goal,kind,active,position)
where not exists(select 1 from challenges where kind='proof');

-- 5. DIAGNÓSTICO --------------------------------------------------------------
alter table profiles add column if not exists sells text;
alter table profiles add column if not exists orders text;
alter table profiles add column if not exists blocker text;
alter table profiles add column if not exists hours text;
alter table profiles add column if not exists stage int;
grant update (sells, orders, blocker, hours, stage) on profiles to authenticated;

-- 6. BIBLIOTECA ---------------------------------------------------------------
create table if not exists resources(
  id bigint generated always as identity primary key,
  title text not null, kind text not null default 'Guía', category text, country text,
  url text, description text, position int default 0,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
alter table resources enable row level security;
drop policy if exists "ver recursos" on resources;
create policy "ver recursos" on resources for select to authenticated using (true);
drop policy if exists "equipo edita recursos" on resources;
create policy "equipo edita recursos" on resources for all to authenticated using (is_admin()) with check (is_admin());
drop policy if exists solo_activos on resources;
create policy solo_activos on resources as restrictive for all to authenticated using ((select is_active())) with check ((select is_active()));
grant select, insert, update, delete on resources to authenticated;
grant select, insert on challenge_submissions to authenticated;
grant select on member_log to authenticated;

-- 7. ESTADÍSTICAS DEL MIEMBRO (semanas activas en vez de racha diaria) --------
create or replace function my_stats() returns json language sql stable security definer set search_path=public as $$
  select json_build_object(
    'total', coalesce((select sum(amount) from xp_ledger where user_id=auth.uid()),0),
    'week', coalesce((select points from leaderboard('semanal') where user_id=auth.uid()),0),
    'month', coalesce((select points from leaderboard('mensual') where user_id=auth.uid()),0),
    'week_rank', (select rank from leaderboard('semanal') where user_id=auth.uid()),
    'streak', 0,
    'racha', _semanas(auth.uid()),
    'semana_activa', exists(select 1 from xp_ledger where user_id=auth.uid() and reason='semana' and ref=_wk((now() at time zone 'America/Bogota')::date)),
    'primera', exists(select 1 from xp_ledger where user_id=auth.uid() and reason='logro' and ref='primera'),
    'racha_days', '[]'::json)
$$;

-- 8. RANKING DE NUEVOS (primeros 60 días) -------------------------------------
create or replace function leaderboard_nuevos(p_period text) returns table(user_id uuid, name text, country text, points bigint, rank bigint, avatar_url text)
language sql stable security definer set search_path=public as $$
  select l.user_id, l.name, l.country, l.points, rank() over (order by l.points desc), l.avatar_url
  from leaderboard(p_period) l join profiles p on p.id=l.user_id where p.created_at > now() - interval '60 days'
  order by l.points desc
$$;

-- 9. FUNCIONES INTERNAS: nadie las llama desde la app ---------------------------
revoke execute on function _module_bonus(uuid) from public, anon, authenticated;
revoke execute on function _semanas(uuid) from public, anon, authenticated;
revoke execute on function _wk(date) from public, anon, authenticated;

-- 10. FOTOS DE PRUEBA: el miembro sube capturas de logros y retos a su carpeta ---
drop policy if exists "miembro sube pruebas" on storage.objects;
create policy "miembro sube pruebas" on storage.objects for insert to authenticated
  with check (bucket_id='media' and (storage.foldername(name))[1] in ('logros','retos')
    and (storage.foldername(name))[2]=(auth.uid())::text and (select public.is_active()));
