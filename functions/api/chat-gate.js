// POST /api/chat-gate   (Authorization: Bearer <supabase access token>)
// Says whether the caller holds chat.oversee, and on success leaves sy_cg: an HttpOnly cookie the
// page handler in _middleware.js reads, so /chat-admin is only sent after the database agreed.
// Nothing here replaces the session. The cookie carries the same access token the browser already
// holds, it is scoped to this one page, and it expires in 20 minutes; a revoked permission stops
// working at the next request because every request asks the database again.
const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const COOKIE_MS = 20 * 60 * 1000;

const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });

export async function onRequestPost(context) {
  const { request, env } = context;
  const auth = request.headers.get('authorization') || '';
  const m = /^Bearer\s+(.+)$/i.exec(auth);
  if (!m) return json({ ok: false, error: 'no_session' }, 401);
  const token = m[1].trim();
  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 10000);
  try {
    const who = await fetch(base + '/auth/v1/user', {
      headers: { apikey: key, authorization: 'Bearer ' + token }, signal: c.signal,
    });
    if (!who.ok) return json({ ok: false, error: 'invalid_session' }, 401);
    const has = await fetch(base + '/rest/v1/rpc/chat_has', {
      method: 'POST',
      headers: { apikey: key, authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify({ p_permission: 'chat.oversee' }),
      signal: c.signal,
    });
    if (!has.ok) return json({ ok: false, error: 'check_failed' }, 502);
    const allowed = await has.json().catch(() => false);
    if (allowed !== true) return json({ ok: false, error: 'forbidden' }, 403);
    const headers = new Headers(JSON_HEADERS);
    headers.append('set-cookie',
      'sy_cg=' + encodeURIComponent(token) + '; Path=/; Max-Age=' + Math.floor(COOKIE_MS / 1000) +
      '; HttpOnly; Secure; SameSite=Lax');
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch (e) {
    return json({ ok: false, error: 'unreachable' }, 504);
  } finally {
    clearTimeout(t);
  }
}
