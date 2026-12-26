/* STEPSY /api/placement-log: the batched sink for the placement test's anonymous item log.

   Before this existed the test posted one Supabase RPC per answered question - about 22 requests
   per attempt, each fired from the student's own connection. On a weak connection that is the
   slowest part of the test, and a student who closed the page lost the tail of the log.

   Now the page queues items on the device and posts the whole queue here in one request:

     POST /api/placement-log   { items: [ {session_id, item_id, kind, item_level, est_level, correct?, ms}, ... ] }
     -> 202 { ok: true, queued: N }

   The function fans the items out to the same public RPC (log_placement_item) from the edge, and
   finishes after the response has already gone back to the browser (context.waitUntil), so a slow
   upstream never holds the student's page.

   What it stores: nothing of its own. No name, no phone, no IP, no cookie - the same anonymous
   row per answered question the RPC already wrote. No table, no schema, no policy is touched. */

const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const RPC = '/rest/v1/rpc/log_placement_item';

const MAX_BODY = 32 * 1024;
const MAX_ITEMS = 40;
const KINDS = { grammar: 1, reading: 1, listening: 1, writing: 1 };

const HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const reply = (body, status) => new Response(JSON.stringify(body), { status: status || 200, headers: HEADERS });

function int(v, min, max) {
  const n = Number(v);
  if (!isFinite(n)) return null;
  return Math.max(min, Math.min(max, Math.round(n)));
}

/* Every field is rebuilt here from the request, never passed through: the endpoint is public, so
   the only thing it may forward to the database is a shape it recognises. */
function clean(it) {
  if (!it || typeof it !== 'object') return null;
  const sess = String(it.session_id || '').trim();
  if (!/^[0-9a-fA-F-]{20,40}$/.test(sess)) return null;
  const id = String(it.item_id || '').trim().slice(0, 64);
  if (!id) return null;
  const kind = String(it.kind || '').trim();
  if (!KINDS[kind]) return null;
  const lvl = int(it.item_level, 1, 12);
  const est = Number(it.est_level);
  if (lvl === null || !isFinite(est)) return null;
  const out = {
    p_session_id: sess,
    p_item_id: id,
    p_kind: kind,
    p_item_level: lvl,
    p_est_level: Math.max(0, Math.min(12, Math.round(est * 100) / 100)),
    p_ms: int(it.ms, 0, 600000) || 0
  };
  if (it.correct === true || it.correct === false) out.p_correct = it.correct;
  return out;
}

async function sendOne(body) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(SB_URL + RPC, {
      method: 'POST',
      headers: { apikey: SB_KEY, authorization: 'Bearer ' + SB_KEY, 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: c.signal
    });
    return r.ok;
  } catch (e) {
    /* the browser keeps its queue when this endpoint fails, so a lost item is retried, not dropped */
    return false;
  } finally {
    clearTimeout(t);
  }
}

export async function onRequest(context) {
  const req = context.request;
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
  }
  /* same-origin only: the test runs on our own pages, so a cross-origin post is not ours.
     The Origin header is required, not merely checked when it happens to be there: a browser always
     sends it on a POST, and a script that leaves it out is exactly the caller this must refuse. */
  const url = new URL(req.url);
  const origin = req.headers.get('origin') || '';
  let oh = '';
  try { oh = new URL(origin).host; } catch (e) { oh = ''; }
  if (!oh || oh !== url.host) return reply({ ok: false, error: 'origin' }, 403);
  const len = Number(req.headers.get('content-length') || 0);
  if (len > MAX_BODY) return reply({ ok: false, error: 'large' }, 413);

  let text = '';
  try { text = await req.text(); } catch (e) { return reply({ ok: false, error: 'body' }, 400); }
  if (!text || text.length > MAX_BODY) return reply({ ok: false, error: 'body' }, 400);

  let data = null;
  try { data = JSON.parse(text); } catch (e) { return reply({ ok: false, error: 'json' }, 400); }
  const items = data && Array.isArray(data.items) ? data.items : null;
  if (!items || !items.length) return reply({ ok: false, error: 'empty' }, 400);

  const cleanItems = [];
  for (let i = 0; i < items.length && cleanItems.length < MAX_ITEMS; i++) {
    const c = clean(items[i]);
    if (c) cleanItems.push(c);
  }
  if (!cleanItems.length) return reply({ ok: false, error: 'invalid' }, 400);

  const work = Promise.all(cleanItems.map(sendOne));
  /* ?sync=1 waits for the upstream calls and reports how many landed - the only way to check the
     whole chain from the outside, since nothing can read the log table back. Normal traffic never
     sets it, so a student's page is never held by a slow upstream. */
  if (url.searchParams.get('sync') === '1') {
    const res = await work;
    return reply({ ok: true, queued: cleanItems.length, wrote: res.filter(Boolean).length }, 202);
  }
  if (context.waitUntil) context.waitUntil(work); else await work;
  return reply({ ok: true, queued: cleanItems.length }, 202);
}
