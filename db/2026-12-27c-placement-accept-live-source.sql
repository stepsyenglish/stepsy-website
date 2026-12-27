-- The placement test on the live page now writes its lead.
--
-- submit_placement_attempt() used to accept one source, 'preview-g2', so that no real person's
-- name and number could land while the test was still being built. The owner has approved the live
-- test, so 'level-test' - the source the page has always sent - is accepted too.
--
-- The guard stays, but only as an allow-list: a caller cannot invent a new source, and the
-- WhatsApp format check below is unchanged. Nothing else about the function moves: same signature,
-- same table, same defaults, and 'preview-g2' keeps working exactly as it did.

create or replace function public.submit_placement_attempt(
  p_name text,
  p_whatsapp text,
  p_level integer,
  p_cefr text default null,
  p_score jsonb default '{}'::jsonb,
  p_writing jsonb default '{}'::jsonb,
  p_source text default 'preview-g2'
)
returns uuid
language plpgsql
security definer
set search_path to 'public'
as $function$
declare v_id uuid; v_src text; v_wa text;
begin
  v_src := coalesce(nullif(btrim(p_source), ''), 'preview-g2');
  if v_src not in ('preview-g2', 'level-test') then
    raise exception 'unknown placement source';
  end if;
  v_wa := btrim(p_whatsapp);
  if v_wa !~ '^\+[1-9][0-9]{7,14}$' then
    raise exception 'whatsapp must be in international format with a country code';
  end if;
  insert into public.placement_attempts (name, whatsapp, level, cefr, score_json, writing_json, source)
  values (btrim(p_name), v_wa, p_level, p_cefr, coalesce(p_score, '{}'::jsonb), coalesce(p_writing, '{}'::jsonb), v_src)
  returning id into v_id;
  return v_id;
end;
$function$;

revoke all on function public.submit_placement_attempt(text, text, int, text, jsonb, jsonb, text) from public;
grant execute on function public.submit_placement_attempt(text, text, int, text, jsonb, jsonb, text) to anon, authenticated;
