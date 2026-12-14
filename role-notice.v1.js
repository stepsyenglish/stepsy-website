/* role-notice v4 — signing in from the wrong tab is fine: the account's real role decides the
   portal. When the two differ, /api/login lands here with ?r=<role>&from=<tab> and this shows
   one line saying which account it is, then takes the parameters out of the address bar. */
(function () {
  var q;
  try { q = new URLSearchParams(location.search); } catch (e) { return; }
  var r = q.get('r');
  var from = q.get('from');
  if (!r || ['student', 'teacher', 'admin'].indexOf(r) < 0) return;
  function en() { return document.documentElement.lang === 'en'; }
  var N = { ar: { admin: 'إدارة', teacher: 'مدرس', student: 'طالب' }, en: { admin: 'admin', teacher: 'teacher', student: 'student' } };

  function dismissAfterSettle(el) {
    var started = false;
    function start() {
      if (started) return;
      started = true;
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4500);
    }
    function settle() {
      var last = Date.now(), mo = null;
      try {
        mo = new MutationObserver(function () { last = Date.now(); });
        mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true });
      } catch (e) {}
      function stop() { try { if (mo) mo.disconnect(); } catch (e) {} }
      var iv = setInterval(function () {
        if (Date.now() - last > 800) { clearInterval(iv); stop(); start(); }
      }, 200);
      setTimeout(function () { clearInterval(iv); stop(); start(); }, 10000);
    }
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle);
  }
  function show() {
    if (document.getElementById('roleNotice')) return;
    var isEn = en();
    var narrow = false;
    try { narrow = window.matchMedia('(max-width:520px)').matches; } catch (e) {}
    var msg = narrow
      ? (isEn ? 'This is an ' + N.en[r] + ' account - we opened the right portal.' : 'ده حساب ' + N.ar[r] + ' - فتحنالك البوابة الصح.')
      : (isEn
        ? 'You signed in from the ' + (N.en[from] || 'sign-in') + ' tab, but this is an ' + N.en[r] + ' account. We opened the right portal for you.'
        : 'انت دخلت من تاب «' + (N.ar[from] || 'الدخول') + '»، لكن ده حساب ' + N.ar[r] + '. فتحنالك البوابة الصح.');
    var d = document.createElement('div');
    d.id = 'roleNotice';
    d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483001;pointer-events:none;max-width:calc(100vw - 20px);width:max-content;display:flex;gap:8px;align-items:center;padding:7px 11px;border-radius:10px;border:1px solid rgba(143,162,255,.45);background:#141B30;color:#EAF0FF;font:12.5px/1.55 system-ui;white-space:nowrap;box-shadow:0 10px 28px rgba(0,0,0,.38);direction:' + (isEn ? 'ltr' : 'rtl') + ';text-align:start';
    var s = document.createElement('span');
    s.textContent = msg;
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = '×';
    b.setAttribute('aria-label', isEn ? 'Close' : 'إغلاق');
    b.style.cssText = 'background:none;border:0;color:inherit;font-size:15px;line-height:1;cursor:pointer;opacity:.7;padding:0 1px;pointer-events:auto';
    b.onclick = function () { if (d.parentNode) d.parentNode.removeChild(d); };
    d.appendChild(s);
    d.appendChild(b);
    (document.body || document.documentElement).appendChild(d);
    /* the 4.5s only starts once the page has actually settled: wait for load, then for 800ms of
       no DOM changes (the portal's own splash keeps mutating until its data lands), capped at 10s
       so a busy page cannot keep the notice up forever. */
    dismissAfterSettle(d);
  }
  function clean() {
    try {
      q.delete('r');
      q.delete('from');
      var s = q.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + (location.hash || ''));
    } catch (e) {}
  }
  function boot() { clean(); show(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
