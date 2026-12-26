/* STEPSY file gateway: Supabase auth + row permissions, storage in Cloudflare R2 (binding FILES).
   GET    /api/files?b=<bucket>&p=<path>[&dl=1]  -> stream the file (r2) or redirect to a signed url (legacy supabase)
   POST   /api/files  (multipart: bucket, path, file) -> upload to R2
   DELETE /api/files?b=<bucket>&p=<path> -> remove the object
   Every request must carry the caller's Supabase access token. Permission is decided by PostgREST
   with that same token, so the existing row policies (RLS) stay the only source of truth. */

const SB = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';

const CANDIDATES = {
  submissions: [['submissions', 'file_path'], ['level_projects', 'file_path']],
  receipts: [['payments', 'receipt_path']],
  materials: [['materials', 'file_path'], ['assignments', 'file_path']]
};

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

function safeKey(s) {
  return typeof s === 'string' && s.length > 0 && s.length < 512 &&
    s.indexOf('..') < 0 && /^[A-Za-z0-9._\/-]+$/.test(s);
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

/* Student-owned buckets: the row must belong to the caller. RLS alone is not enough here, because
   a permissive select policy on level_projects/payments would otherwise hand any signed-in student
   another student's file. Staff keep RLS-scoped visibility (teachers stay inside their groups). */
const OWNED = { submissions: 1, receipts: 1 };

async function handleGet(env, token, url, user) {
  const b = url.searchParams.get('b') || '';
  const p = url.searchParams.get('p') || '';
  const dl = url.searchParams.get('dl');
  if (!CANDIDATES[b] || !safeKey(p)) return j(400, { error: 'bad request' });

  let row = null;
  const list = CANDIDATES[b];
  for (let i = 0; i < list.length; i++) {
    /* only the student-owned buckets carry student_id; asking for it on materials (which has no
       such column) made the lookup fail and every material download answer 403 */
    const cols = OWNED[b] ? 'id,storage,student_id' : 'id,storage';
    const rows = await rest(token, list[i][0] + '?' + list[i][1] + '=eq.' + encodeURIComponent(p) + '&select=' + cols + '&limit=1');
    if (rows && rows.length) { row = rows[0]; break; }
  }
  if (!row) return j(403, { error: 'forbidden' });

  if (OWNED[b]) {
    const role = await roleOf(token, user.id);
    const staff = role === 'teacher' || role === 'admin';
    if (!staff && String(row.student_id || '') !== user.id) return j(403, { error: 'forbidden' });
  }

  const name = String(p).split('/').pop();

  if (row.storage === 'r2') {
    const obj = await env.FILES.get(b + '/' + p);
    if (!obj) return j(404, { error: 'not found' });
    /* The uploader chooses the content type, so the type cannot be trusted: a receipt named
       .html would otherwise be rendered by the browser on this site's own origin, where the
       admin's session lives. Only images and PDFs are served as themselves and inline; anything
       else comes down as a download with no type, and every file carries a sandbox CSP. */
    const stored = (obj.httpMetadata && obj.httpMetadata.contentType) || 'application/octet-stream';
    const inlineSafe = /^(image\/(jpeg|png|webp|gif)|application\/pdf)$/i.test(stored);
    const h = new Headers();
    h.set('content-type', inlineSafe ? stored : 'application/octet-stream');
    h.set('cache-control', 'private, max-age=60');
    h.set('x-content-type-options', 'nosniff');
    h.set('content-security-policy', "default-src 'none'; sandbox");
    h.set('content-disposition', (dl || !inlineSafe ? 'attachment' : 'inline') +
      '; filename="' + name.replace(/["\\]/g, '') + '"');
    return new Response(obj.body, { headers: h });
  }

  /* legacy object still in Supabase Storage: hand back a short-lived signed url */
  const enc = p.split('/').map(encodeURIComponent).join('/');
  const r = await fetchT(SB + '/storage/v1/object/sign/' + b + '/' + enc, {
    method: 'POST',
    headers: { apikey: SB_KEY, authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ expiresIn: 300 })
  });
  const d = await r.json().catch(function () { return null; });
  if (!r.ok || !d || !d.signedURL) return j(502, { error: 'sign failed' });
  let target = SB + '/storage/v1' + d.signedURL;
  if (dl) target += (target.indexOf('?') >= 0 ? '&' : '?') + 'download=' + encodeURIComponent(name);
  return Response.redirect(target, 302);
}

async function handlePost(env, token, request, user) {
  const fd = await request.formData();
  const b = String(fd.get('bucket') || '');
  const p = String(fd.get('path') || '');
  const file = fd.get('file');
  if (!CANDIDATES[b] || !safeKey(p) || !file || typeof file === 'string') return j(400, { error: 'bad request' });

  const role = await roleOf(token, user.id);
  const staff = role === 'teacher' || role === 'admin';
  const own = p.indexOf(user.id + '/') === 0;
  const allowed = (b === 'materials') ? staff : (staff || own);
  if (!allowed) return j(403, { error: 'forbidden' });

  /* An allowlist, not a denylist: an upload is both a storage bill and a way to park a file on the
     site's own origin, and a list of what is allowed cannot be outgrown by a type nobody thought
     of. Receipts are a photo or a PDF, exactly like the Supabase bucket rule; homework and
     materials also carry office documents and zips. */
  const MAX = 10 * 1024 * 1024;
  const type = String(file.type || '').toLowerCase();
  const DOCS = [
    'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf',
    'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain', 'application/zip', 'application/x-zip-compressed',
  ];
  const ALLOWED = { receipts: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'] };
  const allowedTypes = ALLOWED[b] || DOCS;
  if (file.size > MAX) return j(413, { error: 'too large' });
  if (allowedTypes.indexOf(type) < 0) return j(415, { error: 'unsupported type' });

  const key = b + '/' + p;
  await env.FILES.put(key, file.stream(), {
    httpMetadata: { contentType: file.type || 'application/octet-stream' }
  });
  return j(200, { ok: true, storage: 'r2', key: key, bytes: file.size });
}

async function handleDelete(env, token, url, user) {
  const b = url.searchParams.get('b') || '';
  const p = url.searchParams.get('p') || '';
  if (!CANDIDATES[b] || !safeKey(p)) return j(400, { error: 'bad request' });

  const role = await roleOf(token, user.id);
  const staff = role === 'teacher' || role === 'admin';
  const own = p.indexOf(user.id + '/') === 0;
  if (!(staff || (b !== 'materials' && own))) return j(403, { error: 'forbidden' });

  await env.FILES.delete(b + '/' + p);
  return j(200, { ok: true, deleted: true });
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
  const m = request.method.toUpperCase();
  if (m === 'GET') return handleGet(env, token, url, user);
  if (m === 'POST') return handlePost(env, token, request, user);
  if (m === 'DELETE') return handleDelete(env, token, url, user);
  return j(405, { error: 'method not allowed' });
}
