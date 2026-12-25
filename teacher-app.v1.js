/* STEPSY — teacher app v1. Teacher page only (teacher.html).
   Own file: it does not touch portal-live.*.js, so the student and admin pages are unaffected.
   Four screens (النهاردة / طلابي / الواجبات / حسابي) built from live Supabase data:
   today's sessions, a 3-step attendance sheet, groups + roster, homework grading out of 10,
   and the monthly earnings card (held sessions only; cancelled and unrecorded are not paid). */
(function () {
  if (!/teacher/.test(location.pathname)) return;

  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var LANG_KEY = 'stepsy-lang';
  var GRADE_MAX = 10;
  /* the grade box takes a typed number from any keyboard: Arabic-Indic (٨) and Persian digits are
     converted to Latin before saving, and the 10..0 list next to it fills the same box (10 first,
     the grade teachers give most). */
  function normDigits(v) {
    return String(v == null ? '' : v)
      .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
      .replace(/[\u066B\u060C,]/g, '.')
      .replace(/[^0-9.]/g, '');
  }
  function gradeOpts(cur) {
    var h = '<option value="">—</option>';
    for (var i = GRADE_MAX; i >= 0; i--) {
      h += '<option value="' + i + '"' + (cur != null && Number(cur) === i ? ' selected' : '') + '>' + i + '</option>';
    }
    return h;
  }

  /* one client for the whole page: portal-live builds its own, so wrap createClient and hand
     every caller the same instance (two GoTrueClient instances race on the same storage key) */
  var SBX = (function () {
    var made = {}, cur = null;
    function wrap(lib) {
      if (!lib || typeof lib.createClient !== 'function' || lib.createClient.__thShared) return lib;
      var orig = lib.createClient;
      var fn = function (url, key) {
        var k = String(url) + '|' + String(key);
        if (!made[k]) made[k] = orig.apply(lib, arguments);
        return made[k];
      };
      fn.__thShared = 1;
      try { lib.createClient = fn; } catch (e) {}
      return lib;
    }
    if (window.supabase) cur = wrap(window.supabase);
    else {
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
      get: function (u, k) { return cur ? cur.createClient(u, k) : null; }
    };
  })();

  var S = {
    ar: {
      err: 'حصلت مشكلة، جرّب تاني', nav_today: 'النهاردة', nav_students: 'طلابي', nav_groups: 'مجموعاتي', nav_hw: 'الواجبات', nav_reqs: 'طلباتي', nav_me: 'حسابي',
      menu_home: 'الرئيسية', menu_site: 'خارج البوابة',
      groups_h2: 'الجروبات اللي بتدرّسها', groups_sub: 'كل جروب بمواعيده وعدد طلابه', group_open: 'افتح الطلاب',
      reqs_h2: 'طلباتي', reqs_sub: 'طلب الإجازة وحالته في مكان واحد',
      role: 'مدرس', greet_m: 'صباح الخير', greet_e: 'مساء الخير',
      today_h: 'حصص النهاردة', upcoming_h: 'حصص جاية', none_today: 'مفيش حصص النهاردة',
      none_upcoming: 'مفيش حصص مجدولة جاية',
      bn_open_k: 'حصتك النهاردة', bn_open_sub: '{g} · {t}', bn_open_btn: 'افتح كشف الحضور',
      bn_grade_k: 'تسليمات مستنية تصحيح', bn_grade_sub: 'عندك {n} تسليم مستني درجة', bn_grade_btn: 'صحّح دلوقتي',
      bn_missed_k: 'حصص فاتت من غير تسجيل', bn_missed_sub: '{n} حصة عدّت ولسه متسجلتش', bn_missed_btn: 'سجّلها',
      bn_calm_k: 'كل حاجة متسجلة', bn_calm_sub: 'مفيش حاجة مستنية منك دلوقتي',
      k_today: 'حصص النهاردة', k_students: 'طلابي', k_tograde: 'للتصحيح', k_due: 'مستحقات الشهر',
      status_scheduled: 'مجدولة', status_held: 'اتسجلت', status_cancelled: 'ملغية', status_done: 'خلصت', status_postponed: 'مؤجلة',
      act_sheet: 'كشف الحضور', act_grade: 'تصحيح', act_open: 'افتح',
      groups_h: 'الجروبات', group_students: 'طالب', no_groups: 'مفيش جروبات مربوطة بحسابك',
      back: 'رجوع', students_h: 'الطلاب',
      flt_group: 'الجروب', flt_hw: 'الواجب', flt_att: 'الحضور', flt_lvl: 'المستوى', flt_all: 'الكل',
      flt_q: 'ابحث باسم الطالب', flt_clear: 'مسح الكل', flt_none: 'مفيش طالب مطابق للفلاتر دي',
      flt_btn: 'فلترة', flt_sheet_h: 'فلترة الطلاب', flt_show: 'اعرض {n}', flt_show_any: 'اعرض النتايج',
      flt_quick_grade: 'مستني تصحيح', flt_quick_lowatt: 'حضور ضعيف',
      fhw_done: 'سلّم', fhw_none: 'لسه مسلّمش', fhw_wait: 'مستني تصحيح',
      att_lastp: 'حاضر آخر حصة', att_lasta: 'غايب آخر حصة', att_high: 'غياب ٢٥٪+', att_none: 'مفيش سجل حضور',
      col_last: 'آخر تسليم', grp_open: 'افتح الجروب', grp_gstu: 'طلاب الجروب',
      grp_ind: 'مؤشرات سريعة', grp_next: 'الحصص الجاية', grp_sched: 'المواعيد',
      grp_none_next: 'مفيش حصص جاية متسجلة', grp_clean: 'مفيش حاجة مستنية',
      grp_days: 'الأيام', grp_time: 'الساعة', grp_level: 'المستوى', grp_count: 'الطلاب',
      grp_pend: 'تسليمات مستنية تصحيح', grp_abs: 'غياب', score: 'سكوري', progress: 'التقدم', level: 'المستوى',
      k_held_month: '{n} مسجّلة الشهر ده',
      hw_h: 'الواجبات', hw_all: 'الكل', hw_todo: 'للتصحيح', hw_none: 'مفيش واجبات', hw_none_todo: 'مفيش واجب مستني تصحيح',
      hw_sub_count: '{a} من {b} سلّموا', hw_ungraded: '{n} للتصحيح', hw_due: 'آخر ميعاد {d}', hw_nosubs: 'مستني تسليم', na_day: 'اليوم', na_month: 'الشهر', na_year: 'السنة', na_hour: 'الساعة', na_min: 'الدقيقة', na_ampm: 'ص/م', na_due_pick: 'اختار الميعاد', dp_prev: 'الشهر اللي فات', dp_next: 'الشهر اللي جاي', dp_today: 'النهاردة', dp_tomorrow: 'بكرة', dp_week: 'الأسبوع الجاي', dp_other: 'وقت تاني', dp_done: 'تمام',
      subs_h: 'التسليمات', sub_none: 'مفيش تسليمات على الواجب ده', sub_pending: 'مستني تصحيح', sub_draft: 'ماسلمش',
      grade: 'الدرجة', comment: 'تعليق للطالب', save: 'حفظ', saved: 'اتحفظ', grade_req: 'اختار الدرجة الأول',
      unset: 'مسح الدرجة', unset_q: 'تمسح الدرجة وترجع الواجب للطالب؟ الكومنت اللي فوق هيتبعتله كسبب (اختياري).', unset_yes: 'امسح وارجعه', unset_no: 'لأ', unset_done: 'الدرجة اتشالت والواجب رجع للطالب', unset_fail: 'مقدرناش نمسح الدرجة، جرّب تاني', returned_tag: 'رجع للطالب',
      out_of: 'من {n}',
      me_h: 'حسابي', me_rate: 'سعر الحصة', me_code: 'الكود', me_groups: 'جروبات',
      earn_h: 'مستحقات الشهر', earn_sessions: 'حصص اتسجلت', earn_hours: 'ساعات', hour1: 'ساعة', group1: 'جروب', student1: 'طالب', earn_cancel: 'حصص ملغية (مش محسوبة)',
      earn_est: 'تقديري — لسه متسجلش في كشف الرواتب', earn_payroll: 'من كشف الرواتب', earn_none: 'لسه مفيش حصص مسجلة الشهر ده',
      earn_paid: 'مدفوع', earn_due: 'متبقي', egp: 'ج.م', earn_rows: 'آخر الحصص', no_rows: 'مفيش حصص مسجلة',
      row_taught: 'اتحضرت', row_canc_counted: 'ملغية ومحتسبة', min_short: 'دقيقة',
      leave_h: 'طلبات إجازتي', leave_none: 'مفيش طلبات', leave_open: 'مستنية', leave_done: 'مقبولة', leave_rejected: 'مرفوضة',
      leave_from: 'من', leave_to: 'لحد', leave_reason: 'السبب (اختياري)', leave_send: 'ابعت طلب إجازة', leave_sent: 'الطلب وصل ومستني الموافقة', leave_bad: 'تاريخ النهاية لازم يكون بعد البداية', leave_date_bad: 'اكتب التاريخ بصيغة يوم/شهر/سنة، مثال 20/12/2026',
      out: 'تسجيل الخروج', sheet_h: 'كشف حضور', sheet_sub: '{g} · {t}', sheet_hint: 'الطلاب حاضرين افتراضيًا. دوس على الطالب اللي غاب.',
      present: 'حاضر', absent: 'غايب', save_sheet: 'احفظ الحضور', sheet_ok: 'اتسجل الحضور والحصة اتحسبت',
      err: 'مش قادرين نجيب البيانات دلوقتي', retry: 'حاول تاني', loading: 'بنجهز…',
      err_net: 'النت قطع وإحنا بنجيب بياناتك', err_net_sub: 'مفيش حاجة ضاعت — دوس «حاول تاني» أو حدّث الصفحة.',
      all_present: 'كله حاضر',
      na_new: 'واجب جديد', na_h: 'واجب جديد',
      na_group: 'الجروب', na_title: 'عنوان الواجب', na_instr: 'تعليمات (اختياري)',
      na_due: 'آخر ميعاد', na_file: 'مرفق (اختياري)', na_save: 'انشر الواجب', na_cancel: 'إلغاء',
      na_need_group: 'اختار الجروب', na_need_title: 'اكتب عنوان الواجب', na_need_due: 'حدد آخر ميعاد',
      na_file_big: 'الملف أكبر من 5 ميجا', na_file_type: 'الملف لازم يكون صورة أو PDF',
      na_uploading: 'بنرفع الملف…', na_created: 'الواجب اتنشر',
      as_del: 'حذف الواجب', as_del_q: 'تحذف الواجب؟ هيختفي من عند كل الطلاب ومش هينفع ترجعه.', as_del_yes: 'احذف', as_del_no: 'سيبه',
      as_del_blocked: 'في طلاب سلّموا، فمش هينفع تحذف الواجب.', as_del_done: 'اتحذف الواجب', as_del_fail: 'مش هينفع نحذفه',
      na_hint: 'الطلاب هيشوفوه في واجباتهم على طول، وتقدر تصحح التسليمات من نفس الشاشة.',
      nav_final: 'مشروع النهاية', fin_h: 'مشروع نهاية الدورة',
      fin_sub: 'المشروع اللي بيقفل الدورة. تصحيحه بيعتمد الشهادة النهائية للطالب.',
      fin_none: 'مفيش طالب وصل لمشروع نهاية الدورة لسه', fin_none_sub: 'بيظهر هنا أول ما الطالب يخلص الـ12 مستوى.',
      fin_wait: 'مستني تسليم', fin_ready: 'مستني تصحيح', fin_done: 'اتصحح',
      fin_grade_btn: 'صحّح المشروع', fin_grade_h: 'تصحيح مشروع نهاية الدورة',
      lp_h: 'مشاريع المستويات', lp_sub: 'المشاريع اللي مستنية تصحيحك — الدرجة هي اللي بتفتح المستوى اللي بعده للطالب.',
      lp_none: 'مفيش مشاريع مستنية التصحيح دلوقتي.', lp_grade_h: 'تصحيح مشروع المستوى',
      lp_ok: 'اتصحح، والطالب يقدر يكمّل.', lp_fail: 'التصحيح ماحصلش، جرّب تاني.',
      lp_wait: 'مستني التصحيح', lp_done: 'متصحح', lp_open: 'افتح الملف', lp_lv: 'المستوى',
      fin_grade_req: 'اكتب الدرجة الأول (0 إلى 100)', fin_grade_range: 'الدرجة من 0 لـ100 بس',
      fin_issued: 'اتصحح المشروع واتصدرت الشهادة النهائية: {code}',
      fin_fail: 'المشروع اتصحح، بس الشهادة النهائية ما اتصدرتش — اتأكد إن الـ12 مستوى كلهم متصححين',
      fin_auto_note: 'تصحيح المشروع ده بيصدر الشهادة النهائية على طول.'
    },
    en: {
      err: 'Something went wrong, try again', nav_today: 'Today', nav_students: 'My students', nav_groups: 'My groups', nav_hw: 'Homework', nav_reqs: 'My requests', nav_me: 'Account',
      menu_home: 'Home', menu_site: 'Leaves the portal',
      groups_h2: 'The groups you teach', groups_sub: 'Each group with its schedule and its students', group_open: 'Open students',
      reqs_h2: 'My requests', reqs_sub: 'Your leave request and its state in one place',
      role: 'Teacher', greet_m: 'Good morning', greet_e: 'Good evening',
      today_h: "Today's sessions", upcoming_h: 'Upcoming', none_today: 'No sessions today',
      none_upcoming: 'No upcoming sessions',
      bn_open_k: 'Your session today', bn_open_sub: '{g} · {t}', bn_open_btn: 'Open attendance',
      bn_grade_k: 'Submissions to grade', bn_grade_sub: '{n} waiting for a grade', bn_grade_btn: 'Grade now',
      bn_missed_k: 'Sessions not recorded', bn_missed_sub: '{n} passed without a record', bn_missed_btn: 'Record them',
      bn_calm_k: 'Everything is recorded', bn_calm_sub: 'Nothing is waiting for you',
      k_today: "Today's sessions", k_students: 'My students', k_tograde: 'To grade', k_due: 'Due this month',
      status_scheduled: 'Scheduled', status_held: 'Recorded', status_cancelled: 'Cancelled', status_done: 'Done', status_postponed: 'Postponed',
      act_sheet: 'Attendance', act_grade: 'Grade', act_open: 'Open',
      groups_h: 'Groups', group_students: 'students', no_groups: 'No groups are linked to your account',
      back: 'Back', students_h: 'Students',
      flt_group: 'Group', flt_hw: 'Homework', flt_att: 'Attendance', flt_lvl: 'Level', flt_all: 'All',
      flt_q: 'Search by student name', flt_clear: 'Clear all', flt_none: 'No student matches these filters',
      flt_btn: 'Filters', flt_sheet_h: 'Filter students', flt_show: 'Show {n}', flt_show_any: 'Show results',
      flt_quick_grade: 'To grade', flt_quick_lowatt: 'Low attendance',
      fhw_done: 'Submitted', fhw_none: "Hasn't submitted", fhw_wait: 'Awaiting grading',
      att_lastp: 'Present last session', att_lasta: 'Absent last session', att_high: '25%+', att_none: 'No attendance yet',
      col_last: 'Last submission', grp_open: 'Open group', grp_gstu: 'Group students',
      grp_ind: 'At a glance', grp_next: 'Upcoming sessions', grp_sched: 'Schedule',
      grp_none_next: 'No upcoming sessions', grp_clean: 'Nothing waiting',
      grp_days: 'Days', grp_time: 'Time', grp_level: 'Level', grp_count: 'Students',
      grp_pend: 'Submissions to grade', grp_abs: 'Absences', score: 'Score', progress: 'Progress', level: 'Level',
      k_held_month: '{n} recorded this month',
      hw_h: 'Homework', hw_all: 'All', hw_todo: 'To grade', hw_none: 'No homework', hw_none_todo: 'Nothing waiting for a grade',
      hw_sub_count: '{a} of {b} submitted', hw_ungraded: '{n} to grade', hw_due: 'Due {d}', hw_nosubs: 'Awaiting submissions', na_day: 'Day', na_month: 'Month', na_year: 'Year', na_hour: 'Hour', na_min: 'Minute', na_ampm: 'am/pm', na_due_pick: 'Pick a time', dp_prev: 'Previous month', dp_next: 'Next month', dp_today: 'Today', dp_tomorrow: 'Tomorrow', dp_week: 'Next week', dp_other: 'Other time', dp_done: 'Done',
      subs_h: 'Submissions', sub_none: 'No submissions for this homework', sub_pending: 'Waiting for a grade', sub_draft: 'Not submitted',
      grade: 'Grade', comment: 'Comment', save: 'Save', saved: 'Saved', grade_req: 'Pick a grade first',
      unset: 'Remove grade', unset_q: 'Remove the grade and send the homework back? The comment above goes to the student as the reason (optional).', unset_yes: 'Remove and return', unset_no: 'Cancel', unset_done: 'Grade removed, homework returned to the student', unset_fail: 'Could not remove the grade, try again', returned_tag: 'Returned',
      out_of: 'out of {n}',
      me_h: 'Account', me_rate: 'Rate per session', me_code: 'Code', me_groups: 'Groups',
      earn_h: 'This month', earn_sessions: 'Sessions recorded', earn_hours: 'Hours', hour1: 'hour', group1: 'group', student1: 'student', earn_cancel: 'Cancelled (not paid)',
      earn_est: 'Estimate — not in the payroll sheet yet', earn_payroll: 'From the payroll sheet', earn_none: 'No recorded sessions this month',
      earn_paid: 'Paid', earn_due: 'Remaining', egp: 'EGP', earn_rows: 'Recent sessions', no_rows: 'No recorded sessions',
      row_taught: 'Taught', row_canc_counted: 'Cancelled, counted', min_short: 'min',
      leave_h: 'My leave requests', leave_none: 'No requests', leave_open: 'Pending', leave_done: 'Approved', leave_rejected: 'Rejected',
      leave_from: 'From', leave_to: 'To', leave_reason: 'Reason (optional)', leave_send: 'Send leave request', leave_sent: 'Request sent, waiting for approval', leave_bad: 'The end date has to be on or after the start date', leave_date_bad: 'Type the date as day/month/year, for example 20/12/2026',
      out: 'Log out', sheet_h: 'Attendance', sheet_sub: '{g} · {t}', sheet_hint: 'Everyone starts present. Tap a student who was absent.',
      present: 'Present', absent: 'Absent', save_sheet: 'Save attendance', sheet_ok: 'Attendance saved and the session counted',
      err: "We can't load your data right now", retry: 'Try again', loading: 'Loading…',
      err_net: 'The connection dropped while loading your data', err_net_sub: 'Nothing is lost — tap Try again or refresh the page.',
      all_present: 'All present',
      na_new: 'New assignment', na_h: 'New assignment',
      na_group: 'Group', na_title: 'Title', na_instr: 'Instructions (optional)',
      na_due: 'Deadline', na_file: 'Attachment (optional)', na_save: 'Publish', na_cancel: 'Cancel',
      na_need_group: 'Pick a group', na_need_title: 'Enter a title', na_need_due: 'Set a deadline',
      na_file_big: 'The file is over 5 MB', na_file_type: 'Use an image or a PDF',
      na_uploading: 'Uploading…', na_created: 'Assignment published',
      as_del: 'Delete assignment', as_del_q: 'Delete this assignment? It disappears for every student and cannot be restored.', as_del_yes: 'Delete', as_del_no: 'Keep it',
      as_del_blocked: 'Students have submitted, so this assignment cannot be deleted.', as_del_done: 'Assignment deleted', as_del_fail: 'Could not delete it',
      na_hint: 'Students see it in their homework right away, and you grade the submissions from the same screen.',
      nav_final: 'Final project', fin_h: 'End-of-course project',
      fin_sub: 'The project that closes the course. Grading it issues the student\'s final certificate.',
      fin_none: 'No student has reached the end-of-course project yet', fin_none_sub: 'It appears here once a student finishes all 12 levels.',
      fin_wait: 'Not submitted', fin_ready: 'Waiting for a grade', fin_done: 'Graded',
      fin_grade_btn: 'Grade the project', fin_grade_h: 'Grade the end-of-course project',
      lp_h: 'Level projects', lp_sub: 'Projects waiting for your grade — the grade is what opens the next level for the student.',
      lp_none: 'No level project is waiting to be graded right now.', lp_grade_h: 'Grade the level project',
      lp_ok: 'Graded. The student can move on.', lp_fail: 'The grade was not saved, try again.',
      lp_wait: 'Waiting for a grade', lp_done: 'Graded', lp_open: 'Open the file', lp_lv: 'Level',
      fin_grade_req: 'Enter a grade first (0 to 100)', fin_grade_range: 'The grade must be between 0 and 100',
      fin_issued: 'Project graded and the final certificate issued: {code}',
      fin_fail: 'The project was graded, but the final certificate was not issued — check that all 12 levels are graded',
      fin_auto_note: 'Grading this project issues the final certificate straight away.'
    }
  };
  function lang() { try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } }
  function t(k, v) {
    var d = S[lang()] || S.ar, s = d[k] || S.ar[k] || k;
    if (v) Object.keys(v).forEach(function (x) { s = s.replace('{' + x + '}', v[x]); });
    return s;
  }
  /* a few labels carry their two languages inline instead of a dictionary key */
  function ht(ar, en) { return lang() === 'en' ? en : ar; }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function num(n) { return (Number(n) || 0).toLocaleString('en-US'); }
  function money(n) { return num(Math.round((Number(n) || 0) * 100) / 100); }
  /* a leave date is stored as YYYY-MM-DD; the list shows it the way the rest of the site reads dates */
  function dmy(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || ''));
    return m ? m[3] + '/' + m[2] + '/' + m[1] : String(v || '');
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
  /* every time shown on the site is 12-hour with ص/م (Egypt time), never 24-hour */
  function hhmm(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (d.getHours() === 0 && d.getMinutes() === 0) return '';
    var ap = d.getHours() >= 12 ? (lang() === 'en' ? 'PM' : 'م') : (lang() === 'en' ? 'AM' : 'ص');
    var h12 = d.getHours() % 12; if (!h12) h12 = 12;
    return h12 + ':' + String(d.getMinutes()).padStart(2, '0') + ' ' + ap;
  }
  function hhmmOr(iso, alt) { return hhmm(iso) || alt || ''; }
  /* groups.start_time is a text column ("18:00"); show it 12-hour like every other time */
  function h12text(v) {
    if (!v) return '';
    var m = String(v).match(/^(\d{1,2}):(\d{2})/);
    if (!m) return String(v);
    var h = Number(m[1]);
    var ap = h >= 12 ? (lang() === 'en' ? 'PM' : 'م') : (lang() === 'en' ? 'AM' : 'ص');
    var hh = h % 12; if (!hh) hh = 12;
    return hh + ':' + m[2] + ' ' + ap;
  }
  function dayLabel(iso) {
    var d = new Date(iso), now = new Date();
    var days = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
    var daysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var monEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var same = d.toDateString() === now.toDateString();
    if (same) return lang() === 'en' ? 'Today' : 'النهاردة';
    var tm = new Date(now.getTime() + 864e5);
    if (d.toDateString() === tm.toDateString()) return lang() === 'en' ? 'Tomorrow' : 'بكرة';
    return lang() === 'en'
      ? daysEn[d.getDay()] + ' ' + d.getDate() + ' ' + monEn[d.getMonth()]
      : days[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1);
  }
  function startOfDay(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }

  var sb = null, root = null, uid = null, me = null, view = 'today', groupOpen = null, hwOpen = null, hwTab = 'todo';
  /* the «طلابي» index: one dimension open at a time, its value kept while you switch dimensions */
  var F = { q: '', dim: 'group', group: '', hw: 'all', att: 'all', lvl: '', quick: 'all' };
  var D = { groups: [], levels: [], students: {}, scores: {}, sessions: [], assignments: [], subs: [], att: [], leave: [], payroll: [], ready: false };

  /* ---------- data ---------- */
  function q(p) {
    return p.then(function (r) {
      if (r && r.error) throw r.error;
      return (r && r.data) || [];
    });
  }
  /* one round trip for the whole teacher page: teacher_bootstrap_v2() serves these reads */
  var TBOOT = null;
  function tboot() {
    if (!TBOOT) {
      TBOOT = new Promise(function (res) {
        var tries = 0;
        (function go() {
          if (sb && typeof sb.rpc === 'function') {
            sb.rpc('teacher_bootstrap_v2').then(function (r) { res((r && !r.error && r.data) || null); }, function () { res(null); });
            return;
          }
          if (++tries > 50) { res(null); return; }
          setTimeout(go, 100);
        })();
      });
    }
    return TBOOT;
  }
  try { window.__teacherBoot = tboot; } catch (e) {}
  function pickArr(key, fb) {
    return tboot().then(function (b) { if (b && b[key] !== undefined) { window.__tbselHit = (window.__tbselHit || 0) + 1; return b[key] || []; } window.__tbselMiss = (window.__tbselMiss || 0) + 1; return q(fb()); }, function () { return q(fb()); });
  }
  function loadAll() {
    var levelsP = pickArr('levels', function () { return sb.from('levels').select('no,code,name_en,course'); }).catch(function () { return []; });
    var groupsP = q(sb.from('groups').select('id,name,level,duration_min,days,start_time,teacher_id').eq('teacher_id', uid).order('name'));
    return Promise.all([groupsP, levelsP]).then(function (rl) {
      var gs = rl[0];
      D.levels = rl[1] || [];
      D.groups = gs || [];
      var ids = D.groups.map(function (g) { return g.id; });
      if (!ids.length) { D.ready = true; return; }
      var now = new Date();
      var from = new Date(now.getTime() - 21 * 864e5);
      var to = new Date(now.getTime() + 21 * 864e5);
      return Promise.all([
        q(sb.from('sessions').select('id,group_id,starts_at,status,topic,held_on,cancel_reason,duration_min,counts_toward_hours').in('group_id', ids).gte('starts_at', from.toISOString()).lte('starts_at', to.toISOString()).order('starts_at')),
        q(sb.from('assignments').select('id,group_id,session_id,title,due_at,instructions,url').in('group_id', ids).order('due_at', { ascending: false })),
        q(sb.from('students').select('id,group_id,level,level_no,progress').in('group_id', ids)),
        q(sb.from('teacher_leave').select('id,starts_on,ends_on,reason,status,created_at,deleted_at').eq('teacher_id', uid).order('created_at', { ascending: false })).catch(function () { return []; }),
        q(sb.from('teacher_payroll').select('*').eq('teacher_id', uid)).catch(function () { return []; })
      ]).then(function (r) {
        D.sessions = r[0] || [];
        D.assignments = r[1] || [];
        D.subs = [];
        D.leave = (r[3] || []).filter(function (x) { return !x.deleted_at; });
        D.payroll = r[4] || [];
        var st = r[2] || [];
        st.forEach(function (s) { (D.students[s.group_id] = D.students[s.group_id] || []).push(s); });
        var aids = D.assignments.map(function (a) { return a.id; });
        var namesP = st.length ? q(sb.rpc('people_directory')) : Promise.resolve([]);
        var scoreP = st.length ? q(sb.from('student_scores').select('student_id,score,ratings_count').in('student_id', st.map(function (s) { return s.id; }))).catch(function () { return []; }) : Promise.resolve([]);
        var subsP = aids.length ? q(sb.from('submissions').select('id,assignment_id,student_id,grade,feedback,graded_at,graded_by,submitted_at,text,file_path').in('assignment_id', aids)).catch(function () { return []; }) : Promise.resolve([]);
        /* attendance: the roster filters need each student's record, and the session embed is what
           dates a row, so a bare read is kept as the fallback when the embed is refused */
        var stuIds = st.map(function (x) { return x.id; });
        var attP = !stuIds.length ? Promise.resolve([]) : q(sb.from('attendance').select('student_id,session_id,status,sessions(starts_at,held_on)').in('student_id', stuIds).limit(2000))
          .catch(function () { return q(sb.from('attendance').select('student_id,session_id,status').in('student_id', stuIds).limit(2000)).catch(function () { return []; }); });
        return Promise.all([namesP, scoreP, subsP, attP]);
      }).then(function (r) {
        (r[0] || []).forEach(function (p) { D.names = D.names || {}; D.names[p.id] = p; });
        /* a suspended student is out of the roster, the group counts and the attendance sheet
           until the admin turns the account back on */
        Object.keys(D.students).forEach(function (k) {
          D.students[k] = D.students[k].filter(function (s) {
            var p = (D.names || {})[s.id];
            return !p || p.active !== false;
          });
        });
        (r[1] || []).forEach(function (s) { D.scores[s.student_id] = s; });
        D.subs = r[2] || [];
        D.att = r[3] || [];
        D._sg = null;
        D.ready = true;
      });
    });
  }
  function nameOf(id) {
    var p = (D.names || {})[id];
    if (!p) return '—';
    return lang() === 'en' && p.name_en ? p.name_en : (p.full_name || '—');
  }
  function groupOf(id) { for (var i = 0; i < D.groups.length; i++) if (D.groups[i].id === id) return D.groups[i]; return null; }
  function gname(id) { var g = groupOf(id); return g ? g.name : '—'; }
  /* the course and level a group sits in: groups.level holds the levels.code (A1..C3, AC1..AC3),
     so the levels table says which course it belongs to and where it sits inside that course. */
  function lvlNo(id) {
    var g = groupOf(id) || {}, code = String(g.level || '').trim().toUpperCase(), i, row = null;
    for (i = 0; i < (D.levels || []).length; i++) {
      if (String(D.levels[i].code || '').trim().toUpperCase() === code) { row = D.levels[i]; break; }
    }
    if (row && Number(row.no)) return Number(row.no);
    var list = D.students[id] || [];
    if (list.length) return Number(list[0].level_no || list[0].level) || 0;
    return 0;
  }
  /* counted nouns the way Arabic counts them: 0 «مفيش طلبة», 1 «طالب واحد», 2 «طالبين»,
     3-10 «n طلاب», 11+ «n طالب». English keeps 1 student / n students. */
  function stuCount(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k === 0 ? 'No students' : (k === 1 ? '1 student' : k + ' students');
    if (k === 0) return 'مفيش طلبة';
    if (k === 1) return 'طالب واحد';
    if (k === 2) return 'طالبين';
    var arN = function (x) { return String(x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); };
    return arN(k) + ' ' + ((k >= 3 && k <= 10) ? 'طلاب' : 'طالب');
  }
  function arN(x) { return String(x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  /* groups, submissions and sessions count the way students do: 1 واحد، 2 dual، 3-10 جمع، 11+ مفرد.
     Each one is a whole phrase, because the verb has to agree with the noun. */
  function grpCount(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k === 0 ? 'No groups' : (k === 1 ? '1 group' : k + ' groups');
    if (k === 0) return 'مفيش جروبات';
    if (k === 1) return 'جروب واحد';
    if (k === 2) return 'جروبين';
    return arN(k) + ' ' + ((k >= 3 && k <= 10) ? 'جروبات' : 'جروب');
  }
  function gradeSubCount(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k + (k === 1 ? ' submission is waiting for a grade' : ' submissions are waiting for a grade');
    if (k === 1) return 'تسليم واحد مستني درجة';
    if (k === 2) return 'تسليمين مستنيين درجة';
    return arN(k) + ' ' + ((k >= 3 && k <= 10) ? 'تسليمات مستنية درجة' : 'تسليم مستني درجة');
  }
  function missedCount(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k + (k === 1 ? ' session passed without a record' : ' sessions passed without a record');
    if (k === 1) return 'حصة واحدة عدّت ولسه متسجلتش';
    if (k === 2) return 'حصتين عدّوا ولسه متسجلوش';
    return arN(k) + ' ' + ((k >= 3 && k <= 10) ? 'حصص عدّت ولسه متسجلتش' : 'حصة عدّت ولسه متسجلتش');
  }
  function heldCount(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k + ' recorded this month';
    if (k === 1) return 'حصة واحدة اتسجلت الشهر ده';
    if (k === 2) return 'حصتين اتسجلوا الشهر ده';
    return arN(k) + ' ' + ((k >= 3 && k <= 10) ? 'حصص اتسجلت الشهر ده' : 'حصة اتسجلت الشهر ده');
  }
  /* one number, never two: the student row used to print level and level_no side by side,
     which read «المستوى 1 1» for a level-1 student and looked like a broken 11 */
  function stuLevel(s) {
    var no = Number((s && (s.level_no || s.level)) || 0);
    if (!no) return '';
    return lang() === 'en' ? 'Level ' + no + ' of 12' : 'المستوى ' + arN(no) + ' من ١٢';
  }
  function lvlSpan(id) {
    var k = lvlNo(id);
    if (!k) return '';
    /* one course of 12 levels: the number is the real level, never an inside-the-track one */
    var adv = k >= 10;
    var cname = adv ? 'Advanced Conversation' : 'Basic Course';
    var arN = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); };
    return '<bdi dir="ltr" style="white-space:nowrap">' + cname + '</bdi> · ' + (lang() === 'en' ? 'Level ' + k + ' of 12' : 'المستوى ' + arN(k) + ' من ١٢');
  }
  /* ---------- roster facts the «طلابي» index reads ---------- */
  function stuGroup(sid) {
    if (!D._sg) {
      D._sg = {};
      Object.keys(D.students).forEach(function (k) { (D.students[k] || []).forEach(function (s) { D._sg[s.id] = k; }); });
    }
    return D._sg[sid] || null;
  }
  function subsOfStu(sid) { return (D.subs || []).filter(function (s) { return s.student_id === sid; }); }
  function lastSubOf(sid) {
    var at = 0;
    subsOfStu(sid).forEach(function (s) { var t = s.submitted_at ? new Date(s.submitted_at).getTime() : 0; if (t > at) at = t; });
    return at;
  }
  /* what the homework filter asks: waiting for a grade beats submitted, submitted beats nothing */
  function hwStateOf(sid) {
    var ss = subsOfStu(sid), i;
    for (i = 0; i < ss.length; i++) if (ss[i].grade == null && ss[i].submitted_at) return 'wait';
    return ss.length ? 'done' : 'none';
  }
  function attOfStu(sid) { return (D.att || []).filter(function (r) { return r.student_id === sid; }); }
  function attWhen(r) {
    var e = r && r.sessions && (r.sessions.starts_at || r.sessions.held_on);
    var d = e ? new Date(e) : null;
    return d && !isNaN(d.getTime()) ? d.getTime() : 0;
  }
  function attStat(sid) {
    var rows = attOfStu(sid), abs = 0, last = null, lt = -1;
    rows.forEach(function (r) {
      if (r.status === 'absent') abs++;
      var t = attWhen(r);
      if (t >= lt) { lt = t; last = r.status; }
    });
    return { n: rows.length, abs: abs, rate: rows.length ? abs / rows.length : 0, last: last };
  }
  function absCount(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k === 1 ? '1 absence' : k + ' absences';
    if (k === 0) return 'مفيش غياب';
    if (k === 1) return 'غياب حصة';
    if (k === 2) return 'غياب حصتين';
    return 'غياب ' + arN(k) + ' ' + ((k >= 3 && k <= 10) ? 'حصص' : 'حصة');
  }
  function pendCount(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k + (k === 1 ? ' submission to grade' : ' submissions to grade');
    if (k === 1) return 'تسليم مستني تصحيح';
    if (k === 2) return 'تسليمين مستنيين تصحيح';
    return arN(k) + ' ' + ((k >= 3 && k <= 10) ? 'تسليمات مستنية تصحيح' : 'تسليم مستني تصحيح');
  }
  /* a group's own two numbers: work waiting for a grade, and absences across its roster */
  function gPending(gid) {
    var n = 0;
    ungraded().forEach(function (s) { if (stuGroup(s.student_id) === gid) n++; });
    return n;
  }
  function gAbsences(gid) {
    var n = 0;
    (D.students[gid] || []).forEach(function (s) { n += attStat(s.id).abs; });
    return n;
  }
  function fVal(dim) { return dim === 'group' ? F.group : (dim === 'hw' ? F.hw : (dim === 'att' ? F.att : F.lvl)); }
  function fSet(dim, v) { if (dim === 'group') F.group = v; else if (dim === 'hw') F.hw = v; else if (dim === 'att') F.att = v; else F.lvl = v; }
  function fActive(dim) {
    if (dim === 'group') return !!F.group;
    if (dim === 'hw') return F.hw !== 'all';
    if (dim === 'att') return F.att !== 'all';
    return !!F.lvl;
  }
  function fAny() { return !!(String(F.q || '').trim() || (F.quick && F.quick !== 'all') || fActive('group') || fActive('hw') || fActive('att') || fActive('lvl')); }
  /* the options under the open dimension; levels list only what this teacher actually has */
  function fOpts(dim) {
    if (dim === 'group') return [{ v: '', k: 'flt_all' }].concat(D.groups.map(function (g) { return { v: g.id, label: g.name }; }));
    if (dim === 'hw') return [{ v: 'all', k: 'flt_all' }, { v: 'done', k: 'fhw_done' }, { v: 'none', k: 'fhw_none' }, { v: 'wait', k: 'fhw_wait' }];
    if (dim === 'att') return [{ v: 'all', k: 'flt_all' }, { v: 'lastp', k: 'att_lastp' }, { v: 'lasta', k: 'att_lasta' }, { v: 'high', k: 'att_high' }];
    var seen = {}, out = [{ v: '', k: 'flt_all' }];
    D.groups.forEach(function (g) {
      (D.students[g.id] || []).forEach(function (s) {
        var no = Number(s.level_no || s.level) || 0;
        if (no && !seen[no]) { seen[no] = 1; out.push({ v: String(no), label: lang() === 'en' ? 'Level ' + no : 'المستوى ' + arN(no) }); }
      });
    });
    return out;
  }
  function filteredStudents() {
    var out = [], qq = String(F.q || '').trim().toLowerCase();
    /* the quick chips answer the two questions a teacher actually asks of a roster */
    var gradeSet = {};
    if (F.quick === 'grade') ungraded().forEach(function (u) { gradeSet[u.student_id] = 1; });
    D.groups.forEach(function (g) {
      if (F.group && g.id !== F.group) return;
      (D.students[g.id] || []).forEach(function (s) {
        if (F.lvl && String(Number(s.level_no || s.level) || 0) !== String(F.lvl)) return;
        if (qq) {
          var p = (D.names || {})[s.id] || {};
          var hay = (String(p.full_name || '') + ' ' + String(p.name_en || '')).toLowerCase();
          if (hay.indexOf(qq) < 0) return;
        }
        if (F.quick === 'grade' && !gradeSet[s.id]) return;
        if (F.quick === 'lowatt') { var qa = attStat(s.id); if (!(qa.n >= 2 && qa.rate >= 0.25)) return; }
        if (F.hw !== 'all' && hwStateOf(s.id) !== F.hw) return;
        if (F.att !== 'all') {
          var a = attStat(s.id);
          if (F.att === 'lastp' && a.last !== 'present') return;
          if (F.att === 'lasta' && a.last !== 'absent') return;
          if (F.att === 'high' && !(a.n >= 2 && a.rate >= 0.25)) return;
        }
        out.push({ s: s, g: g });
      });
    });
    out.sort(function (x, y) { return String(nameOf(x.s.id)).localeCompare(String(nameOf(y.s.id)), 'ar'); });
    return out;
  }
  /* one control per filter, each showing its own current value, so the state is never a guess */
  function fldHtml(dim, key) {
    var cur = String(fVal(dim) || '');
    return '<label class="th-fld"><span class="th-fld-l">' + esc(t(key)) + '</span>' +
      '<select class="th-fld-s" data-fld="' + dim + '">' + fOpts(dim).map(function (o) {
        var lbl = o.k ? t(o.k) : o.label;
        return '<option value="' + esc(o.v) + '"' + (cur === String(o.v) ? ' selected' : '') + '>' + esc(lbl) + '</option>';
      }).join('') + '</select></label>';
  }
  function advCount() { return (F.group ? 1 : 0) + (F.hw !== 'all' ? 1 : 0) + (F.att !== 'all' ? 1 : 0) + (F.lvl ? 1 : 0); }
  function clearFilters() { F = { q: '', dim: F.dim, group: '', hw: 'all', att: 'all', lvl: '', quick: 'all' }; paint(); }
  var FICN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M18.5 7H20M4 17h3M12.5 17H20"/><circle cx="15.5" cy="7" r="2.2"/><circle cx="9.5" cy="17" r="2.2"/></svg>';
  function qchip(v, key) {
    return '<button class="th-qchip' + ((F.quick || 'all') === v ? ' on' : '') + '" type="button" data-quick="' + v + '">' + esc(t(key)) + '</button>';
  }
  /* search, three one-tap chips, and one button for everything else: the list is the screen,
     the filters are not */
  function filterCard() {
    var n = advCount();
    return '<div class="th-flt">' +
      '<input class="th-flt-q" id="thFq" type="search" autocomplete="off" dir="auto" value="' + esc(F.q) + '" placeholder="' + esc(t('flt_q')) + '" aria-label="' + esc(t('flt_q')) + '">' +
      '<div class="th-quickrow">' + qchip('all', 'flt_all') + qchip('grade', 'flt_quick_grade') + qchip('lowatt', 'flt_quick_lowatt') +
      '<button class="th-fbtn' + (n ? ' on' : '') + '" type="button" data-flt-open aria-label="' + esc(t('flt_btn')) + '">' + FICN + '<span>' + esc(t('flt_btn')) + '</span>' + (n ? '<b class="th-fbtn-n">' + n + '</b>' : '') + '</button></div>' +
      '<div class="th-flt-bar"><span id="thFCount">' + esc(stuCount(filteredStudents().length)) + '</span>' +
      (fAny() ? '<button class="th-flt-clear" type="button" data-flt-clear>' + esc(t('flt_clear')) + '</button>' : '') +
      '</div></div>';
  }
  /* the rest of the filters live behind that one button: a sheet with the four fields, a running
     count, and a single button that closes it */
  function openFilterSheet() {
    var sh = document.getElementById('thFSheet');
    if (!sh) {
      sh = el('<div class="sx-sheet" id="thFSheet"><div class="sx-scrim" data-close></div><div class="sx-panel">' +
        '<div class="sx-panel-h"><h2 id="thFSheetH"></h2><button class="sx-ic" type="button" data-close aria-label="\u00d7">\u00d7</button></div>' +
        '<div class="sx-panel-b" id="thFSheetB"></div><div class="sx-panel-f" id="thFSheetF"></div></div></div>');
      document.body.appendChild(sh);
      sh.addEventListener('change', function (e) {
        var f = e.target && e.target.closest ? e.target.closest('[data-fld]') : null;
        if (!f) return;
        fSet(f.getAttribute('data-fld'), f.value);
        paint();
        paintFilterSheet();
      });
      sh.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) { sh.classList.remove('open'); return; }
        if (e.target.closest('[data-flt-clear]')) { sh.classList.remove('open'); clearFilters(); return; }
      });
    }
    sh.classList.add('open');
    paintFilterSheet();
  }
  function paintFilterSheet() {
    var h = document.getElementById('thFSheetH');
    if (!h) return;
    var b = document.getElementById('thFSheetB'), f = document.getElementById('thFSheetF');
    h.textContent = t('flt_sheet_h');
    b.innerHTML = '<div class="th-flds th-flds-sheet">' + fldHtml('group', 'flt_group') + fldHtml('hw', 'flt_hw') + fldHtml('att', 'flt_att') + fldHtml('lvl', 'flt_lvl') + '</div>';
    f.innerHTML = '<div class="th-sheet-f"><button class="th-flt-clear" type="button" data-flt-clear>' + esc(t('flt_clear')) + '</button>' +
      '<button class="th-sheet-go" type="button" data-close>' + esc(filteredStudents().length ? t('flt_show', { n: stuCount(filteredStudents().length) }) : t('flt_show_any')) + '</button></div>';
  }
  function studentRow(x) {
    var s = x.s, g = x.g, st = hwStateOf(s.id), a = attStat(s.id), at = lastSubOf(s.id);
    var hwTag = st === 'wait' ? '<span class="th-tag warn">' + esc(t('fhw_wait')) + '</span>'
      : (st === 'done' ? '<span class="th-tag ok">' + esc(t('fhw_done')) + '</span>'
        : '<span class="th-tag">' + esc(t('fhw_none')) + '</span>');
    return '<div class="th-row"><div class="th-row-t"><b>' + esc(nameOf(s.id)) + '</b>' +
      '<small>' + esc(g.name) + (stuLevel(s) ? ' · ' + esc(stuLevel(s)) : '') + '</small>' +
      '<div class="th-stags">' + hwTag +
      (at ? '<span class="th-tag">' + esc(t('col_last')) + ' ' + esc(dmy(new Date(at).toISOString().slice(0, 10))) + '</span>' : '') +
      (a.n ? '<span class="th-tag' + (a.abs ? ' warn' : ' ok') + '">' + esc(absCount(a.abs)) + '</span>' : '<span class="th-tag">' + esc(t('att_none')) + '</span>') +
      '</div></div></div>';
  }
  function paintStudentList() {
    var host = root.querySelector('#thFList');
    if (!host) return;
    var rows = filteredStudents();
    host.innerHTML = rows.length ? '<div class="th-rows">' + rows.map(studentRow).join('') + '</div>' : empty(t('flt_none'));
    var c = document.getElementById('thFCount');
    if (c) c.textContent = stuCount(rows.length);
  }
  function durationOf(gid) { var g = groupOf(gid); return Number((g && g.duration_min) || 60); }
  /* a session keeps the length it was created with: editing a group's duration later must not
     rewrite the hours of a month that is already finished */
  function sessionMinutes(s) { return Number((s && s.duration_min) || durationOf(s && s.group_id) || 60); }
  /* one source of truth for "waiting for a grade": a submission counts only when its homework is
     in this teacher's list, so the header counter, the tab and the row badge cannot disagree */
  function ungraded() {
    var ids = {};
    (D.assignments || []).forEach(function (a) { ids[a.id] = 1; });
    return D.subs.filter(function (s) { return s.grade == null && s.submitted_at && ids[s.assignment_id]; });
  }
  function todaySessions() {
    var a = startOfDay(new Date()), b = new Date(a.getTime() + 864e5);
    return D.sessions.filter(function (s) { var d = new Date(s.starts_at); return d >= a && d < b; });
  }
  function upcoming() {
    var now = new Date();
    return D.sessions.filter(function (s) { return new Date(s.starts_at) >= now && s.status === 'scheduled'; }).slice(0, 6);
  }
  function missed() {
    var now = new Date(), cut = new Date(now.getTime() - 14 * 864e5);
    return D.sessions.filter(function (s) { var d = new Date(s.starts_at); return d < now && d > cut && s.status === 'scheduled'; });
  }
  function heldThisMonth() {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth();
    return D.sessions.filter(function (s) {
      var d = new Date(s.held_on || s.starts_at);
      return s.status === 'held' && d.getFullYear() === y && d.getMonth() === m;
    });
  }
  /* a cancelled session counts only when someone with the money permission decided it does;
     everything else cancelled stays out of the hours */
  function countedThisMonth() {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth();
    return D.sessions.filter(function (s) {
      var d = new Date(s.held_on || s.starts_at);
      if (d.getFullYear() !== y || d.getMonth() !== m) return false;
      if (s.status === 'held') return true;
      return s.status === 'cancelled' && s.counts_toward_hours === true;
    });
  }
  function cancelledThisMonth() {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth();
    return D.sessions.filter(function (s) { var d = new Date(s.starts_at); return s.status === 'cancelled' && d.getFullYear() === y && d.getMonth() === m; });
  }
  function earnings() {
    var held = countedThisMonth();
    var hours = held.reduce(function (a, s) { return a + sessionMinutes(s) / 60; }, 0);
    var rate = Number((me && me.rate_per_session) || 0);
    var mode = (me && me.pay_mode) || 'per_session';
    var now = new Date(), key = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    var row = (D.payroll || []).filter(function (p) { return String(p.month || '').slice(0, 7) === key; })[0];
    var amount = 0, source = 'est';
    if (mode === 'hourly' && me && me.hourly_rate) amount = hours * Number(me.hourly_rate);
    else if (mode === 'salaried' && me && me.monthly_salary) amount = Number(me.monthly_salary) + Number(me.overtime_amount || 0);
    else amount = held.length * rate;
    if (row && row.due != null) { amount = Number(row.due); source = 'payroll'; }
    return { held: held, hours: hours, amount: amount, source: source, row: row || null, mode: mode, rate: rate };
  }

  /* ---------- shell ---------- */
  var IC = {
    today: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 3.5v3M16 3.5v3M3.5 10h17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    students: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19.5c0-3.1 2.5-5.2 5.5-5.2s5.5 2.1 5.5 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 19.5c0-2.2-.7-3.9-1.9-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    hw: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h9l4 4v13H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    groups: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="7.5" height="6.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="4.5" width="7.5" height="6.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="3.5" y="13" width="7.5" height="6.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="13" width="7.5" height="6.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    reqs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h9l4 4v13H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 10.5h6M9 14h6M9 17.5h3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    me: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5H6v14h8M17 12H9M14 9l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    final: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9.5" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 13.8L8 21l4-2 4 2-1-7.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17" stroke="currentColor" stroke-width="1.8"/></svg>',
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  var VIEWS = ['today', 'students', 'groups', 'hw', 'final', 'reqs', 'me'];

  function navHtml() {
    return [['today', 'nav_today', IC.today], ['students', 'nav_students', IC.students], ['groups', 'nav_groups', IC.groups],
      ['hw', 'nav_hw', IC.hw], ['final', 'nav_final', IC.final], ['reqs', 'nav_reqs', IC.reqs], ['me', 'nav_me', IC.me]]
      .map(function (x) { return '<button type="button" data-go="' + x[0] + '"' + (x[0] === view ? ' class="on"' : '') + '>' + x[2] + '<span>' + esc(t(x[1])) + '</span></button>'; }).join('');
  }

  var clearNav = function () {};
  function buildShell() {
    if (root) return root;
    root = el('<div class="sx">' +
      '<nav class="sx-nav" id="thNav" aria-label="' + esc(t('nav_today')) + '"><div class="sx-navin">' + navHtml() + '</div></nav>' +
      '<main class="sx-main" id="thMain">' +
      /* the screen's only h1: it names the tab you are on and is rewritten when you move */
      '<h1 class="sx-tabh" id="thTabH">' + esc(t('nav_today')) + '</h1>' +
      '<section class="sx-screen on" data-view="today"><div id="thToday"></div></section>' +
      '<section class="sx-screen" data-view="students"><div id="thStudents"></div></section>' +
      '<section class="sx-screen" data-view="groups"><div id="thGroups"></div></section>' +
      '<section class="sx-screen" data-view="hw"><div id="thHw"></div></section>' +
      '<section class="sx-screen" data-view="final"><div id="thFinal"></div></section>' +
      '<section class="sx-screen" data-view="reqs"><div id="thReqs"></div></section>' +
      '<section class="sx-screen" data-view="me"><div id="thMe"></div></section>' +
      '</main></div>');
    var main = document.querySelector('.pt-main');
    (main || document.body).appendChild(root);
    document.body.classList.add('th-ready');
    /* wide screens pin the tab row below the header (position:fixed), so it can sit over the
       first lines of the screen; give the scrolling area the room the row takes. */
    clearNav = function () {
      var nav = root.querySelector('#thNav'), m = root.querySelector('#thMain');
      if (!nav || !m) return;
      var top = nav.getBoundingClientRect().top, pad = 0;
      /* a fixed row in the upper half is the pinned tab row; the one at the bottom is the phone bar */
      if (getComputedStyle(nav).position === 'fixed' && top < (window.innerHeight || 800) / 2) pad = nav.offsetHeight + 16;
      m.style.paddingTop = pad ? pad + 'px' : '';
    };
    clearNav();
    if (window.requestAnimationFrame) requestAnimationFrame(clearNav);
    setTimeout(clearNav, 350);
    window.addEventListener('resize', clearNav);
    window.addEventListener('orientationchange', clearNav);
    /* the old login card stays in the DOM behind the app; its h1 made a second page heading */
    try {
      var lh = document.querySelector('.pt-main h1.pt-h');
      if (lh) { var ld = document.createElement('div'); ld.className = lh.className; if (lh.getAttribute('data-p')) ld.setAttribute('data-p', lh.getAttribute('data-p')); ld.textContent = lh.textContent; lh.parentNode.replaceChild(ld, lh); }
    } catch (e) {}
    root.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'thFq') { F.q = e.target.value || ''; paintStudentList(); }
      if (e.target && e.target.id === 'thReqQ') {
        REQF.q = e.target.value || '';
        var rcaret = e.target.selectionStart;
        paintReqs();
        var rq2 = root.querySelector('#thReqQ');
        if (rq2) { rq2.focus(); try { rq2.setSelectionRange(rcaret, rcaret); } catch (e3) {} }
      }
      if (e.target && e.target.id === 'thHwQ') {
        HWQ = e.target.value || '';
        var caret = e.target.selectionStart;
        paintHw();
        var again = root.querySelector('#thHwQ');
        if (again) { again.focus(); try { again.setSelectionRange(caret, caret); } catch (e2) {} }
      }
    });
    root.addEventListener('change', function (e) {
      var f = e.target && e.target.closest ? e.target.closest('[data-fld]') : null;
      if (f) { fSet(f.getAttribute('data-fld'), f.value); paint(); }
    });
    root.querySelector('#thNav').addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]');
      if (b) go(b.getAttribute('data-go'));
    });
    /* one-tap filters answer on a capture listener: the card is repainted constantly, so the
       click is caught before anything else can swallow it */
    if (!window.__thQuickClick) {
      window.__thQuickClick = 1;
      document.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target : null;
        if (!t || !root || !root.contains(t)) return;
        var qk = t.closest('[data-quick]');
        if (qk) { e.__thQ = 1; F.quick = qk.getAttribute('data-quick'); paint(); return; }
        var hws = t.closest('[data-hwst]');
        if (hws) { e.__thQ = 1; HWST = hws.getAttribute('data-hwst'); paintHw(); return; }
        var fo = t.closest('[data-flt-open]');
        if (fo) { e.__thQ = 1; openFilterSheet(); return; }
        var fc = t.closest('[data-flt-clear]');
        if (fc) { e.__thQ = 1; clearFilters(); return; }
        var tab = t.closest('[data-tab]');
        if (tab) { e.__thQ = 1; hwTab = tab.getAttribute('data-tab'); paint(); return; }
        var hw = t.closest('[data-hw]');
        if (hw) { e.__thQ = 1; hwOpen = hw.getAttribute('data-hw'); view = 'hw'; paint(); return; }
        var bk = t.closest('[data-back]');
        if (bk) { e.__thQ = 1; groupOpen = null; hwOpen = null; paint(); return; }
        var rqs = t.closest('[data-reqst]');
        if (rqs) { e.__thQ = 1; REQF.st = rqs.getAttribute('data-reqst'); paintReqs(); return; }
      }, true);
    }
    root.addEventListener('click', function (e) {
      if (e.__thQ) return;
      var g = e.target.closest('[data-go]');
      if (g && !g.closest('#thNav')) { go(g.getAttribute('data-go')); return; }
      var gop = e.target.closest('[data-group-open]');
      if (gop) { groupOpen = gop.getAttribute('data-group-open'); view = 'groups'; paint(); return; }
      var chip = e.target.closest('[data-chip]');
      if (chip) { var cd = chip.getAttribute('data-chip'); fSet(cd, (cd === 'hw' || cd === 'att') ? 'all' : ''); paint(); return; }
      if (e.target.closest('[data-flt-clear]')) { clearFilters(); return; }
      var qk = e.target.closest('[data-quick]');
      if (qk) { F.quick = qk.getAttribute('data-quick'); paint(); return; }
      if (e.target.closest('[data-flt-open]')) { openFilterSheet(); return; }
      var gstu = e.target.closest('[data-gstu]');
      if (gstu) { F.group = gstu.getAttribute('data-gstu'); F.dim = 'group'; groupOpen = null; go('students'); return; }
      var back = e.target.closest('[data-back]');
      if (back) { groupOpen = null; hwOpen = null; paint(); return; }
      var att = e.target.closest('[data-att]');
      if (att) { openSheet(att.getAttribute('data-att')); return; }
      var hw = e.target.closest('[data-hw]');
      if (hw) { hwOpen = hw.getAttribute('data-hw'); view = 'hw'; paint(); return; }
      var rq = e.target.closest('[data-reqst]');
      if (rq) { REQF.st = rq.getAttribute('data-reqst'); paintReqs(); return; }
      var hwst = e.target.closest('[data-hwst]');
      if (hwst) { HWST = hwst.getAttribute('data-hwst'); paintHw(); return; }
      var tab = e.target.closest('[data-tab]');
      if (tab) { hwTab = tab.getAttribute('data-tab'); paint(); return; }
      if (e.target.closest('[data-newhw]')) { openNewHw(); return; }
      var adl = e.target.closest('[data-asdel]');
      if (adl) { var c = document.getElementById('thAsDel'); if (c) { c.hidden = false; adl.hidden = true; } return; }
      if (e.target.closest('[data-asdelno]')) {
        var c2 = document.getElementById('thAsDel'), b2 = root.querySelector('[data-asdel]');
        if (c2) c2.hidden = true; if (b2) b2.hidden = false; return;
      }
      var ady = e.target.closest('[data-asdelyes]');
      if (ady) { delAssign(ady.getAttribute('data-asdelyes'), ady); return; }
      var lvgo = e.target.closest('#lvGo2');
      if (lvgo) { sendLeave(lvgo); return; }
      var out = e.target.closest('#thOut');
      if (out) { doLogout(); }
      var rt = e.target.closest('[data-retry]');
      if (rt) { boot(true); }
    });
    return root;
  }

  /* the browser tab follows the screen the teacher is on, not the sign-in page it started from */
  function setTitle() {
    var key = { today: 'nav_today', students: 'nav_students', hw: 'nav_hw', me: 'nav_me' }[view] || 'nav_today';
    var want = 'STEPSY | ' + t(key);
    if (document.title !== want) document.title = want;
  }

  function go(v) {
    if (VIEWS.indexOf(v) < 0) v = 'today';
    if (v !== 'groups') groupOpen = null;
    if (v !== 'hw') hwOpen = null;
    view = v;
    try { history.replaceState(null, '', location.pathname + location.search + (v === 'today' ? '' : '#' + v)); } catch (e) {}
    paint();
    clearNav();
    /* a new tab always starts at its own top: the previous tab's scroll left the heading half cut */
    var smTop = root.querySelector('.sx-main');
    if (smTop) smTop.scrollTop = 0;
    head();
    var m = root.querySelector('#thMain'); if (m) m.scrollTop = 0;
  }

  function skel() { return '<div class="sx-skel"><i></i><i></i><i></i></div>'; }
  function errBox() { return '<div class="th-err"><p>' + esc(t('err_net')) + '</p><p style="margin:6px 0 0;font-size:12px;opacity:.8">' + esc(t('err_net_sub')) + '</p><button class="sx-btn sec" type="button" data-retry>' + esc(t('retry')) + '</button></div>'; }
  function empty(msg) { return '<p class="sx-empty">' + esc(msg) + '</p>'; }

  /* ---------- screen: today ---------- */
  function bannerHtml() {
    var today = todaySessions().filter(function (s) { return s.status === 'scheduled'; });
    var ug = ungraded(), ms = missed();
    if (today.length) {
      var s = today[0];
      return '<div class="sx-banner"><p class="sx-k">' + IC.cal + esc(t('bn_open_k')) + '</p>' +
        '<h2>' + esc(hhmm(s.starts_at)) + ' · ' + esc(gname(s.group_id)) + '</h2>' +
        '<p>' + esc(t('bn_open_sub', { g: gname(s.group_id), t: hhmm(s.starts_at) })) + '</p>' +
        '<button class="sx-btn pri" type="button" data-att="' + esc(s.id) + '">' + esc(t('bn_open_btn')) + '</button></div>';
    }
    if (ug.length) {
      return '<div class="sx-banner warn"><p class="sx-k">' + IC.pen + esc(t('bn_grade_k')) + '</p>' +
        '<h2>' + esc(gradeSubCount(ug.length)) + '</h2>' +
        '<p>' + esc((D.assignments.filter(function (a) { return a.id === ug[0].assignment_id; })[0] || {}).title || '') + '</p>' +
        '<button class="sx-btn pri" type="button" data-go="hw">' + esc(t('bn_grade_btn')) + '</button></div>';
    }
    if (ms.length) {
      return '<div class="sx-banner warn"><p class="sx-k">' + IC.cal + esc(t('bn_missed_k')) + '</p>' +
        '<h2>' + esc(missedCount(ms.length)) + '</h2>' +
        '<p>' + esc(gname(ms[0].group_id) + ' · ' + dayLabel(ms[0].starts_at)) + '</p>' +
        '<button class="sx-btn pri" type="button" data-att="' + esc(ms[0].id) + '">' + esc(t('bn_missed_btn')) + '</button></div>';
    }
    return '<div class="sx-banner calm"><p class="sx-k">' + IC.check + esc(t('bn_calm_k')) + '</p>' +
      '<h2>' + esc(t('bn_calm_sub')) + '</h2></div>';
  }
  function statusTag(s) {
    if (s === 'held') return '<span class="th-tag ok">' + esc(t('status_held')) + '</span>';
    if (s === 'cancelled') return '<span class="th-tag warn">' + esc(t('status_cancelled')) + '</span>';
    return '<span class="th-tag">' + esc(t('status_' + s) || s) + '</span>';
  }
  function sessionRow(s) {
    var canAtt = s.status === 'scheduled';
    return '<div class="th-row"><div class="th-row-t"><b>' + esc(hhmm(s.starts_at)) + ' · ' + esc(gname(s.group_id)) + (lvlSpan(s.group_id) ? ' · ' + lvlSpan(s.group_id) : '') + '</b>' +
      '<small>' + esc(s.topic || dayLabel(s.starts_at)) + '</small></div>' + statusTag(s.status) +
      (canAtt ? '<button class="sx-act" type="button" data-att="' + esc(s.id) + '">' + esc(t('act_sheet')) + '</button>' : '') + '</div>';
  }
  function paintToday() {
    var host = root.querySelector('#thToday');
    if (!D.ready) { host.innerHTML = skel(); return; }
    var held = heldThisMonth(), earn = earnings(), ug = ungraded(), today = todaySessions();
    var studentsCount = Object.keys(D.students).reduce(function (a, k) { return a + D.students[k].length; }, 0);
    var hour = new Date().getHours();
    host.innerHTML =
      '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc((hour < 12 ? t('greet_m') : t('greet_e')) + (lang() === 'en' ? ', ' : '، ') + ((me && me.full_name) || '')) + '</h2>' +
      '<p>' + esc(t('role')) + ' · ' + esc(dayLabel(new Date().toISOString())) + '</p></div></div>' +
      bannerHtml() +
      '<div class="sx-cards">' +
      '<div class="sx-card"><span class="sx-k">' + esc(t('k_today')) + '</span><b>' + num(today.length) + '</b><small>' + esc(held.length ? heldCount(held.length) : '') + '</small></div>' +
      '<div class="sx-card"><span class="sx-k">' + esc(t('k_students')) + '</span><b>' + num(studentsCount) + '</b><small>' + esc(grpCount(D.groups.length)) + '</small></div>' +
      '<div class="sx-card"><span class="sx-k">' + esc(t('k_tograde')) + '</span><b>' + num(ug.length) + '</b><small>' + esc(t('nav_hw')) + '</small></div>' +
      '<div class="sx-card"><span class="sx-k">' + esc(t('k_due')) + '</span><b>' + money(earn.amount) + '</b><small>' + esc(t('egp')) + ' · ' + esc(earn.source === 'payroll' ? t('earn_payroll') : t('earn_est')) + '</small></div>' +
      '</div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('today_h')) + '</h2></div>' +
      (today.length ? today.map(sessionRow).join('') : empty(t('none_today'))) + '</div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('upcoming_h')) + '</h2></div>' +
      (upcoming().length ? upcoming().map(sessionRow).join('') : empty(t('none_upcoming'))) + '</div>';
  }

  /* ---------- screen: students (one row per student, filtered by the index) ---------- */
  function paintStudents() {
    var host = root.querySelector('#thStudents');
    if (!D.ready) { host.innerHTML = skel(); return; }
    if (!D.groups.length) { host.innerHTML = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc(t('nav_students')) + '</h2></div></div>' + empty(t('no_groups')); return; }
    /* the tab heading already says «طلابي», so the screen opens on its count line */
    host.innerHTML = '<div class="sx-hello"><div class="sx-hello-t"><p class="th-flt-sub">' + esc(grpCount(D.groups.length)) + '</p></div></div>' +
      filterCard() + '<div id="thFList"></div><div id="thLvl"></div>';
    paintStudentList();
    paintLevelProjects();
  }

  /* ---------- level projects: the teacher's own grading queue ----------
     The legacy portal screen had this and the new app did not, so a teacher could grade the final
     project but not the level ones - and the level grade is what unlocks the next level. */
  var lpSheet = null, lpState = {};
  function allStudentIds() {
    var ids = [];
    Object.keys(D.students || {}).forEach(function (k) { (D.students[k] || []).forEach(function (st) { ids.push(st.id); }); });
    return ids;
  }
  function paintLevelProjects() {
    var host = document.getElementById('thLvl');
    if (!host) return;
    var ids = allStudentIds();
    if (!ids.length) { host.innerHTML = ''; return; }
    host.innerHTML = '<div class="sx-block"><p class="th-note">' + esc(t('loading')) + '</p></div>';
    sb.from('level_projects').select('id,student_id,level_no,status,grade,submitted_at,file_path,link').in('student_id', ids).order('level_no').then(function (r) {
      var rows = (r.data || []).filter(function (x) { return x.status !== 'graded'; });
      var head = '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('lp_h')) + '</h2></div>' +
        '<p class="th-note">' + esc(t('lp_sub')) + '</p>';
      if (!rows.length) { host.innerHTML = head + '<p class="th-note">' + esc(t('lp_none')) + '</p></div>'; return; }
      host.innerHTML = head + rows.map(function (x) {
        return '<div class="th-row th-row-a"><div class="th-row-t"><b>' + esc(nameOf(x.student_id)) + '</b>' +
          '<small>' + esc(t('lp_lv')) + ' ' + esc(String(x.level_no || '')) + (x.submitted_at ? ' · ' + esc(dayLabel(x.submitted_at)) : '') + '</small></div>' +
          '<div class="th-row-a"><span class="th-tag warn">' + esc(t('lp_wait')) + '</span>' +
          (x.file_path || x.link ? '<a class="sx-btn sec" href="' + esc(x.link || ('/api/files?b=submissions&p=' + encodeURIComponent(x.file_path))) + '" target="_blank" rel="noopener">' + esc(t('lp_open')) + '</a>' : '') +
          '<button class="sx-btn pri" type="button" data-lp="' + esc(x.id) + '" data-sid="' + esc(x.student_id) + '" data-nm="' + esc(nameOf(x.student_id)) + '">' + esc(t('fin_grade_btn')) + '</button>' +
          '</div></div>';
      }).join('') + '</div>';
      Array.prototype.forEach.call(host.querySelectorAll('[data-lp]'), function (b) {
        b.addEventListener('click', function () { openLevelGrade(b.getAttribute('data-lp'), b.getAttribute('data-sid'), b.getAttribute('data-nm')); });
      });
    }, function () { host.innerHTML = ''; });
  }

  function openLevelGrade(id, sid, name) {
    if (!lpSheet) {
      lpSheet = el('<div class="sx-sheet" id="thLp"><div class="sx-scrim" data-close></div><div class="sx-panel">' +
        '<div class="sx-panel-h"><h2 id="thLpH"></h2><button class="sx-ic" type="button" data-close aria-label="x">&times;</button></div>' +
        '<div class="sx-panel-b" id="thLpB"></div><div class="sx-panel-f" id="thLpF"></div></div></div>');
      document.body.appendChild(lpSheet);
      lpSheet.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) { lpSheet.classList.remove('open'); return; }
        if (e.target.closest('#thLpSave')) saveLevelGrade(lpSheet.querySelector('#thLpSave'));
      });
    }
    lpState = { id: id, sid: sid };
    lpSheet.querySelector('#thLpH').textContent = t('lp_grade_h');
    lpSheet.querySelector('#thLpB').innerHTML =
      '<p class="th-note">' + esc(name || '') + '</p>' +
      '<label class="th-note" for="thLpG">' + esc(t('grade')) + ' (0 - 100)</label>' +
      '<input class="sx-in" id="thLpG" type="number" min="0" max="100" inputmode="numeric">' +
      '<label class="th-note" for="thLpC">' + esc(t('comment')) + '</label>' +
      '<textarea class="sx-in" id="thLpC" rows="3"></textarea>';
    lpSheet.querySelector('#thLpF').innerHTML = '<button class="sx-btn pri" type="button" id="thLpSave" style="width:100%">' + esc(t('save')) + '</button>';
    lpSheet.classList.add('open');
  }

  function saveLevelGrade(btn) {
    var gEl = lpSheet.querySelector('#thLpG');
    var g = normDigits(gEl ? gEl.value : '');
    var n = Number(g);
    if (g === '' || isNaN(n) || n < 0 || n > 100) { toast(t('fin_grade_req')); return; }
    var cEl = lpSheet.querySelector('#thLpC');
    var cm = cEl ? String(cEl.value || '').trim() : '';
    btn.disabled = true;
    sb.from('level_projects').update({
      status: 'graded', grade: n, feedback: cm || null, graded_by: uid, graded_at: new Date().toISOString()
    }).eq('id', lpState.id).select('id').then(function (r) {
      btn.disabled = false;
      if (r.error || !(r.data && r.data.length)) { console.error(r.error || 'not graded'); toast(t('lp_fail')); return; }
      lpSheet.classList.remove('open');
      toast(t('lp_ok'));
      paintLevelProjects();
    });
  }

  /* ---------- screen: homework ---------- */
  function subsFor(aid) { return D.subs.filter(function (s) { return s.assignment_id === aid; }); }
  function asSay(txt, okv) {
    var m = document.getElementById('thAsMsg');
    if (!m) return;
    m.textContent = txt || '';
    m.className = 'fl-msg' + (txt ? ' on' : '') + (okv ? ' ok' : '');
  }
  /* a teacher deletes an assignment they posted by mistake. The database refuses it once a
     submission exists, so an empty select() answer means it is not ours to delete. */
  function delAssign(id, btn) {
    if (!sb || !id) return;
    btn.disabled = true;
    sb.from('assignments').delete().eq('id', id).select('id').then(function (r) {
      btn.disabled = false;
      if (r && r.error) { console.error(r.error); asSay(t('as_del_fail')); return; }
      if (!(r && r.data && r.data.length)) { asSay(t('as_del_blocked')); return; }
      D.assignments = D.assignments.filter(function (x) { return x.id !== id; });
      hwOpen = null; paint();
      toast(t('as_del_done'));
    }, function () { btn.disabled = false; asSay(t('as_del_fail')); });
  }

  /* the homework filter: the approved row — a name search and the quick states — inside an
     assignment's submission list. Nothing here changes what is graded, only what is shown. */
  var HWQ = '', HWST = 'all';
  /* «طلباتي»: the approved filter row — a search and the two states — nothing else */
  var REQF = { q: '', st: 'all' };
  function hwState(s) {
    var graded = s.grade != null;
    var returned = !graded && !!s.graded_by;
    var pend = !graded && !returned && !!s.submitted_at;
    return graded ? 'graded' : (returned ? 'returned' : (pend ? 'wait' : 'draft'));
  }
  function paintHw() {
    var host = root.querySelector('#thHw');
    if (!D.ready) { host.innerHTML = skel(); return; }
    if (hwOpen) {
      var a = D.assignments.filter(function (x) { return x.id === hwOpen; })[0] || {};
      var subsAll = subsFor(hwOpen);
      var hq = String(HWQ || '').trim().toLowerCase();
      var subs = subsAll.filter(function (s) {
        if (hq && String(nameOf(s.student_id) || '').toLowerCase().indexOf(hq) < 0) return false;
        var stt = hwState(s);
        if (HWST === 'wait' && stt !== 'wait') return false;
        if (HWST === 'graded' && stt !== 'graded') return false;
        if (HWST === 'returned' && stt !== 'returned') return false;
        if (HWST === 'late' && !(s.submitted_at && a.due_at && String(s.submitted_at) > String(a.due_at))) return false;
        return true;
      });
      var hwChips = [['all', ht('الكل', 'All')], ['wait', t('fhw_wait')], ['graded', ht('اتصحح', 'Graded')], ['late', ht('متأخر', 'Late')]].map(function (o) {
        return '<button class="th-tab' + (HWST === o[0] ? ' on' : '') + '" type="button" data-hwst="' + o[0] + '">' + esc(o[1]) + '</button>';
      }).join('');
      var hwFilters = '<div class="th-tabs" style="margin:0 0 10px;flex-wrap:wrap">' + hwChips + '</div>' +
        '<input class="th-in" id="thHwQ" type="search" autocomplete="off" placeholder="' + esc(ht('بحث باسم الطالب', 'Search by student')) + '" value="' + esc(HWQ) + '" style="width:100%;box-sizing:border-box;margin:0 0 12px;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--ink);font:inherit">' +
        ((hq || HWST !== 'all') ? '<p class="fl-hint" style="margin:-4px 0 10px">' + esc(ht('بيعرض ' + subs.length + ' من ' + subsAll.length + ' تسليم', 'Showing ' + subs.length + ' of ' + subsAll.length)) + '</p>' : '');
      host.innerHTML = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc(a.title || t('subs_h')) + '</h2><p>' + esc(gname(a.group_id)) + (a.due_at ? ' · ' + esc(t('hw_due', { d: dayLabel(a.due_at) })) : '') + '</p></div>' +
        '<button class="sx-ic sx-back" type="button" data-back aria-label="' + esc(t('back')) + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button></div>' +
        /* deleting an assignment is offered only while nobody has submitted: a delete would take
           the students' work with it, so once there are submissions the teacher is told why not */
        (a.id ? '<div class="fl-wd" style="text-align:end;margin:0 0 12px">' + (subs.length
          ? '<span class="fl-hint">' + esc(t('as_del_blocked')) + '</span>'
          : '<button class="fl-wd-btn" type="button" data-asdel="' + esc(a.id) + '">' + esc(t('as_del')) + '</button>' +
            '<div class="fl-wd-c" id="thAsDel" hidden style="text-align:start"><p class="fl-wd-q">' + esc(t('as_del_q')) + '</p>' +
            '<div class="fl-wd-row"><button class="fl-wd-yes" type="button" data-asdelyes="' + esc(a.id) + '">' + esc(t('as_del_yes')) + '</button>' +
            '<button class="fl-wd-no" type="button" data-asdelno="1">' + esc(t('as_del_no')) + '</button></div></div>') + '</div>' : '') +
        '<p class="fl-msg" id="thAsMsg" role="status" aria-live="polite"></p>' + hwFilters +
        (subs.length ? subs.map(function (s) {
          var graded = s.grade != null;
          /* grade removed but graded_by kept = the teacher sent it back; that is how the student's
             app tells "returned" apart from "never graded" without a schema change */
          var returned = !graded && !!s.graded_by;
          /* the same test the counter uses: a row only "waits for a grade" once it was submitted */
          var pend = !graded && !returned && !!s.submitted_at;
          return '<div class="sx-block" data-sub="' + esc(s.id) + '"><div class="sx-block-h"><h2>' + esc(nameOf(s.student_id)) + '</h2>' +
            '<span class="th-tag' + (graded ? ' ok' : '') + '">' + esc(graded ? num(s.grade) + '/' + GRADE_MAX : (returned ? t('returned_tag') : (pend ? t('sub_pending') : t('sub_draft')))) + '</span>' +
            (s.file_path ? '<button class="sx-act" type="button" data-dl="' + esc(s.id) + '">' + esc(lang() === 'en' ? 'Download file' : 'تنزيل الملف') + '</button>' : '') + '</div>' +
            (s.text ? '<p class="th-note">' + esc(String(s.text).slice(0, 220)) + '</p>' : '') +
            '<div class="th-row" style="border-top:0;padding-top:0">' +
            '<select class="th-in" data-grade="' + esc(s.id) + '" aria-label="' + esc(t('grade')) + '" style="width:104px;padding:8px 8px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--ink);font:inherit;text-align:center">' + gradeOpts(graded ? s.grade : null) + '</select>' +
            '<input class="th-in" data-fb="' + esc(s.id) + '" type="text" placeholder="' + esc(t('comment')) + '" value="' + esc(s.feedback || '') + '" style="flex:1 1 auto;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--ink);font:inherit">' +
            '<button class="sx-act" type="button" data-save="' + esc(s.id) + '">' + esc(t('save')) + '</button>' +
            /* a saved grade can be taken back: the comment box above doubles as the reason the
               student sees, and leaving it empty sends the generic "upload it again" message */
            (graded ? '<button class="sx-act" type="button" data-unset="' + esc(s.id) + '">' + esc(t('unset')) + '</button>' : '') +
            '<span class="fl-wd-c" data-unsetc="' + esc(s.id) + '" hidden><button class="fl-wd-yes" type="button" data-unsetyes="' + esc(s.id) + '">' + esc(t('unset_yes')) + '</button><button class="fl-wd-no" type="button" data-unsetno="1">' + esc(t('unset_no')) + '</button></span>' +
            '</div></div>';
        }).join('') : empty(t('sub_none')));
      return;
    }
    var rows = D.assignments.map(function (a) {
      var subs = subsFor(a.id), ug = subs.filter(function (s) { return s.grade == null && s.submitted_at; }).length;
      var total = (D.students[a.group_id] || []).length;
      return { a: a, subs: subs, ug: ug, total: total };
    });
    var pendingAll = rows.reduce(function (n, x) { return n + x.ug; }, 0);
    rows = rows.filter(function (x) { return hwTab === 'all' || x.ug > 0; });
    host.innerHTML = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc(t('hw_h')) + '</h2><p>' + num(pendingAll) + ' ' + esc(t('k_tograde')) + '</p></div>' +
      '<button class="sx-btn pri fl-new" type="button" data-newhw>' + IC.plus + esc(t('na_new')) + '</button></div>' +
      '<div class="th-tabs"><button class="th-tab' + (hwTab === 'todo' ? ' on' : '') + '" type="button" data-tab="todo">' + esc(t('hw_todo')) + '</button>' +
      '<button class="th-tab' + (hwTab === 'all' ? ' on' : '') + '" type="button" data-tab="all">' + esc(t('hw_all')) + '</button></div>' +
      (rows.length ? '<div class="th-rows">' + rows.map(function (x) {
        return '<button class="th-row" type="button" data-hw="' + esc(x.a.id) + '" style="width:100%;text-align:start;background:transparent;border:0;border-top:1px solid var(--line);color:inherit;font:inherit;cursor:pointer">' +
          '<div class="th-row-t"><b>' + esc(x.a.title || '') + '</b><small>' + esc(gname(x.a.group_id)) + (lvlSpan(x.a.group_id) ? ' · ' + lvlSpan(x.a.group_id) : '') + ' · ' + esc(t('hw_sub_count', { a: num(x.subs.length), b: num(x.total) })) + (x.a.due_at ? ' · ' + esc(t('hw_due', { d: dayLabel(x.a.due_at) })) : '') + '</small></div>' +
          (x.ug ? '<span class="th-tag warn">' + esc(t('hw_ungraded', { n: num(x.ug) })) + '</span>'
            : (x.subs.length ? '<span class="th-tag ok">' + esc(t('status_done')) + '</span>'
              : '<span class="th-tag">' + esc(t('hw_nosubs')) + '</span>')) + '</button>';
      }).join('') + '</div>' : empty(t(hwTab === 'todo' ? 'hw_none_todo' : 'hw_none')));
  }

  /* ---------- new assignment ----------
     The Homework tab could only read: there was no control anywhere on the page for a teacher
     to set a group a piece of homework. This is that control: a sheet with group, title,
     instructions, deadline and an optional attachment, written through the same insert the
     admin side already uses, so the student page picks it up like any other assignment. */
  var newHw = null;
  var HW_FILE_MAX = 5 * 1024 * 1024;
  var HW_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

  function sessTok() {
    return sb.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session;
      return (s && s.access_token) || null;
    }, function () { return null; });
  }
  /* the portal's own file gateway: /api/files with the caller's access token */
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
  function safeName(n) { return String(n || 'file').replace(/[^\w.\-]+/g, '_').slice(-80); }
  /* keep a copy on the teacher's device: same gateway as the upload, bytes fetched with the
     signed-in token and handed to the browser as a normal file download */
  function dlSub(sid, btn) {
    var s = D.subs.filter(function (x) { return x.id === sid; })[0];
    if (!s || !s.file_path) { toast(lang() === 'en' ? 'No file on this submission' : 'التسليم ده من غير ملف'); return; }
    if (btn) btn.disabled = true;
    sessTok().then(function (tok) {
      if (!tok) { if (btn) btn.disabled = false; toast(lang() === 'en' ? 'Download failed' : 'التحميل فشل'); return; }
      fetch('/api/files?b=submissions&p=' + encodeURIComponent(s.file_path) + '&dl=1', { headers: { Authorization: 'Bearer ' + tok } })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.blob(); })
        .then(function (b) {
          var nm = (nameOf(s.student_id) || 'student') + ' - ' + String(s.file_path).split('/').pop();
          var ou = URL.createObjectURL(b);
          var a = document.createElement('a');
          a.href = ou; a.download = nm; a.target = '_blank'; a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(ou); }, 180000);
          if (btn) btn.disabled = false;
        }, function () { if (btn) btn.disabled = false; toast(lang() === 'en' ? 'Download failed' : 'التحميل فشل'); });
    });
  }
  function dtLocal(v) { if (!v) return null; var d = new Date(v); return isNaN(d.getTime()) ? null : d.toISOString(); }
  /* The due date used to be Chrome's own datetime-local box: unclear, English, 24-hour. This is
     the site's own calendar: one field that shows the formatted due, and a small calendar under it
     (day grid, month arrows, today / tomorrow / next week, quick times, then "تمام"). Under 720px
     it opens as a sheet from the bottom instead of a popover. */
  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS_AR = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  var DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var WD_AR = ['أحد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت'];
  var WD_EN = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  var dueState = null;

  function startOfDay(d) { var x = new Date(d.getTime()); x.setHours(0, 0, 0, 0); return x; }
  function dueDefault() {
    var n = new Date();
    return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate(), h: 10, mi: 0, ap: 'am', set: false };
  }
  function dueDate() {
    if (!dueState) return null;
    var hh = dueState.h % 12; if (dueState.ap === 'pm') hh += 12;
    var dt = new Date(dueState.y, dueState.m, dueState.d, hh, dueState.mi, 0, 0);
    return isNaN(dt.getTime()) ? null : dt;
  }
  function dueText() {
    var dt = dueDate();
    if (!dt) return t('na_due_pick');
    var days = lang() === 'en' ? DAYS_EN : DAYS_AR, MN = lang() === 'en' ? MONTHS_EN : MONTHS_AR;
    return days[dt.getDay()] + ' ' + dt.getDate() + ' ' + MN[dt.getMonth()] + ' · ' + hhmm(dt.toISOString());
  }
  function dueSyncField() {
    var btn = newHw && newHw.querySelector('#naDueTxt');
    if (btn) btn.textContent = dueText();
  }
  function dueQuick(days) {
    var n = new Date(); n.setDate(n.getDate() + (days || 0));
    dueState.y = n.getFullYear(); dueState.m = n.getMonth(); dueState.d = n.getDate(); dueState.set = true;
    dueRender(); dueSyncField();
  }
  function dueSetTime(h, mi, ap) { dueState.h = h; dueState.mi = mi; dueState.ap = ap; dueState.set = true; dueRender(); dueSyncField(); }
  function dueRender() {
    var pop = newHw && newHw.querySelector('#naDuePop');
    if (!pop || !dueState) return;
    var MN = lang() === 'en' ? MONTHS_EN : MONTHS_AR, WD = lang() === 'en' ? WD_EN : WD_AR;
    var first = new Date(dueState.y, dueState.m, 1);
    var start = first.getDay();                       /* Egypt weeks start on Sunday */
    var daysIn = new Date(dueState.y, dueState.m + 1, 0).getDate();
    var today = startOfDay(new Date());
    var cells = '', i, dayNo, dt;
    for (i = 0; i < start; i++) cells += '<span class="th-dp-e th-dp-pad"></span>';
    for (dayNo = 1; dayNo <= daysIn; dayNo++) {
      dt = new Date(dueState.y, dueState.m, dayNo);
      var past = dt < today;
      var on = (dayNo === dueState.d);
      var isToday = dt.getTime() === today.getTime();
      cells += '<button type="button" class="th-dp-e' + (on ? ' on' : '') + (isToday ? ' today' : '') + '"' +
        (past ? ' disabled' : '') + ' data-dpd="' + dayNo + '">' + dayNo + '</button>';
    }
    var hours = '', mins = '';
    for (i = 1; i <= 12; i++) hours += '<option value="' + i + '"' + (i === dueState.h ? ' selected' : '') + '>' + i + '</option>';
    for (i = 0; i < 60; i += 5) { var mm = (i < 10 ? '0' : '') + i; mins += '<option value="' + i + '"' + (i === dueState.mi ? ' selected' : '') + '>' + mm + '</option>'; }
    pop.innerHTML =
      '<div class="th-dp-h"><button type="button" class="th-dp-nav" data-dpn="-1" aria-label="' + esc(t('dp_prev')) + '">‹</button>' +
      '<b>' + esc(MN[dueState.m]) + ' ' + dueState.y + '</b>' +
      '<button type="button" class="th-dp-nav" data-dpn="1" aria-label="' + esc(t('dp_next')) + '">›</button></div>' +
      '<div class="th-dp-quick"><button type="button" data-dpq="0">' + esc(t('dp_today')) + '</button>' +
      '<button type="button" data-dpq="1">' + esc(t('dp_tomorrow')) + '</button>' +
      '<button type="button" data-dpq="7">' + esc(t('dp_week')) + '</button></div>' +
      '<div class="th-dp-wd">' + WD.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</div>' +
      '<div class="th-dp-grid">' + cells + '</div>' +
      '<div class="th-dp-time"><span class="th-dp-lbl">' + esc(t('na_due')) + '</span>' +
      '<button type="button" class="th-dp-t' + (dueState.h === 6 && dueState.ap === 'pm' ? ' on' : '') + '" data-dpt="6,0,pm">6:00 ' + (lang() === 'en' ? 'PM' : 'م') + '</button>' +
      '<button type="button" class="th-dp-t' + (dueState.h === 8 && dueState.ap === 'pm' ? ' on' : '') + '" data-dpt="8,0,pm">8:00 ' + (lang() === 'en' ? 'PM' : 'م') + '</button>' +
      '<button type="button" class="th-dp-t' + (dueState.h === 10 && dueState.ap === 'pm' ? ' on' : '') + '" data-dpt="10,0,pm">10:00 ' + (lang() === 'en' ? 'PM' : 'م') + '</button>' +
      '<button type="button" class="th-dp-t th-dp-more" data-dpmor="1">' + esc(t('dp_other')) + '</button></div>' +
      '<div class="th-dp-ex" id="naDueEx"' + (dueState.ex ? '' : ' hidden') + '>' +
      '<select id="naDueH" aria-label="' + esc(t('na_hour')) + '">' + hours + '</select>' +
      '<select id="naDueMin" aria-label="' + esc(t('na_min')) + '">' + mins + '</select>' +
      '<select id="naDueAP" aria-label="' + esc(t('na_ampm')) + '"><option value="am"' + (dueState.ap === 'am' ? ' selected' : '') + '>' + (lang() === 'en' ? 'AM' : 'ص') + '</option><option value="pm"' + (dueState.ap === 'pm' ? ' selected' : '') + '>' + (lang() === 'en' ? 'PM' : 'م') + '</option></select></div>' +
      '<div class="th-dp-f"><button type="button" class="sx-act" id="naDueOk">' + esc(t('dp_done')) + '</button></div>';
  }
  function dueOpen() {
    var pop = newHw && newHw.querySelector('#naDuePop'), btn = newHw && newHw.querySelector('#naDueBtn');
    if (!pop) return;
    if (!dueState) dueState = dueDefault();
    dueRender();
    pop.hidden = false;
    if (btn) btn.setAttribute('aria-expanded', 'true');
    /* the sheet scrolls, so an absolutely placed calendar would be cut off: place it fixed under
       the field, and flip it above when the space below is too small */
    if (btn && window.innerWidth > 720) {
      var r = btn.getBoundingClientRect(), h = pop.offsetHeight || 360, w = pop.offsetWidth || 302;
      var top = r.bottom + 8;
      if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 8);
      pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
      pop.style.top = top + 'px';
      pop.style.bottom = 'auto';
    } else if (pop.style) {
      pop.style.left = pop.style.top = '';
    }
  }
  function dueClose() {
    var pop = newHw && newHw.querySelector('#naDuePop'), btn = newHw && newHw.querySelector('#naDueBtn');
    if (pop) pop.hidden = true; if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openNewHw() {
    if (!D.groups.length) { toast(t('no_groups')); return; }
    if (!newHw) {
      newHw = el('<div class="sx-sheet" id="thNewHw"><div class="sx-scrim" data-close></div><div class="sx-panel">' +
        '<div class="sx-panel-h"><h2 id="thNewH"></h2><button class="sx-ic" type="button" data-close aria-label="' + esc(t('na_cancel')) + '">×</button></div>' +
        '<div class="sx-panel-b" id="thNewB"></div></div></div>');
      document.body.appendChild(newHw);
      newHw.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) { closeNewHw(); return; }
        var go = e.target.closest('#thNewGo');
        if (go) { saveNewHw(go); return; }
        if (e.target.closest('#naDueBtn')) { dueOpen(); return; }
        if (!e.target.closest('#naDuePop')) { dueClose(); return; }
        var nav = e.target.closest('[data-dpn]');
        if (nav) {
          var step = Number(nav.getAttribute('data-dpn'));
          var nm = dueState.m + step, ny = dueState.y;
          if (nm < 0) { nm = 11; ny--; } else if (nm > 11) { nm = 0; ny++; }
          dueState.m = nm; dueState.y = ny; dueRender(); return;
        }
        var q = e.target.closest('[data-dpq]');
        if (q) { dueQuick(Number(q.getAttribute('data-dpq'))); return; }
        var day = e.target.closest('[data-dpd]');
        if (day) {
          dueState.d = Number(day.getAttribute('data-dpd'));
          if (dueState.d > new Date(dueState.y, dueState.m + 1, 0).getDate()) dueState.d = new Date(dueState.y, dueState.m + 1, 0).getDate();
          dueState.set = true; dueRender(); dueSyncField(); return;
        }
        var tt = e.target.closest('[data-dpt]');
        if (tt) {
          var parts = tt.getAttribute('data-dpt').split(',');
          dueSetTime(Number(parts[0]), Number(parts[1]), parts[2]); return;
        }
        if (e.target.closest('[data-dpmor]')) {
          dueState.ex = true; dueRender(); return;
        }
        if (e.target.closest('#naDueOk')) { dueSyncField(); dueClose(); return; }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && newHw && newHw.querySelector('#naDuePop') && !newHw.querySelector('#naDuePop').hidden) dueClose();
      });
      window.addEventListener('resize', function () { if (newHw && newHw.querySelector('#naDuePop')) dueClose(); });
      document.addEventListener('scroll', function (e) {
        var pop = newHw && newHw.querySelector('#naDuePop');
        if (pop && !pop.hidden && !(e.target && e.target.closest && e.target.closest('#naDuePop'))) dueClose();
      }, true);
      newHw.addEventListener('change', function (e) {
        if (!e.target.closest('#naDueEx')) return;
        var h = Number((newHw.querySelector('#naDueH') || {}).value) || 12;
        var mi = Number((newHw.querySelector('#naDueMin') || {}).value) || 0;
        var ap = (newHw.querySelector('#naDueAP') || {}).value || 'am';
        dueSetTime(h, mi, ap);
      });
    }
    newHw.querySelector('#thNewH').textContent = t('na_h');
    dueState = dueDefault();
    setTimeout(function () { dueSyncField(); dueClose(); }, 0);
    newHw.querySelector('#thNewB').innerHTML =
      '<label class="fl-field"><span>' + esc(t('na_group')) + '</span><select class="fl-in" id="naGroup">' +
        D.groups.map(function (g) {
          return '<option value="' + esc(g.id) + '">' + esc(g.name) + (g.level ? ' · ' + esc(g.level) : '') + '</option>';
        }).join('') + '</select></label>' +
      '<label class="fl-field"><span>' + esc(t('na_title')) + '</span><input class="fl-in" id="naTitle" type="text" maxlength="120" autocomplete="off"></label>' +
      '<label class="fl-field"><span>' + esc(t('na_instr')) + '</span><textarea class="fl-in" id="naInstr" rows="3" maxlength="1200"></textarea></label>' +
      '<div class="fl-field"><span>' + esc(t('na_due')) + '</span>' +
        '<button type="button" class="fl-in th-due-btn" id="naDueBtn" aria-haspopup="dialog" aria-expanded="false">' +
        '<span id="naDueTxt"></span><span class="th-due-ic">' + IC.cal + '</span></button>' +
        '<div class="th-dp" id="naDuePop" role="dialog" aria-modal="false" hidden></div></div>' +
      '<label class="fl-field"><span>' + esc(t('na_file')) + '</span><input class="fl-in" id="naFile" type="file" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"></label>' +
      '<p class="fl-hint">' + esc(t('na_hint')) + '</p>' +
      '<button class="sx-btn pri" type="button" id="thNewGo" style="width:100%">' + esc(t('na_save')) + '</button>' +
      '<p class="fl-msg" id="naMsg" role="status" aria-live="polite"></p>';
    newHw.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    try { newHw.querySelector('#naTitle').focus(); } catch (e) {}
  }
  function closeNewHw() {
    if (newHw) newHw.classList.remove('open');
    document.documentElement.style.overflow = '';
  }
  function naSay(txt, okv) {
    var m = newHw && newHw.querySelector('#naMsg');
    if (!m) return;
    m.textContent = txt || '';
    m.className = 'fl-msg' + (txt ? ' on' : '') + (okv ? ' ok' : ' err');
  }
  function saveNewHw(btn) {
    var gEl = newHw.querySelector('#naGroup'), tEl = newHw.querySelector('#naTitle'),
        iEl = newHw.querySelector('#naInstr'), dEl = newHw.querySelector('#naDue'), fEl = newHw.querySelector('#naFile');
    var gid = gEl && gEl.value;
    var title = (tEl && tEl.value || '').trim();
    var dtDue = dueDate();
    var due = dtDue ? dtDue.toISOString() : null;
    var f = fEl && fEl.files && fEl.files[0];
    if (!gid) { naSay(t('na_need_group')); return; }
    if (!title) { naSay(t('na_need_title')); return; }
    if (!due) { naSay(t('na_need_due')); return; }
    if (f && f.size > HW_FILE_MAX) { naSay(t('na_file_big')); return; }
    if (f && HW_FILE_TYPES.indexOf(f.type) === -1) { naSay(t('na_file_type')); return; }
    btn.disabled = true;
    var insert = function (path) {
      sb.from('assignments').insert({
        group_id: gid,
        title: title,
        instructions: (iEl && iEl.value || '').trim() || null,
        due_at: due,
        session_id: null,
        url: null,
        file_path: path || null,
        storage: path ? 'r2' : 'supabase',
        created_by: uid
      }).select('id,group_id,session_id,title,due_at,instructions,url,file_path').then(function (r) {
        btn.disabled = false;
        if (r && r.error) { console.error(r.error); naSay(t('err')); return; }
        var row = (r && r.data && r.data[0]) || null;
        hwTab = 'all';
        closeNewHw();
        toast(t('na_created'));
        if (row) { D.assignments = [row].concat(D.assignments); paint(); }
        else boot(true);   /* the insert landed but the row did not come back: re-read the list */
      }, function () { btn.disabled = false; naSay(t('err')); });
    };
    if (f) {
      naSay(t('na_uploading'), true);
      uploadFile('materials', uid + '/' + gid + '/assignments/' + Date.now() + '-' + safeName(f.name), f, function (err, path) {
        if (err) { btn.disabled = false; naSay(t('err')); return; }
        insert(path);
      });
    } else insert(null);
  }

  /* ---------- screen: account ---------- */
  /* a teacher asks for leave from the block that lists her requests. Until now the account
     screen only listed them: the old request form lived in a container the teacher page no
     longer has, so there was no way to send one from any tab. */
  function leaveForm() {
    var d = new Date();
    var today = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    return '<div class="fl-form" style="display:grid;gap:10px;margin:0 0 12px">' +
      '<label class="fl-field"><span>' + esc(t('leave_from')) + '</span><input class="fl-in" id="lvFrom2" data-dp type="text" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="dd/mm/yyyy" value="' + esc(DMY.toText(today)) + '"></label>' +
      '<label class="fl-field"><span>' + esc(t('leave_to')) + '</span><input class="fl-in" id="lvTo2" data-dp type="text" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="dd/mm/yyyy" value="' + esc(DMY.toText(today)) + '"></label>' +
      '<label class="fl-field"><span>' + esc(t('leave_reason')) + '</span><input class="fl-in" id="lvWhy2" type="text" maxlength="200" autocomplete="off"></label>' +
      '<button class="sx-btn pri" type="button" id="lvGo2" style="width:100%">' + esc(t('leave_send')) + '</button>' +
      '<p class="fl-msg" id="lvMsg2" role="status" aria-live="polite"></p>' +
      '</div>';
  }
  function sendLeave(btn) {
    var a = document.getElementById('lvFrom2'), b = document.getElementById('lvTo2'),
        r = document.getElementById('lvWhy2'), m = document.getElementById('lvMsg2');
    if (!a || !b) return;
    function say(txt, ok) { if (m) { m.textContent = txt; m.className = 'fl-msg on' + (ok ? ' ok' : ' err'); } }
    /* the fields read day/month/year; what goes to the database is still the ISO date */
    var from = DMY.parse(a.value), to = DMY.parse(b.value);
    if (!from.ok || !to.ok) { say(t('leave_date_bad'), false); return; }
    if (to.iso < from.iso) { say(t('leave_bad'), false); return; }
    btn.disabled = true;
    sb.rpc('create_teacher_leave', { p_starts_on: from.iso, p_ends_on: to.iso, p_reason: ((r && r.value) || '').trim() || null }).then(function (res) {
      btn.disabled = false;
      if (res && res.error) { say(t('err'), false); return; }
      q(sb.from('teacher_leave').select('id,starts_on,ends_on,reason,status,created_at,deleted_at').eq('teacher_id', uid).order('created_at', { ascending: false })).then(function (rows) {
        D.leave = (rows || []).filter(function (x) { return !x.deleted_at; });
        paintMe();
        var m2 = document.getElementById('lvMsg2');
        if (m2) { m2.textContent = t('leave_sent'); m2.className = 'fl-msg on ok'; }
      });
    });
  }
  /* ---------- screen: my groups (one card per group, read as a whole) ---------- */
  function groupDays(g) {
    var DNW = lang() === 'en' ? DAYS_EN : DAYS_AR;
    return (g.days || []).map(function (d) { return DNW[Number(d)] || d; }).filter(Boolean).join(' · ');
  }
  function paintGroups() {
    var host = root.querySelector('#thGroups');
    if (!D.ready) { host.innerHTML = skel(); return; }
    if (groupOpen) { paintGroupOne(host, groupOf(groupOpen)); return; }
    var head = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc(t('groups_h2')) + '</h2>' +
      '<p>' + esc(t('groups_sub')) + '</p></div></div>';
    if (!D.groups.length) { host.innerHTML = head + empty(t('no_groups')); return; }
    host.innerHTML = head + '<div class="th-groups">' + D.groups.map(function (g) {
      var n = (D.students[g.id] || []).length, pend = gPending(g.id), abs = gAbsences(g.id);
      return '<div class="sx-card th-gcard th-gcard-full"><span class="sx-k">' + esc(g.level || '') + '</span>' +
        '<b>' + esc(g.name) + '</b>' +
        '<small>' + (lvlSpan(g.id) ? lvlSpan(g.id) + ' · ' : '') + esc(stuCount(n)) + '</small>' +
        '<small>' + esc([g.start_time ? h12text(g.start_time) : '', groupDays(g)].filter(Boolean).join(' · ')) + '</small>' +
        '<div class="th-gind">' +
        (pend ? '<span class="th-tag warn">' + esc(pendCount(pend)) + '</span>' : '<span class="th-tag ok">' + esc(t('grp_clean')) + '</span>') +
        (abs ? '<span class="th-tag warn">' + esc(absCount(abs)) + '</span>' : '') +
        '</div>' +
        '<button class="sx-btn sec th-gopen" type="button" data-group-open="' + esc(g.id) + '">' + esc(t('grp_open')) + '</button></div>';
    }).join('') + '</div>';
  }
  /* one group, read as a unit: its schedule, its two numbers, its next sessions, and a way into
     the students tab already filtered to it. The roster itself lives in «طلابي», not here. */
  function paintGroupOne(host, g) {
    if (!g) { groupOpen = null; paintGroups(); return; }
    var list = D.students[g.id] || [], now = new Date();
    var next = D.sessions.filter(function (s) { return s.group_id === g.id && new Date(s.starts_at) >= now && s.status === 'scheduled'; }).slice(0, 4);
    var pend = gPending(g.id), abs = gAbsences(g.id);
    host.innerHTML = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc(g.name) + '</h2>' +
      '<p>' + (lvlSpan(g.id) || esc(g.level || '')) + ' · ' + esc(stuCount(list.length)) + '</p></div>' +
      '<button class="sx-ic sx-back" type="button" data-back aria-label="' + esc(t('back')) + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button></div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('grp_sched')) + '</h2></div>' +
      '<div class="th-line"><span>' + esc(t('grp_days')) + '</span><span>' + esc(groupDays(g) || '—') + '</span></div>' +
      '<div class="th-line"><span>' + esc(t('grp_time')) + '</span><span>' + esc(g.start_time ? h12text(g.start_time) : '—') + '</span></div>' +
      '<div class="th-line"><span>' + esc(t('grp_count')) + '</span><span>' + esc(stuCount(list.length)) + '</span></div></div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('grp_ind')) + '</h2></div>' +
      '<div class="th-line"><span>' + esc(t('grp_pend')) + '</span><span>' + esc(pend ? pendCount(pend) : t('grp_clean')) + '</span></div>' +
      '<div class="th-line"><span>' + esc(t('grp_abs')) + '</span><span>' + esc(absCount(abs)) + '</span></div></div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('grp_next')) + '</h2></div>' +
      (next.length ? next.map(function (s) {
        return '<div class="th-row"><div class="th-row-t"><b>' + esc(dayLabel(s.starts_at)) + ' · ' + esc(hhmm(s.starts_at)) + '</b>' +
          '<small>' + esc(s.topic || '') + '</small></div>' +
          '<button class="sx-act" type="button" data-att="' + esc(s.id) + '">' + esc(t('act_sheet')) + '</button></div>';
      }).join('') : empty(t('grp_none_next'))) + '</div>' +
      '<button class="sx-btn pri th-gstu" type="button" data-gstu="' + esc(g.id) + '">' + esc(t('grp_gstu')) + '</button>';
  }

  /* ---------- screen: my requests ---------- */
  function reqTxt(ar, en) { return lang() === 'en' ? en : ar; }
  function reqState(l) { return (l && l.status) || 'open'; }
  function reqFiltered(leave) {
    var qq = String(REQF.q || '').trim().toLowerCase();
    return leave.filter(function (l) {
      var st = reqState(l);
      if (REQF.st === 'open' && st !== 'open') return false;
      if (REQF.st === 'done' && st === 'open') return false;
      if (qq) {
        var hay = [l.reason || '', dmy(l.starts_on) || '', l.ends_on ? dmy(l.ends_on) : ''].join(' ').toLowerCase();
        if (hay.indexOf(qq) < 0) return false;
      }
      return true;
    });
  }
  function leaveRow(leave) {
    if (!leave.length) return '';
    var cnt = { all: leave.length, open: 0, done: 0 };
    leave.forEach(function (l) { if (reqState(l) === 'open') cnt.open++; else cnt.done++; });
    var chips = [['all', reqTxt('الكل', 'All'), cnt.all], ['open', reqTxt('مفتوح', 'Open'), cnt.open], ['done', reqTxt('تم', 'Done'), cnt.done]];
    return '<div class="sx-hwf">' + chips.map(function (o) {
      return '<button class="sx-chip' + (REQF.st === o[0] ? ' on' : '') + '" type="button" data-reqst="' + o[0] + '">' + esc(o[1]) + ' · ' + o[2] + '</button>';
    }).join('') + '</div>' +
      '<input class="sx-in" id="thReqQ" type="search" autocomplete="off" placeholder="' + esc(reqTxt('بحث في السبب أو التاريخ', 'Search the reason or the date')) + '" value="' + esc(REQF.q || '') + '">';
  }
  function paintReqs() {
    var host = root.querySelector('#thReqs');
    if (!D.ready) { host.innerHTML = skel(); return; }
    var leave = D.leave || [];
    host.innerHTML = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc(t('reqs_h2')) + '</h2>' +
      '<p>' + esc(t('reqs_sub')) + '</p></div></div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('leave_h')) + '</h2></div>' +
      leaveForm() +
      leaveRow(leave) +
      (leave.length ? reqFiltered(leave).slice(0, 20).map(function (l) {
        var st = l.status || 'open';
        var cls = st === 'done' ? ' ok' : (st === 'rejected' ? ' warn' : '');
        return '<div class="th-row"><div class="th-row-t"><b dir="ltr">' + esc(dmy(l.starts_on)) + (l.ends_on ? ' → ' + esc(dmy(l.ends_on)) : '') + '</b><small>' + esc(l.reason || '') + '</small></div>' +
          '<span class="th-tag' + cls + '">' + esc(t('leave_' + st) || st) + '</span></div>';
      }).join('') : empty(leave.length ? reqTxt('مفيش طلبات بالفلتر ده', 'No requests match this filter') : t('leave_none'))) + '</div>';
  }

  /* ---------- the end-of-course project: its own tab, its own name, its own grading ---------- */
  var fpSheet = null, fpState = {};
  function gnameOf(id) {
    var out = '';
    Object.keys(D.students).forEach(function (k) {
      (D.students[k] || []).forEach(function (x) { if (x.id === id) out = k; });
    });
    return out ? gname(out) : '';
  }
  function finalStatusTag(st) {
    if (st === 'graded') return '<span class="th-tag ok">' + esc(t('fin_done')) + '</span>';
    if (st === 'submitted') return '<span class="th-tag warn">' + esc(t('fin_ready')) + '</span>';
    return '<span class="th-tag">' + esc(t('fin_wait')) + '</span>';
  }
  function paintFinal() {
    var host = root.querySelector('#thFinal');
    if (!host) return;
    if (!D.ready) { host.innerHTML = skel(); return; }
    var ids = [];
    Object.keys(D.students).forEach(function (k) { (D.students[k] || []).forEach(function (st) { ids.push(st.id); }); });
    var head = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc(t('fin_h')) + '</h2>' +
      '<p>' + esc(t('fin_sub')) + '</p></div></div>';
    if (!ids.length) { host.innerHTML = head + empty(t('fin_none')); return; }
    host.innerHTML = head + '<div class="sx-block"><p class="th-note">' + esc(t('loading')) + '</p></div>';
    sb.from('final_projects').select('id,student_id,status,grade,submitted_at').in('student_id', ids).then(function (fr) {
      var rows = fr.data || [];
      sb.from('certificates').select('student_id,level_no,kind').in('student_id', ids).then(function (cr) {
        var reached = {};
        (cr.data || []).forEach(function (c) {
          if ((c.kind || 'level') === 'level' && c.level_no === 12) reached[c.student_id] = true;
        });
        rows.forEach(function (x) { reached[x.student_id] = true; });
        var list = ids.filter(function (id) { return reached[id]; });
        if (!list.length) {
          host.innerHTML = head + '<div class="sx-block"><h2>' + esc(t('fin_h')) + '</h2>' + empty(t('fin_none')) +
            '<p class="th-note">' + esc(t('fin_none_sub')) + '</p></div>';
          return;
        }
        var body = list.map(function (id) {
          var fp = rows.filter(function (x) { return x.student_id === id; })[0] || null;
          var st = fp ? fp.status : 'pending';
          return '<div class="th-row th-row-f"><div class="th-row-t"><b>' + esc(nameOf(id)) + '</b>' +
            '<small>' + esc(gnameOf(id)) + (fp && fp.submitted_at ? ' · ' + esc(dayLabel(fp.submitted_at)) : '') + '</small></div>' +
            '<div class="th-row-a">' + finalStatusTag(st) +
            (fp && fp.grade != null ? '<span class="th-tag">' + esc(String(fp.grade)) + ' / 100</span>' : '') +
            (fp && fp.status !== 'pending'
              ? '<button class="sx-btn sec" type="button" data-fp="' + esc(fp.id) + '" data-sid="' + esc(id) + '" data-nm="' + esc(nameOf(id)) + '">' + esc(t('fin_grade_btn')) + '</button>'
              : '') +
            '</div></div>';
        }).join('');
        host.innerHTML = head + '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('fin_h')) + '</h2>' +
          '<span class="th-tag">' + esc(String(list.length)) + '</span></div>' +
          '<div class="th-rows">' + body + '</div>' +
          '<p class="th-note">' + esc(t('fin_auto_note')) + '</p></div>';
        Array.prototype.forEach.call(host.querySelectorAll('[data-fp]'), function (b) {
          b.addEventListener('click', function () {
            openFinalGrade(b.getAttribute('data-fp'), b.getAttribute('data-sid'), b.getAttribute('data-nm'));
          });
        });
      });
    });
  }
  function openFinalGrade(id, sid, name) {
    if (!fpSheet) {
      fpSheet = el('<div class="sx-sheet" id="thFp"><div class="sx-scrim" data-close></div><div class="sx-panel">' +
        '<div class="sx-panel-h"><h2 id="thFpH"></h2><button class="sx-ic" type="button" data-close aria-label="x">&times;</button></div>' +
        '<div class="sx-panel-b" id="thFpB"></div><div class="sx-panel-f" id="thFpF"></div></div></div>');
      document.body.appendChild(fpSheet);
      fpSheet.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) { fpSheet.classList.remove('open'); return; }
        if (e.target.closest('#thFpSave')) saveFinal(fpSheet.querySelector('#thFpSave'));
      });
    }
    fpState = { id: id, sid: sid };
    fpSheet.querySelector('#thFpH').textContent = t('fin_grade_h');
    fpSheet.querySelector('#thFpB').innerHTML =
      '<p class="th-note">' + esc(name || '') + '</p>' +
      '<label class="th-note" for="thFpG">' + esc(t('grade')) + ' (0 - 100)</label>' +
      '<input class="sx-in" id="thFpG" type="number" min="0" max="100" inputmode="numeric">' +
      '<label class="th-note" for="thFpC">' + esc(t('comment')) + '</label>' +
      '<textarea class="sx-in" id="thFpC" rows="3"></textarea>' +
      '<p class="th-note">' + esc(t('fin_auto_note')) + '</p>';
    fpSheet.querySelector('#thFpF').innerHTML = '<button class="sx-btn pri" type="button" id="thFpSave" style="width:100%">' + esc(t('save')) + '</button>';
    fpSheet.classList.add('open');
  }
  function saveFinal(btn) {
    var gEl = fpSheet.querySelector('#thFpG');
    var g = normDigits(gEl ? gEl.value : '');
    var n = Number(g);
    if (g === '' || isNaN(n) || n < 0 || n > 100) { toast(t('fin_grade_req')); return; }
    btn.disabled = true;
    var cEl = fpSheet.querySelector('#thFpC');
    var cm = cEl ? String(cEl.value || '').trim() : '';
    sb.from('final_projects').update({
      status: 'graded', grade: n, feedback: cm || null, graded_by: uid, graded_at: new Date().toISOString()
    }).eq('id', fpState.id).select('id').then(function (r) {
      if (r.error) { console.error(r.error); btn.disabled = false; toast(t('fin_fail')); return; }
      /* the grade and the certificate are one action for the teacher, as the owner decided */
      sb.rpc('issue_final_certificate', { p_student_id: fpState.sid }).then(function (x) {
        btn.disabled = false;
        fpSheet.classList.remove('open');
        if (x.error) { console.error(x.error); toast(t('fin_fail')); }
        else toast(t('fin_issued', { code: (x.data && x.data.code) || '' }));
        paintFinal();
      });
    });
  }

  function paintMe() {
    var host = root.querySelector('#thMe');
    if (!D.ready) { host.innerHTML = skel(); return; }
    var e = earnings(), held = e.held, canc = cancelledThisMonth();
    var modeLbl = { hourly: t('earn_hours'), per_session: t('me_rate'), salaried: t('earn_h') }[e.mode] || t('me_rate');
    var leave = D.leave || [];
    host.innerHTML = '<div class="sx-hello"><div class="sx-hello-t"><h2 class="sx-greet">' + esc((me && me.full_name) || t('me_h')) + '</h2>' +
      '<p>' + esc(t('role')) + ((me && me.person_code) ? ' · ' + esc(me.person_code) : '') + '</p></div></div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('earn_h')) + '</h2><span class="th-tag">' + esc(e.source === 'payroll' ? t('earn_payroll') : t('earn_est')) + '</span></div>' +
      '<div class="th-earn"><b>' + money(e.amount) + '</b><small>' + esc(t('egp')) + '</small></div>' +
      '<div class="th-line"><span>' + esc(t('earn_sessions')) + '</span><span>' + num(held.length) + '</span></div>' +
      '<div class="th-line"><span>' + esc(t('earn_hours')) + '</span><span>' + num(Math.round(e.hours * 10) / 10) + '</span></div>' +
      '<div class="th-line"><span>' + esc(t('earn_cancel')) + '</span><span>' + num(canc.length) + '</span></div>' +
      (e.row && e.row.paid != null ? '<div class="th-line"><span>' + esc(t('earn_paid')) + '</span><span>' + money(e.row.paid) + '</span></div>' : '') +
      (held.length ? '' : '<p class="th-note" style="margin-top:8px">' + esc(t('earn_none')) + '</p>') + '</div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('earn_rows')) + '</h2></div>' +
      (held.length ? held.slice().sort(function (a, b) { return new Date(b.starts_at) - new Date(a.starts_at); }).slice(0, 12).map(function (s) {
        var mins = sessionMinutes(s);
        var hrs = mins / 60;
        var amt = e.mode === 'hourly' ? hrs * Number((me && me.hourly_rate) || 0) : (e.mode === 'salaried' ? 0 : e.rate);
        var wasCancelled = s.status === 'cancelled';
        return '<div class="th-row"><div class="th-row-t"><b>' + esc(dayLabel(s.starts_at)) + ' · ' + esc(gname(s.group_id)) + '</b><small>' + esc((hhmm(s.starts_at) ? hhmm(s.starts_at) + ' · ' : '') + num(mins) + ' ' + t('min_short') + ' · ' + (wasCancelled ? t('row_canc_counted') : t('row_taught'))) + '</small></div>' +
          (e.mode === 'salaried' ? '<span class="th-hours">' + esc(t('earn_h')) + '</span>' : '<span class="th-num">' + money(amt) + '</span>') + '</div>';
      }).join('') : empty(t('no_rows'))) + '</div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(t('leave_h')) + '</h2><button class="th-more" type="button" data-go="reqs">' + esc(t('reqs_h2')) + ' ›</button></div>' +
      '<p class="th-note">' + esc(t('reqs_sub')) + '</p></div>' +
      '<div class="sx-block"><div class="sx-block-h"><h2>' + esc(lang() === 'en' ? 'Teacher policy' : 'سياسة المدرسين') + '</h2></div>' +
      '<p class="th-note">' + esc(lang() === 'en'
        ? 'The rules for contracting, teaching, pay, cancellation and ending the agreement. Read it before you commit to anything.'
        : 'شروط التعاقد والتدريس والدفع والإلغاء والإنهاء. اقرأها قبل أي التزام.') + '</p>' +
      '<a class="sx-btn sec" href="/teacher-policy">' + esc(lang() === 'en' ? 'Open the policy' : 'افتح السياسة') + '</a></div>' +
      '<div class="sx-outwrap"><button class="sx-btn sec" type="button" id="thOut">' + IC.out + '<span>' + esc(t('out')) + '</span></button></div>';
  }

  /* the strip fades at an edge only when there is another tab past it, so it reads as scrollable */
  function navFades() {
    if (!root) return;
    var nav = root.querySelector('#thNav'), nin = root.querySelector('.sx-navin');
    if (!nav || !nin) return;
    if (!nin.__f) {
      nin.__f = 1;
      nin.addEventListener('scroll', navFades, { passive: true });
      window.addEventListener('resize', navFades);
    }
    var max = nin.scrollWidth - nin.clientWidth, x = Math.abs(nin.scrollLeft);
    nav.classList.toggle('can-s', x > 2);
    nav.classList.toggle('can-e', max > 2 && x < max - 2);
  }

  var NAVKEY = { today: 'nav_today', students: 'nav_students', groups: 'nav_groups', hw: 'nav_hw', reqs: 'nav_reqs', me: 'nav_me' };

  /* the side menu belongs to the portal: home first, then this teacher's own tabs, then sign-out
     in a section of its own (owner, 16 Dec) */
  function closeDrawer() {
    document.body.classList.remove('mn-open');
    var b = document.getElementById('mnBtn');
    if (b) b.setAttribute('aria-expanded', 'false');
  }
  function doLogout() {
    var lo = document.getElementById('liveOut');
    if (lo) { lo.click(); return; }
    if (sb && sb.auth) sb.auth.signOut().then(function () { location.reload(); });
  }
  function paintDrawer() {
    var nav = document.getElementById('thMnLinks');
    if (!nav) return;
    var home = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
    var exit = '<svg class="th-mn-exit" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5H5v14h4M14 8l4 4-4 4M18 12H9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    nav.innerHTML =
      /* the site's home is not one of the portal's tabs: it leaves the portal, so it sits in its
         own section above them and reads as an exit (owner, 16 Dec) */
      '<div class="th-mn-sec"><span class="th-mn-cap">' + esc(t('menu_site')) + '</span>' +
      '<a class="th-mn-a th-mn-site" href="/">' + home + '<span>' + esc(t('menu_home')) + '</span>' + exit + '</a></div>' +
      '<div class="th-mn-sep" aria-hidden="true"></div>' +
      '<div class="th-mn-sec">' + VIEWS.map(function (v) {
        return '<button type="button" class="th-mn-a' + (v === view ? ' on' : '') + '" data-thgo="' + v + '">' + IC[v] + '<span>' + esc(t(NAVKEY[v])) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="th-mn-sep" aria-hidden="true"></div>' +
      '<button type="button" class="th-mn-a th-mn-out" id="thMnOut">' + IC.out + '<span>' + esc(t('out')) + '</span></button>';
    if (!nav.__b) {
      nav.__b = 1;
      nav.addEventListener('click', function (e) {
        var b = e.target.closest('[data-thgo]');
        if (b) { go(b.getAttribute('data-thgo')); closeDrawer(); return; }
        if (e.target.closest('#thMnOut')) { closeDrawer(); doLogout(); }
      });
    }
  }

  /* the heading follows the screen, and keeps following it after a language or theme switch
     rebuilds the shell: the rebuild started from «Today», so «طلابي» stayed open under a
     «Today» heading in English until the tab was tapped again */
  function head() {
    if (!root) return;
    var th = root.querySelector('#thTabH');
    if (!th) return;
    th.textContent = t(NAVKEY[view] || 'nav_today');
    /* some screens print the tab name as their own big line; that would repeat the heading */
    var greet = root.querySelector('.sx-screen.on .sx-greet');
    if (greet) greet.style.display = greet.textContent.trim() === th.textContent.trim() ? 'none' : '';
  }

  function paint() {
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll('.sx-screen'), function (s) {
      s.classList.toggle('on', s.getAttribute('data-view') === view);
    });
    var nav = root.querySelector('#thNav');
    if (nav) { var nin = nav.querySelector('.sx-navin'); (nin || nav).innerHTML = navHtml(); }
    navFades();
    paintDrawer();
    if (view === 'today') paintToday();
    else if (view === 'students') paintStudents();
    else if (view === 'groups') paintGroups();
    else if (view === 'hw') paintHw();
    else if (view === 'final') paintFinal();
    else if (view === 'reqs') paintReqs();
    else paintMe();
    head();
    setTitle();
    bindInputs();
  }
  function bindInputs() {
    if (!root || root.__thBound) return;
    root.__thBound = 1;
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-save]');
      if (b) { saveGrade(b.getAttribute('data-save'), b); return; }
      var dl = e.target.closest('[data-dl]');
      if (dl) { dlSub(dl.getAttribute('data-dl'), dl); return; }
      var un = e.target.closest('[data-unset]');
      if (un) {
        var sid0 = un.getAttribute('data-unset');
        var box = root.querySelector('[data-unsetc="' + sid0 + '"]');
        if (box) box.hidden = false;
        if (un.parentNode) un.hidden = true;
        return;
      }
      var unNo = e.target.closest('[data-unsetno]');
      if (unNo) {
        var wrap0 = unNo.closest('.th-row') || root;
        Array.prototype.forEach.call(wrap0.querySelectorAll('[data-unsetc]'), function (b) { b.hidden = true; });
        Array.prototype.forEach.call(wrap0.querySelectorAll('[data-unset]'), function (b) { b.hidden = false; });
        return;
      }
      var unYes = e.target.closest('[data-unsetyes]');
      if (unYes) { unsetGrade(unYes.getAttribute('data-unsetyes'), unYes); return; }
    });
    /* picking a grade from the list saves it straight away: the teacher should not have to pick
       and then press save for the same number */
    root.addEventListener('change', function (e) {
      var sel = e.target.closest('[data-grade]');
      if (!sel || sel.value === '') return;
      saveGrade(sel.getAttribute('data-grade'), null);
    });
  }
  function saveGrade(sid, btn) {
    var gEl = root.querySelector('[data-grade="' + sid + '"]');
    var fEl = root.querySelector('[data-fb="' + sid + '"]');
    var g = gEl && gEl.value !== '' ? Number(gEl.value) : NaN;
    var fb = fEl ? String(fEl.value || '').trim() : '';
    if (isNaN(g) || g < 0 || g > GRADE_MAX) { toast(t('grade_req')); return; }
    if (btn) btn.disabled = true;
    q(sb.from('submissions').update({ grade: g, feedback: fb, graded_by: uid, graded_at: new Date().toISOString() }).eq('id', sid).select('id,grade,feedback,graded_at'))
      .then(function (rows) {
        /* merge, do not replace: the select returns only id/grade/feedback/graded_at,
           so replacing the row would drop assignment_id and student_id and the card would vanish */
        D.subs = D.subs.map(function (s) { return s.id === sid ? Object.assign({}, s, rows[0] || {}, { grade: g, feedback: fb }) : s; });
        toast(t('saved')); paint();
      })
      .catch(function () { if (btn) btn.disabled = false; toast(t('err')); });
  }

  /* remove a saved grade and send the homework back: the row keeps graded_by (so the student's
     page can tell "returned" from "never graded"), the grade and graded_at go back to null, and
     the comment box above is used as the reason. audit_log already records every update with the
     old row in before and the new one in after, so who/when/old grade are all on the record. */
  function unsetGrade(sid, btn) {
    var fEl = root.querySelector('[data-fb="' + sid + '"]');
    var why = fEl ? String(fEl.value || '').trim() : '';
    if (btn) btn.disabled = true;
    q(sb.from('submissions').update({ grade: null, feedback: why, graded_by: uid, graded_at: null }).eq('id', sid).select('id,grade,feedback,graded_at,graded_by'))
      .then(function (rows) {
        D.subs = D.subs.map(function (s) {
          return s.id === sid ? Object.assign({}, s, rows[0] || {}, { grade: null, feedback: why, graded_at: null, graded_by: uid }) : s;
        });
        toast(t('unset_done')); paint();
      })
      .catch(function () { if (btn) btn.disabled = false; toast(t('unset_fail')); });
  }

  /* ---------- attendance sheet (3 steps: open → mark absentees → save) ---------- */  var sheet = null, sheetState = {};
  function openSheet(sid) {
    var s = D.sessions.filter(function (x) { return x.id === sid; })[0];
    if (!s) return;
    var list = D.students[s.group_id] || [];
    sheetState = { sid: sid, absent: {} };
    if (!sheet) {
      sheet = el('<div class="sx-sheet" id="thSheet"><div class="sx-scrim" data-close></div><div class="sx-panel">' +
        '<div class="sx-panel-h"><h2 id="thSheetH"></h2><button class="sx-ic" type="button" data-close aria-label="×">×</button></div>' +
        '<div class="sx-panel-b" id="thSheetB"></div><div class="sx-panel-f" id="thSheetF"></div></div></div>');
      document.body.appendChild(sheet);
      sheet.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) { sheet.classList.remove('open'); return; }
        var tg = e.target.closest('[data-stu]');
        if (tg) {
          var id = tg.getAttribute('data-stu');
          sheetState.absent[id] = !sheetState.absent[id];
          tg.classList.toggle('absent', !!sheetState.absent[id]);
          var lab = tg.querySelector('.th-tg');
          if (lab) lab.textContent = sheetState.absent[id] ? t('absent') : t('present');
          return;
        }
        if (e.target.closest('#thSheetSave')) saveSheet(e.target.closest('#thSheetSave'));
      });
    }
    sheet.querySelector('#thSheetH').textContent = t('sheet_h');
    sheet.querySelector('#thSheetB').innerHTML =
      '<p class="th-note">' + esc(t('sheet_sub', { g: gname(s.group_id), t: dayLabel(s.starts_at) + ' ' + hhmm(s.starts_at) })) + '</p>' +
      '<p class="th-note">' + esc(t('sheet_hint')) + '</p>' +
      '<div class="th-sheet-list">' + (list.length ? list.map(function (st) {
        return '<div class="th-att" data-stu="' + esc(st.id) + '"><b>' + esc(nameOf(st.id)) + '</b><button class="th-tg" type="button">' + esc(t('present')) + '</button></div>';
      }).join('') : '<p class="sx-empty">' + esc(t('no_groups')) + '</p>') + '</div>';
    sheet.querySelector('#thSheetF').innerHTML = '<button class="sx-btn pri" type="button" id="thSheetSave" style="width:100%">' + esc(t('save_sheet')) + '</button>';
    sheet.classList.add('open');
  }
  function saveSheet(btn) {
    var sid = sheetState.sid;
    var s = D.sessions.filter(function (x) { return x.id === sid; })[0];
    var list = D.students[s.group_id] || [];
    var rows = list.map(function (st) {
      return { student_id: st.id, status: sheetState.absent[st.id] ? 'absent' : 'present', homework_done: false };
    });
    btn.disabled = true;
    /* same write path the portal uses, so the session flips to held and the rows land in one step */
    sb.rpc('save_session', {
      p_group_id: s.group_id, p_starts_at: s.starts_at, p_topic: s.topic || null,
      p_recording_url: s.recording_url || null, p_rating: s.rating || null, p_rows: rows
    }).then(function (r) {
      if (r && r.error) { btn.disabled = false; toast(t('err')); return; }
      D.sessions = D.sessions.map(function (x) { return x.id === sid ? Object.assign({}, x, { status: 'held', held_on: new Date(s.starts_at).toISOString().slice(0, 10) }) : x; });
      sheet.classList.remove('open');
      toast(t('sheet_ok'));
      paint();
    }, function () { btn.disabled = false; toast(t('err')); });
  }
  function toast(msg) {
    var box = document.getElementById('thToast');
    if (!box) { box = el('<div class="th-toast" id="thToast"></div>'); document.body.appendChild(box); }
    box.textContent = msg;
    box.classList.add('on');
    clearTimeout(box.__t);
    box.__t = setTimeout(function () { box.classList.remove('on'); }, 2600);
  }

  /* ---------- boot ---------- */
  function waitLive(cb) {
    var n = 0;
    (function tick() {
      if (window.supabase && window.supabase.createClient && !window.supabase.createClient.__thShared) SBX.adopt();
      var live = document.getElementById('live');
      if (live && SBX.ready()) return cb();
      if (n++ > 500) return;
      setTimeout(tick, 200);
    })();
  }

  function boot(retry) {
    if (retry) { D = { groups: [], students: {}, scores: {}, sessions: [], assignments: [], subs: [], leave: [], payroll: [], ready: false }; paint(); }
    var host = root.querySelector('#thToday');
    if (host && !D.ready) host.innerHTML = skel();
    loadAll().then(function () { paint(); }).catch(function (err) {
      /* the first load can lose the race with the session token: retry once on its own
         before telling the teacher something went wrong */
      if (!retry) { setTimeout(function () { try { boot(true); } catch (e) {} }, 1200); return; }
      D.ready = true;
      var h = root.querySelector('#thToday');
      if (h) h.innerHTML = errBox();
    });
  }

  waitLive(function () {
    sb = SBX.get(SB_URL, SB_KEY);
    try { if (sb) window.__sxClient = sb; } catch (e) {}
    sb.auth.getSession().then(function (r) {
      var sess = r && r.data && r.data.session;
      if (!sess) return;
      uid = sess.user.id;
      var profP = pickArr('profile', function () { return sb.from('profiles').select('id,full_name,name_en,role,person_code,email').eq('id', uid).limit(1); }).catch(function () { return []; });
      var rateP = pickArr('teacher_row', function () { return sb.from('teachers').select('id,rate_per_session').eq('id', uid); }).catch(function () { return []; });
      Promise.all([profP, rateP]).then(function (rr) {
        me = rr[0][0] || {};
        var tr = (rr[1] || [])[0] || {};
        if (tr.rate_per_session != null) me.rate_per_session = tr.rate_per_session;
        if (String(me.role || '').toLowerCase() !== 'teacher') return; /* admin/student pages keep their own view */
        buildShell();
        var h = root.querySelector('#thToday'); if (h) h.innerHTML = skel();
        var start = (location.hash || '').replace('#', '');
        if (VIEWS.indexOf(start) >= 0) view = start;
        paint();
        boot();
        /* the portal rebuilds its own view on a language or theme switch and clears .pt-main,
           which takes our shell with it: put it back as soon as it disappears */
        function remount() {
          if (!document.body.classList.contains('th-ready') && !root) return;
          if (document.getElementById('thNav')) return;
          root = null;
          document.body.classList.remove('th-ready');
          buildShell();
          paint();
        }
        try { new MutationObserver(remount).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
        var n = 0;
        var iv = setInterval(function () { remount(); if (++n > 120) clearInterval(iv); }, 700);
        try {
          new MutationObserver(function () { paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
        } catch (e) {}
      });
    }, function () {});
  });
})();
