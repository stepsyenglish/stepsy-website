-- The free placement-test window becomes a live setting instead of a stored number nothing reads.
-- settings.free_test_window_days = {"days": N, "enforced": true}
--   days = 0            -> open: every visitor can take the test (today's behaviour)
--   days > 0, enforced  -> a signed-in student keeps the test free for N days from signup,
--                          and after that the result can no longer be saved
-- Anonymous visitors are never blocked: the test is the top of the funnel.
create or replace function public.placement_free_state()
returns jsonb
language plpgsql
stable
security definer
set search_path to 'public'
as $function$
declare
  v jsonb; v_days integer; v_enforced boolean; v_since timestamptz; v_allowed boolean := true;
begin
  select coalesce((value->>'days')::int, 0), coalesce((value->>'enforced')::boolean, false)
    into v_days, v_enforced
    from public.settings where key = 'free_test_window_days';
  v_days := coalesce(v_days, 0);
  v_enforced := coalesce(v_enforced, false);
  if auth.uid() is not null then
    select created_at into v_since from public.profiles where id = auth.uid();
  end if;
  if v_enforced and v_days > 0 and v_since is not null
     and now() > v_since + make_interval(days => v_days) then
    v_allowed := false;
  end if;
  return jsonb_build_object(
    'days', v_days, 'enforced', v_enforced, 'signed_in', auth.uid() is not null,
    'since', v_since, 'allowed', v_allowed,
    'until', case when v_since is null then null else v_since + make_interval(days => greatest(v_days, 0)) end);
end $function$;

-- the saving path is where the window is enforced for real, so a bypassed page cannot save a result
create or replace function public.save_placement_result(
  p_level integer, p_cefr text default null, p_total integer default null, p_count integer default null
) returns uuid
language plpgsql
security definer
set search_path to 'public'
as $function$
declare v uuid;
begin
  if p_level is null or p_level < 1 or p_level > 12 then raise exception 'bad level'; end if;
  if auth.uid() is not null
     and coalesce((public.placement_free_state()->>'allowed')::boolean, true) is false then
    raise exception 'placement window closed' using errcode = 'P0001';
  end if;
  insert into public.placement_results(level, cefr, num, total, cnt)
    values (p_level, nullif(left(coalesce(p_cefr,''),8),''), p_level, p_total, p_count)
    returning token into v;
  return v;
end $function$;
