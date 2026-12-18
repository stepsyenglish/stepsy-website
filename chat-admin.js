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
  /* the feed and the oversight read send sender_id and created_at; the list renders who/at,
     so every row is normalised once, here, instead of being painted from missing keys. */
  var S_RAW = [];
  var NAMES = {};
  function labelFor(id) {
    if (!id) return '';
    if (NAMES[id]) return NAMES[id];
    return 'حساب ' + String(id).slice(0, 8);
  }
  function kindOf(threadId) {
    for (var i = 0; i < S.threads.length; i++) {
      if (S.threads[i] && S.threads[i].id === threadId) return S.threads[i].kind || '';
    }
    return '';
  }
  function normRow(r) {
    r = r || {};
    return {
      id: r.id,
      sid: r.sender_id || '',
      body: r.body || '',
      who: labelFor(r.sender_id),
      role: r.role || '',
      thread: r.thread || kindOf(r.thread_id),
      peer: r.peer || '',
      at: r.at || r.created_at || r.sent_at || ''
    };
  }
  function applyRaw() { S.rows = (S_RAW || []).map(normRow); view(); }
  function loadNames(ids) {
    var uniq = [];
    (ids || []).forEach(function (id) { if (id && uniq.indexOf(id) < 0) uniq.push(id); });
    if (!uniq.length) return Promise.resolve();
    var s = session();
    return fetch(API + '/rest/v1/profiles_safe?select=id,full_name,person_code&id=in.(' + uniq.join(',') + ')', {
      headers: { apikey: KEY, Authorization: 'Bearer ' + ((s && s.access_token) || KEY) }
    }).then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
      (list || []).forEach(function (p) {
        if (!p || !p.id) return;
        var nm = p.full_name || '';
        var cd = p.person_code || '';
        var lbl = nm && cd ? nm + ' · ' + cd : (nm || cd);
        if (lbl) NAMES[p.id] = lbl;
      });
    }).catch(function () {});
  }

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
  /* one time format for the whole page: full date and clock, Latin digits, so a row and the
     review log read the same way and «د» never has to be guessed. */
  var NUM = 'ar-EG-u-nu-latn';
  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleString(NUM, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return d.toISOString().slice(0, 16).replace('T', ' ');
    }
  }
  var ROLE = { student: 'طالب', teacher: 'مدرس', admin: 'إدارة' };
  var KIND = { student_teacher: 'طالب ↔ مدرس', student_admin: 'طالب ↔ إدارة', teacher_admin: 'مدرس ↔ إدارة' };

  function view() {
    var list = el('caList'), q = S.q.trim().toLowerCase();
    var rows = S.rows.filter(function (r) {
      return !q || (r.body + ' ' + r.who + ' ' + (r.peer || '')).toLowerCase().indexOf(q) > -1;
    });
    var total = S.rows.length;
    el('caCount').textContent = !total ? '' : total === 1
      ? 'بيعرض رسالة واحدة'
      : 'بيعرض ' + rows.length + ' من ' + total + ' ' + (total === 2 ? 'رسالتين' : (total <= 10 ? 'رسائل' : 'رسالة'));
    var emp = el('caEmpty'); if (emp) emp.hidden = true;
    if (!rows.length) {
      list.innerHTML = '<li class="ca-list-empty">' + (q
        ? 'مفيش نتائج لـ«' + esc(S.q.trim()) + '» في الرسايل. جرّب كلمة تانية أو امسح البحث.'
        : 'مفيش رسايل على السيرفر لسه. أول ما حد يبعت رسالة هتظهر هنا.') + '</li>';
      return;
    }
    list.innerHTML = rows.map(function (r) {
      return '<li class="ca-row" data-id="' + esc(r.id) + '">' +
        '<span class="who"><b>' + esc(r.who || '—') + '</b><small>' + esc(ROLE[r.role] || r.role || '') + '</small></span>' +
        '<div class="ca-body"><p>' + esc(r.body) + '</p>' +
        '<div class="meta"><span class="ca-tag">' + esc(KIND[r.thread] || r.thread || '') + '</span>' +
        '<span>' + esc(r.peer || '') + '</span><span>اتبعتت ' + esc(when(r.at)) + '</span></div></div>' +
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
    var fs = el('caFoldState'); if (fs) fs.textContent = on ? 'الشات شغال' : 'الشات مقفول';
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
        '<span class="ca-thread-meta">' + (th.participants || 0) + ' مشارك · آخر رسالة ' + esc(when(th.last_message_at)) + '</span>' +
        '<button class="ca-open" type="button" data-do="open" data-id="' + esc(th.id) + '">فتح للمراجعة</button>' +
        '</li>';
    }).join('');
  }
  function delMsg(id) {
    if (DEMO) { S.rows = S.rows.filter(function (r) { return r.id !== id; }); S_RAW = S_RAW.filter(function (r) { return r.id !== id; }); view(); toast('الرسالة اتشالت (تجريبي)'); return; }
    if (!S.manager) { fail('حذف الرسالة للمدير بس.'); return; }
    if (!confirm('تحذف الرسالة دي؟ بتتشال من العرض وبتتسجل في سجل المراجعة.')) return;
    rpc('chat_admin_delete_message', { p_id: id }).then(function (res) {
      var st = res && res.status;
      if (st === 'ok' || st === 'already_deleted') {
        S.rows = S.rows.filter(function (r) { return r.id !== id; });
        S_RAW = S_RAW.filter(function (r) { return r.id !== id; });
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
        var msgs = (rows || []).filter(function (m) { return m && m.id; });
        S_RAW = msgs; applyRaw();
        loadNames(msgs.map(function (m) { return m.sender_id; })).then(applyRaw);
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

  /* ---------- settings: the numbers that used to live in the code ---------- */
  /* chat_settings is the one row the chat itself reads: retention, grace, refresh, attachment
     limits and the audit window. Saving goes through chat_set_settings, which checks
     settings.manage and writes before/after into the review log, so a change is never silent. */
  var CFG = [
    ['retention_months', 'الاحتفاظ بالمحادثات (شهور)', 'Chat retention (months)', 1, 120],
    ['purge_grace_days', 'مهلة قبل الحذف النهائي (أيام)', 'Grace before final delete (days)', 0, 365],
    ['poll_seconds', 'مدة تحديث الشات (ثواني)', 'Chat refresh (seconds)', 5, 300],
    ['attachment_retention_days', 'الاحتفاظ بالمرفقات (أيام)', 'Attachment retention (days)', 1, 365],
    ['attachment_max_bytes', 'أقصى حجم للمرفق (ميجا)', 'Max attachment size (MB)', 1, 50],
    ['attachment_max_width', 'أقصى عرض للصورة (بكسل)', 'Max image width (px)', 200, 4000],
    ['audit_retention_months', 'الاحتفاظ بسجل المراجعة (شهور)', 'Audit log retention (months)', 1, 120]
  ];
  var MB = 1048576;
  function cfgLoad() {
    var s = session();
    if (!s) return;
    fetch(API + '/rest/v1/chat_settings?select=*&limit=1', {
      headers: { apikey: KEY, Authorization: 'Bearer ' + (s.access_token || KEY) }
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (rows) {
      var row = (rows && rows[0]) || null;
      S.cfg = row;
      var box = el('caCfg');
      if (!box || !row) return;
      el('caCfgGrid').innerHTML = CFG.map(function (f) {
        var v = row[f[0]];
        if (f[0] === 'attachment_max_bytes' && v) v = Math.round(Number(v) / MB);
        return '<div class="ca-cfg-f"><label for="cfg-' + f[0] + '">' + f[1] + '</label>' +
          '<input id="cfg-' + f[0] + '" data-k="' + f[0] + '" type="number" inputmode="numeric" ' +
          'min="' + f[3] + '" max="' + f[4] + '" value="' + (v == null ? '' : v) + '">' +
          '<small>' + f[2] + '</small></div>';
      }).join('');
      box.hidden = false;
    }).catch(function () {});
  }
  function cfgSave() {
    var err = el('caCfgErr'), btn = el('caCfgSave');
    if (err) err.hidden = true;
    var args = {}, bad = null;
    CFG.forEach(function (f) {
      var inp = document.getElementById('cfg-' + f[0]);
      var n = Number(inp && inp.value);
      if (!inp || inp.value === '' || !isFinite(n) || n < f[3] || n > f[4]) { bad = bad || f; return; }
      args['p_' + f[0]] = f[0] === 'attachment_max_bytes' ? Math.round(n * MB) : Math.round(n);
    });
    if (bad) {
      if (err) { err.textContent = 'راجع «' + bad[1] + '»: لازم رقم بين ' + bad[3] + ' و' + bad[4] + '.'; err.hidden = false; }
      return;
    }
    if (btn) btn.disabled = true;
    rpc('chat_set_settings', args).then(function (res) {
      if (btn) btn.disabled = false;
      var ok = res === 'ok' || res === true || (res && res.ok);
      if (!ok) {
        if (btn) btn.disabled = true;
        if (err) { err.textContent = 'مش عندك صلاحية تغيير الإعدادات. التغيير محتاج settings.manage.'; err.hidden = false; }
        return;
      }
      toast('الإعدادات اتحفظت واتسجلت في سجل المراجعة');
      cfgLoad();
      try { loadLog(); } catch (e) {}
    }, function (e) {
      if (btn) btn.disabled = false;
      if (err) { err.textContent = 'مش قادرين نحفظ دلوقتي: ' + String((e && e.message) || e).slice(0, 120); err.hidden = false; }
    });
  }

  /* what a signed-in account without chat rights sees: a plain refusal, and the preview hint
     only on a preview host, never on the live domain */
  function refusalText(m) {
    var refused = /42501|permission|not allowed|صلاحي|denied/i.test(m);
    var ar = refused ? 'مش عندك صلاحية قراءة الشات. الشاشة دي للإدارة والمشرفين بس.'
                     : 'مش قادرين نقرا الشات دلوقتي. حدّث الصفحة بعد شوية.';
    var en = refused ? 'You do not have permission to read the chat. This screen is for admins and supervisors.'
                     : 'Could not read the chat right now. Reload in a moment.';
    var out = ar + '\n' + en;
    if (/(^|\.)pages\.dev$/.test(location.hostname)) out += '\nللمعاينة: افتح الصفحة بـ ?demo=1.';
    return out;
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
      S.threads = (r && r.threads) || []; S.manager = DEMO ? true : !!(r && r.manager); setSwitch(r && r.enabled !== false);
      S_RAW = rows; applyRaw(); renderThreads();
      loadNames(rows.map(function (x) { return x && x.sender_id; })).then(applyRaw);
      showWho();
      cfgLoad();
    }, function (e) {
      var m = String((e && e.message) || '');
      if (/jwt|401/i.test(m)) { goLogin(); return; }
      /* a refusal is a refusal: the server's own wording stays out of the screen */
      fail(refusalText(m));
      el('caCount').textContent = '';
    });
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-do="open"]');
    if (o) { openThread(o.getAttribute('data-id')); return; }
    var d = e.target.closest('[data-do="del"]');
    if (d) { delMsg(d.getAttribute('data-id')); return; }
    if (e.target.closest('#caToggle')) { toggle(); return; }
    if (e.target.closest('#caCfgSave')) { cfgSave(); return; }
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
    read_oversight_denied: ['محاولة مراجعة مرفوضة', 'Review refused'],
    settings_change: ['تغيير إعدادات الشات', 'Chat settings changed'],
    settings_change_denied: ['محاولة تغيير إعدادات مرفوضة', 'Chat settings change refused']
  };
  var LOG_AUTH = {
    participant: ['مشارك', 'Participant'],
    'settings.manage': ['إعدادات الشات', 'Chat settings'],
    'chat.purge': ['مسح المحادثة', 'Conversation purge'],
    'chat.oversee': ['مراجعة إدارية', 'Admin review'],
    'chat.initiate': ['بدء محادثة', 'Conversation started']
  };
  /* Arabic and English never share one text run: the Arabic sits on its own line and the
     English under it, so a narrow screen cannot shuffle the two directions together */
  function bi(ar, en, cls) {
    return '<span class="ca-bi' + (cls ? ' ' + cls : '') + '">' +
      '<span class="ca-bi-ar" dir="rtl">' + ar + '</span>' +
      '<span class="ca-bi-en" dir="ltr">' + en + '</span></span>';
  }
  function pair(m, k, fallback) {
    var v = m[k] || fallback;
    return v ? bi(esc(v[0]), esc(v[1])) : '';
  }
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function num(n) {
    var s = String(n);
    return lang() === 'en' ? s : s.replace(/[0-9]/g, function (d) { return AR_DIGITS.charAt(+d); });
  }
  /* every part of a meta line is its own isolated run, so a code or a number never drags
     the Arabic around it and no separator dot is left hanging at the edge */
  function metaParts(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      if (v === null || v === undefined || String(v) === '') continue;
      out.push('<span class="ca-meta-i" dir="auto">' + esc(String(v)) + '</span>');
    }
    return out.length ? '<span class="ca-meta-line">' + out.join('') + '</span>' : '';
  }
  function splitLabel(s) {
    return String(s || '').split('·').map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function logRow(r) {
    var t = when(r.created_at);
    var act = pair(LOG_ACT, r.action, ['إجراء تاني', 'Other action']);
    var cls = r.outcome === 'denied' ? 'ca-log-row denied' : 'ca-log-row';
    /* who did it, in their own name and role */
    var who = r.actor_name ? [r.actor_name, r.actor_code, r.actor_role ? roleWord(r.actor_role) : ''] :
      ['حساب مش معروف', lang() === 'en' ? '' : '', ''];
    var d = r.detail || {};
    var note = '';
    if (d.body_prefix) {
      note = '<span class="ca-log-excerpt" dir="auto">' + esc(String(d.body_prefix)) + '</span>';
    } else if (d.body_prefix_purged_at) {
      var p = new Date(d.body_prefix_purged_at);
      var pt = isNaN(p.getTime()) ? '' : p.toLocaleString(NUM, {
        day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      note = '<span class="ca-log-note-line">' +
        bi('المقتطف اتمسح بعد ٦ شهور', 'Excerpt erased after 6 months') + '</span>' +
        (pt ? metaParts([pt]) : '');
    }
    var refused = r.outcome === 'denied'
      ? '<span class="ca-meta-i">' + bi('مرفوض', 'Refused', 'ca-refused') + '</span>' : '';
    return '<li class="' + cls + '">' +
      '<b class="ca-act">' + act + '</b>' +
      metaParts(who) +
      (r.thread_label ? metaParts(splitLabel(r.thread_label).filter(function (x) {
        /* the line above already carries the person and the code: don't print them twice */
        return x !== r.actor_name && x !== r.actor_code;
      })) : '') +
      '<span class="ca-meta-line"><span class="ca-meta-i" dir="rtl">' + esc(t) + '</span>' + refused + '</span>' +
      note + '</li>';
  }

  function roleWord(role) {
    var m = { owner: ['مالك', 'Owner'], manager: ['مدير', 'Manager'], supervisor: ['مشرف', 'Supervisor'],
              finance: ['مالية', 'Finance'], marketing: ['تسويق', 'Marketing'],
              operations: ['تشغيل', 'Operations'], support: ['دعم', 'Support'] };
    var v = m[role];
    return v ? (lang() === 'en' ? v[1] : v[0]) : role;
  }

  /* the same refusal repeated in a burst is one line that opens to show every attempt */
  function logRows(rows) {
    var out = [], i = 0;
    while (i < rows.length) {
      var r = rows[i];
      if (r.outcome !== 'denied') { out.push(logRow(r)); i++; continue; }
      var j = i;
      while (j + 1 < rows.length && rows[j + 1].outcome === 'denied' &&
             rows[j + 1].action === r.action && rows[j + 1].actor_id === r.actor_id) j++;
      var n = j - i + 1;
      if (n < 2) { out.push(logRow(r)); i++; continue; }
      var first = new Date(rows[i].created_at), last = new Date(rows[j].created_at);
      var mins = Math.max(1, Math.round((first - last) / 60000));
      var act = pair(LOG_ACT, r.action, ['إجراء تاني', 'Other action']);
      var who = r.actor_name ? [r.actor_name, r.actor_code] : ['حساب مش معروف'];
      var arBurst = (n === 2 ? 'محاولتين' : num(n) + ' محاولات') + ' في ' +
        (mins === 1 ? 'دقيقة' : mins === 2 ? 'دقيقتين' : num(mins) + ' دقايق');
      var enBurst = n + (n === 1 ? ' attempt' : ' attempts') + ' in ' + mins + ' min';
      out.push('<li class="ca-log-row denied"><details><summary>' +
        '<b class="ca-act">' + act + '</b>' +
        metaParts(who) +
        '<span class="ca-meta-line"><span class="ca-meta-i">' + bi(arBurst, enBurst) + '</span></span>' +
        '<span class="ca-lbl-open"><span class="ar">فتح التفاصيل</span><span class="en">Open details</span></span>' +
        '<span class="ca-lbl-close"><span class="ar">قفل التفاصيل</span><span class="en">Close details</span></span>' +
        '</summary><ul class="ca-log-sub">' +
        rows.slice(i, j + 1).map(function (x) { return logRow(x); }).join('') + '</ul></details></li>');
      i = j + 1;
    }
    return out;
  }
  function loadLog() {
    var list = el('caLogList'), err = el('caLogErr');
    if (!list) return;
    if (DEMO) {
      list.innerHTML = '<li class="ca-log-empty">العرض التجريبي مابيقراش السجل. افتح الصفحة بجلسة أدمن عنده صلاحية المراجعة.</li>';
      return;
    }
    /* v2 carries the names, the role and the conversation; v1 is the fallback so an older
       server never leaves the log blank */
    rpc('chat_access_log_read_v2', { p_limit: 200 }).catch(function () {
      return rpc('chat_access_log_read', { p_limit: 200 });
    }).then(function (rows) {
      if (!Array.isArray(rows)) rows = [];
      if (rows.length && rows[0].denied) {
        err.hidden = false; err.textContent = 'الحساب ده مالوش صلاحية chat.oversee، فالسجل مش هيظهر.';
        list.innerHTML = '';
        return;
      }
      err.hidden = true;
      list.innerHTML = rows.length ? logRows(rows).join('')
        : '<li class="ca-log-empty">مفيش أي عملية متسجلة لسه.</li>';
    }).catch(function () {
      err.hidden = false; err.textContent = 'مش قادرين نقرا سجل المراجعة دلوقتي. حدّث الصفحة بعد شوية.';
    });
  }
  try { loadLog(); } catch (e) {}
  window.addEventListener('load', function () { try { loadLog(); } catch (e) {} });

  boot();

})();

