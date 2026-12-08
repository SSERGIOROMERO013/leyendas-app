-- 2026-12-08: racha de días (reemplaza el cofre diario). +10 por día que entras, +50 extra cada 7 días seguidos.
create or replace function public._racha(u uuid) returns integer
language plpgsql stable security definer set search_path to 'public' as $$
declare d date := (now() at time zone 'America/Bogota')::date; n int := 0;
begin
  if not exists(select 1 from xp_ledger where user_id=u and reason='racha' and ref=d::text) then d := d-1; end if;
  while exists(select 1 from xp_ledger where user_id=u and reason='racha' and ref=d::text) loop
    n := n+1; d := d-1;
  end loop;
  return n;
end $$;

create or replace function public.checkin() returns json
language plpgsql security definer set search_path to 'public' as $$
declare u uuid := _uid(); d date := (now() at time zone 'America/Bogota')::date; pts int := 0; n int;
begin
  if _award(u,10,'racha',d::text) then pts := 10; end if;
  n := _racha(u);
  if pts>0 and n>0 and n%7=0 and _award(u,50,'racha7',d::text) then pts := pts+50; end if;
  return json_build_object('racha',n,'pts',pts);
end $$;
grant execute on function public.checkin() to authenticated;
revoke execute on function public._racha(uuid) from public, anon, authenticated;

create or replace function public.my_stats() returns json
language sql stable security definer set search_path to 'public' as $function$
  select json_build_object(
    'total', coalesce((select sum(amount) from xp_ledger where user_id=auth.uid()),0),
    'week', coalesce((select points from leaderboard('semanal') where user_id=auth.uid()),0),
    'month', coalesce((select points from leaderboard('mensual') where user_id=auth.uid()),0),
    'week_rank', (select rank from leaderboard('semanal') where user_id=auth.uid()),
    'streak', (select count(distinct (created_at at time zone 'America/Bogota')::date) from xp_ledger where user_id=auth.uid() and created_at > now()-interval '7 days'),
    'racha', _racha(auth.uid()),
    'racha_days', (select coalesce(json_agg(ref order by ref),'[]'::json) from xp_ledger where user_id=auth.uid() and reason='racha' and ref > ((now() at time zone 'America/Bogota')::date-7)::text)
  )
$function$;
