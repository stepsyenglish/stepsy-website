/* no-blank.v1.js — the portal pages must never sit on a header-only blank screen.
   Two real states produce one:
     1) html.lf-login + body.ad-ready  -> admin-app.v1.css hides .pt-main outright
     2) the app claims ready but its shell never made it onto the page
   Both end here: if the page is blank for longer than a moment, put the legacy shell back,
   and if that is still not enough, show a card with reload + /login instead of nothing. */
(function () {
  var D = document, started = Date.now(), cardShown = false;

  function cs(el) { try { return getComputedStyle(el); } catch (e) { return null; } }
  function shown(el) {
    if (!el) return false;
    var s = cs(el); if (!s) return false;
    if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) === 0) return false;
    var r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 8;
  }
  function hasText(el) {
    if (!shown(el)) return false;
    return ((el.innerText || el.textContent || '').replace(/\s+/g, '')).length > 0;
  }
  function appUp() {
    return hasText(D.getElementById('adHost')) || hasText(D.getElementById('live')) ||
           hasText(D.querySelector('.sx')) || shown(D.querySelector('#live .pt-hello')) ||
           hasText(D.querySelector('.pt-main .wrap'));
  }
  function mainBox() { return D.querySelector('.pt-main'); }

  function card(msg) {
    if (cardShown || D.getElementById('noBlankCard')) return;
    var light = D.documentElement.classList.contains('theme-light');
    cardShown = true;
    var w = D.createElement('div');
    w.id = 'noBlankCard';
    w.setAttribute('role', 'alert');
    w.setAttribute('style', 'position:fixed;inset-inline:0;top:96px;z-index:2147483000;display:flex;justify-content:center;padding:0 16px;font-family:inherit');
    w.innerHTML =
      '<div style="max-width:440px;width:100%;border-radius:18px;padding:22px 20px;text-align:center;' +
      'background:' + (light ? '#ffffff' : '#141a33') + ';color:' + (light ? '#101828' : '#eef1ff') + ';' +
      'border:1px solid rgba(143,162,255,.4);box-shadow:0 18px 50px rgba(0,0,0,.35)">' +
      '<p style="margin:0 0 8px;font-weight:700;font-size:15px">الصفحة مش بتحمّل</p>' +
      '<p style="margin:0 0 16px;font-size:13px;line-height:1.7;opacity:.8">' + msg + '</p>' +
      '<p style="margin:0;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
      '<button type="button" id="nbReload" style="cursor:pointer;border:0;border-radius:999px;padding:11px 22px;font:inherit;font-weight:700;' +
      'background:#6f7dff;color:#fff">حدّث الصفحة</button>' +
      '<a href="/login" style="text-decoration:none;border-radius:999px;padding:11px 22px;font:inherit;font-weight:700;' +
      'border:1px solid rgba(143,162,255,.55);color:' + (light ? '#1f2a5a' : '#dfe6ff') + '">صفحة الدخول</a></p>' +
      '</div>';
    (D.body || D.documentElement).appendChild(w);
    var b = D.getElementById('nbReload');
    if (b) b.addEventListener('click', function () { location.reload(); });
  }

  function check() {
    var h = D.documentElement, b = D.body;
    if (!b) return;
    if (appUp()) { return; }
    if (Date.now() - started < 6000) return;   /* give the real boot time before touching anything */
    var m = mainBox();
    var hidden = m ? (cs(m) || {}).display === 'none' : false;
    var blank = !appUp();
    if (!blank) return;
    var repaired = false;
    if (h.classList.contains('lf-login') && b.classList.contains('ad-ready')) {
      /* the app said it is ready but the login layout is still on <html>, so the whole page is
         display:none. Take it off; if that alone fixes it the shell is back. */
      h.classList.remove('lf-login');
      repaired = true;
    }
    if (hidden && m && m.style.display === 'none' && !appUp()) {
      /* something hid the shell in-line and never put anything in its place: show it again */
      m.style.display = '';
      repaired = true;
    }
    if (repaired) {
      setTimeout(function () { if (!appUp()) card('جرّب تحديث الصفحة. لو المشكلة فضلت، ادخل من صفحة الدخول.'); }, 1200);
      return;
    }
    if (hidden) { card('جرّب تحديث الصفحة. لو المشكلة فضلت، ادخل من صفحة الدخول.'); return; }
    /* not hidden, just empty: give the real boot a few seconds before saying anything */
    if (Date.now() - started > 12000) card('التحميل واقف. جرّب تحديث الصفحة أو ادخل من صفحة الدخول.');
  }

  function tick() { try { check(); } catch (e) {} }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick();
  addEventListener('load', tick);
  var iv = setInterval(tick, 1200);
  setTimeout(function () { clearInterval(iv); }, 60000);
  try {
    new MutationObserver(tick).observe(D.documentElement, { attributes: true, attributeFilter: ['class'] });
    if (D.body) new MutationObserver(tick).observe(D.body, { attributes: true, attributeFilter: ['class'] });
  } catch (e) {}
})();
