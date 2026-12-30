-- 2026-12-30 — a real signup counter for the public forms
--
-- Why: /api/signup and /api/signup-google were guarded by srv_login_gate, which counts FAILED
-- SIGN-INS. A signup attempt never writes a failed sign-in, so the guard could never fire: the
-- public form had no rate limit at all. (The Google path also called it with the wrong argument
-- names, so that call never even reached the function.)
--
-- What this changes in the database, and nothing else:
--   1. rate_limit_config() returns two more numbers, with the same clamping style as the rest:
--        rate_limits.signup_per_hour        signup requests per hour per address   (default 30)
--        rate_limits.signup_per_email_hour  signup requests per hour per email     (default 3)
--   2. settings.rate_limits gets those two keys with their defaults, so the settings screen shows
--      them and the owner can change them without a database edit.
--
-- No new table, no column, no policy, no grant: the counters live in Cloudflare KV (the same
-- counter /api/welcome already uses), so this file touches the config reader and one settings row.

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
           then (v.value ->> 'create_per_hour')::int else 30 end,
    'signup_per_hour',
      case when jsonb_typeof(v.value -> 'signup_per_hour') = 'number'
                and (v.value ->> 'signup_per_hour')::int between 1 and 1000
           then (v.value ->> 'signup_per_hour')::int else 30 end,
    'signup_per_email_hour',
      case when jsonb_typeof(v.value -> 'signup_per_email_hour') = 'number'
                and (v.value ->> 'signup_per_email_hour')::int between 1 and 20
           then (v.value ->> 'signup_per_email_hour')::int else 3 end
  )
  from v;
$function$;

-- the two keys, seeded with their defaults; || keeps whatever else the row already holds
update public.settings
   set value = value || '{"signup_per_hour": 30, "signup_per_email_hour": 3}'::jsonb
 where key = 'rate_limits'
   and not (value ? 'signup_per_hour' and value ? 'signup_per_email_hour');

-- check: the function must still answer with all five numbers
select public.rate_limit_config();
