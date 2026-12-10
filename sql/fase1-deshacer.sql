-- DESHACER FASE 1 · devuelve las reglas de puntos y accesos a como estaban el 2026-12-09
-- No borra datos: las columnas y tablas nuevas quedan, pero sin efecto.

do $$ declare t text; begin
  for t in select tablename from pg_policies where schemaname='public' and policyname='solo_activos' loop
    execute format('drop policy if exists solo_activos on public.%I', t);
  end loop; end $$;

create or replace function _uid() returns uuid language plpgsql stable as $$
begin if auth.uid() is null then raise exception 'Inicia sesión'; end if; return auth.uid(); end $$;

create or replace function leaderboard(p_period text) returns table(user_id uuid, name text, country text, points bigint, rank bigint, avatar_url text)
language sql stable security definer set search_path=public as $$
  with since as (select case p_period when 'semanal' then date_trunc('week', now() at time zone 'America/Bogota') at time zone 'America/Bogota'
    when 'mensual' then date_trunc('month', now() at time zone 'America/Bogota') at time zone 'America/Bogota' else '-infinity'::timestamptz end as t)
  select p.id, coalesce(nullif(p.name,''), split_part(p.email,'@',1)), p.country, sum(x.amount)::bigint, rank() over (order by sum(x.amount) desc), p.avatar_url
  from xp_ledger x join profiles p on p.id=x.user_id, since where x.created_at >= since.t and p.role='member' group by p.id order by 4 desc limit 100 $$;

create or replace function admin_add_emails(p_emails text[]) returns int language plpgsql security definer set search_path=public as $$
declare n int; begin perform _admin(); insert into allowed_emails(email) select distinct lower(trim(e)) from unnest(p_emails) e where trim(e) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' on conflict do nothing; get diagnostics n = row_count; return n; end $$;

create or replace function open_chest() returns integer language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); d date := (now() at time zone 'America/Bogota')::date; begin if _award(u,25,'cofre',d::text) then update profiles set last_chest=d where id=u; return 25; end if; return 0; end $$;

create or replace function mark_class_viewed(p_class bigint) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); begin insert into class_views(user_id,class_id) values(u,p_class) on conflict do nothing; return _award(u,50,'clase',p_class::text); end $$;

create or replace function ask_question(p_class bigint, p_body text) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); qid bigint; today int; begin insert into questions(user_id,class_id,body) values(u,p_class,trim(p_body)) returning id into qid; select count(*) into today from xp_ledger where user_id=u and reason='pregunta' and created_at > now() - interval '1 day'; if today < 5 then perform _award(u,20,'pregunta',qid::text); return true; end if; return false; end $$;

create or replace function mark_welcome_video() returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); begin update profiles set welcome_video_seen=true where id=u; return _award(u,50,'video_bienvenida','1'); end $$;
create or replace function mark_tutorial_video() returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); begin update profiles set tutorial_video_seen=true where id=u; return _award(u,30,'video_tutorial','1'); end $$;

create or replace function complete_route_step(p_step bigint) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); s route_steps; begin select * into s from route_steps where id=p_step; if not found then return false; end if; if s.auto is not null or s.class_id is not null then if not _step_done(u,s) then raise exception 'Este paso se marca solo cuando lo completes'; end if; insert into route_progress(user_id,step_id) values(u,p_step) on conflict do nothing; return _award(u,30,'ruta',p_step::text); end if; insert into route_progress(user_id,step_id) values(u,p_step) on conflict do nothing; return false; end $$;

create or replace function sync_route() returns integer language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); s route_steps; n int := 0; begin for s in select * from route_steps where (auto is not null or class_id is not null) and id not in (select step_id from route_progress where user_id=u) loop if _step_done(u,s) then insert into route_progress(user_id,step_id) values(u,s.id) on conflict do nothing; if _award(u,30,'ruta',s.id::text) then n := n+30; end if; end if; end loop; return n; end $$;

create or replace function checkin() returns json language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); d date := (now() at time zone 'America/Bogota')::date; pts int := 0; n int; begin if _award(u,10,'racha',d::text) then pts := 10; end if; n := _racha(u); if pts>0 and n>0 and n%7=0 and _award(u,50,'racha7',d::text) then pts := pts+50; end if; return json_build_object('racha',n,'pts',pts); end $$;

create or replace function admin_review_follow(p_id bigint, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare f social_follows; pts int; begin perform _admin(); update social_follows set status=case when p_ok then 'approved' else 'rejected' end where id=p_id returning * into f; if p_ok then select xp into pts from social_networks where key=f.network; perform _award(f.user_id,coalesce(pts,30),'red',f.network); end if; end $$;
create or replace function admin_review_dropi(p_id bigint, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare r dropi_signups; begin if not is_admin() then raise exception 'Solo el equipo'; end if; update dropi_signups set status=case when p_ok then 'approved' else 'rejected' end, reviewed_at=now() where id=p_id and status='pending' returning * into r; if found and p_ok then perform _award(r.user_id,20,'dropi',r.country); end if; end $$;
create or replace function admin_review_achievement(p_id bigint, p_ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare a achievements; begin perform _admin(); update achievements set status=case when p_ok then 'approved' else 'rejected' end where id=p_id returning * into a; if p_ok then perform _award(a.user_id,150,'logro',p_id::text); end if; end $$;

drop function if exists mark_attendance(bigint, text);
create or replace function mark_attendance(p_session bigint) returns boolean language plpgsql security definer set search_path=public as $$
declare u uuid := _uid(); s live_sessions; begin select * into s from live_sessions where id=p_session; if s.id is null then raise exception 'Clase no encontrada'; end if; if now() < s.starts_at - interval '15 minutes' or now() > s.starts_at + interval '18 hours' then raise exception 'La asistencia se marca el día de la clase, desde 15 minutos antes'; end if; insert into attendance(user_id,session_id) values(u,p_session) on conflict do nothing; return _award(u,100,'asistencia',p_session::text); end $$;
grant select on live_sessions to authenticated;

drop policy if exists "miembro sube pruebas" on storage.objects;

update challenges set active=false where kind='proof';
update challenges set active=true where id in (1,2,3,4,5,6);

create or replace function my_stats() returns json language sql stable security definer set search_path=public as $$
  select json_build_object(
    'total', coalesce((select sum(amount) from xp_ledger where user_id=auth.uid()),0),
    'week', coalesce((select points from leaderboard('semanal') where user_id=auth.uid()),0),
    'month', coalesce((select points from leaderboard('mensual') where user_id=auth.uid()),0),
    'week_rank', (select rank from leaderboard('semanal') where user_id=auth.uid()),
    'streak', (select count(distinct (created_at at time zone 'America/Bogota')::date) from xp_ledger where user_id=auth.uid() and created_at > now()-interval '7 days'),
    'racha', _racha(auth.uid()),
    'racha_days', (select coalesce(json_agg(ref order by ref),'[]'::json) from xp_ledger where user_id=auth.uid() and reason='racha' and ref::date > (now() at time zone 'America/Bogota')::date-7))
$$;
