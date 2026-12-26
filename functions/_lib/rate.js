// A rate limit that holds across every instance serving the site.
//
// The counter lives in Cloudflare KV (binding RATE), not in the isolate's memory: Pages runs many
// copies of a function at once, and a limit kept in memory is really "ten per minute per copy".
// The window is fixed: the key carries the window's slot number, and KV drops the key by itself
// once the window is over, so nothing has to sweep old counters.
//
// The numbers are not in this file. rate_limit_config() reads the `rate_limits` row from the
// settings table, so the owner changes them in the admin settings screen and the next check uses
// the new value. The read is cached for a minute inside the isolate, which is why a change can take
// up to a minute to apply everywhere.
//
// An exceed is never silent: the caller records it through rate_limit_alert(), which writes the
// review log and rings the owner's bell (at most once every five minutes per kind).

const SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
const SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
const CFG_TTL_MS = 60000;
const DEFAULTS = { login_per_min: 10, create_per_hour: 30 };

let cfg = { at: 0, v: null };

async function rpc(env, name, args) {
  const base = env.SUPABASE_URL || SB_URL;
  const c = new AbortController();
  const timer = setTimeout(() => c.abort(), 4000);
  try {
    const r = await fetch(base + '/rest/v1/rpc/' + name, {
      method: 'POST',
      headers: {
        apikey: env.SUPABASE_KEY || SB_KEY,
        authorization: 'Bearer ' + (env.SUPABASE_KEY || SB_KEY),
        'content-type': 'application/json',
      },
      body: JSON.stringify(args || {}),
      signal: c.signal,
    });
    if (!r.ok) return null;
    const txt = await r.text();
    return txt ? JSON.parse(txt) : null;
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function rateConfig(env) {
  const now = Date.now();
  if (cfg.v && now - cfg.at < CFG_TTL_MS) return cfg.v;
  const v = await rpc(env, 'rate_limit_config', {});
  const ok = v && typeof v === 'object';
  const out = {
    login_per_min: ok && Number(v.login_per_min) > 0 ? Number(v.login_per_min) : DEFAULTS.login_per_min,
    create_per_hour: ok && Number(v.create_per_hour) > 0 ? Number(v.create_per_hour) : DEFAULTS.create_per_hour,
  };
  /* only cache a real answer: a database hiccup must not freeze the defaults for a whole minute */
  if (ok) cfg = { at: now, v: out };
  return out;
}

/* Counts this attempt and says whether it is inside the limit. A missing binding or a KV error
   lets the request through - a rate limit that breaks sign-in when the store blinks is worse than
   no rate limit - but it is reported as `degraded` so the caller can tell the difference. */
export async function rateCheck(env, bucket, id, limit, windowSec) {
  const kv = env.RATE;
  if (!kv || !limit) return { allowed: true, count: 0, degraded: !kv };
  const now = Math.floor(Date.now() / 1000);
  const slot = Math.floor(now / windowSec);
  const key = 'rl:' + bucket + ':' + slot + ':' + id;
  let n;
  try {
    n = (Number(await kv.get(key)) || 0) + 1;
    await kv.put(key, String(n), { expirationTtl: windowSec + 60 });
  } catch (e) {
    return { allowed: true, count: 0, degraded: true };
  }
  return { allowed: n <= limit, count: n, limit, retry: (slot + 1) * windowSec - now };
}

/* Records the exceed: review log every time, one bell per five minutes. */
export async function rateAlert(env, kind, count, ref) {
  return rpc(env, 'rate_limit_alert', {
    p_secret: env.LOGIN_SECRET || '',
    p_kind: kind,
    p_count: count,
    p_key: ref || '',
  });
}
