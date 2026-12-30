/* POST /api/signup-google — the one writer for the Google sign-up path.

   Two things happen here, in this order:
   1. the Google ID token is verified with Google itself. The email and the name are taken from
      the verified token, never from the browser.
   2. the request is stored in signup_requests exactly like the manual form stores it, plus two
      extras: status 'pending' (the account is not active and has no STU id yet - the team
      assigns the id when it activates it) and the person's goal, kept in the internal note.

   Nothing here creates a student, a profile or an auth user. No password is involved.

   Config: GOOGLE_CLIENT_ID must hold the same web client id as google-config.v1.js.
   Optional: SUPABASE_KEY / SUPABASE_URL / LOGIN_SECRET / SHEET_SECRET come from Pages env,
   the same names /api/signup already uses. */

import { rateConfig, rateCheck, rateAlert } from '../_lib/rate.js';

const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbySb9zK1Y6CBbx0V4gpBxZTs115dUcpaS89cYS2CDhLBa-v5vpk5E-izet0ybVQ2nyB/exec';
const SITE_HOSTS = ['stepsyenglish.com', 'www.stepsyenglish.com'];
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const TIMEOUT_MS = 10000;

/* filled with the same client id that goes into google-config.v1.js */
const GOOGLE_CLIENT_ID = '64810510659-h1l5jbhcbn6frpsa4tibbb111niud99c.apps.googleusercontent.com';

const reply = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });

function hostOf(v) { try { return new URL(v).hostname.toLowerCase(); } catch (e) { return ''; } }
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

function guard(ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms || TIMEOUT_MS);
  return { signal: c.signal, done: () => clearTimeout(t) };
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
  const t = await r.text();
  if (!r.ok) {
    const e = new Error('rpc ' + name + ' ' + r.status);
    e.status = r.status; e.body = t;
    throw e;
  }
  return t ? JSON.parse(t) : null;
}

/* Google's own answer is the only proof of the email. The audience check is what stops a token
   minted for another site from being replayed here. */
async function verifyGoogle(token) {
  if (!GOOGLE_CLIENT_ID) return { error: 'not_configured' };
  if (!token || String(token).split('.').length !== 3) return { error: 'token' };
  const g = guard();
  let r;
  try {
    r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(String(token).slice(0, 4000)), { signal: g.signal });
  } catch (e) { return { error: 'token' }; } finally { g.done(); }
  if (!r.ok) return { error: 'token' };
  let j = {};
  try { j = await r.json(); } catch (e) { return { error: 'token' }; }
  if (j.aud !== GOOGLE_CLIENT_ID) return { error: 'token' };
  const email = String(j.email || '').trim().toLowerCase();
  if (!email || String(j.email_verified) !== 'true') return { error: 'token' };
  return { email, name: String(j.name || '').trim(), sub: String(j.sub || '') };
}


async function insertRow(env, row) {
  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const g = guard();
  let r;
  try {
    r = await fetch(base + '/rest/v1/signup_requests', {
      method: 'POST',
      /* return=minimal: the row is written, no read is attempted */
      headers: { apikey: key, authorization: 'Bearer ' + key, 'content-type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row),
      signal: g.signal,
    });
  } catch (e) { return { ok: false, status: 0 }; } finally { g.done(); }
  const t = await r.text();
  if (!r.ok) return { ok: false, status: r.status, body: t.slice(0, 200) };
  return { ok: true };
}

async function notifySheet(env, data) {
  if (!env.SHEET_SECRET) return null;
  const g = guard();
  try {
    const r = await fetch(SHEET_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(Object.assign({ secret: env.SHEET_SECRET }, data)),
      signal: g.signal,
    });
    const t = await r.text();
    try { return JSON.parse(t); } catch (e) { return { ok: r.ok }; }
  } catch (e) { return null; } finally { g.done(); }
}

