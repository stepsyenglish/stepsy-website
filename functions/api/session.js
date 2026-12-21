// POST   /api/session   (Authorization: Bearer <supabase access token>)  -> sets sy_sess / sy_rft
// DELETE /api/session                                                     -> clears both
// The page gate in functions/_middleware.js reads sy_sess before it generates a page. /api/login
// already sets these cookies on both of its paths; this endpoint exists for the flows that sign
// in through the browser (Google) and for signing out, so the server-side session always matches
// the session the person actually has.
const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const SESS_MAX = 3600;

const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });
const sessCookie = (tok, maxAge) => 'sy_sess=' + encodeURIComponent(tok) + '; Path=/; Max-Age=' + maxAge + '; HttpOnly; Secure; SameSite=Lax';
const rftCookie = (tok) => 'sy_rft=' + encodeURIComponent(tok) + '; Path=/; Max-Age=' + (60 * 60 * 24 * 30) + '; HttpOnly; Secure; SameSite=Lax';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === 'DELETE') {
    const h = new Headers(JSON_HEADERS);
    h.append('set-cookie', 'sy_sess=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
    h.append('set-cookie', 'sy_rft=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: h });
  }
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST, DELETE' } });
  }
  const m = /^Bearer\s+(.+)$/i.exec(request.headers.get('authorization') || '');
  if (!m) return json({ ok: false, error: 'no_session' }, 401);
  const token = m[1].trim();
  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const who = await fetch(base + '/auth/v1/user', { headers: { apikey: key, authorization: 'Bearer ' + token }, signal: c.signal });
    if (!who.ok) return json({ ok: false, error: 'invalid_session' }, 401);
    let refresh = '';
    try {
      const b = await request.json();
      if (b && typeof b.refresh_token === 'string') refresh = b.refresh_token.slice(0, 400);
    } catch (e) {}
    const h = new Headers(JSON_HEADERS);
    h.append('set-cookie', sessCookie(token, SESS_MAX));
    if (refresh) h.append('set-cookie', rftCookie(refresh));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: h });
  } catch (e) {
    return json({ ok: false, error: 'unreachable' }, 504);
  } finally {
    clearTimeout(t);
  }
}
