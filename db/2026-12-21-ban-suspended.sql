-- Suspended or deleted accounts lose their sign-in, not just their portal.
-- Chosen route: the Supabase Auth ban (auth.users.banned_until), so GoTrue refuses the password
-- grant and the refresh grant by itself, with no code in the app to keep in sync.
-- A trigger on profiles keeps the ban in step with the two columns that express it: active=false
-- (suspension) and deleted_at (soft delete). Nothing is rewritten in admin_set_active,
-- admin_delete_student or admin_restore_student; their permission checks stay exactly as they are.

create or replace function public.profiles_sync_auth_ban()
returns trigger
language plpgsql
security definer
set search_path to 'public', 'auth'
as $function$
declare v_ban timestamptz;
begin
  -- a concrete far-future date, never 'infinity': GoTrue reads banned_until into a Go time.Time
  -- and an infinite timestamp makes every user lookup for that account fail with a 500.
  v_ban := case when new.deleted_at is not null or new.active is false
                then '2999-12-31 23:59:59+00'::timestamptz else null end;
  update auth.users u
     set banned_until = v_ban
   where u.id = new.id
     and u.banned_until is distinct from v_ban;
  return new;
end $function$;

drop trigger if exists profiles_sync_auth_ban on public.profiles;
create trigger profiles_sync_auth_ban
  after insert or update of active, deleted_at on public.profiles
  for each row execute function public.profiles_sync_auth_ban();

-- backfill: ban whoever is already suspended or deleted
update auth.users u
   set banned_until = '2999-12-31 23:59:59+00'::timestamptz
 where u.banned_until is distinct from '2999-12-31 23:59:59+00'::timestamptz
   and exists (select 1 from public.profiles p
                where p.id = u.id and (p.deleted_at is not null or p.active is false));

-- and clear a ban that no longer matches the profile
update auth.users u
   set banned_until = null
 where u.banned_until is not null
   and exists (select 1 from public.profiles p
                where p.id = u.id and p.active is true and p.deleted_at is null);
