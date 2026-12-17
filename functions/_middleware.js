const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const GATED = new Set(['/chat-admin', '/chat-admin.html']);

/* asks the database whether this token holds chat.oversee. Same question /api/chat-gate asks when
   it mints the cookie; the page handler asks again on every request, so a permission taken away
   stops working immediately instead of when the cookie expires. */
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

/* the shell that is sent while the page itself is still refused. It carries no data and no page
   markup: it asks the gate, and comes back only once the gate has set the cookie. */
const GATE_SHELL = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>STEPSY</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1020;color:#e8ecff;
font-family:Tahoma,system-ui,sans-serif}main{text-align:center;padding:24px;max-width:420px}
a{color:#8fb0ff}</style></head><body><main><p id="m">بنتحقق من صلاحيتك…</p>
<p><a id="back" href="/admin" hidden>ارجع للبوابة</a></p></main>
<script>
(function () {
  var out = document.getElementById('m');
  function done(msg) { out.textContent = msg; document.getElementById('back').hidden = false; }
  var tok = null;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i) || '';
      if (k.indexOf('sb-') === 0 && k.indexOf('auth-token') > -1) {
        var v = JSON.parse(localStorage.getItem(k) || 'null');
        tok = v && (v.access_token || (v.currentSession && v.currentSession.access_token)) || null;
        if (tok) break;
      }
    }
  } catch (e) {}
  if (!tok) { location.replace('/login?next=' + encodeURIComponent('/chat-admin')); return; }
  fetch('/api/chat-gate', { method: 'POST', headers: { authorization: 'Bearer ' + tok } })
    .then(function (r) { return r.ok ? r.json() : { ok: false, status: r.status }; })
    .then(function (j) {
      if (j && j.ok) { location.replace('/chat-admin'); return; }
      if (j && j.status === 401) { location.replace('/login?next=' + encodeURIComponent('/chat-admin')); return; }
      done('الصفحة دي لصاحب صلاحية «إدارة الشات» بس. مش عندك الصلاحية.');
    }, function () { done('مش عارفين نتحقق دلوقتي. جرّب تاني.'); });
})();
</script></body></html>`;

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (GATED.has(url.pathname)) {
    const cookie = context.request.headers.get('cookie') || '';
    const m = /(?:^|;\s*)sy_cg=([^;]+)/.exec(cookie);
    const token = m ? decodeURIComponent(m[1]) : '';
    if (token && await holdsChatOversee(context.env, token)) {
      /* one page, one pass: the cookie is cleared on the way out, so a page that was opened once
         cannot be reopened by whoever uses this browser next. Every visit goes through the gate
         again, and the gate reads the session that is actually in the browser now. */
      const res = await context.next();
      const h = new Headers(res.headers);
      h.append('set-cookie', 'sy_cg=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    }
    return new Response(GATE_SHELL, {
      status: 200,
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  const h = url.hostname;
  const onPages = h === 'stepsy.pages.dev' || h.endsWith('.stepsy.pages.dev');
  const isPreview = h.indexOf('preview-') === 0;
  if ((onPages && !isPreview) || h === 'www.stepsyenglish.com') {
    return Response.redirect('https://stepsyenglish.com' + url.pathname + url.search, 301);
  }
  const res = await context.next();
  /* A versioned asset URL (?v=<hash>) cannot change under the same URL: every deploy rewrites the
     HTML that points at it with a new hash. Those get a year of cache and are never asked for
     again. Anything without a version - the HTML, sw.js, or a file someone opens directly - keeps
     the must-revalidate the _headers file gives it, so a deploy always lands. */
  const p = url.pathname.toLowerCase();
  if ((p.endsWith('.js') || p.endsWith('.css')) && url.searchParams.has('v') && (res.status === 200 || res.status === 304)) {
    const headers = new Headers(res.headers);
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: headers });
  }
  return res;
}
