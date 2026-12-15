/* Grades purge - fixtures only.
   The whole flow on made-up data: pick a scope, pick a group and a level, see exactly what would
   be erased, acknowledge, erase, then look at the result. Nothing here talks to the network and
   nothing is stored: reload the page and everything is back. */
(function () {
  'use strict';
  var el = function (id) { return document.getElementById(id); };
  var S = { scope: 'homework', group: 'g1', level: 3, rows: [], sel: {}, erased: [] };

  var GROUPS = [
    { id: 'g1', name: 'مجموعة أ — سبت وثلاثاء' },
    { id: 'g2', name: 'مجموعة ب — حد وخميس' },
    { id: 'g3', name: 'مجموعة ج — جمعة' }
  ];
  var NAMES = ['سارة أحمد', 'كريم محمود', 'مريم سمير', 'يوسف عادل', 'نور هشام', 'أحمد فتحي',
    'هبة مصطفى', 'عمر خالد', 'رنا إبراهيم', 'زياد طارق', 'سلمى فؤاد', 'حسام الدين'];
  var CODES = ['STU-1001', 'STU-1004', 'STU-1007', 'STU-1012', 'STU-1015', 'STU-1021',
    'STU-1026', 'STU-1030', 'STU-1033', 'STU-1041', 'STU-1044', 'STU-1050'];

  /* deterministic, so the same group+level always shows the same rows */
  function seed(a, b) { return Math.abs((a * 131 + b * 17) % 97); }

  function build() {
    var gi = GROUPS.findIndex(function (g) { return g.id === S.group; });
    var base = seed(gi + 1, S.level);
    var out = [];
    var n = 4 + (base % 4);
    for (var i = 0; i < n; i++) {
      var k = (base + i * 3) % NAMES.length;
      var graded = S.scope === 'homework'
        ? { grade: (60 + ((base + i * 7) % 40)) + '/100', at: 'واجب المستوى ' + S.level + ' · ' + ((base + i) % 28 + 1) + '/12' }
        : { grade: (55 + ((base + i * 5) % 45)) + '/100', at: 'امتحان المستوى ' + S.level + ' · ' + ((base + i) % 28 + 1) + '/12' };
      out.push({ id: S.group + '-' + S.level + '-' + S.scope + '-' + i, name: NAMES[k], code: CODES[k], grade: graded.grade, meta: graded.at });
    }
    return out;
  }

  function pl(n, one, two, many) { return n === 1 ? one : n === 2 ? two : many; }
  function what(n) { return S.scope === 'homework'
      ? pl(n, 'درجة واجب', 'درجتين واجب', 'درجات واجب')
      : pl(n, 'نتيجة مستوى', 'نتيجتين مستوى', 'نتائج مستوى'); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function rebuild() { S.rows = build(); S.sel = {}; el('gfResult').hidden = true; render(); }

  function render() {
    var picked = S.rows.filter(function (r) { return S.sel[r.id]; });
    el('gfRows').innerHTML = S.rows.map(function (r) {
      return '<li class="gf-row"><input type="checkbox" data-do="sel" data-id="' + r.id + '"' + (S.sel[r.id] ? ' checked' : '') + '>' +
        '<span class="nm"><b>' + esc(r.name) + '</b><small>' + esc(r.code) + ' · ' + esc(r.meta) + '</small></span>' +
        '<span class="sc">' + esc(r.grade) + '</span></li>';
    }).join('');
    el('gfEmpty').hidden = S.rows.length > 0;
    el('gfCount').textContent = picked.length + ' محدد من ' + S.rows.length;
    el('gfSum').innerHTML = picked.length
      ? 'هيتمسح <b>' + picked.length + '</b> ' + what(picked.length) +
        ' لـ <b>' + picked.length + '</b> ' + pl(picked.length, 'طالب', 'طالبين', 'طلاب') +
        ' في ' + esc(GROUPS.filter(function (g) { return g.id === S.group; })[0].name) +
        ' — المستوى ' + S.level + '.'
      : 'اختار الطلاب اللي عايز تمسح درجاتهم.';
    el('gfGo').disabled = !picked.length || !el('gfAck').checked;
    el('gfGo').textContent = picked.length ? 'امسح ' + picked.length + ' ' + pl(picked.length, 'درجة', 'درجتين', 'درجات') : 'امسح الدرجات المحددة';
  }

  function erase() {
    var picked = S.rows.filter(function (r) { return S.sel[r.id]; });
    if (!picked.length) return;
    var label = S.scope === 'homework' ? 'درجة واجب' : 'نتيجة مستوى';
    if (!confirm('تمسح ' + picked.length + ' ' + label + ' نهائيًا؟\n\nده تجريبي — مفيش بيانات حقيقية هتتأثر.')) return;
    S.erased = picked;
    S.rows = S.rows.filter(function (r) { return !S.sel[r.id]; });
    S.sel = {};
    el('gfResult').hidden = false;
    el('gfDone').innerHTML = 'اتمسح <b>' + picked.length + '</b> ' + what(picked.length) + ' (تجريبي). الباقي في القايمة فوق اتحدّث.';
    el('gfDoneRows').innerHTML = picked.map(function (r) {
      return '<li class="gf-row"><span class="nm"><b>' + esc(r.name) + '</b><small>' + esc(r.code) + ' · ' + esc(r.meta) + '</small></span>' +
        '<span class="sc" style="opacity:.6;text-decoration:line-through">' + esc(r.grade) + '</span></li>';
    }).join('');
    render();
    el('gfResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function undo() {
    S.erased = [];
    S.sel = {};
    el('gfResult').hidden = true;
    el('gfAck').checked = false;
    rebuild();
  }

  /* ---------- boot ---------- */
  el('gfGroup').innerHTML = GROUPS.map(function (g) {
    return '<option value="' + g.id + '"' + (g.id === S.group ? ' selected' : '') + '>' + esc(g.name) + '</option>';
  }).join('');
  el('gfLevel').innerHTML = Array.from({ length: 12 }, function (_, i) {
    var n = i + 1;
    return '<option value="' + n + '"' + (n === S.level ? ' selected' : '') + '>المستوى ' + n + '</option>';
  }).join('');

  document.addEventListener('click', function (e) {
    var b = e.target.closest('#gfScope button');
    if (b) {
      S.scope = b.getAttribute('data-scope');
      [].forEach.call(document.querySelectorAll('#gfScope button'), function (x) {
        x.classList.toggle('on', x === b);
      });
      rebuild(); return;
    }
    if (e.target.closest('#gfGo')) { erase(); return; }
    if (e.target.closest('#gfUndo')) { undo(); return; }
    if (e.target.closest('#gfTheme')) {
      var light = document.documentElement.classList.toggle('theme-light');
      try { localStorage.setItem('stepsy-theme', light ? 'light' : 'dark'); } catch (err) {}
    }
  });
  document.addEventListener('change', function (e) {
    var s = e.target.closest('[data-do="sel"]');
    if (s) { S.sel[s.getAttribute('data-id')] = s.checked; render(); return; }
    if (e.target.id === 'gfAck') { render(); return; }
    if (e.target.id === 'gfGroup') { S.group = e.target.value; rebuild(); return; }
    if (e.target.id === 'gfLevel') { S.level = Number(e.target.value); rebuild(); return; }
  });
  rebuild();
})();
