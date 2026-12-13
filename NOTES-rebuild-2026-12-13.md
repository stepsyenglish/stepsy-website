# Rebuild notes - 13 Dec 2026 (after the 16:10 rollback)

## Why today's front-end work is missing

Deploy 47049434 (16:10) carried 32 front-end files restored from the 10 Dec source
repo, i.e. older than today's fixes. Any deploy before 16:10 that touched one of
those files lost its change. Live now equals this tree byte-for-byte on the files
compared (chat.js 28070, bundle-admin-2a 360962, portal-live.v115 338510).

Database work is untouched: RLS policies, is_owner() guards, chat_inbox_v2,
chat_set_enabled, user_permissions guards.

## Lost items to rebuild (each needs a screenshot on the live site)

1. show-password float (pw-eye.v1.js + CSS)          - he reported it
2. name stored in English (name-lat.v1.js)           - he reported it
3. lead request opens form + student switch (join.html, sx-signup.js) - he reported it
4. chat "this chat is closed" line (chat.js, chat/index.html) - 14:15 deploy
5. audit action keys as words (bundle-admin-2a/2b)   - 14:18
6. audit rows name the record (2a/2b)                - 14:19, 14:49
7. sign-up table day/month/year (2a)                 - 14:21
8. leave Pending/Approved (2b)                       - 14:22
9. student next-session bar: join button clear of bubble, label wrap, real-height
   reserve (portal-live.v115, student.html)          - 15:11-15:20
10. role-note 90s handoff (v115/v116, student.html, teacher.html) - 07:34
11. build guard auto-reload (admin/student/teacher.html, build-guard.v1.js) - 07:52
12. suspended accounts out of roster/teacher list (teacher-app.v1.js, teacher.html) - 08:08
13. admin failure-path explanations (admin.html, 2a/2b) - 07:38-14:07

## show-password: measured state on live /login (config-b, 1440x718)

- .pt-pwin wrapper present, .pt-eye computed position: absolute
- eye rect x=948 w=59, input rect x=585 w=430 -> eye right edge 8px inside the field (correct side)
- input computed padding-right = 14px, intended 76px, so typed text runs under the pill
- eye-right.v1.css IS loaded on login.html, last among CSS except ph-fix, and contains
  `.pt-pwin input{padding-right:76px!important}`. ph-fix.v1.css does not touch padding.
  So some other !important rule at equal-or-higher specificity is winning. Next step:
  enumerate matched rules for that input (getMatchedCSSRules is gone; walk
  document.styleSheets and test selector matches, print the winner) before editing CSS.

## Order of work

show-password -> name-in-English -> lead form + student switch -> items 4-9 -> 10-13.
Build from this tree only. No publish until preflight + behavioural check pass.
