/* STEPSY — student portal, phase 1 (variant A) shell + dashboard.
   Loaded only by student.html, after portal-live. Teacher/admin pages do not load it.
   It builds the new layout around the existing portal: the legacy blocks stay alive
   inside the "المزيد" sheet, so nothing that exists today is lost. */
(function () {
  if (!/student/.test(location.pathname)) return;

  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
  var THEME_KEY = 'stepsy-theme';

  var LEVEL_FALLBACK = [
    { ar: 'التأسيس', en: 'Foundations' },
    { ar: 'التواصل اليومي', en: 'Everyday Communication' },
    { ar: 'التعبير عن نفسك', en: 'Expressing Yourself' },
    { ar: 'الثقة', en: 'Confidence' },
    { ar: 'الطلاقة', en: 'Fluency' },
    { ar: 'الإقناع', en: 'Persuasion' },
    { ar: 'الطلاقة المتقدمة', en: 'Advanced Fluency' },
    { ar: 'الاحتراف', en: 'Professional' },
    { ar: 'الإتقان', en: 'Mastery' }
  ];
  var ORD_AR = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
  var DAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  var S = {
    ar: {
      brand_sub: 'خد الخطوة الجاية',
      student: 'طالب', level: 'المستوى',
      nav_home: 'الرئيسية', nav_sched: 'جدولي', nav_hw: 'واجباتي', nav_prog: 'تقدمي',
      nav_group: 'مدرسي ومجموعتي', nav_more: 'المزيد',
      out: 'خروج', greet_m: 'صباح الخير', greet_e: 'مساء الخير',
      step_one: 'عندك خطوة واحدة مهمة النهاردة', step_n: 'عندك {n} خطوات مهمة النهاردة',
      step_none: 'مفيش حاجة متأخرة النهاردة', next_up: 'أقرب حاجة جاية {d}',
      next_k: 'الخطوة الجاية',
      next_hw_meta: 'المجموعة {g} · المستوى {l}',
      next_sess: 'حصة النهاردة', next_sess_meta: 'المجموعة {g} · {t}',
      next_none_h: 'مفيش خطوات مطلوبة دلوقتي',
      next_none_m: 'كل واجباتك مسلّمة. استعد للحصة الجاية.',
      btn_submit: 'سلّم الواجب', btn_details: 'شوف التفاصيل', btn_open: 'افتح',
      stat_prog: 'تقدمي', stat_att: 'حضوري', stat_late: 'واجبات متأخرة',
      level_of: 'المستوى {o} من ١٢', att_of: '{a} من {t}', att_none: 'مفيش حصص اتسجلت لسه',
      att_note: 'من {t} حصة', late_pri: 'الأولوية النهاردة', late_none: 'مفيش متأخر',
      tasks_h: 'مهامي', f_all: 'الكل', f_late: 'متأخر', f_today: 'النهاردة', f_soon: 'قادم',
      see_all: 'شوف الكل',
      st_overdue: 'متأخر', st_today: 'النهاردة', st_upcoming: 'قادم', st_done: 'تم',
      tasks_empty: 'مفيش مهام دلوقتي', tasks_empty_link: 'شوف مسار المستويات',
      levels_h: 'مسار المستويات', levels_note: 'المستوى {n} ({name}) شغال دلوقتي. اللي بعده يفتح لما تخلص مشروع آخر المستوى بتاعه.',
      levels_note_last: 'ده آخر مستوى في الكورس.',
      q_group: 'مدرسي ومجموعتي', q_req: 'طلباتي', q_cert: 'شهادتي', q_help: 'المساعدة',
      more_h: 'المزيد', more_close: 'إغلاق',
      due: 'الموعد: {d}', overdue_by: 'متأخر {n} يوم', due_today: 'المستحق النهاردة', no_group: 'لسه مش متسجل في مجموعة',
      grp: 'المجموعة {g}', lvl_short: 'المستوى {o}',
      notif_h: 'التنبيهات', notif_none: 'مفيش تنبيهات لسه', notif_mark: 'علّم الكل مقروء',
      notif_loading: 'بيحمّل…', nt_session_cancelled: 'اتلغت حصة', nt_session_postponed: 'حصتك اتأجلت', nt_other: 'تنبيه'
    },
    en: {
      brand_sub: 'TAKE THE NEXT STEP',
      student: 'Student', level: 'Level',
      nav_home: 'Home', nav_sched: 'My schedule', nav_hw: 'My homework', nav_prog: 'My progress',
      nav_group: 'My teacher and group', nav_more: 'More',
      out: 'Log out', greet_m: 'Good morning', greet_e: 'Good evening',
      step_one: 'One important step today', step_n: '{n} important steps today',
      step_none: 'Nothing overdue today', next_up: 'Next up {d}',
      next_k: 'Next step',
      next_hw_meta: 'Group {g} · Level {l}',
      next_sess: 'Session today', next_sess_meta: 'Group {g} · {t}',
      next_none_h: 'Nothing to do right now',
      next_none_m: 'All homework is submitted. Get ready for the next session.',
      btn_submit: 'Submit homework', btn_details: 'See details', btn_open: 'Open',
      stat_prog: 'My progress', stat_att: 'My attendance', stat_late: 'Overdue homework',
      level_of: 'Level {o} of 12', att_of: '{a} of {t}', att_none: 'No sessions recorded yet',
      att_note: 'of {t} sessions', late_pri: 'Today\'s priority', late_none: 'Nothing overdue',
      tasks_h: 'My tasks', f_all: 'All', f_late: 'Overdue', f_today: 'Today', f_soon: 'Upcoming',
      see_all: 'See all',
      st_overdue: 'Overdue', st_today: 'Today', st_upcoming: 'Upcoming', st_done: 'Done',
      tasks_empty: 'No tasks right now', tasks_empty_link: 'See the level path',
      levels_h: 'Level path', levels_note: 'Level {n} ({name}) is current. The next one opens when you finish its final project.',
      levels_note_last: 'This is the last level in the course.',
      q_group: 'My teacher and group', q_req: 'My requests', q_cert: 'My certificate', q_help: 'Help',
      more_h: 'More', more_close: 'Close',
      due: 'Due: {d}', overdue_by: '{n} days late', due_today: 'Due today', no_group: 'Not in a group yet',
      grp: 'Group {g}', lvl_short: 'Level {o}',
      notif_h: 'Notifications', notif_none: 'No notifications yet', notif_mark: 'Mark all read',
      notif_loading: 'Loading…', nt_session_cancelled: 'A session was cancelled', nt_session_postponed: 'Your session was moved', nt_other: 'Notification'
    }
  };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t(k, v) {
    var s = (S[lang()] && S[lang()][k]) || S.ar[k] || k;
    if (v) Object.keys(v).forEach(function (key) { s = s.replace('{' + key + '}', v[key]); });
    return s;
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayName(d) { return (lang() === 'en' ? DAYS_EN : DAYS_AR)[d.getDay()]; }
  function monthName(d) { return (lang() === 'en' ? MONTHS_EN : MONTHS_AR)[d.getMonth()]; }
  function hhmm(d) {
    var h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? (lang() === 'en' ? 'PM' : 'م') : (lang() === 'en' ? 'AM' : 'ص');
    var h12 = h % 12; if (!h12) h12 = 12;
    return h12 + ':' + pad(m) + ' ' + ap;
  }
  function dateStr(d) { return dayName(d) + ' ' + d.getDate() + ' ' + monthName(d); }
  function fullDT(d) { return dateStr(d) + ' · ' + hhmm(d); }
  function lvName(no) {
    var L = S.levels && S.levels[no - 1];
    if (L) return lang() === 'en' ? (L.en || L.ar) : (L.ar || L.en);
    var F = LEVEL_FALLBACK[no - 1];
    return F ? (lang() === 'en' ? F.en : F.ar) : '';
  }
  function lvOrd(no) {
    if (lang() === 'en') return String(no);
    return ORD_AR[no - 1] || String(no);
  }
  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

  /* ---------- boot ---------- */
  var sb = null, uid = null, tries = 0;

  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  function waitSdk(cb) {
    if (window.supabase && window.supabase.createClient) return cb();
    if (tries++ > 120) return;
    setTimeout(function () { waitSdk(cb); }, 250);
  }

  function start() {
    waitSdk(function () {
      if (sb) return;
      sb = window.supabase.createClient(SB_URL, SB_KEY);
      sb.auth.getSession().then(function (r) {
        var sess = r && r.data && r.data.session;
        if (!sess) return;               /* still on the login card */
        uid = sess.user.id;
        document.body.classList.add('pa1-boot');
        setTimeout(function () { document.body.classList.remove('pa1-boot'); }, 6000);
        load();
      }, function () { });
      sb.auth.onAuthStateChange(function (_e, sess) {
        if (!sess) {
          var r = document.querySelector('.pa1');
          if (r) { r.parentNode.removeChild(r); document.body.classList.remove('pa1'); }
          root = null; M = null; uid = null;
          return;
        }
        if (sess.user && sess.user.id !== uid) { uid = sess.user.id; load(); }
      });
    });
  }

  function q(p) { return p.then(function (r) { return (r && r.data) || null; }, function () { return null; }); }
  /* one bootstrap for the whole page: reuse the portal's cache instead of 9 separate reads */
  function bootP() { try { return (window.__studentBoot && window.__studentBoot()) || null; } catch (e) { return null; } }
  function pickOne(key, fb) {
    var p = bootP(); if (!p) return q(fb());
    return p.then(function (b) { if (b && b[key] !== undefined) { window.__bselHit = (window.__bselHit || 0) + 1; return (b[key] || [])[0] || null; } window.__bselMiss = (window.__bselMiss || 0) + 1; return q(fb()); }, function () { return q(fb()); });
  }
  function pickArr(key, fb) {
    var p = bootP(); if (!p) return q(fb());
    return p.then(function (b) { if (b && b[key] !== undefined) { window.__bselHit = (window.__bselHit || 0) + 1; return b[key] || []; } window.__bselMiss = (window.__bselMiss || 0) + 1; return q(fb()); }, function () { return q(fb()); });
  }

  function load() {
    Promise.all([
      pickOne('profile', function () { return sb.from('profiles').select('full_name,email').eq('id', uid).maybeSingle(); }),
      pickOne('students', function () { return sb.from('students').select('level,level_no,progress,group_id').eq('id', uid).maybeSingle(); }),
      pickOne('student_progress', function () { return sb.from('student_progress').select('level_no,held,total,remaining,attendance_pct').eq('student_id', uid).maybeSingle(); }),
      pickArr('levels', function () { return sb.from('levels').select('no,code,name_ar,name_en').order('no'); })
    ]).then(function (res) {
      var prof = res[0], st = res[1], pr = res[2], levels = res[3];
      if (levels && levels.length) {
        S.levels = levels.map(function (l) { return { no: l.no, ar: l.name_ar || l.code, en: l.name_en || l.code }; });
      }
      if (!st) { document.body.classList.remove('pa1-boot'); return; }
      var gid = st.group_id;
      var more = [
        gid ? pickOne('groups', function () { return sb.from('groups').select('id,name,schedule,teacher_id,days,start_time,duration_min').eq('id', gid).maybeSingle(); }) : Promise.resolve(null),
        gid ? pickArr('sessions', function () { return sb.from('sessions').select('id,starts_at,status,topic').eq('group_id', gid).order('starts_at'); }).then(function (a) { return (a || []).slice().sort(function (x, y) { return String(x.starts_at) < String(y.starts_at) ? -1 : 1; }); }) : Promise.resolve(null),
        pickArr('attendance', function () { return sb.from('attendance').select('status,session_id,sessions(held_on,starts_at,status)').eq('student_id', uid).limit(120); }),
        gid ? pickArr('assignments', function () { return sb.from('assignments').select('id,title,due_at,group_id').eq('group_id', gid).order('due_at', { ascending: true }); }) : Promise.resolve(null),
        pickArr('submissions', function () { return sb.from('submissions').select('assignment_id,submitted_at,graded_at').eq('student_id', uid); })
      ];
      Promise.all(more).then(function (r2) {
        render({
          prof: prof || {}, st: st, pr: pr || null,
          group: r2[0] || null, sessions: r2[1] || [], att: r2[2] || [],
          assigns: r2[3] || [], subs: r2[4] || []
        });
        loadNotifs();
      });
    });
  }

  /* ---------- model ---------- */
  function model(D) {
    var now = new Date();
    var curLv = (D.pr && D.pr.level_no) || D.st.level_no || D.st.level || 1;
    var pct = Math.max(0, Math.min(100, Number(D.st.progress || 0)));

    var subMap = {};
    (D.subs || []).forEach(function (s) { subMap[s.assignment_id] = s; });

    var tasks = (D.assigns || []).map(function (a) {
      var due = a.due_at ? new Date(a.due_at) : null;
      var sub = subMap[a.id];
      var status;
      if (sub) status = 'done';
      else if (due && due.getTime() < now.getTime()) status = 'overdue';
      else if (due && sameDay(due, now)) status = 'today';
      else status = 'upcoming';
      return { id: a.id, title: a.title || '', due: due, status: status };
    });
    tasks.sort(function (a, b) {
      var rank = { overdue: 0, today: 1, upcoming: 2, done: 3 };
      if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
      var at = a.due ? a.due.getTime() : 0, bt = b.due ? b.due.getTime() : 0;
      return a.status === 'overdue' ? at - bt : at - bt;
    });

    var held = (D.sessions || []).filter(function (s) {
      return s.starts_at && new Date(s.starts_at).getTime() < now.getTime() && s.status !== 'cancelled';
    });
    var attended = (D.att || []).filter(function (a) { return a.status === 'present' || a.status === 'late'; }).length;
    var attTotal = held.length;

    var nextSess = null;
    (D.sessions || []).forEach(function (s) {
      if (nextSess) return;
      if (!s.starts_at) return;
      if (s.status === 'cancelled') return;
      if (new Date(s.starts_at).getTime() > now.getTime() - 30 * 60000) nextSess = s;
    });

    var counts = { overdue: 0, today: 0, upcoming: 0 };
    tasks.forEach(function (x) { if (counts[x.status] != null) counts[x.status]++; });

    return {
      now: now, curLv: curLv, pct: pct, tasks: tasks, counts: counts,
      attended: attended, attTotal: attTotal, nextSess: nextSess,
      group: D.group, prof: D.prof, st: D.st
    };
  }

  /* ---------- icons ---------- */
  function ic(p) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  var IC = {
    home: ic('<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>'),
    cal: ic('<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
    pen: ic('<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14 6l4 4"/>'),
    chart: ic('<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>'),
    users: ic('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.6 6-5.6s6 2.3 6 5.6"/><path d="M16 5.2A3.2 3.2 0 0 1 16 11"/><path d="M17.5 20c0-2.4-.9-4.2-2.5-5.2"/>'),
    dots: ic('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'),
    bell: ic('<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
    sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>'),
    out: ic('<path d="M15 12H4"/><path d="M8 8l-4 4 4 4"/><path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/>'),
    doc: ic('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'),
    award: ic('<circle cx="12" cy="9" r="5"/><path d="M9 14l-1 7 4-2 4 2-1-7"/>'),
    help: ic('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1 1-1.1 1.8v.3"/><circle cx="12" cy="17" r=".8" fill="currentColor" stroke="none"/>'),
    close: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
    check: ic('<path d="M4 12.5l5 5 11-11"/>')
  };


  /* ---------- notifications ---------- */
  var notifRows = null;

  function notifTitle(k) {
    if (!k) return t('nt_other');
    var key = 'nt_' + k;
    return (S[lang()] && S[lang()][key]) ? t(key) : k;
  }

  function paintDot() {
    var d = document.getElementById('pa1BellN');
    if (!d) return;
    var n = (notifRows || []).filter(function (x) { return !x.read_at; }).length;
    if (n) { d.hidden = false; d.textContent = n > 9 ? '9+' : String(n); }
    else { d.hidden = true; }
  }

  function notifHtml() {
    if (notifRows === null) return '<p class="pa1-empty">' + esc(t('notif_loading')) + '</p>';
    if (!notifRows.length) return '<p class="pa1-empty">' + esc(t('notif_none')) + '</p>';
    var h = '<div class="pa1-nlist">';
    notifRows.forEach(function (n) {
      var d = n.created_at ? new Date(n.created_at) : null;
      h += '<div class="pa1-nrow' + (n.read_at ? '' : ' unread') + '">' +
        '<span class="pa1-ndot" aria-hidden="true"></span><div>' +
        '<b>' + esc(notifTitle(n.title)) + '</b>' +
        (n.body ? '<p>' + esc(n.body) + '</p>' : '') +
        (d && !isNaN(d.getTime()) ? '<small>' + esc(fullDT(d)) + '</small>' : '') +
        '</div></div>';
    });
    h += '</div>';
    var unread = notifRows.filter(function (n) { return !n.read_at; }).length;
    if (unread) h += '<div class="pa1-nfoot"><button class="pa1-btn sec" type="button" id="pa1NRead">' + esc(t('notif_mark')) + '</button></div>';
    return h;
  }

  function notifPanel() {
    var p = document.getElementById('pa1Notif');
    if (p) return p;
    p = el('<div class="pa1-more" id="pa1Notif">' +
      '<div class="pa1-scrim" data-pa1-nclose></div>' +
      '<div class="pa1-sheet" role="dialog" aria-modal="true" aria-label="' + esc(t('notif_h')) + '">' +
      '<div class="pa1-sheet-h"><h2>' + esc(t('notif_h')) + '</h2>' +
      '<button class="pa1-ic" type="button" data-pa1-nclose aria-label="' + esc(t('more_close')) + '">' + IC.close + '</button></div>' +
      '<div class="pa1-sheet-c" id="pa1NotifC"></div></div></div>');
    document.body.appendChild(p);
    p.addEventListener('click', function (e) {
      if (e.target.closest('[data-pa1-nclose]')) { closeNotifs(); return; }
      var b = e.target.closest('#pa1NRead');
      if (b) markRead(b);
    });
    return p;
  }

  function openNotifs() {
    var p = notifPanel();
    var c = document.getElementById('pa1NotifC');
    if (c) c.innerHTML = notifHtml();
    p.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    loadNotifs();
  }

  function closeNotifs() {
    var p = document.getElementById('pa1Notif');
    if (p) p.classList.remove('open');
    document.documentElement.style.overflow = '';
  }

  function loadNotifs() {
    if (!sb || !uid) return;
    sb.from('notifications').select('id,title,body,read_at,created_at')
      .order('created_at', { ascending: false }).limit(40)
      .then(function (r) {
        notifRows = (r && r.data) ? r.data : [];
        paintDot();
        var c = document.getElementById('pa1NotifC');
        if (c && document.getElementById('pa1Notif').classList.contains('open')) c.innerHTML = notifHtml();
      }, function () { notifRows = []; paintDot(); });
  }

  function markRead(btn) {
    var ids = (notifRows || []).filter(function (n) { return !n.read_at; }).map(function (n) { return n.id; });
    if (!ids.length) return;
    btn.disabled = true;
    sb.from('notifications').update({ read_at: new Date().toISOString() }).in('id', ids).then(function (r) {
      if (r && r.error) { btn.disabled = false; return; }
      var now = new Date().toISOString();
      notifRows.forEach(function (n) { if (ids.indexOf(n.id) >= 0) n.read_at = now; });
      paintDot();
      var c = document.getElementById('pa1NotifC');
      if (c) c.innerHTML = notifHtml();
    }, function () { btn.disabled = false; });
  }

  /* ---------- render ---------- */
  var root = null;

  function shell() {
    if (root) return root;
    root = el('<div class="pa1">' +
      '<aside class="pa1-side">' +
      '<div class="pa1-brand"><b>STEPSY</b><span>' + esc(t('brand_sub')) + '</span></div>' +
      '<div class="pa1-me"><span class="pa1-av" id="pa1Av">·</span><span><b id="pa1Name">·</b><small id="pa1Role">·</small></span></div>' +
      '<nav class="pa1-nav" id="pa1Nav"></nav>' +
      '<button class="pa1-out" type="button" id="pa1Out">' + IC.out + '<span>' + esc(t('out')) + '</span></button>' +
      '</aside>' +
      '<div class="pa1-main">' +
      '<header class="pa1-head"><div><h1 id="pa1Greet"></h1><p id="pa1Ctx"></p></div>' +
      '<div class="pa1-tools">' +
      '<button class="pa1-ic" type="button" id="pa1Bell" aria-label="notifications">' + IC.bell + '<span class="pa1-dot" id="pa1BellN" hidden>0</span></button>' +
      '<button class="pa1-ic" type="button" id="pa1Theme" aria-label="theme">' + IC.sun + '</button>' +
      '</div></header>' +
      '<div class="pa1-body" id="pa1Body"></div>' +
      '</div>' +
      '<nav class="pa1-bottom" id="pa1Bottom"></nav>' +
      '</div>');
    var wrap = document.querySelector('.pt-main .wrap');
    var live = document.getElementById('live');
    if (wrap && live && live.parentNode === wrap) wrap.insertBefore(root, live);
    else if (wrap) wrap.appendChild(root);
    else document.body.appendChild(root);
    document.body.classList.add('pa1');
    bind();
    return root;
  }

  function morePanel() {
    var m = document.getElementById('pa1More');
    if (m) return m;
    m = el('<div class="pa1-more" id="pa1More">' +
      '<div class="pa1-scrim" data-pa1-close></div>' +
      '<div class="pa1-sheet" role="dialog" aria-modal="true" aria-label="' + esc(t('more_h')) + '">' +
      '<div class="pa1-sheet-h"><h2>' + esc(t('more_h')) + '</h2>' +
      '<button class="pa1-ic" type="button" data-pa1-close aria-label="' + esc(t('more_close')) + '">' + IC.close + '</button></div>' +
      '<div class="pa1-sheet-c" id="pa1SheetC"></div>' +
      '</div></div>');
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      if (e.target.closest('[data-pa1-close]')) closeMore();
    });
    return m;
  }

  function openMore(label) {
    var m = morePanel();
    var live = document.getElementById('live');
    var box = document.getElementById('pa1SheetC');
    if (live && live.parentNode !== box) {
      box.appendChild(live);
      live.style.display = 'block';
    }
    m.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    if (label) {
      setTimeout(function () {
        var hs = box.querySelectorAll('.pt-sec-h, .pt-blk-h');
        for (var i = 0; i < hs.length; i++) {
          var txt = (hs[i].textContent || '').replace(/\s+/g, ' ').trim();
          if (txt.indexOf(label) === 0) { hs[i].scrollIntoView({ block: 'start' }); break; }
        }
      }, 80);
    }
  }
  function closeMore() {
    var m = document.getElementById('pa1More');
    if (m) m.classList.remove('open');
    document.documentElement.style.overflow = '';
    markActive('top');
  }

  function markActive(act) {
    var links = document.querySelectorAll('.pa1-bottom a[data-pa1], .pa1-nav a[data-pa1]');
    Array.prototype.forEach.call(links, function (x) { x.classList.toggle('on', x.getAttribute('data-pa1') === act); });
  }

  function bind() {
    document.getElementById('pa1Out').addEventListener('click', function () {
      var lo = document.getElementById('liveOut');
      if (lo) lo.click();
      else if (sb) sb.auth.signOut().then(function () { location.reload(); });
    });
    document.getElementById('pa1Theme').addEventListener('click', function () {
      var root2 = document.documentElement;
      var light = root2.classList.contains('theme-light');
      if (light) root2.classList.remove('theme-light'); else root2.classList.add('theme-light');
      try { localStorage.setItem(THEME_KEY, light ? 'dark' : 'light'); } catch (e) { }
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', light ? '#1B2340' : '#F4F6FC');
    });
    document.getElementById('pa1Bell').addEventListener('click', openNotifs);
  }

  function navHtml(M) {
    var items = [
      { k: 'nav_home', ic: IC.home, act: 'top' },
      { k: 'nav_sched', ic: IC.cal, act: 'sched' },
      { k: 'nav_hw', ic: IC.pen, act: 'hw', badge: M.counts.overdue },
      { k: 'nav_prog', ic: IC.chart, act: 'prog' },
      { k: 'nav_group', ic: IC.users, act: 'group' },
      { k: 'nav_more', ic: IC.dots, act: 'more' }
    ];
    return items.map(function (x) {
      return '<a href="#" data-pa1="' + x.act + '"' + (x.act === 'top' ? ' class="on"' : '') + '>' + x.ic +
        '<span>' + esc(t(x.k)) + '</span>' +
        (x.badge ? '<span class="pa1-badge">' + x.badge + '</span>' : '') + '</a>';
    }).join('');
  }

  function bottomHtml(M) {
    var items = [
      { k: 'nav_home', ic: IC.home, act: 'top' },
      { k: 'nav_sched', ic: IC.cal, act: 'sched' },
      { k: 'nav_hw', ic: IC.pen, act: 'hw' },
      { k: 'nav_prog', ic: IC.chart, act: 'prog' },
      { k: 'nav_more', ic: IC.dots, act: 'more' }
    ];
    return items.map(function (x) {
      return '<a href="#" data-pa1="' + x.act + '"' + (x.act === 'top' ? ' class="on"' : '') + '>' + x.ic + '<span>' + esc(t(x.k)) + '</span></a>';
    }).join('');
  }

  function taskRow(x) {
    var meta = '';
    if (x.due) meta = t('due', { d: fullDT(x.due) });
    var action = x.status === 'done' ? t('st_done') : (x.status === 'overdue' ? t('btn_submit') : t('btn_open'));
    return '<div class="pa1-task">' +
      '<div class="pa1-t"><b>' + esc(x.title) + '</b>' + (meta ? '<small>' + esc(meta) + '</small>' : '') + '</div>' +
      '<span class="pa1-chip ' + x.status + '">' + esc(t('st_' + x.status)) + '</span>' +
      (x.status === 'done' ? '' : '<button class="pa1-act" type="button" data-pa1="hw">' + esc(action) + '</button>') +
      '</div>';
  }

  function bodyHtml(M) {
    var h = '';

    /* next step */
    var overdue = M.tasks.filter(function (x) { return x.status === 'overdue'; });
    var todayT = M.tasks.filter(function (x) { return x.status === 'today'; });
    var soon = M.tasks.filter(function (x) { return x.status === 'upcoming'; });
    var gname = M.group && M.group.name ? M.group.name : '';
    var metaBase = gname ? t('next_hw_meta', { g: gname, l: lvOrd(M.curLv) }) : t('lvl_short', { o: lvOrd(M.curLv) });

    var pick = overdue[0] || todayT[0] || soon[0] || null;
    var sessLine = '';
    if (M.nextSess && M.nextSess.starts_at) {
      var sd = new Date(M.nextSess.starts_at);
      if (sameDay(sd, M.now)) {
        sessLine = '<p class="pa1-sess">' + IC.cal + '<span><b>' + esc(t('next_sess')) + '</b> ' + esc(hhmm(sd)) +
          (M.nextSess.topic ? ' · ' + esc(M.nextSess.topic) : '') + (gname ? ' · ' + esc(gname) : '') + '</span></p>';
      }
    }

    h += '<section class="pa1-card pa1-next">' +
      '<p class="pa1-k">' + IC.check + esc(t('next_k')) + '</p>';
    if (pick) {
      var dueTxt = '';
      if (pick.due) {
        if (pick.status === 'overdue') {
          var days = Math.max(1, Math.round((M.now - pick.due) / 86400000));
          dueTxt = t('overdue_by', { n: days });
        } else if (pick.status === 'today') dueTxt = t('due_today');
        else dueTxt = t('due', { d: fullDT(pick.due) });
      }
      h += '<h2>' + esc(pick.title) + '</h2>' +
        '<p class="pa1-meta">' + esc(metaBase) + (dueTxt ? ' · ' + esc(dueTxt) : '') + '</p>' +
        sessLine +
        '<div class="pa1-btns">' +
        '<button class="pa1-btn pri" type="button" data-pa1="hw">' + esc(t('btn_submit')) + '</button>' +
        '<button class="pa1-btn sec" type="button" data-pa1="hw">' + esc(t('btn_details')) + '</button>' +
        '</div>';
    } else {
      h += '<h2>' + esc(t('next_none_h')) + '</h2><p class="pa1-meta">' + esc(t('next_none_m')) + '</p>' + sessLine +
        (M.nextSess ? '' : '');
    }
    h += '</section>';

    /* stats */
    h += '<section class="pa1-stats">' +
      '<div class="pa1-card pa1-stat"><span class="pa1-k">' + esc(t('stat_prog')) + '</span>' +
      '<p class="pa1-v">' + M.pct + '%</p><div class="pa1-bar"><i style="width:' + M.pct + '%"></i></div>' +
      '<p class="pa1-note">' + esc(t('level_of', { o: lvOrd(M.curLv) })) + '</p></div>' +
      '<div class="pa1-card pa1-stat"><span class="pa1-k">' + esc(t('stat_att')) + '</span>' +
      '<p class="pa1-v">' + esc(t('att_of', { a: M.attended, t: M.attTotal })) + '</p>' +
      '<p class="pa1-note">' + (M.attTotal ? esc(t('att_note', { t: M.attTotal })) : esc(t('att_none'))) + '</p></div>' +
      '<div class="pa1-card pa1-stat"><span class="pa1-k">' + esc(t('stat_late')) + '</span>' +
      '<p class="pa1-v">' + M.counts.overdue + '</p>' +
      '<p class="pa1-note">' + esc(M.counts.overdue ? t('late_pri') : t('late_none')) + '</p></div>' +
      '</section>';

    /* tasks */
    h += '<section class="pa1-card pa1-tasks">' +
      '<div class="pa1-sec-h"><h2>' + esc(t('tasks_h')) + '</h2>' +
      '<div class="pa1-seg" id="pa1Seg">' +
      ['all', 'overdue', 'today', 'upcoming'].map(function (f) {
        var lbl = f === 'all' ? t('f_all') : (f === 'overdue' ? t('f_late') : (f === 'today' ? t('f_today') : t('f_soon')));
        var n = f === 'all' ? M.tasks.filter(function (x) { return x.status !== 'done'; }).length : M.counts[f];
        return '<button type="button" data-f="' + f + '"' + (f === 'all' ? ' class="on"' : '') + '>' + esc(lbl) + (n ? ' ' + n : '') + '</button>';
      }).join('') + '</div></div>' +
      '<div class="pa1-list" id="pa1List"></div>' +
      '</section>';

    /* levels */
    var path = '';
    for (var i = 1; i <= 9; i++) {
      var st = i < M.curLv ? 'done' : (i === M.curLv ? 'now' : '');
      path += '<div class="pa1-lv ' + st + '"><i>' + i + '</i><span>' + esc(lvName(i)) + '</span></div>';
    }
    h += '<section class="pa1-card pa1-levels">' +
      '<div class="pa1-sec-h"><h2>' + esc(t('levels_h')) + '</h2></div>' +
      '<div class="pa1-path">' + path + '</div>' +
      '<p class="pa1-path-note">' + esc(M.curLv >= 9 ? t('levels_note_last') : t('levels_note', { n: lvOrd(M.curLv), name: lvName(M.curLv) })) + '</p>' +
      '</section>';

    /* quick links */
    h += '<section class="pa1-quick">' +
      '<button class="pa1-q" type="button" data-pa1="group">' + IC.users + '<span>' + esc(t('q_group')) + '</span></button>' +
      '<button class="pa1-q" type="button" data-pa1="more">' + IC.doc + '<span>' + esc(t('q_req')) + '</span></button>' +
      '<button class="pa1-q" type="button" data-pa1="prog">' + IC.award + '<span>' + esc(t('q_cert')) + '</span></button>' +
      '<a class="pa1-q" href="' + WA + '" target="_blank" rel="noopener">' + IC.help + '<span>' + esc(t('q_help')) + '</span></a>' +
      '</section>';

    return h;
  }

  var M = null, filter = 'all';

  function drawList() {
    var box = document.getElementById('pa1List');
    if (!box || !M) return;
    var list = M.tasks.filter(function (x) {
      if (filter === 'all') return x.status !== 'done';
      return x.status === filter;
    });
    if (!list.length) {
      box.innerHTML = '<p class="pa1-empty">' + esc(t('tasks_empty')) + ' · <a href="#" data-pa1="prog">' + esc(t('tasks_empty_link')) + '</a></p>';
      return;
    }
    box.innerHTML = list.slice(0, 12).map(taskRow).join('');
  }

  function render(D) {
    M = model(D);
    shell();
    document.body.classList.remove('pa1-boot');

    var name = (D.prof.full_name || D.prof.email || '').trim();
    var first = name.split(/\s+/)[0] || name;
    document.getElementById('pa1Name').textContent = name;
    document.getElementById('pa1Av').textContent = (name[0] || '·').toUpperCase();
    document.getElementById('pa1Role').textContent = t('student') + ' · ' + t('level') + ' ' + lvOrd(M.curLv);

    var hour = M.now.getHours();
    document.getElementById('pa1Greet').textContent = (hour < 12 ? t('greet_m') : t('greet_e')) + ' ' + first;

    var steps = M.counts.overdue + M.counts.today;
    var line;
    if (steps) line = (steps === 1 ? t('step_one') : t('step_n', { n: steps }));
    else {
      var soonT = M.tasks.filter(function (x) { return x.status === 'upcoming'; })[0];
      line = soonT && soonT.due ? t('next_up', { d: fullDT(soonT.due) }) : t('step_none');
    }
    var ctx = dateStr(M.now) + ' · ' + line;
    document.getElementById('pa1Ctx').textContent = ctx;

    document.getElementById('pa1Nav').innerHTML = navHtml(M);
    document.getElementById('pa1Bottom').innerHTML = bottomHtml(M);
    document.getElementById('pa1Body').innerHTML = bodyHtml(M);

    paintDot();

    drawList();

    document.getElementById('pa1Seg').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]');
      if (!b) return;
      filter = b.dataset.f;
      Array.prototype.forEach.call(this.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
      drawList();
    });
  }

  /* one delegated handler for every nav / action inside the shell */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-pa1]');
    if (!a) return;
    e.preventDefault();
    var act = a.dataset.pa1;
    var label = null;
    if (act === 'hw') label = lang() === 'en' ? 'My homework' : 'واجباتي';
    if (act === 'sched') label = lang() === 'en' ? 'My schedule' : 'جدولي';
    if (act === 'prog') label = lang() === 'en' ? 'My progress' : 'تقدمي';
    if (act === 'group') label = lang() === 'en' ? 'My teacher and group' : 'مدرسي ومجموعتي';
    markActive(act);
    if (act === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    openMore(label);
  });

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMore(); closeNotifs(); } });

  ready(start);

  /* the language button reloads the page (portal.v6.js), so only the theme needs a live repaint */
  try {
    new MutationObserver(function () {
      if (M) { var b = document.getElementById('pa1Body'); if (b) b.innerHTML = bodyHtml(M); drawList(); }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  } catch (e) { }
})();
