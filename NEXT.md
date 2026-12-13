# Queue after 13 Dec 20:06 (repo commit at the time of writing)

Every item: build from this repo, prove on `preview-test`, then `main`, then a screenshot.
`./deploy-branch.sh preview-test` then `./deploy-branch.sh main`; postcheck runs inside.

## Top of the queue (added 13 Dec 20:45)

**Payment status on the Students screen** - highest priority, it tells him a student owes money.
Reviewer's read-only check found the old behaviour back: 9 of 10 students read "Behind" with nothing
due, an instalment dated 01/01/2027 reads Behind, the summary cards read Paid 2 / Partial 0 / Behind 2
instead of Paid 2 / Upcoming 1 / Overdue 1, and the Nothing due / Upcoming / Overdue labels are gone.
FOUND IT (13 Dec 20:53): bundle-admin-2b.v1.js, `function payState(sid) { var p = lastPay(sid);
return p ? (p.status || 'due') : 'due'; }`. A student with no payment row at all reads "due" (Behind),
and the state comes from the LAST payment rather than the earliest unpaid instalment. The tag renderer
beside it falls through to `return tag(t('due'), 'bad')` for anything it does not recognise. That one
function explains all four symptoms the reviewer saw.

Fix the computation, not the label: status must come from the earliest unpaid
instalment - nothing unpaid = Nothing due, due date in the future = Upcoming, past = Overdue, and a
part-paid instalment = Partial. Prove on preview against the same 10 rows, then production.

**Settings audit log** - second audit screen, under Settings, not in the main navigation. Its record
column printed raw table names (31 of 100 rows on the reviewer's check). Prove the column reads words
on a row that actually has a record.

## Done and proven on production
- show-password: pinned right, one toggle per field, login/student/teacher/admin + admin dialogs.
- name in English: name-en-fill.v1.js fills the English field from the Arabic one (student file).

## Next, in his order
1. **Lead request -> form opens and switches to student registration.** Not yet located in the
   code: `lead` appears in neither join.html nor sx-signup.js, so the flow lives in the admin
   bundles (bundle-admin-2a/2b) behind the «الطلبات» section. Start there: find the handler that
   opens the add-student form from a request row and check the role/tab it selects.
2. **Audit action keys read as words** (confirmed lost, seen on screen: rows show `signup_delete`,
   `password_set_refused`). Bundle-admin-2a/2b, the audit table renderer.
3. **Audit rows name the record, not the table** (same renderer).
4. **Sign-up table dates day/month/year** (2a).
5. **Leave status Pending/Approved** (2b).
6. **Student next-session bar** (portal-live.v115, student.html) - four deploys 15:11-15:20 lost.
7. **Chat closed line** (chat.js, chat/index.html).
8. **90-second role-note handoff** (portal-live.v115/v116, student.html, teacher.html).
9. **Build-guard reload** (build-guard.v1.js is intact; the loader tags in admin/student/teacher.html
   were lost).
10. **Suspended accounts out of roster and teacher list** (teacher-app.v1.js, teacher.html).
11. **Admin failure paths explain themselves** (admin.html, bundle-admin-2b).

## Traps found the hard way
- A deploy can silently omit a file while reporting success: always run `./postcheck.sh`.
- The service worker serves a cached admin.html after a deploy; reload with a query string
  (`/admin?nocache=1`) before believing what the browser shows.
- Pages wants md5 in the manifest if you ever go back to the raw API path; wrangler handles it.
- `functions/` must ship or /login 500s and /api/* disappears.
