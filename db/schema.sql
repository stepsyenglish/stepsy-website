-- STEPSY database schema snapshot - project stepsy-portal (gragwxrldlovyncaawye)
-- Captured 2026-12-31 from the live project: schema, policies and grants only.
-- No rows, no student data, no emails, no phone numbers.
-- Regenerate with db/gen-schema.py after any schema change.

-- ============================================================
-- TABLES
-- ============================================================
admin_pay | rls=true | policies=1
announcements | rls=true | policies=3
assignments | rls=true | policies=4
attendance | rls=true | policies=4
audit_log | rls=true | policies=1
certificates | rls=true | policies=5
chat_access_log | rls=true | policies=0
chat_expiry_queue | rls=true | policies=0
chat_messages | rls=true | policies=0
chat_participants | rls=true | policies=1
chat_reports | rls=true | policies=1
chat_settings | rls=true | policies=1
chat_threads | rls=true | policies=1
final_projects | rls=true | policies=7
groups | rls=true | policies=5
level_projects | rls=true | policies=8
levels | rls=true | policies=4
materials | rls=true | policies=4
notifications | rls=true | policies=2
payments | rls=true | policies=6
payroll_payments | rls=true | policies=6
permission_catalog | rls=true | policies=1
person_code_history | rls=true | policies=1
person_code_overrides | rls=true | policies=1
placement_attempts | rls=true | policies=0
placement_item_log | rls=true | policies=0
placement_results | rls=true | policies=0
profiles | rls=true | policies=7
purge_log | rls=true | policies=0
ratings | rls=true | policies=8
reminder_log | rls=true | policies=1
requests | rls=true | policies=8
role_permission_defaults | rls=true | policies=1
role_permissions | rls=true | policies=4
sessions | rls=true | policies=6
settings | rls=true | policies=4
signup_requests | rls=true | policies=3
student_notes | rls=true | policies=2
student_policy_notices | rls=true | policies=1
student_prices | rls=true | policies=1
students | rls=true | policies=6
submissions | rls=true | policies=6
teacher_leave | rls=true | policies=4
teacher_pay_overrides | rls=true | policies=4
teacher_payouts | rls=true | policies=5
teachers | rls=true | policies=4
user_permissions | rls=true | policies=3
user_roles | rls=true | policies=3

