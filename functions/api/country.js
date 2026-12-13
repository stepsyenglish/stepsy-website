/* STEPSY /api/country: the approximate place the visitor is connecting from, read from
   Cloudflare's own request.cf (no external service, no extra request, nothing stored here).
   The join form uses it to preselect the country and to save country/region/city on the
   signup request, which its privacy line already promises.

   GET /api/country -> { country: "Egypt (EG)", code: "EG", region: "...", city: "...", timezone: "..." }

   Shape matters: the site reads the two-letter code out of `country` with /\(([A-Z]{2})\)$/
   and shows `country` as text, so it stays "Name (CC)". Outside Cloudflare's edge (local dev)
   request.cf is missing; the answer is then an empty country with 200, never a 404. */

function j(body) {
  return new Response(JSON.stringify(body), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*'
    }
  });
}

function regionName(code) {
  if (!code) return '';
  try {
    var dn = new Intl.DisplayNames(['en'], { type: 'region' });
    return dn.of(code) || code;
  } catch (e) {
    return code;
  }
}

export async function onRequestGet(context) {
  var cf = (context && context.request && context.request.cf) || {};
  var cc = String(cf.country || '').toUpperCase().slice(0, 2);
  if (!/^[A-Z]{2}$/.test(cc)) {
    return j({ country: '', code: '', region: '', city: '', timezone: '' });
  }
  var name = regionName(cc);
  return j({
    country: name && name !== cc ? name + ' (' + cc + ')' : cc,
    code: cc,
    region: String(cf.region || cf.regionCode || '').slice(0, 60),
    city: String(cf.city || '').slice(0, 60),
    timezone: String(cf.timezone || '').slice(0, 60)
  });
}

export async function onRequest(context) {
  if (context.request.method === 'GET') return onRequestGet(context);
  return new Response('Method Not Allowed', { status: 405, headers: { allow: 'GET' } });
}
