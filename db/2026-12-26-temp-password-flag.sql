-- First sign-in: an account an admin creates starts on a temporary password and carries the flag
-- that sends it to /first-login before it can open any portal page.
--
-- The flag lives in auth.users.raw_user_meta_data because that is what the server middleware can
-- read on every request without a service key, and what the first-login screen can clear with
-- supabase.auth.updateUser({ data: { must_change_password: false } }) once the password is replaced.
--
-- Nothing else about account creation changes: same permission checks, same rows, same audit.

create or replace function public.admin_create_user(p_email text, p_password text, p_role text, p_full_name text, p_phone text DEFAULT NULL::text, p_level integer DEFAULT NULL::integer)
 returns uuid
 language plpgsql
 security definer
 set search_path to 'public', 'extensions'
as $function$
declare new_id uuid;
begin
  if not (public.is_admin() and ((p_role = 'student' and public.has_permission('students.create')) or (p_role = 'teacher' and public.has_permission('teachers.create')))) then
    raise exception 'only an admin can create accounts';
  end if;
  if p_role not in ('teacher','student') then raise exception 'role must be teacher or student'; end if;
  if length(coalesce(p_password,'')) < 8 then raise exception 'password must be at least 8 characters'; end if;
  new_id := gen_random_uuid();
  insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change)
  values (new_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', lower(p_email), extensions.crypt(p_password, extensions.gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}'::jsonb, jsonb_build_object('full_name', p_full_name, 'role', p_role, 'must_change_password', true), '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), new_id, new_id::text, 'email', jsonb_build_object('sub', new_id::text, 'email', lower(p_email)), now(), now(), now());
  insert into public.profiles (id, role, full_name, email, phone) values (new_id, p_role, p_full_name, lower(p_email), p_phone);
  if p_role = 'student' then
    insert into public.students (id, level, level_no)
    values (new_id, coalesce(p_level, 1), p_level);
  end if;
  insert into public.audit_log (at, actor, action, entity, entity_id, before, after)
  values (now(), auth.uid(), 'account_created', 'auth.users', new_id, null,
          jsonb_build_object('role', p_role, 'email', lower(p_email), 'temp_password', true));
  return new_id;
end
$function$;
