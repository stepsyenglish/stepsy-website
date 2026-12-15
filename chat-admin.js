/* STEPSY chat admin v1.
   Three things: the switch that opens or closes the whole chat, the rule in both languages,
   and every message with one delete per message. No account actions in v1.

   ?demo=1 renders the screen on fixtures with no network at all, so the flow can be reviewed
   before the server side exists. Without it the page talks to the chat's own RPCs with the
   signed-in admin's token; if the server refuses, the page says so and shows nothing else. */
(function () {
  'use strict';
  var REF = 'gragwxrldlovyncaawye';
  var API = 'https://' + REF + '.supabase.co';
  var KEY = window.STEPSY_CHAT_ANON_KEY || '';
  /* the demo screen is for preview hosts only: on the live domain the page always reads real data */
  var DEMO = /[?&]demo=1\b/.test(location.search) && /(^|\.)pages\.dev$/.test(location.hostname);
  var el = function (id) { return document.getElementById(id); };
  function lang() { try { return document.documentElement.lang === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } }
  var S = { rows: [], threads: [], enabled: true, manager: false, q: '', t: null };

  /* ---------- session ---------- */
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
  function rpc(fn, args) {
    var s = session();
    return fetch(API + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + ((s && s.access_token) || KEY), 'content-type': 'application/json' },
      body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        if (!r.ok) throw new Error(t || ('HTTP ' + r.status));
        try { return JSON.parse(t); } catch (e) { return t; }
      });
    });
  }

  /* ---------- fixtures ---------- */
  function demo() {
    var now = Date.now(), m = 60000;
    return {
      enabled: true,
      rows: [
        { id: 'm1', thread: 'student_teacher', peer: 'TEST-0001 · طالب ١', who: 'طالب ١', role: 'student', at: new Date(now - 6 * m).toISOString(), body: 'مساء الخير يا مستر، ينفع أعيد الواجب بتاع المستوى 3؟' },
        { id: 'm2', thread: 'student_teacher', peer: 'TEST-0001 · طالب ١', who: 'مدرس ١', role: 'teacher', at: new Date(now - 4 * m).toISOString(), body: 'أهلاً طالب ١، أعديه قبل يوم الخميس والدرجة تتحسب كاملة.' },
        { id: 'm3', thread: 'student_admin', peer: 'TEST-0002 · طالب ٢', who: 'طالب ٢', role: 'student', at: new Date(now - 95 * m).toISOString(), body: 'محتاج أغير رقم الموبايل المسجل عندكم.' },
        { id: 'm4', thread: 'student_admin', peer: 'TEST-0002 · طالب ٢', who: 'الإدارة', role: 'admin', at: new Date(now - 92 * m).toISOString(), body: 'تم يا طالب ٢، الرقم اتحدّث على حسابك.' },
        { id: 'm5', thread: 'teacher_admin', peer: 'مدرس ٢', who: 'مدرس ٢', role: 'teacher', at: new Date(now - 300 * m).toISOString(), body: 'حصة بكرة هتتأجل لخميس؟' }
      ]
    };
  }

  /* ---------- render ---------- */
  function fmt(iso) {
    try {
      var d = new Date(iso), diff = (Date.now() - d.getTime()) / 60000;
      if (diff < 1) return 'الآن';
      if (diff < 60) return Math.round(diff) + ' د';
      if (diff < 1440) return Math.round(diff / 60) + ' س';
      return d.toLocaleDateString('ar-EG', { day: '2-digit', month: '2-digit' });
    } catch (e) { return ''; }
  }
  var ROLE = { student: 'طالب', teacher: 'مدرس', admin: 'إدارة' };
  var KIND = { student_teacher: 'طالب ↔ مدرس', student_admin: 'طالب ↔ إدارة', teacher_admin: 'مدرس ↔ إدارة' };

  function view() {
    var list = el('caList'), q = S.q.trim().toLowerCase();
    var rows = S.rows.filter(function (r) {
      return !q || (r.body + ' ' + r.who + ' ' + (r.peer || '')).toLowerCase().indexOf(q) > -1;
    });
    el('caCount').textContent = rows.length + ' من ' + S.rows.length;
    el('caEmpty').hidden = rows.length > 0;
    list.innerHTML = rows.map(function (r) {
      return '<li class="ca-row" data-id="' + esc(r.id) + '">' +
        '<span class="who"><b>' + esc(r.who || '—') + '</b><small>' + esc(ROLE[r.role] || r.role || '') + '</small></span>' +
        '<div class="ca-body"><p>' + esc(r.body) + '</p>' +
        '<div class="meta"><span class="ca-tag">' + esc(KIND[r.thread] || r.thread || '') + '</span>' +
        '<span>' + esc(r.peer || '') + '</span><span>' + fmt(r.at) + '</span></div></div>' +
        (S.manager ? '<button class="ca-del" type="button" data-do="del" data-id="' + esc(r.id) + '">حذف</button>' : '') +
        '</li>';
    }).join('');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(t) {
    var b = el('caToast'); b.textContent = t; b.hidden = false;
    clearTimeout(S.t); S.t = setTimeout(function () { b.hidden = true; }, 2200);
  }
  function fail(msg) {
    var b = el('caErr'); b.textContent = msg; b.hidden = false;
  }
  function setSwitch(on) {
    S.enabled = !!on;
    var t = el('caToggle');
    t.setAttribute('aria-checked', on ? 'true' : 'false');
    el('caSwitchNote').textContent = on
      ? 'الشات شغال للكل دلوقتي.'
      : 'الشات مقفول: أي قراءة أو إرسال هيرجع مرفوض.';
  }

  function renderThreads() {
    var ul = el('caThreads');
    if (!ul) return;
    if (!S.threads.length) {
      ul.innerHTML = '<li class="ca-thread-empty">مفيش محادثات على السيرفر لسه.</li>';
      return;
    }
    ul.innerHTML = S.threads.map(function (th) {
      return '<li class="ca-thread-row">' +
        '<span class="ca-thread-kind">' + esc(KIND[th.kind] || th.kind || '') + '</span>' +
        '<span class="ca-thread-meta">' + (th.participants || 0) + ' مشارك · ' + fmt(th.last_message_at) + '</span>' +
        '<button class="ca-open" type="button" data-do="open" data-id="' + esc(th.id) + '">فتح للمراجعة</button>' +
        '</li>';
    }).join('');
  }
  function delMsg(id) {
    if (DEMO) { S.rows = S.rows.filter(function (r) { return r.id !== id; }); view(); toast('الرسالة اتشالت (تجريبي)'); return; }
    if (!S.manager) { fail('حذف الرسالة للمدير بس.'); return; }
    if (!confirm('تحذف الرسالة دي؟ بتتشال من العرض وبتتسجل في سجل المراجعة.')) return;
    rpc('chat_admin_delete_message', { p_id: id }).then(function (res) {
      var st = res && res.status;
      if (st === 'ok' || st === 'already_deleted') {
        S.rows = S.rows.filter(function (r) { return r.id !== id; });
        view(); toast(st === 'ok' ? 'الرسالة اتشالت واتسجلت' : 'الرسالة كانت محذوفة');
      } else {
        fail('الحذف مرفوض: ' + (res && res.code ? res.code : 'غير مصرّح'));
      }
    }).catch(function (e) { fail('الحذف فشل: ' + (e && e.message ? e.message : e)); });
  }
  function openThread(id) {
    if (DEMO) { toast('فتح المراجعة بيشتغل على البيانات الحقيقية بس'); return; }
    rpc('chat_oversight_open', { p_thread: id }).then(function (ok) {
      if (ok !== true) { fail('فتح المراجعة مرفوض: مش عندك صلاحية المراجعة.'); return; }
      return rpc('chat_thread_read', { p_thread: id, p_mode: 'oversight', p_reason: 'admin review' }).then(function (rows) {
        var msgs = (rows || []).filter(function (m) { return m && m.id; }).map(function (m) {
          return { id: m.id, body: m.body, who: '', role: '', thread: '', peer: '', at: m.created_at };
        });
        S.rows = msgs; view();
        toast('اتسجل فتح المراجعة واتعرضت الرسايل');
      });
    }).catch(function (e) { fail('فتح المراجعة فشل: ' + (e && e.message ? e.message : e)); });
  }

  /* ---------- actions ---------- */
  function del(id) {
    var row = S.rows.filter(function (r) { return r.id === id; })[0];
    if (!row) return;
    if (!confirm('تحذف الرسالة دي نهائيًا؟\n\n' + row.body.slice(0, 120))) return;
    if (DEMO) {
      S.rows = S.rows.filter(function (r) { return r.id !== id; });
      view(); toast('الرسالة اتشالت (تجريبي)'); return;
    }
    rpc('chat_admin_delete_message', { p_id: id }).then(function () {
      S.rows = S.rows.filter(function (r) { return r.id !== id; });
      view(); toast('الرسالة اتشالت');
    }, function (e) { fail('الحذف مرفوض: ' + e.message); });
  }
  function toggle() {
    var next = !S.enabled;
    if (!confirm(next ? 'تفتح الشات للكل؟' : 'تقفل الشات للكل؟ أي حد هيتبعه رسالة إن الشات مقفول.')) return;
    if (DEMO) { setSwitch(next); toast(next ? 'الشات اتفتح (تجريبي)' : 'الشات اتقفل (تجريبي)'); return; }
    rpc('chat_admin_set_enabled', { p_on: next }).then(function () {
      setSwitch(next); toast(next ? 'الشات اتفتح' : 'الشات اتقفل');
    }, function (e) { fail('مش قادر أغيّر حالة الشات: ' + e.message); });
  }

  /* ---------- boot ---------- */
  function goLogin() {
    var next = encodeURIComponent(location.pathname + location.search);
    location.replace('/login?next=' + next);
  }

  function roleLabel(w) {
    if (!w) return '';
    if (w.owner) return lang() === 'en' ? 'Owner' : 'مالك';
    if (w.manager) return lang() === 'en' ? 'Manager' : 'مدير';
    var roles = w.roles || [];
    if (roles.indexOf('supervisor') > -1) return lang() === 'en' ? 'Supervisor' : 'مشرف';
    if (roles.length) return roles.join(' · ');
    return lang() === 'en' ? 'No role' : 'من غير دور';
  }

  function showWho() {
    var box = el('caWho');
    if (!box) return;
    rpc('chat_admin_whoami', {}).then(function (w) {
      if (!w || !w.name) return;
      box.textContent = w.name + (w.code ? ' · ' + w.code : '') + ' · ' + roleLabel(w);
      box.hidden = false;
    }, function () {});
  }

  function boot() {
    if (DEMO) {
      el('caDemo').hidden = false;
      var d = demo(); S.rows = d.rows; S.manager = true; setSwitch(d.enabled); view(); renderThreads(); return;
    }
    /* no session means the page has nothing to show: send the visitor to the login page instead of
       painting the shell and then failing */
    if (!session()) { goLogin(); return; }
    rpc('chat_admin_feed', {}).then(function (r) {
      var rows = (r && r.messages) || (r && r.rows) || (Array.isArray(r) ? r : []);
      S.rows = rows; S.threads = (r && r.threads) || []; S.manager = DEMO ? true : !!(r && r.manager); setSwitch(r && r.enabled !== false); view(); renderThreads();
      showWho();
    }, function (e) {
      var m = String((e && e.message) || '');
      if (/jwt|401|permission denied/i.test(m) && !session()) { goLogin(); return; }
      if (/jwt|401/i.test(m)) { goLogin(); return; }
      fail('شاشة الإدارة محتاجة صلاحية قراءة الشات على السيرفر، ودي لسه مش موجودة: ' + m +
        '\nللمعاينة: افتح الصفحة بـ ?demo=1.');
      el('caCount').textContent = '';
    });
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-do="open"]');
    if (o) { openThread(o.getAttribute('data-id')); return; }
    var d = e.target.closest('[data-do="del"]');
    if (d) { delMsg(d.getAttribute('data-id')); return; }
    if (e.target.closest('#caToggle')) { toggle(); return; }
    if (e.target.closest('#caTheme')) {
      var light = document.documentElement.classList.toggle('theme-light');
      try { localStorage.setItem('stepsy-theme', light ? 'light' : 'dark'); } catch (err) {}
      return;
    }
    if (e.target.closest('#caBack')) location.href = '/admin.html';
  });
  el('caQ').addEventListener('input', function (e) { S.q = e.target.value; view(); });
  /* ---------- oversight log ---------- */
  /* every action and authority reads as plain bilingual wording, never an internal key */
  var LOG_ACT = {
    thread_open: ['فتح محادثة', 'Conversation opened'],
    chat_switch: ['تشغيل/إيقاف الشات', 'Chat switched'],
    chat_switch_denied: ['محاولة تغيير الشات مرفوضة', 'Chat switch refused'],
    purge_denied: ['محاولة مسح مرفوضة', 'Purge refused'],
    log_read_denied: ['محاولة قراءة السجل مرفوضة', 'Log read refused'],
    read_oversight_denied: ['محاولة مراجعة مرفوضة', 'Review refused']
  };
  var LOG_AUTH = {
    participant: ['مشارك', 'Participant'],
    'settings.manage': ['إعدادات الشات', 'Chat settings'],
    'chat.purge': ['مسح المحادثة', 'Conversation purge'],
    'chat.oversee': ['مراجعة إدارية', 'Admin review'],
    'chat.initiate': ['بدء محادثة', 'Conversation started']
  };
  function pair(m, k, fallback) {
    var v = m[k] || fallback;
    return v ? (v[0] + ' · ' + v[1]) : '';
  }
  function logRow(r) {
    var when = new Date(r.created_at);
    var t = when.toLocaleString('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    var act = pair(LOG_ACT, r.action, ['إجراء تاني', 'Other action']);
    var auth = pair(LOG_AUTH, r.authority, ['صلاحية تانية', 'Other permission']);
    var cls = r.outcome === 'denied' ? 'ca-log-row denied' : 'ca-log-row';
    /* the hidden message's opening words, and the note that they were erased for good once the
       retention window passed: the row and everything else in it stays */
    var d = r.detail || {};
    var note = '';
    if (d.body_prefix) {
      note = '<span class="ca-log-excerpt" dir="auto">' + esc(String(d.body_prefix)) + '</span>';
    } else if (d.body_prefix_purged_at) {
      var p = new Date(d.body_prefix_purged_at);
      var pt = isNaN(p.getTime()) ? '' : p.toLocaleString('ar-EG', {
        day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      note = '<span class="ca-log-meta">المقتطف اتمسح بعد ٦ شهور · Excerpt erased after 6 months' +
        (pt ? ' — ' + pt : '') + '</span>';
    }
    return '<li class="' + cls + '"><b>' + act + '</b>' +
      '<span class="ca-log-meta">' + auth + ' · ' + t +
      (r.outcome === 'denied' ? ' · <em>مرفوض · Refused</em>' : '') + '</span>' + note + '</li>';
  }
  function loadLog() {
    var list = el('caLogList'), err = el('caLogErr');
    if (!list) return;
    if (DEMO) {
      list.innerHTML = '<li class="ca-log-empty">العرض التجريبي مابيقراش السجل. افتح الصفحة بجلسة أدمن عنده صلاحية المراجعة.</li>';
      return;
    }
    rpc('chat_access_log_read', { p_limit: 200 }).then(function (rows) {
      if (!Array.isArray(rows)) rows = [];
      if (rows.length && rows[0].denied) {
        err.hidden = false; err.textContent = 'الحساب ده مالوش صلاحية chat.oversee، فالسجل مش هيظهر.';
        list.innerHTML = '';
        return;
      }
      err.hidden = true;
      list.innerHTML = rows.length ? rows.map(logRow).join('')
        : '<li class="ca-log-empty">مفيش أي عملية متسجلة لسه.</li>';
    }).catch(function (e) {
      err.hidden = false; err.textContent = 'تعذّر قراءة السجل: ' + (e && e.message ? e.message : e);
    });
  }
  try { loadLog(); } catch (e) {}
  window.addEventListener('load', function () { try { loadLog(); } catch (e) {} });

  boot();

})();

