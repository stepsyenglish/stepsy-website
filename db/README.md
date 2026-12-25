# Database notes — stepsy-portal

Schema, policies and grants live here as SQL files, one per change, named
`YYYY-MM-DD-what-it-did.sql`. The Supabase project is `gragwxrldlovyncaawye`
(`stepsy-portal`). No rows, student data, emails or phone numbers belong in this
folder: schema, policies, grants and function bodies only.

## Files
- `2026-12-24-certificates.sql` — certificate objects recorded from the live project.
- `2026-12-25-security-hardening.sql` — `security_invoker` on the three reporting views
  and the anon grants removed from three functions.

## Known state (checked 2026-12-25)
- 48 tables, all with `relrowsecurity = true`. No policy targets `anon`, `PUBLIC` or a
  literal `true` predicate. `anon` holds only INSERT/REFERENCES/TRIGGER/TRUNCATE, no
  SELECT/UPDATE/DELETE.
- Seven tables carry no policy at all, so only the service role reaches them:
  `chat_messages`, `chat_access_log`, `chat_expiry_queue`, `placement_attempts`,
  `placement_item_log`, `placement_results`, `purge_log`.
- Views `attendance_absentees`, `teacher_payroll`, `groups_safe` are `security_invoker`
  as of 2026-12-25. `attendance_absentees` and `teacher_payroll` are read only by the
  admin app; `groups_safe` is not referenced by any page.
- Functions `purge_expired_submissions()`, `expired_submission_paths()` and
  `chat_user_is_admin(uuid)` are no longer executable by `anon`.
  `chat_user_is_admin` keeps `authenticated` (chat policies call it).
- Advisor before the change: 3 errors, all "Security Definer View". Re-run the linter
  after any view or function change.
