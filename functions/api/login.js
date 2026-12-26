// POST /api/login  { identifier, password }  ->  { ok:true, access_token, refresh_token } | { ok:false, error }
// identifier = person ID (STU-1001 / TCH-1001 / ADM-1001, any spacing or case) or an email.
// The ID -> email lookup happens here on the server. The browser never receives an email.
// Every failure returns the same status and body, so the response does not reveal whether an account exists.
import { rateConfig, ratePeek, rateHit, rateAlert } from '../_lib/rate.js';

const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
/* v2: the session the server can read. sy_sess is the access token and sy_rft renews it; both are
   HttpOnly, so the page gate in functions/_middleware.js can decide before a page is generated
   and no script on the page can read or write them. */
const SESS_MAX = 3600;
const sessCookie = (tok, maxAge) => 'sy_sess=' + encodeURIComponent(tok) + '; Path=/; Max-Age=' + maxAge + '; HttpOnly; Secure; SameSite=Lax';
const rftCookie = (tok) => 'sy_rft=' + encodeURIComponent(tok) + '; Path=/; Max-Age=' + (60 * 60 * 24 * 30) + '; HttpOnly; Secure; SameSite=Lax';
// v2: every call to Supabase is capped, so a slow upstream answers instead of hanging the form.
const TIMEOUT_MS = 10000;
function guard(ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms || TIMEOUT_MS);
  return { signal: c.signal, done: () => clearTimeout(t) };
}
const reply = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });
const INVALID = () => reply({ ok: false, error: 'invalid' }, 401);

