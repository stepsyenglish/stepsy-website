/* POST /api/signup — the one writer for the public signup form.

   The browser posts what the person typed. This function re-checks it with the same rules the
   form uses (same country table, same parsePhone), writes the row to signup_requests with the
   service key from the environment, and then tells Apps Script so the sheet gets its copy.
   Order is deliberate: the row is the record, the sheet is a copy of it. Nothing here trusts the
   browser's idea of the country code or the full number; both are recomputed from the raw input.

   Guards: same-origin only, and a real signup counter (functions/_lib/rate.js, limits from the
   settings screen) that counts every attempt per address and per email and fails open. The
   generator that once produced this file is not in the repo any more: edit this file directly. */

import { rateConfig, rateCheck, rateAlert } from '../_lib/rate.js';

const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbySb9zK1Y6CBbx0V4gpBxZTs115dUcpaS89cYS2CDhLBa-v5vpk5E-izet0ybVQ2nyB/exec';
const SITE_HOSTS = ['stepsyenglish.com', 'www.stepsyenglish.com'];
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const TIMEOUT_MS = 10000;

const CC = [{"i":"EG","d":"20","min":10,"max":10,"p":"1[0125]"},{"i":"SA","d":"966","min":9,"max":9,"p":"5|1[1-9]"},{"i":"AE","d":"971","min":9,"max":9,"p":"5|[2-9]"},{"i":"KW","d":"965","min":8,"max":8,"p":"[569]"},{"i":"QA","d":"974","min":8,"max":8,"p":"[3-7]"},{"i":"BH","d":"973","min":8,"max":8,"p":"[136]"},{"i":"OM","d":"968","min":8,"max":8,"p":"[279]"},{"i":"JO","d":"962","min":8,"max":9,"p":""},{"i":"LB","d":"961","min":7,"max":8,"p":""},{"i":"LY","d":"218","min":9,"max":9,"p":"9"},{"i":"MA","d":"212","min":9,"max":9,"p":"[5-7]"},{"i":"DZ","d":"213","min":9,"max":9,"p":"[5-7]"},{"i":"TN","d":"216","min":8,"max":8,"p":"[2-9]"},{"i":"IQ","d":"964","min":10,"max":10,"p":"7"},{"i":"SY","d":"963","min":8,"max":9,"p":""},{"i":"YE","d":"967","min":9,"max":9,"p":"7"},{"i":"PS","d":"970","min":9,"max":9,"p":"5"},{"i":"SD","d":"249","min":9,"max":9,"p":"[19]"},{"i":"MR","d":"222","min":8,"max":8,"p":""},{"i":"SO","d":"252","min":7,"max":9,"p":""},{"i":"DJ","d":"253","min":8,"max":8,"p":""},{"i":"KM","d":"269","min":7,"max":7,"p":""},{"i":"US","d":"1","min":10,"max":10,"p":"[2-9]"},{"i":"CA","d":"1","min":10,"max":10,"p":"[2-9]"},{"i":"GB","d":"44","min":10,"max":10,"p":"[1-9]"},{"i":"DE","d":"49","min":10,"max":11,"p":""},{"i":"FR","d":"33","min":9,"max":9,"p":"[1-9]"},{"i":"IT","d":"39","min":9,"max":11,"p":""},{"i":"ES","d":"34","min":9,"max":9,"p":"[5-9]"},{"i":"NL","d":"31","min":9,"max":9,"p":""},{"i":"BE","d":"32","min":8,"max":9,"p":""},{"i":"CH","d":"41","min":9,"max":9,"p":""},{"i":"AT","d":"43","min":10,"max":13,"p":""},{"i":"SE","d":"46","min":7,"max":10,"p":""},{"i":"NO","d":"47","min":8,"max":8,"p":""},{"i":"DK","d":"45","min":8,"max":8,"p":""},{"i":"FI","d":"358","min":8,"max":10,"p":""},{"i":"IE","d":"353","min":8,"max":9,"p":""},{"i":"PT","d":"351","min":9,"max":9,"p":"[29]"},{"i":"GR","d":"30","min":10,"max":10,"p":""},{"i":"TR","d":"90","min":10,"max":10,"p":"5"},{"i":"CY","d":"357","min":8,"max":8,"p":""},{"i":"RU","d":"7","min":10,"max":10,"p":""},{"i":"UA","d":"380","min":9,"max":9,"p":""},{"i":"PL","d":"48","min":9,"max":9,"p":""},{"i":"RO","d":"40","min":9,"max":9,"p":""},{"i":"CZ","d":"420","min":9,"max":9,"p":""},{"i":"HU","d":"36","min":8,"max":9,"p":""},{"i":"BG","d":"359","min":8,"max":9,"p":""},{"i":"RS","d":"381","min":8,"max":9,"p":""},{"i":"HR","d":"385","min":8,"max":9,"p":""},{"i":"AL","d":"355","min":8,"max":9,"p":""},{"i":"BA","d":"387","min":8,"max":8,"p":""},{"i":"IR","d":"98","min":10,"max":10,"p":"9"},{"i":"AF","d":"93","min":9,"max":9,"p":"7"},{"i":"PK","d":"92","min":10,"max":10,"p":"3"},{"i":"IN","d":"91","min":10,"max":10,"p":"[6-9]"},{"i":"BD","d":"880","min":10,"max":10,"p":"1"},{"i":"LK","d":"94","min":9,"max":9,"p":""},{"i":"NP","d":"977","min":10,"max":10,"p":""},{"i":"CN","d":"86","min":11,"max":11,"p":"1"},{"i":"HK","d":"852","min":8,"max":8,"p":""},{"i":"TW","d":"886","min":9,"max":9,"p":""},{"i":"JP","d":"81","min":10,"max":10,"p":""},{"i":"KR","d":"82","min":9,"max":10,"p":""},{"i":"SG","d":"65","min":8,"max":8,"p":"[3689]"},{"i":"MY","d":"60","min":9,"max":10,"p":""},{"i":"ID","d":"62","min":9,"max":12,"p":""},{"i":"TH","d":"66","min":9,"max":9,"p":""},{"i":"VN","d":"84","min":9,"max":10,"p":""},{"i":"PH","d":"63","min":10,"max":10,"p":"9"},{"i":"KZ","d":"7","min":10,"max":10,"p":""},{"i":"AU","d":"61","min":9,"max":9,"p":"4"},{"i":"NZ","d":"64","min":8,"max":10,"p":""},{"i":"ZA","d":"27","min":9,"max":9,"p":""},{"i":"NG","d":"234","min":10,"max":10,"p":""},{"i":"KE","d":"254","min":9,"max":9,"p":""},{"i":"ET","d":"251","min":9,"max":9,"p":""},{"i":"GH","d":"233","min":9,"max":9,"p":""},{"i":"TZ","d":"255","min":9,"max":9,"p":""},{"i":"UG","d":"256","min":9,"max":9,"p":""},{"i":"SN","d":"221","min":9,"max":9,"p":""},{"i":"CI","d":"225","min":10,"max":10,"p":""},{"i":"CM","d":"237","min":9,"max":9,"p":""},{"i":"ER","d":"291","min":7,"max":7,"p":""},{"i":"SS","d":"211","min":9,"max":9,"p":""},{"i":"TD","d":"235","min":8,"max":8,"p":""},{"i":"NE","d":"227","min":8,"max":8,"p":""},{"i":"ML","d":"223","min":8,"max":8,"p":""},{"i":"BR","d":"55","min":10,"max":11,"p":""},{"i":"AR","d":"54","min":10,"max":11,"p":""},{"i":"MX","d":"52","min":10,"max":10,"p":""},{"i":"CO","d":"57","min":10,"max":10,"p":""},{"i":"CL","d":"56","min":9,"max":9,"p":""},{"i":"PE","d":"51","min":9,"max":9,"p":""},{"i":"VE","d":"58","min":10,"max":10,"p":""}];

