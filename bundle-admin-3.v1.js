/* ==== loginsave.v1.js ==== */
/* loginsave v1 - let Chrome actually keep the password it offers to save.
   The login pages cancel the native submit and sign in with fetch, so Chrome shows the save
   offer and then has nothing to tie it to: the page navigates on its own and the credential is
   never stored. Two things here: the submitted pair is recorded on a real submit event, and once
   the page has a session the pair is stored through the Credential Management API, which is the
   supported way for a fetch-based sign-in. Everything is optional and guarded: if the browser
   lacks the API, or anything throws, the login behaves exactly as before. */
(function () {
  var form = document.querySelector('.pt-login form') || document.querySelector('.pt-form') || document.querySelector('form');
  if (!form) return;
  var idIn = form.querySelector('input[name=email]') || form.querySelector('input[autocomplete=username]');
  var pwIn = form.querySelector('input[type=password]');
  if (!idIn || !pwIn) return;

  var pending = null;
  function grab() {
    var id = (idIn.value || '').trim(), pw = pwIn.value || '';
    if (id && pw) pending = { id: id, password: pw };
  }
  form.addEventListener('submit', grab, true);
  /* the /login page used to cancel the submit from a click handler, so the submit event never
     fired; record the pair from the button click as well in case that path comes back */
  form.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button[type=submit],input[type=submit]') : null;
    if (b) grab();
  }, true);

  function hasSession() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf('sb-') !== 0 || k.indexOf('-auth-token') < 0) continue;
        var v = localStorage.getItem(k);
        if (v && v.indexOf('access_token') >= 0) return true;
      }
    } catch (e) {}
    return false;
  }

  function store(c) {
    try {
      if (!window.PasswordCredential || !navigator.credentials || !navigator.credentials.store) return;
      var p = navigator.credentials.store(new window.PasswordCredential({ id: c.id, name: c.id, password: c.password }));
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  /* the sign-in writes the supabase session straight into localStorage and then navigates away,
     so catch that write: it is the one moment we know the password was accepted, and it happens
     before the page leaves. The poll below is only a fallback for a flow that navigates later. */
  try {
    var realSet = localStorage.setItem;
    localStorage.setItem = function (k, v) {
      try {
        if (pending && k && k.indexOf('sb-') === 0 && k.indexOf('-auth-token') > 0 && typeof v === 'string' && v.indexOf('access_token') >= 0) {
          var c = pending; pending = null; store(c);
        }
      } catch (e) {}
      return realSet.apply(this, arguments);
    };
  } catch (e) {}

  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if (tries > 75) { clearInterval(iv); return; }
    if (!pending || !hasSession()) return;
    clearInterval(iv);
    var c = pending; pending = null;
    store(c);
  }, 400);
})();
;
/* ==== pwbadge.v1.js ==== */
/* pwbadge v1 - say out loud that Chrome has the password for this device.
   The login posts with fetch, so Chrome's own save bubble does not always appear; the
   credential is stored through the Credential Management API instead, which is silent.
   This puts a visible line where the person can see it: under the form right after a
   sign-in, and next to the exit button while they are signed in. */
(function () {
  var EN = function () { return document.documentElement.lang === 'en'; };
  function hasApi() {
    try { return !!(window.PasswordCredential && navigator.credentials && navigator.credentials.get); } catch (e) { return false; }
  }
  function stored() {
    if (!hasApi()) return Promise.resolve(null);
    try { return navigator.credentials.get({ password: true, mediation: 'silent' }); } catch (e) { return Promise.resolve(null); }
  }
  function badge(text) {
    var d = document.createElement('div');
    d.id = 'pwSavedBadge';
    d.setAttribute('role', 'status');
    d.textContent = text;
    d.style.cssText = 'display:inline-flex;align-items:center;gap:6px;margin:8px 0 0;padding:6px 12px;border-radius:999px;' +
      'border:1px solid rgba(122,199,146,.5);background:rgba(122,199,146,.12);color:inherit;font-size:12.5px;font-weight:600;opacity:.95';
    return d;
  }
  function placeUnderForm() {
    var card = document.querySelector('.pt-login');
    var form = card && card.querySelector('.pt-form');
    if (!form || document.getElementById('pwSavedBadge')) return false;
    var host = form.parentNode;
    host.insertBefore(badge(EN() ? '\u2713 Password saved on this device' : '\u2713 الباسورد اتحفظ على الجهاز ده'), form.nextSibling);
    return true;
  }
  function placeNearExit() {
    if (document.getElementById('pwSavedBadge')) return true;
    /* the visible exit control differs per portal: the hello block on student/teacher,
       the sidebar on the admin shell. Put the line next to whichever one is on screen. */
    var targets = [document.getElementById('liveOut')];
    var btns = document.querySelectorAll('.ad-bot button, .ad-side button, aside button, .pt-hello-btns button');
    for (var i = 0; i < btns.length; i++) {
      var tx = btns[i].textContent || '';
      if (tx.indexOf('\u062e\u0631\u0648\u062c') > -1 || /log\s?out/i.test(tx)) targets.push(btns[i]);
    }
    for (var j = 0; j < targets.length; j++) {
      var t = targets[j];
      if (!t) continue;
      var r = t.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0)) continue;
      var b = badge(EN() ? '\u2713 password saved here' : '\u2713 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062f \u0645\u062d\u0641\u0648\u0638 \u0647\u0646\u0627');
      b.style.margin = '6px 0 0';
      b.style.fontSize = '11.5px';
      if (t.parentNode) { t.parentNode.insertBefore(b, t); return true; }
    }
    return false;
  }
  function signedIn() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (/-auth-token$/.test(k)) { var v = localStorage.getItem(k); if (v && v !== 'null' && v.length > 10) return true; }
      }
    } catch (e) {}
    return false;
  }
  function tick() {
    /* never claim a password is saved before the sign-in actually happened */
    if (!signedIn()) return;
    stored().then(function (c) { if (c) { placeNearExit(); placeUnderForm(); } }, function () {});
  }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    /* signed in: the exit button is the place the person looks before leaving */
    var tries = 0;
    var iv = setInterval(function () { if (placeNearExit() || ++tries > 40) clearInterval(iv); }, 500);
    /* just signed in: the credential lands a moment after the session is written */
    document.addEventListener('submit', function () {
      var n = 0;
      var t = setInterval(function () { if ((signedIn() && placeUnderForm()) || ++n > 24) clearInterval(t); }, 400);
    }, true);
    tick();
  });
})();
;
/* ==== no-blank.v1.js ==== */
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
;
/* ==== nav-logout.v1.js ==== */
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
    b.textContent = en() ? 'Log out' : 'تسجيل خروج';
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
;
