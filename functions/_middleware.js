const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const GATED = new Set(['/chat-admin', '/chat-admin.html']);

/* v2: the session lives in an HttpOnly cookie the server sets at sign-in, so /chat-admin is
   decided here, before the page is generated. The browser cannot read or forge that cookie, and
   nothing on the client can talk the gate into sending the page. */
const SESS = 'sy_sess';
const RFT = 'sy_rft';

function readCookie(header, name) {
  const m = new RegExp('(?:^|;\\s*)' + name + '=([^;]+)').exec(header || '');
  return m ? decodeURIComponent(m[1]) : '';
}
function sessCookie(token, maxAge) {
  return SESS + '=' + encodeURIComponent(token) + '; Path=/; Max-Age=' + maxAge + '; HttpOnly; Secure; SameSite=Lax';
}
function rftCookie(token) {
  return RFT + '=' + encodeURIComponent(token) + '; Path=/; Max-Age=' + (60 * 60 * 24 * 30) + '; HttpOnly; Secure; SameSite=Lax';
}
function clearCookies() {
  return [
    SESS + '=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax',
    RFT + '=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax',
  ];
}

/* asks the database whether this token belongs to a real signed-in user who holds chat.oversee. */
async function holdsChatOversee(env, token) {
  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const who = await fetch(base + '/auth/v1/user', { headers: { apikey: key, authorization: 'Bearer ' + token }, signal: c.signal });
    if (!who.ok) return false;
    const r = await fetch(base + '/rest/v1/rpc/chat_has', {
      method: 'POST',
      headers: { apikey: key, authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify({ p_permission: 'chat.oversee' }),
      signal: c.signal,
    });
    if (!r.ok) return false;
    return (await r.json().catch(() => false)) === true;
  } catch (e) {
    return false;
  } finally {
    clearTimeout(t);
  }
}

/* an access token lasts an hour. When it has run out the refresh token that came with it renews
   the session here, on the server, so a page reload does not send the person back to the form. */
async function renew(env, refreshToken) {
  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(base + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { apikey: key, 'content-type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
      signal: c.signal,
    });
    if (!r.ok) return null;
    const j = await r.json();
    if (!j || !j.access_token) return null;
    return { access: j.access_token, refresh: j.refresh_token || refreshToken, expires: Math.min(Number(j.expires_in) || 3600, 3600) };
  } catch (e) {
    return null;
  } finally {
    clearTimeout(t);
  }
}

/* A new account is handed over with a temporary password, and the account carries
   must_change_password until it is replaced. The flag is checked here, on the server, for every
   portal page request: the client-side guard is a convenience, this is the gate. A page of the
   portal is never generated for an account that has not replaced its temporary password, so
   devtools, a bookmark or a typed URL cannot get past it. */
const PORTAL = ['/student', '/teacher', '/admin'];

function isPortal(pathname) {
  const p = String(pathname || '').toLowerCase().replace(/\.html$/, '').replace(/\/+$/, '');
  return PORTAL.some(function (b) { return p === b || p.indexOf(b + '/') === 0; });
}

async function authUser(env, token) {
  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(base + '/auth/v1/user', { headers: { apikey: key, authorization: 'Bearer ' + token }, signal: c.signal });
    if (!r.ok) return null;
    return await r.json().catch(function () { return null; });
  } catch (e) {
    return null;
  } finally {
    clearTimeout(t);
  }
}

