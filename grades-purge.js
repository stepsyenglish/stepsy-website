/* STEPSY grades purge v1.
   Owner-only: pick the scope (homework grades or a level result), the group and the level, tick
   the students, write the reason, and clear. The server writes the audit row and hands back a
   reference number; the screen shows that number as the receipt.

   ?demo=1 renders the same flow on fixtures and never calls the network. It only works on a
   preview host, so the live domain always reads and writes real data. */
(function () {
  'use strict';
  var REF = 'gragwxrldlovyncaawye';
  var API = 'https://' + REF + '.supabase.co';
  var KEY = window.STEPSY_GRADES_ANON_KEY || '';
  var DEMO = /[?&]demo=1\b/.test(location.search) && /(^|\.)pages\.dev$/.test(location.hostname);
  var el = function (id) { return document.getElementById(id); };
  var S = { scope: 'homework', group: null, level: 1, groups: [], rows: [], sel: {}, busy: false };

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

  /* ---------- fixtures (demo only) ---------- */
  var FIX_GROUPS = [
    { id: 'g1', name: 'مجموعة أ — سبت وثلاثاء', level_no: 3, students: 8 },
    { id: 'g2', name: 'مجموعة ب — حد وخميس', level_no: 4, students: 6 },
    { id: 'g3', name: 'مجموعة ج — جمعة', level_no: 5, students: 5 }
  ];
  var NAMES = ['سارة أحمد', 'كريم محمود', 'مريم سمير', 'يوسف عادل', 'نور هشام', 'أحمد فتحي',
    'هبة مصطفى', 'عمر خالد', 'رنا إبراهيم', 'زياد طارق', 'سلمى فؤاد', 'حسام الدين'];
  var CODES = ['TEST-0001', 'TEST-0004', 'TEST-0007', 'TEST-0012', 'TEST-0015', 'TEST-0021',
    'TEST-0026', 'TEST-0030', 'TEST-0033', 'TEST-0041', 'TEST-0044', 'TEST-0050'];
  function seed(a, b) { return Math.abs((a * 131 + b * 17) % 97); }
  function fixRows() {
    var gi = FIX_GROUPS.findIndex(function (g) { return g.id === S.group; });
    var base = seed(gi + 1, S.level);
    var n = 4 + (base % 4);
    var out = [];
    for (var i = 0; i < n; i++) {
      var k = (base + i * 3) % NAMES.length;
      out.push({
        student_id: S.group + '-' + S.level + '-' + i,
        name: NAMES[k],
        code: CODES[k],
        grades: 1,
        grade: S.scope === 'homework' ? 60 + ((base + i * 7) % 40) : 55 + ((base + i * 5) % 45),
        meta: (S.scope === 'homework' ? 'واجب المستوى ' : 'مشروع المستوى ') + S.level +
              ' · ' + ((base + i) % 28 + 1) + '/12'
      });
    }
    return out;
  }

  /* ---------- copy helpers ---------- */
  function pl(n, one, two, many) { return n === 1 ? one : n === 2 ? two : many; }
  function what(n) {
    return S.scope === 'homework'
      ? pl(n, 'درجة واجب', 'درجتين واجب', 'درجات واجب')
      : pl(n, 'نتيجة مستوى', 'نتيجتين مستوى', 'نتائج مستوى');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function groupName() {
    var g = S.groups.filter(function (x) { return x.id === S.group; })[0];
    return g ? g.name : '';
  }
  function stamp() {
    var d = new Date();
    return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  }

  /* ---------- render ---------- */
  function picked() { return S.rows.filter(function (r) { return S.sel[r.student_id]; }); }

  function renderRows() {
    el('gpRows').innerHTML = S.rows.map(function (r) {
      return '<li class="gf-row"><input type="checkbox" data-do="sel" data-id="' + esc(r.student_id) + '"' +
        (S.sel[r.student_id] ? ' checked' : '') + ' aria-label="' + esc(r.name) + '">' +
        '<span class="nm"><b>' + esc(r.name) + '</b><small>' + esc(r.code) +
        (r.meta ? ' · ' + esc(r.meta) : '') + '</small></span>' +
        '<span class="sc">' + esc(r.grade) + '</span></li>';
    }).join('');
    el('gpEmpty').hidden = S.rows.length > 0;
  }

  function render() {
    var p = picked();
    var reason = (el('gpReason').value || '').trim();
    el('gpCount').textContent = p.length + ' محدد من ' + S.rows.length;
    el('gpSum').innerHTML = p.length
      ? 'هيتمسح <b>' + p.length + '</b> ' + what(p.length) + ' لـ <b>' + p.length + '</b> ' +
        pl(p.length, 'طالب', 'طالبين', 'طلاب') + ' في ' + esc(groupName()) + ' — المستوى ' + S.level + '.'
      : 'اختار الطلاب اللي عايز تمسح درجاتهم.';
    el('gpGo').disabled = !p.length || !el('gpAck').checked || reason.length < 3 || S.busy;
    el('gpGo').textContent = p.length ? 'امسح ' + p.length + ' ' + pl(p.length, 'درجة', 'درجتين', 'درجات') : 'امسح الدرجات المحددة';
  }

  function fillGroups() {
    el('gpGroup').innerHTML = S.groups.map(function (g) {
      return '<option value="' + esc(g.id) + '">' + esc(g.name) +
        (g.students != null ? ' (' + g.students + ')' : '') + '</option>';
    }).join('');
    if (!S.groups.some(function (g) { return g.id === S.group; })) S.group = S.groups.length ? S.groups[0].id : null;
    el('gpGroup').value = S.group || '';
  }

  function msg(text) {
    var m = el('gpMsg');
    if (!text) { m.hidden = true; m.textContent = ''; return; }
    m.hidden = false;
    m.textContent = text;
  }

  function deny() {
    el('gpDenied').hidden = false;
    el('gpWarn').hidden = true;
    el('gpBody').hidden = true;
  }

  /* ---------- data ---------- */
  function load() {
    if (DEMO) {
      S.groups = FIX_GROUPS;
      if (!S.group) S.group = FIX_GROUPS[0].id;
      fillGroups();
      S.rows = fixRows();
      S.sel = {};
      renderRows();
      render();
      return;
    }
    el('gpLoading').hidden = false;
    el('gpRows').innerHTML = '';
    rpc('grades_purge_preview', { p_scope: S.scope, p_group: S.group, p_level: S.level })
      .then(function (r) {
        el('gpLoading').hidden = true;
        if (!r || r.status === 'denied') { deny(); return; }
        if (r.status !== 'ok') { msg('مش عارف أقرا الدرجات دلوقتي.'); return; }
        S.groups = r.groups || [];
        fillGroups();
        S.rows = r.rows || [];
        S.sel = {};
        renderRows();
        render();
      })
      .catch(function (e) {
        el('gpLoading').hidden = true;
        msg('مش عارف أقرا الدرجات دلوقتي. ' + (e && e.message ? e.message : ''));
      });
  }

  function go() {
    var p = picked();
    var reason = (el('gpReason').value || '').trim();
    if (!p.length || reason.length < 3) return;
    var ids = p.map(function (r) { return r.student_id; });
    if (!confirm('تمسح ' + ids.length + ' ' + what(ids.length) + ' لـ ' + ids.length + ' ' +
                 pl(ids.length, 'طالب', 'طالبين', 'طلاب') + '؟')) return;

    if (DEMO) {
      showResult({ reference: 'GP-' + stamp() + '-DEMO', cleared: ids.length, students: ids.length }, p);
      S.rows = S.rows.filter(function (r) { return !S.sel[r.student_id]; });
      S.sel = {};
      renderRows(); render();
      return;
    }

    S.busy = true; render(); msg('');
    rpc('grades_purge_apply', {
      p_scope: S.scope, p_group: S.group, p_level: S.level, p_students: ids,
      p_reason: reason, p_confirm: 'PURGE_GRADES'
    }).then(function (r) {
      S.busy = false;
      if (r && r.status === 'completed') { showResult(r, p); load(); return; }
      render();
      if (r && r.status === 'denied') { msg('مش من حقك تمسح درجات. المحاولة اتسجلت في سجل المراجعة.'); return; }
      if (r && r.status === 'empty') { msg('مفيش درجات في الاختيار ده — يمكن حد مسحها قبلك.'); load(); return; }
      if (r && r.status === 'invalid' && r.code === 'bad_confirmation') { msg('التأكيد مش مظبوط، حاول تاني.'); return; }
      if (r && r.status === 'invalid' && r.code === 'no_reason') { msg('اكتب سبب المسح (٣ حروف على الأقل).'); return; }
      msg('المسح ماحصلش. ' + (r && r.code ? 'كود: ' + r.code : ''));
    }).catch(function (e) {
      S.busy = false; render();
      msg('المسح ماحصلش. ' + (e && e.message ? e.message : ''));
    });
  }

  function showResult(res, rows) {
    el('gpResult').hidden = false;
    el('gpRef').textContent = res.reference || '—';
    el('gpDone').innerHTML = 'اتمسح <b>' + (res.cleared != null ? res.cleared : rows.length) + '</b> ' +
      what(res.cleared != null ? res.cleared : rows.length) +
      ' لـ <b>' + (res.students != null ? res.students : rows.length) + '</b> ' +
      pl(res.students != null ? res.students : rows.length, 'طالب', 'طالبين', 'طلاب') +
      (DEMO ? ' (تجريبي — مفيش بيانات حقيقية).' : '.');
    el('gpDoneRows').innerHTML = rows.map(function (r) {
      return '<li class="gf-row"><span class="nm"><b>' + esc(r.name) + '</b><small>' + esc(r.code) +
        (r.meta ? ' · ' + esc(r.meta) : '') + '</small></span>' +
        '<span class="sc" style="opacity:.6;text-decoration:line-through">' + esc(r.grade) + '</span></li>';
    }).join('');
    el('gpResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('#gpScope button');
    if (b) {
      S.scope = b.getAttribute('data-scope');
      [].forEach.call(document.querySelectorAll('#gpScope button'), function (x) {
        x.classList.toggle('on', x === b);
      });
      el('gpResult').hidden = true;
      load(); return;
    }
    if (e.target.closest('#gpGo')) { go(); return; }
    if (e.target.closest('#gpAgain')) {
      el('gpResult').hidden = true;
      el('gpAck').checked = false;
      el('gpReason').value = '';
      msg(''); render(); return;
    }
    if (e.target.closest('#gfTheme')) {
      var light = document.documentElement.classList.toggle('theme-light');
      try { localStorage.setItem('stepsy-theme', light ? 'light' : 'dark'); } catch (err) {}
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'gpReason') { render(); return; }
  });
  document.addEventListener('change', function (e) {
    var s = e.target.closest('[data-do="sel"]');
    if (s) { S.sel[s.getAttribute('data-id')] = s.checked; render(); return; }
    if (e.target.id === 'gpAck') { render(); return; }
    if (e.target.id === 'gpGroup') { S.group = e.target.value; el('gpResult').hidden = true; load(); return; }
    if (e.target.id === 'gpLevel') { S.level = Number(e.target.value); el('gpResult').hidden = true; load(); return; }
  });

  /* ---------- boot ---------- */
  el('gpLevel').innerHTML = Array.from({ length: 12 }, function (_, i) {
    var n = i + 1;
    return '<option value="' + n + '"' + (n === S.level ? ' selected' : '') + '>المستوى ' + n + '</option>';
  }).join('');
  if (DEMO) el('gpDemo').hidden = false;
  load();
})();
