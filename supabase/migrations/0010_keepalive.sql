-- A tiny function the keep-alive job calls so the project registers real database activity.
-- It touches a table but returns only 0 or 1, so it reveals nothing about users.
create or replace function public.keepalive() returns integer
language sql security definer set search_path = public as $$
  select count(*)::int from (select 1 from public.profiles limit 1) s;
$$;
revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon, authenticated;
