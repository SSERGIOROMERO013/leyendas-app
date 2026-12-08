-- Puntos automáticos de la ruta: solo se ganan cuando la acción realmente ocurre.
alter table route_steps add column if not exists auto text;

update route_steps set auto='video'    where id=1;
update route_steps set auto='avatar'   where id=2;
update route_steps set auto='class'    where id=3;
update route_steps set auto='question' where id=4;

create or replace function public._step_done(u uuid, s route_steps) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select case
    when s.auto='video'    then coalesce((select welcome_video_seen from profiles where id=u),false)
    when s.auto='avatar'   then exists(select 1 from profiles where id=u and coalesce(avatar_url,'')<>'')
    when s.auto='class'    then exists(select 1 from class_views where user_id=u)
    when s.auto='question' then exists(select 1 from messages where member_id=u and sender_id=u)
                              or exists(select 1 from questions where user_id=u)
    when s.auto='attend'   then exists(select 1 from attendance where user_id=u)
    when s.class_id is not null then exists(select 1 from class_views where user_id=u and class_id=s.class_id)
    else false end
$$;

-- Revisa la ruta del miembro y da los puntos de lo que ya hizo de verdad.
create or replace function public.sync_route() returns integer
language plpgsql security definer set search_path to 'public' as $$
declare u uuid := _uid(); s route_steps; n int := 0;
begin
  for s in select * from route_steps where (auto is not null or class_id is not null)
             and id not in (select step_id from route_progress where user_id=u) loop
    if _step_done(u,s) then
      insert into route_progress(user_id,step_id) values(u,s.id) on conflict do nothing;
      if _award(u,30,'ruta',s.id::text) then n := n+30; end if;
    end if;
  end loop;
  return n;
end $$;

-- Pasos verificables: solo se completan si la acción existe. Pasos libres: se marcan sin puntos.
create or replace function public.complete_route_step(p_step bigint) returns boolean
language plpgsql security definer set search_path to 'public' as $$
declare u uuid := _uid(); s route_steps;
begin
  select * into s from route_steps where id=p_step;
  if not found then return false; end if;
  if s.auto is not null or s.class_id is not null then
    if not _step_done(u,s) then raise exception 'Este paso se marca solo cuando lo completes'; end if;
    insert into route_progress(user_id,step_id) values(u,p_step) on conflict do nothing;
    return _award(u,30,'ruta',p_step::text);
  end if;
  insert into route_progress(user_id,step_id) values(u,p_step) on conflict do nothing;
  return false;
end $$;

grant execute on function public.sync_route() to authenticated;
revoke execute on function public._step_done(uuid, route_steps) from public, anon, authenticated;

-- 2026-12-08: permiso para guardar el WhatsApp desde la app
grant update (whatsapp) on public.profiles to authenticated;
