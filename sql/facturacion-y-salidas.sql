-- 2026-12-08: el equipo carga la facturación (los miembros ya no la reportan)
-- y los admins pueden quitar el acceso a quien se sale (se borra todo su progreso).
create or replace function public.admin_set_revenue(p_rows json) returns json
language plpgsql security definer set search_path to 'public' as $$
declare r json; n int := 0; miss text[] := '{}'; e text; a numeric;
begin perform _admin();
  for r in select * from json_array_elements(p_rows) loop
    e := lower(trim(r->>'email')); a := (r->>'amount')::numeric;
    if e is null or a is null or a < 0 then continue; end if;
    update profiles set revenue=a where lower(email)=e;
    if found then n := n+1; else miss := miss || e; end if;
  end loop;
  return json_build_object('updated',n,'missing',miss);
end $$;
grant execute on function public.admin_set_revenue(json) to authenticated;

create or replace function public.admin_remove_members(p_emails text[]) returns json
language plpgsql security definer set search_path to 'public', 'auth' as $$
declare e text; n int := 0; miss text[] := '{}'; skip text[] := '{}'; uid uuid; rl text;
begin
  if not is_owner() then raise exception 'Solo los administradores principales pueden quitar miembros'; end if;
  foreach e in array p_emails loop
    e := lower(trim(e)); if e = '' then continue; end if;
    select id, role into uid, rl from profiles where lower(email)=e;
    if uid = auth.uid() or rl in ('admin','support') then skip := skip || e; continue; end if;
    delete from allowed_emails where lower(email)=e;
    if uid is not null then delete from auth.users where id=uid; end if;
    if found or uid is not null then n := n+1; else miss := miss || e; end if;
    uid := null; rl := null;
  end loop;
  return json_build_object('removed',n,'missing',miss,'skipped',skip);
end $$;
revoke execute on function public.admin_remove_members(text[]) from public, anon;
grant execute on function public.admin_remove_members(text[]) to authenticated;
