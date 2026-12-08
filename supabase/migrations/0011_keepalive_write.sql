-- Make the keep-alive ping do a real database write, not just a read, so the project clearly registers activity.
-- One row in one table, updated each time. It holds no user data, and the table is closed to everyone except this function.
create table if not exists public.keepalive_log (id int primary key, last_ping timestamptz not null default now(), pings bigint not null default 0);
alter table public.keepalive_log enable row level security;

create or replace function public.keepalive() returns integer
language plpgsql security definer set search_path = public as $$
declare n bigint;
begin
  insert into public.keepalive_log (id, last_ping, pings) values (1, now(), 1)
  on conflict (id) do update set last_ping = now(), pings = public.keepalive_log.pings + 1
  returning pings into n;
  return 1;
end $$;
revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon, authenticated;
