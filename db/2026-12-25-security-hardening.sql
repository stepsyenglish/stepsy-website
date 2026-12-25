-- 2026-12-25 — security hardening (approved by the owner, relayed 02:53 EET)
-- Project: stepsy-portal (gragwxrldlovyncaawye). Applied 2026-12-25 ~02:55 EET.
-- Advisor before: 3 errors, all "Security Definer View". After: none of them.
--
-- Why: the three views ran with the view owner's rights, so the role checks written
-- inside them were the only guard and the base tables' RLS never applied. Each view
-- carried its own predicate (is_admin(), has_permission('finance.view_totals'),
-- teacher_id = auth.uid(), id = my_student_group()), so nothing leaked in practice,
-- but a new column, table or policy would not be mirrored by that hand-written guard.
-- The three functions were executable by anon through the default PUBLIC grant.

alter view public.attendance_absentees set (security_invoker = true);
alter view public.teacher_payroll     set (security_invoker = true);
alter view public.groups_safe         set (security_invoker = true);

revoke execute on function public.purge_expired_submissions() from public;
revoke execute on function public.expired_submission_paths() from public;
revoke execute on function public.chat_user_is_admin(uuid) from public;

grant execute on function public.chat_user_is_admin(uuid) to authenticated;
grant execute on function public.purge_expired_submissions() to service_role;
grant execute on function public.expired_submission_paths() to service_role;

-- Same session, second step: the two cleanup functions still carried an explicit
-- grant to anon, so revoking PUBLIC alone left them executable by anon.
revoke execute on function public.purge_expired_submissions() from anon;
revoke execute on function public.expired_submission_paths() from anon;

-- Verification (expect security_invoker=true on all three views, and anon_exec=false
-- on all three functions):
--   select c.relname, coalesce(array_to_string(c.reloptions, ','), '(definer)')
--   from pg_class c join pg_namespace n on n.oid = c.relnamespace
--   where n.nspname = 'public'
--     and c.relname in ('attendance_absentees','teacher_payroll','groups_safe');
--
--   select p.proname,
--          has_function_privilege('anon', p.oid, 'execute') as anon_exec,
--          has_function_privilege('authenticated', p.oid, 'execute') as auth_exec,
--          has_function_privilege('service_role', p.oid, 'execute') as svc_exec
--   from pg_proc p join pg_namespace n on n.oid = p.pronamespace
--   where n.nspname = 'public'
--     and p.proname in ('purge_expired_submissions','expired_submission_paths','chat_user_is_admin');

-- Rollback
-- alter view public.attendance_absentees reset (security_invoker);
-- alter view public.teacher_payroll     reset (security_invoker);
-- alter view public.groups_safe         reset (security_invoker);
-- grant execute on function public.purge_expired_submissions() to public;
-- grant execute on function public.expired_submission_paths() to public;
-- grant execute on function public.chat_user_is_admin(uuid) to public;
