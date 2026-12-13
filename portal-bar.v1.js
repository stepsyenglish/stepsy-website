/* v1: feeds --navlogo on the portal pages the way app.v13.js does on the public
   pages, so the wordmark in the bar fades in over the same 200-400px of scroll. */
(function () {
  if (!document.body || !document.body.classList.contains('pt')) return;
  var last = -1, tick = false;
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var nav = Math.min(1, Math.max(0, (y - 200) / 200));
    if (nav !== last) { last = nav; document.documentElement.style.setProperty('--navlogo', nav.toFixed(2)); }
    tick = false;
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
