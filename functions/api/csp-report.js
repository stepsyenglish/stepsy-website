/* STEPSY /api/csp-report: the endpoint the Content-Security-Policy-Report-Only header points at.
   The browser posts here whenever a page tries to load something the policy would block. Nothing
   is blocked today (report-only), so the page keeps working while we collect what would break.

   POST /api/csp-report   (Content-Type: application/csp-report | application/reports+json)
   -> 204, always. A reporting endpoint that answers slowly or with an error makes the browser
   drop reports, so this one never argues.

   Where the reports go: console.log, one compact line per report, readable in real time with
   `npx wrangler pages deployment tail` (see tools/csp-tail.sh). Nothing is stored, so there is
   no new table and no student data involved. Query strings are stripped before logging. */

const MAX_BODY = 64 * 1024;

function no(contentType, status) {
  return new Response(null, {
    status: status || 204,
    headers: { 'content-type': contentType || 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
  });
}

function pathOf(u) {
  if (!u) return '';
  try { return new URL(u, 'https://stepsyenglish.com').pathname.slice(0, 120); } catch (e) { return String(u).slice(0, 120); }
}

function hostOf(u) {
  if (!u) return '';
  if (u === 'inline' || u === 'eval' || u === 'self' || u === 'data:' || u === 'blob:') return u;
  try { return new URL(u, 'https://stepsyenglish.com').host.slice(0, 80); } catch (e) { return String(u).slice(0, 80); }
}

function line(r) {
  const d = (r && (r['violated-directive'] || r.effectiveDirective || r.effective_directive)) || '';
  const b = (r && (r['blocked-uri'] || r.blockedURL || r.blocked_url)) || '';
  const doc = (r && (r['document-uri'] || r.documentURL || r.document_url)) || '';
  const src = (r && (r['source-file'] || r.sourceFile || r.source_file)) || '';
  const ln = (r && (r['line-number'] || r.lineNumber || r.line_number)) || '';
  return 'csp ' + String(d).slice(0, 60) +
    ' blocked=' + hostOf(b) +
    ' doc=' + pathOf(doc) +
    (src ? ' src=' + pathOf(src) + (ln ? ':' + String(ln).slice(0, 6) : '') : '');
}

export async function onRequest(context) {
  const req = context.request;
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
  }
  const len = Number(req.headers.get('content-length') || 0);
  if (len > MAX_BODY) return no();
  let text = '';
  try { text = await req.text(); } catch (e) { return no(); }
  if (!text || text.length > MAX_BODY) return no();
  let data = null;
  try { data = JSON.parse(text); } catch (e) { return no(); }
  const list = [];
  try {
    if (data && data['csp-report']) list.push(data['csp-report']);
    else if (Array.isArray(data)) {
      data.forEach(function (x) { if (x && x.body) list.push(x.body); else if (x) list.push(x); });
    } else if (data && data.body) list.push(data.body);
  } catch (e) {}
  list.slice(0, 10).forEach(function (r) { try { console.log(line(r)); } catch (e) {} });
  return no();
}
