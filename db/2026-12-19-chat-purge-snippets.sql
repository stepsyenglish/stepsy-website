-- 2026-12-19 — chat snippet retention (DRY RUN FIRST)
--
-- Purpose: clear only the hidden snippet of old chat log rows; the audit row itself stays.
-- Called by /api/purge (PURGE_KEY) from the stepsy-purge worker cron (0 3 * * *).
--
-- BEFORE RUNNING: replace the three placeholders below with the real names. They are not in the
-- repo and cannot be read with the publishable key (PostgREST returns 401 for the schema), so they
-- must come from the database owner:
--   <<TABLE>>          the chat log / message table that carries both the snippet and the audit row
--   <<SNIPPET_COLUMN>> the column that holds the snippet text (the part that may be cleared)
--   <<TIME_COLUMN>>    the timestamp the 6-month window is measured from
--
-- The function is dry by default: p_dry = true counts and deletes nothing.

create or replace function public.chat_purge_snippets(p_dry boolean default true)
returns bigint
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  n bigint;
begin
  select count(*) into n
    from public.<<TABLE>>
   where <<TIME_COLUMN>> < now() - interval '6 months'
     and <<SNIPPET_COLUMN>> is not null;

  if p_dry then
    return n;
  end if;

  update public.<<TABLE>>
     set <<SNIPPET_COLUMN>> = null
   where <<TIME_COLUMN>> < now() - interval '6 months'
     and <<SNIPPET_COLUMN>> is not null;

  return n;
end;
$function$;

-- the endpoint calls it with the publishable key, so the grant is required; the /api/purge key
-- gate is what stops anyone else from reaching it.
revoke all on function public.chat_purge_snippets(boolean) from public;
grant execute on function public.chat_purge_snippets(boolean) to anon, authenticated;

-- dry run, from the SQL editor:
--   select public.chat_purge_snippets(true);
