# Deferred — decided by Tofi / waiting on a decision

## /chat-admin returns 200 to a visitor with no session
- Decided 16 Dec 2026: deferred, do not work on it without Tofi's decision.
- Today the page redirects to /login from a check in <head>, before the body paints, so no shell is
  ever seen. The HTTP response itself is still 200.
- A server-side block (Pages middleware returning 401/redirect) cannot see the session: the Supabase
  session lives in localStorage, not a cookie. Making it possible means moving the session to a cookie,
  which is a change to how signing in works, so it needs an explicit decision.
