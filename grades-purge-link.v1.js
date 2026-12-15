/* STEPSY grades purge entry point.
   Puts a «مسح الدرجات» tab next to the admin panel's «الحسابات / الصلاحيات» tabs, for the accounts
   that hold grades.purge (owner, manager, supervisor). It asks the server with grades_purge_can,
   which only reads the permission: no audit row, no write. Anyone else never sees the tab, and the
   purge page itself refuses them anyway. */
(function () {
  'use strict';
  var REF = 'gragwxrldlovyncaawye';
  var API = 'https://' + REF + '.supabase.co';
  var KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var HREF = '/grades-purge';
  var LABEL_AR = 'مسح الدرجات', LABEL_EN = 'Purge grades';
  function label() { return document.documentElement.lang === 'en' ? LABEL_EN : LABEL_AR; }
  var state = 'idle';   /* idle | asking | yes | no */

  function session() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (k.indexOf('sb-') === 0 && k.indexOf('auth-token') > -1) {
          var v = JSON.parse(localStorage.getItem(k) || 'null');
          if (v && v.access_token) return v;
          if (v && v.currentSession && v.currentSession.access_token) return v.currentSession;
        }
      }
    } catch (e) {}
    return null;
  }

  function ask() {
    if (state !== 'idle') return;
    state = 'asking';
    var s = session();
    if (!s) { state = 'no'; return; }
    fetch(API + '/rest/v1/rpc/grades_purge_can', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token, 'content-type': 'application/json' },
      body: '{}'
    }).then(function (r) { return r.ok ? r.text() : 'false'; })
      .then(function (t) { state = String(t).indexOf('true') === 0 ? 'yes' : 'no'; paint(); })
      .catch(function () { state = 'no'; });
  }

  /* the sub-tab row is the element that holds both «الحسابات» and «الصلاحيات» */
  function row() {
    var nodes = document.querySelectorAll('button, [role="tab"], a');
    for (var i = 0; i < nodes.length; i++) {
      var t = (nodes[i].textContent || '').trim();
      if (t !== 'الحسابات' && t !== 'الصلاحيات' && t !== 'Accounts' && t !== 'Permissions') continue;
      var p = nodes[i].parentElement;
      if (p && p.querySelector('button, [role="tab"], a')) return { row: p, model: nodes[i] };
    }
    return null;
  }

  function paint() {
    if (state !== 'yes') return;
    var found = row();
    if (!found) return;
    var have = found.row.querySelector('[data-gp-link]');
    /* the label follows the interface language, including after a switch */
    if (have) { if (have.textContent !== label()) have.textContent = label(); return; }
    /* a real button, not a bare anchor: the row styles its own buttons, so the tab gets the
       same font, weight and padding as «الحسابات» and «الصلاحيات» next to it */
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label();
    b.setAttribute('data-gp-link', '1');
    b.className = '';
    b.addEventListener('click', function (e) { e.preventDefault(); location.href = HREF; });
    found.row.appendChild(b);
  }

  function tick() {
    if (state === 'idle') ask();
    paint();
  }

  var t = null;
  function schedule() { clearTimeout(t); t = setTimeout(tick, 120); }

  function boot() {
    if (!/^\/admin(\.html)?\/?$/.test(location.pathname)) return;
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    tick();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
