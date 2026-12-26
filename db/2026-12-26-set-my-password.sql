-- A person on a temporary password sets their own password, and the first-sign-in flag comes off in
-- the same statement.
--
-- This has to happen in the database, not in the browser. The browser client carries whatever session
-- localStorage holds, which on a shared device can be somebody else's account: a page that changed the
-- password through it changed the wrong person's password. Here auth.uid() is the caller's own token,
-- so a call can only ever change the caller's password.
create or replace function public.set_my_password(p_new text)
returns text
language plpgsql
security definer
set search_path to 'public', 'extensions'
as $function$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    return 'not_signed_in';
  end if;
  if p_new is null or length(p_new) < 8 then
    return 'weak_password';
  end if;
  update auth.users
     set encrypted_password = extensions.crypt(p_new, extensions.gen_salt('bf')),
         raw_user_meta_data = (coalesce(raw_user_meta_data, '{}'::jsonb) - 'must_change_password'),
         updated_at = now()
   where id = uid;
  if not found then
    return 'no_user';
  end if;
  insert into public.audit_log (at, actor, action, entity, entity_id, before, after)
  values (now(), uid, 'password_changed_self', 'auth.users', uid, null, jsonb_build_object('first_sign_in', true));
  return null;
end
$function$;

revoke all on function public.set_my_password(text) from public;
grant execute on function public.set_my_password(text) to authenticated;
