/* POST /api/google-token — where Google sends the credential back.

   The Google button runs in redirect mode (no popup: popups are blocked on many phones). Google
   POSTs the credential here, this function hands it to the page it came from, and the page keeps
   it in sessionStorage for /join-google. Nothing is stored or trusted here: the credential is
   verified on the server by /api/signup-google before any row is written.

   The reply is a tiny HTML page rather than a redirect so the credential never rides in a URL. */

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };

function hostOf(v) { try { return new URL(v).hostname.toLowerCase(); } catch (e) { return ''; } }
function cookieOf(header, name) {
  const m = new RegExp('(?:^|;\\s*)' + name + '=([^;]+)').exec(header || '');
  return m ? decodeURIComponent(m[1]) : '';
}
/* a Google credential is three base64url segments and nothing else: refuse anything that is not,
   so the string handed to the page below can never carry markup into the script that holds it */
const JWT = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

export async function onRequestPost({ request }) {
  let credential = '';
  let csrfField = '';
  try {
    const form = await request.formData();
    credential = String(form.get('credential') || '');
    csrfField = String(form.get('g_csrf_token') || '');
  } catch (e) {
    return new Response('bad request', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  if (!credential || !JWT.test(credential)) {
    return new Response('no credential', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  /* only this site may receive the hand-off. The referer is the first check, but a redirect-mode POST
     can arrive with the referer stripped, so Google's own double-submit token is the second: the value
     in the form must equal the cookie this browser received when it started the flow. A page on
     another site cannot set that cookie, so the fallback does not open the door the referer closed. */
  const ref = hostOf(request.headers.get('referer') || '');
  const okHost = ref === hostOf(request.url) || ref === 'stepsyenglish.com' || ref === 'www.stepsyenglish.com' || /^[a-z0-9-]+\.stepsy\.pages\.dev$/.test(ref);
  let okCsrf = false;
  if (csrfField) {
    const cookie = cookieOf(request.headers.get('cookie') || '', 'g_csrf_token');
    okCsrf = !!cookie && cookie === csrfField;
  }
  if (!okHost && !okCsrf) return new Response('forbidden', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8' } });

  const lang = /(^|;)\s*stepsy-lang=en/.test(request.headers.get('cookie') || '') ? 'en' : '';
  const body = `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>STEPSY</title></head><body>
<script>
(function(){
  var tok=${JSON.stringify(credential)};
  var p=null;
  try{
    var b=tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    while(b.length%4)b+='=';
    var j=JSON.parse(decodeURIComponent(escape(atob(b))));
    if(j&&j.email)p={email:j.email,name:j.name||((j.given_name||'')+' '+(j.family_name||'')).trim(),sub:j.sub||'',token:tok};
  }catch(e){}
  if(p){try{sessionStorage.setItem('stepsy-g',JSON.stringify(p))}catch(e){}}
  location.replace('/join-google${lang ? "?lang=en" : ""}');
})();
</script>
<p>Redirecting…</p>
</body></html>`;
  return new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

/* GET /api/google-token — where the id_token flow lands. Google returns the token in the URL
   fragment, which never reaches the server, so this page reads it in the browser, keeps it for
   /join-google and moves on. Nothing is stored server-side. */
export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : '';
  const body = `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>STEPSY</title></head><body>
<script>
(function(){
  var h=location.hash||'';
  var q=new URLSearchParams(h.charAt(0)==='#'?h.slice(1):h);
  var tok=q.get('id_token')||'';
  var err=q.get('error')||'';
  var p=null;
  try{
    if(tok){
      var b=tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
      while(b.length%4)b+='=';
      var j=JSON.parse(decodeURIComponent(escape(atob(b))));
      var n=(function(){try{return sessionStorage.getItem('stepsy-gnonce')||''}catch(e){return ''}})();
      if(j&&j.email&&(!n||!j.nonce||j.nonce===n))p={email:j.email,name:j.name||((j.given_name||'')+' '+(j.family_name||'')).trim(),sub:j.sub||'',token:tok};
    }
  }catch(e){}
  if(p){try{sessionStorage.setItem('stepsy-g',JSON.stringify(p))}catch(e){}}
  location.replace('/join-google${lang ? "?lang=en" : ""}'+(p?'':'?google_error=1'));
})();
</script>
<p>Redirecting…</p>
</body></html>`;
  return new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}
