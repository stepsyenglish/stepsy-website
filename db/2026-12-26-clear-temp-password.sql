-- The first-sign-in flag has to come off when the person sets their own password, and it has to come
-- off on the server. The client-side metadata write (supabase.auth.updateUser({data:{...}})) reported
-- success in the browser but the flag stayed true in the database, which leaves the account locked on
-- the change-your-password screen for good.
--
-- This function clears it for the caller only: auth.uid() is the signed-in account, so nobody can
-- clear anyone else's flag, and it is the only column it touches.
create or replace function public.clear_temp_password()
returns boolean
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  uid uuid := auth.uid();
  hit int;
begin
  if uid is null then
    return false;
  end if;
  update auth.users
     set raw_user_meta_data = (coalesce(raw_user_meta_data, '{}'::jsonb) - 'must_change_password'),
         updated_at = now()
   where id = uid
     and coalesce(raw_user_meta_data->>'must_change_password', 'false') = 'true';
  get diagnostics hit = row_count;
  return hit > 0;
end
$function$;

revoke all on function public.clear_temp_password() from public;
grant execute on function public.clear_temp_password() to authenticated;
