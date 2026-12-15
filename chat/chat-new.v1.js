/* "New conversation" for the chat page.
   A + button in the thread list's header opens a sheet of the people this account may start a
   thread with: a student sees their own teachers and admin, a teacher sees their students and
   admin. Students can never pick another student - the list simply has none.

   ?demo=1 (or no session) shows fixtures so the shape can be reviewed; the real path calls
   chat_start, which the server does not have yet, and says so instead of pretending. */
(function () {
  'use strict';
  var DEMO = /[?&]demo=1\b/.test(location.search);
  var REF = 'gragwxrldlovyncaawye';
  var API = 'https://' + REF + '.supabase.co';
  var KEY = window.STEPSY_CHAT_ANON_KEY || '';

  var PEOPLE = [
    { id: 't1', name: 'مدرس ١', role: 'teacher', sub: 'مدرس المستوى ٣' },
    { id: 't2', name: 'مدرس ٢', role: 'teacher', sub: 'مدرس المستوى ٤' },
    { id: 'a1', name: 'الإدارة', role: 'admin', sub: 'أسئلة الحساب والدفع' }
  ];
  var ROLE = { teacher: 'مدرس', admin: 'إدارة', student: 'طالب' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function session() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (k.indexOf('sb-') === 0 && k.indexOf('auth-token') > -1) {
          var v = JSON.parse(localStorage.getItem(k) || 'null');
          if (v && v.access_token) return v;
        }
      }
    } catch (e) {}
    return null;
  }

  /* ---------- the sheet ---------- */
  function build() {
    if (document.getElementById('cnSheet')) return;
    var wrap = document.createElement('div');
    wrap.id = 'cnSheet';
    wrap.className = 'cn-wrap';
    wrap.innerHTML =
      '<div class="cn-scrim" data-cn="close"></div>' +
      '<div class="cn-sheet" role="dialog" aria-modal="true" aria-labelledby="cnTitle">' +
        '<div class="cn-head"><b id="cnTitle">محادثة جديدة</b><button type="button" class="cn-x" data-cn="close" aria-label="إغلاق">' +
          '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</button></div>' +
        '<p class="cn-sub">اختار مين تحب تكلّمه. الطلاب بيكلّموا مدرسيهم والإدارة بس.</p>' +
        '<p class="cn-rule">مفيش رسايل بين طالب وطالب.</p>' +
        '<p class="cn-rule cn-rule-en" dir="ltr">Students cannot message each other.</p>' +
        '<ul class="cn-list">' + PEOPLE.map(function (p) {
          return '<li><button type="button" class="cn-row" data-cn="pick" data-id="' + esc(p.id) + '" data-name="' + esc(p.name) + '">' +
            '<span class="cn-av">' + esc(p.name.replace(/^(أ\.|ال)/, '').trim().charAt(0)) + '</span>' +
            '<span class="cn-nm"><b>' + esc(p.name) + '</b><small>' + esc(p.sub) + '</small></span>' +
            '<span class="cn-tag">' + esc(ROLE[p.role]) + '</span></button></li>';
        }).join('') + '</ul>' +
        '<p class="cn-err" id="cnErr" hidden></p>' +
      '</div>';
    document.body.appendChild(wrap);
  }
  function open() {
    build();
    var w = document.getElementById('cnSheet');
    w.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
  }
  function close() {
    var w = document.getElementById('cnSheet');
    if (!w) return;
    w.classList.remove('on');
    document.documentElement.style.overflow = '';
  }
  function fail(msg) {
    var e = document.getElementById('cnErr');
    if (e) { e.textContent = msg; e.hidden = false; }
  }
  function start(id, name) {
    if (DEMO) {
      close();
      var list = document.getElementById('threads');
      if (list) {
        var li = document.createElement('li');
        li.className = 'thread new';
        li.innerHTML = '<span class="avatar sm" aria-hidden="true">' + esc(name.replace(/^(أ\.|ال)/, '').trim().charAt(0)) + '</span>' +
          '<span class="row-main"><span class="row-title">' + esc(name) + '</span><span class="row-sub">محادثة جديدة — اكتب أول رسالة</span></span>';
        list.insertBefore(li, list.firstChild);
      }
      return;
    }
    var s = session();
    fetch(API + '/rest/v1/rpc/chat_start', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + ((s && s.access_token) || KEY), 'content-type': 'application/json' },
      body: JSON.stringify({ p_peer: id })
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(t); });
      return r.json();
    }).then(function () { close(); location.reload(); }, function (e) {
      fail('مش قادر أبدأ المحادثة: ' + e.message);
    });
  }

  /* ---------- the button ---------- */
  function button() {
    var bar = document.querySelector('#list-pane .bar-actions');
    if (!bar || document.getElementById('cnBtn')) return;
    var b = document.createElement('button');
    b.id = 'cnBtn';
    b.type = 'button';
    b.className = 'icon cn-btn';
    b.setAttribute('aria-label', 'محادثة جديدة');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    bar.insertBefore(b, bar.firstChild);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('#cnBtn')) { open(); return; }
    var c = e.target.closest('[data-cn]');
    if (!c) return;
    var what = c.getAttribute('data-cn');
    if (what === 'close') { close(); return; }
    if (what === 'pick') { start(c.getAttribute('data-id'), c.getAttribute('data-name')); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  function boot() { button(); }
  if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(boot, 300);
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 300); });
  setTimeout(boot, 1200);
})();
