/* STEPSY homepage header login button (v1).
   The public homepage's top-right header button is "دخول / Log in" and points at the
   login page instead of "الرئيسية / Home". If the visitor already has a session, the
   button turns into "صفحتي / My page" and points at their own portal page
   (student / teacher / admin) by asking Supabase for the profile role with the same
   publishable key the login endpoint uses. Any failure falls back to login.html, so the
   button never dead-ends. Homepage only: this file is loaded by index.html alone. */
(function () {
  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var PAGE = { student: 'student.html', teacher: 'teacher.html', admin: 'admin.html' };
  var btn = null;
  var state = { authed: false, href: 'login.html', checked: false };

  function isEn() { return document.documentElement.lang === 'en'; }
  function label() {
    if (state.authed) return isEn() ? 'My page' : 'صفحتي';
    return isEn() ? 'Log in' : 'دخول';
  }
  function paint() {
    if (!btn) return;
    btn.textContent = label();
    btn.setAttribute('href', state.href);
    btn.setAttribute('aria-label', label());
  }
  function readToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (!/-auth-token$/.test(k)) continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw === 'null' || raw.length < 10) continue;
        var v = JSON.parse(raw);
        if (Array.isArray(v)) v = JSON.parse(v.join(''));
        if (v && v.access_token) return v;
      }
    } catch (e) {}
    return null;
  }
  function resolve() {
    var tok = readToken();
    if (!tok) return;
    var uid = (tok.user && tok.user.id) || '';
    if (!uid) return;
    fetch(SB_URL + '/rest/v1/profiles?select=role&id=eq.' + encodeURIComponent(uid), {
      headers: { apikey: SB_KEY, authorization: 'Bearer ' + tok.access_token },
      cache: 'no-store'
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
      var role = rows && rows[0] && rows[0].role;
      if (role && PAGE[role]) {
        state.authed = true;
        state.href = PAGE[role];
        paint();
      }
    }).catch(function () {});
  }
  function start() {
    btn = document.getElementById('navLogin') || document.querySelector('header.nav .nav-in a.nav-home');
    if (!btn) return;
    btn.classList.add('nav-login');
    state.href = btn.getAttribute('href') || 'login.html';
    paint();
    resolve();
    try {
      new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    } catch (e) {}
    /* the page script repaints translated labels; keep ours last for a few seconds */
    var n = 0, t = setInterval(function () { paint(); if (++n > 12) clearInterval(t); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
