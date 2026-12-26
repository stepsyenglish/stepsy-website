-- Rate limits that the site can be tuned to without a deploy.
--
-- The counters themselves live in Cloudflare KV (bound to the Pages project as RATE), because a
-- limit has to hold across every edge instance that serves the site, not inside one isolate's
-- memory. This file adds the two pieces the edge needs from the database: the numbers, and one
-- place to record an exceed and tell the owner about it.
--
--   rate_limits.login_per_min    sign-in attempts allowed per IP per minute      (default 10)
--   rate_limits.create_per_hour  accounts an admin may create per hour           (default 30)
--
-- Both are read through rate_limit_config() by the edge function on every check, cached for a
-- minute inside the isolate, so changing the row in the admin settings screen takes effect on the
-- next check without a deploy.

insert into public.settings (key, value)
values ('rate_limits', '{"login_per_min": 10, "create_per_hour": 30}'::jsonb)
on conflict (key) do nothing;

create or replace function public.rate_limit_config()
returns jsonb
language sql
security definer
set search_path to 'public'
as $function$
  with v as (
    select value from public.settings where key = 'rate_limits'
  )
  select jsonb_build_object(
    'login_per_min',
      case when jsonb_typeof(v.value -> 'login_per_min') = 'number'
                and (v.value ->> 'login_per_min')::int between 1 and 600
           then (v.value ->> 'login_per_min')::int else 10 end,
    'create_per_hour',
      case when jsonb_typeof(v.value -> 'create_per_hour') = 'number'
                and (v.value ->> 'create_per_hour')::int between 1 and 1000
           then (v.value ->> 'create_per_hour')::int else 30 end
  )
  from (select coalesce((select value from public.settings where key = 'rate_limits'), '{}'::jsonb) as value) v;
$function$;

revoke all on function public.rate_limit_config() from public;
grant execute on function public.rate_limit_config() to anon, authenticated;

-- One row in the review log per exceed, and one notification to the owner per window - the edge
-- calls this on the request that crosses the line, so a burst cannot bury the log or the bell.
create or replace function public.rate_limit_alert(p_secret text, p_kind text, p_count int, p_key text)
returns boolean
language plpgsql
security definer
set search_path to 'stepsy_private', 'public'
as $function$
declare
  owner_id uuid;
  k text := left(coalesce(p_kind, ''), 32);
  ref text := left(coalesce(p_key, ''), 64);
begin
  if not stepsy_private.secret_ok(p_secret) then
    return false;
  end if;
  if k not in ('login', 'create') then
    return false;
  end if;

  insert into public.audit_log (action, entity, after)
  values ('rate_limit_exceeded', k, jsonb_build_object('count', p_count, 'ref', ref, 'at', now()));

  select (value ->> 'user_id')::uuid into owner_id from public.settings where key = 'signup_owner';
  /* every exceed is in the review log above; the bell rings at most once every five minutes per
     kind, so a burst shows up as one notification instead of a hundred. */
  if owner_id is not null and not exists (
    select 1 from public.notifications
     where user_id = owner_id
       and created_at > now() - interval '5 minutes'
       and title = case when k = 'login' then 'تجاوز حد محاولات الدخول' else 'تجاوز حد إنشاء الحسابات' end
  ) then
    insert into public.notifications (user_id, title, body, link)
    values (
      owner_id,
      case when k = 'login' then 'تجاوز حد محاولات الدخول' else 'تجاوز حد إنشاء الحسابات' end,
      case when k = 'login'
           then 'في حد بيحاول يدخل أكتر من الحد المسموح: ' || p_count::text || ' محاولة في الدقيقة.'
           else 'حد أنشأ حسابات أكتر من الحد المسموح: ' || p_count::text || ' حساب في الساعة.' end,
      '/admin'
    );
  end if;
  return true;
end $function$;

revoke all on function public.rate_limit_alert(text, text, int, text) from public;
grant execute on function public.rate_limit_alert(text, text, int, text) to anon, authenticated;

-- The sign-in gate keeps its per-account ceiling (5 tries per 15 minutes on one account) but drops
-- the per-IP rule: the IP ceiling is now the tunable one at the edge, and two IP ceilings at
-- different windows would mean the stricter one silently wins.
create or replace function public.srv_login_gate(p_secret text, p_ip text, p_ident text)
returns boolean
language plpgsql
security definer
set search_path to 'stepsy_private', 'public'
as $function$
declare n_id int;
begin
  if not stepsy_private.secret_ok(p_secret) then return false; end if;
  delete from stepsy_private.login_attempts where ts < now() - interval '1 day';
  select count(*) into n_id from stepsy_private.login_attempts where kind='ident' and k = p_ident and ts > now() - interval '15 minutes';
  if n_id >= 5 then return false; end if;
  insert into stepsy_private.login_attempts(kind,k) values ('ip',p_ip),('ident',p_ident);
  return true;
end $function$;
