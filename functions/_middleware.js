export async function onRequest(context) {
  const url = new URL(context.request.url);
  const h = url.hostname;
  const onPages = h === 'stepsy.pages.dev' || h.endsWith('.stepsy.pages.dev');
  const isPreview = h.indexOf('preview-') === 0;
  if ((onPages && !isPreview) || h === 'www.stepsyenglish.com') {
    return Response.redirect('https://stepsyenglish.com' + url.pathname + url.search, 301);
  }
  const res = await context.next();
  /* A versioned asset URL (?v=<hash>) cannot change under the same URL: every deploy rewrites the
     HTML that points at it with a new hash. Those get a year of cache and are never asked for
     again. Anything without a version - the HTML, sw.js, or a file someone opens directly - keeps
     the must-revalidate the _headers file gives it, so a deploy always lands. */
  const p = url.pathname.toLowerCase();
  if ((p.endsWith('.js') || p.endsWith('.css')) && url.searchParams.has('v') && (res.status === 200 || res.status === 304)) {
    const headers = new Headers(res.headers);
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: headers });
  }
  return res;
}
