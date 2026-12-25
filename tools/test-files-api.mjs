import { onRequest } from '../functions/api/files.js';

const UID = '11111111-2222-3333-4444-555555555555';
const SB = 'https://gragwxrldlovyncaawye.supabase.co';

function stubFetch(routes) {
  globalThis.fetch = async (url, opts) => {
    const u = String(url);
    for (const [re, fn] of routes) if (re.test(u)) return fn(u, opts);
    return new Response('{}', { status: 404 });
  };
}
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

function env(contentType) {
  return {
    FILES: {
      async get(key) {
        return { body: new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('hello')); c.close(); } }),
          httpMetadata: { contentType } };
      },
      async put() { return {}; },
      async delete() { return {}; }
    }
  };
}

const results = [];
function check(name, cond, extra) { results.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : '')); }

// ---- GET: an HTML "receipt" must not come back as HTML ----
stubFetch([
  [/\/auth\/v1\/user/, () => json({ id: UID })],
  [/\/rest\/v1\/profiles/, () => json([{ role: 'student' }])],
  [/\/rest\/v1\/payments/, (u) => {
    const m = /receipt_path=eq\.([^&]+)/.exec(u);
    const asked = m ? decodeURIComponent(m[1]) : '';
    return json(asked.indexOf(UID + '/') === 0 ? [{ id: 'p1', storage: 'r2', student_id: UID }] : []);
  }]
]);
let req = new Request('https://stepsyenglish.com/api/files?b=receipts&p=' + UID + '/r.html', { headers: { authorization: 'Bearer t' } });
let res = await onRequest({ request: req, env: env('text/html') });
check('html receipt: content-type forced to octet-stream', res.headers.get('content-type') === 'application/octet-stream', res.headers.get('content-type'));
check('html receipt: disposition attachment', /^attachment/.test(res.headers.get('content-disposition') || ''), res.headers.get('content-disposition'));
check('html receipt: sandbox CSP', /sandbox/.test(res.headers.get('content-security-policy') || ''), res.headers.get('content-security-policy'));
check('html receipt: nosniff', res.headers.get('x-content-type-options') === 'nosniff');

// ---- GET: a jpeg receipt stays inline image/jpeg ----
req = new Request('https://stepsyenglish.com/api/files?b=receipts&p=' + UID + '/r.jpg', { headers: { authorization: 'Bearer t' } });
res = await onRequest({ request: req, env: env('image/jpeg') });
check('jpeg receipt: stays image/jpeg', res.headers.get('content-type') === 'image/jpeg', res.headers.get('content-type'));
check('jpeg receipt: inline', /^inline/.test(res.headers.get('content-disposition') || ''), res.headers.get('content-disposition'));

// ---- GET: pdf receipt stays application/pdf ----
req = new Request('https://stepsyenglish.com/api/files?b=receipts&p=' + UID + '/r.pdf', { headers: { authorization: 'Bearer t' } });
res = await onRequest({ request: req, env: env('application/pdf') });
check('pdf receipt: stays application/pdf', res.headers.get('content-type') === 'application/pdf', res.headers.get('content-type'));

// ---- GET: another student's receipt is still refused for a student ----
req = new Request('https://stepsyenglish.com/api/files?b=receipts&p=other/r.jpg', { headers: { authorization: 'Bearer t' } });
res = await onRequest({ request: req, env: env('image/jpeg') });
check('foreign path: refused', res.status === 403, String(res.status));

// ---- POST: oversize file -> 413 ----
stubFetch([
  [/\/auth\/v1\/user/, () => json({ id: UID })],
  [/\/rest\/v1\/profiles/, () => json([{ role: 'student' }])]
]);
function form(file) { const fd = new FormData(); fd.append('bucket', 'receipts'); fd.append('path', UID + '/big.jpg'); fd.append('file', file, 'big.jpg'); return fd; }
req = new Request('https://stepsyenglish.com/api/files', { method: 'POST', headers: { authorization: 'Bearer t' }, body: form(new File([new Uint8Array(11 * 1024 * 1024)], 'big.jpg', { type: 'image/jpeg' })) });
res = await onRequest({ request: req, env: env('image/jpeg') });
check('oversize upload: 413', res.status === 413, String(res.status));

// ---- POST: html upload -> 415 ----
req = new Request('https://stepsyenglish.com/api/files', { method: 'POST', headers: { authorization: 'Bearer t' }, body: form(new File(['<script>alert(1)</script>'], 'x.html', { type: 'text/html' })) });
res = await onRequest({ request: req, env: env('text/html') });
check('html upload: 415', res.status === 415, String(res.status));

// ---- POST: a normal jpeg upload still goes through ----
req = new Request('https://stepsyenglish.com/api/files', { method: 'POST', headers: { authorization: 'Bearer t' }, body: form(new File([new Uint8Array(2048)], 'ok.jpg', { type: 'image/jpeg' })) });
res = await onRequest({ request: req, env: env('image/jpeg') });
check('normal jpeg upload: 200', res.status === 200, String(res.status));

// ---- POST: a docx homework submission is fine, a docx receipt is not ----
function formFor(bucket, file, path) { const fd = new FormData(); fd.append('bucket', bucket); fd.append('path', path); fd.append('file', file, 'f'); return fd; }
const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
req = new Request('https://stepsyenglish.com/api/files', { method: 'POST', headers: { authorization: 'Bearer t' }, body: formFor('submissions', new File([new Uint8Array(1024)], 'hw.docx', { type: DOCX }), UID + '/hw.docx') });
res = await onRequest({ request: req, env: env(DOCX) });
check('docx submission: 200', res.status === 200, String(res.status));
req = new Request('https://stepsyenglish.com/api/files', { method: 'POST', headers: { authorization: 'Bearer t' }, body: formFor('receipts', new File([new Uint8Array(1024)], 'r.docx', { type: DOCX }), UID + '/r.docx') });
res = await onRequest({ request: req, env: env(DOCX) });
check('docx receipt: 415', res.status === 415, String(res.status));

// ---- no token -> 401 ----
req = new Request('https://stepsyenglish.com/api/files?b=receipts&p=x');
res = await onRequest({ request: req, env: env('image/jpeg') });
check('no token: 401', res.status === 401, String(res.status));

console.log(results.join('\n'));
console.log(results.every(r => r.startsWith('PASS')) ? 'ALL PASS' : 'SOME FAILED');