const DENIED = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>STEPSY</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1020;color:#e8ecff;
font-family:Tahoma,system-ui,sans-serif}main{text-align:center;padding:24px;max-width:420px}a{color:#8fb0ff}</style>
</head><body><main><p>الصفحة دي لصاحب صلاحية «إدارة الشات» بس.</p>
<p><a href="/login">تسجيل الدخول</a></p></main></body></html>`;

/* Function responses do not inherit _headers, so an API reply went out with none of the
   hardening every static page carries. Anything that arrives without them gets them here. */
function harden(res) {
  const h = new Headers(res.headers);
  let changed = false;
  if (!h.has('x-content-type-options')) { h.set('x-content-type-options', 'nosniff'); changed = true; }
  if (!h.has('strict-transport-security')) { h.set('strict-transport-security', 'max-age=31536000; includeSubDomains'); changed = true; }
  if (!h.has('referrer-policy')) { h.set('referrer-policy', 'strict-origin-when-cross-origin'); changed = true; }
  return changed ? new Response(res.body, { status: res.status, statusText: res.statusText, headers: h }) : res;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (GATED.has(url.pathname)) {
    const cookie = context.request.headers.get('cookie') || '';
    const sess = readCookie(cookie, SESS);
    const rft = readCookie(cookie, RFT);
    let extra = [];
    let ok = sess ? await holdsChatOversee(context.env, sess) : false;
    let hasSession = !!sess;
    if (!ok && rft) {
      const fresh = await renew(context.env, rft);
      if (fresh) {
        hasSession = true;
        extra = [sessCookie(fresh.access, fresh.expires), rftCookie(fresh.refresh)];
        ok = await holdsChatOversee(context.env, fresh.access);
      }
    }
    if (ok) {
      const res = await context.next();
      const h = new Headers(res.headers);
      for (const c of extra) h.append('set-cookie', c);
      h.set('cache-control', 'no-store');
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    }
    if (hasSession) {
      const h = new Headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      for (const c of extra) h.append('set-cookie', c);
      return new Response(DENIED, { status: 403, headers: h });
    }
    const h = new Headers({ location: '/login?next=' + encodeURIComponent(url.pathname), 'cache-control': 'no-store' });
    for (const c of clearCookies()) h.append('set-cookie', c);
    return new Response(null, { status: 302, headers: h });
  }
  if (isPortal(url.pathname)) {
    const cookie = context.request.headers.get('cookie') || '';
    let sess = readCookie(cookie, SESS);
    const rft = readCookie(cookie, RFT);
    let extra = [];
    let user = sess ? await authUser(context.env, sess) : null;
    if (!user && rft) {
      const fresh = await renew(context.env, rft);
      if (fresh) {
        sess = fresh.access;
        extra = [sessCookie(fresh.access, fresh.expires), rftCookie(fresh.refresh)];
        user = await authUser(context.env, fresh.access);
      }
    }
    const meta = user && user.user_metadata ? user.user_metadata : null;
    if (meta && meta.must_change_password === true) {
      const hh = new Headers({ location: '/first-login?next=' + encodeURIComponent(url.pathname), 'cache-control': 'no-store' });
      for (const c of extra) hh.append('set-cookie', c);
      return new Response(null, { status: 302, headers: hh });
    }
    if (extra.length) {
      const res = await context.next();
      const hh = new Headers(res.headers);
      for (const c of extra) hh.append('set-cookie', c);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: hh });
    }
  }
  const h = url.hostname;
  const onPages = h === 'stepsy.pages.dev' || h.endsWith('.stepsy.pages.dev');
  const isPreview = h.indexOf('preview-') === 0;
  if ((onPages && !isPreview) || h === 'www.stepsyenglish.com') {
    return Response.redirect('https://stepsyenglish.com' + url.pathname + url.search, 301);
  }
  const res = harden(await context.next());
  /* A versioned asset URL (?v=<hash>) cannot change under the same URL: every deploy rewrites the
     HTML that points at it with a new hash. Those get a year of cache and are never asked for
     again. A bare .js or .css - someone opening the file directly, or a page that lost its hash -
     must revalidate, or a deploy would never reach that browser. _headers cannot express this
     because a rule there cannot see the query string, so this is the one place that decides. */
  const p = url.pathname.toLowerCase();
  /* /sw.js is the service worker script: it is not a versioned asset and it must never be cached,
     or a browser keeps running an old worker. _headers says no-store for it; this rule used to
     overwrite that answer, so the worker was cached like any other .js. */
  const isServiceWorker = p === '/sw.js';
  /* fonts and pictures are assets too: a versioned URL (?v=) is immutable for a year, a bare one
     revalidates. The font files themselves carry a content hash in their name, so /fonts/ is
     immutable either way - that is what _headers already says for that directory, and this rule
     must not weaken it by asking a hashed font to revalidate. */
  const isFont = p.indexOf('/fonts/') === 0;
  const isAsset = !isServiceWorker && (isFont || /\.(js|css|jpe?g|png|webp|avif|svg|ico|woff2?)$/.test(p));
  if (isAsset && (res.status === 200 || res.status === 304)) {
    const headers = new Headers(res.headers);
    const longLived = isFont || url.searchParams.has('v');
    headers.set('Cache-Control', longLived
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: headers });
  }
  /* Pages stamps access-control-allow-origin: * on every static response, and _headers cannot take
     it back. A page of HTML has no reason to be readable by another origin's script, so it is
     removed here; assets keep it, where it costs nothing and a cross-origin module or font may
     want it. Nothing on the site fetches its own HTML from another origin, and the APIs the pages
     do call (Supabase, the chat worker) answer with their own CORS headers. */
  const ctype = (res.headers.get('content-type') || '').toLowerCase();
  if (ctype.indexOf('text/html') === 0 && res.headers.has('access-control-allow-origin')) {
    const headers = new Headers(res.headers);
    headers.delete('access-control-allow-origin');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: headers });
  }
  return harden(res);
}
