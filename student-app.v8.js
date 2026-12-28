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
      nav_home: 'الرئيسية', nav_set: 'الإعدادات', nav_hw: 'واجباتي', nav_mats: 'ملفاتي', mats_none: 'مفيش مواد لسه', mk_file: 'ملف', mk_link: 'رابط', mk_live: 'تسجيل حصة', nav_sched: 'جدولي', nav_prog: 'تقدمي', nav_me: 'حسابي',
      role: 'طالب', level: 'المستوى', greet_m: 'صباح الخير', greet_e: 'مساء الخير',
      bn_late_k: 'واجب متأخر', bn_today_k: 'واجب مستحق النهاردة', bn_session_k: 'حصتك النهاردة', bn_calm_k: 'كل حاجة تمام',
      bn_late_sub: 'فات معاده، سلّمه في أسرع وقت',
      bn_today_sub: 'الموعد النهاردة {t}',
      bn_calm: 'مفيش حاجة مطلوبة منك النهاردة',
      bn_calm_sub: 'أقرب واجب: {d}',
      bn_calm_sub2: 'استعد لحصتك الجاية',
      btn_submit: 'سلّم الواجب', btn_sched: 'شوف الجدول', btn_open: 'افتح', btn_view: 'عرض التسليم',
      c_session: 'حصتك الجاية', c_session_none: 'مفيش حصة مسجّلة',
      c_session_sched: 'جدولك: {s}', c_upcoming: 'الحصص الجاية',
      c_prog: 'تقدمك', c_prog_note: 'المستوى {o} من ١٢',
      tasks_h: 'مهامي', tasks_none: 'مفيش واجبات مطلوبة منك',
      st_late: 'متأخر', st_today: 'النهاردة', st_soon: 'قادم', st_done: 'اتسلّم',
      notif_h: 'التنبيهات', notif_none: 'مفيش تنبيهات', notif_mark: 'علّم الكل مقروء', close: 'إغلاق',
      set_h: 'الإعدادات', set_theme: 'المظهر', set_day: 'نهاري', set_night: 'ليلي', set_auto: 'تلقائي',
      set_notif: 'الإشعارات', set_rem: 'تذكير قبل الحصة', set_off: 'من غير تذكير',
      set_15: '١٥ دقيقة قبل', set_30: '٣٠ دقيقة قبل', set_60: '٦٠ دقيقة قبل',
      set_hw: 'واجبات مستحقة', set_msg: 'رسائل', set_ann: 'إعلانات', set_saved: 'اتحفظ',
      out: 'خروج', acct_open: 'بيانات الحساب', id_copy: 'انسخ الـID',
      mn_outside: 'خارج البوابة', mn_logout: 'تسجيل الخروج',
      due: 'الموعد: {d}',
      lang_btn: 'EN', theme_t: 'الوضع الفاتح/الغامق',
      hwd_due: 'آخر ميعاد', hwd_open_att: 'افتح المرفق', hwd_grade: 'الدرجة', hwd_feedback: 'تعليق المدرس',
      hwd_sent: 'اتسلّم', hwd_open: 'مفتوح', hwd_answer: 'إجابتك', hwd_answer_ph: 'اكتب إجابتك هنا…',
      hwd_file: 'ملف (اختياري)', hwd_current: 'الملف الحالي', hwd_send: 'سلّم الواجب', hwd_resend: 'حدّث التسليم',
      hwd_saved: 'اتسلّم الواجب', hwd_need: 'اكتب إجابتك أو ارفع ملف الأول',
      hwd_big: 'الملف أكبر من 5 ميجا', hwd_type: 'الملف لازم يكون صورة أو PDF', hwd_uploading: 'بنرفع الملف…',
      hwd_withdraw: 'سحب التسليم', hwd_wd_q: 'تسحب تسليمك؟ اللي بعتّه هيتشال ومش هينفع ترجعه.',
      hwd_wd_yes: 'اسحب التسليم', hwd_wd_no: 'سيبه زي ما هو', hwd_wd_done: 'اتسحب التسليم',
      hwd_wd_graded: 'مش هينفع تسحب التسليم بعد ما المدرس يحط الدرجة',
      req_h: 'طلباتي', req_new: 'طلب جديد', req_none: 'لسه مبعتّش أي طلبات.',
      req_type: 'نوع الطلب', req_t_absence: 'غياب', req_t_group: 'تغيير مجموعة',
      req_t_renewal: 'تجديد مستوى', req_t_other: 'غير ذلك', req_t_name: 'تغيير الاسم',
      req_body: 'التفاصيل', req_body_ph: 'اكتب تفاصيل طلبك… (مثلاً: عايز أأجل حصة يوم الأحد)',
      req_send: 'ابعت الطلب', req_sent: 'طلبك اتبعت', req_need: 'اكتب تفاصيل الطلب الأول',
      req_st_open: 'قيد المراجعة', req_st_done: 'تم', req_st_rejected: 'اترفض',
      req_del: 'حذف الطلب', req_del_q: 'تحذف الطلب؟ مش هينفع ترجعه.', req_del_yes: 'احذف', req_del_no: 'سيبه',
      req_del_done: 'اتحذف الطلب', req_del_locked: 'الطلب ده اترد عليه، فمش هينفع تحذفه.',
      acct_h: 'بيانات الحساب', acct_name: 'الاسم', acct_id: 'كود الطالب', acct_email: 'الإيميل',
      acct_phone: 'الموبايل', acct_lang: 'اللغة', acct_save: 'احفظ التغييرات', acct_saved: 'اتحفظ',
      acct_name_ar: 'الاسم بالعربي', acct_name_en: 'الاسم بالإنجليزي', name_suggest: 'اقترح',
      acct_name_hint: 'بنجيبه تلقائي من اسمك العربي — عدّله لو مش مظبوط. تغيير الاسم بيتبعت للإدارة للموافقة.',
      name_req_sent: 'اتبعت طلب تغيير الاسم. هيتطبّق بعد موافقة الإدارة، وتقدر تتابعه من «طلباتي».',
      acct_bad_phone: 'رقم الموبايل مش صحيح', acct_pass_h: 'تغيير كلمة السر',
      acct_pass1: 'كلمة السر الجديدة', acct_pass2: 'أكد كلمة السر', acct_pass_save: 'غيّر كلمة السر',
      acct_pass_short: 'كلمة السر 8 حروف على الأقل', acct_pass_mismatch: 'كلمتين السر مش متطابقين',
      acct_pass_saved: 'كلمة السر اتغيرت', err_save: 'مش قادرين نكمل دلوقتي، حاول تاني'
    },
    en: {
      nav_home: 'Home', nav_set: 'Settings', nav_hw: 'Homework', nav_mats: 'My files', nav_sched: 'Schedule', nav_prog: 'Progress', nav_me: 'Account',
      mats_none: 'No materials yet', mk_file: 'File', mk_link: 'Link', mk_live: 'Recording',
      role: 'Student', level: 'Level', greet_m: 'Good morning', greet_e: 'Good evening',
      bn_late_k: 'Homework late', bn_today_k: 'Due today', bn_session_k: 'Your session today', bn_calm_k: 'All clear',
      bn_late_sub: 'The due date has passed, submit it as soon as you can',
      bn_today_sub: 'Due today at {t}',
      bn_calm: 'Nothing is due today',
      bn_calm_sub: 'Next homework: {d}',
      bn_calm_sub2: 'Get ready for your next session',
      btn_submit: 'Submit homework', btn_sched: 'See schedule', btn_open: 'Open', btn_view: 'View submission',
      c_session: 'Next session', c_session_none: 'No session recorded yet',
      c_session_sched: 'Your schedule: {s}', c_upcoming: 'Upcoming sessions',
      c_prog: 'Your progress', c_prog_note: 'Level {o} of 12',
      tasks_h: 'My tasks', tasks_none: 'No homework to do',
      st_late: 'Late', st_today: 'Today', st_soon: 'Upcoming', st_done: 'Submitted',
      notif_h: 'Notifications', notif_none: 'No notifications', notif_mark: 'Mark all as read', close: 'Close',
      set_h: 'Settings', set_theme: 'Appearance', set_day: 'Day', set_night: 'Night', set_auto: 'Auto',
      set_notif: 'Notifications', set_rem: 'Remind me before a session', set_off: 'No reminder',
      set_15: '15 minutes before', set_30: '30 minutes before', set_60: '60 minutes before',
      set_hw: 'Homework due', set_msg: 'Messages', set_ann: 'Announcements', set_saved: 'Saved',
      out: 'Log out', acct_open: 'Account details', id_copy: 'Copy ID',
      mn_outside: 'Leaves the portal', mn_logout: 'Log out',
      due: 'Due: {d}',
      lang_btn: 'عربي', theme_t: 'Light / dark',
      hwd_due: 'Deadline', hwd_open_att: 'Open the attachment', hwd_grade: 'Grade', hwd_feedback: 'Teacher comment',
      hwd_sent: 'Submitted', hwd_open: 'Open', hwd_answer: 'Your answer', hwd_answer_ph: 'Write your answer here…',
      hwd_file: 'File (optional)', hwd_current: 'Current file', hwd_send: 'Submit homework', hwd_resend: 'Update submission',
      hwd_saved: 'Homework submitted', hwd_need: 'Write your answer or attach a file first',
      hwd_big: 'The file is over 5 MB', hwd_type: 'Use an image or a PDF', hwd_uploading: 'Uploading…',
      hwd_withdraw: 'Withdraw submission', hwd_wd_q: 'Withdraw your submission? What you sent is removed and cannot be restored.',
      hwd_wd_yes: 'Withdraw', hwd_wd_no: 'Keep it', hwd_wd_done: 'Submission withdrawn',
      hwd_wd_graded: 'You cannot withdraw a submission once it has been graded',
      req_h: 'My requests', req_new: 'New request', req_none: 'You have not sent any requests yet.',
      req_type: 'Request type', req_t_absence: 'Absence', req_t_group: 'Group change',
      req_t_renewal: 'Renewal', req_t_other: 'Something else', req_t_name: 'Name change',
      req_body: 'Details', req_body_ph: 'Tell us what you need… (for example: move Sunday session)',
      req_send: 'Send the request', req_sent: 'Your request was sent', req_need: 'Write the details first',
      req_st_open: 'Under review', req_st_done: 'Done', req_st_rejected: 'Rejected',
      req_del: 'Delete request', req_del_q: 'Delete this request? It cannot be restored.', req_del_yes: 'Delete', req_del_no: 'Keep it',
      req_del_done: 'Request deleted', req_del_locked: 'This request has been answered, so it cannot be deleted.',
      acct_h: 'Account details', acct_name: 'Name', acct_id: 'Student ID', acct_email: 'Email',
      acct_phone: 'Phone', acct_lang: 'Language', acct_save: 'Save changes', acct_saved: 'Saved',
      acct_name_ar: 'Name in Arabic', acct_name_en: 'Name in English', name_suggest: 'Suggest',
      acct_name_hint: 'We fill it from your Arabic name — edit it if it is wrong. A name change is sent to the office for approval.',
      name_req_sent: 'Your name change was sent. It applies after the office approves it, and you can follow it under "My requests".',
      acct_bad_phone: 'That phone number does not look right', acct_pass_h: 'Change password',
      acct_pass1: 'New password', acct_pass2: 'Confirm password', acct_pass_save: 'Change password',
      acct_pass_short: 'Use at least 8 characters', acct_pass_mismatch: 'The two passwords do not match',
      acct_pass_saved: 'Password changed', err_save: 'We could not finish that, try again'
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
    return dateStr(x) + (lang() === 'en' ? ' · ' : '، ') + hhmm(x);
  }

  /* The group's schedule text is stored in Arabic ("السبت 6:00 م"), so the English portal showed
     Arabic in the session card. The group also carries language-neutral fields (days, start_time):
     build the label from those and keep the stored text only as the fallback. */
  function groupSchedule(g) {
    if (!g) return '';
    var days = Array.isArray(g.days) ? g.days.filter(function (n) { return typeof n === 'number' && n >= 0 && n <= 6; }) : [];
    var m = String(g.start_time || '').match(/^(\d{1,2}):(\d{2})/);
    if (days.length && m) {
      var h = parseInt(m[1], 10), mi = m[2];
      var ap = h >= 12 ? (lang() === 'en' ? 'PM' : 'م') : (lang() === 'en' ? 'AM' : 'ص');
      var h12 = h % 12; if (!h12) h12 = 12;
      return days.map(function (n) { return DAYS[lang()][n]; }).join(lang() === 'en' ? ', ' : '، ') + ' ' + h12 + ':' + mi + ' ' + ap;
    }
    return g.schedule || String(g.start_time || '');
  }
  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  /* levels are numbers everywhere now: «المستوى ١ من ١٢», never «المستوى الأول» */
  function lvOrd(n) { return String(Number(n) || 1); }
  function progNote(n) {
    var k = Number(n) || 1;
    if (k >= 10) return lang() === 'en' ? ('Advanced Conversation · Level ' + (k - 9) + ' of 3') : ('Advanced Conversation · المستوى ' + (k - 9) + ' من 3');
    return 'Basic Course · ' + t('c_prog_note', { o: lvOrd(k) });
  }
  /* the card used to print "Basic Course · المستوى الأول من ١٢" as one bidi run, and on a wide
     screen the Latin and the Arabic collided. Two explicit lines, each with its own direction. */
  function progNoteHtml(n) {
    var full = String(progNote(n));
    var parts = full.split(' \u00b7 ');
    var course = parts.length > 1 ? parts[0] : '';
    var note = parts.length > 1 ? parts.slice(1).join(' \u00b7 ') : full;
    return '<small class="sx-tn">' +
      (course ? '<span dir="ltr">' + esc(course) + '</span>' : '') +
      '<span>' + esc(note) + '</span></small>';
  }
  function progNoteShort(n) {
    var k = Number(n) || 1;
    if (k >= 10) return 'Advanced Conversation · ' + t('level') + ' ' + (k - 9) + ' / 3';
    return 'Basic Course · ' + t('level') + ' ' + lvOrd(k);
  }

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
    gear: ic('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    out: ic('<path d="M15 12H4"/><path d="M8 8l-4 4 4 4"/><path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/>'),
    check: ic('<path d="M4 12.5l5 5 11-11"/>'),
    close: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
    folder: ic('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>')
  };

  /* ---------- state ---------- */
  var sb = null, uid = null, D = null, root = null;

  function q(p) { return p.then(function (r) { return (r && r.data) || null; }, function () { return null; }); }
  /* one bootstrap for the whole page: reuse the portal's cache instead of separate reads */
  function bootP() { try { return (window.__studentBoot && window.__studentBoot()) || null; } catch (e) { return null; } }
  function pickOne(key, fb) {
    var p = bootP(); if (!p) return q(fb());
    return p.then(function (b) { if (b && b[key] !== undefined) { window.__bselHit = (window.__bselHit || 0) + 1; return (b[key] || [])[0] || null; } window.__bselMiss = (window.__bselMiss || 0) + 1; return q(fb()); }, function () { return q(fb()); });
  }
  function pickArr(key, fb) {
    var p = bootP(); if (!p) return q(fb());
    return p.then(function (b) { if (b && b[key] !== undefined) { window.__bselHit = (window.__bselHit || 0) + 1; return b[key] || []; } window.__bselMiss = (window.__bselMiss || 0) + 1; return q(fb()); }, function () { return q(fb()); });
  }

  /* a toast the copy chip can talk back with, and a fallback for browsers that refuse the
     async clipboard (an insecure context or a missing permission) */
  function legacyCopy(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { ta.setSelectionRange(0, txt.length); } catch (e) {}
      var good = document.execCommand('copy');
      document.body.removeChild(ta);
      return good;
    } catch (e) { return false; }
  }
  function sxToast(msg) {
    var el = document.getElementById('sxToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sxToast';
      el.className = 'sx-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(sxToast._t);
    sxToast._t = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }

  /* ---------- shell ---------- */
  function navItems() {
    return [
      { v: 'home', k: 'nav_home', i: IC.home },
      { v: 'hw', k: 'nav_hw', i: IC.pen },
      { v: 'mats', k: 'nav_mats', i: IC.folder },
      { v: 'sched', k: 'nav_sched', i: IC.cal },
      { v: 'prog', k: 'nav_prog', i: IC.chart },
      { v: 'set', k: 'nav_set', i: IC.gear }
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
        /* the screen's only h1: it names the tab you are on, and it is rewritten when you move */
        '<h1 class="sx-tabh" id="sxTabH" hidden>' + esc(t('nav_home')) + '</h1>' +
        '<section class="sx-screen on" data-view="home" id="sxHome">' +
          '<div id="sxHomeTop"></div><div class="sx-embed" data-embed="home"></div></section>' +
        '<section class="sx-screen" data-view="hw"><div class="sx-embed" data-embed="hw"></div></section>' +
        '<section class="sx-screen" data-view="mats"><div id="sxMats"></div></section>' +
        '<section class="sx-screen" data-view="sched"><div class="sx-embed" data-embed="sched"></div></section>' +
        '<section class="sx-screen" data-view="prog"><div class="sx-embed" data-embed="prog"></div></section>' +
        '<section class="sx-screen" data-view="set">' +
          '<div id="sxSetHost"></div>' +
          '<div class="sx-outwrap"><button class="sx-btn sec" type="button" data-acct-open="1">' + esc(t('acct_open')) + '</button></div>' +
          '<div class="sx-acctwrap"><div class="sx-embed" data-embed="me"></div>' +
          '<div id="sxReqs"></div>' +
          '<div class="sx-outwrap"><button class="sx-btn sec" type="button" id="sxOut">' + IC.out + '<span>' + esc(t('out')) + '</span></button></div></div>' +
        '</section>' +
      '</main>' +
      '</div>');

    /* keep the shell outside .wrap: portal-live hides every .wrap child up to the footer */
    var main = document.querySelector('.pt-main');
    if (main) main.appendChild(root);
    else document.body.appendChild(root);

    document.body.classList.add('sx-ready');
    hideOldReqs();

    root.querySelector('#sxNav').addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]');
      if (b) go(b.getAttribute('data-go'));
    });
    root.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'hwFq') {
        HWF.q = e.target.value || '';
        var caret = e.target.selectionStart;
        paintHwList();
        var again = root.querySelector('#hwFq');
        if (again) { again.focus(); try { again.setSelectionRange(caret, caret); } catch (e3) {} }
      }
    });
    root.addEventListener('click', function (e) {
      if (e.target.closest('#sxBell')) { openNotifs(); return; }
      if (e.target.closest('[data-acct-open]')) { openAcct(); return; }
      var b = e.target.closest('[data-go]');
      if (b && !b.closest('#sxNav')) go(b.getAttribute('data-go'));
      var hwf = e.target.closest('[data-hwf]');
      if (hwf) { HWF.st = hwf.getAttribute('data-hwf'); paintHwList(); return; }
      var hw = e.target.closest('[data-hw]');
      if (hw) openHomework(hw.getAttribute('data-hw'));
      var acc = e.target.closest('[data-reqacc]');
      if (acc) {
        reqOpen = !reqOpen;
        acc.setAttribute('aria-expanded', reqOpen ? 'true' : 'false');
        var accB = document.getElementById('sxReqB');
        if (accB) accB.hidden = !reqOpen;
        acc.classList.toggle('on', reqOpen);
        return;
      }
      if (e.target.closest('[data-newreq]')) openReq();
      var rdl = e.target.closest('[data-reqdel]');
      if (rdl) { var rc = document.getElementById('sxRdC-' + rdl.getAttribute('data-reqdel')); if (rc) { rc.hidden = false; rdl.hidden = true; } return; }
      var rno = e.target.closest('[data-reqno]');
      if (rno) {
        var rc2 = document.getElementById('sxRdC-' + rno.getAttribute('data-reqno')), rb2 = root.querySelector('[data-reqdel="' + rno.getAttribute('data-reqno') + '"]');
        if (rc2) rc2.hidden = true; if (rb2) rb2.hidden = false; return;
      }
      var ryes = e.target.closest('[data-reqyes]');
      if (ryes) { delReq(ryes.getAttribute('data-reqyes'), ryes); return; }
    });
    var startView = (location.hash || '').replace('#', '');
    if (VIEWS.indexOf(startView) >= 0) setTimeout(function () { go(startView); }, 0);

    /* The header's own Log out button (#liveOut) is painted by the public shell without a handler
       on this page, so delegating to it swallowed the click and left the session open. Sign out
       here directly, and land on the login page - the same destination the portal's own sign-out
       uses. */
    function studentOut() {
      if (!sb) { location.href = '/login'; return; }
      sb.auth.signOut().then(function () { location.href = '/login'; }, function () { location.href = '/login'; });
    }
    root.querySelector('#sxOut').addEventListener('click', studentOut);
    /* the copy chip next to the ID looked pressable and had no handler at all */
    document.addEventListener('click', function (e) {
      var chip = e.target.closest && e.target.closest('[data-idcopy]');
      if (!chip) return;
      var code = chip.getAttribute('data-idcopy') || '';
      var en = document.documentElement.lang === 'en';
      var done = function () { sxToast(en ? 'Copied: ' + code : 'اتنسخ: ' + code); };
      var fail = function () { sxToast(en ? 'Could not copy, try again' : 'مش قادر أنسخ، جرّب تاني'); };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(done, function () { if (legacyCopy(code)) done(); else fail(); });
        } else if (legacyCopy(code)) done(); else fail();
      } catch (err) { if (legacyCopy(code)) done(); else fail(); }
    });
    /* sign out from the header, next to the menu button, using the same path as the tab's button */
    var hdrOut = document.getElementById('sxHdrOut');
    if (hdrOut) hdrOut.addEventListener('click', studentOut);
    /* The drawer's Log out (#sxMnOut) is painted by the menu builder and carries no handler on this
       page either, so it swallowed the tap the same way. Delegate from the document so a repainted
       drawer cannot lose the binding. */
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('#sxMnOut') : null;
      if (!t) return;
      e.preventDefault();
      studentOut();
    }, true);
    /* the portal's own drawer is painted after the shell, and again once the account lands,
       because the public menu builder rewrites the same list when it first sees the user */
    paintDrawer();
    /* the portal's own menu builder rewrites this list when the account lands, so keep the
       portal's drawer as the last word on it rather than racing it with timers */
    /* the public menu builder rewrites this list whenever the account lands, and it can run at any
       time; watch the list itself and repaint the moment anything but the portal's own drawer is in
       it, so the marketing menu never sticks and no timer races it */
    (function watchDrawer() {
      var mn = document.querySelector('#mnDrawer .mn-links');
      if (!mn) { setTimeout(watchDrawer, 400); return; }
      var foreign = function () {
        var f = mn.firstElementChild;
        return !f || !f.classList.contains('th-mn-sec');
      };
      try {
        new MutationObserver(function () { if (foreign()) drawerGuard(paintDrawer); }).observe(mn, { childList: true });
      } catch (e) { }
      document.addEventListener('click', function () {
        setTimeout(function () { if (foreign()) paintDrawer(); }, 60);
      }, true);
      if (foreign()) paintDrawer();
    })();
    return root;
  }

  var VIEWS = ['home', 'hw', 'mats', 'sched', 'prog', 'set'];
  var curView = 'home';

  /* ---------- the portal's side menu ----------
     The public drawer lists the marketing site; inside the portal it lists this portal: the site
     home in its own section above the tabs, the five tabs with the current one lit, then sign-out
     on its own below a rule. */
  var MNC = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    exit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M10 8l-4 4 4 4M6 12h9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 12H4M8 8l-4 4 4 4M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  function paintDrawer() {
    /* the header's logout button ships with a fixed Arabic label in the HTML: every drawer paint
       is also a language pass, so give it the language the page is in */
    var hdrOutBtn = document.getElementById('sxHdrOut');
    if (hdrOutBtn) { hdrOutBtn.setAttribute('aria-label', t('mn_logout')); hdrOutBtn.setAttribute('title', t('mn_logout')); }
    var nav = document.querySelector('#mnDrawer .mn-links');
    if (!nav) return;
    nav.innerHTML =
      '<div class="th-mn-sec"><span class="th-mn-cap">' + esc(t('mn_outside')) + '</span>' +
      '<a class="th-mn-a th-mn-site" href="/">' + MNC.home + '<span>' + esc(t('nav_home')) + '</span><span class="th-mn-exit">' + MNC.exit + '</span></a></div>' +
      '<div class="th-mn-sec">' + navItems().map(function (x) {
        return '<button class="th-mn-a' + (x.v === curView ? ' on' : '') + '" type="button" data-mngo="' + x.v + '">' + x.i + '<span>' + esc(t(x.k)) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="th-mn-sep" aria-hidden="true"></div>' +
      '<div class="th-mn-sec"><button class="th-mn-a th-mn-out" type="button" id="sxMnOut">' + MNC.out + '<span>' + esc(t('mn_logout')) + '</span></button></div>';
    nav.querySelectorAll('[data-mngo]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-mngo');
        var c = document.getElementById('mnClose');
        go(v);
        if (c) c.click(); else document.body.classList.remove('mn-open');
      });
    });
    var out = nav.querySelector('#sxMnOut');
    if (out) out.addEventListener('click', function () {
      var lo = document.getElementById('liveOut');
      var c = document.getElementById('mnClose');
      if (c) c.click();
      if (lo) lo.click(); else if (sb) sb.auth.signOut().then(function () { location.reload(); });
    });
  }

  /* the tab strip scrolls sideways on a phone, and nothing said so: a tab cut off at the edge
     looked like the end of the bar. A soft fade on the edge that still has tabs behind it, gone
     the moment you reach the last tab. It is a mask, so it never covers a tab you could tap and it
     costs nothing when the strip fits. */
  function navFade() {
    var n = root && root.querySelector('#sxNav');
    if (!n) return;
    var max = n.scrollWidth - n.clientWidth;
    var rtl = window.getComputedStyle(n).direction === 'rtl';
    var pos = rtl ? Math.abs(n.scrollLeft) : n.scrollLeft;
    var more = max > 4 && pos < max - 4;
    var edge = rtl ? 'left' : 'right';
    var m = more ? 'linear-gradient(to ' + edge + ', #000 calc(100% - 24px), transparent 100%)' : '';
    if (n.style.maskImage !== m) {
      n.style.maskImage = m;
      n.style.webkitMaskImage = m;
      n.classList.toggle('nf-more', !!more);
    }
  }
  function bindNavFade() {
    var n = root && root.querySelector('#sxNav');
    if (n && !n.__nfBound) {
      n.__nfBound = 1;
      n.addEventListener('scroll', navFade, { passive: true });
    }
    navFade();
  }

  function go(v) {
    /* the account tab was merged into «الإعدادات»: every old link, hash or block target that
       still says 'me' opens the merged tab instead of a screen that no longer exists */
    if (v === 'me') v = 'set';
    if (VIEWS.indexOf(v) < 0) v = 'home';
    curView = v;
    try { history.replaceState(null, '', location.pathname + location.search + (v === 'home' ? '' : '#' + v)); } catch (e) { }
    Array.prototype.forEach.call(root.querySelectorAll('.sx-screen'), function (s) {
      s.classList.toggle('on', s.getAttribute('data-view') === v);
    });
    try { bindNavFade(); } catch (e) { }
    Array.prototype.forEach.call(root.querySelectorAll('#sxNav [data-go]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-go') === v);
    });
    var th = root.querySelector('#sxTabH');
    if (th) {
      var hit = navItems().filter(function (x) { return x.v === v; })[0];
      th.textContent = hit ? t(hit.k) : t('nav_home');
      /* the home tab is already named by the active tab button; a second «الرئيسية» under the bar reads as a duplicate */
      th.hidden = (v === 'home');
    }
    if (v === 'set') { try { ensureAcctButton(); } catch (e) { } }
    if (v === 'mats') paintMats();
    var content = root.querySelector('.sx-main');
    if (content) content.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
    distribute();
    paintDrawer();
  }

  /* ---------- move the existing portal blocks into their screen ---------- */
  var BYBLK = { 'student:s1:0': 'sched', 'student:s1:2': 'sched', 'student:s1:3': 'hw', 'student:s1:1': 'prog', 'student:s1:4': 'me', 'student:s1:5': 'me', 'student:s1:6': 'me' };
  var BYLABEL = {
    'تقييمي': 'prog', 'تقدمي': 'prog', 'شهادتي': 'prog', 'مشروع المستوى': 'prog',
    'الدفع': 'me', 'طلباتي': 'me', 'مدرسي ومجموعتي': 'me', 'المساعدة': 'me',
    'الإعلانات': 'home',
    'My homework': 'hw', 'My schedule': 'sched', 'My progress': 'prog',
    'My rating': 'prog', 'My attendance': 'sched', 'حضوري': 'sched', 'My certificate': 'prog',
    'Level project': 'prog', 'Payment': 'me', 'My requests': 'me',
    'My teacher and group': 'me', 'Help': 'me', 'My leave': 'me',
    'Announcements': 'home'
  };

  /* ---------- some languages render the student sections flat inside #pagesSec
     instead of as separate .pt-blk blocks; route them into their screens by title ---------- */
  var PAGE_MAP = {
    'my schedule': 'sched', 'جدولي': 'sched',
    'my attendance': 'sched', 'حضوري': 'sched',
    'my homework': 'hw', 'واجباتي': 'hw',
    'my progress': 'prog', 'تقييمي': 'prog', 'تقدمي': 'prog',
    'my rating': 'prog', 'my certificate': 'prog', 'شهادتي': 'prog',
    'level project': 'prog', 'مشروع المستوى': 'prog',
    'my teacher and group': 'me', 'مدرسي ومجموعتي': 'me',
    'my requests': 'me', 'طلباتي': 'me',
    'my leave': 'me', 'إجازاتي': 'me',
    'help': 'me', 'المساعدة': 'me',
    'payment': 'me', 'الدفع': 'me',
    'announcements': 'home', 'الإعلانات': 'home'
  };
  function routePages() {
    if (!root) return;
    var ps = document.getElementById('pagesSec');
    if (!ps || !ps.children.length) return;
    var kids = Array.prototype.slice.call(ps.children);
    var groups = [], cur = null;
    kids.forEach(function (el) {
      var head = null;
      if (el.classList && el.classList.contains('pt-sec-h')) head = el.textContent;
      else if (el.querySelector) {
        var h = el.querySelector('.pt-blk-h .pt-blk-l');
        if (h) head = h.textContent;
      }
      if (head !== null && String(head).trim()) {
        cur = { title: String(head).replace(/\s+/g, ' ').trim().toLowerCase(), els: [] };
        groups.push(cur);
        cur.els.push(el);
      } else if (cur) {
        cur.els.push(el);
      }
    });
    groups.forEach(function (g) {
      var target = PAGE_MAP[g.title];
      if (!target) return;
      var host = root.querySelector('[data-embed="' + target + '"]');
      if (!host) return;
      var fb = host.querySelector('.sx-fb');
      if (fb) fb.parentNode.removeChild(fb);
      Array.prototype.slice.call(host.querySelectorAll('.pt-sec-h')).forEach(function (h) {
        if (String(h.textContent).replace(/\s+/g, ' ').trim().toLowerCase() === g.title) {
          if (g.els.indexOf(h) < 0) h.parentNode.removeChild(h);
        }
      });
      g.els.forEach(function (el) { host.appendChild(el); });
    });
    onePayments();
  }

  /* re-run distribute() whenever the page adds or re-orders blocks, debounced */
  var moBusy = false;
  function watchSections() {
    try {
      /* distribute() moves elements, which is exactly what this observer watches, so a pass used to
         schedule the next one. moBusy is released only after distribute() has run and its own
         changes have been delivered, so a pass can only be started by a change somebody else made. */
      var mo = new MutationObserver(function () {
        if (moBusy) return;
        moBusy = true;
        setTimeout(function () {
          try { distribute(); } catch (e) { }
          setTimeout(function () { moBusy = false; }, 0);
        }, 200);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) { }
  }

  /* portal-live repaints its block list: a fresh block can arrive while the copy an earlier run
     adopted still sits in the screen, which showed the same section twice. Keep the newest. */
  function dropStale(host, label, incoming) {
    if (!host || !label) return;
    var want = String(label).replace(/\s+/g, ' ').trim().toLowerCase();
    if (!want) return;
    Array.prototype.slice.call(host.querySelectorAll('.pt-blk')).forEach(function (old) {
      if (old === incoming || old.parentNode !== host) return;
      var ol = old.querySelector('.pt-blk-h .pt-blk-l');
      if (ol && String(ol.textContent).replace(/\s+/g, ' ').trim().toLowerCase() === want) {
        old.parentNode.removeChild(old);
      }
    });
  }

  /* the payments section can arrive twice: the portal's own .pt-blk and the container this shell
     creates when the block is missing. Keep the portal block and drop the shell's. */
  function onePayments() {
    try {
      var mePay = root && root.querySelector('[data-embed="me"]');
      if (!mePay) return;
      var payBoxes = Array.prototype.slice.call(mePay.children).filter(function (b) {
        if (b.id === 'sxPayHost') return true;
        var lab = b.querySelector ? b.querySelector('.pt-blk-l, .pt-sec-h') : null;
        return !!(lab && /^(الدفع|Payments?)$/i.test((lab.textContent || '').trim()));
      });
      if (payBoxes.length < 2) return;
      var keepPay = null;
      payBoxes.forEach(function (b) { if (!keepPay && b.id !== 'sxPayHost') keepPay = b; });
      if (!keepPay) keepPay = payBoxes[0];
      payBoxes.forEach(function (b) { if (b !== keepPay) b.parentNode.removeChild(b); });
      var secs = mePay.querySelectorAll('#paySec');
      Array.prototype.slice.call(secs).forEach(function (el, i) { if (i > 0) el.parentNode.removeChild(el); });
    } catch (e) { console.error(e); }
  }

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
      /* idempotent: a block that already sits in its host is left exactly where it is, so a second
         run of distribute() changes nothing */
      if (b.parentNode === host) return;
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
      var lbl0 = b.querySelector('.pt-blk-h .pt-blk-l');
      dropStale(host, lbl0 ? lbl0.textContent : '', b);
      host.appendChild(b);
    });
    /* the payments section is an h2 + #paySec pair, not a .pt-blk, so the loop above never
       adopts it: it stayed inside the hidden .wrap and no student could reach the receipts tab */
    try {
      var pay = document.getElementById('paySec');
      var meHost = root.querySelector('[data-embed="me"]');
      if (pay && meHost && !meHost.contains(pay)) {
        var payHead = pay.previousElementSibling;
        var payWrap = document.createElement('div');
        payWrap.className = 'sx-pay';
        if (payHead && payHead.classList && payHead.classList.contains('pt-sec-h')) payWrap.appendChild(payHead);
        payWrap.appendChild(pay);
        var payFb = meHost.querySelector('.sx-fb');
        if (payFb) payFb.parentNode.removeChild(payFb);
        meHost.appendChild(payWrap);
      }
    } catch (e) { console.error(e); }
    /* the legacy student render that used to create #paySec never runs inside this shell, so the
       payments section (and the receipt upload that lives in it) was unreachable: create the
       container here and let portal-live paint into it */
    try {
      var payHost = root.querySelector('[data-embed="me"]');
      if (payHost && !document.getElementById('paySec')) {
        var payBox = document.createElement('div');
        payBox.className = 'sx-pay';
        payBox.id = 'sxPayHost';
        var payT = document.createElement('h2');
        payT.className = 'pt-sec-h';
        payT.textContent = (document.documentElement.lang === 'en') ? 'Payments' : 'الدفع';
        var payIn = document.createElement('div');
        payIn.className = 'glass pt-mini';
        payIn.id = 'paySec';
        payBox.appendChild(payT);
        payBox.appendChild(payIn);
        var payFb2 = payHost.querySelector('.sx-fb');
        if (payFb2) payHost.insertBefore(payBox, payFb2); else payHost.appendChild(payBox);
        if (typeof window.__studentPayments === 'function') window.__studentPayments();
      }
    } catch (e) { console.error(e); }
    onePayments();
    /* the level project and the certificate live in #p8Student, which portal-live paints inside the
       hidden #live: a student could neither submit the level project nor see or print the
       certificate. Adopt the whole host into the Progress screen so both blocks are reachable;
       portal-live keeps painting into it by id, so later renders still land in the same place. */
    try {
      var progHost = root.querySelector('[data-embed="prog"]');
      if (progHost) {
        var p8 = document.getElementById('p8Student');
        if (!p8) {
          var p8Wrap = document.createElement('div');
          p8Wrap.className = 'sx-p8';
          p8 = document.createElement('div');
          p8.id = 'p8Student';
          p8Wrap.appendChild(p8);
          progHost.appendChild(p8Wrap);
          /* the legacy student render never runs inside this shell, so nothing ever painted the
             level project or the certificate: paint them now that the host is on screen */
          if (typeof window.__studentP8 === 'function') window.__studentP8();
        } else if (!progHost.contains(p8) && p8.parentNode) {
          var p8Wrap2 = document.createElement('div');
          p8Wrap2.className = 'sx-p8';
          progHost.appendChild(p8Wrap2);
          p8Wrap2.appendChild(p8);
        }
      }
    } catch (e) { console.error(e); }
    /* the account panel lives beside #liveBody inside the hidden #live, and its only trigger
       (#liveAcct, in the hello bar) is hidden with it: adopt the panel into the Account screen
       and give that screen its own way in, so the details, phone, language and password forms
       are reachable instead of dead code */
    try {
      var meHost = root.querySelector('[data-embed="me"]');
      var acct = document.getElementById('acctPanel');
      if (acct && meHost && !meHost.contains(acct)) {
        var acctWrap = document.createElement('div');
        acctWrap.className = 'sx-acct';
        var acctH = document.createElement('h2');
        acctH.className = 'sx-h2';
        acctH.textContent = t('acct_open');
        acctWrap.appendChild(acctH);
        acctWrap.appendChild(acct);
        meHost.appendChild(acctWrap);
      }
      try { paintSettings(); } catch (e) { console.error(e); }
      /* the account block lives in the merged «الإعدادات» tab now, so its open button goes there */
      var meSec = root.querySelector('.sx-screen[data-view="set"]');
      if (meSec && !meSec.querySelector('#sxAcctOpen, [data-acct-open]')) {
        var ab = document.createElement('button');
        ab.id = 'sxAcctOpen';
        ab.className = 'sx-btn sec';
        ab.type = 'button';
        ab.textContent = t('acct_open');
        ab.addEventListener('click', function () { openAcct(); });
        var aw = document.createElement('div');
        aw.className = 'sx-outwrap';
        aw.appendChild(ab);
        var out = meSec.querySelector('.sx-outwrap');
        if (out) meSec.insertBefore(aw, out); else meSec.appendChild(aw);
      }
    } catch (e) { console.error(e); }
    routePages();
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
        '<button class="sx-act" type="button" data-hw="' + esc(x.id) + '">' + esc(t(x.status === 'done' ? 'btn_view' : 'btn_open')) + '</button>' +
        '</div>';
    }
    paintHwList();
    var sc = host('sched');
    if (blank(sc)) {
      var h2 = '<div class="sx-fb"><section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('nav_sched')) + '</h2></div>';
      var when = D.nextSess ? fullDT(D.nextSess.starts_at) : '';
      if (!when && D.group) when = groupSchedule(D.group);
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
        '<div class="sx-task"><div class="sx-task-t"><b>' + D.pct + '%</b>' + progNoteHtml(D.curLv) + '</div></div>' +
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


  /* ---------- settings on the Account tab ----------
     One card for the things a student changes about their own account: appearance, notification
     preferences and the way out. Name, phone, language and password stay in the details sheet
     that already writes them through the portal's own calls. Preferences are kept on this device
     for now; making them follow the student across devices needs a column on profiles. */
  var NP_KEY = 'stepsy-notif-prefs';
  var npRemote = null;
  function npApply(d, o) {
    if (!o || typeof o !== 'object') return d;
    if (o.rem !== undefined) d.rem = String(o.rem);
    ['hw', 'msg', 'ann'].forEach(function (k) { if (o[k] !== undefined) d[k] = o[k] ? 1 : 0; });
    return d;
  }
  function notifPrefs() {
    var d = { rem: '30', hw: 1, msg: 1, ann: 1 };
    var o = npRemote;
    if (!o) { try { var raw = localStorage.getItem(NP_KEY); if (raw) o = JSON.parse(raw); } catch (e) { } }
    return npApply(d, o);
  }
  /* the preferences belong to the student's own profile row, so they follow the account to any
     device; the device copy keeps the switch instant while the write is in flight */
  function saveNotifPrefs(p) {
    try { localStorage.setItem(NP_KEY, JSON.stringify(p)); } catch (e) { }
    npRemote = p;
    try {
      if (sb && uid) {
        sb.from('profiles').update({ notification_prefs: p }).eq('id', uid).then(function (r) {
          setSay(r && r.error ? t('err_save') : t('set_saved'));
        }, function () { setSay(t('err_save')); });
        return true;
      }
    } catch (e) { }
    return false;
  }
  function loadNotifPrefs() {
    if (!sb || !uid) return;
    sb.from('profiles').select('notification_prefs').eq('id', uid).maybeSingle().then(function (r) {
      var o = r && r.data && r.data.notification_prefs;
      if (!o || typeof o !== 'object' || !Object.keys(o).length) return;
      npRemote = o;
      try { localStorage.setItem(NP_KEY, JSON.stringify(o)); } catch (e) { }
      var box = document.getElementById('sxSet');
      if (box) box.innerHTML = settingsHtml();
    }, function () { });
  }
  function themeMode() {
    var v = 'dark';
    try { v = localStorage.getItem(THEME_KEY) || 'dark'; } catch (e) { }
    return (v === 'light' || v === 'auto') ? v : 'dark';
  }
  function applyThemeMode(m) {
    try { localStorage.setItem(THEME_KEY, m); } catch (e) { }
    var lt = (m === 'light') || (m === 'auto' && !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches));
    document.documentElement.classList.toggle('theme-light', lt);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', lt ? '#F4F6FC' : '#1B2340');
    var tb = document.getElementById('themeBtn');
    if (tb) { tb.setAttribute('aria-pressed', lt ? 'true' : 'false'); }
  }
  function setSay(txt) {
    var m = document.getElementById('sxSetMsg');
    if (!m) return;
    m.textContent = txt || '';
    m.className = 'fl-msg' + (txt ? ' on ok' : '');
    if (txt) setTimeout(function () { if (m.textContent === txt) { m.textContent = ''; m.className = 'fl-msg'; } }, 1800);
  }
  function settingsHtml() {
    var p = notifPrefs(), m = themeMode();
    function seg(v, k) {
      return '<button type="button" class="sx-seg-b' + (m === v ? ' on' : '') + '" data-set-theme="' + v + '" aria-pressed="' + (m === v ? 'true' : 'false') + '">' + esc(t(k)) + '</button>';
    }
    function row(id, key, on) {
      return '<label class="sx-set-row"><span>' + esc(t(key)) + '</span>' +
        '<input type="checkbox" class="sx-sw" data-set-notif="' + id + '"' + (on ? ' checked' : '') + '></label>';
    }
    return '<h2 class="sx-h2">' + esc(t('set_h')) + '</h2>' +
      '<div class="sx-set">' +
      '<p class="sx-set-lab">' + esc(t('set_theme')) + '</p>' +
      '<div class="sx-seg" role="group">' + seg('light', 'set_day') + seg('dark', 'set_night') + seg('auto', 'set_auto') + '</div>' +
      '<p class="sx-set-lab">' + esc(t('set_notif')) + '</p>' +
      '<label class="sx-set-row"><span>' + esc(t('set_rem')) + '</span>' +
      '<select class="fl-in sx-set-sel" id="sxSetRem">' +
      '<option value="off"' + (p.rem === 'off' ? ' selected' : '') + '>' + esc(t('set_off')) + '</option>' +
      '<option value="15"' + (p.rem === '15' ? ' selected' : '') + '>' + esc(t('set_15')) + '</option>' +
      '<option value="30"' + (p.rem === '30' ? ' selected' : '') + '>' + esc(t('set_30')) + '</option>' +
      '<option value="60"' + (p.rem === '60' ? ' selected' : '') + '>' + esc(t('set_60')) + '</option>' +
      '</select></label>' +
      row('hw', 'set_hw', p.hw) + row('msg', 'set_msg', p.msg) + row('ann', 'set_ann', p.ann) +
      '<p class="fl-msg" id="sxSetMsg" role="status" aria-live="polite"></p>' +
      '</div>';
  }
  function paintSettings() {
    var meSec = root.querySelector('#sxSetHost');
    if (!meSec || document.getElementById('sxSet')) return;
    var box = document.createElement('div');
    box.className = 'sx-setwrap';
    box.id = 'sxSet';
    box.innerHTML = settingsHtml();
    meSec.insertBefore(box, meSec.firstChild);
    loadNotifPrefs();
    box.addEventListener('click', function (e) {
      var th = e.target.closest('[data-set-theme]');
      if (th) {
        var v = th.getAttribute('data-set-theme');
        applyThemeMode(v);
        Array.prototype.forEach.call(box.querySelectorAll('[data-set-theme]'), function (b) {
          var on = (b === th);
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        setSay(t('set_saved'));
        return;
      }
      if (e.target.closest('#sxSetOut')) {
        var lo = document.getElementById('logout') || document.getElementById('liveOut');
        if (lo) lo.click(); else if (sb) sb.auth.signOut().then(function () { location.reload(); });
      }
    });
    box.addEventListener('change', function (e) {
      var p = notifPrefs();
      var sw = e.target.closest('[data-set-notif]');
      if (sw) { p[sw.getAttribute('data-set-notif')] = sw.checked ? 1 : 0; if (!saveNotifPrefs(p)) setSay(t('set_saved')); return; }
      if (e.target.id === 'sxSetRem') { p.rem = e.target.value; if (!saveNotifPrefs(p)) setSay(t('set_saved')); }
    });
  }

  /* ---------- data ---------- */
  function loadData() {
    Promise.all([
      pickOne('profile', function () { return sb.from('profiles').select('full_name,name_en,email,person_code,phone,lang,role').eq('id', uid).maybeSingle(); }),
      pickOne('students', function () { return sb.from('students').select('level,level_no,progress,group_id').eq('id', uid).maybeSingle(); }),
      pickOne('student_progress', function () { return sb.from('student_progress').select('level_no,held,total,remaining,attendance_pct').eq('student_id', uid).maybeSingle(); }),
      pickArr('levels', function () { return sb.from('levels').select('no,code,name_ar,name_en').order('no'); })
    ]).then(function (res) {
      var prof = res[0] || {}, st = res[1] || null, pr = res[2] || null, lv = res[3] || null;
      /* this page belongs to students only: a teacher or admin session here is the portal's job to
         reject with its wrong-role notice, so never mount the student shell for it */
      if (String(prof.role || '').trim().toLowerCase() !== 'student') {
        /* a rejected session must not leave the student shell painted under the login card:
           the marker class lets the stylesheet hide the shell, the skeleton bars and the login
           card, so the portal's notice is the only thing left on the page */
        try { document.documentElement.classList.add('sx-reject'); } catch (e) {}
        try { document.body.classList.remove('sx-ready'); } catch (e) {}
        try { if (root && root.parentNode) root.parentNode.removeChild(root); root = null; } catch (e) {}
        return;
      }
      try { document.documentElement.classList.remove('sx-reject'); } catch (e) {}
      startShell();
      if (lv && lv.length) levels = lv.map(function (x) { return { ar: x.name_ar || x.code, en: x.name_en || x.code }; });
      var gid = st && st.group_id;
      Promise.all([
        gid ? pickOne('groups', function () { return sb.from('groups').select('id,name,schedule,days,start_time,duration_min').eq('id', gid).maybeSingle(); }) : Promise.resolve(null),
        gid ? pickArr('sessions', function () { return sb.from('sessions').select('id,starts_at,status,topic').eq('group_id', gid).order('starts_at'); }).then(function (a) { return (a || []).slice().sort(function (x, y) { return String(x.starts_at) < String(y.starts_at) ? -1 : 1; }); }) : Promise.resolve(null),
        gid ? pickArr('assignments', function () { return sb.from('assignments').select('id,group_id,title,due_at,instructions,url,file_path').eq('group_id', gid).order('due_at', { ascending: true }); }) : Promise.resolve(null),
        pickArr('submissions', function () { return sb.from('submissions').select('id,assignment_id,text,file_path,submitted_at,graded_at,grade,feedback').eq('student_id', uid); }),
        pickArr('payments', function () { return sb.from('payments').select('id,period,status,due_on').eq('student_id', uid).order('created_at', { ascending: false }).limit(6); }).then(function (a) { return (a || []).slice(0, 6); }),
        pickArr('materials', function () { return sb.from('materials').select('id,title,kind,url,file_path,level_no,group_id,created_at').order('created_at', { ascending: false }); })
      ]).then(function (r2) {
        D = model({ prof: prof, st: st, pr: pr, group: r2[0] || null, sessions: r2[1] || [], assigns: r2[2] || [], subs: r2[3] || [], pays: r2[4] || [], mats: r2[5] || [] });
        paint();
        paintNotifDot();
        distribute();
        paintReqs();
        loadReqs();
      });
    });
  }

  function model(x) {
    var now = new Date();
    /* the level this page shows must be the one the admin and the teacher show: students.level
       is the field the admin edits (admin_update_student), so it wins here too. This used to
       prefer student_progress.level_no, so a stray progress row (level 2 for a student the
       admin has at level 1) made the student read a different level than his own record. */
    var curLv = (x.st && (Number(x.st.level) || Number(x.st.level_no))) || (x.pr && x.pr.level_no) || 1;
    var pct = Math.max(0, Math.min(100, Number((x.st && x.st.progress) || 0)));

    var subMap = {};
    (x.subs || []).forEach(function (s) { subMap[s.assignment_id] = s; });

    var tasks = (x.assigns || []).map(function (a) {
      var due = a.due_at ? new Date(a.due_at) : null;
      var status;
      if (subMap[a.id]) status = 'done';
      else if (due && due.getTime() < now.getTime()) status = 'late';
      else if (due && sameDay(due, now)) status = 'today';
      else status = 'soon';
      return { id: a.id, title: a.title || '', due: due, status: status, a: a };
    });
    var rank = { late: 0, today: 1, soon: 2, done: 3 };
    tasks.sort(function (a, b) { return (rank[a.status] - rank[b.status]) || ((a.due ? a.due.getTime() : 0) - (b.due ? b.due.getTime() : 0)); });

    var nextSess = null;
    (x.sessions || []).forEach(function (s) {
      if (nextSess || !s.starts_at || s.status === 'cancelled') return;
      if (new Date(s.starts_at).getTime() > now.getTime() - 30 * 60000) nextSess = s;
    });

    var upcoming = (x.sessions || []).filter(function (s) {
      return s.starts_at && (!s.status || s.status === 'scheduled') && Date.parse(s.starts_at) >= now.getTime();
    }).sort(function (a, b) { return Date.parse(a.starts_at) - Date.parse(b.starts_at); });

    return { now: now, curLv: curLv, pct: pct, tasks: tasks, nextSess: nextSess, upcoming: upcoming, group: x.group, prof: x.prof, assigns: x.assigns || [], subs: subMap, mats: x.mats || [], st: x.st || null };
  }

  /* ---------- home ---------- */
  function upcomingHtml(rows) {
    if (!rows || !rows.length) return '';
    return '<section class="sx-block sx-upcoming" aria-labelledby="sxUpcomingTitle">' +
      '<div class="sx-block-h"><h2 id="sxUpcomingTitle">' + esc(t('c_upcoming')) + '</h2></div>' +
      '<ol class="sx-upcoming-list">' + rows.map(function (s) {
        return '<li><time class="sx-session-time" datetime="' + esc(s.starts_at) + '">' + esc(fullDT(s.starts_at)) + '</time>' +
          (s.topic ? '<small>' + esc(s.topic) + '</small>' : '') + '</li>';
      }).join('') + '</ol></section>';
  }

  /* the homework tab list, re-rendered on every paint so a row always shows the state it is
     actually in: every task stays listed, including the ones already submitted, because the
     assignment sheet is the only place a student can read what they sent or withdraw it */
    /* materials for this student: the level's own materials plus the ones for everyone, never
     another group's. Files live in the materials bucket behind /api/files, same gateway the
     homework attachments use. */
  function matsFor() {
    var lvl = D && D.st && (D.st.level_no || D.st.level);
    var gid = D && D.st && D.st.group_id;
    return (D.mats || []).filter(function (m) {
      if (m.group_id && gid && m.group_id !== gid) return false;
      if (m.level_no && lvl && Number(m.level_no) !== Number(lvl)) return false;
      return true;
    });
  }
  /* the same approved filter row as «واجباتي»: a title search, then the kinds as chips */
  var MATF = { q: '', k: '' };
  function matsHtml() {
    var all = matsFor();
    var mq = String(MATF.q || '').trim().toLowerCase();
    var list = all.filter(function (m) {
      if (MATF.k && (m.kind || '') !== MATF.k) return false;
      if (mq && String(m.title || '').toLowerCase().indexOf(mq) < 0) return false;
      return true;
    });
    var kcnt = { all: all.length };
    all.forEach(function (m) { kcnt[m.kind || ''] = (kcnt[m.kind || ''] || 0) + 1; });
    var h = '<section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('nav_mats')) + '</h2></div>';
    if (all.length) {
      h += '<input class="sx-in sx-flt-q" id="matFq" type="search" autocomplete="off" placeholder="' + esc(hwTxt('بحث باسم المادة', 'Search materials')) + '" value="' + esc(MATF.q || '') + '">';
      h += '<div class="sx-hwf">' +
        [['', hwTxt('الكل', 'All'), kcnt.all]].concat([['file', 'mk_file'], ['link', 'mk_link'], ['live', 'mk_live']].map(function (o) {
          return [o[0], t(o[1]) || o[1], kcnt[o[0]] || 0];
        })).map(function (o) {
          return '<button class="sx-chip sx-flt-chip' + (MATF.k === o[0] ? ' on' : '') + '" type="button" data-matf="' + esc(o[0]) + '">' + esc(o[1]) + ' · ' + o[2] + '</button>';
        }).join('') + '</div>';
    }
    if (!all.length) h += '<p class="sx-empty">' + esc(t('mats_none')) + '</p>';
    else if (!list.length) h += '<p class="sx-empty">' + esc(hwTxt('مفيش مواد بالفلتر ده', 'No materials match this filter')) + '</p>';
    list.forEach(function (m) {
      h += '<div class="sx-task"><div class="sx-task-t"><b>' + esc(m.title || '') + '</b>' +
        (m.kind ? '<small>' + esc(t('mk_' + m.kind) || m.kind) + '</small>' : '') + '</div>' +
        (m.url
          ? '<a class="sx-act" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(t('btn_open')) + '</a>'
          : '<button class="sx-act" type="button" data-matfile="' + esc(m.file_path || '') + '">' + esc(t('btn_open')) + '</button>') +
        '</div>';
    });
    return h + '</section>';
  }
  function paintMats() {
    var host = root && root.querySelector('#sxMats');
    if (!host) return;
    if (host.getAttribute('data-done') === '1') return;
    host.innerHTML = '<div class="sx-fb">' + matsHtml() + '</div>';
    bindMats(host);
    host.setAttribute('data-done', '1');
  }

  function bindMats(el) {
    var q = el.querySelector('#matFq');
    if (q) {
      q.addEventListener('input', function () {
        MATF.q = q.value;
        var host = root.querySelector('#sxMats');
        if (host) host.setAttribute('data-done', '0');
        paintMats();
        var again = root.querySelector('#matFq');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
    Array.prototype.forEach.call(el.querySelectorAll('[data-matf]'), function (b) {
      b.addEventListener('click', function () {
        MATF.k = b.getAttribute('data-matf') || '';
        var host = root.querySelector('#sxMats');
        if (host) host.setAttribute('data-done', '0');
        paintMats();
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-matfile]'), function (b) {
      b.addEventListener('click', function () {
        var path = b.getAttribute('data-matfile');
        if (!path) return;
        fetchFile('/api/files?b=materials&p=' + encodeURIComponent(path), { redirect: 'follow' })
          .then(function (x) { return (x && x.ok) ? x.blob() : null; })
          .then(function (bl) { if (!bl) return; window.open(URL.createObjectURL(bl), '_blank'); });
      });
    });
  }

/* the approved filter row on «واجباتي»: a title search and the quick states, nothing else */
var HWF = { q: '', st: 'all' };
function hwTxt(ar, en) {
  var enUI = false;
  try { enUI = localStorage.getItem('stepsy-lang') === 'en'; } catch (e) {}
  return enUI ? en : ar;
}
function paintHwList() {
    if (!root || !D) return;
    var el = root.querySelector('[data-embed="hw"]');
    if (!el) return;
    var all = D.tasks || [];
    var hq = String(HWF.q || '').trim().toLowerCase();
    var list = all.filter(function (x) {
      if (HWF.st !== 'all' && x.status !== HWF.st) return false;
      if (hq && String(x.title || '').toLowerCase().indexOf(hq) < 0) return false;
      return true;
    });
    var cnt2 = { all: all.length };
    all.forEach(function (x) { cnt2[x.status] = (cnt2[x.status] || 0) + 1; });
    var hwSearch = all.length ? '<input class="sx-in sx-flt-q" id="hwFq" type="search" autocomplete="off" placeholder="' + esc(hwTxt('بحث باسم الواجب', 'Search homework')) + '" value="' + esc(HWF.q || '') + '">' : '';
    var hwRow = all.length ? '<div class="sx-hwf">' +
      [['all', 'الكل'], ['late', 'متأخر'], ['today', 'النهاردة'], ['soon', 'قادم'], ['done', 'اتسلّم']].map(function (o) {
        return '<button class="sx-chip sx-flt-chip' + (HWF.st === o[0] ? ' on' : '') + '" type="button" data-hwf="' + o[0] + '">' + esc(hwTxt(o[1], o[0] === 'all' ? 'All' : (o[0] === 'late' ? 'Late' : (o[0] === 'today' ? 'Today' : (o[0] === 'soon' ? 'Upcoming' : 'Submitted'))))) + ' · ' + (cnt2[o[0]] || 0) + '</button>';
      }).join('') + '</div>' : '';
    var h = '<div class="sx-fb"><section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('nav_hw')) + '</h2></div>';
    h += hwSearch + hwRow;
    if (!list.length) h += '<p class="sx-empty">' + esc(all.length ? hwTxt('مفيش واجبات بالفلتر ده', 'No homework matches this filter') : t('tasks_none')) + '</p>';
    list.forEach(function (x) {
      h += '<div class="sx-task"><div class="sx-task-t"><b>' + esc(x.title) + '</b>' +
        (x.due ? '<small>' + esc(t('due', { d: fullDT(x.due) })) + '</small>' : '') + '</div>' +
        '<span class="sx-chip ' + x.status + '">' + esc(t('st_' + x.status)) + '</span>' +
        '<button class="sx-act" type="button" data-hw="' + esc(x.id) + '">' + esc(t(x.status === 'done' ? 'btn_view' : 'btn_open')) + '</button>' +
        '</div>';
    });
    /* the materials used to sit under the homework list; they have their own tab now */
    el.innerHTML = h + '</section></div>';
  }

  function paint() {
    if (!D || !root) return;
    var top = root.querySelector('#sxHomeTop');
    if (!top) return;

    /* the greeting follows the interface language: the stored English name when there is one,
       otherwise the automatic transliteration, so an English screen never greets someone in Arabic */
    var enUI = false;
    try { enUI = localStorage.getItem('stepsy-lang') === 'en'; } catch (e) {}
    var arName = ((D.prof && (D.prof.full_name || D.prof.email)) || '').trim();
    var name = arName;
    if (enUI && D.prof) {
      name = D.prof.name_en || (D.prof.full_name && window.STEPSY_LAT ? window.STEPSY_LAT(D.prof.full_name) : arName) || arName;
    }
    var first = name.split(/\s+/)[0] || name;
    var hour = D.now.getHours();

    var h = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc((hour < 12 ? t('greet_m') : t('greet_e')) + ' ' + first) + '</h2>' +
      '<p>' + esc(t('role') + ' · ') + '<span class="sx-lv-s">' + esc(progNoteShort(D.curLv)) + '</span><span class="sx-lv-f">' + esc(progNote(D.curLv)) + '</span></p>' +
      (D.prof && D.prof.person_code ? '<p class="sx-id"><span dir="ltr">' + esc(D.prof.person_code) + '</span> <button type="button" class="sx-ic" data-idcopy="' + esc(D.prof.person_code) + '" aria-label="' + esc(t('id_copy')) + '">⧉</button></p>' : '') + '</div>' +
      '<button class="sx-ic" type="button" id="sxBell" aria-label="' + esc(t('notif_h')) + '">' + IC.bell + '<i class="sx-dot" id="sxDot" hidden></i></button></div>';
    var late = D.tasks.filter(function (x) { return x.status === 'late'; });
    var today = D.tasks.filter(function (x) { return x.status === 'today'; });
    var soon = D.tasks.filter(function (x) { return x.status === 'soon'; });
    var pick = late[0] || today[0] || null;

    /* 1. the one banner: what to do next */
    if (pick) {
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
      sessTxt = groupSchedule(D.group);
      sessSub = t('c_session');
    } else {
      sessTxt = t('c_session_none');
    }
    var upHtml = upcomingHtml(D.upcoming);
    h += '<div class="sx-home-grid' + (upHtml ? '' : ' sx-home-grid--single') + '"><div class="sx-home-plan">';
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
      '<small><span>' + esc(String(progNote(D.curLv)).split(' \u00b7 ')[0]) + '</span><span>' + esc(String(progNote(D.curLv)).split(' \u00b7 ')[1] || '') + '</span></small>' +
      '</button>' +
      '</div>' + upHtml + '</div>';

    /* 3. my tasks - the banner above already shows the first one, so it is not listed again */
    var pickId = pick ? pick.id : null;
    var open = D.tasks.filter(function (x) { return x.status !== 'done' && x.id !== pickId; }).slice(0, 3);
    if (open.length) {
      h += '<section class="sx-block"><div class="sx-block-h"><h2>' + esc(t('nav_hw')) + '</h2></div>';
      open.forEach(function (x) {
        h += '<div class="sx-task">' +
          '<div class="sx-task-t"><b>' + esc(x.title) + '</b>' +
          (x.due ? '<small>' + esc(t('due', { d: fullDT(x.due) })) + '</small>' : '') + '</div>' +
          '<span class="sx-chip ' + x.status + '">' + esc(t('st_' + x.status)) + '</span>' +
          '<button class="sx-act" type="button" data-hw="' + esc(x.id) + '">' + esc(t('btn_open')) + '</button>' +
          '</div>';
      });
      h += '</section>';
    }
    h += '</div>';

    top.innerHTML = h;
    paintHwList();
    paintNotifDot();
  }

  function openHomework(id) {
    if (assignOf(id)) { openAssign(id); return; }
    /* not in the model yet (data still loading): show the tab rather than nothing */
    go('hw');
  }

  /* ---------- assignment detail + submission ----------
     "Open" on an assignment and "Submit homework" on the home banner used to end at the same
     dead end: a tab switch, or a click on a button that only exists inside the hidden legacy
     container. This is the screen both of them open now: what the assignment asks for, what
     the student already sent, the grade once it is back, and the submission form itself. */
  var hwSh = null, hwCur = null;
  var HW_FILE_MAX = 5 * 1024 * 1024;
  var HW_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

  function sessTok() {
    return sb.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session;
      return (s && s.access_token) || null;
    }, function () { return null; });
  }
  /* the portal's file gateway: /api/files with the caller's access token */
  function uploadFile(bucket, path, file, cb) {
    sessTok().then(function (tok) {
      if (!tok) { cb({ message: 'no session' }); return; }
      var fd = new FormData();
      fd.append('bucket', bucket); fd.append('path', path); fd.append('file', file, file.name || 'file');
      fetch('/api/files', { method: 'POST', headers: { Authorization: 'Bearer ' + tok }, body: fd })
        .then(function (r) {
          return r.json().then(function (j) { return { ok: r.ok, j: j || {} }; }, function () { return { ok: r.ok, j: {} }; });
        })
        .then(function (x) { if (x.ok) cb(null, path); else cb(x.j.error || { message: 'upload failed' }); },
          function (e) { cb({ message: String(e) }); });
    });
  }
  /* removing the stored file through the same gateway the upload used. Nothing else can reach an
     object once its row is gone (the gateway refuses a path with no row), so a withdraw that only
     deleted the row left the file in the bucket for good. */
  function deleteFile(bucket, path, cb) {
    if (!path) { cb(null); return; }
    sessTok().then(function (tok) {
      if (!tok) { cb({ message: 'no session' }); return; }
      var u = '/api/files?b=' + encodeURIComponent(bucket) + '&p=' + encodeURIComponent(path);
      fetch(u, { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } })
        .then(function (r) { cb(r.ok ? null : { message: 'delete failed ' + r.status }); },
              function (e) { cb({ message: String(e) }); });
    });
  }
  /* A student's click must never land on a 401. getSession() hands back whatever token is in
     storage, and if it has just expired the first request is refused while supabase-js refreshes
     in the background - the second click then works. So: on 401, refresh once and retry the same
     request before giving up. */
  function fetchFile(url, opts) {
    return sessTok().then(function (tok) {
      if (!tok) return null;
      var o = Object.assign({}, opts || {}, { headers: Object.assign({}, (opts && opts.headers) || {}, { Authorization: 'Bearer ' + tok }) });
      return fetch(url, o).then(function (r) {
        if (r.status !== 401) return r;
        return sb.auth.refreshSession().then(function (x) {
          var t2 = x && x.data && x.data.session && x.data.session.access_token;
          if (!t2) return r;
          o.headers.Authorization = 'Bearer ' + t2;
          return fetch(url, o);
        }).catch(function () { return r; });
      });
    });
  }
  function openFile(bucket, path) {
    if (!path) return;
    sessTok().then(function (tok) {
      if (!tok) return;
      var u = '/api/files?b=' + encodeURIComponent(bucket) + '&p=' + encodeURIComponent(path);
      fetchFile(u, { redirect: 'follow' }).then(function (r) {
        if (!r || !r.ok) return null;
        return r.blob();
      }).then(function (b) {
        if (!b) return;
        var ou = URL.createObjectURL(b);
        var w = window.open(ou, '_blank', 'noopener');
        if (!w) {
          var a = document.createElement('a');
          a.href = ou; a.target = '_blank'; a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove();
        }
        setTimeout(function () { URL.revokeObjectURL(ou); }, 180000);
      }, function () {});
    });
  }
  function safeName(n) { return String(n || 'file').replace(/[^\w.\-]+/g, '_').slice(-80); }
  function assignOf(id) {
    var list = (D && D.assigns) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function subOf(id) { return (D && D.subs && D.subs[id]) || null; }

  function hwSheet() {
    var p = document.getElementById('sxHw');
    if (p) return p;
    p = el('<div class="sx-sheet" id="sxHw"><div class="sx-scrim" data-hclose></div>' +
      '<div class="sx-panel" role="dialog" aria-modal="true"><div class="sx-panel-h"><h2 id="sxHwH"></h2>' +
      '<button class="sx-ic" type="button" data-hclose aria-label="' + esc(t('close')) + '">' + IC.close + '</button></div>' +
      '<div class="sx-panel-b" id="sxHwB"></div></div></div>');
    document.body.appendChild(p);
    p.addEventListener('click', function (e) {
      if (e.target.closest('[data-hclose]')) { closeHw(); return; }
      if (e.target.closest('#sxHwAtt')) {
        var a = hwCur ? assignOf(hwCur) : null;
        openFile('materials', a && a.file_path);
        return;
      }
      var b = e.target.closest('#sxHwGo');
      if (b) { sendSub(b); return; }
      if (e.target.closest('#sxHwWd')) { wdConfirm(true); return; }
      if (e.target.closest('#sxHwWdNo')) { wdConfirm(false); return; }
      var wy = e.target.closest('#sxHwWdYes');
      if (wy) withdrawSub(wy);
    });
    return p;
  }
  function closeHw() {
    var p = document.getElementById('sxHw');
    if (p) p.classList.remove('open');
    document.documentElement.style.overflow = '';
    hwCur = null;
  }
  function hwSay(txt, okv) {
    var m = document.getElementById('sxHwMsg');
    if (!m) return;
    m.textContent = txt || '';
    m.className = 'fl-msg' + (txt ? ' on' : '') + (okv ? ' ok' : ' err');
  }
  /* the withdraw link swaps itself for a confirm row; nothing is deleted on the first click */
  function wdConfirm(on) {
    var w = document.getElementById('sxHwWdWrap'), c = document.getElementById('sxHwWdC');
    if (!w || !c) return;
    w.hidden = !!on;
    c.hidden = !on;
    var y = document.getElementById('sxHwWdYes');
    if (on && y) { try { y.focus(); } catch (e) {} }
  }
  function taskStatus(a, hasSub) {
    var now = new Date();
    var due = a && a.due_at ? new Date(a.due_at) : null;
    if (hasSub) return 'done';
    if (due && due.getTime() < now.getTime()) return 'late';
    if (due && sameDay(due, now)) return 'today';
    return 'soon';
  }
  /* withdraw: delete the student's own row, then put the sheet back to the unsubmitted state
     (deadline chip, empty answer, plain submit). The database only allows this while
     graded_at is null, so a refused delete is reported instead of shown as a success. */
  function withdrawSub(btn) {
    var a = hwCur ? assignOf(hwCur) : null;
    var s = a ? subOf(a.id) : null;
    if (!a || !s) return;
    if (s.graded_at) { hwSay(t('hwd_wd_graded')); return; }
    /* the path has to be read before the row goes: after the delete nothing in the app knows it */
    var gonePath = s.file_path || null;
    btn.disabled = true;
    /* match on the pair, not the row id: right after a submit the in-memory copy has no id yet,
       and (assignment_id, student_id) is unique, so this always names exactly the student's own row */
    sb.from('submissions').delete().eq('assignment_id', a.id).eq('student_id', uid).select('id').then(function (r) {
      btn.disabled = false;
      if (r && r.error) { console.error(r.error); hwSay(t('err_save')); return; }
      if (!(r && r.data && r.data.length)) { hwSay(t('err_save')); return; }
      /* the row is gone, so the file goes with it: the withdraw is the only thing that knows the
         path, and a failed file delete must not be reported as a failed withdraw */
      deleteFile('submissions', gonePath, function (e) { if (e) console.error('withdraw file delete failed', e); });
      if (D) {
        if (D.subs) delete D.subs[a.id];
        (D.tasks || []).forEach(function (x) { if (x.id === a.id) x.status = taskStatus(a, false); });
        (D.tasks || []).sort(function (x, y) {
          var rank = { late: 0, today: 1, soon: 2, done: 3 };
          return (rank[x.status] - rank[y.status]) || ((x.due ? x.due.getTime() : 0) - (y.due ? y.due.getTime() : 0));
        });
      }
      paint();
      openAssign(a.id);
      hwSay(t('hwd_wd_done'), true);
    }, function () { btn.disabled = false; hwSay(t('err_save')); });
  }
  function hwHtml(a) {
    var s = subOf(a.id);
    var due = a.due_at ? asDate(a.due_at) : null;
    var late = due && !s && due.getTime() < Date.now();
    var chip = s ? (s.graded_at ? '<span class="sx-chip done">' + esc(t('st_done')) + '</span>' : '<span class="sx-chip soon">' + esc(t('hwd_sent')) + '</span>')
      : (late ? '<span class="sx-chip late">' + esc(t('st_late')) + '</span>' : '<span class="sx-chip soon">' + esc(t('hwd_open')) + '</span>');
    var h = '<div class="fl-tags">' + chip +
      (due ? '<span class="fl-tag">' + esc(t('hwd_due')) + ': ' + esc(fullDT(due)) + '</span>' : '') +
      (s && s.submitted_at ? '<span class="fl-tag ok">' + esc(t('hwd_sent')) + ' · ' + esc(fullDT(s.submitted_at)) + '</span>' : '') + '</div>';
    if (a.instructions) h += '<p class="fl-body">' + esc(a.instructions) + '</p>';
    if (a.url) h += '<div class="fl-att"><a class="sx-btn sec" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(t('hwd_open_att')) + '</a></div>';
    else if (a.file_path) h += '<div class="fl-att"><button class="sx-btn sec" type="button" id="sxHwAtt">' + esc(t('hwd_open_att')) + '</button></div>';
    if (s && s.graded_at) {
      h += '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('hwd_grade')) + '</h2>' +
        '<span class="fl-tag ok">' + esc((s.grade == null ? '—' : s.grade) + ' / 10') + '</span></div>' +
        (s.feedback ? '<p class="fl-body">' + esc(s.feedback) + '</p>' : '') + '</div>' +
        '<p class="fl-hint">' + esc(t('hwd_wd_graded')) + '</p>';
    }
    h += '<div class="fl-sep"></div>' +
      '<label class="fl-field"><span>' + esc(t('hwd_answer')) + '</span><textarea class="fl-in" id="sxHwText" rows="5" maxlength="2000" placeholder="' + esc(t('hwd_answer_ph')) + '">' + esc(s && s.text ? s.text : '') + '</textarea></label>' +
      '<label class="fl-field"><span>' + esc(t('hwd_file')) + '</span><input class="fl-in" id="sxHwFile" type="file" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"></label>' +
      (s && s.file_path ? '<p class="fl-hint">' + esc(t('hwd_current')) + ': <span dir="ltr">' + esc(String(s.file_path).split('/').pop()) + '</span></p>' : '') +
      '<button class="sx-btn pri" type="button" id="sxHwGo" style="width:100%">' + esc(s ? t('hwd_resend') : t('hwd_send')) + '</button>' +
      '<p class="fl-msg" id="sxHwMsg" role="status" aria-live="polite"></p>' +
      /* withdraw: only while a submission exists and the teacher has not graded it yet
         (the database refuses a student delete once graded_at is set). A quiet link under the
         primary button, with its own confirm step, so it never competes with submit. */
      (s && !s.graded_at ?
        '<div class="fl-wd" id="sxHwWdWrap">' +
        '<button class="fl-wd-btn" type="button" id="sxHwWd">' + esc(t('hwd_withdraw')) + '</button>' +
        '</div>' +
        '<div class="fl-wd-c" id="sxHwWdC" hidden>' +
        '<p class="fl-wd-q">' + esc(t('hwd_wd_q')) + '</p>' +
        '<div class="fl-wd-row">' +
        '<button class="fl-wd-yes" type="button" id="sxHwWdYes">' + esc(t('hwd_wd_yes')) + '</button>' +
        '<button class="fl-wd-no" type="button" id="sxHwWdNo">' + esc(t('hwd_wd_no')) + '</button>' +
        '</div></div>' : '');
    return h;
  }
  function openAssign(id) {
    var a = assignOf(id);
    if (!a) { go('hw'); return; }
    hwCur = id;
    var p = hwSheet();
    var head = p.querySelector('#sxHwH');
    if (head) head.textContent = a.title || t('nav_hw');
    p.querySelector('#sxHwB').innerHTML = hwHtml(a);
    p.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
  }
  function sendSub(btn) {
    var a = hwCur ? assignOf(hwCur) : null;
    if (!a) return;
    var tEl = document.getElementById('sxHwText'), fEl = document.getElementById('sxHwFile');
    var txt = (tEl && tEl.value || '').trim();
    var f = fEl && fEl.files && fEl.files[0];
    var cur = subOf(a.id);
    if (!txt && !f && !(cur && cur.file_path)) { hwSay(t('hwd_need')); return; }
    if (f && f.size > HW_FILE_MAX) { hwSay(t('hwd_big')); return; }
    if (f && HW_FILE_TYPES.indexOf(f.type) === -1) { hwSay(t('hwd_type')); return; }
    btn.disabled = true;
    var save = function (path) {
      var row = { assignment_id: a.id, student_id: uid, text: txt || null, submitted_at: new Date().toISOString() };
      if (path) { row.file_path = path; row.storage = 'r2'; }
      sb.from('submissions').upsert(row, { onConflict: 'assignment_id,student_id' }).then(function (r) {
        btn.disabled = false;
        if (r && r.error) { console.error(r.error); hwSay(t('err_save')); return; }
        if (D) {
          D.subs = D.subs || {};
          D.subs[a.id] = Object.assign({}, cur || {}, {
            text: txt || null,
            submitted_at: row.submitted_at,
            file_path: path || (cur && cur.file_path) || null,
            graded_at: (cur && cur.graded_at) || null
          });
          (D.tasks || []).forEach(function (x) { if (x.id === a.id) x.status = 'done'; });
        }
        paint();
        openAssign(a.id);
        hwSay(t('hwd_saved'), true);
      }, function () { btn.disabled = false; hwSay(t('err_save')); });
    };
    if (f) {
      hwSay(t('hwd_uploading'), true);
      uploadFile('submissions', uid + '/' + a.id + '/' + Date.now() + '-' + safeName(f.name), f, function (err, path) {
        if (err) { btn.disabled = false; hwSay(t('err_save')); return; }
        save(path);
      });
    } else save(null);
  }

  /* ---------- my requests ----------
     The admin page already has a "Student requests" queue; the student side had no way to put
     anything in it. This block sits in the account screen: the requests already sent with their
     status, and a "new request" sheet that writes through create_request, the same RPC the
     portal's own attendance-dispute button uses. */
  function reqTypeName(k) {
    var m = { absence: 'req_t_absence', group_change: 'req_t_group', renewal: 'req_t_renewal', name_change: 'req_t_name', other: 'req_t_other' };
    return t(m[k] || 'req_t_other');
  }
  /* the portal's own account screen lists requests too (read-only, and it keeps showing a row
     after the student deletes it). This block replaces it, so the old list is hidden by CSS,
     which also survives a portal re-render on a language switch. */
  function hideOldReqs() {
    if (!document.getElementById('sxHideOldReqs')) {
      var st = document.createElement('style');
      st.id = 'sxHideOldReqs';
      st.textContent = '#myReqs,h2.pt-sec-h:has(+#myReqs){display:none!important}';
      document.head.appendChild(st);
    }
    var old = document.getElementById('myReqs');
    if (old && old.previousElementSibling && old.previousElementSibling.tagName === 'H2') {
      old.previousElementSibling.style.display = 'none';
    }
  }
  /* a slow answer from an earlier read must not overwrite a newer one: the page-load read can
     land after the read that follows a create and repaint the list as empty */
  var reqSeq = 0;
  /* a confirmation for the list itself (the create sheet closes on success, so its own message
     would close with it); paintReqs shows it once and then forgets it */
  var reqNote = '';
  var reqOpen = false;
  function paintReqs() {
    if (!root) return;
    var host = root.querySelector('#sxReqs');
    if (!host) return;
    hideOldReqs();
    var rows = (D && D.reqs) || [];
    /* the requests section is closed by default: the heading carries the count and nothing else
       is in the way until the student opens it */
    var h = '<div class="sx-acc" id="sxReqAcc">' +
      '<button class="sx-acc-h" type="button" data-reqacc aria-expanded="' + (reqOpen ? 'true' : 'false') + '" aria-controls="sxReqB">' +
        '<span class="sx-acc-t">' + esc(t('req_h')) + '</span>' +
        (rows.length ? '<span class="sx-acc-n">' + rows.length + '</span>' : '') +
        '<svg class="sx-acc-i" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' +
      '</button>' +
      '<div class="sx-acc-b" id="sxReqB"' + (reqOpen ? '' : ' hidden') + '>' +
      '<div class="fl-block-h">' +
      '<button class="sx-btn pri fl-new" type="button" data-newreq>' + esc(t('req_new')) + '</button></div>' +
      '<p class="fl-msg' + (reqNote ? ' on ok' : '') + '" id="sxReqMsg2" role="status" aria-live="polite">' + esc(reqNote) + '</p>';
    reqNote = '';
    if (!rows.length) {
      h += '<p class="sx-empty">' + esc(t('req_none')) + '</p>';
    } else {
      h += '<div class="fl-list">' + rows.map(function (x) {
        var st = x.status === 'done' ? ['ok', t('req_st_done')] : (x.status === 'rejected' ? ['no', t('req_st_rejected')] : ['warn', t('req_st_open')]);
        var d = asDate(x.created_at);
        /* a student can take back a request that is still waiting; once it is answered the
           delete is refused, so the control is not offered at all */
        var isOpen = !(x.status === 'done' || x.status === 'rejected');
        return '<div class="fl-req"><div class="fl-req-h"><b>' + esc(reqTypeName(x.type)) + '</b>' +
          '<span class="fl-tag ' + st[0] + '">' + esc(st[1]) + '</span></div>' +
          (x.body ? '<p>' + esc(x.body) + '</p>' : '') +
          (d ? '<small>' + esc(fullDT(d)) + '</small>' : '') +
          (isOpen ? '<button class="fl-wd-btn" type="button" data-reqdel="' + esc(x.id) + '">' + esc(t('req_del')) + '</button>' +
            '<div class="fl-wd-c" id="sxRdC-' + esc(x.id) + '" hidden><p class="fl-wd-q">' + esc(t('req_del_q')) + '</p>' +
            '<div class="fl-wd-row"><button class="fl-wd-yes" type="button" data-reqyes="' + esc(x.id) + '">' + esc(t('req_del_yes')) + '</button>' +
            '<button class="fl-wd-no" type="button" data-reqno="' + esc(x.id) + '">' + esc(t('req_del_no')) + '</button></div></div>' : '') +
          '</div>';
      }).join('') + '</div>';
    }
    h += '</div></div>';
    host.innerHTML = h;
  }
  /* the portal's own account panel can file the same request; it calls this hook */
  window.STEPSY_REFRESH_REQS = function () { try { loadReqs(); } catch (e) {} };
  function reqFlash(txt, okv) {
    var m = document.getElementById('sxReqMsg2');
    if (!m) return;
    m.textContent = txt || '';
    m.className = 'fl-msg' + (txt ? ' on' : '') + (okv ? ' ok' : '');
  }
  /* a student takes back a request that is still waiting. The delete names the row and the owner,
     and the database refuses it once the request is answered, so an empty answer means refused. */
  function delReq(id, btn) {
    if (!sb || !uid || !id) return;
    btn.disabled = true;
    sb.from('requests').delete().eq('id', id).eq('student_id', uid).select('id').then(function (r) {
      btn.disabled = false;
      if (r && r.error) { console.error(r.error); reqFlash(t('err_save')); return; }
      if (!(r && r.data && r.data.length)) { reqFlash(t('req_del_locked')); return; }
      if (D && D.reqs) D.reqs = D.reqs.filter(function (x) { return x.id !== id; });
      paintReqs();
      reqFlash(t('req_del_done'), true);
    }, function () { btn.disabled = false; reqFlash(t('err_save')); });
  }

  function loadReqs() {
    if (!sb || !uid || !D) return;
    var mine = ++reqSeq;
    sb.from('requests').select('id,type,body,status,created_at,handled_at').eq('student_id', uid)
      .order('created_at', { ascending: false }).limit(20).then(function (r) {
        if (!D || mine !== reqSeq) return;
        D.reqs = (r && !r.error && r.data) || [];
        paintReqs();
      }, function () { if (D) { D.reqs = D.reqs || []; paintReqs(); } });
  }
  function reqSheet() {
    var p = document.getElementById('sxReq');
    if (p) return p;
    p = el('<div class="sx-sheet" id="sxReq"><div class="sx-scrim" data-rclose></div>' +
      '<div class="sx-panel" role="dialog" aria-modal="true"><div class="sx-panel-h"><h2>' + esc(t('req_new')) + '</h2>' +
      '<button class="sx-ic" type="button" data-rclose aria-label="' + esc(t('close')) + '">' + IC.close + '</button></div>' +
      '<div class="sx-panel-b">' +
      '<label class="fl-field"><span>' + esc(t('req_type')) + '</span><select class="fl-in" id="sxReqType">' +
      ['absence', 'group_change', 'renewal', 'other'].map(function (k) {
        return '<option value="' + k + '">' + esc(reqTypeName(k)) + '</option>';
      }).join('') + '</select></label>' +
      '<label class="fl-field"><span>' + esc(t('req_body')) + '</span><textarea class="fl-in" id="sxReqBody" rows="4" maxlength="500" placeholder="' + esc(t('req_body_ph')) + '"></textarea></label>' +
      '<button class="sx-btn pri" type="button" id="sxReqGo" style="width:100%">' + esc(t('req_send')) + '</button>' +
      '<p class="fl-msg" id="sxReqMsg" role="status" aria-live="polite"></p>' +
      '</div></div></div>');
    document.body.appendChild(p);
    p.addEventListener('click', function (e) {
      if (e.target.closest('[data-rclose]')) { p.classList.remove('open'); document.documentElement.style.overflow = ''; return; }
      var b = e.target.closest('#sxReqGo');
      if (b) sendReq(b);
    });
    return p;
  }
  function reqSay(txt, okv) {
    var m = document.getElementById('sxReqMsg');
    if (!m) return;
    m.textContent = txt || '';
    m.className = 'fl-msg' + (txt ? ' on' : '') + (okv ? ' ok' : ' err');
  }
  function openReq() {
    var p = reqSheet();
    reqSay('');
    p.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
  }
  function sendReq(btn) {
    var ty = document.getElementById('sxReqType'), body = document.getElementById('sxReqBody');
    var v = (body && body.value || '').trim();
    if (!v) { reqSay(t('req_need')); return; }
    btn.disabled = true;
    sb.rpc('create_request', { p_type: (ty && ty.value) || 'other', p_body: v, p_session_id: null }).then(function (r) {
      btn.disabled = false;
      if (r && r.error) { console.error(r.error); reqSay(t('err_save')); return; }
      if (body) body.value = '';
      /* close the sheet so the new row (with its delete control) is visible, and read the list
         twice: the write is committed but the first read can still race an older in-flight one */
      var sh = document.getElementById('sxReq');
      if (sh) { sh.classList.remove('open'); document.documentElement.style.overflow = ''; }
      reqNote = t('req_sent');
      loadReqs();
      setTimeout(loadReqs, 900);
    }, function () { btn.disabled = false; reqSay(t('err_save')); });
  }

  /* ---------- account details ----------
     The "Account details" button on the account screen did nothing: it reached for the portal's
     panel inside the hidden legacy container. This screen replaces it with the same fields the
     portal's panel holds, written through the same calls (profiles update, auth password change). */
  function acctSheet() {
    var p = document.getElementById('sxAcct');
    if (p) return p;
    p = el('<div class="sx-sheet" id="sxAcct"><div class="sx-scrim" data-aclose></div>' +
      '<div class="sx-panel" role="dialog" aria-modal="true"><div class="sx-panel-h"><h2>' + esc(t('acct_h')) + '</h2>' +
      '<button class="sx-ic" type="button" data-aclose aria-label="' + esc(t('close')) + '">' + IC.close + '</button></div>' +
      '<div class="sx-panel-b" id="sxAcctB"></div></div></div>');
    document.body.appendChild(p);
    p.addEventListener('click', function (e) {
      if (e.target.closest('[data-aclose]')) { p.classList.remove('open'); document.documentElement.style.overflow = ''; return; }
      if (e.target.closest('#sxAcctSave')) saveAcct(e.target.closest('#sxAcctSave'));
      if (e.target.closest('#sxAcctPass')) savePass(e.target.closest('#sxAcctPass'));
      if (e.target.closest('#sxAcctCopy')) {
        var code = (D && D.prof && D.prof.person_code) || '';
        if (code && navigator.clipboard) navigator.clipboard.writeText(code);
      }
    });
    return p;
  }
  function acctSay(txt, okv) {
    var m = document.getElementById('sxAcctMsg');
    if (!m) return;
    m.textContent = txt || '';
    m.className = 'fl-msg' + (txt ? ' on' : '') + (okv ? ' ok' : ' err');
  }
  /* the merged «الإعدادات» tab carries the account details too: this puts the one button that
     opens the account sheet into that screen, and does nothing if it is already there */
  function ensureAcctButton() {
    if (!root) return;
    var sec = root.querySelector('.sx-screen[data-view="set"]');
    if (!sec || sec.querySelector('#sxAcctOpen, [data-acct-open]')) return;
    var ab = document.createElement('button');
    ab.id = 'sxAcctOpen';
    ab.className = 'sx-btn sec';
    ab.type = 'button';
    ab.textContent = t('acct_open');
    ab.addEventListener('click', function () { openAcct(); });
    var aw = document.createElement('div');
    aw.className = 'sx-outwrap';
    aw.appendChild(ab);
    var out = sec.querySelector('.sx-outwrap');
    if (out) sec.insertBefore(aw, out); else sec.appendChild(aw);
  }

  function openAcct() {
    if (!D || !D.prof) return;
    var p = acctSheet();
    var prof = D.prof;
    var name = (lang() === 'en' && prof.name_en) ? prof.name_en : (prof.full_name || '');
    p.querySelector('#sxAcctB').innerHTML =
      '<label class="fl-field"><span>' + esc(t('acct_name_ar')) + '</span><input class="fl-in" id="sxAcctName" type="text" value="' + esc(prof.full_name || '') + '"></label>' +
      '<label class="fl-field"><span>' + esc(t('acct_name_en')) + '</span><div style="display:flex;gap:8px">' +
      '<input class="fl-in" id="sxAcctNameEn" type="text" dir="ltr" value="' + esc(prof.name_en || (window.STEPSY_LAT ? window.STEPSY_LAT(prof.full_name || '') : (prof.full_name || ''))) + '">' +
      '<button class="sx-btn sec" type="button" id="sxAcctNameSug" style="flex:0 0 auto">' + esc(t('name_suggest')) + '</button></div>' +
      '<small class="fl-msg" style="display:block;margin-top:6px">' + esc(t('acct_name_hint')) + '</small></label>' +
      '<label class="fl-field"><span>' + esc(t('acct_id')) + '</span><div style="display:flex;gap:8px">' +
      '<input class="fl-in" type="text" dir="ltr" value="' + esc(prof.person_code || '') + '" readonly>' +
      '<button class="sx-btn sec" type="button" id="sxAcctCopy" style="flex:0 0 auto">&#10697;</button></div></label>' +
      '<label class="fl-field"><span>' + esc(t('acct_email')) + '</span><input class="fl-in" type="email" dir="ltr" value="' + esc(prof.email || '') + '" readonly></label>' +
      '<label class="fl-field"><span>' + esc(t('acct_phone')) + '</span><input class="fl-in" id="sxAcctPhone" type="tel" dir="ltr" inputmode="tel" value="' + esc(prof.phone || '') + '" placeholder="+20 1x xxx xxxx"></label>' +
      '<label class="fl-field"><span>' + esc(t('acct_lang')) + '</span><select class="fl-in" id="sxAcctLang">' +
      '<option value="ar"' + ((prof.lang || lang()) === 'ar' ? ' selected' : '') + '>العربية</option>' +
      '<option value="en"' + ((prof.lang || lang()) === 'en' ? ' selected' : '') + '>English</option></select></label>' +
      '<button class="sx-btn pri" type="button" id="sxAcctSave" style="width:100%">' + esc(t('acct_save')) + '</button>' +
      '<p class="fl-msg" id="sxAcctMsg" role="status" aria-live="polite"></p>' +
      '<div class="fl-sep"></div>' +
      '<p class="fl-sec-h">' + esc(t('acct_pass_h')) + '</p>' +
      '<label class="fl-field"><span>' + esc(t('acct_pass1')) + '</span><input class="fl-in" id="sxPw1" type="password" dir="ltr" autocomplete="new-password"></label>' +
      '<label class="fl-field"><span>' + esc(t('acct_pass2')) + '</span><input class="fl-in" id="sxPw2" type="password" dir="ltr" autocomplete="new-password"></label>' +
      '<button class="sx-btn sec" type="button" id="sxAcctPass" style="width:100%">' + esc(t('acct_pass_save')) + '</button>';
    /* baseline = what the sheet opened with (the English box is prefilled with the suggested
       Latin spelling), so saving only the phone or the language does not file a name request */
    var bAr = document.getElementById('sxAcctName'), bEn = document.getElementById('sxAcctNameEn');
    if (bAr) bAr.dataset.base = bAr.value;
    if (bEn) bEn.dataset.base = bEn.value;
    var sug = document.getElementById('sxAcctNameSug');
    if (sug) sug.addEventListener('click', function () {
      var src = document.getElementById('sxAcctName'), dst = document.getElementById('sxAcctNameEn');
      if (src && dst) dst.value = window.STEPSY_LAT ? window.STEPSY_LAT(src.value || '') : src.value;
    });
    p.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
  }
  function saveAcct(btn) {
    var ph = document.getElementById('sxAcctPhone'), lg = document.getElementById('sxAcctLang');
    var v = (ph && ph.value || '').trim();
    if (v && !/^[+0-9 ()-]{7,20}$/.test(v)) { acctSay(t('acct_bad_phone')); return; }
    btn.disabled = true;
    var patch = { phone: v || null, lang: (lg && lg.value) || 'ar' };
    var nEl = document.getElementById('sxAcctName'), nEnEl = document.getElementById('sxAcctNameEn');
    var norm = function (x) { return String(x || '').replace(/\s+/g, ' ').trim(); };
    var curAr = norm(D && D.prof ? D.prof.full_name : ''), curEn = norm(D && D.prof ? D.prof.name_en : '');
    var wantAr = norm(nEl && nEl.value), wantEn = norm(nEnEl && nEnEl.value);
    var baseAr = norm(nEl && nEl.dataset ? nEl.dataset.base : '');
    var baseEn = norm(nEnEl && nEnEl.dataset ? nEnEl.dataset.base : '');
    /* only a real edit counts: the boxes open prefilled, so an untouched box is not a change */
    var nameChanged = (wantAr !== baseAr) || (wantEn !== baseEn);
    sb.from('profiles').update(patch).eq('id', uid).then(function (r) {
      btn.disabled = false;
      if (r && r.error) { console.error(r.error); acctSay(t('err_save')); return; }
      if (D && D.prof) { D.prof.phone = patch.phone; D.prof.lang = patch.lang; }
      if (nameChanged) {
        /* the account keeps the old name until the office approves the request */
        var body = t('acct_name_ar') + ': ' + curAr + (curEn ? ' / ' + curEn : '') + ' → ' + (wantAr || curAr) + (wantEn ? ' / ' + wantEn : '');
        sb.from('requests').insert({ student_id: uid, type: 'name_change', status: 'open', body: body, new_name_ar: wantAr || null, new_name_en: wantEn || null }).then(function (rr) {
          if (rr && rr.error) { console.error(rr.error); acctSay(t('err_save')); return; }
          acctSay(t('name_req_sent'), true);
          /* the request exists now: repaint «طلباتي» so it shows up there as «قيد المراجعة»
             instead of the list keeping its old empty state until a reload */
          loadReqs();
        }, function () { acctSay(t('err_save')); });
        return;
      }
      acctSay(t('acct_saved'), true);
      if (patch.lang !== lang()) {
        try { localStorage.setItem(LANG_KEY, patch.lang); } catch (e) {}
        setTimeout(function () { location.reload(); }, 700);
      }
    }, function () { btn.disabled = false; acctSay(t('err_save')); });
  }
  function savePass(btn) {
    var p1 = document.getElementById('sxPw1'), p2 = document.getElementById('sxPw2');
    if (!p1 || !p2) return;
    if (p1.value.length < 8) { acctSay(t('acct_pass_short')); return; }
    if (p1.value !== p2.value) { acctSay(t('acct_pass_mismatch')); return; }
    btn.disabled = true;
    sb.auth.updateUser({ password: p1.value }).then(function (r) {
      btn.disabled = false;
      if (r && r.error) { console.error(r.error); acctSay(t('err_save')); return; }
      p1.value = ''; p2.value = '';
      acctSay(t('acct_pass_saved'), true);
    }, function () { btn.disabled = false; acctSay(t('err_save')); });
  }

  /* ---------- notifications ---------- */
  var notifRows = null;
  var notifDotReq = null;
  function paintDotFromRows() {
    var rows = notifRows || [];
    var n = rows.filter(function (x) { return !x.read_at; }).length;
    var d = root && root.querySelector('#sxDot');
    if (!d) return;
    if (n) { d.hidden = false; d.textContent = n > 9 ? '9+' : String(n); } else { d.hidden = true; }
  }
  function paintNotifDot() {
    if (!sb || !uid) return;
    /* the home paint and the homework paint both land on boot; one request covers both */
    if (notifDotReq) return;
    notifDotReq = sb.from('notifications').select('id,read_at').then(function (r) {
      notifDotReq = null;
      notifRows = (r && r.data) || [];
      paintDotFromRows();
    }, function () { notifDotReq = null; });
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
      paintDotFromRows();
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

  /* buildDrawer() and paintDrawer() both write the same .mn-links list, and each one's observer
     reacts to the other's write. Without a guard the two repaint each other forever in microtasks:
     no timer, no paint and no event ever runs again, which is the frozen /student page. drawerBusy
     is released in a later task, so a repaint can never schedule the next one. */
  var drawerBusy = false;
  function drawerGuard(fn) {
    if (drawerBusy) return;
    drawerBusy = true;
    try { fn(); } catch (e) { }
    setTimeout(function () { drawerBusy = false; }, 0);
  }

  function watchDrawer() {
    var nav = document.querySelector('.mn-links');
    if (!nav) return;
    buildDrawer();
    try {
      new MutationObserver(function () { drawerGuard(buildDrawer); }).observe(nav, { childList: true });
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

  try { window.addEventListener('resize', navFade); } catch (e) { }

  /* the tab bar must exist in every data state: put it back if anything removed it */
  function ensureNav() {
    if (!root) return;
    var n = root.querySelector('#sxNav');
    if (n && n.isConnected) return;
    var nav = document.createElement('nav');
    nav.className = 'sx-nav';
    nav.id = 'sxNav';
    nav.setAttribute('aria-label', t('nav_home'));
    /* the header's logout button ships with a fixed Arabic label in the HTML: give it the
       language the page is in, so an English page does not announce «تسجيل الخروج» */
    var hdrOut = document.getElementById('sxHdrOut');
    if (hdrOut) { hdrOut.setAttribute('aria-label', t('mn_logout')); hdrOut.setAttribute('title', t('mn_logout')); }
    nav.innerHTML = navHtml();
    var main = root.querySelector('.sx-main');
    if (main && main.parentNode === root) root.insertBefore(nav, main); else root.appendChild(nav);
    try { bindNavFade(); } catch (e) { }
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

  /* the student shell is built here, after the role check, and never at boot: a teacher or admin
     session must not paint the shell, the bottom nav or the skeleton bars even for one frame */
  function startShell() {
    buildShell();
    watchDrawer();
    ensureNav();
    try { bindNavFade(); } catch (e) { }
    var top = root && root.querySelector('#sxHomeTop');
    if (top) top.innerHTML = '<div class="sx-skel"><i></i><i></i><i></i></div>';
    distribute();
    var n = 0;
    var iv = setInterval(function () { distribute(); fillEmpty(); buildDrawer(); ensureNav(); navFade(); if (++n > 90) clearInterval(iv); }, 700);
    /* the portal renders its sections whenever its own fetch lands, which can be well after
       the interval above ends; re-route on every DOM change instead of guessing a deadline */
    watchSections();
    /* the portal re-orders its own blocks shortly after load; re-place ours after that */
    [1200, 2600, 4200].forEach(function (ms) { setTimeout(distribute, ms); });
  }

  waitLive(function () {
    sb = SBX.get(SB_URL, SB_KEY);
    try { if (sb) window.__sxClient = sb; } catch (e) {}
    sb.auth.getSession().then(function (r) {
      var sess = r && r.data && r.data.session;
      if (!sess) return;
      uid = sess.user.id;
      loadData();
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var p = document.getElementById('sxNotif');
        if (p) { p.classList.remove('open'); document.documentElement.style.overflow = ''; }
      });
    }, function () { });
  });
})();
