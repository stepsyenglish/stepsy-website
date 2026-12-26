// POST /api/first-login — the person on a temporary password chooses their own.
//
// The account is decided by the session cookie the sign-in function set, never by anything the page
// sends: the browser client carries whatever session it happens to hold, which on a shared device can
// belong to somebody else. Here the token is the one that just signed in, so the password that changes
// is that account's own.
//
// The change itself runs in the database (set_my_password), which also clears the first-sign-in flag
// in the same statement.
const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const TIMEOUT_MS = 10000;

const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });

function guard(ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms || TIMEOUT_MS);
  return { signal: c.signal, done: () => clearTimeout(t) };
}

function readCookie(header, name) {
  const m = new RegExp('(?:^|;\\s*)' + name + '=([^;]+)').exec(header || '');
  return m ? decodeURIComponent(m[1]) : '';
}

function originOk(request) {
  let origin = '';
  try { origin = new URL(request.headers.get('origin') || '').hostname.toLowerCase(); } catch (e) { return false; }
  if (!origin) return false;
  const self = new URL(request.url).hostname.toLowerCase();
  if (origin === self) return true;
  if (origin === 'stepsyenglish.com' || origin === 'www.stepsyenglish.com') return true;
  return /^[a-z0-9-]+\.stepsy\.pages\.dev$/.test(origin);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!originOk(request)) return json({ ok: false, error: 'bad_origin' }, 403);

  const token = readCookie(request.headers.get('cookie') || '', 'sy_sess');
  if (!token) return json({ ok: false, error: 'not_signed_in' }, 401);

  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }
  const password = String(body.password || '');
  /* the length rule is decided in the database, together with the attempt counter: a call rejected
     here would never be counted, and a ceiling that skips the calls it is meant to count is no ceiling. */

  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const auth = { apikey: key, authorization: 'Bearer ' + token, 'content-type': 'application/json' };

  const g1 = guard();
  try {
    const who = await fetch(base + '/auth/v1/user', { headers: auth, signal: g1.signal });
    if (!who.ok) return json({ ok: false, error: 'not_signed_in' }, 401);
  } catch (e) {
    return json({ ok: false, error: 'upstream' }, 502);
  } finally { g1.done(); }

  const g2 = guard();
  try {
    const r = await fetch(base + '/rest/v1/rpc/set_my_password', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ p_new: password }),
      signal: g2.signal,
    });
    const txt = await r.text();
    if (!r.ok) return json({ ok: false, error: 'failed' }, 502);
    const code = txt.trim() === '' ? null : JSON.parse(txt);
    if (code === null) return json({ ok: true });
    if (code === 'weak_password') return json({ ok: false, error: 'weak_password' }, 400);
    if (code === 'password_too_long') return json({ ok: false, error: 'password_too_long' }, 400);
    if (code === 'too_many') return json({ ok: false, error: 'too_many' }, 429);
    if (code === 'not_signed_in') return json({ ok: false, error: 'not_signed_in' }, 401);
    return json({ ok: false, error: String(code) }, 400);
  } catch (e) {
    return json({ ok: false, error: 'upstream' }, 502);
  } finally { g2.done(); }
}
