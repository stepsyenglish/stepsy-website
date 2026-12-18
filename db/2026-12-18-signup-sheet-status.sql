-- the sheet copy of a signup can fail while the row itself is safe. Until now that failure only
-- went to the function log, so nobody in the admin screen could see it. Two columns keep the
-- answer on the row, and one secret-gated function is how the Pages function writes it back.
alter table public.signup_requests add column if not exists sheet_synced_at timestamptz;
alter table public.signup_requests add column if not exists sheet_error text;

create or replace function public.srv_signup_sheet(p_secret text, p_id uuid, p_ok boolean, p_error text)
returns void
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
begin
  if not stepsy_private.secret_ok(p_secret) then raise exception 'denied' using errcode='42501'; end if;
  if p_id is null then return; end if;
  update public.signup_requests
     set sheet_synced_at = case when p_ok then now() else sheet_synced_at end,
         sheet_error = case when p_ok then null else left(coalesce(nullif(btrim(p_error), ''), 'sync failed'), 300) end
   where id = p_id;
end $function$;

grant execute on function public.srv_signup_sheet(text, uuid, boolean, text) to anon, authenticated;
