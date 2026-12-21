/* nav-logout.v1.js — portal pages (student / teacher / admin).
   1) The top bar's «الرئيسية / Home» button becomes «تسجيل خروج / Log out», as asked:
      the way out is always one click from any page.
   2) Publishes --sxnb (the tab row's bottom edge + a small gap) so the app content starts
      under the pinned tab row instead of sliding beneath it. */
(function () {
  var D = document;
  function en() { return D.documentElement.lang === 'en'; }

  function hasToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (!/-auth-token$/.test(k)) continue;
        var raw = localStorage.getItem(k);
        if (raw && raw !== 'null' && raw.length > 10) return true;
      }
    } catch (e) {}
    return false;
  }
  function clearToken() {
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i) || '';
        if (/-auth-token$/.test(k)) localStorage.removeItem(k);
      }
    } catch (e) {}
  }
  function out() {
    /* the server-side session cookie is cleared too, so a page the server gates cannot be reopened
       after signing out in this browser. */
    try { fetch('/api/session', { method: 'DELETE', keepalive: true }); } catch (e) {}
    var done = function () { location.href = '/login'; };
    var c = window.__sxClient || window.sb;
    try {
      if (c && c.auth && c.auth.signOut) { c.auth.signOut().then(done, function () { clearToken(); done(); }); return; }
    } catch (e) {}
    clearToken();
    done();
  }

  function button() {
    if (!hasToken()) return;
    var a = D.querySelector('header.nav a.nav-home');
    if (!a || a.getAttribute('data-nav-logout')) return;
    var b = D.createElement('button');
    b.type = 'button';
    b.className = a.className;
    b.id = 'navLogout';
    b.setAttribute('data-nav-logout', '1');
    b.setAttribute('style', 'cursor:pointer');
    b.textContent = en() ? 'Log out' : 'خروج';
    b.addEventListener('click', out);
    a.parentNode.replaceChild(b, a);
  }

  function measure() {
    var n = D.querySelector('.sx-nav');
    if (!n) return;
    var r = n.getBoundingClientRect();
    if (r.height > 0) D.documentElement.style.setProperty('--sxnb', Math.round(r.bottom + 14) + 'px');
  }

  function tick() { try { button(); measure(); } catch (e) {} }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick();
  addEventListener('load', tick);
  addEventListener('resize', tick);
  [600, 1500, 3000, 6000].forEach(function (ms) { setTimeout(tick, ms); });
  try { new MutationObserver(tick).observe(D.documentElement, { attributes: true, attributeFilter: ['lang', 'class'] }); } catch (e) {}
})();