const reply = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });

function guard(ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms || TIMEOUT_MS);
  return { signal: c.signal, done: () => clearTimeout(t) };
}

function hostOf(value) {
  try { return new URL(value).hostname.toLowerCase(); } catch (e) { return ''; }
}

/* the site's own pages only. Same origin always counts (that is how a preview tests itself),
   plus the two public hosts and any preview-* Pages host. */
function originOk(request) {
  const origin = hostOf(request.headers.get('origin') || '');
  if (!origin) return false;
  if (origin === hostOf(request.url)) return true;
  if (SITE_HOSTS.indexOf(origin) >= 0) return true;
  return /^[a-z0-9-]+\.stepsy\.pages\.dev$/.test(origin);
}

async function sha256hex(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

/* kept identical to parsePhone() in site/sx-signup.js - the form decides what to show, this
   decides what gets stored, and both must agree. */
function parsePhone(raw, cc) {
  var s = String(raw).trim(); var dg = s.replace(/\D/g, ''); if (!dg) return null;
  if (s[0] === '+' || dg.slice(0, 2) === '00') {
    if (dg.slice(0, 2) === '00' && s[0] !== '+') dg = dg.slice(2);
    var m = null;
    [3, 2, 1].forEach(function (n) {
      if (m) return;
      var p = dg.slice(0, n);
      var cands = CC.filter(function (c) { return c.d === p; });
      if (cands.length) m = cands.filter(function (c) { return c.i === cc.i; })[0] || cands[0];
    });
    if (!m) return null;
    cc = m; dg = dg.slice(m.d.length);
  } else if (dg.length > cc.max && dg.indexOf(cc.d) === 0 && dg.length - cc.d.length >= cc.min && dg.length - cc.d.length <= cc.max + 1) {
    dg = dg.slice(cc.d.length);
  }
  /* same rule as the browser: any number of leading zeros is a local way of writing the
     number, so they are dropped here rather than rejected */
  if (dg[0] === '0') dg = dg.replace(/^0+/, '');
  if (dg.length < cc.min || dg.length > cc.max) return null;
  if (cc.p && !new RegExp('^(?:' + cc.p + ')').test(dg)) return null;
  return { cc: cc, national: dg, full: '+' + cc.d + dg };
}

/* the write itself: one SECURITY DEFINER function in the database, reachable only with the
   secret this Function already carries (the same stepsy_private.secret_ok the login RPCs use).
   No service key in the browser bundle, none in the Function either. */
async function rpc(env, fn, args) {
  const g = guard();
  try {
    const r = await fetch((env.SUPABASE_URL || SB_URL) + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: {
        apikey: env.SUPABASE_KEY || SB_KEY,
        authorization: 'Bearer ' + (env.SUPABASE_KEY || SB_KEY),
        'content-type': 'application/json',
      },
      body: JSON.stringify(args),
      signal: g.signal,
    });
    if (!r.ok) return { ok: false, status: r.status, why: (await r.text()).slice(0, 200) };
    return { ok: true, data: await r.json() };
  } catch (e) {
    return { ok: false, why: String(e).slice(0, 120) };
  } finally { g.done(); }
}

