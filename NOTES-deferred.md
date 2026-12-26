# Deferred — decided by Tofi / waiting on a decision

## /chat-admin: closed, measured on live 26 Dec 2026
- This used to be an open question (16 Dec): the page answered 200 to a visitor with no session and
  redirected from a check in `<head>`.
- It is no longer true. Since the session moved to an HttpOnly cookie (v2), `functions/_middleware.js`
  decides before the page is generated: no `sy_sess`, or a token that is not a signed-in user holding
  `chat.oversee`, gets a 302 to `/login?next=…`, the session cookies are cleared, `cache-control: no-store`,
  and no HTML is sent.
- Measured anonymously on 26 Dec: `/chat-admin` → 302; `profiles_safe`, `students`, `settings`,
  `chat_messages`, `chat_threads`, `chat_admin_feed`, `chat_admin_whoami`, `chat_access_log_read`,
  `people_directory`, `admin_bootstrap` → 401 permission denied; a bogus JWT → 401. No rows anywhere.

## /student, /teacher, /admin still answer 200 to a visitor with no session (after launch)
- Decided 26 Dec: keep as they are before launch. It is not a leak — the response is a static shell with
  no data, the client-side gate redirects, and every data RPC refuses an anonymous caller with 401.
- Making them 302 from the server is now possible (the cookie exists) and is a small middleware change,
  but it touches the sign-in path, so it waits until after launch.
