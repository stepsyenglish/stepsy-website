/* POST /api/signup-resync — replay the sheet copy for signups whose sheet write failed.

   The row in signup_requests is the record; the sheet is a copy of it (see /api/signup). When the
   copy failed the row keeps sheet_error, the admin screen shows it, and this endpoint re-sends just
   those rows to the same Apps Script web app with the same shared secret. Nothing is created or
   deleted here: a row is only ever marked as synced or given a fresh error.

   Auth: the caller's Supabase session, and the profile role must be owner, admin or manager. */
const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbySb9zK1Y6CBbx0V4gpBxZTs115dUcpaS89cYS2CDhLBa-v5vpk5E-izet0ybVQ2nyB/exec';
const SITE_HOSTS = ['stepsyenglish.com', 'www.stepsyenglish.com'];
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const reply = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });

function hostOf(v) { try { return new URL(v).hostname.toLowerCase(); } catch (e) { return ''; } }
function originOk(request) {
  const origin = hostOf(request.headers.get('origin') || '');
  if (!origin) return false;
  if (origin === hostOf(request.url)) return true;
  if (SITE_HOSTS.indexOf(origin) >= 0) return true;
  return /^[a-z0-9-]+\.stepsy\.pages\.dev$/.test(origin);
}

async function notifySheet(env, params) {
  const q = new URLSearchParams();
  Object.keys(params).forEach((k) => q.set(k, params[k] == null ? '' : String(params[k])));
  q.set('secret', env.SHEET_SECRET || '');
  q.set('callback', 'stepsySrv');
  for (let i = 0; i < 3; i++) {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 8000);
    try {
      const r = await fetch(SHEET_URL + '?' + q.toString(), { signal: c.signal });
      if (r.ok) {
        const txt = await r.text();
        const m = txt.match(/^[^(]*\(([\s\S]*)\)\s*;?\s*$/);
        const j = JSON.parse(m ? m[1] : txt);
        if (j && typeof j === 'object') return j;
      }
    } catch (e) { /* next try */ } finally { clearTimeout(t); }
    await new Promise((res) => setTimeout(res, 400 * (i + 1)));
  }
  return null;
}

async function markSheet(env, id, ok, why) {
  try {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 10000);
    await fetch(SB_URL + '/rest/v1/rpc/srv_signup_sheet', {
      method: 'POST',
      headers: { apikey: env.SUPABASE_KEY || SB_KEY, authorization: 'Bearer ' + (env.SUPABASE_KEY || SB_KEY), 'content-type': 'application/json' },
      body: JSON.stringify({ p_secret: env.LOGIN_SECRET, p_id: id, p_ok: !!ok, p_error: ok ? null : String(why || 'sync failed').slice(0, 300) }),
      signal: c.signal,
    });
    clearTimeout(t);
  } catch (e) { /* the row keeps its old error */ }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!originOk(request)) return reply({ ok: false, error: 'origin' }, 403);
  const m = /^Bearer\s+(.+)$/i.exec(request.headers.get('authorization') || '');
  if (!m) return reply({ ok: false, error: 'no_session' }, 401);
  const token = m[1].trim();
  const key = env.SUPABASE_KEY || SB_KEY;

  let uid = '';
  try {
    const who = await fetch(SB_URL + '/auth/v1/user', { headers: { apikey: key, authorization: 'Bearer ' + token } });
    if (!who.ok) return reply({ ok: false, error: 'invalid_session' }, 401);
    const u = await who.json();
    uid = (u && u.id) || '';
  } catch (e) { return reply({ ok: false, error: 'auth_unreachable' }, 502); }
  if (!uid) return reply({ ok: false, error: 'invalid_session' }, 401);

  let role = '';
  try {
    const pr = await fetch(SB_URL + '/rest/v1/profiles?select=role&id=eq.' + encodeURIComponent(uid), {
      headers: { apikey: key, authorization: 'Bearer ' + token },
    });
    if (pr.ok) { const rows = await pr.json(); role = (rows[0] && rows[0].role) || ''; }
  } catch (e) { /* role stays empty: refused below */ }
  if (!/^(owner|admin|manager)$/.test(String(role))) return reply({ ok: false, error: 'forbidden', role: role }, 403);

  let rows = [];
  try {
    const fr = await fetch(SB_URL + '/rest/v1/signup_requests?select=id,name,whatsapp,email,country,city,plan,promo,placement,region,lang&sheet_error=not.is.null&deleted_at=is.null&order=created_at.desc&limit=20', {
      headers: { apikey: key, authorization: 'Bearer ' + token },
    });
    if (!fr.ok) return reply({ ok: false, error: 'read', status: fr.status }, 502);
    rows = await fr.json();
  } catch (e) { return reply({ ok: false, error: 'read_failed' }, 502); }
  if (!Array.isArray(rows)) rows = [];

  let synced = 0, failed = 0;
  for (const r of rows) {
    const sheet = await notifySheet(env, {
      name: r.name, plan: r.plan, whatsapp: r.whatsapp, wafull: r.whatsapp,
      cc: '', ccn: r.country || '', email: r.email, promo: r.promo,
      placement: r.placement, lang: r.lang || 'ar', page: '', country: r.country, region: r.region, city: r.city,
    });
    if (sheet && sheet.ok === true) { synced++; await markSheet(env, r.id, true, null); }
    else {
      failed++;
      await markSheet(env, r.id, false, (sheet && (sheet.error || sheet.why || ('status ' + (sheet.status || 0)))) || 'no answer from the sheet');
    }
  }
  return reply({ ok: true, tried: rows.length, synced: synced, failed: failed });
}

export async function onRequestGet() { return reply({ ok: false, error: 'use_post' }, 405); }
