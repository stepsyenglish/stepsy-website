-- The retention window comes from the settings the owner controls, not from a number in the code.
-- chat_purge_message_excerpts ran with a hardcoded default of 6 months while chat_settings said
-- 12, so the setting and the behaviour disagreed. The default is now resolved from
-- chat_settings.retention_months (clamped 1..36) on every run; an explicit p_months still wins.
-- The cron job calls it with no arguments, so it follows the setting from now on.
create or replace function public.chat_purge_message_excerpts(
  p_now timestamp with time zone default now(),
  p_months integer default null
) returns jsonb
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare
  v_months integer;
  v_cutoff timestamptz;
  v_rows integer := 0;
begin
  v_months := coalesce(p_months, (select retention_months from public.chat_settings order by id limit 1), 6);
  v_months := greatest(1, least(36, v_months));
  v_cutoff := coalesce(p_now, now()) - make_interval(months => v_months);
  update public.chat_access_log l
     set detail = (l.detail - 'body_prefix') || jsonb_build_object('body_prefix_purged_at', coalesce(p_now, now()))
   where l.detail ? 'body_prefix' and l.created_at < v_cutoff;
  get diagnostics v_rows = row_count;
  return jsonb_build_object('status', 'ok', 'purged', v_rows, 'months', v_months, 'cutoff', v_cutoff, 'at', coalesce(p_now, now()));
end $function$;
