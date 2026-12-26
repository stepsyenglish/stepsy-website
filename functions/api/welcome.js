// POST /api/welcome — an admin creates an account, and the person gets their temporary password by email.
//
// The temporary password is generated here, on the server, and is handed to exactly two places: the
// database call that creates the account, and the email that carries it. It is returned once in this
// response so the admin can still pass it on by hand if the mail fails. It is never logged, never put
// in a URL, and never stored anywhere else.
//
// Auth: the caller must be signed in (the sy_sess cookie the sign-in function sets) AND the database
// must accept the create: admin_create_user() re-checks the admin's role and the create permission
// itself, with the caller's own token, so this endpoint cannot be talked into creating an account by
// anyone the database would refuse.
import { rateConfig, rateCheck, rateAlert } from '../_lib/rate.js';

const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const SITE = 'https://stepsyenglish.com';
const FROM = 'STEPSY <no-reply@stepsyenglish.com>';
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const TIMEOUT_MS = 12000;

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

/* the site's own pages only, plus any preview-* Pages host so a preview can test itself. */
function originOk(request) {
  let origin = '';
  try { origin = new URL(request.headers.get('origin') || '').hostname.toLowerCase(); } catch (e) { return false; }
  if (!origin) return false;
  const self = new URL(request.url).hostname.toLowerCase();
  if (origin === self) return true;
  if (origin === 'stepsyenglish.com' || origin === 'www.stepsyenglish.com') return true;
  return /^[a-z0-9-]+\.stepsy\.pages\.dev$/.test(origin);
}