-- ============================================================
-- POLICIES
-- ============================================================
admin_pay | admin_pay_read | SELECT | authenticated | (is_active_user() AND ((user_id = auth.uid()) OR (is_admin() AND can_any(ARRAY['payments.view'::text]))))
announcements | ann_read | SELECT | authenticated | ((archived = false) AND (publish_at <= now()) AND ((is_admin() AND has_permission('content.manage'::text)) OR (audience = 'all'::text) OR ((audience = 'students'::text) AND (EXISTS ( SELECT 1 FROM students s WHERE (s.id = auth.uid())))) OR ((audience = 'teachers'::text) AND (EXISTS ( SELECT 1 FROM teachers t WHERE (t.id = auth.uid())))) OR ((audience = 'group'::text) AND ((EXISTS ( SELECT 1 FROM students s WHERE ((s.id = auth.uid()) AND (s.group_id = announcements.group_id)))) OR ((group_id IS NOT NULL) AND is_teacher_of(group_id)))) OR ((audience = 'level'::text) AND (EXISTS ( SELECT 1 FROM students s WHERE ((s.id = auth.uid()) AND (COALESCE(s.level_no, s.level) = announcements.level_no)))))))
announcements | ann_update | UPDATE | authenticated | ((is_admin() AND has_permission('content.manage'::text)) OR (created_by = auth.uid()))
announcements | ann_write | INSERT | authenticated | -
assignments | assign_delete | DELETE | authenticated | (((is_admin() AND can_any(ARRAY['lessons.content'::text, 'groups.manage'::text])) OR is_teacher_of(group_id)) AND (NOT assignment_has_submissions(id)))
assignments | assign_read | SELECT | authenticated | ((is_admin() AND can_any(ARRAY['lessons.content'::text, 'groups.manage'::text])) OR is_teacher_of(group_id) OR (EXISTS ( SELECT 1 FROM students s WHERE ((s.id = auth.uid()) AND (s.group_id = assignments.group_id)))))
assignments | assign_update | UPDATE | authenticated | ((is_admin() AND can_any(ARRAY['lessons.content'::text, 'groups.manage'::text])) OR is_teacher_of(group_id))
assignments | assign_write | INSERT | authenticated | -
attendance | attendance_active_only | ALL | authenticated | is_active_user()
attendance | attendance_read | SELECT | authenticated | (is_admin() OR (student_id = auth.uid()) OR (session_id IN ( SELECT sessions.id FROM sessions WHERE (sessions.group_id IN ( SELECT my_teacher_group_ids() AS my_teacher_group_ids)))))
attendance | attendance_teacher_insert | INSERT | authenticated | -
attendance | attendance_teacher_write | UPDATE | authenticated | (is_admin() OR (EXISTS ( SELECT 1 FROM sessions se WHERE ((se.id = attendance.session_id) AND is_teacher_of(se.group_id) AND (COALESCE(se.created_at, now()) > (now() - '48:00:00'::interval))))))
audit_log | audit_log_admin_read | SELECT | authenticated | (is_admin() AND has_permission('audit.view'::text))
certificates | cert_admin_delete | DELETE | authenticated | (is_admin() AND can_any(ARRAY['students.create'::text, 'reports.academic'::text]))
certificates | cert_admin_insert | INSERT | authenticated | -
certificates | cert_admin_select | SELECT | authenticated | (is_admin() AND can_any(ARRAY['students.create'::text, 'reports.academic'::text]))
certificates | cert_admin_update | UPDATE | authenticated | (is_admin() AND can_any(ARRAY['students.create'::text, 'reports.academic'::text]))
certificates | cert_student_read | SELECT | authenticated | (is_active_user() AND (student_id = auth.uid()))
chat_participants | chat_participants_select | SELECT | public | ((user_id = auth.uid()) OR chat_is_participant(thread_id) OR chat_is_oversight())
chat_reports | chat_reports_select | SELECT | public | ((reporter_id = auth.uid()) OR chat_is_oversight())
chat_settings | chat_settings_read | SELECT | public | (auth.uid() IS NOT NULL)
chat_threads | chat_threads_select | SELECT | public | (chat_is_participant(id) OR chat_is_oversight())
final_projects | fp_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('lessons.content'::text))
final_projects | fp_admin_select | SELECT | authenticated | (is_admin() AND has_permission('lessons.content'::text))
final_projects | fp_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('lessons.content'::text))
final_projects | fp_student_insert | INSERT | authenticated | -
final_projects | fp_student_read | SELECT | authenticated | (is_active_user() AND (student_id = auth.uid()))
final_projects | fp_student_update | UPDATE | authenticated | (is_active_user() AND (student_id = auth.uid()) AND (status <> 'graded'::text))
final_projects | fp_teacher_all | ALL | authenticated | (is_active_user() AND (EXISTS ( SELECT 1 FROM students s WHERE ((s.id = final_projects.student_id) AND is_teacher_of(s.group_id)))))
groups | groups_active_only | ALL | authenticated | is_active_user()
groups | groups_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('groups.manage'::text))
groups | groups_admin_insert | INSERT | authenticated | -
groups | groups_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('groups.manage'::text))
groups | groups_read | SELECT | authenticated | (is_admin() OR (teacher_id = auth.uid()) OR (id = my_student_group()))
level_projects | lp_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('lessons.content'::text))
level_projects | lp_admin_select | SELECT | authenticated | (is_admin() AND has_permission('lessons.content'::text))
level_projects | lp_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('lessons.content'::text))
level_projects | lp_admin_write | INSERT | authenticated | -
level_projects | lp_student_insert | INSERT | authenticated | -
level_projects | lp_student_read | SELECT | authenticated | (is_active_user() AND (student_id = auth.uid()))
level_projects | lp_student_update | UPDATE | authenticated | (is_active_user() AND (student_id = auth.uid()) AND (status <> 'graded'::text))
level_projects | lp_teacher_all | ALL | authenticated | (is_active_user() AND (EXISTS ( SELECT 1 FROM students s WHERE ((s.id = level_projects.student_id) AND is_teacher_of(s.group_id)))))
levels | levels_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('settings.manage'::text))
levels | levels_admin_insert | INSERT | authenticated | -
levels | levels_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('settings.manage'::text))
levels | levels_read | SELECT | authenticated | is_active_user()
materials | mat_read | SELECT | authenticated | ((is_admin() AND can_any(ARRAY['lessons.content'::text, 'groups.manage'::text])) OR ((group_id IS NOT NULL) AND is_teacher_of(group_id)) OR (EXISTS ( SELECT 1 FROM students s WHERE ((s.id = auth.uid()) AND (((materials.group_id IS NOT NULL) AND (s.group_id = materials.group_id)) OR ((materials.group_id IS NULL) AND (materials.level_no IS NOT NULL) AND (COALESCE(s.level_no, s.level) = materials.level_no)))))))
materials | mat_write | INSERT | authenticated | -
materials | materials_admin_delete | DELETE | authenticated | (EXISTS ( SELECT 1 FROM profiles p WHERE ((p.id = auth.uid()) AND (p.role = 'admin'::text))))
materials | materials_admin_update | UPDATE | authenticated | (EXISTS ( SELECT 1 FROM profiles p WHERE ((p.id = auth.uid()) AND (p.role = 'admin'::text))))
notifications | notifications_read | SELECT | authenticated | (user_id = auth.uid())
notifications | notifications_update | UPDATE | authenticated | (user_id = auth.uid())
payments | payments_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('payments.refund.approve'::text))
payments | payments_admin_insert | INSERT | authenticated | -
payments | payments_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('payments.record'::text))
payments | payments_finance_read | SELECT | authenticated | (is_active_user() AND has_permission('finance.view_totals'::text))
payments | payments_read | SELECT | authenticated | (is_active_user() AND ((is_admin() AND can_any(ARRAY['payments.view'::text, 'payments.view.status'::text])) OR (student_id = auth.uid())))
payments | payments_student_update | UPDATE | authenticated | (is_active_user() AND (student_id = auth.uid()) AND (status = ANY (ARRAY['due'::text, 'partial'::text])))
payroll_payments | pay_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('payments.record'::text))
payroll_payments | pay_admin_insert | INSERT | authenticated | -
payroll_payments | pay_admin_select | SELECT | authenticated | (is_admin() AND has_permission('payments.view'::text))
payroll_payments | pay_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('payments.record'::text))
payroll_payments | pay_finance_read | SELECT | authenticated | (is_active_user() AND has_permission('finance.view_totals'::text))
payroll_payments | pay_teacher_read | SELECT | authenticated | (is_active_user() AND (teacher_id = auth.uid()))
permission_catalog | read_permission_catalog | SELECT | authenticated | has_permission('roles.change'::text)
person_code_history | pch_admin_read | SELECT | authenticated | (is_admin() AND has_permission('ids.override'::text))
person_code_overrides | pco_admin_read | SELECT | authenticated | (is_admin() AND has_permission('ids.override'::text))
profiles | profiles_active_only | ALL | authenticated | is_active_user()
profiles | profiles_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('admins.create'::text))
profiles | profiles_admin_insert | INSERT | authenticated | -
profiles | profiles_admin_update | UPDATE | authenticated | (is_admin() AND can_any(ARRAY['students.create'::text, 'teachers.manage'::text, 'admins.create'::text]))
profiles | profiles_read | SELECT | authenticated | ((id = auth.uid()) OR is_admin())
profiles | profiles_self_update | UPDATE | authenticated | (id = auth.uid())
profiles | profiles_support_student_read | SELECT | authenticated | (is_support() AND (role = 'student'::text) AND has_permission('students.view_personal'::text))
ratings | ratings_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('ratings.write'::text))
ratings | ratings_admin_insert | INSERT | authenticated | -
ratings | ratings_admin_select | SELECT | authenticated | (is_admin() AND has_permission('ratings.write'::text))
ratings | ratings_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('ratings.write'::text))
ratings | ratings_subject_read | SELECT | authenticated | ((subject_id = auth.uid()) AND visible_to_subject)
ratings | ratings_teacher_insert | INSERT | authenticated | -
ratings | ratings_teacher_read | SELECT | authenticated | ((rater_id = auth.uid()) OR ((subject_role = 'student'::text) AND is_my_student(subject_id)))
ratings | ratings_teacher_update | UPDATE | authenticated | (rater_id = auth.uid())
reminder_log | rl_admin_read | SELECT | authenticated | (is_admin() AND can_any(ARRAY['settings.manage'::text, 'audit.view'::text]))
requests | requests_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('requests.view'::text))
requests | requests_admin_select | SELECT | authenticated | (is_admin() AND has_permission('requests.view'::text))
requests | requests_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('requests.view'::text))
requests | requests_student_delete | DELETE | authenticated | (is_active_user() AND (student_id = auth.uid()) AND (status = 'open'::text))
requests | requests_student_insert | INSERT | authenticated | -
requests | requests_student_read | SELECT | authenticated | (is_active_user() AND (student_id = auth.uid()))
requests | requests_support_read | SELECT | authenticated | is_support()
requests | requests_teacher_read | SELECT | authenticated | (is_active_user() AND (type = 'absence'::text) AND (EXISTS ( SELECT 1 FROM students s WHERE ((s.id = requests.student_id) AND is_teacher_of(s.group_id)))))
role_permission_defaults | read_role_permission_defaults | SELECT | authenticated | has_permission('roles.change'::text)
role_permissions | delete_role_permissions | DELETE | authenticated | has_permission('roles.change'::text)
role_permissions | read_role_permissions | SELECT | authenticated | has_permission('roles.change'::text)
role_permissions | update_role_permissions | UPDATE | authenticated | has_permission('roles.change'::text)
role_permissions | write_role_permissions | INSERT | authenticated | -
sessions | sessions_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('groups.manage'::text))
sessions | sessions_admin_insert | INSERT | authenticated | -
sessions | sessions_admin_select | SELECT | authenticated | (is_admin() AND can_any(ARRAY['groups.manage'::text, 'lessons.content'::text]))
sessions | sessions_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('groups.manage'::text))
sessions | sessions_read | SELECT | authenticated | (is_admin() OR (group_id IN ( SELECT my_teacher_group_ids() AS my_teacher_group_ids)) OR (group_id = my_student_group()))
sessions | sessions_teacher_write | UPDATE | authenticated | (is_admin() OR (is_teacher_of(group_id) AND (COALESCE(created_at, now()) > (now() - '48:00:00'::interval))))
settings | settings_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('settings.manage'::text))
settings | settings_admin_insert | INSERT | authenticated | -
settings | settings_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('settings.manage'::text))
settings | settings_read | SELECT | authenticated | is_active_user()
signup_requests | signup_requests_deleted_read | SELECT | authenticated | (is_admin() AND has_permission('requests.view'::text) AND (deleted_at IS NOT NULL))
signup_requests | signup_requests_read | SELECT | authenticated | (is_admin() AND (deleted_at IS NULL) AND (((assigned_to = auth.uid()) AND has_permission('signups.handle'::text)) OR has_permission('signups.assign'::text)))
signup_requests | signup_requests_update | UPDATE | authenticated | (is_admin() AND (((assigned_to = auth.uid()) AND has_permission('signups.handle'::text)) OR has_permission('signups.assign'::text)))
student_notes | notes_insert | INSERT | authenticated | -
student_notes | notes_read | SELECT | authenticated | ((is_admin() AND has_permission('students.view_personal'::text)) OR (author_id = auth.uid()) OR (EXISTS ( SELECT 1 FROM students s WHERE ((s.id = student_notes.student_id) AND is_teacher_of(s.group_id)))))
student_policy_notices | own_notice | SELECT | authenticated | ((student_id = auth.uid()) AND (EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.active = true)))))
student_prices | student_prices_read | SELECT | authenticated | (is_active_user() AND is_admin() AND can_any(ARRAY['payments.view'::text]))
students | students_active_only | ALL | authenticated | is_active_user()
students | students_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('students.create'::text))
students | students_admin_insert | INSERT | authenticated | -
students | students_admin_update | UPDATE | authenticated | (is_admin() AND can_any(ARRAY['students.create'::text, 'students.assign_group'::text]))
students | students_read | SELECT | authenticated | (is_admin() OR (id = auth.uid()) OR (group_id IN ( SELECT my_teacher_group_ids() AS my_teacher_group_ids)))
students | students_support_read | SELECT | authenticated | is_support()
submissions | sub_delete | DELETE | authenticated | ((is_admin() AND can_any(ARRAY['lessons.content'::text, 'groups.manage'::text])) OR (EXISTS ( SELECT 1 FROM assignments a WHERE ((a.id = submissions.assignment_id) AND is_teacher_of(a.group_id)))))
submissions | sub_delete_own | DELETE | authenticated | ((student_id = auth.uid()) AND (graded_at IS NULL))
submissions | sub_grade | UPDATE | authenticated | ((is_admin() AND can_any(ARRAY['lessons.content'::text, 'groups.manage'::text])) OR (EXISTS ( SELECT 1 FROM assignments a WHERE ((a.id = submissions.assignment_id) AND is_teacher_of(a.group_id)))))
submissions | sub_insert | INSERT | authenticated | -
submissions | sub_read | SELECT | authenticated | (is_admin() OR (student_id = auth.uid()) OR (EXISTS ( SELECT 1 FROM assignments a WHERE ((a.id = submissions.assignment_id) AND is_teacher_of(a.group_id)))))
submissions | sub_update_student | UPDATE | authenticated | ((student_id = auth.uid()) AND (graded_at IS NULL))
teacher_leave | leave_insert | INSERT | authenticated | -
teacher_leave | leave_read | SELECT | authenticated | (is_admin() OR (teacher_id = auth.uid()))
teacher_leave | leave_update | UPDATE | public | (is_admin() AND has_permission('leave.approve'::text))
teacher_leave | teacher_leave_support_read | SELECT | authenticated | (EXISTS ( SELECT 1 FROM profiles p WHERE ((p.id = auth.uid()) AND (p.role = 'admin'::text) AND (p.admin_role = 'support'::text))))
teacher_pay_overrides | tpo_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('payments.record'::text))
teacher_pay_overrides | tpo_admin_insert | INSERT | authenticated | -
teacher_pay_overrides | tpo_admin_read | SELECT | authenticated | (is_admin() AND has_permission('payments.view'::text))
teacher_pay_overrides | tpo_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('payments.record'::text))
teacher_payouts | tp_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('payments.record'::text))
teacher_payouts | tp_admin_insert | INSERT | authenticated | -
teacher_payouts | tp_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('payments.record'::text))
teacher_payouts | tp_finance_read | SELECT | authenticated | (is_active_user() AND has_permission('finance.view_totals'::text))
teacher_payouts | tp_teacher_read | SELECT | authenticated | ((teacher_id = auth.uid()) OR (is_admin() AND has_permission('payments.view'::text)))
teachers | teachers_admin_delete | DELETE | authenticated | (is_admin() AND has_permission('teachers.manage'::text))
teachers | teachers_admin_insert | INSERT | authenticated | -
teachers | teachers_admin_update | UPDATE | authenticated | (is_admin() AND has_permission('teachers.manage'::text))
teachers | teachers_read | SELECT | authenticated | ((id = auth.uid()) OR (is_admin() AND can_any(ARRAY['teachers.manage'::text, 'teachers.create'::text, 'payments.view'::text, 'finance.view_totals'::text, 'pricing.manage'::text])))
user_permissions | up_delete | DELETE | authenticated | (has_permission('roles.change'::text) AND (is_owner() OR (NOT (EXISTS ( SELECT 1 FROM user_roles ur WHERE ((ur.user_id = user_permissions.user_id) AND (ur.role = 'owner'::text)))))))
user_permissions | up_insert | INSERT | authenticated | -
user_permissions | up_read | SELECT | authenticated | ((user_id = auth.uid()) OR has_permission('roles.change'::text))
user_roles | delete_user_roles | DELETE | authenticated | (has_permission('roles.change'::text) AND ((role <> 'owner'::text) OR is_owner()))
user_roles | read_user_roles | SELECT | authenticated | has_permission('roles.change'::text)
user_roles | write_user_roles | INSERT | authenticated | -

