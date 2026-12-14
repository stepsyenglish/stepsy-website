# groups.kind reaches the groups screen (14 Dec 2026)

The stored value was right and the screen still read "غير محدد" for every group. Two causes, both
about the column never reaching the page:

1. `public._admin_bootstrap_data(boolean)` returned groups as
   `select id, name, level, schedule, teacher_id, join_url from groups` — no `kind`. The admin app
   fills its group list from that payload, so `g.kind` was undefined everywhere and the group-type
   filter counted 0 for both types.

   Server change (applied through the Supabase SQL editor, project gragwxrldlovyncaawye): the groups
   subquery now selects `kind` too. Applied surgically as
   `pg_get_functiondef` -> `replace(...)` -> `execute`, so nothing else in the function body, its
   SECURITY DEFINER flag or its signature changed. Verified after the write: the function text
   contains `join_url, kind from groups`, length 6459 (was 6453), prosecdef = true.

2. The groups screen also re-reads the table itself with an explicit column list, which overwrote the
   payload rows with rows that had no `kind` (the list refresh, the boot fallback query and the
   single-group fetch). All three selects now include `kind`.

Nothing writes `groups.kind` in this change: no stored value was touched, and the three groups keep
whatever they already hold (all three were `group` when this was fixed).
