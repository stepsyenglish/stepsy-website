# Edge function admin-create-user: support role (14 Dec 2026)

The account-creation Edge Function is deployed outside this repo. Its rank map was
`{ owner: 100, manager: 90, supervisor: 50, operations: 50, finance: 50, marketing: 50 }`,
so `admin_role: 'support'` was refused with `bad_admin_role` even though support is a real
role in `role_permissions` and in the app.

Change made in the Supabase dashboard (Functions → admin-create-user → Code → Deploy updates):

    const rank: Record<string, number> = { owner: 100, manager: 90, supervisor: 50, operations: 50, finance: 50, marketing: 50, support: 10 }

Nothing else changed. Proof: a probe with `admin_role: 'support'` and an invalid email now
returns `bad_email` instead of `bad_admin_role`, and an account created through the Admins tab
with role support reads back as role admin / admin_role support.
