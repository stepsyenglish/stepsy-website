// POST /api/purge — called by the stepsy-purge worker (cron 0 3 * * *).
// Auth: header x-purge-key must equal the Pages env var PURGE_KEY; without that var the endpoint
// fails closed. Dry run is the default: it asks the database how many snippets are older than the
// retention window and deletes nothing. A real run needs ?apply=1 and is refused unless
// PURGE_APPLY is set to "1" in the Pages environment as a second switch.
const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });

/* The key is compared in constant time: a plain !== leaks, byte by byte, how much of the key the
   caller already guessed. Lengths are compared first, then every byte of the shorter string. */
function sameSecret(given, want) {
  const a = String(given || '');
  const b = String(want || '');
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0 && b.length > 0;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const want = String(env.PURGE_KEY || '');
  if (!want) return json({ ok: false, error: 'config_missing', detail: 'PURGE_KEY is not set' }, 503);
  if (!sameSecret(request.headers.get('x-purge-key') || '', want)) return json({ ok: false, error: 'forbidden' }, 403);

  const url = new URL(request.url);
  const apply = url.searchParams.get('apply') === '1' && String(env.PURGE_APPLY || '') === '1';
  const base = env.SUPABASE_URL || SB_URL;
  const key = env.SUPABASE_KEY || SB_KEY;

  // Heartbeat first: one real database call a day is what keeps a free Supabase project from
  // idling into a pause, and it must still happen while the retention RPC is not installed yet.
  let beat = { ok: false, status: 0 };
  try {
    const bc = new AbortController();
    const bt = setTimeout(() => bc.abort(), 8000);
    const br = await fetch(base + '/rest/v1/rpc/student_chat_on', {
      method: 'POST',
      headers: { apikey: key, authorization: 'Bearer ' + key, 'content-type': 'application/json' },
      body: '{}',
      signal: bc.signal,
    });
    clearTimeout(bt);
    beat = { ok: br.ok, status: br.status };
  } catch (e) {
    beat = { ok: false, status: 0 };
  }

  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 20000);
  try {
    const r = await fetch(base + '/rest/v1/rpc/chat_purge_snippets', {
      method: 'POST',
      headers: { apikey: key, authorization: 'Bearer ' + key, 'content-type': 'application/json' },
      body: JSON.stringify({ p_dry: !apply }),
      signal: c.signal,
    });
    clearTimeout(t);
    const text = await r.text();
    let body = null;
    try { body = JSON.parse(text); } catch (e) { body = { raw: text.slice(0, 200) }; }
    if (!r.ok) {
      const missing = r.status === 404 || /PGRST202|does not exist|schema cache/i.test(text);
      return json({ ok: false, error: missing ? 'rpc_missing' : 'rpc_failed', status: r.status, heartbeat: beat, detail: body }, missing ? 503 : 502);
    }
    const count = typeof body === 'number' ? body : (body && (body.count != null ? body.count : body)) || 0;
    return json({ ok: true, dry: !apply, would_clear: count, heartbeat: beat, rpc: 'chat_purge_snippets' });
  } catch (e) {
    clearTimeout(t);
    return json({ ok: false, error: 'network', heartbeat: beat, detail: String((e && e.message) || e).slice(0, 160) }, 502);
  }
}

export async function onRequestGet() {
  return json({ ok: false, error: 'use_post' }, 405);
}
