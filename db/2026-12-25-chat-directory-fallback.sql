-- 2026-12-25 · the chat always has someone to talk to
--
-- people_directory() is what "New conversation" reads. It gave a student their own group's
-- teacher and a teacher their own students, plus the designated chat contact from
-- settings.chat.contact_user_id. With no contact configured (the default), a student with no
-- group yet, or a teacher with nobody assigned, saw an empty list, and the person behind the
-- thread had no name to show.
--
-- The rule from the owner (2026-12-25):
--   1. a student's default is their own teacher
--   2. a teacher's default is the office (an admin)
--   3. a configured contact still wins over both
--   4. never show an empty value: fall back to the role
--
-- (3) is already the last clause. This change only makes its target fall back to a stable admin
-- when no contact is configured: the oldest active owner, else the oldest active admin with a
-- name. Nothing else in the function changes; the same rows come back, plus that one office row.

CREATE OR REPLACE FUNCTION public.people_directory()
 RETURNS TABLE(id uuid, role text, full_name text, name_en text, person_code text, lang text, active boolean, group_id uuid, group_name text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select p.id, p.role, p.full_name, p.name_en, p.person_code, p.lang, p.active,
         s.group_id, g.name
  from public.profiles p
  left join public.students s on s.id = p.id
  left join public.groups g on g.id = s.group_id
  where public.is_admin()
     or public.is_support()
     or p.id = auth.uid()
     or (public.my_role() = 'teacher' and p.role = 'student'
         and s.group_id in (select public.my_teacher_group_ids()))
     or (public.my_role() = 'student' and p.role = 'teacher'
         and exists (select 1 from public.groups g2
                     where g2.id = public.my_student_group() and g2.teacher_id = p.id))
     or (public.my_role() in ('student', 'teacher')
         and p.active
         and p.id = coalesce(
               (select nullif(st.value ->> 'contact_user_id', '')::uuid
                  from public.settings st where st.key = 'chat'),
               (select p2.id from public.profiles p2
                 where p2.role = 'admin' and p2.active
                   and coalesce(p2.full_name, '') <> ''
                 order by (p2.admin_role = 'owner') desc nulls last, p2.created_at
                 limit 1)));
$function$;
