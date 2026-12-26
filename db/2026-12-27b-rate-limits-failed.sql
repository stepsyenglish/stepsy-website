-- Rate limits, second pass: only a failed attempt counts.
--
-- The owner's call: a sign-in that works is not a strike. A class behind one router, or a person
-- signing in from one phone all day, must never meet the IP ceiling; only wrong passwords should.
--
--   rate_limits.login_fail_per_min    failed sign-ins per IP per minute        (default 30, edge)
--   rate_limits.account_per_15min     failed sign-ins per account per 15 min   (default 5, database)
--   rate_limits.create_per_hour       accounts an admin may create per hour    (default 30, edge)
--
-- The edge reads the first and third through rate_limit_config() on every check (cached a minute
-- inside the isolate), so the admin settings screen tunes them without a deploy. The second is read
-- by srv_login_gate() itself: that is the ceiling that actually protects an account from guessing,
-- and it is counted in the database, not at the edge.
--
-- Counting changes with this file:
--   * srv_login_gate() no longer writes a row per attempt - it only reads the count.
--   * srv_login_fail() writes one row, and /api/login calls it after a wrong password only.
--   * srv_login_ok() still clears the account's rows, so a successful sign-in starts clean.
-- The old per-IP rows in login_attempts were never read by anything after the first pass and are
-- not written any more; the edge keeps the per-IP count in KV.

update public.settings
   set value = jsonb_build_object(
         'login_fail_per_min', 30,
         'account_per_15min', 5,
         'create_per_hour', 30
       ),
       updated_at = now()
 where key = 'rate_limits';

insert into public.settings (key, value)
select 'rate_limits', '{"login_fail_per_min": 30, "account_per_15min": 5, "create_per_hour": 30}'::jsonb
 where not exists (select 1 from public.settings where key = 'rate_limits');

create or replace function public.rate_limit_config()
returns jsonb
language sql
security definer
set search_path to 'public'
as $function$
  with v as (
    select coalesce((select value from public.settings where key = 'rate_limits'), '{}'::jsonb) as value
  )
  select jsonb_build_object(
    'login_fail_per_min',
      case when jsonb_typeof(v.value -> 'login_fail_per_min') = 'number'
                and (v.value ->> 'login_fail_per_min')::int between 1 and 600
           then (v.value ->> 'login_fail_per_min')::int else 30 end,
    'account_per_15min',
      case when jsonb_typeof(v.value -> 'account_per_15min') = 'number'
                and (v.value ->> 'account_per_15min')::int between 1 and 100
           then (v.value ->> 'account_per_15min')::int else 5 end,
    'create_per_hour',
      case when jsonb_typeof(v.value -> 'create_per_hour') = 'number'
                and (v.value ->> 'create_per_hour')::int between 1 and 1000
           then (v.value ->> 'create_per_hour')::int else 30 end
  )
  from v;
$function$;

-- Reads the account's failures; writes nothing. The caller records a failure through
-- srv_login_fail() only after the password was actually wrong.
create or replace function public.srv_login_gate(p_secret text, p_ip text, p_ident text)
returns boolean
language plpgsql
security definer
set search_path to 'stepsy_private', 'public'
as $function$
declare
  n_id int;
  n_max int;
begin
  if not stepsy_private.secret_ok(p_secret) then return false; end if;
  delete from stepsy_private.login_attempts where ts < now() - interval '1 day';

  select (value ->> 'account_per_15min')::int into n_max
    from public.settings where key = 'rate_limits';
  if n_max is null or n_max < 1 or n_max > 100 then n_max := 5; end if;

  select count(*) into n_id
    from stepsy_private.login_attempts
   where kind = 'ident' and k = p_ident and ts > now() - interval '15 minutes';
  return n_id < n_max;
end $function$;

revoke all on function public.srv_login_gate(text, text, text) from public;
grant execute on function public.srv_login_gate(text, text, text) to anon, authenticated;

-- One failed attempt against one account. The edge calls this after the password check fails, so
-- the number the gate reads means "wrong passwords for this account", not "times this page loaded".
create or replace function public.srv_login_fail(p_secret text, p_ident text)
returns void
language plpgsql
security definer
set search_path to 'stepsy_private', 'public'
as $function$
begin
  if not stepsy_private.secret_ok(p_secret) then return; end if;
  if p_ident is null or length(p_ident) = 0 then return; end if;
  insert into stepsy_private.login_attempts(kind, k) values ('ident', p_ident);
end $function$;

revoke all on function public.srv_login_fail(text, text) from public;
grant execute on function public.srv_login_fail(text, text) to anon, authenticated;