-- ============================================================
-- VIEWS
-- ============================================================
attendance_absentees | opts=security_invoker=true
attendance_by_group | opts=security_invoker=true
groups_safe | opts=security_invoker=true
profiles_safe | opts=security_invoker=true
sales_by_month | opts=security_invoker=true
student_progress | opts=security_invoker=true
student_scores | opts=security_invoker=true
teacher_earnings | opts=security_invoker=true
teacher_payroll | opts=security_invoker=true
teacher_scores | opts=security_invoker=true

-- ============================================================
-- FUNCTIONS
-- ============================================================
_admin_bootstrap_data(p_include_money boolean) | definer | anon=false auth=true
_tb_people_fix() | invoker | anon=true auth=true
_x() | invoker | anon=true auth=true
add_user_role(p_user uuid, p_role text) | definer | anon=false auth=true
admin_add_extra_session(p_group_id uuid, p_date date, p_time time without time zone, p_duration_min integer) | definer | anon=false auth=true
admin_bootstrap(p_include_money boolean) | definer | anon=false auth=true
admin_confirm_payment(p_payment_id uuid) | definer | anon=false auth=true
admin_create_private_group(p_student uuid, p_name text, p_level integer, p_level_no integer, p_teacher uuid, p_days integer[], p_start text, p_dur integer) | definer | anon=false auth=true
admin_create_student_price(p_student uuid, p_level integer, p_amount numeric, p_note text) | definer | anon=false auth=true
admin_create_user(p_email text, p_password text, p_role text, p_full_name text, p_phone text, p_level integer) | definer | anon=false auth=true
admin_delete_group(p_id uuid, p_reason text, p_hard boolean) | definer | anon=false auth=true
admin_delete_leave(p_id uuid, p_reason text, p_hard boolean) | definer | anon=false auth=true
admin_delete_signup(p_id uuid, p_reason text, p_hard boolean) | definer | anon=false auth=true
admin_delete_student(p_id uuid, p_reason text, p_hard boolean) | definer | anon=false auth=true
admin_generate_sessions(p_group_id uuid, p_from date, p_to date) | definer | anon=false auth=true
admin_group_money(p_group uuid) | definer | anon=false auth=true
admin_group_restore(p_id uuid) | definer | anon=false auth=true
admin_move_student(uid uuid, new_group uuid, reason text) | definer | anon=false auth=true
admin_pay_teacher(p_teacher_id uuid, p_month date) | definer | anon=false auth=true
admin_promote_student(p_student uuid, p_outcome text, p_new_group uuid, p_new_price numeric, p_note text) | definer | anon=false auth=true
admin_rank(p_role text) | invoker | anon=true auth=true
admin_record_payment(p_student uuid, p_period text, p_amount numeric, p_method text, p_reference text, p_paid_on date, p_due_on date, p_status text) | definer | anon=false auth=true
admin_restore_student(p_id uuid) | definer | anon=false auth=true
admin_set_active(uid uuid, is_active boolean) | definer | anon=false auth=true
admin_set_admin_pay(p_user uuid, p_salary numeric) | definer | anon=false auth=true
admin_set_password(p_uid uuid, p_password text) | definer | anon=false auth=true
admin_set_session_counted(p_session uuid, p_counted boolean) | definer | anon=false auth=true
admin_set_student_price(p_student uuid, p_level integer, p_amount numeric, p_note text) | definer | anon=false auth=true
admin_set_teacher_pay(p_teacher_id uuid, p_mode text, p_hourly numeric, p_monthly numeric, p_start date, p_end date) | definer | anon=false auth=true
admin_set_teacher_rate(p_teacher_id uuid, p_rate numeric) | definer | anon=false auth=true
admin_signup_delete(p_id uuid, p_reason text) | definer | anon=false auth=true
admin_signup_restore(p_id uuid) | definer | anon=false auth=true
admin_update_student(uid uuid, p_level integer, p_group uuid) | definer | anon=false auth=true
assignment_has_submissions(aid uuid) | definer | anon=false auth=true
audit_submission_delete() | definer | anon=false auth=true
can_any(p_perms text[]) | definer | anon=false auth=true
cancel_session(p_session_id uuid, p_reason text) | definer | anon=false auth=true
chat_access_log_read(p_limit integer) | definer | anon=false auth=true
chat_access_log_read_v2(p_limit integer) | definer | anon=false auth=true
chat_admin_delete_message(p_id uuid) | definer | anon=false auth=true
chat_admin_feed(p_limit integer) | definer | anon=false auth=true
chat_admin_set_enabled(p_on boolean) | definer | anon=false auth=true
chat_admin_whoami() | definer | anon=false auth=true
chat_attach_image(p_message uuid, p_path text, p_mime text, p_bytes bigint, p_width integer) | definer | anon=false auth=true
chat_attachment_access(p_message uuid) | definer | anon=false auth=true
chat_can_send(p_thread uuid) | definer | anon=false auth=true
chat_file_can_read(p_name text) | definer | anon=false auth=true
chat_file_can_write(p_name text) | definer | anon=false auth=true
chat_file_ext(p_name text) | invoker | anon=false auth=true
chat_file_message(p_name text) | invoker | anon=false auth=true
chat_file_thread(p_name text) | invoker | anon=false auth=true
chat_has(p_permission text) | definer | anon=false auth=true
chat_has_explicit(p_permission text) | definer | anon=false auth=true
chat_inbox() | definer | anon=false auth=true
chat_inbox_v2() | definer | anon=false auth=true
chat_is_oversight() | definer | anon=false auth=true
chat_is_participant(p_thread uuid) | definer | anon=false auth=true
chat_mark_read(p_thread uuid) | definer | anon=false auth=true
chat_open_thread(p_kind text, p_counterparty uuid, p_group uuid) | definer | anon=false auth=true
chat_oversight_banner(p_thread uuid) | definer | anon=false auth=true
chat_oversight_open(p_thread uuid) | definer | anon=false auth=true
chat_purge(p_thread uuid, p_reason text, p_confirm text) | definer | anon=false auth=true
chat_purge_failed(p_thread uuid, p_reason text, p_detail jsonb) | definer | anon=false auth=true
chat_purge_message_excerpts(p_now timestamp with time zone, p_months integer) | definer | anon=false auth=false
chat_purge_preview(p_thread uuid) | definer | anon=false auth=true
chat_queue_expired_attachments(p_now timestamp with time zone) | definer | anon=false auth=false
chat_report_file(p_message uuid, p_reason text, p_category text) | definer | anon=false auth=true
chat_report_handle(p_report uuid, p_status text, p_note text) | definer | anon=false auth=true
chat_require_enabled() | definer | anon=false auth=true
chat_resume(p_thread uuid, p_reason text) | definer | anon=false auth=true
chat_retention_months() | definer | anon=true auth=true
chat_send(p_thread uuid, p_body text) | definer | anon=false auth=true
chat_set_enabled(p_on boolean) | definer | anon=false auth=true
chat_set_settings(p_retention_months integer, p_purge_grace_days integer, p_poll_seconds integer, p_attachment_retention_days integer, p_attachment_max_bytes bigint, p_attachment_max_width integer, p_audit_retention_months integer) | definer | anon=false auth=true
chat_stop(p_thread uuid, p_reason text) | definer | anon=false auth=true
chat_sweep_audit(p_now timestamp with time zone) | definer | anon=false auth=true
chat_thread_read(p_thread uuid, p_mode text, p_reason text) | definer | anon=false auth=true
chat_user_has_role(p_user uuid, p_role text) | definer | anon=false auth=true
chat_user_is_admin(p_user uuid) | definer | anon=false auth=true
close_level(p_student_id uuid, p_level_no integer) | definer | anon=false auth=true
convert_signup_request(p_id uuid, p_email text, p_password text, p_level integer) | definer | anon=false auth=true
create_request(p_type text, p_body text, p_session_id uuid) | definer | anon=false auth=true
create_student_policy_notice() | definer | anon=false auth=true
create_teacher_leave(p_starts_on date, p_ends_on date, p_reason text) | definer | anon=false auth=true
decide_person_code_override(p_id uuid, p_approve boolean) | definer | anon=false auth=true
expired_submission_paths() | definer | anon=false auth=true
get_placement_result(p_token uuid) | definer | anon=true auth=true
grades_purge_apply(p_scope text, p_group uuid, p_level integer, p_students uuid[], p_reason text, p_confirm text) | definer | anon=false auth=true
grades_purge_can() | definer | anon=false auth=true
grades_purge_preview(p_scope text, p_group uuid, p_level integer) | definer | anon=false auth=true
grades_purge_set(p_allowed boolean) | definer | anon=false auth=true
has_permission(p_perm text, p_scope uuid) | definer | anon=false auth=true
has_phone(p_text text) | invoker | anon=true auth=true
is_active_user() | definer | anon=false auth=true
is_admin() | definer | anon=false auth=true
is_my_student(p_student uuid) | definer | anon=false auth=true
is_owner() | definer | anon=false auth=true
is_support() | definer | anon=false auth=true
is_teacher_of(gid uuid) | definer | anon=false auth=true
issue_final_certificate(p_student_id uuid) | definer | anon=false auth=true
log_change() | definer | anon=false auth=true
log_permission_change() | definer | anon=false auth=true
log_placement_item(p_session_id uuid, p_item_id text, p_kind text, p_item_level integer, p_est_level numeric, p_correct boolean, p_ms integer) | definer | anon=true auth=true
log_role_change() | definer | anon=false auth=true
mark_homework_done() | definer | anon=false auth=true
my_admin_role() | definer | anon=false auth=true
my_admin_roles() | definer | anon=false auth=true
my_group_people() | definer | anon=false auth=true
my_perms() | definer | anon=false auth=true
my_role() | definer | anon=false auth=true
my_status() | definer | anon=false auth=true
my_student_group() | definer | anon=false auth=true
my_student_score() | definer | anon=false auth=true
my_teacher_group_ids() | definer | anon=false auth=true
my_teacher_score() | definer | anon=false auth=true
payments_student_guard() | definer | anon=false auth=true
people_directory() | definer | anon=false auth=true
pgrst_probe() | invoker | anon=true auth=true
placement_drop_result(p_token uuid) | definer | anon=false auth=true
placement_free_state() | definer | anon=false auth=true
postpone_session(p_session_id uuid, p_new_starts_at timestamp with time zone, p_reason text) | definer | anon=false auth=true
profiles_guard_student_columns() | definer | anon=false auth=true
profiles_person_code_del() | definer | anon=false auth=true
profiles_person_code_ins() | definer | anon=false auth=true
profiles_person_code_upd() | invoker | anon=true auth=true
profiles_prune_stale_roles() | definer | anon=false auth=true
profiles_sync_admin_role() | definer | anon=false auth=true
profiles_sync_auth_ban() | definer | anon=false auth=true
protect_owner() | definer | anon=false auth=true
protect_owner_roles() | definer | anon=false auth=true
purge_expired_submissions() | definer | anon=false auth=true
rank_blocked(p_caller text, p_caller_rank integer, p_needed_rank integer) | invoker | anon=true auth=true
rate_limit_alert(p_secret text, p_kind text, p_count integer, p_key text) | definer | anon=true auth=true
rate_limit_config() | definer | anon=true auth=true
rating_criteria(p_role text) | definer | anon=false auth=true
rating_score(p_scores jsonb, p_role text) | invoker | anon=true auth=true
ratings_before_write() | invoker | anon=true auth=true
remove_user_role(p_user uuid, p_role text) | definer | anon=false auth=true
request_person_code_override(p_user uuid, p_new_code text, p_reason text) | definer | anon=false auth=true
reset_role_permissions(p_role text) | definer | anon=false auth=true
role_permissions_guard() | definer | anon=false auth=true
run_reminders() | definer | anon=false auth=true
run_reminders_admin() | definer | anon=false auth=true
save_placement_result(p_level integer, p_cefr text, p_total integer, p_count integer) | definer | anon=true auth=true
save_session(p_group_id uuid, p_starts_at timestamp with time zone, p_topic text, p_recording_url text, p_rating numeric, p_rows jsonb) | definer | anon=false auth=true
save_teacher_rating(p_teacher uuid, p_level integer, p_scores jsonb, p_comment text, p_reason text) | definer | anon=false auth=true
sessions_status_guard() | definer | anon=false auth=true
set_admin_role(p_target uuid, p_role text) | definer | anon=false auth=true
set_my_password(p_new text) | definer | anon=false auth=true
set_role_permission(p_role text, p_permission text, p_enabled boolean) | definer | anon=false auth=true
set_signup_responsible(p_user uuid, p_move_open boolean) | definer | anon=false auth=true
set_user_permission(p_user uuid, p_permission text, p_enabled boolean) | definer | anon=false auth=true
signup_handlers() | definer | anon=false auth=true
signup_inbox_stats() | definer | anon=false auth=true
signup_requests_fill_placement() | invoker | anon=true auth=true
signup_requests_ins() | definer | anon=false auth=true
signup_requests_link_result() | definer | anon=false auth=true
signup_requests_notify() | definer | anon=false auth=true
signup_requests_upd() | invoker | anon=true auth=true
signup_responsible() | definer | anon=false auth=true
snapshot_person_code() | definer | anon=false auth=true
snapshot_person_code_upd() | invoker | anon=true auth=true
srv_login_fail(p_secret text, p_ident text) | definer | anon=true auth=true
srv_login_fail(p_secret text, p_ident text, p_ip text) | definer | anon=true auth=true
srv_login_gate(p_secret text, p_ip text, p_ident text) | definer | anon=true auth=true
srv_login_lookup(p_secret text, p_ident text) | definer | anon=true auth=true
srv_login_ok(p_secret text, p_ident text) | definer | anon=true auth=true
srv_signup_create(p_secret text, p_name text, p_whatsapp text, p_email text, p_test_level text, p_country text, p_city text, p_plan text, p_promo text, p_placement text, p_region text, p_lang text, p_test_token uuid, p_promo_pct integer, p_note text) | definer | anon=true auth=true
srv_signup_drop(p_secret text, p_id uuid) | definer | anon=true auth=true
srv_signup_promo(p_secret text, p_id uuid, p_pct integer) | definer | anon=false auth=true
srv_signup_recent(p_secret text, p_name text, p_whatsapp text, p_email text, p_seconds integer) | definer | anon=true auth=true
srv_signup_sheet(p_secret text, p_id uuid, p_ok boolean, p_error text) | definer | anon=true auth=true
stamp_placement_identity(p_token uuid, p_name text, p_whatsapp text, p_email text) | definer | anon=true auth=true
stepsy_audit_grade_unset() | definer | anon=false auth=true
stepsy_audit_signup_delete() | definer | anon=false auth=true
student_bootstrap() | definer | anon=false auth=true
student_bootstrap_v2() | definer | anon=false auth=true
student_chat_on() | definer | anon=true auth=true
submit_placement_attempt(p_name text, p_whatsapp text, p_level integer, p_cefr text, p_score jsonb, p_writing jsonb, p_source text) | definer | anon=true auth=true
sync_admin_role(p_user uuid) | definer | anon=false auth=true
teacher_attendance_rate(p_teacher uuid) | definer | anon=false auth=true
teacher_bootstrap() | definer | anon=false auth=true
teacher_bootstrap_v2() | definer | anon=false auth=true
teacher_grade(p numeric) | invoker | anon=true auth=true
teacher_leaderboard() | definer | anon=false auth=true
teacher_pay_overrides_guard() | definer | anon=false auth=true
teacher_score_now(p_teacher uuid) | definer | anon=false auth=true
user_permissions_guard() | definer | anon=false auth=true
verify_certificate(p_code text) | definer | anon=true auth=true