/* one rule for a double tap, and only one place that decides it: an identical request (same
   name, phone and email) written inside the last 30 seconds is the same person pressing the
   button twice. The answer stays "sent" and nothing new is stored - no row, no sheet, no email.
   Anything older than that is a real second request, as the owner decided on 20 Dec. */
async function recentSignup(env, row) {
  try {
    const r = await rpc(env, 'srv_signup_recent', {
      p_secret: env.LOGIN_SECRET,
      p_name: row.name,
      p_whatsapp: row.whatsapp,
      p_email: row.email,
      p_seconds: 30,
    });
    return r.ok === true && r.data === true;
  } catch (e) {
    return false;
  }
}

async function createRow(env, row) {
  const res = await rpc(env, 'srv_signup_create', {
    p_secret: env.LOGIN_SECRET,
    p_name: row.name,
    p_whatsapp: row.whatsapp,
    p_email: row.email,
    p_test_level: row.test_level,
    p_country: row.country,
    p_city: row.city,
    p_plan: row.plan,
    p_promo: row.promo,
    p_placement: row.placement,
    p_region: row.region,
    p_lang: row.lang,
  });
  if (!res.ok) return res;
  return { ok: true, id: res.data || '' };
}

async function dropRow(env, id) {
  if (!id) return false;
  const res = await rpc(env, 'srv_signup_drop', { p_secret: env.LOGIN_SECRET, p_id: id });
  return !!res.ok;
}

