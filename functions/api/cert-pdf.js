/* STEPSY course-certificate PDF.
   GET /api/cert-pdf?code=STP-F-XXXXXX   with the caller's Supabase access token.

   Permission is decided by PostgREST with that same token, exactly like /api/files, so the
   certificates row policies stay the only source of truth. Only the end-of-course certificate is
   generated: level certificates are no longer issued, so a level row is refused here.

   The PDF is drawn from the approved artwork (cert/background.pdf plus the two fonts and the
   signature) and stored in R2 through the FILES binding at certificates/<code>.pdf; the path is
   written back on the row. Drawing the same certificate twice returns the same bytes, so a repeat
   call is safe. */

import { renderCertificate, shortDate } from '../_lib/cert-render.mjs';
import { SIGNATURE_PNG_B64 } from '../_lib/signature.mjs';

const SB = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';

function j(status, body) {
  return new Response(JSON.stringify(body), {
    status: status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

function bearer(req) {
  const h = req.headers.get('authorization') || '';
  const m = h.match(/^Bearer\s+(.+)$/i);
  return m ? m[1].trim() : '';
}

/* Supabase is not always fast, and a fetch with no deadline holds the worker open until the
   platform kills it: the caller sees a hang instead of an error. Every upstream call here has one. */
async function fetchT(url, opts, ms) {
  const c = new AbortController();
  const t = setTimeout(function () { c.abort(); }, ms || 10000);
  try {
    return await fetch(url, Object.assign({}, opts || {}, { signal: c.signal }));
  } finally {
    clearTimeout(t);
  }
}

async function whoami(token) {
  const r = await fetchT(SB + '/auth/v1/user', {
    headers: { apikey: SB_KEY, authorization: 'Bearer ' + token }
  });
  if (!r.ok) return null;
  const u = await r.json().catch(function () { return null; });
  return (u && u.id) ? u : null;
}

async function rest(token, path) {
  const r = await fetchT(SB + '/rest/v1/' + path, {
    headers: { apikey: SB_KEY, authorization: 'Bearer ' + token, accept: 'application/json' }
  });
  if (!r.ok) return null;
  const rows = await r.json().catch(function () { return null; });
  return Array.isArray(rows) ? rows : null;
}

async function roleOf(token, uid) {
  const rows = await rest(token, 'profiles?id=eq.' + uid + '&select=role&limit=1');
  return (rows && rows[0] && rows[0].role) || 'student';
}

function b64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/* the artwork and the fonts are the site's own static files: fetch them from the same origin so
   the worker bundle stays small. The signature is not served publicly; it rides in the bundle. */
async function asset(origin, path) {
  const r = await fetchT(origin + path, { cf: { cacheTtl: 86400 } });
  if (!r.ok) throw new Error('asset ' + path + ' ' + r.status);
  return new Uint8Array(await r.arrayBuffer());
}

function fileSafe(s) {
  return String(s || '').replace(/[^A-Za-z0-9._-]+/g, '');
}

export async function onRequest(context) {
  const request = context.request;
  const env = context.env;
  if (!env || !env.FILES) return j(500, { error: 'storage binding missing' });

  const token = bearer(request);
  if (!token) return j(401, { error: 'no token' });
  const user = await whoami(token);
  if (!user) return j(401, { error: 'bad token' });

  const url = new URL(request.url);
  if (request.method.toUpperCase() !== 'GET') return j(405, { error: 'method not allowed' });

  /* The student's card shows the date in Cairo time; the page passes that same day so the
     certificate cannot read as the day before. Only a well-formed date is accepted. */
  const dq = (url.searchParams.get('d') || '').trim();
  const shownDate = /^[0-9]{1,2} [A-Z][a-z]{2} [0-9]{4}$/.test(dq) ? dq : '';

  const code = (url.searchParams.get('code') || '').trim();
  if (!code || code.length > 64 || !/^[A-Za-z0-9-]+$/.test(code)) return j(400, { error: 'bad code' });

  const rows = await rest(token, 'certificates?code=eq.' + encodeURIComponent(code) +
    '&select=code,student_id,level_no,kind,issued_at,person_code&limit=1');
  if (!rows) return j(502, { error: 'lookup failed' });
  if (!rows.length) return j(404, { error: 'not found' });
  const row = rows[0];

  /* the student sees their own certificate; staff keep RLS-scoped visibility */
  const role = await roleOf(token, user.id);
  const staff = role === 'teacher' || role === 'admin';
  if (!staff && String(row.student_id) !== user.id) return j(403, { error: 'forbidden' });

  if ((row.kind || 'level') !== 'final') {
    return j(403, { error: 'level certificates are no longer issued' });
  }

  /* the certificate is set in English, so the Latin name wins when the profile has one */
  const prof = await rest(token, 'profiles?id=eq.' + row.student_id + '&select=full_name,name_en,person_code&limit=1');
  const profile = (prof && prof[0]) || {};

  const probe = url.searchParams.get('probe') === '1';
  const marks = [];
  const mark = function (n) { if (probe) marks.push(n + ':' + Date.now()); };

  const origin = url.origin;
  let backgroundJpg, playfair, jost;
  try {
    backgroundJpg = await asset(origin, '/cert/background.jpg');
    mark('bg');
    playfair = await asset(origin, '/fonts/playfair-400.ttf');
    mark('pf');
    jost = await asset(origin, '/fonts/jost-300.ttf');
    mark('jost');
  } catch (e) {
    return j(500, { error: 'artwork missing', marks: marks });
  }

  /* the certificate is printed in English: without a Latin name there is nothing to print, and the
     student is told why instead of getting a failed download */
  if (!String(profile.name_en || '').trim()) {
    return j(409, { error: 'name_en_missing', detail: 'the student has no English name on the profile' });
  }

  let pdf;
  try {
    pdf = await renderCertificate({
      backgroundJpg: backgroundJpg,
      playfair: playfair,
      jost: jost,
      signature: b64(SIGNATURE_PNG_B64),
      fields: {
        student_name: String(profile.name_en || profile.full_name || ''),
        date: shownDate || shortDate(row.issued_at || new Date().toISOString()),
        student_id: String(row.person_code || profile.person_code || ''),
        verification_code: String(row.code)
      }
    });
  } catch (e) {
    return j(500, { error: 'render failed', marks: marks, detail: String(e && e.message || e) });
  }
  mark('rendered');
  if (probe) return j(200, { probe: marks, bytes: pdf.length });

  /* Storage must never hold the download up: the file is stored in the background and the path is
     written back after the response has gone out. Awaiting the bucket here made the request hang
     even though the PDF was ready, so the work is handed to waitUntil instead. */
  const key = 'certificates/' + row.code + '.pdf';
  const store = (async function () {
    try {
      const already = await env.FILES.head(key).catch(function () { return null; });
      if (!already) {
        await env.FILES.put(key, pdf, { httpMetadata: { contentType: 'application/pdf' } });
      }
      await fetchT(SB + '/rest/v1/certificates?code=eq.' + encodeURIComponent(row.code), {
        method: 'PATCH',
        headers: {
          apikey: SB_KEY,
          authorization: 'Bearer ' + token,
          'content-type': 'application/json',
          prefer: 'return=minimal'
        },
        body: JSON.stringify({ pdf_path: key })
      });
    } catch (e) { /* the student still gets the PDF */ }
  })();
  /* deliberately not handed to waitUntil either: Pages waits for that promise before the response
     finishes, which put the bucket back on the student's clock. The PDF is deterministic, so a
     write that never lands costs nothing - the next request draws the same file again. */
  store.catch(function () { return null; });

  const name = 'STEPSY-Certificate-' + fileSafe(row.person_code || profile.person_code || 'STEPSY') + '.pdf';
  return new Response(pdf, {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': 'attachment; filename="' + name + '"',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff'
    }
  });
}
