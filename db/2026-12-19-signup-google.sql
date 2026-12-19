-- 2026-12-19  sign-up with Google: the duplicate-email check
--
-- Additive and safe: one read-only function, no table change, no row touched, nothing dropped.
-- It answers "does this email already have an account or an open request?" so the Google page can
-- say «عندك حساب بالفعل» and link to sign-in instead of creating a second request.
--
-- Until this is applied the endpoint still stores the request; it just cannot warn the person.
-- Run it in the Supabase SQL editor.

create or replace function public.srv_signup_exists(p_email text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.students s where lower(s.email) = lower(p_email)
  ) or exists (
    select 1 from public.signup_requests r
    where lower(r.email) = lower(p_email)
      and coalesce(r.status, 'pending') <> 'rejected'
  );
$$;

revoke all on function public.srv_signup_exists(text) from public;
grant execute on function public.srv_signup_exists(text) to anon, authenticated;
