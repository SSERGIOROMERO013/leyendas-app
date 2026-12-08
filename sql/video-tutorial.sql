-- 2026-12-08: segundo video de inicio (tutorial de cómo usar la herramienta)
alter table public.profiles add column if not exists tutorial_video_seen boolean not null default false;

create or replace function public.mark_tutorial_video() returns boolean
language plpgsql security definer set search_path to 'public' as $$
declare u uuid := _uid();
begin
  update profiles set tutorial_video_seen=true where id=u;
  return _award(u,30,'video_tutorial','1');
end $$;
grant execute on function public.mark_tutorial_video() to authenticated;

create or replace function public._step_done(u uuid, s route_steps) returns boolean
language sql stable security definer set search_path to 'public' as $function$
  select case
    when s.auto='video'    then coalesce((select welcome_video_seen from profiles where id=u),false)
    when s.auto='tutorial' then coalesce((select tutorial_video_seen from profiles where id=u),false)
    when s.auto='avatar'   then exists(select 1 from profiles where id=u and coalesce(avatar_url,'')<>'')
    when s.auto='class'    then exists(select 1 from class_views where user_id=u)
    when s.auto='question' then exists(select 1 from messages where member_id=u and sender_id=u)
                              or exists(select 1 from questions where user_id=u)
    when s.auto='attend'   then exists(select 1 from attendance where user_id=u)
    when s.class_id is not null then exists(select 1 from class_views where user_id=u and class_id=s.class_id)
    else false end
$function$;

insert into public.settings(key,value) values('tutorial_video_url','') on conflict (key) do nothing;

update public.route_steps set title='Mira el video de bienvenida',
  description='Sergio te cuenta cómo nació Leyendas Ecom, cuál es el objetivo y hacia dónde vamos.'
  where id=1;
update public.route_steps set position=position+1 where module_id=1 and position>=2
  and not exists(select 1 from public.route_steps where auto='tutorial');
insert into public.route_steps(module_id,position,title,description,action_label,action_url,auto)
  select 1,2,'Aprende a usar la herramienta','Un recorrido corto: dónde está cada cosa y cómo ganar puntos.','Ver el tutorial','tutorial','tutorial'
  where not exists(select 1 from public.route_steps where auto='tutorial');
