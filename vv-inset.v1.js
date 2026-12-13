/* STEPSY viewport inset (v1). On phones the browser's own bottom toolbar can sit on top of
   the page, so a bar pinned to bottom:0 ends up half hidden under it. Publish the hidden
   height as --vv-inset and the visible height as --vv-h; ui-fix.v1.css lifts the bars by it. */
(function () {
  var root = document.documentElement, last = -1;
  function set() {
    var vv = window.visualViewport;
    var ih = window.innerHeight || 0;
    var vh = vv ? vv.height : ih;
    var top = vv ? (vv.offsetTop || 0) : 0;
    var inset = Math.max(0, Math.round(ih - vh - top));
    var bar = document.querySelector('header.nav .nav-in');
    if (bar) {
      var b = Math.round(bar.getBoundingClientRect().bottom);
      if (b > 0) root.style.setProperty('--nav-bottom', b + 'px');
    }
    if (inset === last) return;
    last = inset;
    root.style.setProperty('--vv-inset', inset + 'px');
    root.style.setProperty('--vv-h', Math.round(vh) + 'px');
  }
  set();
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', set);
    window.visualViewport.addEventListener('scroll', set);
  }
  window.addEventListener('resize', set);
  window.addEventListener('orientationchange', set);
  setInterval(set, 1200);
})();