/* the sheet. Three tries, then give up: the row is already safe, the sheet copy can be replayed
   from signup_requests (see the report on this deploy). */
async function notifySheet(env, params) {
  const q = new URLSearchParams();
  Object.keys(params).forEach((k) => q.set(k, params[k] == null ? '' : String(params[k])));
  /* the web app is published ANYONE_ANONYMOUS and refuses every write without the shared
     secret it keeps in its Script Properties (SHEET_SECRET). It lived only on the script side
     for a while, so every call was answered {ok:false,error:'auth'} and the sheet copy was
     dropped without a trace. */
  q.set('secret', env.SHEET_SECRET || '');
  q.set('callback', 'stepsySrv');
  for (let i = 0; i < 3; i++) {
    const g = guard(8000);
    try {
      const r = await fetch(SHEET_URL + '?' + q.toString(), { signal: g.signal });
      if (r.ok) {
        const t = await r.text();
        const m = t.match(/^[^(]*\(([\s\S]*)\)\s*;?\s*$/);
        const j = JSON.parse(m ? m[1] : t);
        if (j && typeof j === 'object') return j;
      }
    } catch (e) { /* next try */ } finally { g.done(); }
    await new Promise((res) => setTimeout(res, 400 * (i + 1)));
  }
  return null;
}

/* the row is already safe in the database; a sheet copy that fails must still be visible
   somewhere, so it goes to the function log with enough to replay it */
function reportSheetMiss(id, email, sheet) {
  try {
    console.error('signup_sheet_sync_failed ' + JSON.stringify({
      id: id || '',
      email: email || '',
      answer: sheet ? String(JSON.stringify(sheet)).slice(0, 200) : 'no-answer',
      at: new Date().toISOString()
    }));
  } catch (e) { /* logging must never break the signup */ }
}

/* the same failure, kept on the row so the admin screen can show it: sheet_synced_at when the
   copy landed, sheet_error when it did not. A write that fails here must never break the signup. */
async function markSheet(env, id, ok, why) {
  if (!id) return;
  try {
    await rpc(env, 'srv_signup_sheet', {
      p_secret: env.LOGIN_SECRET,
      p_id: id,
      p_ok: !!ok,
      p_error: ok ? null : String(why || 'sync failed').slice(0, 300),
    });
  } catch (e) { /* the log line above is the fallback */ }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!originOk(request)) return reply({ ok: false, error: 'origin' }, 403);
  const ctype = (request.headers.get('content-type') || '').toLowerCase();
  if (ctype.indexOf('application/json') < 0) return reply({ ok: false, error: 'bad' }, 400);

  let body;
  try { body = await request.json(); } catch (e) { return reply({ ok: false, error: 'bad' }, 400); }
  if (!body || typeof body !== 'object') return reply({ ok: false, error: 'bad' }, 400);

  // the hidden field the form already uses to spot bots: answer ok, store nothing
  if (body.company) return reply({ ok: true, skipped: true });

  // consent is mandatory. The browser blocks the submit, but a direct call must be refused
  // here too, so no account can be created without the person accepting the terms.
  const agreed = body.agree === true || body.agree === 'true' || body.agree === 1 || body.agree === 'on';
  if (!agreed) return reply({ ok: false, error: 'consent' }, 400);

  const name = String(body.name || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 80);
  const email = String(body.email || '').trim().slice(0, 120);
  const rawWa = String(body.wa || '').trim().slice(0, 32);
  const iso = String(body.cc || '').trim().toUpperCase().slice(0, 2);
  const plan = /^(group|private)$/.test(String(body.plan || '')) ? String(body.plan) : 'group';
  const promo = String(body.promo || '').trim().slice(0, 40);
  const lang = /^(ar|en)$/.test(String(body.lang || '')) ? String(body.lang) : 'ar';
  const page = String(body.page || '').trim().slice(0, 40);
  const country = String(body.country || '').trim().slice(0, 60);
  const region = String(body.region || '').trim().slice(0, 60);
  const city = String(body.city || '').trim().slice(0, 60);
  const placement = String(body.placement || '').trim().slice(0, 80);
  const testLevel = String(body.test_level || '').trim().slice(0, 40);

  if (name.length < 2) return reply({ ok: false, error: 'name' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) return reply({ ok: false, error: 'email' }, 400);
  const base = CC.filter((c) => c.i === iso)[0];
  if (!base) return reply({ ok: false, error: 'phone' }, 400);
  const ph = parsePhone(rawWa, base);
  if (!ph) return reply({ ok: false, error: 'phone' }, 400);

  if (!env.LOGIN_SECRET) return reply({ ok: false, error: 'config' }, 500);

  /* A real signup counter, not the sign-in failure gate: every attempt counts, in two buckets -
     the address and the email. It lives at the edge (KV) so it holds across instances, and it
     fails open: a missing binding or a KV hiccup lets the signup through, because a limiter that
     blocks a real student is worse than no limiter. The numbers come from the settings screen. */
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const ipKey = 'sip|' + (await sha256hex('ip|' + ip + '|' + env.LOGIN_SECRET));
  const idKey = 'sid|' + (await sha256hex('id|' + email.toLowerCase() + '|' + env.LOGIN_SECRET));
  const rl = await rateConfig(env);
  const byIp = await rateCheck(env, 'signup-ip', ipKey, rl.signup_per_hour, 3600);
  const byEmail = await rateCheck(env, 'signup-em', idKey, rl.signup_per_email_hour, 3600);
  if (byIp.allowed === false || byEmail.allowed === false) {
    try { await rateAlert(env, 'create', Math.max(byIp.count || 0, byEmail.count || 0), ipKey); } catch (e) {}
    return reply({ ok: false, error: 'rate_limited' }, 429);
  }

  const row = {
    name: name,
    whatsapp: ph.full,
    email: email,
    test_level: testLevel || null,
    country: country || null,
    city: city || null,
    plan: plan || null,
    promo: promo || null,
    placement: placement || null,
    region: region || null,
    lang: lang,
  };

  if (await recentSignup(env, row)) return reply({ ok: true, promo: '', pct: 0, sheet: false, repeat: true, id: '' });

  const saved = await createRow(env, row);
  if (!saved.ok) return reply({ ok: false, error: 'save', status: saved.status || 0 }, 502);
  /* the writer returns the new row's id on every call now that the 24-hour duplicate check is
     gone, so there is no "already requested" case: every signup goes on to the sheet copy. An
     empty id would mean the write did not come back with a row, and only the steps that need the
     row's id are skipped - the person still gets their sheet copy and a "sent" answer. */

  const sheet = await notifySheet(env, {
    name: name,
    plan: plan,
    whatsapp: ph.full,
    wafull: ph.full,
    cc: '+' + ph.cc.d,
    ccn: ph.cc.en || ph.cc.i,
    email: email,
    promo: promo,
    placement: placement,
    lang: lang,
    page: page,
    country: country,
    region: region,
    city: city,
  });

  // an unknown promo code used to mean "nothing is stored"; keep that: the sheet is the only
  // place that knows the codes, so it answers, and the row we just wrote goes away again.
  if (saved.id) {
    if (!sheet || sheet.ok !== true) {
      reportSheetMiss(saved.id, email, sheet);
      await markSheet(env, saved.id, false, (sheet && (sheet.error || sheet.why || ('status ' + (sheet.status || 0)))) || 'no answer from the sheet');
    } else {
      await markSheet(env, saved.id, true, null);
    }
  }

  if (sheet && sheet.error === 'promo') {
    if (saved.id) await dropRow(env, saved.id);
    return reply({ ok: false, error: 'promo' });
  }

  return reply({
    ok: true,
    promo: sheet && sheet.promo ? sheet.promo : '',
    pct: sheet && sheet.pct ? sheet.pct : 0,
    sheet: !!(sheet && sheet.ok),
    id: saved.id,
  });
}