export async function onRequestPost({ request, env }) {
  if (!originOk(request)) return reply({ ok: false, error: 'origin' }, 403);

  let body;
  try { body = await request.json(); } catch (e) { return reply({ ok: false, error: 'bad' }, 400); }
  if (!body || typeof body !== 'object') return reply({ ok: false, error: 'bad' }, 400);

  const agreed = body.agree === true || body.agree === 'true' || body.agree === 1;
  if (!agreed) return reply({ ok: false, error: 'consent' }, 400);

  const g = await verifyGoogle(body.token);
  if (g.error === 'not_configured') return reply({ ok: false, error: 'not_configured' }, 503);
  if (g.error) return reply({ ok: false, error: 'token' }, 401);

  const name = String(body.name || g.name || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 80);
  if (name.length < 2) return reply({ ok: false, error: 'name' }, 400);

  const iso = String(body.cc || '').trim().toUpperCase().slice(0, 2);
  /* same rule as the manual form: a leading 0 is how people write a local number, so it is
     dropped here instead of being rejected */
  let nat = String(body.wa || '').replace(/\D/g, '').slice(0, 15);
  if (nat.charAt(0) === '0') nat = nat.replace(/^0+/, '');
  if (!/^[A-Z]{2}$/.test(iso) || nat.length < 6) return reply({ ok: false, error: 'phone' }, 400);

  const plan = /^(group|private)$/.test(String(body.plan || '')) ? String(body.plan) : 'group';
  const lang = /^(ar|en)$/.test(String(body.lang || '')) ? String(body.lang) : 'ar';
  const goal = String(body.goal || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 600);
  /* the level the student already measured on this device, when they took the test: same
     two columns the manual form fills, so the request looks the same in the admin list */
  const plcText = String(body.placement || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 80);
  const plcLevel = String(body.test_level || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 40);
  if (goal.length < 3) return reply({ ok: false, error: 'goal' }, 400);
  const promo = String(body.promo || '').trim().toUpperCase().slice(0, 40);

  /* no "already registered" gate: every signup is its own request, so the team sees the second
     one too (Tofi, 20 Dec). The Google path never creates an account, so this stores a request. */
  /* the same real signup counter as /api/signup: the address bucket is shared between the two
     paths, so a script cannot hop from one form to the other to double its allowance */
  {
    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    const ipKey = 'sip|' + (await sha256hex('ip|' + ip + '|' + (env.LOGIN_SECRET || '')));
    const idKey = 'sid|' + (await sha256hex('id|' + g.email.toLowerCase() + '|' + (env.LOGIN_SECRET || '')));
    const rl = await rateConfig(env);
    const byIp = await rateCheck(env, 'signup-ip', ipKey, rl.signup_per_hour, 3600);
    const byEmail = await rateCheck(env, 'signup-em', idKey, rl.signup_per_email_hour, 3600);
    if (byIp.allowed === false || byEmail.allowed === false) {
      try { await rateAlert(env, 'create', Math.max(byIp.count || 0, byEmail.count || 0), ipKey); } catch (e) {}
      return reply({ ok: false, error: 'rate_limited' }, 429);
    }
  }

  const cf = request.cf || {};
  /* exactly the columns the manual form writes, with one addition: the goal, in the internal note.
     No status is set, so the row lands in the same state a manual request lands in - the admin
     screen offers new / contacted / rejected and converts the row to a student, which is the step
     that assigns the STU id. Nothing new to learn, nothing new to filter. */
  const row = {
    name: name,
    whatsapp: '+' + String(body.ccd || '').replace(/\D/g, '').slice(0, 4) + nat,
    email: g.email,
    test_level: plcLevel || null,
    country: String(cf.country || '').slice(0, 60) || null,
    region: String(cf.region || '').slice(0, 60) || null,
    city: String(cf.city || '').slice(0, 60) || null,
    plan: plan,
    promo: promo || null,
    placement: plcText || null,
    lang: lang,
    note: 'هدف الطالب: ' + goal,
  };

  /* a double tap inside 30 seconds is the same request: answer success and store nothing */
  try {
    const dup = await rpc(env, 'srv_signup_recent', {
      p_secret: env.LOGIN_SECRET, p_name: row.name, p_whatsapp: row.whatsapp, p_email: row.email, p_seconds: 30,
    });
    if (dup.ok === true && dup.data === true) return reply({ ok: true, id: '', goalSaved: true, promo: '', pct: 0, repeat: true });
  } catch (e) { /* the guard must never block a real signup */ }

  /* The write goes straight into signup_requests with the public key, the same table the manual
     form writes, and it asks for nothing back: the row is inserted, and asking PostgREST to return
     it needs a SELECT the public role does not have - that is what made a successful signup look
     like a failure once already. */
  let saved = await insertRow(env, row);
  if (!saved.ok) {
    /* if the public path is ever refused, the site's own writer still records the request, goal
       included (srv_signup_create takes p_note since 2026-12-19) */
    if (env.LOGIN_SECRET) {
      try {
        const alt = await rpc(env, 'srv_signup_create', {
          p_secret: env.LOGIN_SECRET, p_name: row.name, p_whatsapp: row.whatsapp, p_email: row.email,
          p_test_level: row.test_level, p_country: row.country, p_city: row.city, p_plan: row.plan,
          p_promo: row.promo, p_placement: row.placement, p_region: row.region, p_lang: row.lang,
          p_note: row.note,
        });
        /* the writer returns the new row's uuid (a bare JSON string) on every call now that the
           duplicate check is gone. Anything that came back without throwing means the row is
           stored; reading .ok here was wrong and made every Google signup fail. */
        saved = { ok: true, viaRpc: true, id: alt ? String(alt).replace(/"/g, '') : '' };
      } catch (e) {}
    }
  }
  if (!saved.ok) {
    return reply({ ok: false, error: 'save', status: saved.status || 0, detail: String(saved.body || '').slice(0, 160) }, 502);
  }

  /* the sheet copy. It also decides the promo code: an unknown code must not leave a request
     behind, exactly like the manual form. */
  const sheet = await notifySheet(env, {
    name: name, plan: plan, whatsapp: row.whatsapp, wafull: row.whatsapp, cc: '+' + String(body.ccd || ''),
    ccn: iso, email: g.email, promo: promo, placement: plcText, lang: lang, page: 'join-google',
    country: row.country || '', region: row.region || '', city: row.city || '', goal: goal,
  });
  if (sheet && sheet.error === 'promo') {
    if (env.LOGIN_SECRET) {
      try { await rpc(env, 'srv_signup_drop', { p_secret: env.LOGIN_SECRET, p_id: saved.id || '' }); } catch (e) {}
    }
    return reply({ ok: false, error: 'promo' }, 200);
  }

  return reply({
    ok: true, id: saved.id || '', goalSaved: true,
    promo: sheet && sheet.promo ? sheet.promo : '',
    pct: sheet && sheet.pct ? sheet.pct : 0,
  });
}
