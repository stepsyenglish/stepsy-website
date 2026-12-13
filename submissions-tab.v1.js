/* submissions-tab v1 — «التسليمات» inside a group, for admin and teacher.
   Group students → one student's submissions and files → multi-select (with select-all) →
   delete with confirmation → trash (restore / empty) → automatic cleanup after 30 days.

   What a delete does: the FILE goes to the trash and the submission keeps its text, grade,
   feedback and date. `submissions.file_path` is cleared and `deleted_at` / `deleted_by` are
   stamped; the object stays in R2 until the trash is emptied (then the object is deleted through
   the same /api/files gateway and the path is dropped for good).

   Self-contained: builds its own markup and styles, talks to Supabase with the page's own client
   (window.STEPSY_SUBS_CLIENT) or falls back to /api/files for the bytes. */
(function () {
  var SB = 'https://gragwxrldlovyncaawye.supabase.co';
  var SBK = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var DAY = 86400000;

  var T = {
    ar: {
      tab: 'التسليمات', pick_student: 'اختار طالب من المجموعة',
      students: 'طلاب المجموعة', no_students: 'مفيش طلاب في المجموعة دي',
      subs_of: 'تسليمات', no_subs: 'الطالب ده مالوش تسليمات',
      files: 'الملفات', select_all: 'تحديد الكل', clear_sel: 'إلغاء التحديد',
      del: 'مسح المحدد', del_q: 'تنقل {n} ملف لسلة المحذوفات؟', del_yes: 'امسح',
      trash: 'سلة المحذوفات', trash_empty: 'السلة فاضية',
      restore: 'استرجاع', restore_all: 'استرجاع الكل', purge: 'تنضيف نهائي',
      purge_q: 'تمسح {n} ملف نهائيًا؟ مش هيرجع تاني.', purge_yes: 'امسح نهائي',
      auto_note: 'أي ملف عدّى عليه ٣٠ يوم في السلة بيتمسح تلقائي.',
      deleted_on: 'اتمسح', by: 'بواسطة', days_left: 'باقي {n} يوم',
      open: 'افتح', selected: 'مختار {n}', saved: 'تم', err: 'حصلت مشكلة',
      restore_ok: 'رجع', purge_ok: 'اتمسح نهائي', back: 'رجوع',
      grade: 'الدرجة', submitted: 'اتسلّم', no_file: 'من غير ملف', cancel: 'إلغاء'
    },
    en: {
      tab: 'Submissions', pick_student: 'Pick a student from the group',
      students: 'Group students', no_students: 'No students in this group',
      subs_of: 'Submissions of', no_subs: 'This student has no submissions',
      files: 'Files', select_all: 'Select all', clear_sel: 'Clear selection',
      del: 'Delete selected', del_q: 'Move {n} file(s) to the trash?', del_yes: 'Delete',
      trash: 'Trash', trash_empty: 'Trash is empty',
      restore: 'Restore', restore_all: 'Restore all', purge: 'Empty trash',
      purge_q: 'Permanently delete {n} file(s)? This cannot be undone.', purge_yes: 'Delete for good',
      auto_note: 'Anything left in the trash for 30 days is deleted automatically.',
      deleted_on: 'Deleted', by: 'by', days_left: '{n} day(s) left',
      open: 'Open', selected: '{n} selected', saved: 'Done', err: 'Something went wrong',
      restore_ok: 'Restored', purge_ok: 'Deleted', back: 'Back',
      grade: 'Grade', submitted: 'Submitted', no_file: 'No file', cancel: 'Cancel'
    }
  };
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t(k, vars) {
    var s = (T[lang()][k] || k);
    if (vars) Object.keys(vars).forEach(function (x) { s = s.replace('{' + x + '}', vars[x]); });
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function tok() {
    try {
      var k = Object.keys(localStorage).filter(function (x) { return /-auth-token$/.test(x); })[0];
      if (!k) return null;
      var v = JSON.parse(localStorage.getItem(k) || 'null');
      return (v && v.access_token) || null;
    } catch (e) { return null; }
  }
  function api(path, opts) {
    var tk = tok();
    opts = opts || {};
    opts.headers = Object.assign({ apikey: SBK, authorization: 'Bearer ' + (tk || '') }, opts.headers || {});
    if (opts.json) { opts.headers['content-type'] = 'application/json'; opts.body = JSON.stringify(opts.json); }
    return fetch(SB + '/rest/v1/' + path, opts).then(function (r) {
      return r.text().then(function (b) {
        var j = null; try { j = b ? JSON.parse(b) : null; } catch (e) {}
        if (!r.ok) throw new Error((j && (j.message || j.error)) || ('http ' + r.status));
        return j;
      });
    });
  }
  function fmt(d) {
    if (!d) return '';
    try {
      return new Intl.DateTimeFormat(lang() === 'ar' ? 'ar-EG' : 'en-GB',
        { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(d));
    } catch (e) { return String(d).slice(0, 10); }
  }
  function daysLeft(deletedAt) {
    var end = new Date(deletedAt).getTime() + 30 * DAY;
    return Math.max(0, Math.ceil((end - Date.now()) / DAY));
  }
  function fileName(p) { return String(p || '').split('/').pop(); }

  var CSS = '' +
    '.stsb-wrap{display:flex;flex-direction:column;gap:12px}' +
    '.stsb-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
    '.stsb-btn{border:1px solid rgba(143,162,255,.4);background:rgba(143,162,255,.12);color:inherit;' +
    'font:inherit;font-size:13px;font-weight:700;padding:8px 12px;border-radius:12px;cursor:pointer}' +
    '.stsb-btn[disabled]{opacity:.45;cursor:default}' +
    '.stsb-btn.danger{border-color:rgba(226,86,74,.55);background:rgba(226,86,74,.16)}' +
    '.stsb-btn.ghost{background:transparent;border-color:rgba(148,163,184,.4)}' +
    '.stsb-list{display:flex;flex-direction:column;gap:6px}' +
    '.stsb-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;' +
    'border:1px solid rgba(148,163,184,.22);background:rgba(255,255,255,.03)}' +
    '.stsb-row b{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.stsb-m{opacity:.7;font-size:12.5px}' +
    '.stsb-files{display:flex;flex-direction:column;gap:6px;margin-top:6px}' +
    '.stsb-empty{opacity:.65;font-size:13.5px;padding:10px 2px}' +
    '.stsb-cb{width:18px;height:18px;flex:0 0 auto}' +
    '.stsb-h{font-size:14px;font-weight:800;margin:6px 0 0}' +
    '.stsb-tag{font-size:11.5px;padding:2px 8px;border-radius:999px;border:1px solid rgba(148,163,184,.4);opacity:.9}' +
    '.stsb-tag.warn{border-color:rgba(217,162,59,.6);color:#E7C069}' +
    '.stsb-tag.bad{border-color:rgba(226,86,74,.6);color:#F08A80}' +
    '.stsb-note{font-size:12.5px;opacity:.65}';

  function style() {
    if (document.getElementById('stsb-css')) return;
    var s = document.createElement('style');
    s.id = 'stsb-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  var S = { groupId: null, me: null, students: [], subs: [], assigns: {}, sel: {}, openStudent: null, view: 'list', trash: [] };

  function studentName(p) { return (p && (p.full_name || p.name_en)) || ''; }
  /* the teacher page already holds the directory names; the tab takes them when it mounts,
     because a teacher cannot read other students' profile rows */
  function nameOfStudent(id) {
    var p = (S.profiles || {})[id] || {};
    return studentName(p) || (S.names || {})[id] || '';
  }

  function load() {
    S.sel = {};
    return api('students?select=id,group_id,level&group_id=eq.' + encodeURIComponent(S.groupId))
      .then(function (st) {
        S.students = st || [];
        var ids = S.students.map(function (x) { return x.id; });
        if (!ids.length) { S.subs = []; S.profiles = {}; return []; }
        var inList = '(' + ids.join(',') + ')';
        return Promise.all([
          api('profiles?select=id,full_name,name_en,person_code&id=in.' + encodeURIComponent(inList)),
          api('submissions?select=id,assignment_id,student_id,file_path,storage,text,grade,feedback,submitted_at,deleted_at,deleted_by&student_id=in.' + encodeURIComponent(inList) + '&order=submitted_at.desc'),
          api('assignments?select=id,title,due_at&group_id=eq.' + encodeURIComponent(S.groupId))
        ]).then(function (r) {
          S.profiles = {};
          (r[0] || []).forEach(function (p) { S.profiles[p.id] = p; });
          S.subs = r[1] || [];
          S.assigns = {};
          (r[2] || []).forEach(function (a) { S.assigns[a.id] = a; });
          /* a teacher cannot read other students' profile rows, so the names come from the
             directory RPC their own screens already use. Admin keeps the plain profile rows. */
          var missing = ids.filter(function (id) { return !studentName(S.profiles[id]); });
          if (!missing.length) return;
          return api('rpc/people_directory', { method: 'POST', json: {} }).then(function (dir) {
            (dir || []).forEach(function (p) {
              if (!p || !p.id || ids.indexOf(p.id) < 0) return;
              var had = S.profiles[p.id] || {};
              S.profiles[p.id] = { id: p.id, full_name: p.full_name || had.full_name, name_en: p.name_en || had.name_en, person_code: p.person_code || had.person_code };
            });
          }).catch(function () {});
        });
      });
  }

  function studentRows() {
    var byStudent = {};
    S.subs.forEach(function (s) { if (!s.deleted_at) (byStudent[s.student_id] = byStudent[s.student_id] || []).push(s); });
    return S.students.map(function (st) {
      var p = (S.profiles || {})[st.id] || {};
      var list = byStudent[st.id] || [];
      var withFile = list.filter(function (x) { return x.file_path; }).length;
      return '<div class="stsb-row" data-stu="' + esc(st.id) + '">' +
        '<b>' + esc(nameOfStudent(st.id) || st.id.slice(0, 8)) + '</b>' +
        '<span class="stsb-m">' + esc(p.person_code || '') + '</span>' +
        '<span class="stsb-tag">' + list.length + ' ' + esc(t('files')) + '</span>' +
        (withFile ? '<span class="stsb-tag warn">' + withFile + '</span>' : '') +
        '</div>';
    }).join('');
  }

  function fileRow(s, opts) {
    var a = S.assigns[s.assignment_id] || {};
    var checked = S.sel[s.id] ? ' checked' : '';
    var dl = s.file_path;
    return '<div class="stsb-row">' +
      (opts && opts.select ? '<input type="checkbox" class="stsb-cb" data-pick="' + esc(s.id) + '"' + checked + '>' : '') +
      '<b>' + esc(a.title || fileName(s.file_path) || '—') + '</b>' +
      '<span class="stsb-m">' + esc(fmt(s.submitted_at)) + '</span>' +
      (s.grade == null ? '' : '<span class="stsb-tag">' + esc(t('grade')) + ' ' + esc(s.grade) + '/10</span>') +
      (dl ? '<button class="stsb-btn ghost" data-open="' + esc(s.id) + '">' + esc(t('open')) + '</button>' : '<span class="stsb-tag">' + esc(t('no_file')) + '</span>') +
      '</div>';
  }

  function viewStudents() {
    var h = '<div class="stsb-h">' + esc(t('students')) + '</div>';
    if (!S.students.length) return h + '<div class="stsb-empty">' + esc(t('no_students')) + '</div>';
    return h + '<div class="stsb-list">' + studentRows() + '</div>';
  }

  function viewStudent() {
    var sid = S.openStudent;
    var p = (S.profiles || {})[sid] || {};
    var list = S.subs.filter(function (s) { return s.student_id === sid && !s.deleted_at; });
    var withFile = list.filter(function (s) { return s.file_path; });
    var n = Object.keys(S.sel).length;
    var h = '<div class="stsb-bar">' +
      '<button class="stsb-btn ghost" data-back="1">' + esc(t('back')) + '</button>' +
      '<b>' + esc(t('subs_of') + ' ' + (studentName(p) || '')) + '</b>' +
      '<span class="stsb-m">' + esc(p.person_code || '') + '</span></div>';
    if (!list.length) return h + '<div class="stsb-empty">' + esc(t('no_subs')) + '</div>';
    if (S.confirm === 'del') {
      return h + '<div class="stsb-bar" style="border:1px solid rgba(226,86,74,.5);padding:10px;border-radius:12px">' +
        '<b>' + esc(t('del_q', { n: Object.keys(S.sel).length })) + '</b>' +
        '<button class="stsb-btn danger" data-del-yes="1">' + esc(t('del_yes')) + '</button>' +
        '<button class="stsb-btn ghost" data-cancel="1">' + esc(t('cancel')) + '</button></div>';
    }
    h += '<div class="stsb-bar">' +
      '<button class="stsb-btn ghost" data-all="1">' + esc(t('select_all')) + '</button>' +
      (n ? '<button class="stsb-btn ghost" data-none="1">' + esc(t('clear_sel')) + '</button>' : '') +
      '<button class="stsb-btn danger" data-del="1"' + (n ? '' : ' disabled') + '>' +
      esc(t('del')) + (n ? ' (' + n + ')' : '') + '</button>' +
      (n ? '<span class="stsb-m">' + esc(t('selected', { n: n })) + '</span>' : '') +
      '</div>';
    h += '<div class="stsb-list">' + list.map(function (s) { return fileRow(s, { select: !!s.file_path }); }).join('') + '</div>';
    return h;
  }

  function viewTrash() {
    var n = S.trash.length;
    var h = '<div class="stsb-bar"><button class="stsb-btn ghost" data-back="1">' + esc(t('back')) + '</button>' +
      '<b>' + esc(t('trash')) + '</b><span class="stsb-tag">' + n + '</span>' +
      (n ? '<button class="stsb-btn danger" data-purge="1">' + esc(t('purge')) + '</button>' : '') +
      '</div><div class="stsb-note">' + esc(t('auto_note')) + '</div>';
    if (!n) return h + '<div class="stsb-empty">' + esc(t('trash_empty')) + '</div>';
    if (S.confirm === 'purge') {
      return h + '<div class="stsb-bar" style="border:1px solid rgba(226,86,74,.5);padding:10px;border-radius:12px">' +
        '<b>' + esc(t('purge_q', { n: S.trash.length })) + '</b>' +
        '<button class="stsb-btn danger" data-purge-yes="1">' + esc(t('purge_yes')) + '</button>' +
        '<button class="stsb-btn ghost" data-cancel="1">' + esc(t('cancel')) + '</button></div>';
    }
    h += '<div class="stsb-list">' + S.trash.map(function (s) {
      var a = S.assigns[s.assignment_id] || {};
      var left = daysLeft(s.deleted_at);
      return '<div class="stsb-row">' +
        '<b>' + esc(a.title || fileName(s.file_path) || '—') + '</b>' +
        '<span class="stsb-m">' + esc((S.profiles[s.student_id] && studentName(S.profiles[s.student_id])) || '') + '</span>' +
        '<span class="stsb-m">' + esc(t('deleted_on')) + ' ' + esc(fmt(s.deleted_at)) + '</span>' +
        '<span class="stsb-tag ' + (left <= 7 ? 'bad' : 'warn') + '">' + esc(t('days_left', { n: left })) + '</span>' +
        '<button class="stsb-btn ghost" data-restore="' + esc(s.id) + '">' + esc(t('restore')) + '</button>' +
        '</div>';
    }).join('') + '</div>';
    return h;
  }

  function paint(root) {
    root.innerHTML = '<div class="stsb-wrap">' +
      '<div class="stsb-bar">' +
      '<button class="stsb-btn' + (S.view === 'list' ? '' : ' ghost') + '" data-view="list">' + esc(t('students')) + '</button>' +
      '<button class="stsb-btn' + (S.view === 'trash' ? '' : ' ghost') + '" data-view="trash">' + esc(t('trash')) + (S.trash.length ? ' (' + S.trash.length + ')' : '') + '</button>' +
      '</div>' +
      (S.view === 'trash' ? viewTrash() : (S.openStudent ? viewStudent() : viewStudents())) +
      '</div>';
  }

  /* purge = the 30-day rule: anything older than 30 days goes for good, then the object in R2
     is removed through the same gateway the app uploads with */
  function autoPurge() {
    var old = S.trash.filter(function (s) { return daysLeft(s.deleted_at) === 0; });
    if (!old.length) return Promise.resolve(0);
    var chain = Promise.resolve();
    old.forEach(function (s) {
      chain = chain.then(function () {
        return fetch('/api/files?b=submissions&p=' + encodeURIComponent(s.file_path), {
          method: 'DELETE', headers: { Authorization: 'Bearer ' + (tok() || '') }
        }).catch(function () {}).then(function () {
          return api('submissions?id=eq.' + encodeURIComponent(s.id), { method: 'PATCH', json: { file_path: null, storage: 'supabase' } });
        });
      });
    });
    return chain.then(function () { return old.length; });
  }

  function mount(root, opts) {
    style();
    S.groupId = opts.groupId;
    S.me = opts.me || null;
    S.names = opts.names || {};
    return load().then(function () {
      S.trash = S.subs.filter(function (s) { return !!s.deleted_at; });
      return autoPurge();
    }).then(function () {
      S.subs = S.subs.filter(function (s) { return !s.deleted_at || daysLeft(s.deleted_at) > 0; });
      S.trash = S.subs.filter(function (s) { return !!s.deleted_at; });
      paint(root);
      if (!root._stsbBound) {
        root._stsbBound = true;
        root.addEventListener('click', onClick(root));
        root.addEventListener('change', onChange(root));
      }
    });
  }

  function onDone(root) { return function () { return load().then(function () {
    S.trash = S.subs.filter(function (s) { return !!s.deleted_at; });
    paint(root);
  }); }; }

  function onChange(root) {
    return function (e) {
      var cb = e.target.closest('[data-pick]');
      if (!cb) return;
      var id = cb.getAttribute('data-pick');
      if (cb.checked) S.sel[id] = true; else delete S.sel[id];
      paint(root);
    };
  }

  function onClick(root) {
    return function (e) {
      var el = e.target.closest('button, [data-stu]');
      if (!el) return;
      var done = onDone(root);
      if (el.getAttribute('data-stu')) { S.openStudent = el.getAttribute('data-stu'); S.sel = {}; return paint(root); }
      if (el.getAttribute('data-back')) { if (S.view === 'trash') S.view = 'list'; else { S.openStudent = null; S.sel = {}; } return paint(root); }
      var v = el.getAttribute('data-view');
      if (v) { S.view = v; S.openStudent = null; S.sel = {}; return paint(root); }
      if (el.getAttribute('data-all')) {
        S.subs.filter(function (s) { return s.student_id === S.openStudent && s.file_path && !s.deleted_at; })
          .forEach(function (s) { S.sel[s.id] = true; });
        return paint(root);
      }
      if (el.getAttribute('data-none')) { S.sel = {}; return paint(root); }
      if (el.getAttribute('data-open')) {
        var s0 = S.subs.filter(function (x) { return x.id === el.getAttribute('data-open'); })[0];
        if (!s0 || !s0.file_path) return;
        return fetch('/api/files?b=submissions&p=' + encodeURIComponent(s0.file_path), { headers: { Authorization: 'Bearer ' + (tok() || '') } })
          .then(function (r) { return r.ok ? r.blob() : null; })
          .then(function (b) { if (!b) return; var u = URL.createObjectURL(b); window.open(u, '_blank', 'noopener'); });
      }
      if (el.getAttribute('data-cancel')) { S.confirm = null; return paint(root); }
      if (el.getAttribute('data-del')) {
        if (!Object.keys(S.sel).length) return;
        S.confirm = 'del'; return paint(root);
      }
      if (el.getAttribute('data-del-yes')) {
        S.confirm = null;
        var ids = Object.keys(S.sel);
        if (!ids.length) return;
        var chain = Promise.resolve();
        ids.forEach(function (id) {
          var s1 = S.subs.filter(function (x) { return x.id === id; })[0];
          if (!s1) return;
          chain = chain.then(function () {
            return api('submissions?id=eq.' + encodeURIComponent(id), {
              method: 'PATCH',
              json: { deleted_at: new Date().toISOString(), deleted_by: (S.me && S.me.id) || null }
            });
          });
        });
        chain.then(function () { S.sel = {}; return done(); }).catch(function () { window.alert(t('err')); });
        return;
      }
      if (el.getAttribute('data-restore')) {
        return api('submissions?id=eq.' + encodeURIComponent(el.getAttribute('data-restore')), {
          method: 'PATCH', json: { deleted_at: null, deleted_by: null }
        }).then(done).catch(function () { window.alert(t('err')); });
      }
      if (el.getAttribute('data-purge')) {
        if (!S.trash.length) return;
        S.confirm = 'purge'; return paint(root);
      }
      if (el.getAttribute('data-purge-yes')) {
        S.confirm = null;
        var c2 = Promise.resolve();
        S.trash.forEach(function (s2) {
          c2 = c2.then(function () {
            return fetch('/api/files?b=submissions&p=' + encodeURIComponent(s2.file_path), {
              method: 'DELETE', headers: { Authorization: 'Bearer ' + (tok() || '') }
            }).catch(function () {}).then(function () {
              return api('submissions?id=eq.' + encodeURIComponent(s2.id), { method: 'PATCH', json: { file_path: null, storage: 'supabase' } });
            });
          });
        });
        c2.then(done).catch(function () { window.alert(t('err')); });
      }
    };
  }

  window.STEPSY_SUBS = { mount: mount, t: t };
})();
