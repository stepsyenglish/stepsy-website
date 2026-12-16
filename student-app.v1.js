/* STEPSY — student home v1.
   Own file for the student page only (student.html). It does not touch portal-live.js,
   so the teacher and admin pages are unaffected.
   It builds five simple screens (الرئيسية / واجباتي / جدولي / تقدمي / حسابي) around the
   portal blocks that already exist, and puts one clear next step at the top. */
(function () {
  if (!/student/.test(location.pathname)) return;

  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';

  /* One Supabase client for the whole page. portal-live.js builds its own client and
     this file used to build a second one; two GoTrueClient instances sharing one storage
     key log a "Multiple GoTrueClient instances" warning and can race on sign-in/sign-out.
     Wrap createClient so every caller asking for the same url+key gets the same instance. */
  var SBX = (function () {
    var made = {}, cur = null;
    function wrap(lib) {
      if (!lib || typeof lib.createClient !== 'function' || lib.createClient.__sxShared) return lib;
      var orig = lib.createClient;
      var fn = function (url, key) {
        var k = String(url) + '|' + String(key);
        if (!made[k]) made[k] = orig.apply(lib, arguments);
        return made[k];
      };
      fn.__sxShared = 1;
      try { lib.createClient = fn; } catch (e) {}
      return lib;
    }
    if (window.supabase) { cur = wrap(window.supabase); }
    else {
      /* the SDK is injected later by portal-live.js; catch the global as it lands */
      try {
        Object.defineProperty(window, 'supabase', {
          configurable: true,
          get: function () { return cur; },
          set: function (v) { cur = wrap(v); }
        });
      } catch (e) {}
    }
    return {
      adopt: function () { if (window.supabase) cur = wrap(window.supabase); return cur; },
      ready: function () { return !!(cur && typeof cur.createClient === 'function'); },
      get: function (url, key) { return cur ? cur.createClient(url, key) : null; }
    };
  })();
  var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
  var LANG_KEY = 'stepsy-lang';
  var THEME_KEY = 'stepsy-theme';

  var S = {
    ar: {
      nav_home: 'الرئيسية', nav_hw: 'واجباتي', nav_sched: 'جدولي', nav_prog: 'تقدمي', nav_me: 'حسابي',
      role: 'طالب', level: 'المستوى', greet_m: 'صباح الخير', greet_e: 'مساء الخير',
      bn_late_k: 'واجب متأخر', bn_today_k: 'واجب مستحق النهاردة', bn_session_k: 'حصتك النهاردة', bn_calm_k: 'كل حاجة تمام',
      bn_late_sub: 'فات معاده، سلّمه في أسرع وقت',
      bn_today_sub: 'الموعد النهاردة {t}',
      bn_calm: 'مفيش حاجة مطلوبة منك النهاردة',
      bn_calm_sub: 'أقرب واجب: {d}',
      bn_calm_sub2: 'استعد لحصتك الجاية',
      btn_submit: 'سلّم الواجب', btn_reup: 'ارفع الواجب تاني', btn_sched: 'شوف الجدول', btn_open: 'افتح',
      bn_back_k: 'واجب رجع لك', bn_back_sub: 'الواجب رجع من التصحيح ومحتاج ترفعه تاني.', bn_back_reason: 'رجع من التصحيح: {r}. محتاج ترفعه تاني.',
      c_session: 'حصتك الجاية', c_session_none: 'مفيش حصة مسجّلة',
      c_session_sched: 'جدولك: {s}',
      c_prog: 'تقدمك', c_prog_note: 'المستوى {o} من ١٢',
      tasks_h: 'مهامي', tasks_none: 'مفيش واجبات مطلوبة منك',
      st_late: 'متأخر', st_today: 'النهاردة', st_soon: 'قادم', st_done: 'اتسلّم',
      notif_h: 'التنبيهات', notif_none: 'مفيش تنبيهات', notif_mark: 'علّم الكل مقروء', close: 'إغلاق',
      out: 'خروج',
      due: 'الموعد: {d}',
      lang_btn: 'EN', theme_t: 'الوضع الفاتح/الغامق'
    },
    en: {
      nav_home: 'Home', nav_hw: 'Homework', nav_sched: 'Schedule', nav_prog: 'Progress', nav_me: 'Account',
      role: 'Student', level: 'Level', greet_m: 'Good morning', greet_e: 'Good evening',
      bn_late_k: 'Homework late', bn_today_k: 'Due today', bn_session_k: 'Your session today', bn_calm_k: 'All clear',
      bn_late_sub: 'The due date has passed, submit it as soon as you can',
      bn_today_sub: 'Due today at {t}',
      bn_calm: 'Nothing is due today',
      bn_calm_sub: 'Next homework: {d}',
      bn_calm_sub2: 'Get ready for your next session',
      btn_submit: 'Submit homework', btn_reup: 'Upload it again', btn_sched: 'See schedule', btn_open: 'Open',
      bn_back_k: 'Homework returned', bn_back_sub: 'This homework came back from grading and needs uploading again.', bn_back_reason: 'Returned from grading: {r}. Please upload it again.',
      c_session: 'Next session', c_session_none: 'No session recorded yet',
      c_session_sched: 'Your schedule: {s}',
      c_prog: 'Your progress', c_prog_note: 'Level {o} of 12',
      tasks_h: 'My tasks', tasks_none: 'No homework to do',
      st_late: 'Late', st_today: 'Today', st_soon: 'Upcoming', st_done: 'Submitted',
      notif_h: 'Notifications', notif_none: 'No notifications', notif_mark: 'Mark all as read', close: 'Close',
      out: 'Log out',
      due: 'Due: {d}',
      lang_btn: 'عربي', theme_t: 'Light / dark'
    }
  };

  var DAYS = {
    ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };
  var MONTHS = {
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  var ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
  var LEVEL_FALLBACK = ['التأسيس', 'التواصل اليومي', 'التعبير عن نفسك', 'الثقة', 'الطلاقة', 'الإقناع', 'الطلاقة المتقدمة', 'الاحتراف', 'الإتقان'];
  var LEVEL_FALLBACK_EN = ['Foundations', 'Everyday Communication', 'Expressing Yourself', 'Confidence', 'Fluency', 'Persuasion', 'Advanced Fluency', 'Professional', 'Mastery'];

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t(k, v) {
    var s = (S[lang()] && S[lang()][k]) || S.ar[k] || k;
    if (v) Object.keys(v).forEach(function (key) { s = s.split('{' + key + '}').join(v[key]); });
    return s;
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  /* dates arrive as Date objects, ISO strings or plain text depending on the field, so
     never assume a Date: a bare "18:00" must not break a whole screen */
  function asDate(d) {
    if (d instanceof Date) return isNaN(d.getTime()) ? null : d;
    if (typeof d === 'number') { var n = new Date(d); return isNaN(n.getTime()) ? null : n; }
    if (typeof d === 'string' && d.trim()) { var p = new Date(d.trim()); return isNaN(p.getTime()) ? null : p; }
    return null;
  }
  function dateStr(d) { var x = asDate(d); return x ? DAYS[lang()][x.getDay()] + ' ' + x.getDate() + ' ' + MONTHS[lang()][x.getMonth()] : ''; }
  function hhmm(d) {
    var x = asDate(d); if (!x) return '';
    var h = x.getHours(), m = x.getMinutes();
    var ap = h >= 12 ? (lang() === 'en' ? 'PM' : 'م') : (lang() === 'en' ? 'AM' : 'ص');
    var h12 = h % 12; if (!h12) h12 = 12;
    return h12 + ':' + pad(m) + ' ' + ap;
  }
  function fullDT(d) {
    var x = asDate(d);
    if (!x) return typeof d === 'string' ? d.trim() : '';
    return dateStr(x) + ' · ' + hhmm(x);
  }
  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function lvOrd(n) { return lang() === 'en' ? String(n) : (ORD[n - 1] || String(n)); }

  var levels = null;
  function lvName(n) {
    if (levels && levels[n - 1]) return lang() === 'en' ? (levels[n - 1].en || levels[n - 1].ar) : (levels[n - 1].ar || levels[n - 1].en);
    return lang() === 'en' ? LEVEL_FALLBACK_EN[n - 1] : LEVEL_FALLBACK[n - 1];
  }

  /* ---------- icons ---------- */
  function ic(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var IC = {
    home: ic('<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>'),
    pen: ic('<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14 6l4 4"/>'),
    cal: ic('<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
    chart: ic('<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>'),
    user: ic('<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>'),
    bell: ic('<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
    sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>'),
    out: ic('<path d="M15 12H4"/><path d="M8 8l-4 4 4 4"/><path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/>'),
    check: ic('<path d="M4 12.5l5 5 11-11"/>'),
    close: ic('<path d="M6 6l12 12M18 6L6 18"/>')
  };

  /* ---------- state ---------- */
  var sb = null, uid = null, D = null, root = null;

  function q(p) { return p.then(function (r) { return (r && r.data) || null; }, function () { return null; }); }

  /* ---------- shell ---------- */
  function navItems() {
    return [
      { v: 'home', k: 'nav_home', i: IC.home },
      { v: 'hw', k: 'nav_hw', i: IC.pen },
      { v: 'sched', k: 'nav_sched', i: IC.cal },
      { v: 'prog', k: 'nav_prog', i: IC.chart },
      { v: 'me', k: 'nav_me', i: IC.user }
    ];
  }

  function navHtml() {
    return navItems().map(function (x) {
      return '<button type="button" data-go="' + x.v + '"' + (x.v === 'home' ? ' class="on"' : '') + '>' + x.i + '<span>' + esc(t(x.k)) + '</span></button>';
    }).join('');
  }

  function buildShell() {
    if (root) return root;
    var nav = navHtml();

    root = el('<div class="sx">' +
      '<nav class="sx-nav" id="sxNav" aria-label="' + esc(t('nav_home')) + '">' + nav + '</nav>' +
      '<main class="sx-main" id="sxMain">' +
        '<section class="sx-screen on" data-view="home" id="sxHome">' +
          '<div id="sxHomeTop"></div><div class="sx-embed" data-embed="home"></div></section>' +
        '<section class="sx-screen" data-view="hw"><div class="sx-embed" data-embed="hw"></div></section>' +
        '<section class="sx-screen" data-view="sched"><div class="sx-embed" data-embed="sched"></div></section>' +
        '<section class="sx-screen" data-view="prog"><div class="sx-embed" data-embed="prog"></div></section>' +
        '<section class="sx-screen" data-view="me"><div class="sx-embed" data-embed="me"></div>' +
          '<div class="sx-outwrap"><button class="sx-btn sec" type="button" id="sxOut">' + IC.out + '<span>' + esc(t('out')) + '</span></button></div>' +
        '</section>' +
      '</main>' +
      '</div>');

    /* keep the shell outside .wrap: portal-live hides every .wrap child up to the footer */
    var main = document.querySelector('.pt-main');
    if (main) main.appendChild(root);
    else document.body.appendChild(root);

    document.body.classList.add('sx-ready');

    root.querySelector('#sxNav').addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]');
      if (b) go(b.getAttribute('data-go'));
    });
    root.addEventListener('click', function (e) {
      if (e.target.closest('#sxBell')) { openNotifs(); return; }
      var b = e.target.closest('[data-go]');
      if (b && !b.closest('#sxNav')) go(b.getAttribute('data-go'));
      var hw = e.target.closest('[data-hw]');
      if (hw) openHomework(hw.getAttribute('data-hw'));
    });
    var startView = (location.hash || '').replace('#', '');
    if (VIEWS.indexOf(startView) >= 0) setTimeout(function () { go(startView); }, 0);

    root.querySelector('#sxOut').addEventListener('click', function () {
      var lo = document.getElementById('liveOut');
      if (lo) lo.click();
      else if (sb) sb.auth.signOut().then(function () { location.reload(); });
    });
    return root;
  }

  var VIEWS = ['home', 'hw', 'sched', 'prog', 'me'];

  function go(v) {
    if (VIEWS.indexOf(v) < 0) v = 'home';
    try { history.replaceState(null, '', location.pathname + location.search + (v === 'home' ? '' : '#' + v)); } catch (e) { }
    Array.prototype.forEach.call(root.querySelectorAll('.sx-screen'), function (s) {
      s.classList.toggle('on', s.getAttribute('data-view') === v);
    });
    Array.prototype.forEach.call(root.querySelectorAll('#sxNav [data-go]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-go') === v);
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
    distribute();
  }

  /* ---------- move the existing portal blocks into their screen ---------- */
  var BYBLK = { 'student:s1:0': 'sched', 'student:s1:2': 'sched', 'student:s1:3': 'hw', 'student:s1:1': 'prog', 'student:s1:4': 'me', 'student:s1:5': 'me', 'student:s1:6': 'me' };
  var BYLABEL = {
    'تقييمي': 'prog', 'شهادتي': 'prog', 'مشروع المستوى': 'prog',
    'الدفع': 'me', 'طلباتي': 'me', 'مدرسي ومجموعتي': 'me', 'المساعدة': 'me',
    'الإعلانات': 'home'
  };

  function distribute() {
    if (!root) return;
    var live = document.getElementById('live');
    if (!live) return;
    Array.prototype.forEach.call(live.querySelectorAll('.pt-blk'), function (b) {
      var key = b.getAttribute('data-blk') || '';
      if (key === 'student:0' || !key) return;         /* the old wrapper block stays where it is */
      if (root.contains(b)) return;
      var target = BYBLK[key];
      if (!target) {
        var l = b.querySelector('.pt-blk-h .pt-blk-l');
        var label = l ? l.textContent.replace(/\s+/g, ' ').trim() : '';
        target = BYLABEL[label] || 'me';
      }
      var host = root.querySelector('[data-embed="' + target + '"]') || root.querySelector('[data-embed="me"]');
      if (!host) return;
      var fb = host.querySelector('.sx-fb');
      if (fb) fb.parentNode.removeChild(fb);
      /* an empty announcements box is noise on the home screen */
      if (target === 'home') {
        var bt = (b.querySelector('.pt-blk-b') || b).textContent.replace(/\s+/g, ' ').trim();
        if (!bt || /مفيش بيانات|لا توجد|No data|No announcements/i.test(bt)) { b.style.display = 'none'; return; }
      }
      b.setAttribute('data-open', '1');
      var body = b.querySelector('.pt-blk-b');
      if (body) body.style.display = 'block';
      host.appendChild(b);
    });
  }

  /* ---------- fallback content: a screen is never blank ---------- */
  function fillEmpty() {
    try { fillEmptyInner(); } catch (e) { }
  }
  function fillEmptyInner() {
    if (!root || !D) return;
    function host(v) { return root.querySelector('[data-embed="' + v + '"]'); }
    function blank(el) { return !el || el.textContent.replace(/\s+/g, '').length === 0; }
    function taskRow(x) {
      return '<div class="sx-task"><div class="sx-task-t"><b>' + esc(x.title) + '</b>' +
        (x.due ? '<small>' + esc(t('due', { d: fullDT(x.due) })) + '</small>' : '') + '</div>' +
        '<span class="sx-chip ' + x.status + '">' + esc(t('st_' + x.status)) + '</span>' +
        (x.status === 'done' ? '' : '<button class="sx-act" type="button" data-hw="' + esc(x.id) + '">' + esc(t('btn_open')) + '</button>') +
        '</div>';
    }
    var hw = host('hw');
    if (blank(hw)) {
      var list = D.tasks.filter(function (x) { return x.status !== 'done'; });
      var h = '<div class="sx-fb"><section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('nav_hw')) + '</h2></div>';
      if (!list.length) h += '<p class="sx-empty">' + esc(t('tasks_none')) + '</p>';
      list.forEach(function (x) { h += taskRow(x); });
      hw.innerHTML = h + '</section></div>';
    }
    var sc = host('sched');
    if (blank(sc)) {
      var h2 = '<div class="sx-fb"><section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('nav_sched')) + '</h2></div>';
      var when = D.nextSess ? fullDT(D.nextSess.starts_at) : '';
      if (!when && D.group) when = D.group.schedule || D.group.start_time || '';
      if (D.nextSess && (D.nextSess.starts_at || D.nextSess.topic || when)) {
        h2 += '<div class="sx-task"><div class="sx-task-t"><b>' + esc(D.nextSess.topic || t('c_session')) + '</b>' +
          (when ? '<small>' + esc(when) + '</small>' : '') + '</div></div>';
      } else if (when) {
        h2 += '<div class="sx-task"><div class="sx-task-t"><b>' + esc(t('c_session')) + '</b><small>' + esc(when) + '</small></div></div>';
      } else {
        h2 += '<p class="sx-empty">' + esc(t('c_session_none')) + '</p>';
      }
      sc.innerHTML = h2 + '</section></div>';
    }
    var pg = host('prog');
    if (blank(pg)) {
      pg.innerHTML = '<div class="sx-fb"><section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('c_prog')) + '</h2></div>' +
        '<div class="sx-task"><div class="sx-task-t"><b>' + D.pct + '%</b><small>' + esc(t('c_prog_note', { o: lvOrd(D.curLv) })) + '</small></div></div>' +
        '<span class="sx-bar"><i style="width:' + D.pct + '%"></i></span></section></div>';
    }
    /* the English portal keeps its sections inside one wrapper block: keep them reachable */
    if (lang() === 'en') {
      var wrap = null;
      Array.prototype.forEach.call(document.querySelectorAll('#live .pt-blk'), function (b) {
        if (b.getAttribute('data-blk') === 'student:0') wrap = b;
      });
      var body = wrap && wrap.querySelector('.pt-blk-b');
      if (body && !root.contains(body) && body.textContent.replace(/\s+/g, '').length > 40) {
        var me = host('me');
        if (me) { var f2 = document.createElement('div'); f2.className = 'sx-fb'; f2.appendChild(body); me.appendChild(f2); }
      }
    }
  }

  /* ---------- data ---------- */
  function loadData() {
    Promise.all([
      q(sb.from('profiles').select('full_name,email').eq('id', uid).maybeSingle()),
      q(sb.from('students').select('level,level_no,progress,group_id').eq('id', uid).maybeSingle()),
      q(sb.from('student_progress').select('level_no,held,total,remaining,attendance_pct').eq('student_id', uid).maybeSingle()),
      q(sb.from('levels').select('no,code,name_ar,name_en').order('no'))
    ]).then(function (res) {
      var prof = res[0] || {}, st = res[1] || null, pr = res[2] || null, lv = res[3] || null;
      if (lv && lv.length) levels = lv.map(function (x) { return { ar: x.name_ar || x.code, en: x.name_en || x.code }; });
      var gid = st && st.group_id;
      Promise.all([
        gid ? q(sb.from('groups').select('id,name,schedule,days,start_time,duration_min').eq('id', gid).maybeSingle()) : Promise.resolve(null),
        gid ? q(sb.from('sessions').select('id,starts_at,status,topic').eq('group_id', gid).order('starts_at')) : Promise.resolve(null),
        gid ? q(sb.from('assignments').select('id,title,due_at').eq('group_id', gid).order('due_at', { ascending: true })) : Promise.resolve(null),
        q(sb.from('submissions').select('assignment_id,submitted_at,graded_at,grade,graded_by,feedback').eq('student_id', uid)),
        q(sb.from('payments').select('id,period,status,due_on').eq('student_id', uid).order('created_at', { ascending: false }).limit(6))
      ]).then(function (r2) {
        D = model({ prof: prof, st: st, pr: pr, group: r2[0] || null, sessions: r2[1] || [], assigns: r2[2] || [], subs: r2[3] || [], pays: r2[4] || [] });
        paint();
        paintNotifDot();
        distribute();
      });
    });
  }

  function model(x) {
    var now = new Date();
    var curLv = (x.pr && x.pr.level_no) || (x.st && (x.st.level_no || x.st.level)) || 1;
    var pct = Math.max(0, Math.min(100, Number((x.st && x.st.progress) || 0)));

    var subMap = {};
    (x.subs || []).forEach(function (s) { subMap[s.assignment_id] = s; });

    var tasks = (x.assigns || []).map(function (a) {
      var due = a.due_at ? new Date(a.due_at) : null;
      var sub = subMap[a.id];
      var status;
      /* a submission with no grade but a grader = the teacher removed the grade and sent it back;
         it has to come before "late" because the student has to upload again */
      if (sub && sub.grade == null && sub.graded_by) status = 'returned';
      else if (sub) status = 'done';
      else if (due && due.getTime() < now.getTime()) status = 'late';
      else if (due && sameDay(due, now)) status = 'today';
      else status = 'soon';
      return { id: a.id, title: a.title || '', due: due, status: status, note: (sub && sub.feedback) || '' };
    });
    var rank = { returned: 0, late: 1, today: 2, soon: 3, done: 4 };
    tasks.sort(function (a, b) { return (rank[a.status] - rank[b.status]) || ((a.due ? a.due.getTime() : 0) - (b.due ? b.due.getTime() : 0)); });

    var nextSess = null;
    (x.sessions || []).forEach(function (s) {
      if (nextSess || !s.starts_at || s.status === 'cancelled') return;
      if (new Date(s.starts_at).getTime() > now.getTime() - 30 * 60000) nextSess = s;
    });

    return { now: now, curLv: curLv, pct: pct, tasks: tasks, nextSess: nextSess, group: x.group, prof: x.prof };
  }

  /* ---------- home ---------- */
  function paint() {
    if (!D || !root) return;
    var top = root.querySelector('#sxHomeTop');
    if (!top) return;

    var name = ((D.prof && (D.prof.full_name || D.prof.email)) || '').trim();
    var first = name.split(/\s+/)[0] || name;
    var hour = D.now.getHours();

    var h = '<div class="sx-hello"><div class="sx-hello-t"><h1>' + esc((hour < 12 ? t('greet_m') : t('greet_e')) + ' ' + first) + '</h1>' +
      '<p>' + esc(t('role') + ' · ' + t('level') + ' ' + lvOrd(D.curLv)) + '</p></div>' +
      '<button class="sx-ic" type="button" id="sxBell" aria-label="' + esc(t('notif_h')) + '">' + IC.bell + '<i class="sx-dot" id="sxDot" hidden></i></button></div>';
    var late = D.tasks.filter(function (x) { return x.status === 'late'; });
    var today = D.tasks.filter(function (x) { return x.status === 'today'; });
    var soon = D.tasks.filter(function (x) { return x.status === 'soon'; });
    var pick = late[0] || today[0] || null;

    /* 1. the one banner: what to do next */
    var back = D.tasks.filter(function (x) { return x.status === 'returned'; })[0];
    if (back) {
      h += '<section class="sx-banner warn">' +
        '<p class="sx-k">' + IC.check + esc(t('bn_back_k')) + '</p>' +
        '<h2>' + esc(back.title) + '</h2>' +
        '<p>' + esc(back.note ? t('bn_back_reason', { r: back.note }) : t('bn_back_sub')) + '</p>' +
        '<button class="sx-btn pri" type="button" data-hw="' + esc(back.id) + '">' + esc(t('btn_reup')) + '</button>' +
        '</section>';
    } else if (pick) {
      var kind = pick.status === 'late' ? ' warn' : '';
      var sub = pick.status === 'late' ? t('bn_late_sub') : t('bn_today_sub', { t: pick.due ? hhmm(pick.due) : '' });
      h += '<section class="sx-banner' + kind + '">' +
        '<p class="sx-k">' + IC.check + esc(pick.status === 'late' ? t('bn_late_k') : t('bn_today_k')) + '</p>' +
        '<h2>' + esc(pick.title) + '</h2>' +
        '<p>' + esc(sub) + '</p>' +
        '<button class="sx-btn pri" type="button" data-hw="' + esc(pick.id) + '">' + esc(t('btn_submit')) + '</button>' +
        '</section>';
    } else {
      var sessToday = D.nextSess && D.nextSess.starts_at && sameDay(new Date(D.nextSess.starts_at), D.now);
      if (sessToday) {
        var sd = new Date(D.nextSess.starts_at);
        h += '<section class="sx-banner">' +
          '<p class="sx-k">' + IC.check + esc(t('bn_session_k')) + '</p>' +
          '<h2>' + esc(hhmm(sd)) + (D.nextSess.topic ? ' · ' + esc(D.nextSess.topic) : '') + '</h2>' +
          '<p>' + esc(dateStr(sd)) + '</p>' +
          '<button class="sx-btn pri" type="button" data-go="sched">' + esc(t('btn_sched')) + '</button>' +
          '</section>';
      } else {
        var nextDue = soon[0] && soon[0].due ? fullDT(soon[0].due) : null;
        h += '<section class="sx-banner calm">' +
          '<p class="sx-k">' + IC.check + esc(t('bn_calm_k')) + '</p>' +
          '<h2>' + esc(t('bn_calm')) + '</h2>' +
          '<p>' + esc(nextDue ? t('bn_calm_sub', { d: nextDue }) : t('bn_calm_sub2')) + '</p>' +
          '</section>';
      }
    }

    /* 2. two simple cards */
    var sessTxt = '', sessSub = '';
    if (D.nextSess && D.nextSess.starts_at) {
      var ns = new Date(D.nextSess.starts_at);
      sessTxt = sameDay(ns, D.now) ? (lang() === 'en' ? 'Today ' : 'النهاردة ') + hhmm(ns) : fullDT(ns);
      sessSub = D.nextSess.topic || '';
    } else if (D.group && (D.group.schedule || D.group.start_time)) {
      sessTxt = D.group.schedule || D.group.start_time;
      sessSub = t('c_session');
    } else {
      sessTxt = t('c_session_none');
    }
    h += '<div class="sx-home-grid">';
    h += '<div class="sx-cards">' +
      '<button class="sx-card" type="button" data-go="sched">' +
      '<span class="sx-k">' + esc(t('c_session')) + '</span>' +
      '<b>' + esc(sessTxt) + '</b>' +
      (sessSub ? '<small>' + esc(sessSub) + '</small>' : '') +
      '</button>' +
      '<button class="sx-card" type="button" data-go="prog">' +
      '<span class="sx-k">' + esc(t('c_prog')) + '</span>' +
      '<b>' + D.pct + '%</b>' +
      '<span class="sx-bar"><i style="width:' + D.pct + '%"></i></span>' +
      '<small>' + esc(t('c_prog_note', { o: lvOrd(D.curLv) })) + '</small>' +
      '</button>' +
      '</div>';

    /* 3. my tasks */
    var open = D.tasks.filter(function (x) { return x.status !== 'done'; }).slice(0, 3);
    h += '<section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('nav_hw')) + '</h2></div>';
    if (!open.length) {
      h += '<p class="sx-empty">' + esc(t('tasks_none')) + '</p>';
    } else {
      open.forEach(function (x) {
        h += '<div class="sx-task">' +
          '<div class="sx-task-t"><b>' + esc(x.title) + '</b>' +
          (x.due ? '<small>' + esc(t('due', { d: fullDT(x.due) })) + '</small>' : '') + '</div>' +
          '<span class="sx-chip ' + x.status + '">' + esc(t('st_' + x.status)) + '</span>' +
          (x.status === 'done' ? '' : '<button class="sx-act" type="button" data-hw="' + esc(x.id) + '">' + esc(t('btn_open')) + '</button>') +
          '</div>';
      });
    }
    h += '</section></div>';

    top.innerHTML = h;
    paintNotifDot();
  }

  function openHomework(id) {
    var b = document.querySelector('[data-hwgo="' + id + '"]');
    if (b) { b.click(); return; }
    go('hw');
  }

  /* ---------- notifications ---------- */
  var notifRows = null;
  function paintNotifDot() {
    if (!sb || !uid) return;
    sb.from('notifications').select('id,read_at').then(function (r) {
      var rows = (r && r.data) || [];
      notifRows = rows;
      var n = rows.filter(function (x) { return !x.read_at; }).length;
      var d = root && root.querySelector('#sxDot');
      if (!d) return;
      if (n) { d.hidden = false; d.textContent = n > 9 ? '9+' : String(n); } else { d.hidden = true; }
    }, function () { });
  }

  function notifSheet() {
    var p = document.getElementById('sxNotif');
    if (p) return p;
    p = el('<div class="sx-sheet" id="sxNotif"><div class="sx-scrim" data-nclose></div>' +
      '<div class="sx-panel" role="dialog" aria-modal="true" aria-label="' + esc(t('notif_h')) + '">' +
      '<div class="sx-panel-h"><h2>' + esc(t('notif_h')) + '</h2>' +
      '<button class="sx-ic" type="button" data-nclose aria-label="' + esc(t('close')) + '">' + IC.close + '</button></div>' +
      '<div class="sx-panel-b" id="sxNotifB"></div></div></div>');
    document.body.appendChild(p);
    p.addEventListener('click', function (e) {
      if (e.target.closest('[data-nclose]')) { p.classList.remove('open'); document.documentElement.style.overflow = ''; }
      var b = e.target.closest('#sxNRead');
      if (b) markRead(b);
    });
    return p;
  }

  function notifHtml(rows) {
    if (rows === null) return '<p class="sx-empty">…</p>';
    if (!rows.length) return '<p class="sx-empty">' + esc(t('notif_none')) + '</p>';
    var h = '';
    rows.forEach(function (n) {
      var d = n.created_at ? new Date(n.created_at) : null;
      h += '<div class="sx-nrow' + (n.read_at ? '' : ' unread') + '"><b>' + esc(n.title || '') + '</b>' +
        (n.body ? '<p>' + esc(n.body) + '</p>' : '') +
        (d && !isNaN(d.getTime()) ? '<small>' + esc(fullDT(d)) + '</small>' : '') + '</div>';
    });
    if (rows.filter(function (n) { return !n.read_at; }).length) {
      h += '<div class="sx-panel-f"><button class="sx-btn sec" type="button" id="sxNRead">' + esc(t('notif_mark')) + '</button></div>';
    }
    return h;
  }

  function openNotifs() {
    var p = notifSheet();
    var box = document.getElementById('sxNotifB');
    box.innerHTML = notifHtml(notifRows && notifRows.length ? notifRows : null);
    p.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    if (!sb || !uid) return;
    sb.from('notifications').select('id,title,body,read_at,created_at').order('created_at', { ascending: false }).limit(30)
      .then(function (r) {
        notifRows = (r && r.data) || [];
        box.innerHTML = notifHtml(notifRows);
      }, function () { box.innerHTML = notifHtml([]); });
  }

  function markRead(btn) {
    var ids = (notifRows || []).filter(function (n) { return !n.read_at; }).map(function (n) { return n.id; });
    if (!ids.length) return;
    btn.disabled = true;
    sb.from('notifications').update({ read_at: new Date().toISOString() }).in('id', ids).then(function (r) {
      if (r && r.error) { btn.disabled = false; return; }
      var now = new Date().toISOString();
      notifRows.forEach(function (n) { if (ids.indexOf(n.id) >= 0) n.read_at = now; });
      var box = document.getElementById('sxNotifB');
      if (box) box.innerHTML = notifHtml(notifRows);
      paintNotifDot();
    }, function () { btn.disabled = false; });
  }

  /* ---------- side drawer (same pattern as the teacher and admin pages) ---------- */
  function drawerHtml() {
    var items = navItems().map(function (x) {
      return '<a href="#" data-mnv="' + x.v + '"><span class="mn-ic" aria-hidden="true">' + x.i + '</span><span>' + esc(t(x.k)) + '</span></a>';
    }).join('');
    return items + '<a href="#" data-mnout class="mn-out"><span class="mn-ic" aria-hidden="true">' + IC.out + '</span><span>' + esc(t('out')) + '</span></a>';
  }

  function buildDrawer() {
    var nav = document.querySelector('.mn-links');
    if (!nav || !root) return;
    if (nav.querySelector('[data-mnv]')) return;   /* already ours */
    nav.innerHTML = drawerHtml();
  }

  function watchDrawer() {
    var nav = document.querySelector('.mn-links');
    if (!nav) return;
    buildDrawer();
    try {
      new MutationObserver(function () { buildDrawer(); }).observe(nav, { childList: true });
    } catch (e) { }
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-mnv]') : null;
    if (a) {
      e.preventDefault();
      go(a.getAttribute('data-mnv'));
      var c = document.getElementById('mnClose');
      if (c) c.click();
      return;
    }
    var o = e.target.closest ? e.target.closest('[data-mnout]') : null;
    if (o) {
      e.preventDefault();
      var lo = document.getElementById('liveOut');
      if (lo) lo.click(); else if (sb) sb.auth.signOut().then(function () { location.reload(); });
    }
  });

  /* the tab bar must exist in every data state: put it back if anything removed it */
  function ensureNav() {
    if (!root) return;
    var n = root.querySelector('#sxNav');
    if (n && n.isConnected) return;
    var nav = document.createElement('nav');
    nav.className = 'sx-nav';
    nav.id = 'sxNav';
    nav.setAttribute('aria-label', t('nav_home'));
    nav.innerHTML = navHtml();
    var main = root.querySelector('.sx-main');
    if (main && main.parentNode === root) root.insertBefore(nav, main); else root.appendChild(nav);
  }

  /* ---------- boot ---------- */
  function waitLive(cb) {
    var n = 0;
    (function tick() {
      var live = document.getElementById('live');
      if (window.supabase && window.supabase.createClient && !window.supabase.createClient.__sxShared) SBX.adopt();
      if (live && SBX.ready()) return cb();
      if (n++ > 400) return;
      setTimeout(tick, 200);
    })();
  }

  waitLive(function () {
    sb = SBX.get(SB_URL, SB_KEY);
    sb.auth.getSession().then(function (r) {
      var sess = r && r.data && r.data.session;
      if (!sess) return;
      uid = sess.user.id;
      buildShell();
      watchDrawer();
      ensureNav();
      var top = root.querySelector('#sxHomeTop');
      if (top) top.innerHTML = '<div class="sx-skel"><i></i><i></i><i></i></div>';
      distribute();
      loadData();
      var n = 0;
      var iv = setInterval(function () { distribute(); fillEmpty(); buildDrawer(); ensureNav(); if (++n > 22) clearInterval(iv); }, 700);
      /* the portal re-orders its own blocks shortly after load; re-place ours after that */
      [1200, 2600, 4200].forEach(function (ms) { setTimeout(distribute, ms); });
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var p = document.getElementById('sxNotif');
        if (p) { p.classList.remove('open'); document.documentElement.style.overflow = ''; }
      });
    }, function () { });
  });
})();
