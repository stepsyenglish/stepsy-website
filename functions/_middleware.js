export async function onRequest(context) {
  const url = new URL(context.request.url);
  const h = url.hostname;
  const onPages = h === 'stepsy.pages.dev' || h.endsWith('.stepsy.pages.dev');
  const isPreview = h.indexOf('preview-') === 0;
  if ((onPages && !isPreview) || h === 'www.stepsyenglish.com') {
    return Response.redirect('https://stepsyenglish.com' + url.pathname + url.search, 301);
  }
  return context.next();
}