async function sha256hex(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function rpc(env, name, args) {
  const base = env.SUPABASE_URL || SB_URL;
  const g = guard();
  let r;
  try {
    r = await fetch(base + '/rest/v1/rpc/' + name, {
      method: 'POST',
      headers: { apikey: env.SUPABASE_KEY || SB_KEY, authorization: 'Bearer ' + (env.SUPABASE_KEY || SB_KEY), 'content-type': 'application/json' },
      body: JSON.stringify(args),
      signal: g.signal,
    });
  } finally { g.done(); }
  if (!r.ok) throw new Error('rpc');
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

function jwtSub(tok) {
  try {
    const part = tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const j = JSON.parse(atob(part));
    return j && j.sub ? j.sub : '';
  } catch (e) { return ''; }
}

async function roleOf(env, accessToken) {
  const uid = jwtSub(accessToken);
  if (!uid) return '';
  const base = env.SUPABASE_URL || SB_URL;
  const g = guard(6000);
  try {
    const r = await fetch(base + '/rest/v1/profiles?id=eq.' + encodeURIComponent(uid) + '&select=role&limit=1', {
      headers: { apikey: env.SUPABASE_KEY || SB_KEY, authorization: 'Bearer ' + accessToken },
      signal: g.signal,
    });
    if (!r.ok) return '';
    const rows = await r.json();
    return rows && rows[0] && rows[0].role ? String(rows[0].role) : '';
  } catch (e) { return ''; }
  finally { g.done(); }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const ctype = (request.headers.get('content-type') || '').toLowerCase();
  const isForm = ctype.indexOf('application/x-www-form-urlencoded') >= 0;
  // Native form POSTs (the login page) get a 303 back plus short-lived cookies, so the browser
  // sees a real submit and a navigation, which is what makes it offer to save the password.
  let native = false;
  // v3: an error comes back to the same tab the person was on, not the default one.
  let curTab = '';
  const back = (code) => new Response(null, {
    status: 303,
    headers: { location: '/login?e=' + code + (curTab ? '&tab=' + encodeURIComponent(curTab) : ''), 'cache-control': 'no-store' },
  });
  const done = (tab) => new Response(null, {
    status: 303,
    headers: {
      location: '/login-done' + (tab ? '?tab=' + encodeURIComponent(tab) : ''),
      'cache-control': 'no-store',
      'set-cookie': 'sy_at=; Path=/; Max-Age=0; SameSite=Lax; Secure',
    },
  });
  try {
    if (!env.LOGIN_SECRET) return isForm ? back('service') : reply({ ok: false, error: 'unavailable' }, 503);
    const len = Number(request.headers.get('content-length') || 0);
    if (len > 4000) return isForm ? back('invalid') : INVALID();
    let body;
    try {
      if (isForm) {
        const params = new URLSearchParams(await request.text());
        body = {};
        for (const [k, v] of params) body[k] = v;
        native = String(body._native || '') === '1';
      } else {
        body = await request.json();
      }
    } catch (e) {
      return isForm ? back('invalid') : INVALID();
    }
    if (!body || typeof body !== 'object') return isForm ? back('invalid') : INVALID();
    const ident = typeof body.identifier === 'string' ? body.identifier.trim()
      : (typeof body.email === 'string' ? body.email.trim() : '');
    const pass = typeof body.password === 'string' ? body.password : '';
    const tab = typeof body.tab === 'string' && /^(student|teacher|admin)$/.test(body.tab) ? body.tab : '';
    curTab = tab;
    if (!ident || !pass || ident.length > 120 || pass.length > 200) {
      return native ? back('invalid') : INVALID();
    }

    const isEmail = ident.indexOf('@') >= 0;
    const norm = isEmail ? ident.toLowerCase() : ident.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    const ipKey = await sha256hex('ip|' + ip + '|' + env.LOGIN_SECRET);
    const idKey = await sha256hex('id|' + norm + '|' + env.LOGIN_SECRET);

    /* The per-IP ceiling is the tunable one (30 failed attempts a minute by default) and it is
       counted in KV, so it holds across every edge instance. Only a failed password is a strike:
       the count is read here and added below, after the password check, so signing in correctly
       never uses up the allowance. The database gate underneath still guards a single account
       (5 failed attempts per 15 minutes), which is the real protection. */
    const cfg = await rateConfig(env);
    const rl = await ratePeek(env, 'login', ipKey, cfg.login_fail_per_min, 60);
    if (!rl.allowed) {
      await rateAlert(env, 'login', rl.count, ipKey).catch(() => {});
      return native ? back('limited') : reply({ ok: false, error: 'too_many' }, 429);
    }
    /* one failed attempt: a strike against the IP for this minute, and a row against this account
       for the next quarter of an hour. A success clears the account's rows (srv_login_ok). */
    const strike = async () => {
      await rateHit(env, 'login', ipKey, 60).catch(() => {});
      await rpc(env, 'srv_login_fail', { p_secret: env.LOGIN_SECRET, p_ident: idKey, p_ip: ipKey }).catch(() => {});
    };

    const allowed = await rpc(env, 'srv_login_gate', { p_secret: env.LOGIN_SECRET, p_ip: ipKey, p_ident: idKey });
    if (allowed !== true) return native ? back('limited') : reply({ ok: false, error: 'rate_limited' }, 429);

    let email = isEmail ? ident.toLowerCase() : await rpc(env, 'srv_login_lookup', { p_secret: env.LOGIN_SECRET, p_ident: ident });
    // unknown ID: still make one auth call (with a throwaway address) so timing looks the same
    if (!email) email = 'no-account-' + (await sha256hex(norm)).slice(0, 12) + '@invalid.stepsy.test';

    const base = env.SUPABASE_URL || SB_URL;
    const g = guard();
    let r;
    try {
      r = await fetch(base + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { apikey: env.SUPABASE_KEY || SB_KEY, 'content-type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
        signal: g.signal,
      });
    } finally { g.done(); }
    if (!r.ok) { await strike(); return native ? back('invalid') : INVALID(); }
    const j = await r.json();
    if (!j || !j.access_token || !j.refresh_token) { await strike(); return native ? back('invalid') : INVALID(); }
    await rpc(env, 'srv_login_ok', { p_secret: env.LOGIN_SECRET, p_ident: idKey }).catch(() => {});

    if (native) {
      const one = (n, v) => n + '=' + encodeURIComponent(v) + '; Path=/; Max-Age=60; SameSite=Lax; Secure';
      // One navigation only: the form POST lands straight on the account's own page, which reads the
      // session out of these cookies. Chrome and Safari only offer to save the password when the
      // submitted form leads to a navigation, so an extra JS hop (login-done) used to lose the offer.
      const role = await roleOf(env, j.access_token);
      const roleName = role === 'admin' || role === 'support' ? 'admin' : role;
      const dest = roleName === 'admin' ? '/admin'
        : roleName === 'teacher' ? '/teacher'
        : roleName === 'student' ? '/student'
        : '/login-done' + (tab ? '?tab=' + encodeURIComponent(tab) : '');
      /* v3: signing in from the wrong tab is fine - the account's real role decides the portal.
         When the two differ, the portal says so in one line instead of leaving the person to
         wonder why they landed somewhere else. */
      const mismatch = tab && roleName && roleName !== tab;
      const dest2 = mismatch ? dest + (dest.indexOf('?') >= 0 ? '&' : '?') + 'r=' + encodeURIComponent(roleName) + '&from=' + encodeURIComponent(tab) : dest;
      const h = new Headers({ location: dest2, 'cache-control': 'no-store' });
      h.append('set-cookie', one('sy_at', j.access_token));
      h.append('set-cookie', one('sy_rt', j.refresh_token));
      h.append('set-cookie', sessCookie(j.access_token, Math.min(Number(j.expires_in) || SESS_MAX, SESS_MAX)));
      h.append('set-cookie', rftCookie(j.refresh_token));
      return new Response(null, { status: 303, headers: h });
    }
    const jh = new Headers(JSON_HEADERS);
    jh.append('set-cookie', sessCookie(j.access_token, Math.min(Number(j.expires_in) || SESS_MAX, SESS_MAX)));
    jh.append('set-cookie', rftCookie(j.refresh_token));
    return new Response(JSON.stringify({ ok: true, access_token: j.access_token, refresh_token: j.refresh_token, expires_in: j.expires_in }), { status: 200, headers: jh });
  } catch (e) {
    return native ? back('service') : reply({ ok: false, error: 'unavailable' }, 503);
  }
}

export async function onRequest(context) {
  if (context.request.method === 'POST') return onRequestPost(context);
  return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
}