/* 20 characters from a 54-symbol set, no look-alikes (no O/0, I/l/1), grouped for reading out loud. */
function tempPassword() {
  const set = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const n = new Uint32Array(20);
  crypto.getRandomValues(n);
  let s = '';
  for (let i = 0; i < 20; i++) s += set[n[i] % set.length];
  return s.slice(0, 5) + '-' + s.slice(5, 10) + '-' + s.slice(10, 15) + '-' + s.slice(15, 20);
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function mailBody(o) {
  const name = esc(o.full_name);
  const mail = esc(o.email);
  const pw = esc(o.password);
  const roleAr = o.role === 'teacher' ? 'مدرس' : 'طالب';
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>STEPSY</title></head>
<body style="margin:0;padding:0;background:#0b1020;font-family:Tahoma,Arial,sans-serif;color:#e8ecff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b1020;padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#141b33;border-radius:16px;padding:28px 24px">
<tr><td style="font-size:22px;font-weight:bold;color:#ffffff;padding-bottom:6px">STEPSY</td></tr>
<tr><td style="font-size:13px;color:#9fb0d8;padding-bottom:20px">Take the next step</td></tr>
<tr><td style="font-size:16px;line-height:1.8;padding-bottom:14px">أهلًا <span dir="auto">${name}</span>،</td></tr>
<tr><td style="font-size:15px;line-height:1.9;padding-bottom:16px">
اتعمل لك حساب ${roleAr} على منصة STEPSY. دي بيانات الدخول:</td></tr>
<tr><td style="padding-bottom:6px;font-size:14px;color:#9fb0d8">الإيميل</td></tr>
<tr><td style="font-size:16px;padding-bottom:14px"><b style="color:#ffffff">${mail}</b></td></tr>
<tr><td style="padding-bottom:6px;font-size:14px;color:#9fb0d8">الباسورد المؤقت</td></tr>
<tr><td style="font-size:20px;letter-spacing:1px;padding-bottom:16px"><b style="color:#FFD75E">${pw}</b></td></tr>
<tr><td style="font-size:14px;line-height:1.9;padding-bottom:20px;color:#c9d3ff">
هتطلب منك المنصة تغيّر الباسورد أول ما تدخل، وده خطوة إلزامية قبل ما تفتح بوابة الطالب.</td></tr>
<tr><td align="center" style="padding-bottom:22px">
<a href="${SITE}/login" style="display:inline-block;background:#4f6bff;color:#ffffff;text-decoration:none;font-weight:bold;padding:13px 26px;border-radius:999px">ادخل على حسابك</a></td></tr>
<tr><td style="border-top:1px solid #26314f;padding-top:16px;font-size:12px;line-height:1.8;color:#8fa0c8">
لو مش عارف مين اللي عمل الحساب ده، ارد على الإيميل ده ومتسجلش دخول.</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;padding-top:18px">
<tr><td dir="ltr" style="font-family:Arial,sans-serif;font-size:13px;line-height:1.8;color:#9fb0d8">
Hello ${name},<br>
A STEPSY ${o.role} account was created for you. Sign in at ${SITE}/login with the email above and this
temporary password: <b style="color:#FFD75E">${pw}</b><br>
You will be asked to choose a new password on your first sign-in.
</td></tr></table>
</td></tr></table></body></html>`;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!originOk(request)) return json({ ok: false, error: 'bad_origin' }, 403);

  const token = readCookie(request.headers.get('cookie') || '', 'sy_sess');
  if (!token) return json({ ok: false, error: 'not_signed_in' }, 401);

  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }

  const fullName = String(body.full_name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const phone = String(body.phone || '').trim() || null;
  const role = String(body.role || '').trim();
  const level = body.level === undefined || body.level === null || body.level === '' ? null : Number(body.level);

  if (fullName.length < 2) return json({ ok: false, error: 'name' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: 'email' }, 400);
  if (role !== 'student' && role !== 'teacher') return json({ ok: false, error: 'role' }, 400);
  if (role === 'student' && level !== null && !(level >= 1 && level <= 12)) return json({ ok: false, error: 'level' }, 400);

  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;
  const auth = { apikey: key, authorization: 'Bearer ' + token, 'content-type': 'application/json' };

  // who is asking: a real signed-in user, or nothing happens
  const g1 = guard();
  let me;
  try {
    const r = await fetch(base + '/auth/v1/user', { headers: auth, signal: g1.signal });
    if (!r.ok) return json({ ok: false, error: 'not_signed_in' }, 401);
    me = await r.json();
  } catch (e) {
    return json({ ok: false, error: 'upstream' }, 502);
  } finally { g1.done(); }
  if (!me || !me.id) return json({ ok: false, error: 'not_signed_in' }, 401);

  /* How many accounts one admin can open in an hour (30 by default, set in the admin settings).
     Counted per admin, in KV, so it holds across edge instances. Placed before the account is
     created but after the caller is known, and every call counts - a rejected attempt is still an
     attempt. An exceed is recorded and rings the owner's bell rather than failing quietly. */
  const cfg = await rateConfig(env);
  const rl = await rateCheck(env, 'create', me.id, cfg.create_per_hour, 3600);
  if (!rl.allowed) {
    await rateAlert(env, 'create', rl.count, me.id).catch(() => {});
    return json({ ok: false, error: 'too_many' }, 429);
  }

  const password = tempPassword();

  // create the account: the database function re-checks the admin role and the create permission
  const g2 = guard();
  let newId;
  try {
    const r = await fetch(base + '/rest/v1/rpc/admin_create_user', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ p_email: email, p_password: password, p_role: role, p_full_name: fullName, p_phone: phone, p_level: role === 'student' ? level : null }),
      signal: g2.signal,
    });
    const txt = await r.text();
    if (!r.ok) {
      let msg = '';
      try { msg = (JSON.parse(txt) || {}).message || ''; } catch (e) { msg = ''; }
      if (/only an admin/i.test(msg)) return json({ ok: false, error: 'not_allowed' }, 403);
      if (/duplicate|already|unique/i.test(msg)) return json({ ok: false, error: 'exists' }, 409);
      return json({ ok: false, error: 'create_failed' }, 502);
    }
    newId = JSON.parse(txt);
  } catch (e) {
    return json({ ok: false, error: 'upstream' }, 502);
  } finally { g2.done(); }

  // the mail is the second half; an account that exists but was not mailed still returns the password
  // once, so the admin can hand it over and nothing is lost.
  const mailKey = String(env.RESEND_API_KEY || '');
  if (!mailKey) return json({ ok: true, id: newId, temp_password: password, mail: 'no_key' });

  const g3 = guard();
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + mailKey, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [email],
        subject: 'حسابك على STEPSY — بيانات الدخول',
        html: mailBody({ full_name: fullName, email, password, role }),
      }),
      signal: g3.signal,
    });
    if (!r.ok) return json({ ok: true, id: newId, temp_password: password, mail: 'failed', mail_status: r.status });
    return json({ ok: true, id: newId, temp_password: password, mail: 'sent' });
  } catch (e) {
    return json({ ok: true, id: newId, temp_password: password, mail: 'failed' });
  } finally { g3.done(); }
}
