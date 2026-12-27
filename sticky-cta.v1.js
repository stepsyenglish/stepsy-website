/* Sticky call to action, phones only.
   The landing page's one job is to get a visitor into the free level test. On a phone that button is
   several screens down, so this bar follows the thumb: it appears once the hero has scrolled past,
   carries the same words and the same destination as the page's own CTA, and can be put away for the
   rest of the visit. Nothing here runs on a desktop width, and nothing here writes to the page's
   own markup - it is one element of its own. */
(function () {
  'use strict';
  var OFF = 'stepsy-sticky-cta';
  if (window.matchMedia && !window.matchMedia('(max-width: 640px)').matches) return;
  try { if (sessionStorage.getItem(OFF) === 'off') return; } catch (e) {}

  var css = ''
    + '.sk-cta{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;align-items:center;gap:10px;'
    + 'padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));padding-left:calc(66px + env(safe-area-inset-left,0px));'
    + 'background:rgba(10,15,32,.94);backdrop-filter:blur(12px);border-top:1px solid rgba(223,231,255,.14);'
    + 'transform:translateY(120%);transition:transform .22s ease;font-family:Cairo,Tahoma,sans-serif;direction:rtl}'
    + 'html.theme-light .sk-cta{background:rgba(255,255,255,.96);border-top-color:rgba(20,27,51,.12)}'
    + '.sk-cta.on{transform:translateY(0)}'
    + '.sk-cta a{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;'
    + 'background:linear-gradient(135deg,#2F4FD8,#4A6BFF);color:#fff;font-weight:700;font-size:15px;'
    + 'padding:13px 16px;border-radius:14px}'
    + '.sk-cta button{flex:0 0 34px;height:34px;border:1px solid rgba(223,231,255,.18);background:transparent;'
    + 'color:#9AA7C7;border-radius:999px;font-size:16px;line-height:1;cursor:pointer}'
    + 'html.theme-light .sk-cta button{color:#5A6688;border-color:rgba(20,27,51,.16)}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function label() {
    var src = document.querySelector('[data-i="test_cta_btn"]');
    var t = src ? (src.textContent || '').trim() : '';
    return t || 'اختبار مستوى مجاني';
  }

  var bar = document.createElement('div');
  bar.className = 'sk-cta';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', label());
  var a = document.createElement('a');
  a.href = '/placement';
  a.textContent = label();
  var x = document.createElement('button');
  x.type = 'button';
  x.setAttribute('aria-label', 'إغلاق');
  x.textContent = '×';
  x.addEventListener('click', function () {
    bar.classList.remove('on');
    try { sessionStorage.setItem(OFF, 'off'); } catch (e) {}
  });
  bar.appendChild(a);
  bar.appendChild(x);
  document.body.appendChild(bar);

  /* the install-the-app prompt is a bar at the bottom too, and it sits at the highest z-index on the
     page. Two bars would either hide this one or bury the prompt's close button, so while the prompt
     is on screen this bar stays away and comes back when it is gone. */
  function promptUp() {
    var all = document.body.querySelectorAll('div,aside,section');
    for (var i = 0; i < all.length; i++) {
      var cs = window.getComputedStyle(all[i]);
      if (cs.position !== 'fixed') continue;
      if (parseInt(cs.zIndex, 10) < 2147483000) continue;
      var r = all[i].getBoundingClientRect();
      /* a bar, not a bubble: full width and short. The chat bubble is fixed and high too. */
      if (r.width < window.innerWidth * 0.9) continue;
      if (r.height > 0 && r.height < 220 && r.top > window.innerHeight - 260) return true;
    }
    return false;
  }

  /* This page moves in more than one way (and does not always fire a scroll event anywhere), so the
     bar asks a plain question on a timer instead of listening: is the page's own button still on
     screen? It costs one getBoundingClientRect every 800ms, and it cannot miss a movement it did
     not hear about. The first touch is a second trigger, for a page that has not moved yet. */
  var shown = false;
  function apply(want) {
    want = !!want && !promptUp();
    if (want === shown) return;
    shown = want;
    bar.classList.toggle('on', want);
  }

  var touched = false;
  document.addEventListener('touchstart', function () { touched = true; }, { passive: true, once: true });
  document.addEventListener('click', function () { touched = true; }, { passive: true, once: true });
  var since = Date.now();
  function tick() {
    var t = document.querySelector('[data-i="test_cta_btn"]');
    var r = t ? t.getBoundingClientRect() : null;
    var past = r ? r.bottom < 0 : false;
    /* a reader who has been on the page for a few seconds has seen the hero; from then on the bar is
       there to be pressed. This page does not report its movement, so elapsed time is the honest
       signal that the visitor is reading rather than that the page has moved. */
    var settled = (Date.now() - since) > 6000;
    apply(past || touched || settled);
  }
  window.setInterval(tick, 800);
  tick();
})();
