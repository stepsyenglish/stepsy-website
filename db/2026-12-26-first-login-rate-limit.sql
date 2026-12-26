-- A ceiling on how often one account can try to set a password from the first-sign-in screen:
-- 10 tries in 10 minutes, counted per account, and the counter is cleared the moment one succeeds.
-- The counting lives beside the password change itself so there is no window between "allowed" and
-- "changed". The limit is deliberately generous: a person mistyping a password must never be locked
-- out of their own account by it.
-- the counter table already exists for the sign-in gate; it allows the two kinds that gate writes,
-- so the kind for this one has to be allowed explicitly
alter table stepsy_private.login_attempts drop constraint if exists login_attempts_kind_check;
alter table stepsy_private.login_attempts
  add constraint login_attempts_kind_check check (kind = any (array['ip'::text, 'ident'::text, 'first_login'::text]));

create or replace function public.set_my_password(p_new text)
returns text
language plpgsql
security definer
set search_path to 'public', 'extensions'
as $function$
declare
  uid uuid := auth.uid();
  n int;
begin
  if uid is null then
    return 'not_signed_in';
  end if;
  /* every call counts, including one the password rules turn away: that is what a ceiling is for.
     The rows are cleared below the moment a change goes through, so a person who gets it right on the
     second or third try is never held back by the tries before it. */
  delete from stepsy_private.login_attempts where ts < now() - interval '1 day';
  select count(*) into n from stepsy_private.login_attempts
   where kind = 'first_login' and k = uid::text and ts > now() - interval '10 minutes';
  if n >= 10 then
    return 'too_many';
  end if;
  insert into stepsy_private.login_attempts(kind, k) values ('first_login', uid::text);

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

  /* the password is set: this account starts clean, so a later change is never blocked by old tries */
  delete from stepsy_private.login_attempts where kind = 'first_login' and k = uid::text;

  insert into public.audit_log (at, actor, action, entity, entity_id, before, after)
  values (now(), uid, 'password_changed_self', 'auth.users', uid, null, jsonb_build_object('first_sign_in', true));
  return null;
end
$function$;
