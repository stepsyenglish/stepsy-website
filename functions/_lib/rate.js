// A rate limit that holds across every instance serving the site.
//
// The counter lives in Cloudflare KV (binding RATE), not in the isolate's memory: Pages runs many
// copies of a function at once, and a limit kept in memory is really "ten per minute per copy".
// The window is fixed: the key carries the window's slot number, and KV drops the key by itself
// once the window is over, so nothing has to sweep old counters.
//
// What is counted: failed attempts only. A sign-in that works is never a strike, so a person (or a
// class behind one router) can sign in all day from the same IP without ever meeting the ceiling.
// The attempt is read before the password is checked (ratePeek) and counted only after the check
// fails (rateHit).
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
const DEFAULTS = { login_fail_per_min: 30, create_per_hour: 30, signup_per_hour: 30, signup_per_email_hour: 3 };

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
    login_fail_per_min: ok && Number(v.login_fail_per_min) > 0 ? Number(v.login_fail_per_min) : DEFAULTS.login_fail_per_min,
    create_per_hour: ok && Number(v.create_per_hour) > 0 ? Number(v.create_per_hour) : DEFAULTS.create_per_hour,
    /* the public signup form: one ceiling per address and a much tighter one per email, because a
       person signs up once and a script signs up a hundred times */
    signup_per_hour: ok && Number(v.signup_per_hour) > 0 ? Number(v.signup_per_hour) : DEFAULTS.signup_per_hour,
    signup_per_email_hour: ok && Number(v.signup_per_email_hour) > 0 ? Number(v.signup_per_email_hour) : DEFAULTS.signup_per_email_hour,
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

/* Reads the strikes already recorded for this window without adding one. Used before a sign-in is
   checked, so a working password is never counted against the ceiling. */
export async function ratePeek(env, bucket, id, limit, windowSec) {
  const kv = env.RATE;
  if (!kv || !limit) return { allowed: true, count: 0, limit, degraded: !kv };
  const now = Math.floor(Date.now() / 1000);
  const slot = Math.floor(now / windowSec);
  const key = 'rl:' + bucket + ':' + slot + ':' + id;
  let n = 0;
  try {
    n = Number(await kv.get(key)) || 0;
  } catch (e) {
    return { allowed: true, count: 0, limit, degraded: true };
  }
  return { allowed: n < limit, count: n, limit, retry: (slot + 1) * windowSec - now };
}

/* Adds one strike. Called only after the attempt has failed, so the number means "wrong passwords
   from this IP in this minute", which is what the owner asked to be limited. */
export async function rateHit(env, bucket, id, windowSec) {
  const kv = env.RATE;
  if (!kv) return { count: 0, degraded: true };
  const now = Math.floor(Date.now() / 1000);
  const slot = Math.floor(now / windowSec);
  const key = 'rl:' + bucket + ':' + slot + ':' + id;
  try {
    const n = (Number(await kv.get(key)) || 0) + 1;
    await kv.put(key, String(n), { expirationTtl: windowSec + 60 });
    return { count: n };
  } catch (e) {
    return { count: 0, degraded: true };
  }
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
