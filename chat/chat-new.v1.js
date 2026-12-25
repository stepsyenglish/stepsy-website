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

  /* the page language: the sheet shows one language at a time (2026-12-25) */
  var AR = String(document.documentElement.lang || 'ar').toLowerCase().indexOf('ar') === 0;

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
        (AR ? '' : '<p class="cn-rule cn-rule-en" dir="ltr">Students cannot message each other.</p>') +
        '<ul class="cn-list" id="cnList"></ul>' +
        '<p class="cn-err" id="cnErr" hidden></p>' +
      '</div>';
    document.body.appendChild(wrap);
  }
  function open() {
    build();
    fillList();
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
  /* who this account may talk to, straight from the server's directory: a student gets their
     teachers, a teacher gets their students. The fixtures above are only for ?demo=1. */
  var MY_ROLE = '';
  function api(path, body) {
    var s = session();
    var tok = (s && s.access_token) || KEY;
    return fetch(API + path, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + tok, 'content-type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.text().then(function (t) { return { ok: r.ok, text: t }; }); });
  }
  function myId() {
    var s = session();
    return (s && s.user && s.user.id) || (s && s.user_id) || '';
  }
  function rowHtml(p) {
    /* a person with no name on file still reads as their role, never as a blank row (2026-12-25) */
    var nm = p.full_name || p.name_en || ROLE[p.role] || p.person_code || '';
    var sub = p.group_name ? ('جروب ' + p.group_name) : (ROLE[p.role] || '');
    return '<li><button type="button" class="cn-row" data-cn="pick" data-id="' + esc(p.id) + '" data-name="' + esc(nm) + '" data-role="' + esc(p.role) + '">' +
      '<span class="cn-av">' + esc(nm.replace(/^(أ\.|ال)/, '').trim().charAt(0)) + '</span>' +
      '<span class="cn-nm"><b>' + esc(nm) + '</b><small>' + esc(sub) + '</small></span>' +
      '<span class="cn-tag">' + esc(ROLE[p.role] || '') + '</span></button></li>';
  }
  function fillList() {
    var ul = document.getElementById('cnList');
    if (!ul) return;
    if (DEMO) {
      ul.innerHTML = PEOPLE.map(function (p) { return rowHtml({ id: p.id, full_name: p.name, role: p.role, group_name: p.sub }); }).join('');
      return;
    }
    api('/rest/v1/rpc/people_directory', {}).then(function (res) {
      if (!res.ok) throw new Error(res.text);
      var rows = JSON.parse(res.text || '[]') || [];
      var mine = myId(), me = null;
      rows.forEach(function (p) { if (p.id === mine) me = p; });
      MY_ROLE = me ? String(me.role || '') : '';
      var want = MY_ROLE === 'teacher' ? 'student' : (MY_ROLE === 'student' ? 'teacher' : '');
      /* the designated office contact is a separate row the server returns; keep it alongside */
      var list = rows.filter(function (p) { return p.id !== mine && (!want || p.role === want || p.role === 'admin'); });
      /* the default person first: a student's own teacher, a teacher's office contact */
      var rank = MY_ROLE === 'student' ? { teacher: 0, admin: 1, student: 2 } : { admin: 0, teacher: 1, student: 2 };
      list.sort(function (a, b) {
        var ra = rank[a.role], rb = rank[b.role];
        ra = ra == null ? 9 : ra; rb = rb == null ? 9 : rb;
        if (ra !== rb) return ra - rb;
        return String(a.full_name || a.name_en || '').localeCompare(String(b.full_name || b.name_en || ''), 'ar');
      });
      ul.innerHTML = list.length ? list.map(rowHtml).join('') : '<li class="cn-empty">مفيش حد متاح تبدأ معاه محادثة دلوقتي.</li>';
    }).catch(function (e) {
      console.error('chat: people_directory failed', e);
      ul.innerHTML = '<li class="cn-empty">مش قادر أجيب قائمة الأشخاص دلوقتي. جرّب تحديث الصفحة.</li>';
    });
  }
  /* the pair the server accepts for this pair of roles; the server validates the relationship */
  function kindFor(peerRole) {
    var iAmOffice = MY_ROLE && MY_ROLE !== 'student' && MY_ROLE !== 'teacher';
    if (iAmOffice) return peerRole === 'teacher' ? 'teacher_admin' : 'student_admin';
    /* a student or a teacher messaging the designated office contact */
    if (peerRole === 'admin') return MY_ROLE === 'teacher' ? 'teacher_admin' : 'student_admin';
    return 'student_teacher';
  }
  /* a raw PostgREST body is never shown to the student: the detail goes to the console, the
     screen gets one plain sentence they can act on */
  function say(res) {
    var raw = (res && res.text) || '';
    console.error('chat: chat_open_thread failed', raw);
    var msg = /already exists/i.test(raw) ? 'فيه محادثة مفتوحة بينكم بالفعل — هتلاقيها في القائمة.'
      : /not signed in/i.test(raw) ? 'لازم تسجّل دخول الأول.'
      : /turned off|disabled|require_enabled/i.test(raw) ? 'الشات مقفول دلوقتي.'
      : /no assignment|not an administrator|not a student|not a teacher|only a student|only a teacher|unknown thread kind|permission|42501/i.test(raw) ? 'مش مسموح تبدأ محادثة مع الشخص ده.'
      : 'مش قادر أبدأ المحادثة دلوقتي. جرّب تاني.';
    fail(msg);
    if (/already exists/i.test(raw)) setTimeout(function () { close(); location.reload(); }, 1600);
  }
  function start(id, name, peerRole) {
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
    api('/rest/v1/rpc/chat_open_thread', { p_kind: kindFor(peerRole), p_counterparty: id, p_group: null }).then(function (res) {
      if (res.ok) { close(); location.reload(); return; }
      say(res);
    }).catch(function (e) {
      console.error('chat: chat_open_thread request failed', e);
      fail('مش قادر أبدأ المحادثة دلوقتي. اتأكد من النت وجرّب تاني.');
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
    /* the row reads, left to right: back, new, refresh - so the + sits between them */
    var backEl = document.getElementById('chatBack');
    if (backEl && backEl.parentNode === bar) bar.insertBefore(b, backEl);
    else bar.insertBefore(b, bar.firstChild);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('#cnBtn')) { open(); return; }
    var c = e.target.closest('[data-cn]');
    if (!c) return;
    var what = c.getAttribute('data-cn');
    if (what === 'close') { close(); return; }
    if (what === 'pick') { start(c.getAttribute('data-id'), c.getAttribute('data-name'), c.getAttribute('data-role')); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  function boot() { button(); }
  if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(boot, 300);
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 300); });
  setTimeout(boot, 1200);
})();
