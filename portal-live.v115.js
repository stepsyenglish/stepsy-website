/* STEPSY portal - live version (Supabase auth + data).
   Roles: admin, teacher, student. Access rules are enforced by the database (RLS). */
(function () {
  /* drop the one-shot ?in marker used right after a successful sign-in */
  try { var u = new URL(location.href); if (u.searchParams.has('in')) { u.searchParams.delete('in'); history.replaceState(null, '', u.pathname + (u.search || '') + u.hash); } } catch (e) {}
  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var page = /admin/.test(location.pathname) ? 'admin' : (/teacher/.test(location.pathname) ? 'teacher' : 'student');
  var lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar'; };

  /* ---- person ID (STU-1001 / TCH-1001 / ADM-1001): sign in with ID or email, show/copy, print ---- */
  function signInAny(ident, pass) {
    /* v1: an email goes through the server too. /api/login does the token exchange for both an ID
       and an email, so signing in never waits on the browser SDK or on a third-party CDN. */
    return fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ identifier: ident, password: pass }) })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (j) {
          if (!res.ok || !j || !j.access_token) return { error: { limited: res.status === 429, status: res.status } };
          return sb.auth.setSession({ access_token: j.access_token, refresh_token: j.refresh_token });
        });
      }, function () { return { error: { network: true, status: 0 } }; });
  }
  function sbStorageKey() {
    var ref = '';
    try { ref = SB_URL.replace(/^https?:\/\//, '').split('.')[0]; } catch (e) {}
    return 'sb-' + ref + '-auth-token';
  }
  /* concurrent reads used to queue behind supabase-js's global auth lock (7 parallel queries
     measured 5.9s with the lock, 1.0s without). Skip it while the stored token is fresh; near
     expiry fall back to the browser lock so a token refresh can never race. */
  /* The student page asks the same questions from several render functions (the certificates four
     times, the level and the payment methods twice each), and every round trip to Supabase costs
     about a second. One read per key, shared for a few seconds, and any write clears the lot so a
     payment, a submission or a settings change is never shown stale. */
  var MEMO = {}, MEMO_TTL = 3000;
  function memoRead(key, fn) {
    var e = MEMO[key];
    if (e && Date.now() - e.t < MEMO_TTL) return e.p;
    var p = Promise.resolve(fn());
    MEMO[key] = { p: p, t: Date.now() };
    p.then(null, function () { if (MEMO[key] && MEMO[key].p === p) delete MEMO[key]; });
    return p;
  }
  function memoClear() { MEMO = {}; }
  /* read-only probe so a page can show which reads are currently shared (used to verify
     that a write really empties the memo; it exposes no data, only the key names) */
  try { window.__stepsyMemo = { keys: function () { return Object.keys(MEMO); } }; } catch (e) {}
  function memoHook(cli) {
    try {
      var _from = cli.from.bind(cli);
      cli.from = function (table) {
        var b = _from(table);
        ['insert', 'update', 'upsert', 'delete'].forEach(function (m) {
          var orig = b[m];
          if (typeof orig !== 'function') return;
          b[m] = function () { memoClear(); return orig.apply(b, arguments); };
        });
        return b;
      };
    } catch (e) {}
    try {
      var _rpc = cli.rpc.bind(cli);
      cli.rpc = function (name) {
        if (!/^(my_|chat_|people_directory|teacher_leaderboard|student_bootstrap)/.test(String(name))) memoClear();
        return _rpc.apply(null, arguments);
      };
    } catch (e) {}
  }
  function mkSB() {
    var o = { auth: {} };
    o.auth.lock = function (name, a, b) {
      var fn = typeof a === 'function' ? a : b;
      if (typeof fn !== 'function') return fn;
      var fresh = false;
      try {
        var raw = localStorage.getItem(sbStorageKey());
        var s = raw ? JSON.parse(raw) : null;
        fresh = !!(s && s.expires_at && s.expires_at * 1000 - Date.now() > 180000);
      } catch (e) {}
      if (fresh) return fn();
      try { if (navigator.locks && navigator.locks.request) return navigator.locks.request(name, fn); } catch (e) {}
      return fn();
    };
    var cli = window.supabase.createClient(SB_URL, SB_KEY, o);
    memoHook(cli);
    return cli;
  }
  function clearStoredToken() {
    try { var k = sbStorageKey(), had = !!localStorage.getItem(k); if (had) localStorage.removeItem(k); return had; } catch (e) { return false; }
  }
  function idCopy(btn, code) {
    var done = function () { var o = btn.textContent; btn.textContent = T[lang()].id_copied; setTimeout(function () { btn.textContent = o; }, 1400); };
    try { navigator.clipboard.writeText(code).then(done, function () {}); } catch (e) {}
  }
    var RC_METHOD_AR = { vodafone_cash: 'فودافون كاش', instapay: 'InstaPay', cash: 'كاش', bank: 'تحويل بنكي', bank_transfer: 'تحويل بنكي', visa: 'فيزا', mastercard: 'ماستركارد', fawry: 'فوري', wallet: 'محفظة إلكترونية', paypal: 'باي بال', wise: 'وايز' };
  function receiptMethodLabel(list, id, en) {
    if (!id) return '';
    var m = (list || []).filter(function (x) { return x && x.id === id; })[0];
    if (m) return en ? (m.label_en || m.id) : (m.label_ar || m.id);
    return en ? id : (RC_METHOD_AR[id] || id);
  }
  /* the receipt is a document the student keeps: the amount carries its currency, the period
     reads as a month name, and the date is day/month/year (the owner's date rule), not raw ISO */
  var RC_MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var RC_MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function receiptPeriod(v, en) {
    var m = String(v == null ? '' : v).match(/^(\d{4})-(\d{2})$/);
    if (!m) return v == null ? '' : String(v);
    var i = parseInt(m[2], 10) - 1;
    if (i < 0 || i > 11) return String(v);
    return (en ? RC_MONTHS_EN[i] : RC_MONTHS_AR[i]) + ' ' + m[1];
  }
  function receiptDate(v) {
    var m = String(v == null ? '' : v).slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return v == null ? '' : String(v).slice(0, 10);
    /* day/month/year, zero-padded: 05/12/2026, never 5/12/2026 or the ISO form (2026-12-25) */
    return m[3] + '/' + m[2] + '/' + m[1];
  }
  function receiptAmount(v, en) {
    if (v == null || v === '') return '';
    var n = Number(v);
    var s = isFinite(n) ? String(Math.round(n * 100) / 100) : String(v);
    return en ? ('EGP ' + s) : (s + ' ج.م');
  }
  /* payment-method marks: one size, no background of their own, so they sit the same in the
     dark and the light theme (2026-12-25) */
  (function () {
    if (document.getElementById('ptPayIcCss')) return;
    var st = document.createElement('style');
    st.id = 'ptPayIcCss';
    st.textContent = '.pt-payic{height:24px;width:auto;max-width:56px;object-fit:contain;vertical-align:-6px;margin-inline-end:8px}';
    document.head.appendChild(st);
  })();

  function printReceipt(p, name, code, methods) {
    var w = window.open('', '_blank');
    if (!w) { return; }
    var en = lang() === 'en';
    var rows = [[en ? 'Student' : 'الطالب', name], [en ? 'Student ID' : 'رقم الطالب (ID)', code], [en ? 'Period' : 'الفترة', receiptPeriod(p.period, en)],
      [en ? 'Amount' : 'المبلغ', receiptAmount(p.amount, en)]];
    /* a row with no value is left out: a receipt the student keeps should not carry a blank label */
    var meth = receiptMethodLabel(methods, p.method, en);
    if (meth) rows.push([en ? 'Method' : 'طريقة الدفع', meth]);
    rows.push([en ? 'Paid on' : 'تاريخ الدفع', p.paid_on ? receiptDate(p.paid_on) : '']);
    if (p.reference) { rows.splice(rows.length - 1, 0, [en ? 'Reference' : 'المرجع', p.reference]); }
    var html = '<!doctype html><html dir="' + (en ? 'ltr' : 'rtl') + '" lang="' + (en ? 'en' : 'ar') + '"><head><meta charset="utf-8"><title>' + esc(code) + '</title>' +
      '<style>body{font-family:"Cairo",Tahoma,sans-serif;margin:0;padding:40px;color:#111}.c{border:2px solid #1B2340;border-radius:14px;padding:32px;max-width:640px;margin:0 auto}' +
      'h1{font-size:30px;margin:0 0 4px;color:#1B2340}.sub{color:#555;margin:0 0 20px}.id{font-family:monospace;font-size:24px;letter-spacing:2px;text-align:center;border:1px dashed #1B2340;border-radius:10px;padding:10px;margin:0 0 20px}' +
      'table{width:100%;border-collapse:collapse}td{padding:9px 6px;border-bottom:1px solid #ddd}td:first-child{color:#555;width:38%}@media(max-width:480px){body{padding:12px}.c{padding:16px}h1{font-size:26px}.id{font-size:20px;letter-spacing:1px}td{padding:8px 4px;font-size:14px}td:first-child{width:44%;white-space:nowrap}}</style></head><body><div class="c"><h1>STEPSY</h1>' +
      '<p class="sub">' + (en ? 'Payment receipt' : 'إيصال دفع') + '</p><div class="id" dir="ltr">' + esc(code) + '</div><table>' +
      rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<script>window.onload=function(){setTimeout(function(){window.print();},300);};</scr' + 'ipt></body></html>';
    w.document.open(); w.document.write(html); w.document.close();
  }

  /* The local calendar day, not the UTC one. toISOString() moves the date back a day in
     Cairo between midnight and 02:00, which stamped payments with yesterday and made a
     month range end on the second-to-last day. */
  function ymdLocal(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  var T = {
    ar: {
      login_fail: 'البيانات غلط، راجع الـID أو الإيميل والباسورد.', login_limited: 'محاولات كتير. حاول بعد شوية.',
      login_empty: 'اكتب الـID أو الإيميل والباسورد الأول.', login_service: 'في مشكلة مؤقتة في الدخول، جرّب تاني بعد شوية.', my_id: 'الـID بتاعك', id_copy: 'نسخ', id_copied: 'اتنسخ', th_id: 'ID', pay_print: 'طباعة إيصال',
      not_confirmed: 'الحساب لسه متأكدش.',
      wrong_role: 'الحساب ده مش حساب ' + ({ admin: 'إدارة', teacher: 'مدرس', student: 'طالب' }[page]) + '. ادخل من صفحة دخول نوع حسابك: مدخل «دخول» في القايمة.',
      wrong_role_x: 'الحساب ده حساب {r}، مش {p}. افتح «دخول» من القايمة واختار {r}.',
      no_profile: 'الحساب موجود بس مالوش صلاحية على البوابة. كلم الإدارة.',
      loading: 'بنجهز بياناتك…',
      logout: 'خروج',
      admin_h: 'لوحة الإدارة',
      teacher_h: 'صفحة المدرس',
      student_h: 'صفحة الطالب',
      k_teachers: 'مدرسين',
      k_students: 'طلاب',
      k_groups: 'جروبات',
      add_teacher: 'إضافة مدرس',
      add_student: 'إضافة طالب',
      add_group: 'إضافة جروب',
      name: 'الاسم',
      email: 'الإيميل',
      phone: 'رقم الواتساب',
      password: 'باسورد مبدئي',
      group: 'الجروب',
      teacher: 'المدرس',
      schedule: 'المواعيد',
      ph_sched: 'السبت والثلاثاء ٦:٠٠ م',
      level: 'المستوى',
      add: 'إضافة',
      students_list: 'الطلاب',
      th_name: 'الاسم',
      th_group: 'الجروب',
      th_teacher: 'المدرس',
      th_pay: 'الدفع',
      th_progress: 'التقدم',
      paid: 'مدفوع',
      unpaid: 'متأخر',
      partial: 'جزئي',
      my_groups: 'جروبي',
      my_students: 'طلابي',
      new_session: 'تسجيل حصة',
      date: 'التاريخ',
      topic: 'الموضوع',
      rating: 'تقييم الحصة',
      save: 'حفظ',
      session_saved: 'الحصة اتسجلت.',
      attendance: 'الحضور والواجب',
      present: 'حاضر',
      absent: 'غائب',
      late: 'متأخر',
      homework: 'واجب',
      announcements: 'الإعلانات',
      add_announcement: 'إعلان جديد',
      title: 'العنوان',
      body: 'النص',
      publish: 'نشر',
      my_schedule: 'مواعيدي',
      my_progress: 'تقدمي',
      my_payments: 'دفعاتي',
      my_attendance: 'حضوري',
      no_data: 'مفيش بيانات لسه.',
      saved: 'اتحفظ.',
      error: 'العملية ماتمتش. جرب تاني بعد شوية، ولو اتكررت كلم الإدارة.',
      error_offline: 'مفيش اتصال بالنت. اتأكد من الشبكة وجرب تاني.',
      pick_session: 'اختار الحصة',
      created: 'الحساب اتعمل.',
      pick_group: 'اختار الجروب',
      none: 'بدون',
      period: 'الشهر'
    },
    en: {
      login_fail: 'Details are wrong. Check your ID or email and your password.', login_limited: 'Too many attempts. Try again in a little while.',
      login_empty: 'Enter your ID or email and your password first.', login_service: 'Sign-in is temporarily unavailable. Please try again in a moment.', my_id: 'Your ID', id_copy: 'Copy', id_copied: 'Copied', th_id: 'ID', pay_print: 'Print receipt',
      not_confirmed: 'This account is not confirmed yet.',
      wrong_role: 'This is not ' + (/^[aeiou]/i.test(page) ? 'an ' : 'a ') + page + ' account. Use Log in from the menu and pick your account type.',
      wrong_role_x: 'This is {r} account, not {p} account. Open Log in from the menu and choose {r}.',
      no_profile: 'This account has no portal access yet. Ask the admin.',
      loading: 'Loading your data…',
      logout: 'Log out',
      admin_h: 'Admin dashboard',
      teacher_h: 'Teacher page',
      student_h: 'Student page',
      k_teachers: 'Teachers',
      k_students: 'Students',
      k_groups: 'Groups',
      add_teacher: 'Add a teacher',
      add_student: 'Add a student',
      add_group: 'Add a group',
      name: 'Name',
      email: 'Email',
      phone: 'WhatsApp number',
      password: 'Starting password',
      group: 'Group',
      teacher: 'Teacher',
      schedule: 'Schedule',
      ph_sched: 'e.g. Sat & Tue 6pm',
      level: 'Level',
      add: 'Add',
      students_list: 'Students',
      th_name: 'Name',
      th_group: 'Group',
      th_teacher: 'Teacher',
      th_pay: 'Payment',
      th_progress: 'Progress',
      paid: 'Paid',
      unpaid: 'Due',
      partial: 'Partial',
      my_groups: 'My groups',
      my_students: 'My students',
      new_session: 'Record a session',
      date: 'Date',
      topic: 'Topic',
      rating: 'Session rating',
      save: 'Save',
      session_saved: 'Session saved.',
      attendance: 'Attendance and homework',
      present: 'Present',
      absent: 'Absent',
      late: 'Late',
      homework: 'Homework',
      announcements: 'Announcements',
      add_announcement: 'New announcement',
      title: 'Title',
      body: 'Text',
      publish: 'Publish',
      my_schedule: 'My schedule',
      my_progress: 'My progress',
      my_payments: 'My payments',
      my_attendance: 'My attendance',
      no_data: 'No data yet.',
      saved: 'Saved.',
      error: 'That did not go through. Try again in a moment, and contact the admin if it keeps happening.',
      error_offline: 'You are offline. Check your connection and try again.',
      pick_session: 'Pick a session',
      created: 'Account created.',
      pick_group: 'Pick a group',
      none: 'None',
      period: 'Period'
    }
  };
  Object.assign(T.ar, {
    next_session: 'الحصة الجاية', no_upcoming: 'مفيش حصة مسجلة لسه.', hw_pending: 'واجب متأخر',
    att_summary: 'ملخص الحضور', due_amount: 'المطلوب', contact_wa: 'كلمنا على واتساب',
    roster: 'طلاب الجروبات', no_students: 'مفيش طلاب في الجروب ده.', pay_overview: 'ملخص الدفعات',
    paid_n: 'دفعوا', partial_n: 'متأخرين', unpaid_n: 'لم يدفعوا', search: 'بحث بالاسم أو الجروب',
    present_n: 'حاضر', late_n: 'متأخر', absent_n: 'غايب', all_hw_done: 'كل الواجبات متسلمة',
    no_profile: 'مفيش ملف طالب مربوط بالحساب ده. كلمنا على واتساب.', next_hint: 'التاريخ والميعاد من الجروب',
    sessions_n: 'حصص', rating_n: 'تقييم'
  });
  Object.assign(T.en, {
    next_session: 'Next session', no_upcoming: 'No session booked yet.', hw_pending: 'Homework pending',
    att_summary: 'Attendance summary', due_amount: 'Due', contact_wa: 'Message us on WhatsApp',
    roster: 'Students by group', no_students: 'No students in this group yet.', pay_overview: 'Payments summary',
    paid_n: 'Paid', partial_n: 'Partial', unpaid_n: 'Unpaid', search: 'Search by name or group',
    present_n: 'Present', late_n: 'Late', absent_n: 'Absent', all_hw_done: 'All homework done',
    no_profile: 'No student profile is linked to this account. Message us on WhatsApp.', next_hint: 'Date and time come from the group',
    sessions_n: 'sessions', rating_n: 'rating'
  });
  Object.assign(T.ar, {
    p8_project_h: "مشروع المستوى",
    p8_cert_h: "شهادتي",
    p8_level: "المستوى",
    p8_project: "مشروع المستوى",
    p8_project_intro: "سلّم مشروع آخر المستوى هنا. المدرس بيصححه وبعد كده بيتفتحلك المستوى اللي بعده.",
    p8_no_project: "لسه مفيش مشروع مرفوع للمستوى ده.",
    p8_upload: "ملف المشروع (PDF أو صورة)",
    p8_upload_hint: "أقصى حجم ٥ ميجا، PDF أو PNG أو JPG.",
    p8_submit: "سلّم المشروع",
    p8_resend: "ارفع نسخة تانية",
    p8_need_file: "اختار ملف الأول.",
    p8_big: "الملف أكبر من ٥ ميجا.",
    p8_sent_ok: "تم تسليم المشروع",
    p8_open_file: "افتح الملف",
    p8_open_link: "افتح الرابط",
    p8_st_pending: "لم يسلّم",
    p8_st_submitted: "اتسلم",
    p8_st_graded: "اتقيّم",
    p8_submitted_at: "وقت التسليم",
    p8_grade: "الدرجة",
    p8_feedback: "تعليق المدرس",
    p8_issued: "صادرة",
    p8_code: "كود التحقق",
    p8_id: "كود الطالب",
    p8_verify: "تحقق من الشهادة",
    p8_print: "نزّل PDF",
    bad_name_en: "الاسم بالإنجليزي لازم يكون حروف إنجليزي بس (A-Z) — من غير أرقام أو حروف عربية.",
    p8_need_en: "الشهادة بتتطبع بالإنجليزي، فمحتاج تحدد اسمك بالإنجليزي الأول من الإعدادات ← بيانات الحساب. لو مش عارف تكتبه، ابعتلنا وهو بيتظبط من الإدارة.",
    p8_pdf_wait: "بيتولّد…",
    p8_pdf_fail: "مش قادر أطلع الشهادة دلوقتي. جرّب تاني بعد لحظة.",
    p8_no_cert: "لسه مفيش شهادات. الشهادة بتطلع بعد ما تخلص مشروع المستوى وتتعتمد.",
    p8_endproject_h: "مشروع آخر المستوى",
    p8_status: "الحالة",
    p8_grade_btn: "صحّح المشروع",
    p8_close_level: "اعتمد انتهاء المستوى",
    p8_close_confirm: "متأكد إنك عايز تعتمد انتهاء المستوى لـ",
    p8_closed: "اتعتمد المستوى، كود الشهادة:",
    p8_level_cert: "شهادة إتمام مستوى",
    p8_final_cert: "شهادة إتمام الدورة",
    p8_strip_h: "طريقك للشهادة النهائية",
    p8_strip_done: "خلصت",
    p8_strip_here: "هنا",
    p8_strip_final: "الشهادة",
    p8_strip_shut: "مقفولة",
    p8_strip_open: "جاهزة",
    p8_strip_locked: "الشهادة النهائية بتتفتح لما تخلّص الـ12 مستوى وتعدّي مشروع نهاية الدورة.",
    p8_strip_ready: "مبروك، خلّصت الـ12 مستوى ومشروع النهاية. شهادتك النهائية جاهزة للتحميل.",
    p8_final_project_h: "مشروع نهاية الدورة",
    p8_final_project_intro: "ده آخر مشروع في الدورة. المدرس بيصححه، ولما تعدّيه الشهادة النهائية بتتفتح.",
    p8_issue_final: "اعتمد الشهادة النهائية",
    p8_final_auto: "الشهادة النهائية بتصدر تلقائيًا مع تصحيح المشروع",
    p8_final_sec_h: "مشروع نهاية الدورة",
    p8_final_none: "مفيش طالب وصل لمشروع نهاية الدورة لسه. المشروع بيظهر هنا بعد ما الطالب يخلص الـ12 مستوى.",
    p8_final_reached: "وصل لمشروع نهاية الدورة",
    p8_final_waiting: "مستني تصحيح المشروع النهائي",
    p8_final_auto_hint: "تصحيح المشروع ده بيصدر الشهادة النهائية للطالب على طول، بشرط إن الـ12 مستوى كلهم متصححين.",
    p8_final_not_yet: "المشروع اتصحح، بس الشهادة النهائية لسه ما اتصدرتش",
    p8_issue_final_confirm: "متأكد إنك عايز تصدر الشهادة النهائية لـ",
    p8_final_issued: "اتصدرت الشهادة النهائية، الكود:",
    p8_stage_final: "مرحلة مشروع نهاية الدورة",
    p8_grade_bad: "الدرجة من ٠ لـ١٠٠ بس.",
    p8_reports_h: "التقارير",
    p8_att_h: "الحضور لكل مجموعة",
    p8_sessions: "حصص",
    p8_present: "حضور",
    p8_absent: "غياب",
    p8_top_absent: "أكتر الطلاب غياب",
    p8_sales_h: "المبيعات والتجديدات حسب الشهر",
    p8_month: "الشهر",
    p8_new: "طلاب جدد",
    p8_renew: "تجديدات",
    p8_collected: "المحصّل",
    p8_csv: "تصدير CSV",
    p8_payroll_h: "أجور المدرسين",
    p8_teacher: "المدرس",
    p8_rate: "سعر الحصة",
    p8_due: "المستحق",
    p8_pay_btn: "تم الصرف",
    th_rate: "سعر الساعة",
    p8_paid: "مدفوع"
  });
  Object.assign(T.en, {
    p8_project_h: "Level project",
    p8_cert_h: "My certificate",
    p8_level: "Level",
    p8_project: "Level project",
    p8_project_intro: "Upload your end-of-level project here. Your teacher grades it, then the next level unlocks.",
    p8_no_project: "No project uploaded for this level yet.",
    p8_upload: "Project file (PDF or image)",
    p8_upload_hint: "Max 5 MB, PDF, PNG or JPG.",
    p8_submit: "Submit project",
    p8_resend: "Upload another version",
    p8_need_file: "Choose a file first.",
    p8_big: "The file is larger than 5 MB.",
    p8_sent_ok: "Project submitted",
    p8_open_file: "Open file",
    p8_open_link: "Open link",
    p8_st_pending: "Not submitted",
    p8_st_submitted: "Submitted",
    p8_st_graded: "Graded",
    p8_submitted_at: "Submitted",
    p8_grade: "Grade",
    p8_feedback: "Teacher feedback",
    p8_issued: "Issued",
    p8_code: "Verification code",
    p8_id: "Student ID",
    p8_verify: "Verify certificate",
    p8_print: "Download PDF",
    bad_name_en: "The English name must be Latin letters only (A-Z), with no digits or Arabic letters.",
    p8_need_en: "The certificate is printed in English, so your English name has to be set first: Settings → Account details. If you are not sure how to spell it, send it to us and the office will set it.",
    p8_pdf_wait: "Preparing…",
    p8_pdf_fail: "The certificate could not be generated just now. Try again in a moment.",
    p8_no_cert: "No certificates yet. One is issued after your level project is graded and approved.",
    p8_endproject_h: "End-of-level project",
    p8_status: "Status",
    p8_grade_btn: "Grade project",
    p8_close_level: "Approve level completion",
    p8_close_confirm: "Approve level completion for ",
    p8_closed: "Level approved, certificate code:",
    p8_level_cert: "Level certificate",
    p8_final_cert: "Course certificate",
    p8_strip_h: "Your route to the final certificate",
    p8_strip_done: "Done",
    p8_strip_here: "You are here",
    p8_strip_final: "Certificate",
    p8_strip_shut: "Locked",
    p8_strip_open: "Ready",
    p8_strip_locked: "The final certificate opens once you finish all 12 levels and pass the end-of-course project.",
    p8_strip_ready: "You finished all 12 levels and the final project. Your course certificate is ready to download.",
    p8_final_project_h: "End-of-course project",
    p8_final_project_intro: "This is the last project of the course. Your teacher grades it, and passing it opens the final certificate.",
    p8_issue_final: "Approve final certificate",
    p8_final_auto: "Grading this project issues the final certificate",
    p8_final_sec_h: "End-of-course project",
    p8_final_none: "No student has reached the end-of-course project yet. It appears here once a student finishes all 12 levels.",
    p8_final_reached: "Reached the end-of-course project",
    p8_final_waiting: "Waiting for the end-of-course project to be graded",
    p8_final_auto_hint: "Grading this project issues the student's final certificate straight away, as long as all 12 levels are graded.",
    p8_final_not_yet: "Project graded, but the final certificate was not issued",
    p8_issue_final_confirm: "Issue the final certificate for ",
    p8_final_issued: "Final certificate issued, code:",
    p8_stage_final: "End-of-course project stage",
    p8_grade_bad: "Grade must be between 0 and 100.",
    p8_reports_h: "Reports",
    p8_att_h: "Attendance per group",
    p8_sessions: "Sessions",
    p8_present: "Present",
    p8_absent: "Absent",
    p8_top_absent: "Most absences",
    p8_sales_h: "Sales and renewals by month",
    p8_month: "Month",
    p8_new: "New students",
    p8_renew: "Renewals",
    p8_collected: "Collected",
    p8_csv: "Export CSV",
    p8_payroll_h: "Teacher payroll",
    p8_teacher: "Teacher",
    p8_rate: "Rate",
    p8_due: "Due",
    p8_pay_btn: "Mark paid",
    th_rate: "Hourly rate",
    p8_paid: "Paid"
  });

  Object.assign(T.ar, {
    teachers_h: 'المدرسين', groups_h: 'تعديل بيانات الجروبات', open_file: 'ملف الطالب', convert: 'حوّله لحساب',
    signup_resp: 'المسؤول عن طلبات التسجيل', convert_confirm: 'نعمل حساب لـ {name}؟ هيتبعتله رابط يعيّن باسورده بنفسه.', convert_fail: 'الحساب ماتعملش:',
    converted_ok: 'الحساب اتعمل واتبعتله رابط الباسورد.', need_email: 'الطلب مالوش إيميل، ضيفه الأول.',
    student_file: 'ملف الطالب', move_reason: 'سبب النقل', move_group: 'نقل الجروب', pick_group: 'اختار جروب الأول.',
    moved: 'الطالب اتنقل.', actor_id: 'المستخدم', all_actors: 'الكل', who: 'اللي عمل التعديل', system_actor: 'النظام', from_date: 'من تاريخ', to_date: 'لتاريخ',
    filter: 'تصفية', active: 'شغال',
    join_link_soon: 'اللينك هيتضاف قبل الحصة.',
    join_session: 'انضم للحصة', cant_attend_hint: 'زرار «مش هقدر أحضر» بيظهر هنا أول ما تتحدد حصتك الجاية.', cant_attend: 'مش هقدر أحضر', absence_sent: 'وصل طلبك للأدمن والمدرس.',
    session_open: 'الحصة مفتوحة، تقدر تنضم دلوقتي.', opens_before: 'زرار الانضمام يفتح 15 دقيقة قبل الحصة.',
    opens_in: 'يفتح بعد {m}',
    schedule_h: 'جدولي', progress_h: 'تقدمي', att_h: 'حضوري', group_h: 'مدرسي ومجموعتي', help_h: 'المساعدة',
    add_calendar: 'أضف للتقويم', holiday: 'إجازة', postponed: 'مؤجلة', scheduled: 'قادمة', my_teacher: 'المدرس',
    classmates: 'زمايلك', contact_stepsy: 'تواصل مع STEPSY', request_group_change: 'اطلب تغيير المجموعة', reason: 'السبب',
    send: 'ابعت', request_sent: 'طلبك وصل.', renew_level: 'جدد المستوى', dispute: 'اعترض',
    held_of: 'اتعملت {h} من {t} {w}', remaining_n: 'فاضل {n} {w}', att_pct: 'نسبة الحضور',
    faq1: 'إزاي أدفع؟ من صفحة الدفع، ارفع إيصال وبعد ما الأدمن يأكد الحالة تتغير لمدفوع.',
    faq2: 'مش هقدر أحضر حصة؟ من كارت الحصة الجاية اضغط "مش هقدر أحضر" والأدمن والمدرس بيوصلهم.',
    faq3: 'نسيت الباسورد؟ لو مش وصلك إيميل الاسترجاع، كلمنا على واتساب والأدمن هيبعتلك رابط.',
    wa_msg: 'أهلاً، أنا طالب في STEPSY وعايز أسأل.',
    req_type: 'النوع', req_body: 'التفاصيل', req_open: 'جديد', req_done: 'تم', req_rejected: 'مرفوض',
    req_absence: 'غياب', req_group: 'تغيير مجموعة', req_renewal: 'تجديد مستوى', req_dispute: 'اعتراض حضور', req_other: 'غير ذلك',
    requests_h: 'الطلبات', gen_month: 'ولّد حصص الشهر', gen_done: 'اتولدت {n} حصة.',
    unit_h: 'ساعة', unit_m: 'دقيقة', due: 'مستحق',
    pay_h: 'الدفع', pay_status: 'حالة الدفع', pay_due: 'مستحق', pay_partial: 'جزئي', pay_pending: 'قيد المراجعة', pay_paid: 'مدفوع',
    how_to_pay: 'إزاي أدفع', pay_no_methods: 'طرق الدفع هتتضاف قريب. كلم الأدمن على واتساب.',
    upload_receipt: 'ارفع إيصال الدفع', receipt_ok: 'الإيصال اتبعت ومستني تأكيد الأدمن.', receipt_big: 'الملف أكبر من ٥ ميجا.',
    receipt_type: 'ارفع صورة JPG أو PNG أو PDF.', pay_admin_h: 'المدفوعات والإيصالات', pay_late: 'متأخرين', pay_waiting: 'إيصالات مستنية',
    record_pay: 'سجّل دفعة', confirm: 'أكّد', open_receipt: 'افتح الإيصال', remind: 'ابعت تذكير', filter_all: 'الكل',
    pay_confirmed: 'الدفعة اتأكدت.', pay_recorded: 'الدفعة اتسجلت.', pay_confirm_q: 'تأكيد الدفعة؟',
    student_lbl: 'الطالب', reference: 'المرجع', paid_on: 'تاريخ الدفع', th_period: 'الفترة', th_amount: 'المبلغ', th_method: 'الطريقة', th_due_date: 'الموعد', th_status: 'الحالة',
    remind_msg: 'تذكير: دفعة {period} بمبلغ {amount} لسه مستحقة. لو دفعت خلاص ارفع الإيصال من صفحة الدفع.',
    signup_inbox: 'طلبات التسجيل', audit_h: 'سجل التعديلات', no_signups: 'لسه مفيش طلبات تسجيل.',
    team_h: 'إدارة الفريق', team_role: 'الدور', team_you: 'أنت', team_saved: 'الدور اتحدّث.',
    add_admin: 'إضافة أدمن', team_add_role: 'أضف دور', team_remove: 'إزالة', team_roles: 'الأدوار',
    perm_h: 'صلاحيات الأدوار', perm_saved: 'الصلاحية اتحدثت.', perm_err: 'مش مسموح بالتعديل ده',
    perm_extra: 'زيادة', perm_reset: 'رجّع للمقترح', perm_reset_done: 'الصلاحيات رجعت للمقترح.',
    perm_count: 'مفعّل',
    g_accounts: 'حسابات المستخدمين', g_students: 'الطلاب والجروبات', g_teachers: 'المدرسين والتقييم',
    g_content: 'المحتوى والتسويق', g_payments: 'المدفوعات', g_reports: 'التقارير والسجل', g_settings: 'الإعدادات',
    perm_owner_ro: 'صلاحيات المالك للعرض بس.',
    team_err: 'مش مسموح بالتغيير ده', team_no_email: 'بدون إيميل', team_no_perm: 'مالكش صلاحية تغيير الأدوار.',
    role_owner: 'المالك', role_manager: 'مدير', role_supervisor: 'مشرف', role_operations: 'عمليات',
    role_finance: 'مالية', role_marketing: 'تسويق', role_none: 'بدون دور',
    phone_blocked: 'مينفعش تكتب رقم تليفون هنا. استخدم زرار التواصل مع الإدارة.',
    st_new: 'جديد', st_contacted: 'تم التواصل', st_converted: 'اتحول', st_rejected: 'مرفوض',
    wa_open: 'واتساب', actions: 'إجراءات', suspend: 'وقف الحساب', activate: 'تفعيل الحساب',
    send_reset: 'رابط باسورد', reset_sent: 'اتبعت رابط إعادة تعيين الباسورد.', export_csv: 'تصدير CSV',
    at_time: 'الوقت', action: 'الإجراء', entity: 'الكيان', th_status: 'الحالة',
    wa_msg_signup: 'أهلاً {name}، أنا من STEPSY. وصلنا تسجيلك، تحب نكمل إمتى؟',
    account: 'حسابي', acct_name: 'الاسم بالعربي', acct_name_en: 'الاسم بالإنجليزي', acct_name_hint: 'بنتقترحه تلقائي من اسمك العربي — عدّله لو مش مظبوط. الاسم الجديد بيتبعت للإدارة للموافقة.', name_suggest: 'اقترح', name_req_sent: 'اتبعت طلب تغيير الاسم. هيتطبّق على حسابك بعد موافقة الإدارة، وتقدر تتابعه من «طلباتي».', acct_email: 'الإيميل', acct_phone: 'رقم الواتساب',
    acct_lang: 'اللغة', save_changes: 'حفظ التعديلات', acct_saved: 'اتحفظت بياناتك.',
    change_pass: 'تغيير الباسورد', new_pass: 'باسورد جديد', confirm_pass: 'أكد الباسورد',
    pass_short: 'الباسورد لازم ٨ حروف على الأقل.', pass_mismatch: 'الباسوردين مش زي بعض.',
    pass_saved: 'الباسورد اتغير.', weak: 'ضعيف', medium: 'متوسط', strong: 'قوي',
    signout_all: 'خروج من كل الأجهزة', signed_out_all: 'تم الخروج من كل الأجهزة.',
    forgot: 'نسيت الباسورد؟', forgot_title: 'استرجاع الباسورد', forgot_sub: 'اكتب إيميلك وهنبعتلك رابط.',
    send_link: 'ابعتلي رابط', link_sent: 'لو الإيميل ده مش مسجل عندنا، مش هيوصلك رابط. راجع الإيميل أو كلّم الإدارة على واتساب.',
    wa_fallback: 'الإيميلات لسه بتتفعّل. لو ماجالكش رابط، ابعت للإدارة على واتساب وهنبعتلك لينك.',
    wa_fallback_btn: 'كلّم الإدارة على واتساب', close: 'إغلاق',
    suspended: 'الحساب ده موقوف. كلّم الإدارة على واتساب.',
    consent_title: 'قبل ما نبدأ', consent_sub: 'اقرأ الشروط وسياسة الخصوصية قبل ما تكمل.', consent_check: 'أوافق على الشروط وسياسة الخصوصية',
    terms_link: 'الشروط والأحكام', privacy_link: 'سياسة الخصوصية', consent_ok: 'موافق وأكمل',
    consent_must: 'لازم توافق الأول.', offline: 'مفيش اتصال بالإنترنت — بنحاول تاني.',
    empty_title: 'لسه مفيش بيانات هنا.', err_title: 'حصلت مشكلة في تحميل البيانات.',
    retry: 'حاول تاني', idle_out: 'خرجت تلقائي بعد ٣٠ دقيقة خمول.',
    pass_show: 'إظهار', pass_hide: 'إخفاء', bad_phone: 'رقم الواتساب مش صح.',
    terms_h: 'الشروط والأحكام', privacy_h: 'سياسة الخصوصية', back_login: 'رجوع للدخول',
    reset_h: 'باسورد جديد', reset_sub: 'اختار باسورد جديد لحسابك.', reset_save: 'احفظ الباسورد',
    reset_done: 'الباسورد اتغير. تقدر تدخل بيه دلوقتي.', reset_invalid: 'الرابط ده مش صالح أو انتهت صلاحيته. اطلب رابط جديد من الإدارة.',
    reset_go: 'الدخول للبوابة'
  });
  Object.assign(T.en, {
    teachers_h: 'Teachers', groups_h: 'Edit group details', open_file: 'Student file', convert: 'Convert to account',
    signup_resp: 'Responsible for signup requests', convert_confirm: 'Create an account for {name}? A link will be sent so they set their own password.', convert_fail: 'Account was not created:',
    converted_ok: 'Account created and the password link was sent.', need_email: 'This request has no email - add one first.',
    student_file: 'Student file', move_reason: 'Reason for the move', move_group: 'Move group', pick_group: 'Pick a group first.',
    moved: 'Student moved.', actor_id: 'User', all_actors: 'All', who: 'Changed by', system_actor: 'System', from_date: 'From', to_date: 'To',
    filter: 'Filter', active: 'Active',
    join_link_soon: 'The link will be added before the session.',
    join_session: 'Join session', cant_attend_hint: 'The "I can\'t attend" button shows up here once your next session is scheduled.', cant_attend: "I can't attend", absence_sent: 'Your request reached the admin and the teacher.',
    session_open: 'The session is open, you can join now.', opens_before: 'The join button opens 15 minutes before the session.',
    opens_in: 'Opens in {m}',
    schedule_h: 'My schedule', progress_h: 'My progress', att_h: 'My attendance', group_h: 'My teacher and group', help_h: 'Help',
    add_calendar: 'Add to calendar', holiday: 'Holiday', postponed: 'Postponed', scheduled: 'Upcoming', my_teacher: 'Teacher',
    classmates: 'Classmates', contact_stepsy: 'Contact STEPSY', request_group_change: 'Request a group change', reason: 'Reason',
    send: 'Send', request_sent: 'Your request was sent.', renew_level: 'Renew level', dispute: 'Dispute',
    held_of: '{h} of {t} {w} done', remaining_n: '{n} {w} left', att_pct: 'Attendance',
    faq1: 'How do I pay? From the payment page, upload the receipt; once the admin confirms it turns to paid.',
    faq2: "Can't attend a session? Use the button on the next session card and the admin and teacher are told.",
    faq3: 'Forgot your password? If the reset email does not arrive, message us on WhatsApp and the admin will send you a link.',
    wa_msg: 'Hello, I am a STEPSY student and I have a question.',
    req_type: 'Type', req_body: 'Details', req_open: 'Open', req_done: 'Done', req_rejected: 'Rejected',
    req_absence: 'Absence', req_group: 'Group change', req_renewal: 'Renewal', req_dispute: 'Attendance dispute', req_other: 'Other',
    requests_h: 'Requests', gen_month: 'Generate month sessions', gen_done: 'Generated {n} sessions.',
    unit_h: 'h', unit_m: 'min', due: 'Due',
    pay_h: 'Payment', pay_status: 'Payment status', pay_due: 'Due', pay_partial: 'Partial', pay_pending: 'Under review', pay_paid: 'Paid',
    how_to_pay: 'How to pay', pay_no_methods: 'Payment details are not set yet. Message the admin on WhatsApp.',
    upload_receipt: 'Upload payment receipt', receipt_ok: 'Receipt sent, waiting for the admin to confirm.', receipt_big: 'File is larger than 5 MB.',
    receipt_type: 'Upload a JPG, PNG or PDF.', pay_admin_h: 'Payments and receipts', pay_late: 'Overdue', pay_waiting: 'Receipts waiting',
    record_pay: 'Record payment', confirm: 'Confirm', open_receipt: 'Open receipt', remind: 'Send reminder', filter_all: 'All',
    pay_confirmed: 'Payment confirmed.', pay_recorded: 'Payment recorded.', pay_confirm_q: 'Confirm this payment?',
    student_lbl: 'Student', reference: 'Reference', paid_on: 'Paid on', th_period: 'Period', th_amount: 'Amount', th_method: 'Method', th_due_date: 'Due date', th_status: 'Status',
    remind_msg: 'Reminder: the {period} payment of {amount} is still due. If you already paid, please upload the receipt from the payment page.',
    signup_inbox: 'Sign-up requests', audit_h: 'Audit log', no_signups: 'No sign-up requests yet.',
    team_h: 'Team management', team_role: 'Role', team_you: 'you', team_saved: 'Role updated.',
    add_admin: 'Add admin', team_add_role: 'Add role', team_remove: 'Remove', team_roles: 'Roles',
    perm_h: 'Role permissions', perm_saved: 'Permission updated.', perm_err: 'That change is not allowed',
    perm_extra: 'extra', perm_reset: 'Reset to suggested', perm_reset_done: 'Permissions reset to the suggested set.',
    perm_count: 'on',
    g_accounts: 'User accounts', g_students: 'Students & groups', g_teachers: 'Teachers & ratings',
    g_content: 'Content & marketing', g_payments: 'Payments', g_reports: 'Reports & audit', g_settings: 'Settings',
    perm_owner_ro: 'Owner permissions are read-only.',
    team_err: 'That change is not allowed', team_no_email: 'no email', team_no_perm: 'You cannot change roles.',
    role_owner: 'Owner', role_manager: 'Manager', role_supervisor: 'Supervisor', role_operations: 'Operations',
    role_finance: 'Finance', role_marketing: 'Marketing', role_none: 'No role',
    phone_blocked: 'You can\'t write a phone number here. Use the Contact admin button instead.',
    st_new: 'New', st_contacted: 'Contacted', st_converted: 'Converted', st_rejected: 'Rejected',
    wa_open: 'WhatsApp', actions: 'Actions', suspend: 'Suspend', activate: 'Activate',
    send_reset: 'Reset link', reset_sent: 'A password reset link was sent.', export_csv: 'Export CSV',
    at_time: 'Time', action: 'Action', entity: 'Entity', th_status: 'Status',
    wa_msg_signup: 'Hi {name}, this is STEPSY. We have your sign-up - when would you like to start?',
    account: 'My account', acct_name: 'Name in Arabic', acct_name_en: 'Name in English', acct_name_hint: 'We suggest it from your Arabic name — edit it if it is wrong. A new name is sent to the office for approval.', name_suggest: 'Suggest', name_req_sent: 'Your name change was sent. It applies to your account once the office approves it, and you can follow it under "My requests".', acct_email: 'Email', acct_phone: 'WhatsApp number',
    acct_lang: 'Language', save_changes: 'Save changes', acct_saved: 'Your details were saved.',
    change_pass: 'Change password', new_pass: 'New password', confirm_pass: 'Confirm password',
    pass_short: 'Use at least 8 characters.', pass_mismatch: 'The passwords do not match.',
    pass_saved: 'Password changed.', weak: 'Weak', medium: 'Medium', strong: 'Strong',
    signout_all: 'Sign out of all devices', signed_out_all: 'Signed out of all devices.',
    forgot: 'Forgot password?', forgot_title: 'Reset your password', forgot_sub: 'Enter your email and we will send you a link.',
    send_link: 'Send me a link', link_sent: 'If that email is not registered with us, no link will arrive. Check the address, or message the admin on WhatsApp.',
    wa_fallback: 'Email is still being set up. If no link arrives, message the admin on WhatsApp and we will send you one.',
    wa_fallback_btn: 'Message the admin on WhatsApp', close: 'Close',
    suspended: 'This account is suspended. Message the admin on WhatsApp.',
    consent_title: 'Before we start', consent_sub: 'Read the terms and the privacy policy before you continue.', consent_check: 'I accept the terms and the privacy policy',
    terms_link: 'Terms', privacy_link: 'Privacy policy', consent_ok: 'I agree, continue',
    consent_must: 'Please accept first.', offline: 'No connection - retrying.',
    empty_title: 'Nothing here yet.', err_title: 'Could not load your data.',
    retry: 'Try again', idle_out: 'You were signed out after 30 minutes of inactivity.',
    pass_show: 'Show', pass_hide: 'Hide', bad_phone: 'That WhatsApp number does not look right.',
    terms_h: 'Terms of use', privacy_h: 'Privacy policy', back_login: 'Back to sign in',
    reset_h: 'New password', reset_sub: 'Choose a new password for your account.', reset_save: 'Save password',
    reset_done: 'Password changed. You can sign in with it now.', reset_invalid: 'This link is invalid or expired. Ask the admin for a new one.',
    reset_go: 'Go to the portal'
  });

  Object.assign(T.ar, {
    rt_rate: 'تقييم', rt_rate_h: 'تقييم الطالب', rt_comment: 'تعليق (اختياري)',
    rt_saved: 'تم حفظ التقييم', rt_none: 'لسه مفيش تقييم. المدرس هيقيّمك بعد الحصة.',
    rt_total: 'السكور', rt_my_h: 'تقييمي'
  });
  Object.assign(T.en, {
    rt_rate: 'Rate', rt_rate_h: 'Rate student', rt_comment: 'Comment (optional)',
    rt_saved: 'Rating saved', rt_none: 'No rating yet. Your teacher rates you after the session.',
    rt_total: 'Score', rt_my_h: 'My rating'
  });
  Object.assign(T.ar, { zoom_link: 'لينك الحصة (Zoom)' });
  Object.assign(T.en, { zoom_link: 'Session link (Zoom)' });
  Object.assign(T.ar, { join_link_15: 'اللينك هيتاح قبل الحصة بـ١٥ دقيقة.' });
  Object.assign(T.ar, { join_link_n: 'اللينك هيتاح قبل الحصة بـ{m} دقيقة.' });
  Object.assign(T.en, { join_link_n: 'The link opens {m} minutes before the session.' });
  Object.assign(T.en, { join_link_15: 'The link opens 15 minutes before the session.' });
  function t(k) { var d = T[lang()]; return (d && d[k]) || T.ar[k] || k; }
  /* the join window comes from the settings row, read once per page and cached. The values
     below are exactly what this file used to hardcode, so a missing row changes nothing. */
  var JOINCFG = { before: 15, after: 90 };
  var JOINCFG_P = null;
  function joinCfg(cb) {
    if (!JOINCFG_P) {
      JOINCFG_P = sb.from('settings').select('value').eq('key', 'session_join').maybeSingle().then(function (r) {
        var v = (r && r.data && r.data.value) || {};
        var b = Math.round(Number(v.opens_before_min)); if (b >= 1 && b <= 120) JOINCFG.before = b;
        var a = Math.round(Number(v.close_after_min)); if (a >= 15 && a <= 240) JOINCFG.after = a;
        return JOINCFG;
      }, function () { return JOINCFG; });
    }
    if (cb) JOINCFG_P.then(cb);
    return JOINCFG_P;
  }
  /* warm the cache once after the module loads so the schedule screen also has the value;
     if the client is not ready yet the call throws and the next real use retries */
  setTimeout(function () { try { joinCfg(); } catch (e) {} }, 0);
  Object.assign(T.ar, {tscore_h:'سكور المدرسين', trate_h:'تقييم المدرسين', myscore_h:'سكوري', trate_open:'تقييم', trate_save:'حفظ التقييم', trate_level:'المستوى', trate_note:'تعليق يظهر للمدرس', trate_reason:'سبب التعديل (لو التقييم مقفول)', trate_done:'التقييم اتحفظ', trate_capped:'السكور اتحدد بـ60 لأن حضور طلاب المدرس أقل من 70٪', tscore_none:'مفيش مدرسين', tscore_att:'حضور الطلاب', tscore_rated:'آخر تقييم', no_perm: 'مش مسموح بالعملية دي', tscore_no_perm:'مش مسموح تشوف مقارنة المدرسين', tr_grade:'التقدير', myscore_none:'لسه مفيش تقييم ليك من الإدارة', myscore_admin_note:'تعليق الإدارة', rt_level_avg:'متوسط تقييماتك في المستوى'});
  Object.assign(T.en, {tscore_h:'Teacher scores', trate_h:'Rate teachers', myscore_h:'My score', trate_open:'Rate', trate_save:'Save rating', trate_level:'Level', trate_note:'Comment shown to the teacher', trate_reason:'Reason for editing (if locked)', trate_done:'Rating saved', trate_capped:'Capped at 60: student attendance below 70%', tscore_none:'No teachers', tscore_att:'Student attendance', tscore_rated:'Last rating', no_perm: 'You are not allowed to do that', tscore_no_perm:'Not allowed to compare teachers', tr_grade:'Grade', myscore_none:'No rating from the admin yet', myscore_admin_note:'Admin comment', rt_level_avg:'Your average in the level'});

  var ORD_AR = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
  function ordAr(n) {
    var k = Number(n);
    if (k >= 1 && k <= 9) return ORD_AR[k - 1];
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  /* twelve levels in one course: 1-9 basic, 10-12 Advanced Conversation, always "X من ١٢" */
  function lvlLabel(n) {
    var k = Number(n) || 1;
    if (k > 12) return t('p8_stage_final');
    var adv = k >= 10;
    var cname = adv ? 'Advanced Conversation' : 'Basic Course';
    if (lang() === 'en') return cname + ' · Level ' + k + ' of 12';
    return cname + ' · المستوى ' + ordAr(k) + ' من ١٢';
  }

  /* v67: wide tables become labelled cards on narrow screens (no horizontal scroll) */
  function stackTables(root) {
    if (!p8narrow()) return;
    var host = root || document.body;
    Array.prototype.forEach.call(host.querySelectorAll('.pt-scroll:not(.pt-desk-only) > table.pt-table'), function (tb) {
      var box = tb.parentNode;
      if (!box || box.offsetParent === null) return;
      if (!tb.classList.contains('pt-stack') && tb.scrollWidth <= box.clientWidth + 2) return;
      var heads = Array.prototype.map.call(tb.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
      Array.prototype.forEach.call(tb.querySelectorAll('tbody tr'), function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) {
          if (td.dataset.l !== undefined) return;
          td.setAttribute('data-l', heads[i] || '');
        });
      });
      tb.classList.add('pt-stack');
    });
  }
  /* v69: Arabic-Indic digits everywhere in AR (skip ltr blocks: emails, codes, times) */
  function arDigits(root) {
    if (lang() !== 'ar') return;
    var host = root || document.body;
    if (!host || !document.createTreeWalker) return;
    var w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentNode;
      if (!p) return NodeFilter.FILTER_REJECT;
      var tag = p.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'OPTION') return NodeFilter.FILTER_REJECT;
      if (p.closest && p.closest('[dir="ltr"],code,.pt-code,[data-nodigits],bdi')) return NodeFilter.FILTER_REJECT;
      /* v76b: emails, links and technical handles stay latin even inside RTL text */
      if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      if (/(https?:\/\/|www\.|\b[\w-]+\.(com|net|org|io|dev|app|test|eg|co|me|site|pages\.dev)\b)/i.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      return /[0-9%]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } });
    var list = [], n;
    while ((n = w.nextNode())) list.push(n);
    var CODE = /[A-Z][A-Z0-9-]*\d[A-Z0-9-]*/g;
    function conv(x) { return x.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }).replace(/%/g, '٪'); }
    list.forEach(function (t) {
      var raw = t.nodeValue, out = '', last = 0, m;
      CODE.lastIndex = 0;
      while ((m = CODE.exec(raw))) { out += conv(raw.slice(last, m.index)) + m[0]; last = m.index + m[0].length; }
      out += conv(raw.slice(last));
      var v = out;
      if (v === t.nodeValue) return;
      if (v.indexOf('٪') === -1) { t.nodeValue = v; return; }
      var parts = v.split(/([٠-٩]+(?:[.,][٠-٩]+)?٪)/g);
      var frag = document.createDocumentFragment();
      parts.forEach(function (p) {
        if (!p) return;
        if (/^[٠-٩]+(?:[.,][٠-٩]+)?٪$/.test(p)) {
          var sp = document.createElement('span'); sp.setAttribute('dir', 'ltr'); sp.textContent = p; frag.appendChild(sp);
        } else { frag.appendChild(document.createTextNode(p)); }
      });
      if (t.parentNode) t.parentNode.replaceChild(frag, t);
    });
  }


  function dirltr() { return lang() === 'en' ? ' dir="ltr"' : ''; }

  var AR_WD = {sun:'الأحد',sunday:'الأحد',mon:'الاتنين',monday:'الاتنين',tue:'الثلاثاء',tues:'الثلاثاء',tuesday:'الثلاثاء',wed:'الأربعاء',wednesday:'الأربعاء',thu:'الخميس',thur:'الخميس',thurs:'الخميس',thursday:'الخميس',fri:'الجمعة',friday:'الجمعة',sat:'السبت',saturday:'السبت'};
  /* يحول نص مواعيد مكتوب إنجليزي (Sat 6 PM) لعربي (السبت 6:00 م) في الواجهة العربية فقط */
  /* Display only: the group's stored schedule text is Arabic, so an English screen printed «السبت».
     locSched() is deliberately left alone - it also prefills the group edit form, and translating
     there would write the English text back into the database on any save. This variant is used
     only where the value is shown, never where it is edited. */
  var SCHED_EN_DAYS = { 'الأحد': 'Sunday', 'الاثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday', 'الخميس': 'Thursday', 'الجمعة': 'Friday', 'السبت': 'Saturday' };
  function schedLabel(s) {
    var out = locSched(s);
    if (lang() !== 'en' || !out) return out;
    return out.replace(/الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت/g, function (m) { return SCHED_EN_DAYS[m] || m; });
  }

  function locSched(s) {
    if (s == null) return '';
    var out = String(s);
    /* a group's schedule is days only (owner, 18 Dec): any clock time is dropped before it shows */
    out = out.replace(/[(\[\{]?\s*\d{1,2}(:\d{2})?\s*(a\.?m\.?|p\.?m\.?|مساءً?|صباحاً?|م|ص)\s*[)\]\}]?/gi, ' ');
    out = out.replace(/\s*\b\d{1,2}:\d{2}\b\s*$/g, '');
    out = out.replace(/\s*[-–—·،,]+\s*$/g, '').replace(/\s{2,}/g, ' ')
             .replace(/^[\s،,·-]+|[\s،,·-]+$/g, '');
    if (lang() === 'en') return out;
    out = out.replace(/\b(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tues|tue|wed|thurs|thur|thu|fri|sat)\b\.?/gi, function (m) {
      return AR_WD[m.toLowerCase().replace(/\.$/, '')] || m;
    });
    out = out.replace(/(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?/gi, function (m, h, mi, ap) { return h + ':' + (mi || '00') + ' ' + (ap.toLowerCase() === 'a' ? 'ص' : 'م'); });
    out = out.replace(/\b(a\.?m\.?)\b/gi, 'ص').replace(/\b(p\.?m\.?)\b/gi, 'م');
    return out;
  }

  var stackTimer = null;
  /* arDigits rewrites text nodes and stackTables re-parents tables, so a pass changes the very DOM
     this observer watches. stackBusy stays true until those changes have been delivered (the release
     runs in a later task, after the observer's microtask), so a pass can never schedule the next one. */
  var stackBusy = false, stackPasses = 0;
  function stackSoon() {
    if (stackBusy) return;
    clearTimeout(stackTimer);
    stackTimer = setTimeout(function () {
      stackBusy = true;
      try { stackTables(document.body); } catch (e) { console.error(e); }
      try { arDigits(document.body); } catch (e) { console.error(e); }
      stackPasses++; try { window.__stackPasses = stackPasses; } catch (e) {}
      setTimeout(function () { stackBusy = false; }, 0);
    }, 120);
  }
  try {
    if (window.MutationObserver) new MutationObserver(stackSoon).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', stackSoon);
    window.addEventListener('load', stackSoon);
    stackSoon();
  } catch (e) { console.error(e); }

  var sb = null, me = null, live = null, msgEl = null;



  var PERMS = [];
  function loadPerms(cb) {
    if (me && me.role === 'admin') {
      sb.rpc('my_perms').then(function (pr) {
        PERMS = (pr && pr.data) || [];
        cb();
      }, function () { cb(); });
      return;
    }
    cb();
  }
  function can(p) {
    try { if (me && me.admin_role === 'owner') return true; } catch (e) {}
    return PERMS.indexOf(p) >= 0;
  }
  var BLK_PERM = {
    requests_h: 'requests.view', pay_admin_h: 'payments.record', students_list: 'students.view_personal',
    k_groups: 'groups.manage', teachers_h: 'teachers.manage', groups_h: 'groups.manage',
    signup_inbox: 'students.create', audit_h: 'audit.view', pay_overview: 'payments.view', team_h: 'roles.change', perm_h: 'roles.change'
  };
  function applyPerms() {
    try {
      if (page !== 'admin' || !me) return;
      var labels = {};
      Object.keys(BLK_PERM).forEach(function (k) { if (!can(BLK_PERM[k])) labels[t(k)] = 1; });
      Array.prototype.forEach.call(document.querySelectorAll('#liveBody .pt-blk'), function (b) {
        var l = b.querySelector('.pt-blk-h .pt-blk-l');
        var lb = l ? l.textContent.replace(/\s+/g, ' ').trim() : '';
        if (lb && labels[lb]) b.style.display = 'none';
      });
      Array.prototype.forEach.call(document.querySelectorAll('#liveBody [data-perm]'), function (el) {
        if (!can(el.getAttribute('data-perm'))) el.style.display = 'none';
      });
    } catch (e) { console.error(e); }
  }

  /* v2: our own copy first, the CDN only as a fallback, and a hard 6s limit per source. The old
     version had no timeout, so a hanging script request left the login screen silent until
     loginguard's 20s warning. */
  var SDK_SRC = ['/supabase.v2.js?v=1', 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js'];
  function loadSdk(cb) {
    if (window.supabase && window.supabase.createClient) return cb();
    var i = 0, done = false;
    function next() {
      if (done) return;
      if (i >= SDK_SRC.length) { done = true; flash(T[lang()].login_service); return; }
      var s = document.createElement('script');
      var t = setTimeout(function () {
        if (done) return;
        clearTimeout(t);
        s.onload = s.onerror = null;
        i++; next();
      }, 6000);
      s.src = SDK_SRC[i];
      s.onload = function () {
        if (done) return;
        clearTimeout(t);
        if (window.supabase && window.supabase.createClient) { done = true; cb(); return; }
        i++; next();
      };
      s.onerror = function () { if (done) return; clearTimeout(t); i++; next(); };
      document.head.appendChild(s);
    }
    next();
  }

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function flash(text, ok) {
    if (!msgEl) return;
    var k = (ok === true || ok === 'ok') ? ' ok' : (ok === 'busy' ? ' busy' : ' err');
    msgEl.className = 'pt-msg' + k;
    while (msgEl.firstChild) msgEl.removeChild(msgEl.firstChild);
    if (text && k === ' err') {
      var ns = 'http://www.w3.org/2000/svg';
      var ic = document.createElementNS(ns, 'svg');
      ic.setAttribute('viewBox', '0 0 24 24'); ic.setAttribute('width', '18'); ic.setAttribute('height', '18');
      ic.setAttribute('aria-hidden', 'true'); ic.setAttribute('focusable', 'false');
      var p1 = document.createElementNS(ns, 'path');
      p1.setAttribute('d', 'M12 3.2 2.8 20h18.4L12 3.2Z');
      p1.setAttribute('fill', 'none'); p1.setAttribute('stroke', 'currentColor');
      p1.setAttribute('stroke-width', '1.9'); p1.setAttribute('stroke-linejoin', 'round');
      var p2 = document.createElementNS(ns, 'path');
      p2.setAttribute('d', 'M12 9.6v4.7M12 17.4v.1');
      p2.setAttribute('stroke', 'currentColor'); p2.setAttribute('stroke-width', '1.9');
      p2.setAttribute('stroke-linecap', 'round');
      ic.appendChild(p1); ic.appendChild(p2); msgEl.appendChild(ic);
    }
    var sp = document.createElement('span');
    sp.textContent = text || '';
    msgEl.appendChild(sp);
    msgEl.style.display = text ? '' : 'none';
    var card = msgEl.parentNode;
    while (card && card !== document.body && !(card.classList && card.classList.contains('pt-login'))) card = card.parentNode;
    if (card && card.classList) card.classList.toggle('has-err', !!text && k === ' err');
  }

  var showGate = function () {};

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    var main = document.querySelector('.pt-main .wrap');
    if (!main) return;
    var loginCard = main.querySelector('.pt-login');
    var foot = main.querySelector('.pt-foot');

    live = document.createElement('div');
    live.id = 'live';
    live.style.display = 'none';
    if (foot && foot.parentNode === main) main.insertBefore(live, foot); else main.appendChild(live);

    // no login-form flash: hide the gate and show a skeleton until auth resolves
    showGate = function () {
      if (live) { live.style.display = 'none'; live.innerHTML = ''; }
      if (loginCard) loginCard.style.display = '';
    };
    if (loginCard) loginCard.style.display = 'none';
    live.style.display = '';
    live.innerHTML = skel();

    msgEl = document.createElement('p');
    msgEl.className = 'pt-msg';
    msgEl.setAttribute('role', 'alert');
    msgEl.setAttribute('aria-live', 'polite');
    msgEl.style.display = 'none';
    if (loginCard) {
      var lf = loginCard.querySelector('form');
      if (lf && lf.parentNode === loginCard) loginCard.insertBefore(msgEl, lf.nextSibling); else loginCard.appendChild(msgEl);
    }

    var form = loginCard && loginCard.querySelector('form');
    function clearErr() {
      if (loginCard) loginCard.classList.remove('has-err');
      if (msgEl && msgEl.classList.contains('err')) {
        msgEl.textContent = '';
        msgEl.className = 'pt-msg';
        msgEl.style.display = 'none';
      }
    }
    if (form) {
      Array.prototype.forEach.call(form.querySelectorAll('input'), function (inp) {
        inp.addEventListener('input', clearErr);
        inp.addEventListener('change', clearErr);
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = form.querySelector('input[name=email]').value.trim();
        var pass = form.querySelector('input[type=password]').value;
        if (!email || !pass) { flash(t('login_empty')); if (loginCard) loginCard.classList.add('has-err'); return; }
        flash(t('loading'), 'busy');
        loadSdk(function () {
          /* one client for the whole page: a fresh createClient per click left several GoTrue
             instances racing over the same stored token */
          if (!sb) sb = mkSB();
          /* the instance this page actually uses, published for the rest of the page */
          try { window.__sxClient = sb; } catch (e) {}
          var done = false, healed = false, timer = null, t0 = Date.now();
          function hasSession(cb) {
            if (!sb || !sb.auth || !sb.auth.getSession) return cb(false);
            try { sb.auth.getSession().then(function (r) { cb(!!(r && r.data && r.data.session)); }, function () { cb(false); }); }
            catch (e) { cb(false); }
          }
          function settle(r) {
            if (done) return;
            if (r && r.error) {
              var st = r.error.status || 0;
              if (r.error.limited) { done = true; clearTimeout(timer); showGate(); flash(t('login_limited')); return; }
              if (r.error.network || st === 0 || st === 404 || st === 405 || st >= 500) {
                /* v3: the server can complete a sign-in after the browser gave up on the reply.
                   Never report a failure while a session actually exists. */
                hasSession(function (yes) {
                  if (done) return;
                  done = true; clearTimeout(timer);
                  if (yes) { location.replace(location.pathname + '?in=1'); return; }
                  showGate(); flash(t('login_service'));
                });
                return;
              }
              done = true; clearTimeout(timer); showGate(); flash(t('login_fail'));
              return;
            }
            done = true;
            clearTimeout(timer);
            /* real navigation after a successful sign-in: password managers only offer to save
               when the browser sees the login end on a page without the password field */
            location.replace(location.pathname + '?in=1');
          }
          function slow() {
            if (done) return;
            /* v3: a slow reply is not a failure. Hold the busy state and keep waiting; only a real
               error from the server, or 30s of no answer at all, ends the attempt. Clearing the
               stored token here could destroy a sign-in that had just succeeded. */
            if (Date.now() - t0 < 30000) { flash(t('loading'), 'busy'); timer = setTimeout(slow, 4000); return; }
            hasSession(function (yes) {
              if (done) return;
              if (yes) { done = true; location.replace(location.pathname + '?in=1'); return; }
              /* 30s with no session: a stored token the client cannot read can hold the sign-in
                 up, so drop it once and run the same attempt again before asking the user. */
              if (!healed && clearStoredToken()) { healed = true; t0 = Date.now(); run(); return; }
              done = true;
              showGate();
              flash(t('login_service'));
            });
          }
          function run() {
            t0 = Date.now();
            try { signInAny(email, pass).then(settle, function () { settle({ error: { network: true, status: 0 } }); }); }
            catch (e) { settle({ error: { network: true, status: 0 } }); }
            clearTimeout(timer);
            timer = setTimeout(slow, 8000);
          }
          run();
        });
      });
    }

    if (loginCard) { try { wireForgot(loginCard); } catch (e) {} }
    offlineBar();
    try {
      var sm = sessionStorage.getItem('stepsy-msg');
      if (sm) { sessionStorage.removeItem('stepsy-msg'); flash(sm, sm === t('logged_out')); }
    } catch (e) {}

    loadSdk(function () {
      if (!sb) sb = mkSB();
          /* the instance this page actually uses, published for the rest of the page */
          try { window.__sxClient = sb; } catch (e) {}
      sb.auth.getSession().then(function (r) {
        if (r.data && r.data.session) boot(r.data.session);
        else showGate();
      });
    });
  });

  /* an empty profile read is not proof the account has no profile: the page caches Supabase REST
     GETs for a minute and can replay an empty answer, so ask once more with that cache cleared
     before signing anyone out */
  function purgeProfileCache() {
    try {
      for (var i = sessionStorage.length - 1; i >= 0; i--) {
        var k = sessionStorage.key(i) || '';
        if (k.indexOf('stepsy-cache:') === 0 && k.indexOf('/profiles?') > -1) sessionStorage.removeItem(k);
      }
    } catch (e) {}
  }
  function readProfile(uid, cb) {
    bselOne('profile', function () { return sb.from('profiles').select('id,role,admin_role,full_name,name_en,email,phone,active,terms_accepted_at,lang,person_code').eq('id', uid).maybeSingle(); }).then(function (r) { cb(r || {}); }, function () { cb({ error: true }); });
  }
  function noProfile() {
    sb.rpc('my_status').then(function (st) {
      var v = (st && st.data) || 'missing';
      showGate();
      sb.auth.signOut();
      flash(v === 'suspended' ? t('suspended') : t('no_profile'));
    }, function () { sb.auth.signOut(); flash(t('no_profile')); });
  }
  /* role routing (v1): a session signed in as another role is not an error any more — the person
     is sent to their own page and told so in one small line there, instead of a blank page or a
     stop message. */
  function roleHop(role, fromPage) {
    try { sessionStorage.setItem('stepsy-role-note', role + '|' + fromPage); } catch (e) {}
    location.replace(role === 'admin' ? 'admin.html' : (role === 'teacher' ? 'teacher.html' : 'student.html'));
  }
  function roleNote() {
    var raw = '';
    try { raw = sessionStorage.getItem('stepsy-role-note') || ''; } catch (e) {}
    if (!raw) return;
    try { sessionStorage.removeItem('stepsy-role-note'); } catch (e) {}
    var p = raw.split('|'), role = p[0];
    if (!role) return;
    var wrap = document.body;
    var en = lang() === 'en';
    var NM = en ? { student: 'a student', teacher: 'a teacher', admin: 'an admin' } : { student: 'طالب', teacher: 'مدرس', admin: 'إدارة' };
    var PG = en ? { student: 'student', teacher: 'teacher', admin: 'admin' } : { student: 'الطالب', teacher: 'المدرس', admin: 'الإدارة' };
    var el = document.createElement('p');
    el.id = 'sxRoleNote';
    el.setAttribute('role', 'status');
    el.textContent = en
      ? ('This is ' + NM[role] + ' account, so we took you to the ' + PG[role] + ' page.')
      : ('الحساب ده حساب ' + NM[role] + '، وديناك على صفحة ' + PG[role] + '.');
    el.style.cssText = 'position:fixed;z-index:70;left:50%;transform:translateX(-50%);top:' + (window.innerWidth < 720 ? 78 : 146) + 'px;box-sizing:border-box;max-width:560px;width:calc(100% - 24px);padding:10px 14px;border-radius:12px;font-size:14px;line-height:1.5;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.28);background:#232a4d;border:1px solid rgba(143,162,255,.4);color:#eef1fa';
    wrap.appendChild(el);
    setTimeout(function () { if (el && el.parentNode) el.parentNode.removeChild(el); }, 90000);
  }
  function applyProfile(p) {
    me = p;
    if (me.active === false) { showGate(); sb.auth.signOut(); flash(t('suspended')); return; }
    if (me.role !== page) { roleHop(me.role, page); return; }
    if (!me.terms_accepted_at) { gateConsent(); return; }
    roleNote();
    loadPerms(showApp);
  }
  function boot(session) {
    var uid = session.user.id;
    readProfile(uid, function (r) {
      if (r.error) { showGate(); flash(t('error')); return; }
      if (!r.data) {
        purgeProfileCache();
        readProfile(uid, function (r2) {
          if (r2.error) { showGate(); flash(t('error')); return; }
          if (!r2.data) { noProfile(); return; }
          applyProfile(r2.data);
        });
        return;
      }
      applyProfile(r.data);
    });
  }
  /* Phase 1: consent gate for a first login (terms + privacy). */
  function gateConsent() {
    var main = document.querySelector('.pt-main .wrap');
    var loginCard = main.querySelector('.pt-login');
    if (loginCard) loginCard.style.display = 'none';
    var foot = main.querySelector('.pt-foot');
    var n = loginCard && loginCard.nextElementSibling;
    while (n && n !== foot) { n.style.display = 'none'; n = n.nextElementSibling; }
    live.style.display = '';
    live.innerHTML = '<section class="glass pt-card pt-consent">' +
      '<h2 class="pt-h">' + t('consent_title') + '</h2>' +
      '<p class="pt-sub">' + t('consent_sub') + '</p>' +
      '<label class="pt-check"><input type="checkbox" id="cbox"><span>' + t('consent_check') + '</span></label>' +
      '<div class="pt-btn-row">' +
      '<a class="btn sm ghost" href="/legal#terms" target="_blank" rel="noopener">' + t('terms_link') + '</a>' +
      '<a class="btn sm ghost" href="/legal#privacy" target="_blank" rel="noopener">' + t('privacy_link') + '</a>' +
      '</div>' +
      '<button class="btn" type="button" id="cgo">' + t('consent_ok') + '</button>' +
      '<p class="pt-msg err" id="cerr" style="display:none">' + t('consent_must') + '</p></section>';
    var cbox = document.getElementById('cbox'), cgo = document.getElementById('cgo'), cerr = document.getElementById('cerr');
    cbox.addEventListener('change', function () { cerr.style.display = 'none'; });
    cgo.addEventListener('click', function () {
      if (!cbox.checked) { cerr.style.display = ''; return; }
      cgo.disabled = true; cgo.textContent = t('loading');
      var now = new Date().toISOString();
      sb.from('profiles').update({ terms_accepted_at: now }).eq('id', me.id).then(function (r) {
        if (r.error) { cgo.disabled = false; cgo.textContent = t('consent_ok'); cerr.textContent = t('error'); cerr.style.display = ''; return; }
        me.terms_accepted_at = now;
        live.innerHTML = '';
        loadPerms(showApp);
      });
    });
  }

  function showApp() {
    /* An account that opens another role's page used to sit on the loading skeleton for ever: every
       query that page makes is refused for that role, so nothing ever filled it. Send it to the login
       page with the sentence that says which account it needs. */
    var need = (page === 'admin') ? 'admin' : ((page === 'teacher') ? 'teacher' : '');
    if (need && me && me.role && me.role !== need && !(need === 'teacher' && me.role === 'admin')) {
      try { sessionStorage.setItem('stepsy-msg', t('wrong_role')); } catch (e) {}
      location.replace('/login');
      return;
    }
    var main = document.querySelector('.pt-main .wrap');
    var loginCard = main.querySelector('.pt-login');
    var foot = main.querySelector('.pt-foot');
    if (loginCard) loginCard.style.display = 'none';
    var n = loginCard && loginCard.nextElementSibling;
    while (n && n !== foot) { n.style.display = 'none'; n = n.nextElementSibling; }
    live.style.display = '';
    var head = '<div class="pt-hello"><div><h2>' + (me.full_name ? esc(me.full_name) : '<bdi dir="ltr">' + esc(me.email || '') + '</bdi>') + '</h2><p><bdi dir="ltr">' + esc(me.email || '') + '</bdi></p></div>' +
      '<div class="pt-hello-btns"><button class="btn sm ghost nb" id="notifBell" type="button" aria-label="' + t('notifications') + '"><span class="nb-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg></span><span class="nb-count" hidden>0</span></button>' +
      '<button class="btn sm ghost" id="liveOut" type="button">' + t('logout') + '</button></div></div>';
    live.innerHTML = head + '<p class="pt-note" id="liveMsg" style="display:none"></p><div id="liveBody">' + skel() + '</div>';
    document.getElementById('liveOut').addEventListener('click', function () { pLogout(); });
    try {
      var home = '/' + page;
      var nh = document.querySelector('.nav-home'), bd = document.querySelector('.nav .brand');
      if (nh) { nh.setAttribute('href', home); }
      if (bd) { bd.setAttribute('href', home); }
    } catch (e) { console.error(e); }
    var _acctBtn = document.getElementById('liveAcct'); if (_acctBtn) _acctBtn.addEventListener('click', toggleAccount);
    armIdle(); offlineBar();
    msgEl = document.getElementById('liveMsg');
    if (page === 'admin') adminView(); else if (page === 'teacher') teacherView(); else studentView();
    loadBell();
    var nb = document.getElementById('notifBell');
    if (nb) nb.addEventListener('click', openBell);
    setPageTitle();
    [700, 1600, 3500].forEach(function (ms) { setTimeout(function () { orderBlocks(); applyPerms(); buildRoleMenu(); }, ms); });
  }

  /* ---------- role-aware drawer menu + page title ---------- */
  var BLK_KEYS = {
    teacher: ['teacher_h', 'roster', 'hw_t_h', 'leave_h', 'announcements', 'p8_project_h'],
    admin: ['admin_h', 'requests_h', 'pay_admin_h', 'students_list', 'k_groups', 'teachers_h', 'groups_h', 'signup_inbox', 'audit_h', 'team_h', 'perm_h', 'pay_overview']
  };
  function orderBlocks() {
    try {
      var keys = BLK_KEYS[page] || [];
      if (!keys.length) return;
      var rankOf = function (label) {
        for (var i = 0; i < keys.length; i++) { if (t(keys[i]) === label) return i; }
        return 999;
      };
      var parents = [];
      Array.prototype.forEach.call(document.querySelectorAll('#liveBody .pt-blk'), function (b) {
        var p = b.parentElement;
        if (p && parents.indexOf(p) < 0) parents.push(p);
      });
      parents.forEach(function (p) {
        var kids = Array.prototype.filter.call(p.children, function (c) { return c.classList && c.classList.contains('pt-blk'); });
        if (kids.length < 2) return;
        var sorted = kids.map(function (c, i) {
          var l = c.querySelector('.pt-blk-h .pt-blk-l');
          return { c: c, r: rankOf(l ? l.textContent.replace(/\s+/g, ' ').trim() : ''), i: i };
        }).sort(function (a, b) { return (a.r - b.r) || (a.i - b.i); });
        var frag = document.createDocumentFragment();
        sorted.forEach(function (x) { frag.appendChild(x.c); });
        p.appendChild(frag);
      });
    } catch (e) { console.error(e); }
  }

  function buildRoleMenu() {
    try {
      var nav = document.querySelector('.mn-links');
      if (!nav || !me) return;
      var items = [], seen = {};
      var skip = { 'صفحة الطالب': 1, 'صفحة المدرس': 1, 'لوحة الإدارة': 1, 'Student page': 1, 'Teacher page': 1, 'Admin dashboard': 1 };
      Array.prototype.forEach.call(document.querySelectorAll('#liveBody .pt-blk-h'), function (h) {
        var sec = h.parentElement;
        var l = h.querySelector('.pt-blk-l');
        var label = l ? l.textContent.replace(/\s+/g, ' ').trim() : '';
        if (!sec || !label || seen[label] || skip[label]) return;
        seen[label] = 1;
        items.push({ sec: sec, label: label });
      });
      if (!items.length) return;
      var html = items.map(function (x, i) {
        return '<a href="#" data-mni="' + i + '"><span class="mn-ic" aria-hidden="true">&#8226;</span><span>' + esc(x.label) + '</span></a>';
      }).join('');
      html += '<a href="#" id="mnOut" class="mn-out"><span class="mn-ic" aria-hidden="true">&#8617;</span><span>' + t('logout') + '</span></a>';
      nav.innerHTML = html;
      Array.prototype.forEach.call(nav.querySelectorAll('[data-mni]'), function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var x = items[Number(a.getAttribute('data-mni'))];
          if (!x) return;
          var p = x.sec;
          while (p && p.classList && p.classList.contains('pt-blk')) {
            if (p.getAttribute('data-open') !== '1') {
              var pb = p.querySelector('.pt-blk-h');
              if (pb) pb.click();
            }
            p = p.parentElement ? p.parentElement.closest('.pt-blk') : null;
          }
          var c = document.getElementById('mnClose');
          if (c) c.click();
          setTimeout(function () {
            try { x.sec.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (err) { window.scrollTo(0, x.sec.offsetTop - 70); }
          }, 220);
        });
      });
      var out = document.getElementById('mnOut');
      if (out) out.addEventListener('click', function (e) {
        e.preventDefault();
        pLogout();
      });
    } catch (e) { console.error(e); }
  }
  function setPageTitle() {
    try {
      var nm = { student: { ar: 'صفحة الطالب', en: 'Student page' }, teacher: { ar: 'صفحة المدرس', en: 'Teacher page' }, admin: { ar: 'لوحة الإدارة', en: 'Admin dashboard' } }[page];
      if (nm) document.title = 'STEPSY | ' + (lang() === 'en' ? nm.en : nm.ar);
    } catch (e) { console.error(e); }
  }

  function ok(text) { flash(text || t('saved'), true); }
  function bad() { flash((typeof navigator !== 'undefined' && navigator.onLine === false) ? t('error_offline') : t('error')); }

  /* ---------- shared queries ---------- */
  function q(promise, then) { promise.then(function (r) { if (r.error) { bad(); console.error(r.error); return; } then(r.data || []); }); }

  function groupOptions(groups, selected) {
    var h = '<option value="">' + t('none') + '</option>';
    groups.forEach(function (g) {
      h += '<option value="' + g.id + '"' + (selected === g.id ? ' selected' : '') + '>' + esc(g.name) + (g.level ? ' · ' + esc(g.level) : '') + '</option>';
    });
    return h;
  }

  /* ---------- admin ---------- */
  /* ---------- collapsible blocks (all roles) ---------- */
  function blkKey(role, i) {
    var uid = 'x';
    try { if (typeof me !== 'undefined' && me && me.id) uid = me.id; } catch (e) {}
    return 'stepsy-blk:' + uid + ':' + role + ':' + i;
  }
  function blkSaved(role, i) {
    try { var v = localStorage.getItem(blkKey(role, i)); if (v === '1') return true; if (v === '0') return false; } catch (e) {}
    return null;
  }
  function blkCountStudent(b, isAnn) {
    if (b.querySelector('.pt-blk')) return 0;
    var n = 0;
    Array.prototype.forEach.call(b.querySelectorAll('table.pt-table tbody tr'), function (tr) { if (!tr.querySelector('td[colspan]')) n++; });
    if (n) return n;
    n = b.querySelectorAll('.pt-card2, .pt-pcard, .nb-list > *').length;
    if (isAnn) n += Array.prototype.filter.call(b.querySelectorAll('.pt-row'), function (r) { return r.firstElementChild && r.firstElementChild.tagName === 'STRONG'; }).length;
    return n;
  }
  function blkCount(b) {
    var tables = b.querySelectorAll('table.pt-table');
    if (tables.length) {
      var n = 0;
      Array.prototype.forEach.call(tables, function (tb) {
        Array.prototype.forEach.call(tb.querySelectorAll('tbody tr'), function (tr) { if (!tr.querySelector('td[colspan]')) n++; });
      });
      if (n) return n;
    }
    var cards = b.querySelectorAll('.pt-mini, .pt-card, .nb-list > *');
    if (cards.length) return cards.length;
    var kids = 0;
    Array.prototype.forEach.call(b.children, function (c) { if (!c.classList.contains('pt-sec-h')) kids++; });
    return kids;
  }
  function collapsibleize(root, role, defTitles) {
    if (!root) return;
    var kids = Array.prototype.slice.call(root.children);
    var groups = [], cur = null;
    kids.forEach(function (el) {
      var h = null;
      if (el.classList && el.classList.contains('pt-sec-h')) h = el;
      else if (el.firstElementChild && el.firstElementChild.classList && el.firstElementChild.classList.contains('pt-sec-h')) h = el.firstElementChild;
      if (h) {
        cur = { title: h.textContent.replace(/\s+/g, ' ').trim(), head: h, els: [el] };
        groups.push(cur);
      } else if (cur) {
        cur.els.push(el);
      }
    });
    var defs = defTitles || [];
    groups.forEach(function (g, i) {
      var sec = document.createElement('section');
      sec.className = 'pt-blk';
      sec.setAttribute('data-blk', role + ':' + i);
      root.insertBefore(sec, g.els[0]);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pt-blk-h';
      btn.innerHTML = '<span class="pt-blk-l">' + esc(g.title) + '</span><span class="pt-blk-n" data-nodigits></span><span class="pt-blk-c" aria-hidden="true">&#9662;</span>';
      var body = document.createElement('div');
      body.className = 'pt-blk-b';
      sec.appendChild(btn);
      sec.appendChild(body);
      g.head.classList.add('pt-blk-t');
      g.els.forEach(function (el) { body.appendChild(el); });
      var saved = blkSaved(role, i);
      var open = (saved === null) ? (defs.indexOf(g.title) >= 0) : saved;
      sec.setAttribute('data-open', open ? '1' : '0');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var setCount = function () {
        var n = String(role).indexOf('student') === 0 ? blkCountStudent(body, /الإعلانات|Announcements/i.test(g.title)) : blkCount(body);
        var pill = btn.querySelector('.pt-blk-n');
        if (!pill) return;
        pill.textContent = n ? String(n) : '';
        pill.title = n ? (n + ' ' + (lang() === 'en' ? (n === 1 ? 'item' : 'items') : (n === 1 ? 'عنصر' : (n === 2 ? 'عنصرين' : (n <= 10 ? 'عناصر' : 'عنصر'))))) : '';
        pill.style.display = n ? '' : 'none';
      };
      setCount();
      [350, 1100, 2400].forEach(function (ms) { setTimeout(setCount, ms); });
      btn.addEventListener('click', function () {
        var o = sec.getAttribute('data-open') !== '1';
        sec.setAttribute('data-open', o ? '1' : '0');
        btn.setAttribute('aria-expanded', o ? 'true' : 'false');
        try { localStorage.setItem(blkKey(role, i), o ? '1' : '0'); } catch (e) {}
        if (o) setCount();
      });
    });
  }

  function collapsibleizeLater(root, role, defs) {
    collapsibleize(root, role, defs);
    var pass = function () {
      if (!root || !document.body.contains(root)) return;
      var n = 0;
      Array.prototype.forEach.call(root.querySelectorAll('.pt-blk-b > *'), function (h) {
        if (!h.children || !h.children.length) return;
        if (h.querySelector(':scope > .pt-blk')) return;
        var heads = Array.prototype.filter.call(h.children, function (c) { return c.classList && c.classList.contains('pt-sec-h'); });
        if (!heads.length) return;
        if (heads[0].classList.contains('pt-blk-t')) return;
        if (heads.length >= 2) { n++; collapsibleize(h, role + ':s' + n, []); }
      });
    };
    [700, 1600, 3200].forEach(function (ms) { setTimeout(pass, ms); });
  }

  /* ---------- v78: تقييم المدرسين + السكور المركب + المقارنة ---------- */
  function gradeOf(p) {
    var v = Number(p || 0);
    if (lang() === 'en') return v >= 90 ? 'Excellent' : v >= 80 ? 'Very good' : v >= 70 ? 'Good' : v >= 60 ? 'Acceptable' : 'Needs follow-up';
    return v >= 90 ? 'ممتاز' : v >= 80 ? 'جيد جدًا' : v >= 70 ? 'جيد' : v >= 60 ? 'مقبول' : 'يحتاج متابعة';
  }
  function trateList(cb) {
    sb.rpc('teacher_leaderboard').then(function (r) {
      if (!r.error && r.data && r.data.length) { cb(r.data); return; }
      q(sb.rpc('people_directory'), function (all) {
        var rows = (all || []).filter(function (x) { return x.role === 'teacher'; });
        cb(rows.map(function (x) { return { teacher_id: x.id, full_name: x.full_name, score: null, grade: '—', attendance: null, ratings_count: 0 }; }));
      });
    });
  }
  function renderTeacherRatings() {
    var box = document.getElementById('trateBox');
    if (!box) return;
    if (!can('ratings.write')) { box.innerHTML = '<p class="pt-m">' + t('no_perm') + '</p>'; return; }
    trateList(function (rows) {
      if (!rows.length) { box.innerHTML = '<p class="pt-m">' + t('no_data') + '</p>'; return; }
      box.innerHTML = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('name') + '</th><th>' + t('rt_total') + '</th><th>' + t('tscore_att') + '</th><th></th></tr></thead><tbody>' +
        rows.map(function (x) {
          return '<tr><td>' + esc(x.full_name || '') + '</td>' +
            '<td dir="ltr">' + (x.score == null ? '—' : Number(x.score).toFixed(0)) + '</td>' +
            '<td dir="ltr">' + (x.attendance == null ? '—' : Number(x.attendance).toFixed(0) + '%') + '</td>' +
            '<td><button class="btn sm" type="button" data-trate="' + esc(x.teacher_id) + '" data-tname="' + esc(x.full_name || '') + '">' + t('trate_open') + '</button></td></tr>';
        }).join('') + '</tbody></table></div>';
      Array.prototype.forEach.call(box.querySelectorAll('[data-trate]'), function (b) {
        b.addEventListener('click', function () { openTeacherRating(b.getAttribute('data-trate'), b.getAttribute('data-tname')); });
      });
    });
  }
  function renderTeacherScores() {
    var box = document.getElementById('tscoreBox');
    if (!box) return;
    if (!(can('ratings.compare') || (me && me.admin_role === 'owner'))) { box.innerHTML = '<p class="pt-m">' + t('tscore_no_perm') + '</p>'; return; }
    sb.rpc('teacher_leaderboard').then(function (r) {
      if (r.error) { box.innerHTML = '<p class="pt-m">' + esc(r.error.message || t('error')) + '</p>'; return; }
      var rows = r.data || [];
      if (!rows.length) { box.innerHTML = '<p class="pt-m">' + t('tscore_none') + '</p>'; return; }
      box.innerHTML = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>#</th><th>' + t('name') + '</th><th>' + t('rt_total') + '</th><th>' + t('tr_grade') + '</th><th>' + t('tscore_att') + '</th><th>' + t('tscore_rated') + '</th></tr></thead><tbody>' +
        rows.map(function (x, i) {
          var sc = Number(x.score || 0);
          return '<tr><td dir="ltr">' + (i + 1) + '</td><td>' + esc(x.full_name || '') + '</td>' +
            '<td><div class="ts-sc"><b dir="ltr">' + sc.toFixed(0) + '</b><span class="ts-bar"><i style="width:' + Math.max(2, Math.min(100, sc)) + '%"></i></span></div></td>' +
            '<td>' + esc(x.grade || '—') + '</td><td dir="ltr">' + Number(x.attendance || 0).toFixed(0) + '%</td>' +
            '<td dir="ltr">' + (x.last_rated ? esc(String(x.last_rated).slice(0, 10)) : '—') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    });
  }
  function openTeacherRating(tid, name) {
    var old = document.getElementById('trateModal');
    if (old) old.parentNode.removeChild(old);
    rtCriteria('teacher', function (crit) {
      var ov = document.createElement('div');
      ov.className = 'pt-modal'; ov.id = 'trateModal';
      var critHtml = crit.map(function (c) {
        return '<label class="rt-crit"><span>' + esc(lang() === 'en' ? (c.en || c.ar) : (c.ar || c.en)) + ' <small>' + c.weight + '%</small></span>' +
          '<select data-crit="' + esc(c.key) + '">' + [1, 2, 3, 4, 5].map(function (v) { return '<option value="' + v + '"' + (v === 4 ? ' selected' : '') + '>' + v + ' / 5</option>'; }).join('') + '</select></label>';
      }).join('');
      ov.innerHTML = '<div class="pt-modal-in" role="dialog" aria-modal="true"><h3>' + t('trate_h') + ' · ' + esc(name || '') + '</h3>' +
        '<div class="rt-crit-grid">' + critHtml + '</div>' +
        '<div class="pt-form"><label><span>' + t('trate_level') + '</span><input id="trLevel" type="number" min="1" max="12" value="1" dir="ltr"></label>' +
        '<label><span>' + t('trate_note') + '</span><textarea id="trNote" rows="3" maxlength="400"></textarea></label>' +
        '<label><span>' + t('trate_reason') + '</span><input id="trReason" type="text" maxlength="200"></label></div>' +
        '<p class="pt-msg" id="trMsg" role="status" aria-live="polite" style="display:none"></p>' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="trSave">' + t('trate_save') + '</button>' +
        '<button class="btn sm ghost" type="button" id="trClose">' + t('close') + '</button></div></div>';
      document.body.appendChild(ov);
      function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); }
      document.getElementById('trClose').addEventListener('click', close);
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
      document.getElementById('trSave').addEventListener('click', function () {
        var btn = this; btn.disabled = true;
        var scores = {};
        Array.prototype.forEach.call(ov.querySelectorAll('[data-crit]'), function (sel) { scores[sel.getAttribute('data-crit')] = Number(sel.value); });
        var lvl = Number((document.getElementById('trLevel') || {}).value || 1);
        var note = (document.getElementById('trNote') || {}).value || '';
        var reason = (document.getElementById('trReason') || {}).value || '';
        sb.rpc('save_teacher_rating', { p_teacher: tid, p_level: lvl, p_scores: scores, p_comment: note, p_reason: reason }).then(function (r) {
          btn.disabled = false;
          var msg = document.getElementById('trMsg');
          if (r.error) { msg.style.display = ''; msg.className = 'pt-msg err'; msg.textContent = r.error.message || t('error'); return; }
          var d = r.data || {};
          msg.style.display = ''; msg.className = 'pt-msg ok';
          msg.textContent = t('trate_done') + ' · ' + Number(d.score || 0).toFixed(0) + '/100 · ' + (d.grade || '') + (d.capped ? ' · ' + t('trate_capped') : '');
          setTimeout(function () { close(); renderTeacherRatings(); renderTeacherScores(); }, 1400);
        });
      });
    });
  }
  function renderMyScore() {
    var box = document.getElementById('myScoreBox');
    if (!box) return;
    sb.rpc('my_teacher_score').then(function (r) {
      if (r.error) { box.innerHTML = '<p class="pt-m">' + esc(r.error.message || t('error')) + '</p>'; return; }
      var d = r.data || {};
      if (!d.last_at) { box.innerHTML = '<p class="pt-m">' + t('myscore_none') + '</p>'; return; }
      var sc = Number(d.score || 0);
      var crit = d.criteria || [];
      var h = '<div class="rt-hero"><div class="rt-big" dir="ltr">' + sc.toFixed(0) + '<small>/100</small></div>' +
        '<div class="rt-hero-side"><span class="rt-grade">' + esc(d.grade || gradeOf(sc)) + '</span>' +
        '<span class="pt-m">' + t('tscore_att') + ': <span dir="ltr">' + Number(d.attendance || 0).toFixed(0) + '%</span></span></div></div>';
      crit.forEach(function (c) {
        var v = Number((d.last_scores || {})[c.key] || 0);
        h += '<div class="rt-bar-row"><span class="rt-lb">' + esc(lang() === 'en' ? (c.en || c.ar) : (c.ar || c.en)) + ' <small>' + c.weight + '%</small></span>' +
          '<span class="rt-bar"><i style="width:' + (v / 5 * 100) + '%"></i></span><span class="rt-num" dir="ltr">' + v + '/5</span></div>';
      });
      if (d.comment) h += '<p class="rt-note">' + t('myscore_admin_note') + ': ' + esc(d.comment) + '</p>';
      box.innerHTML = h;
    });
  }

  function renderPerms() {
    var box = document.getElementById('permBox');
    if (!box) return;
    if (!can('roles.change')) { box.innerHTML = '<p class="pt-m">' + t('team_no_perm') + '</p>'; return; }
    Promise.all([
      sb.from('role_permissions').select('role,permission'),
      sb.from('role_permission_defaults').select('role,permission'),
      sb.from('permission_catalog').select('permission,group_key')
    ]).then(function (res) {
      var rows = (res[0] && res[0].data) || [];
      var defs = (res[1] && res[1].data) || [];
      var cat = (res[2] && res[2].data) || [];
      var gOrder = ['accounts', 'students', 'teachers', 'content', 'payments', 'reports', 'settings'];
      var gLabel = { accounts: 'g_accounts', students: 'g_students', teachers: 'g_teachers', content: 'g_content', payments: 'g_payments', reports: 'g_reports', settings: 'g_settings' };
      var gOf = {};
      cat.forEach(function (c) { gOf[c.permission] = c.group_key; });
      var have = {}, isDef = {};
      rows.forEach(function (x) { have[x.role + '|' + x.permission] = 1; });
      defs.forEach(function (x) { isDef[x.role + '|' + x.permission] = 1; });
      var allPerms = [];
      rows.forEach(function (x) { if (allPerms.indexOf(x.permission) < 0) allPerms.push(x.permission); });
      defs.forEach(function (x) { if (allPerms.indexOf(x.permission) < 0) allPerms.push(x.permission); });
      allPerms.sort();
      var order = ['owner', 'manager', 'supervisor', 'operations', 'finance', 'marketing'];
      var h = '';
      order.forEach(function (rl) {
        var locked = rl === 'owner';
        var total = allPerms.length;
        var onCount = 0;
        allPerms.forEach(function (pm) { if (have[rl + '|' + pm]) onCount++; });
        h += '<div class="pt-perm-role"><div class="pt-perm-head"><strong>' + t('role_' + rl) + '</strong>' +
          ' <span class="pt-tag">' + t('perm_count') + ' ' + onCount + '/' + total + '</span>' +
          (locked ? ' <span class="pt-tag">' + t('perm_owner_ro') + '</span>' : '') +
          (locked ? '' : ' <button class="btn sm ghost" type="button" data-act="reset-perms" data-role="' + rl + '">' + t('perm_reset') + '</button>') +
          '</div>';
        gOrder.forEach(function (gk) {
          var inGroup = allPerms.filter(function (pm) { return (gOf[pm] || 'settings') === gk; });
          if (!inGroup.length) return;
          var gOn = inGroup.filter(function (pm) { return !!have[rl + '|' + pm]; }).length;
          h += '<details class="pt-perm-grp"' + (gOn ? ' open' : '') + '><summary>' + t(gLabel[gk]) +
            ' <span class="pt-perm-cnt">' + gOn + '/' + inGroup.length + '</span></summary><div class="pt-perm-grid">';
          inGroup.forEach(function (pm) {
            var on = !!have[rl + '|' + pm];
            var extra = on && !isDef[rl + '|' + pm];
            h += '<label class="pt-perm"><input type="checkbox" data-act="set-perm" data-role="' + rl + '" data-perm="' + esc(pm) + '"' + (on ? ' checked' : '') + (locked ? ' disabled' : '') + '>' +
              '<span dir="ltr">' + esc(pm) + '</span>' + (extra ? '<span class="pt-perm-extra">' + t('perm_extra') + '</span>' : '') + '</label>';
          });
          h += '</div></details>';
        });
        h += '</div>';
      });
      box.innerHTML = h;
    }, function () { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; });
  }

  function renderTeam() {
    var box = document.getElementById('teamBox');
    if (!box) return;
    if (!can('roles.change')) { box.innerHTML = '<p class="pt-m">' + t('team_no_perm') + '</p>'; return; }
    sb.from('profiles').select('id,full_name,role,admin_role,email,username,active,person_code').in('role', ['admin']).order('created_at').then(function (r) {
      if (r.error) { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; return; }
      var rows = r.data || [];
      sb.from('user_roles').select('user_id,role').then(function (rr) {
        var map = {};
        (rr && rr.data ? rr.data : []).forEach(function (x) {
          if (!map[x.user_id]) map[x.user_id] = [];
          map[x.user_id].push(x.role);
        });
        var allRoles = ['owner', 'manager', 'supervisor', 'operations', 'finance', 'marketing'];
        var h = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('th_name') + '</th><th>' + t('email') + '</th><th>' + t('team_roles') + '</th></tr></thead><tbody>';
        if (!rows.length) h += '<tr><td colspan="3">' + t('no_data') + '</td></tr>';
        rows.forEach(function (u) {
          var mine = u.id === me.id;
          var roles = map[u.id] || (u.admin_role ? [u.admin_role] : []);
          var locked = mine || roles.indexOf('owner') >= 0;
          var chips = roles.length ? roles.map(function (rr) {
            var lbl = '<span class="pt-tag ok">' + t('role_' + rr) + '</span>';
            if (locked) return lbl;
            return '<span class="pt-role-chip">' + lbl + ' <button class="pt-x" type="button" data-act="rm-role" data-id="' + u.id + '" data-role="' + rr + '" aria-label="' + t('team_remove') + '">×</button></span>';
          }).join(' ') : '<span class="pt-m">' + t('role_none') + '</span>';
          if (mine) chips += ' <span class="pt-tag">' + t('team_you') + '</span>';
          var addable = allRoles.filter(function (rr) { return rr !== 'owner' && roles.indexOf(rr) < 0; });
          var add = (locked || !addable.length) ? '' :
            '<select data-act="add-role" data-id="' + u.id + '"><option value="">' + t('team_add_role') + '</option>' +
            addable.map(function (rr) { return '<option value="' + rr + '">' + t('role_' + rr) + '</option>'; }).join('') + '</select>';
          h += '<tr><td>' + esc(u.full_name || '') + '</td><td dir="ltr">' + esc(u.email || t('team_no_email')) + '</td><td>' + chips + ' ' + add + '</td></tr>';
        });
        h += '</tbody></table></div>';
        box.innerHTML = h;
      });
    });
  }

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || !el.getAttribute || el.getAttribute('data-act') !== 'add-role') return;
    var id = el.getAttribute('data-id'), role = el.value;
    if (!role) return;
    el.disabled = true;
    sb.rpc('add_user_role', { p_user: id, p_role: role }).then(function (r) {
      el.disabled = false;
      if (r.error) { flash(t('team_err') + ' — ' + (r.error.message || ''), 'err'); try { renderTeam(); } catch (x) {} return; }
      flash(t('team_saved'), 'ok');
      try { renderTeam(); } catch (x) {}
    });
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || !el.getAttribute || el.getAttribute('data-act') !== 'set-perm') return;
    var role = el.getAttribute('data-role'), perm = el.getAttribute('data-perm'), on = !!el.checked;
    pAsk(t('ask_perm'), function () {
    el.disabled = true;
    sb.rpc('set_role_permission', { p_role: role, p_permission: perm, p_enabled: on }).then(function (r) {
      el.disabled = false;
      if (r.error) { el.checked = !on; flash(t('perm_err') + ' — ' + (r.error.message || ''), 'err'); return; }
      flash(t('perm_saved'), 'ok');
    });
    }, null, function () { el.checked = !on; });
  });

  document.addEventListener('click', function (e) {
    var rb = e.target && e.target.closest ? e.target.closest('[data-act="reset-perms"]') : null;
    if (rb) {
      e.preventDefault();
      var role = rb.getAttribute('data-role');
      pAsk(t('ask_reset_perms'), function () {
      rb.disabled = true;
      sb.rpc('reset_role_permissions', { p_role: role }).then(function (r) {
        rb.disabled = false;
        if (r.error) { flash(t('perm_err') + ' — ' + (r.error.message || ''), 'err'); return; }
        flash(t('perm_reset_done'), 'ok');
        try { renderPerms(); } catch (x) {}
      });
      });
      return;
    }
    var b = e.target && e.target.closest ? e.target.closest('[data-act="rm-role"]') : null;
    if (!b) return;
    e.preventDefault();
    var id = b.getAttribute('data-id'), role = b.getAttribute('data-role');
    pAsk(t('ask_rm_role'), function () {
    b.disabled = true;
    sb.rpc('remove_user_role', { p_user: id, p_role: role }).then(function (r) {
      if (r.error) { flash(t('team_err') + ' — ' + (r.error.message || ''), 'err'); try { renderTeam(); } catch (x) {} return; }
      flash(t('msg_role_removed'), 'ok');
      try { renderTeam(); } catch (x) {}
    });
    });
  });

  function adminView() {
    var body = document.getElementById('liveBody');
    q(sb.from('groups').select('id,name,level,schedule,teacher_id').order('name'), function (groups) {
      q(sb.from('profiles').select('id,full_name,role,email,phone,person_code').in('role', ['teacher', 'student']), function (people) {
        q(sb.from('students').select('id,level,progress,group_id').order('created_at'), function (studs) {
          q(sb.from('payments').select('student_id,period,status,amount,created_at').order('created_at', { ascending: false }), function (pays) {
            var teachers = people.filter(function (p) { return p.role === 'teacher'; });
            var names = {};
            var pcodes = {};
            people.forEach(function (p) { names[p.id] = p.full_name || p.email; pcodes[p.id] = p.person_code || ''; });
            var gname = {};
            groups.forEach(function (g) { gname[g.id] = g.name; });
            var lastPay = {};
            pays.forEach(function (p) { if (!lastPay[p.student_id]) lastPay[p.student_id] = p; });

            var h = '<h2 class="pt-sec-h">' + t('admin_h') + '</h2>';
            h += '<div class="pt-grid">' +
              '<div class="glass pt-mini"><span class="pt-k">' + t('k_teachers') + '</span><p class="pt-v">' + teachers.length + '</p></div>' +
              '<div class="glass pt-mini"><span class="pt-k">' + t('k_students') + '</span><p class="pt-v">' + studs.length + '</p></div>' +
              '<div class="glass pt-mini"><span class="pt-k">' + t('k_groups') + '</span><p class="pt-v">' + groups.length + '</p></div>' +
              '</div>';

            // add teacher
            h += '<div class="pt-grid"><div class="glass pt-mini" data-perm="teachers.create"><span class="pt-k">' + t('add_teacher') + '</span>' +
              '<form class="pt-form" data-act="add-teacher">' +
              '<label><span>' + t('name') + '</span><input name="name" type="text" required></label>' +
              '<label><span>' + t('email') + '</span><input name="email" type="email" dir="ltr" required></label>' +
              '<label><span>' + t('phone') + '</span><input name="phone" type="tel" dir="ltr"></label>' +
              '<label><span>' + t('password') + '</span><input name="password" type="text" dir="ltr" required minlength="8"></label>' +
              '<button class="btn sm" type="submit">' + t('add') + '</button></form></div>';

            // add admin
            h += '<div class="glass pt-mini" data-perm="admins.create"><span class="pt-k">' + t('add_admin') + '</span>' +
              '<form class="pt-form" data-act="add-admin">' +
              '<label><span>' + t('name') + '</span><input name="name" type="text" required></label>' +
              '<label><span>' + t('email') + '</span><input name="email" type="email" dir="ltr" required></label>' +
              '<label><span>' + t('team_role') + '</span><select name="admin_role">' +
              ['manager', 'supervisor', 'operations', 'finance', 'marketing'].map(function (r) { return '<option value="' + r + '">' + t('role_' + r) + '</option>'; }).join('') +
              '</select></label>' +
              '<label><span>' + t('password') + '</span><input name="password" type="text" dir="ltr" required minlength="8"></label>' +
              '<button class="btn sm" type="submit">' + t('add') + '</button></form></div>';

            // add student
            h += '<div class="glass pt-mini" data-perm="students.create"><span class="pt-k">' + t('add_student') + '</span>' +
              '<form class="pt-form" data-act="add-student">' +
              '<label><span>' + t('name') + '</span><input name="name" type="text" required></label>' +
              '<label><span>' + t('email') + '</span><input name="email" type="email" dir="ltr" required></label>' +
              '<label><span>' + t('phone') + '</span><input name="phone" type="tel" dir="ltr"></label>' +
              '<label><span>' + t('password') + '</span><input name="password" type="text" dir="ltr" required minlength="8"></label>' +
              '<label><span>' + t('group') + '</span><select name="group_id">' + groupOptions(groups) + '</select></label>' +
              '<button class="btn sm" type="submit">' + t('add') + '</button></form></div></div>';

            // add group
            h += '<div class="glass pt-mini" data-perm="groups.manage"><span class="pt-k">' + t('add_group') + '</span>' +
              '<form class="pt-form" data-act="add-group">' +
              '<label><span>' + t('name') + '</span><input name="name" type="text" dir="ltr" placeholder="A2 · G3" required></label>' +
              '<label><span>' + t('level') + '</span><input name="level" type="text" dir="ltr" placeholder="A2"></label>' +
              '<label><span>' + t('teacher') + '</span><select name="teacher_id"><option value="">' + t('none') + '</option>' +
              teachers.map(function (x) { return '<option value="' + x.id + '">' + esc(x.full_name || x.email) + '</option>'; }).join('') + '</select></label>' +
              '<label><span>' + t('schedule') + '</span><input name="schedule" type="text" placeholder="' + t('ph_sched') + '"></label>' +
              '<button class="btn sm" type="submit">' + t('add') + '</button></form></div>';

            // groups list
            h += '<h2 class="pt-sec-h">' + t('k_groups') + '</h2><div class="glass pt-mini"><div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('name') + '</th><th>' + t('level') + '</th><th>' + t('teacher') + '</th><th>' + t('schedule') + '</th><th>' + t('k_students') + '</th></tr></thead><tbody>';
            if (!groups.length) h += '<tr><td colspan="5">' + t('no_data') + '</td></tr>';
            groups.forEach(function (g) {
              var count = studs.filter(function (s) { return s.group_id === g.id; }).length;
              h += '<tr><td dir="ltr">' + esc(g.name) + '</td><td dir="ltr">' + esc(g.level || '') + '</td><td>' + esc(names[g.teacher_id] || t('none')) + '</td><td>' + esc(schedLabel(g.schedule)) + '</td><td>' + count + '</td></tr>';
            });
            h += '</tbody></table></div></div>';

            // payments overview
            var testAcct = function (id) { var ss = String(names[id] || ''); return /(^|\s)TEST(\s|$)/i.test(ss) || /@stepsy\.test$/i.test(ss); };
            studs = studs.filter(function (s) { return !testAcct(s.id); });
            people = people.filter(function (p) { return !testAcct(p.id); });
            var nPaid = 0, nPart = 0, nUn = 0, lateNames = [];
            studs.forEach(function (s) {
              var p = lastPay[s.id];
              var v = p ? p.status : 'due';
              if (v === 'paid') nPaid++; else if (v === 'partial') { nPart++; lateNames.push(names[s.id] || ''); } else { nUn++; lateNames.push(names[s.id] || ''); }
            });
            h += '<h2 class="pt-sec-h">' + t('pay_overview') + '</h2><div class="pt-grid">' +
              '<div class="glass pt-mini"><span class="pt-k">' + t('paid_n') + '</span><p class="pt-v">' + nPaid + '</p></div>' +
              '<div class="glass pt-mini"><span class="pt-k">' + t('partial_n') + '</span><p class="pt-v">' + nPart + '</p></div>' +
              '<div class="glass pt-mini"><span class="pt-k">' + t('unpaid_n') + '</span><p class="pt-v">' + nUn + '</p></div>' +
              '</div>';
            if (lateNames.length) {
              h += '<div class="glass pt-mini"><span class="pt-k">' + t('partial_n') + ' / ' + t('unpaid_n') + '</span>' +
                lateNames.filter(Boolean).map(function (n) { return '<div class="pt-row"><span class="pt-m">' + esc(n) + '</span></div>'; }).join('') + '</div>';
            }

            // students table
            h += '<h2 class="pt-sec-h">' + t('students_list') + '</h2><div class="glass pt-mini">' +
              '<div class="pt-form"><label><span>' + t('search') + '</span><input id="stuSearch" type="search"></label></div>' +
              '<div class="pt-scroll"><table class="pt-table" id="stuTable"><thead><tr><th>' + t('th_id') + '</th><th>' + t('th_name') + '</th><th>' + t('th_group') + '</th><th>' + t('th_progress') + '</th><th>' + t('th_pay') + '</th></tr></thead><tbody>';
            if (!studs.length) h += '<tr><td colspan="5">' + t('no_data') + '</td></tr>';
            studs.forEach(function (s) {
              var p = lastPay[s.id];
              var st = p ? p.status : 'due';
              var tag = st === 'paid' ? 'ok' : (st === 'partial' ? 'late' : 'no');
              h += '<tr><td dir="ltr" style="font-weight:700;white-space:nowrap">' + esc(pcodes[s.id] || '') + '</td><td>' + esc(names[s.id] || '') + '</td>' +
                '<td><select data-act="set-group" data-id="' + s.id + '">' + groupOptions(groups, s.group_id) + '</select></td>' +
                '<td><div class="pt-bar"><i style="width:' + (s.progress || 0) + '%"></i></div><span class="pt-pct">' + (s.progress || 0) + '%</span></td>' +
                '<td><select data-act="set-pay" data-id="' + s.id + '">' +
                ['paid', 'partial', 'due'].map(function (v) { return '<option value="' + v + '"' + (st === v ? ' selected' : '') + '>' + t(v) + '</option>'; }).join('') +
                '</select> <span class="pt-tag ' + tag + '">' + t(st) + '</span></td></tr>';
            });
            h += '</tbody></table></div></div>';

            // team / roles
            h += '<h2 class="pt-sec-h">' + t('team_h') + '</h2><div class="glass pt-mini" id="teamBox"><p class="pt-m">' + t('loading') + '</p></div>';

            // role permissions
            h += '<h2 class="pt-sec-h">' + t('perm_h') + '</h2><div class="glass pt-mini" id="permBox"><p class="pt-m">' + t('loading') + '</p></div>';

            // teacher ratings + scores
            h += '<h2 class="pt-sec-h">' + t('trate_h') + '</h2><div class="glass pt-mini" id="trateBox"><p class="pt-m">' + t('loading') + '</p></div>';
            h += '<h2 class="pt-sec-h">' + t('tscore_h') + '</h2><div class="glass pt-mini" id="tscoreBox"><p class="pt-m">' + t('loading') + '</p></div>';

            // announcements
            h += '<h2 class="pt-sec-h">' + t('requests_h') + '</h2><div class="glass pt-mini" id="reqAdmin"><p class="pt-m">...</p></div>';
            h += '<h2 class="pt-sec-h">' + t('pay_admin_h') + '</h2><div class="glass pt-mini" id="payAdmin"><p class="pt-m">...</p></div>';

            h += '<div id="p7Admin"></div>';

            body.innerHTML = h;
            renderAnnouncements();
            wireAdmin();
            try { adminExtras(); } catch (e) { console.error(e); }
            try { p7admin(); } catch (e) { console.error(e); }
            try { p8admin(); } catch (e) { console.error(e); }
            try { renderPaymentsAdmin(); } catch (e) { console.error(e); }
            try { renderRequestsAdmin(); } catch (e) { console.error(e); }
            try { renderTeam(); } catch (e) { console.error(e); }
            try { renderPerms(); } catch (e) { console.error(e); }
            try { renderTeacherRatings(); } catch (e) { console.error(e); }
            try { renderTeacherScores(); } catch (e) { console.error(e); }
            try { collapsibleizeLater(body, 'admin', [t('admin_h')]); } catch (e) { console.error(e); }
            var si = document.getElementById('stuSearch');
            if (si) si.addEventListener('input', function () {
              var v = this.value.trim().toLowerCase();
              Array.prototype.forEach.call(document.querySelectorAll('#stuTable tbody tr'), function (tr) {
                tr.style.display = (!v || tr.innerText.toLowerCase().indexOf(v) >= 0) ? '' : 'none';
              });
            });
          });
        });
      });
    });
  }

  function renderAnnouncements() {
    var box = document.getElementById('annList');
    if (!box) return;
    q(sb.from('announcements').select('id,title,body,created_at').order('created_at', { ascending: false }).limit(20), function (rows) {
      box.innerHTML = rows.length ? rows.map(function (a) {
        return '<div class="pt-row"><strong>' + esc(a.title) + '</strong><span class="pt-m">' + esc(a.body || '') + '</span></div>';
      }).join('') : '<p class="pt-m">' + t('no_data') + '</p>';
    });
  }

  var wiredSubmit = false, wiredChange = false;

  function busyOn(f) {
    if (f.dataset.busy === '1') return false;
    f.dataset.busy = '1';
    var b = f.querySelector('button[type="submit"]');
    if (b) b.disabled = true;
    return true;
  }
  function busyOff(f) {
    delete f.dataset.busy;
    var b = f.querySelector && f.querySelector('button[type="submit"]');
    if (b) b.disabled = false;
  }

  function createAccount(payload) {
    return sb.auth.getSession().then(function (ss) {
      var tk = ss && ss.data && ss.data.session ? ss.data.session.access_token : null;
      if (!tk) return { ok: false, body: 'no_session' };
      return fetch(SB_URL + '/functions/v1/admin-create-user', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + tk, apikey: SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        return res.json().then(function (j) { return { ok: res.ok, status: res.status, body: j }; },
          function () { return { ok: res.ok, status: res.status, body: null }; });
      });
    }, function (e) { return { ok: false, body: String(e) }; });
  }

  function wireAdmin() {
    if (wiredSubmit) return;
    wiredSubmit = true;
    live.addEventListener('submit', function (e) {
      var f = e.target.closest && e.target.closest('form[data-act]');
      if (!f) return;
      e.preventDefault();
      if (!busyOn(f)) return;
      var d = {};
      Array.prototype.forEach.call(f.querySelectorAll('input,select'), function (i) { if (i.name) d[i.name] = i.value.trim(); });
      var act = f.dataset.act;
      if (act === 'add-teacher' || act === 'add-student' || act === 'add-admin') {
        var role = act === 'add-teacher' ? 'teacher' : (act === 'add-admin' ? 'admin' : 'student');
        createAccount({
          role: role, full_name: d.name, email: d.email || '', phone: d.phone || '',
          password: d.password, group_id: d.group_id || null, admin_role: d.admin_role || null
        }).then(function (res) {
          if (!res.ok) { bad(); console.error(res.body); busyOff(f); return; }
          ok(t('created')); adminView();
        });
      } else if (act === 'add-group') {
        sb.from('groups').insert({ name: d.name, level: d.level || null, teacher_id: d.teacher_id || null, schedule: d.schedule || null }).then(function (r) {
          if (r.error) { bad(); busyOff(f); return; } ok(); adminView();
        });
      } else if (act === 'add-ann') {
        sb.from('announcements').insert({ title: d.title, body: d.body || null }).then(function (r) {
          if (r.error) { bad(); busyOff(f); return; } ok(); adminView();
        });
      } else if (act === 'add-session') {
        sb.from('sessions').insert({ group_id: d.group_id, held_on: d.held_on, topic: d.topic || null, rating: Number(d.rating) || null }).then(function (r) {
          if (r.error) { bad(); console.error(r.error); busyOff(f); return; }
          ok(t('session_saved'));
          openAttendance(d.group_id);
        });
      }
    });
    if (!wiredChange) {
      wiredChange = true;
      live.addEventListener('change', function (e) {
        var s = e.target.closest && e.target.closest('select[data-act]');
        if (!s) return;
        if (s.dataset.busy === '1') return;
        s.dataset.busy = '1';
        s.disabled = true;
        var done = function () { delete s.dataset.busy; s.disabled = false; };
        var id = s.dataset.id;
        if (s.dataset.act === 'set-group') {
          sb.from('students').update({ group_id: s.value || null }).eq('id', id).then(function (r) { if (r.error) bad(); else ok(); done(); });
        } else if (s.dataset.act === 'set-pay') {
          var period = new Date().toISOString().slice(0, 7);
          sb.from('payments').upsert({ student_id: id, period: period, status: s.value }, { onConflict: 'student_id,period' }).then(function (r) {
            if (r.error) { bad(); done(); return; } ok(); adminView();
          });
        }
      });
    }
  }

  /* ---------- teacher ---------- */
  /* ---------- student ---------- */
  /* one round trip for the whole student home: student_bootstrap() (SQL, read-only, filters on
     auth.uid() inside the function) returns every set the student screens read. Cached for 45s;
     if the function is missing or fails, each call falls back to the original table query. */
  var SB_CACHE = { at: 0, data: null };
  var SB_PENDING = null;
  function studentBoot() {
    if (SB_CACHE.data && (Date.now() - SB_CACHE.at) < 45000) return Promise.resolve(SB_CACHE.data);
    if (SB_PENDING) return SB_PENDING;
    SB_PENDING = sb.rpc('student_bootstrap_v2').then(function (r) {
      SB_PENDING = null;
      if (!r || r.error || !r.data) return null;
      SB_CACHE = { at: Date.now(), data: r.data };
      return r.data;
    }, function () { SB_PENDING = null; return null; });
    return SB_PENDING;
  }
  try { window.__studentBoot = studentBoot; } catch (e) {}
  function bsel(key, fallback) {
    return studentBoot().then(function (b) {
      if (b && b[key] !== undefined) { window.__bselHit = (window.__bselHit || 0) + 1; return { data: b[key] }; }
      window.__bselMiss = (window.__bselMiss || 0) + 1;
      try { (window.__bselMissKeys = window.__bselMissKeys || []).push(key + (b ? ':nokey' : ':noboot')); } catch (e) {}
      return fallback();
    });
  }
  /* same, for queries that ended in .maybeSingle() */
  function bselOne(key, fallback) {
    return studentBoot().then(function (b) {
      if (b && b[key] !== undefined) { window.__bselHit = (window.__bselHit || 0) + 1; return { data: (b[key] || [])[0] || null }; }
      window.__bselMiss = (window.__bselMiss || 0) + 1;
      try { (window.__bselMissKeys = window.__bselMissKeys || []).push(key + (b ? ':nokey' : ':noboot')); } catch (e) {}
      return fallback();
    });
  }
  function bselMap(key, fn, fallback) {
    return studentBoot().then(function (b) {
      if (b && b[key] !== undefined) { window.__bselHit = (window.__bselHit || 0) + 1; return { data: fn(b[key] || []) }; }
      window.__bselMiss = (window.__bselMiss || 0) + 1;
      try { (window.__bselMissKeys = window.__bselMissKeys || []).push(key + (b ? ':nokey' : ':noboot')); } catch (e) {}
      return fallback();
    });
  }
  function bselFirst(key, fn, fallback) {
    return bselMap(key, function (a) { var h = (a || []).filter(fn)[0]; return h || null; }, fallback);
  }
  function studentView() {
    var body = document.getElementById('liveBody');
    var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
    q(bsel('students', function () { return sb.from('students').select('id,level,progress,group_id').eq('id', me.id).maybeSingle(); }), function (st) {
      var s = Array.isArray(st) ? st[0] : st;
      if (!s) {
        body.innerHTML = '<div class="glass pt-mini"><p class="pt-m">' + t('no_profile') + '</p>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="' + WA + '" target="_blank" rel="noopener">' + t('contact_wa') + '</a></div></div>';
        return;
      }
      var gid = s.group_id || '00000000-0000-0000-0000-000000000000';
      q(bsel('groups', function () { return sb.from('groups').select('id,name,level,schedule,teacher_id').eq('id', gid); }), function (gs) {
        var g = gs[0];
        var tasks = [
          bsel('payments', function () { return sb.from('payments').select('period,status,amount,paid_on').eq('student_id', me.id).order('created_at', { ascending: false }); }),
          Promise.all([bsel('announcements', function () { return sb.from('announcements').select('title,body,created_at,pinned').order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(5); }), bsel('policy_notices', function () { return sb.from('student_policy_notices').select('title,body,created_at').eq('student_id',me.id); })]).then(function(r){return {data:(r[1].data||[]).map(function(a){a.policy_notice=true;return a;}).concat(r[0].data||[])};}),
          bsel('attendance', function () { return sb.from('attendance').select('status,homework_done,session_id,sessions(held_on,topic)').eq('student_id', me.id).limit(60); }),
          bsel('sessions', function () { return sb.from('sessions').select('id,held_on,topic,rating').eq('group_id', gid).order('held_on', { ascending: true }); })
        ];
        Promise.all(tasks).then(function (res) {
          var pays = res[0].data || [], anns = res[1].data || [], atts = res[2].data || [], sess = res[3].data || [];
          var today = ymdLocal();
          var next = null, k;
          for (k = 0; k < sess.length; k++) { if ((sess[k].held_on || '') >= today) { next = sess[k]; break; } }
          var seen = {}, pending = 0, present = 0, late = 0, absent = 0;
          atts.forEach(function (a) {
            seen[a.session_id] = true;
            if (!a.homework_done) pending++;
            if (a.status === 'present') present++; else if (a.status === 'late') late++; else absent++;
          });
          var due = 0, paidTotal = 0;
          pays.forEach(function (p) {
            var amt = Number(p.amount || 0);
            if (p.status === 'paid') paidTotal += amt; else due += amt;
          });
          var missing = sess.filter(function (x) { return !seen[x.id] && (x.held_on || '') < today; }).length;

          var h = '<div id="nextSec" style="margin-bottom:14px"></div>';
          h += '<h2 class="pt-sec-h">' + t('student_h') + '</h2><div class="pt-grid">';
          h += '<div class="glass pt-mini"><span class="pt-k">' + t('my_progress') + '</span><p class="pt-v">' + (s.progress || 0) + '%</p><div class="pt-bar"><i style="width:' + (s.progress || 0) + '%"></i></div><p class="pt-m">' + esc(lvlLabel(s.level || 1)) + '</p></div>';
          h += '<div class="glass pt-mini"><span class="pt-k">' + t('att_summary') + '</span>' +
            '<div class="pt-row"><span class="pt-m">' + t('present_n') + '</span><span class="pt-tag ok">' + present + '</span></div>' +
            '<div class="pt-row"><span class="pt-m">' + t('late_n') + '</span><span class="pt-tag late">' + late + '</span></div>' +
            '<div class="pt-row"><span class="pt-m">' + t('absent_n') + '</span><span class="pt-tag no">' + absent + '</span></div>' +
            '<div class="pt-row"><span class="pt-m">' + t('hw_pending') + '</span><span class="pt-tag ' + (pending ? 'late' : 'ok') + '">' + (pending ? pending : t('all_hw_done')) + '</span></div>' +
            '</div>';
          h += '</div>';

          h += '<h2 class="pt-sec-h">' + t('rt_my_h') + '</h2><div class="glass pt-mini" id="rtSec">' + skel() + '</div>';
          h += '<div id="pagesSec"></div>';
          h += '<h2 class="pt-sec-h">' + t('pay_h') + '</h2><div class="glass pt-mini" id="paySec">' + skel() + '</div>';
          h += '<h2 class="pt-sec-h">' + t('announcements') + '</h2><div class="glass pt-mini">' +
            (anns.length ? anns.map(function (a) { return '<div class="pt-row"><strong>' + esc(a.title) +
              (a.pinned ? ' <span class="pt-tag ok">' + t('p7_pinned') + '</span>' : '') +
              (p7isNew(a.created_at) ? ' <span class="pt-tag late">' + t('p7_new') + '</span>' : '') +
              '</strong><span class="pt-m"' + (a.policy_notice ? ' dir="rtl" lang="ar"' : '') + '>' + (a.policy_notice ? esc(a.body || '').replace('https://stepsyenglish.com/policy','<a href="/policy">https://stepsyenglish.com/policy</a>') : esc(a.body || '')) + '</span></div>'; }).join('') : '<p class="pt-m">' + t('no_data') + '</p>') + '</div>';
          body.innerHTML = h;
          try {
            var pb = document.getElementById('pagesSec');
            var gr = body.querySelector('.pt-grid');
            if (pb && gr && pb.parentElement === gr.parentElement) pb.parentElement.insertBefore(pb, gr);
          } catch (e) { console.error(e); }
          try { collapsibleizeLater(body, 'student', [t('student_h')]); } catch (e) { console.error(e); }
          try { studentNext(); } catch (e) { console.error(e); }
          try { studentPages(); } catch (e) { console.error(e); }
          try { studentPayments(); } catch (e) { console.error(e); }
          try { renderMyRating(document.getElementById('rtSec')); } catch (e) { console.error(e); }
        });
      });
    });
  }

  /* ---------- phase 2: admin without manual work ---------- */
  var reqRows = [], groupRows = [], teacherRows = [];

  function randPass() {
    var a = new Uint8Array(18);
    try { (window.crypto || window.msCrypto).getRandomValues(a); } catch (e) {}
    var hex = Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    return 'S' + hex + 'a9!';
  }

  function skel() { return '<div class="pt-skel" aria-hidden="true"><i></i><i></i><i></i></div><p class="pt-m pt-skel-t" role="status">' + t('loading') + '</p>'; }

  function adminExtras() {
    var body = document.getElementById('liveBody');
    if (!body) return;
    if (!document.getElementById('admSearch')) {
      var sbar = document.createElement('div');
      sbar.className = 'pt-adm-search';
      sbar.id = 'admSearch';
      sbar.innerHTML = '<input type="search" id="admSearchIn" autocomplete="off" placeholder="' + (lang() === 'en' ? 'Find a section…' : 'دوّر على قسم…') + '" aria-label="' + (lang() === 'en' ? 'Find a section' : 'بحث في أقسام لوحة الإدارة') + '">';
      body.insertBefore(sbar, body.firstChild);
      sbar.querySelector('input').addEventListener('input', function () {
        var v = this.value.trim();
        Array.prototype.forEach.call(body.querySelectorAll('.pt-blk'), function (b) {
          var hd = b.querySelector('.pt-blk-h');
          var tx = hd ? hd.textContent : '';
          b.style.display = (!v || tx.indexOf(v) >= 0) ? '' : 'none';
        });
      });
    }
    ['signupBox', 'teachBox', 'groupBox', 'auditBox'].forEach(function (id) {
      var els = body.querySelectorAll('[id="' + id + '"]');
      Array.prototype.forEach.call(els, function (el) {
        var sec = el.closest ? el.closest('section') : null;
        if (sec && sec.parentNode) sec.parentNode.removeChild(sec);
        else if (el.parentNode) el.parentNode.removeChild(el);
      });
    });

    var s1 = document.createElement('section');
    s1.innerHTML = '<h2 class="pt-sec-h">' + t('signup_inbox') + '</h2><div class="glass pt-mini" id="signupBox">' + t('loading') + '</div>';
    body.appendChild(s1);

    var s2 = document.createElement('section');
    s2.innerHTML = '<h2 class="pt-sec-h">' + t('teachers_h') + '</h2><div class="glass pt-mini" id="teachBox">' + t('loading') + '</div>';
    body.appendChild(s2);

    var s3 = document.createElement('section');
    s3.innerHTML = '<h2 class="pt-sec-h">' + t('groups_h') + '</h2><div class="glass pt-mini" id="groupBox">' + t('loading') + '</div>';
    body.appendChild(s3);

    var s4 = document.createElement('section');
    s4.innerHTML = '<h2 class="pt-sec-h">' + t('audit_h') + '</h2><div class="glass pt-mini" id="auditBox">' + t('loading') + '</div>';
    body.appendChild(s4);

    renderSignups();
    renderTeachers();
    renderGroupsAdmin();
    renderAudit();

    var table = document.getElementById('stuTable');
    if (!table) return;
    var headRow = table.querySelector('thead tr');
    if (headRow && headRow.children.length === 4) {
      var th = document.createElement('th');
      th.textContent = t('actions');
      headRow.appendChild(th);
    }
    q(sb.from('profiles').select('id,email,active,full_name,phone').in('role', ['student']), function (people) {
      var byId = {};
      people.forEach(function (p) { byId[p.id] = p; });
      Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
        var sel = tr.querySelector('select[data-act=set-group]');
        if (!sel) return;
        var sid = sel.dataset.id, p = byId[sid] || {};
        var td = document.createElement('td');
        var open = document.createElement('button');
        open.type = 'button'; open.className = 'btn sm ghost'; open.textContent = t('open_file');
        open.addEventListener('click', function () { openStudentFile(sid, p); });
        td.appendChild(open);
        tr.appendChild(td);
      });
    });

    var wrap = table.closest('.glass');
    if (wrap && !document.getElementById('csvBtn')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'csvBtn'; b.className = 'btn sm ghost';
      b.textContent = t('export_csv');
      b.style.margin = '0 0 10px';
      b.addEventListener('click', function () {
        var rows = [['name', 'group', 'progress', 'pay']];
        Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
          if (tr.style.display === 'none') return;
          var tds = tr.querySelectorAll('td');
          if (tds.length < 3) return;
          var gsel = tds[1].querySelector('select');
          rows.push([
            (tds[0].innerText || '').trim(),
            gsel ? gsel.options[gsel.selectedIndex].text : '',
            (tds[2].innerText || '').trim(),
            (tds[3].innerText || '').replace(/\s+/g, ' ').trim()
          ]);
        });
        var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
        var a = document.createElement('a');
        a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv);
        a.download = 'stepsy-students-' + ymdLocal() + '.csv';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
      });
      wrap.insertBefore(b, wrap.firstChild);
    }
  }

  function renderSignups() {
    sb.rpc('signup_handlers').then(function (hr) {
      window.__sh = {};
      ((hr && hr.data) || []).forEach(function (x) { window.__sh[x.id] = x; });
    }, function () {}).then(function () { renderSignupRows(); });
  }
  function renderSignupRows() {
    q(sb.from('signup_requests').select('id,created_at,name,whatsapp,email,test_level,city,status,note,converted_user_id,assigned_to,converted_person_code').order('created_at', { ascending: false }).limit(50), function (rows) {
      reqRows = rows;
      var box = document.getElementById('signupBox');
      if (!box) return;
      if (!rows.length) { box.innerHTML = '<p class="pt-m">' + t('no_signups') + '</p>'; return; }
      var h = '<div class="pt-scroll"><table class="pt-table" id="reqTable"><thead><tr><th>' + t('th_name') + '</th><th>' + t('th_id') + '</th><th>' + t('phone') + '</th><th>' + t('level') + '</th><th>' + t('th_status') + '</th><th>' + t('date') + '</th><th></th></tr></thead><tbody>';
      rows.forEach(function (r) {
        var wa = String(r.whatsapp || '').replace(/[^0-9]/g, '');
        var msg = encodeURIComponent(t('wa_msg_signup').replace('{name}', r.name || ''));
        h += '<tr data-req="' + r.id + '"><td>' + esc(r.name || '') + '<div class="pt-m">' + esc(r.city || '') + '</div></td>' +
          '<td dir="ltr" style="font-weight:700;white-space:nowrap">' + esc(r.converted_person_code || '') + '</td>' +
          '<td dir="ltr">' + esc(r.whatsapp || '') + '</td>' +
          '<td>' + esc(r.test_level || '') + '</td>' +
          '<td><select data-act="req-status" data-id="' + r.id + '">' +
          ['new', 'contacted', 'rejected'].map(function (s) { return '<option value="' + s + '"' + (r.status === s ? ' selected' : '') + '>' + t('st_' + s) + '</option>'; }).join('') + (r.status === 'converted' ? '<option value="converted" selected>' + t('st_converted') + '</option>' : '') +
          '</select></td>' +
          '<td dir="ltr">' + esc((r.created_at || '').slice(0, 10)) + '</td>' +
          '<td class="pt-act"><a class="btn sm ghost" href="https://wa.me/' + wa + '?text=' + msg + '" target="_blank" rel="noopener">' + t('wa_open') + '</a>' +
          (r.converted_user_id ? '<span class="pt-tag ok">' + t('st_converted') + '</span>' : '<button type="button" class="btn sm" data-act="convert" data-id="' + r.id + '">' + t('convert') + '</button>') +
          '</td></tr>';
      });
      h += '</tbody></table></div>';
      if (can('signups.assign')) {
        var hs = []; for (var hk in window.__sh) hs.push(window.__sh[hk]);
        if (hs.length) {
          h = '<div class="pt-form" style="max-width:340px;margin:0 0 12px"><label><span>' + t('signup_resp') + '</span><select id="signupResp">' +
            hs.map(function (x) { return '<option value="' + x.id + '"' + (x.is_current ? ' selected' : '') + '>' + esc(x.full_name || '') + (x.person_code ? ' · ' + esc(x.person_code) : '') + '</option>'; }).join('') +
            '</select></label></div>' + h;
        }
      }
      box.innerHTML = h;
      var sr = document.getElementById('signupResp');
      if (sr) sr.addEventListener('change', function () {
        var v = this.value; this.disabled = true;
        sb.rpc('set_signup_responsible', { p_user: v, p_move_open: true }).then(function (x) {
          if (x.error) { bad(); return; }
          ok(t('saved')); renderSignups();
        });
      });

      box.querySelectorAll('select[data-act=req-status]').forEach(function (sel) {
        sel.addEventListener('change', function () {
          sb.from('signup_requests').update({ status: sel.value }).eq('id', sel.dataset.id).then(function (r) {
            if (r.error) { bad(); return; }
            ok(t('saved'));
          });
        });
      });
      box.querySelectorAll('button[data-act=convert]').forEach(function (btn) {
        btn.addEventListener('click', function () { convertRequest(btn.dataset.id); });
      });
    });
  }

  function convertRequest(id) {
    var r = null;
    reqRows.forEach(function (x) { if (x.id === id) r = x; });
    if (!r) return;
    if (!r.email) { flash(t('need_email')); return; }
    if (!window.confirm(t('convert_confirm').replace('{name}', r.name || ''))) return;
    var pwd = randPass();
    flash(t('loading'), 'busy');
    sb.rpc('convert_signup_request', { p_id: id, p_email: r.email, p_password: pwd }).then(function (res) {
      if (res.error) { flash(t('convert_fail') + ' ' + (res.error.message || '')); return; }
      var code = (res.data && res.data.person_code) || '';
      sb.auth.resetPasswordForEmail(r.email, { redirectTo: location.origin + '/reset' }).then(function () {
        ok(t('converted_ok') + (code ? ' — ' + code : ''));
        renderSignups();
      });
    });
  }

  function renderTeachers() {
    q(sb.from('profiles').select('id,full_name,email,phone,active,person_code').eq('role', 'teacher').order('full_name'), function (rows) {
      teacherRows = rows;
      q(sb.from('teachers').select('id,rate_per_session'), function (trs) {
      var rates = {};
      (trs || []).forEach(function (x) { rates[x.id] = x.rate_per_session; });
      var box = document.getElementById('teachBox');
      if (!box) return;
      if (!rows.length) { box.innerHTML = '<p class="pt-m">' + t('no_data') + '</p>'; return; }
      var h = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('th_name') + '</th><th>' + t('phone') + '</th><th>' + t('th_rate') + '</th><th>' + t('th_status') + '</th><th></th></tr></thead><tbody>';
      rows.forEach(function (p) {
        h += '<tr><td>' + esc(p.full_name || '') + '<div class="pt-m" dir="ltr"><b>' + esc(p.person_code || '') + '</b> · ' + esc(p.email || '') + '</div></td>' +
          '<td dir="ltr">' + esc(p.phone || '') + '</td>' +
          '<td><div class="pt-btn-row"><input class="pt-in" style="max-width:90px" type="number" min="0" step="1" dir="ltr" data-tr="' + p.id + '" value="' + esc(String(rates[p.id] == null ? 0 : rates[p.id])) + '">' +
          '<button type="button" class="btn sm ghost" data-act="t-rate" data-id="' + p.id + '">' + t('save') + '</button></div></td>' +
          '<td><span class="pt-tag ' + (p.active === false ? 'no' : 'ok') + '">' + (p.active === false ? t('suspended') : t('active')) + '</span></td>' +
          '<td class="pt-act"><button type="button" class="btn sm ghost" data-act="t-active" data-id="' + p.id + '">' + (p.active === false ? t('activate') : t('suspend')) + '</button>' +
          '<button type="button" class="btn sm ghost" data-act="t-reset" data-id="' + p.id + '">' + t('send_reset') + '</button></td></tr>';
      });
      h += '</tbody></table></div>';
      box.innerHTML = h;
      box.querySelectorAll('button[data-act=t-rate]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var inp = box.querySelector('input[data-tr="' + btn.dataset.id + '"]');
          if (!inp) return;
          var v = Number(inp.value);
          if (isNaN(v) || v < 0) { bad(); return; }
          btn.disabled = true;
          sb.rpc('admin_set_teacher_rate', { p_teacher_id: btn.dataset.id, p_rate: v }).then(function (r) {
            btn.disabled = false;
            if (r.error) { console.error(r.error); bad(); return; }
            ok(t('saved')); renderTeachers();
          });
        });
      });
      box.querySelectorAll('button[data-act=t-active]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = null;
          teacherRows.forEach(function (x) { if (x.id === btn.dataset.id) p = x; });
          if (!p) return;
          var wasOff = p.active === false;
          pAsk(t(wasOff ? 'ask_activate' : 'ask_suspend'), function () {
          btn.disabled = true;
          sb.rpc('admin_set_active', { uid: p.id, is_active: p.active === false }).then(function (r) {
            if (r.error) { btn.disabled = false; bad(); return; }
            ok(t(wasOff ? 'msg_activated' : 'msg_suspended')); renderTeachers();
          });
          });
        });
      });
      box.querySelectorAll('button[data-act=t-reset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = null;
          teacherRows.forEach(function (x) { if (x.id === btn.dataset.id) p = x; });
          if (!p || !p.email) { bad(); return; }
          btn.disabled = true;
          sb.auth.resetPasswordForEmail(p.email, { redirectTo: location.origin + '/reset' }).then(function () {
            btn.disabled = false; ok(t('reset_sent'));
          });
        });
      });
      });
    });
  }

  function renderGroupsAdmin() {
    q(sb.from('groups').select('id,name,level,schedule,teacher_id,join_url').order('name'), function (rows) {
      groupRows = rows;
      q(sb.from('profiles').select('id,full_name,email').eq('role', 'teacher'), function (teachers) {
        var box = document.getElementById('groupBox');
        if (!box) return;
        if (!rows.length) { box.innerHTML = '<p class="pt-m">' + t('no_data') + '</p>'; return; }
        var h = '<div class="pt-scroll"><table class="pt-table pt-gtable"><thead><tr><th>' + t('name') + '</th><th>' + t('level') + '</th><th>' + t('schedule') + '</th><th>' + t('teacher') + '</th><th>' + t('zoom_link') + '</th><th></th></tr></thead><tbody>';
        rows.forEach(function (g) {
          h += '<tr data-g="' + g.id + '">' +
            '<td data-l="' + t('name') + '"><input class="pt-in" data-f="name" dir="ltr" value="' + esc(g.name || '') + '"></td>' +
            '<td data-l="' + t('level') + '"><input class="pt-in" data-f="level" dir="ltr" value="' + esc(g.level || '') + '"></td>' +
            '<td data-l="' + t('schedule') + '"><input class="pt-in" data-f="schedule" value="' + esc(locSched(g.schedule)) + '"></td>' +
            '<td data-l="' + t('teacher') + '"><select data-f="teacher_id"><option value="">' + t('none') + '</option>' +
            teachers.map(function (x) { return '<option value="' + x.id + '"' + (g.teacher_id === x.id ? ' selected' : '') + '>' + esc(x.full_name || x.email) + '</option>'; }).join('') +
            '</select></td>' +
            '<td data-l="' + t('zoom_link') + '"><input class="pt-in" data-f="join_url" type="url" dir="ltr" placeholder="https://zoom.us/j/..." value="' + esc(g.join_url || '') + '"></td>' +
            '<td class="pt-act"><button type="button" class="btn sm" data-act="g-save" data-id="' + g.id + '">' + t('save') + '</button>' +
            '<button type="button" class="btn sm ghost" data-act="g-gen" data-id="' + g.id + '">' + t('gen_month') + '</button></td></tr>';
        });
        h += '</tbody></table></div>';
        box.innerHTML = h;
        box.querySelectorAll('button[data-act=g-gen]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            if (btn.disabled) return;
            pAsk(t('ask_gen'), function () {
            btn.disabled = true;
            var d = new Date();
            var from = ymdLocal(new Date(d.getFullYear(), d.getMonth(), 1));
            var to = ymdLocal(new Date(d.getFullYear(), d.getMonth() + 1, 0));
            sb.rpc('admin_generate_sessions', { p_group_id: btn.getAttribute('data-id'), p_from: from, p_to: to }).then(function (r) {
              btn.disabled = false;
              if (r.error) { bad(); console.error(r.error); return; }
              ok(t('gen_done').replace('{n}', r.data == null ? 0 : r.data));
            });
            });
          });
        });
        box.querySelectorAll('button[data-act=g-save]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var tr = btn.closest('tr');
            var patch = {
              name: tr.querySelector('[data-f=name]').value.trim(),
              level: tr.querySelector('[data-f=level]').value.trim() || null,
              schedule: tr.querySelector('[data-f=schedule]').value.trim() || null,
              teacher_id: tr.querySelector('[data-f=teacher_id]').value || null,
              join_url: tr.querySelector('[data-f=join_url]').value.trim() || null
            };
            btn.disabled = true;
            sb.from('groups').update(patch).eq('id', btn.dataset.id).then(function (r) {
              btn.disabled = false;
              if (r.error) { bad(); return; }
              ok(t('saved'));
            });
          });
        });
      });
    });
  }

  var AU_ACT = {
    ar: { insert: 'إضافة', update: 'تعديل', delete: 'حذف', account_created: 'إنشاء حساب', admin_role_changed: 'تغيير دور إدارة', role_added: 'إضافة دور', role_removed: 'سحب دور', perm_granted: 'إعطاء صلاحية', perm_revoked: 'سحب صلاحية', teacher_rated: 'تقييم مدرس', submission_delete: 'حذف تسليم' },
    en: { insert: 'Added', update: 'Edited', delete: 'Deleted', account_created: 'Account created', admin_role_changed: 'Admin role changed', role_added: 'Role added', role_removed: 'Role removed', perm_granted: 'Permission granted', perm_revoked: 'Permission revoked', teacher_rated: 'Teacher rated', submission_delete: 'Submission deleted' }
  };
  var AU_ENT = {
    ar: { profiles: 'الحسابات', students: 'الطلاب', payments: 'المدفوعات', attendance: 'الحضور', groups: 'الجروبات', teachers: 'المدرسين', role_permissions: 'صلاحيات الأدوار', payroll_payments: 'مرتبات المدرسين', submission: 'التسليمات', submissions: 'التسليمات', sessions: 'الحصص', announcements: 'الإعلانات' },
    en: { profiles: 'Accounts', students: 'Students', payments: 'Payments', attendance: 'Attendance', groups: 'Groups', teachers: 'Teachers', role_permissions: 'Role permissions', payroll_payments: 'Teacher payroll', submission: 'Submissions', submissions: 'Submissions', sessions: 'Sessions', announcements: 'Announcements' }
  };
  var AU_ROLE = { ar: { manager: 'مدير', marketing: 'تسويق', accountant: 'محاسب', support: 'دعم', admin: 'إدارة', teacher: 'مدرس', student: 'طالب' }, en: { manager: 'Manager', marketing: 'Marketing', accountant: 'Accountant', support: 'Support', admin: 'Admin', teacher: 'Teacher', student: 'Student' } };
  function auAction(raw) {
    var l = (lang() === 'ar') ? 'ar' : 'en', parts = String(raw || '').split(':'), base = AU_ACT[l][parts[0]];
    if (!base) return raw || '';
    var rest = parts.slice(1).map(function (x) { return (AU_ROLE[l] && AU_ROLE[l][x]) || x; }).join(' · ');
    return base + (rest ? ' (' + rest + ')' : '');
  }
  function auEntity(raw) { return AU_ENT[(lang() === 'ar') ? 'ar' : 'en'][raw] || raw || ''; }

  function renderAudit(actor, from, to) {
    var box = document.getElementById('auditBox');
    if (!box) return;
    q(sb.from('profiles').select('id,full_name,role').neq('role', 'student').order('full_name'), function (staff) {
      var names = {};
      (staff || []).forEach(function (x) { names[x.id] = x.full_name || ''; });
      if (!box.dataset.ready) {
        box.innerHTML = '<div class="pt-form pt-filters">' +
          '<label><span>' + t('actor_id') + '</span><select id="afActor"><option value="">' + t('all_actors') + '</option>' +
          (staff || []).map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(x.full_name || x.id.slice(0, 8)) + '</option>'; }).join('') + '</select></label>' +
          '<label><span>' + t('from_date') + '</span><input id="afFrom" type="date"></label>' +
          '<label><span>' + t('to_date') + '</span><input id="afTo" type="date"></label>' +
          '<button type="button" class="btn sm ghost" id="afGo">' + t('filter') + '</button></div><div id="auditRows">' + t('loading') + '</div>';
        box.dataset.ready = '1';
        document.getElementById('afGo').addEventListener('click', function () {
          renderAudit(document.getElementById('afActor').value.trim(), document.getElementById('afFrom').value, document.getElementById('afTo').value);
        });
      }
      var query = sb.from('audit_log').select('at,actor,action,entity,entity_id').order('at', { ascending: false }).limit(100);
      if (actor) query = query.eq('actor', actor);
      if (from) query = query.gte('at', from + 'T00:00:00Z');
      if (to) query = query.lte('at', to + 'T23:59:59Z');
      var rowsBox = document.getElementById('auditRows');
      if (!rowsBox) return;
      q(query, function (rows) {
        var unk = []; rows.forEach(function (r) { if (r.actor && names[r.actor] === undefined && unk.indexOf(r.actor) < 0) unk.push(r.actor); });
        var go = function () {
        if (!rows.length) { rowsBox.innerHTML = '<p class="pt-m">' + t('no_data') + '</p>'; return; }
          var h = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('at_time') + '</th><th>' + t('who') + '</th><th>' + t('action') + '</th><th>' + t('entity') + '</th></tr></thead><tbody>';
          rows.forEach(function (r) {
            var who = r.actor ? (names[r.actor] || (r.actor || '').slice(0, 8)) : t('system_actor');
            h += '<tr><td dir="ltr">' + esc((r.at || '').replace('T', ' ').slice(0, 16)) + '</td><td>' + esc(who) + '</td><td>' + esc(auAction(r.action)) + '</td><td>' + esc(auEntity(r.entity)) + '</td></tr>';
          });
          h += '</tbody></table></div>';
          rowsBox.innerHTML = h;
          };
        if (!unk.length) { go(); return; }
        q(sb.from('profiles').select('id,full_name').in('id', unk), function (ex) { (ex || []).forEach(function (x) { names[x.id] = x.full_name || ''; }); go(); });
      });
    });
  }

  function openStudentFile(sid, p) {
    var old = document.getElementById('stuModal');
    if (old) old.parentNode.removeChild(old);
    var ov = document.createElement('div');
    ov.className = 'pt-modal'; ov.id = 'stuModal';
    ov.innerHTML = '<div class="pt-modal-in pt-wide" role="dialog" aria-modal="true">' +
      '<h3>' + t('student_file') + '</h3>' +
      '<div class="pt-form">' +
      '<label><span>' + t('name') + '</span><input id="sfName" value="' + esc(p.full_name || '') + '"></label>' +
      '<label><span>' + t('phone') + '</span><input id="sfPhone" dir="ltr" value="' + esc(p.phone || '') + '"></label>' +
      '<label><span>' + t('level') + '</span><input id="sfLevel" type="number" min="1" max="12" dir="ltr"></label>' +
      '<label><span>' + t('group') + '</span><select id="sfGroup"></select></label>' +
      '<label><span>' + t('move_reason') + '</span><input id="sfReason"></label>' +
      '</div>' +
      '<p class="pt-msg" id="sfMsg" role="status" aria-live="polite" style="display:none"></p>' +
      '<div class="pt-btn-row"><button type="button" class="btn sm" id="sfSave">' + t('save') + '</button>' +
      '<button type="button" class="btn sm ghost" id="sfMove">' + t('move_group') + '</button>' +
      '<button type="button" class="btn sm ghost" id="sfActive">' + (p.active === false ? t('activate') : t('suspend')) + '</button>' +
      '<button type="button" class="btn sm ghost" id="sfReset">' + t('send_reset') + '</button>' +
      '<button type="button" class="btn sm ghost" id="sfClose">' + t('close') + '</button></div></div>';
    document.body.appendChild(ov);

    function say(txt, okv) {
      var m = document.getElementById('sfMsg');
      m.textContent = txt || '';
      m.className = 'pt-msg' + (okv ? ' ok' : ' err');
      m.style.display = txt ? '' : 'none';
    }
    document.getElementById('sfClose').addEventListener('click', function () { ov.parentNode.removeChild(ov); });
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.parentNode.removeChild(ov); });

    sb.from('groups').select('id,name,level').order('name').then(function (g) {
      var sel = document.getElementById('sfGroup');
      var list = (g.data || []);
      sel.innerHTML = '<option value="">' + t('none') + '</option>' + list.map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + '</option>'; }).join('');
      sb.from('students').select('level,group_id,progress').eq('id', sid).maybeSingle().then(function (s) {
        if (s.data) {
          document.getElementById('sfLevel').value = s.data.level == null ? '' : s.data.level;
          sel.value = s.data.group_id || '';
        }
      });
    });

    document.getElementById('sfSave').addEventListener('click', function () {
      var btn = this; btn.disabled = true;
      var name = document.getElementById('sfName').value.trim();
      var phone = document.getElementById('sfPhone').value.trim();
      var lvl = parseInt(document.getElementById('sfLevel').value, 10);
      sb.from('profiles').update({ full_name: name || null, phone: phone || null }).eq('id', sid).then(function (r1) {
        if (r1.error) { btn.disabled = false; say(t('error')); return; }
        sb.rpc('admin_update_student', { uid: sid, p_level: isNaN(lvl) ? null : lvl, p_group: document.getElementById('sfGroup').value || null }).then(function (r2) {
          btn.disabled = false;
          if (r2.error) { say(t('error')); return; }
          say(t('acct_saved'), true);
        });
      });
    });

    document.getElementById('sfMove').addEventListener('click', function () {
      var btn = this, g = document.getElementById('sfGroup').value;
      var reason = document.getElementById('sfReason').value.trim();
      if (!g) { say(t('pick_group')); return; }
      btn.disabled = true;
      sb.rpc('admin_move_student', { uid: sid, new_group: g, reason: reason || null }).then(function (r) {
        btn.disabled = false;
        if (r.error) { say(t('error')); return; }
        say(t('moved'), true);
      });
    });

    document.getElementById('sfActive').addEventListener('click', function () {
      var btn = this;
      var wasOff = p.active === false;
      pAsk(t(wasOff ? 'ask_activate' : 'ask_suspend'), function () {
      btn.disabled = true;
      sb.rpc('admin_set_active', { uid: sid, is_active: p.active === false }).then(function (r) {
        btn.disabled = false;
        if (r.error) { say(t('error')); return; }
        p.active = !(p.active === false);
        btn.textContent = p.active === false ? t('activate') : t('suspend');
        say(t(wasOff ? 'msg_activated' : 'msg_suspended'), true);
      });
      });
    });

    document.getElementById('sfReset').addEventListener('click', function () {
      var btn = this;
      if (!p.email) { say(t('error')); return; }
      btn.disabled = true;
      sb.auth.resetPasswordForEmail(p.email, { redirectTo: location.origin + '/reset' }).then(function () {
        btn.disabled = false; say(t('reset_sent'), true);
      });
    });
  }

  /* ---------- phase 4: next session card ---------- */
  /* v86: a fixed bottom bar so the student always sees the next session */
  function stickyNext(next, g, canJoin) {
    var old = document.getElementById('stickyNext');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (!next) { document.body.style.paddingBottom = ''; return; }
    var el = document.createElement('div');
    el.id = 'stickyNext';
    el.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:120;display:flex;align-items:center;gap:10px;justify-content:space-between;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));background:#101634;border-top:1px solid rgba(201,211,255,.18);box-shadow:0 -8px 24px rgba(0,0,0,.35)';
    var label = t('next_session') + ' · ' + fmtDT(next.starts_at);
    var join = (canJoin && g.join_url) ? '<a class="btn sm" href="' + esc(g.join_url) + '" target="_blank" rel="noopener">' + t('join_session') + '</a>' : '';
    el.innerHTML = '<button type="button" id="snGo" style="flex:1 1 auto;min-height:44px;background:none;border:0;color:#fff;font:inherit;font-size:15px;font-weight:700;text-align:start">' + esc(label) + '</button>' + join;
    document.body.appendChild(el);
    document.body.style.paddingBottom = '78px';
    var go = document.getElementById('snGo');
    if (go) go.addEventListener('click', function () {
      var b = document.getElementById('nextSec');
      if (b && b.scrollIntoView) b.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function studentNext() {
    var box = document.getElementById('nextSec');
    if (!box) return;
    bselOne('students', function () { return sb.from('students').select('id,group_id,level_no,level').eq('id', me.id).maybeSingle(); }).then(function (r) {
      var s = r.data;
      if (!s || !s.group_id) { box.innerHTML = ''; try { stickyNext(null); } catch (e) { } return; }
      bselFirst('groups', function (x) { return x.id === s.group_id; }, function () { return sb.from('groups').select('id,name,schedule,join_url,duration_min,teacher_id').eq('id', s.group_id).maybeSingle(); }).then(function (gr) {
      var g = gr.data;
      if (!g) { box.innerHTML = ''; try { stickyNext(null); } catch (e) { } return; }
      bselMap('sessions', function (a) { return a.slice().sort(function (x, y) { return String(x.starts_at) < String(y.starts_at) ? -1 : 1; }).slice(0, 20); }, function () { return sb.from('sessions').select('id,starts_at,status,cancel_reason,topic').eq('group_id', g.id).order('starts_at').limit(20); }).then(function (r2) {
        var rows = r2.data || [], now = Date.now(), next = null, i;
        for (i = 0; i < rows.length; i++) {
          var ts = rows[i].starts_at ? new Date(rows[i].starts_at).getTime() : 0;
          if (rows[i].status !== 'cancelled' && ts && ts > now - 30 * 60000) { next = rows[i]; break; }
        }
        var loadInner = function (teacher) {
          var h = '<div class="glass pt-mini"><span class="pt-k">' + t('next_session') + '</span>';
          if (!next) {
            h += '<p class="pt-m">' + t('no_upcoming') + '</p><p class="pt-m pt-note">' + t('cant_attend_hint') + '</p>';
          } else {
            var st = new Date(next.starts_at), dur = Number(g.duration_min || 60);
            var open = st.getTime() - JOINCFG.before * 60000, close = st.getTime() + dur * 60000;
            var canJoin = now >= open && now <= close;
            h += '<p class="pt-v"' + dirltr() + '>' + esc(fmtDT(next.starts_at)) + '</p>' +
              '<p class="pt-m">' + esc(g.name || '') + (teacher ? ' · ' + esc(teacher) : '') + (next.topic ? ' · ' + esc(next.topic) : '') + '</p>' +
              '<p class="pt-m" id="cdown">' + (canJoin ? t('session_open') : t('opens_before')) + '</p>' +
              '<div class="pt-btn-row">' +
              (g.join_url && canJoin ? '<a class="btn sm" href="' + esc(g.join_url) + '" target="_blank" rel="noopener">' + t('join_session') + '</a>' :
                '<button class="btn sm" type="button" disabled>' + t('join_session') + '</button>') +
              '<button class="btn sm ghost" type="button" id="cantGo">' + t('cant_attend') + '</button></div>' +
              (!g.join_url ? '<p class="pt-m pt-note">' + t('join_link_soon') + '</p>' : (!canJoin ? '<p class="pt-m pt-note">' + (JOINCFG.before === 15 ? t('join_link_15') : t('join_link_n').replace('{m}', lang() === 'en' ? String(JOINCFG.before) : String(JOINCFG.before).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }))) + '</p>' : ''));
          }
          h += '</div>';
          box.innerHTML = h;
          try { stickyNext(next, g, canJoin); } catch (e) { console.error(e); }
          if (next) {
            var tick = function () {
              var cd = document.getElementById('cdown');
              if (!cd) return;
              var n = Date.now(), st2 = new Date(next.starts_at).getTime();
              if (n < st2 - JOINCFG.before * 60000) {
                var mins = Math.ceil((st2 - JOINCFG.before * 60000 - n) / 60000);
                var span;
                if (mins < 60) span = mins + ' ' + t('unit_m');
                else {
                  var hh = Math.floor(mins / 60), rm = mins % 60;
                  span = rm ? hh + ' ' + t('unit_h') + ' ' + rm + ' ' + t('unit_m') : hh + ' ' + t('unit_h');
                }
                cd.textContent = t('opens_in').replace('{m}', span);
              } else if (n <= st2 + Number(g.duration_min || 60) * 60000) {
                cd.textContent = t('session_open');
              } else { cd.textContent = ''; }
            };
            tick();
            if (window.__cdTimer) clearInterval(window.__cdTimer);
            window.__cdTimer = setInterval(tick, 60000);
            var cg = document.getElementById('cantGo');
            if (cg) cg.addEventListener('click', function () {
              if (cg.dataset.busy === '1') return;
              cg.dataset.busy = '1'; cg.disabled = true;
              sb.rpc('create_request', { p_type: 'absence', p_body: null, p_session_id: next.id }).then(function (w) {
                cg.dataset.busy = ''; cg.disabled = false;
                if (w.error) { bad(); console.error(w.error); return; }
                ok(t('absence_sent'));
              });
            });
          }
        };
        var load = function (teacher) { joinCfg(function () { loadInner(teacher); }); };
        if (g.teacher_id) {
          bsel('people_directory', function () { return sb.rpc('people_directory'); }).then(function (r) {
            var tr = ((r && r.data) || []).filter(function (x) { return x.id === g.teacher_id; })[0];
            load(tr ? tr.full_name : '');
          }, function () { load(''); });
        } else { load(''); }
      });
      });
    });
  }

  /* ---------- phase 4: student pages ---------- */
  var TZ_NAMES = {
    'Asia/Riyadh': ['السعودية', 'Saudi Arabia'],
    'Asia/Dubai': ['الإمارات', 'UAE'],
    'Asia/Kuwait': ['الكويت', 'Kuwait'],
    'Asia/Qatar': ['قطر', 'Qatar'],
    'Asia/Bahrain': ['البحرين', 'Bahrain'],
    'Asia/Muscat': ['عُمان', 'Oman'],
    'Asia/Amman': ['الأردن', 'Jordan'],
    'Asia/Beirut': ['لبنان', 'Lebanon'],
    'Asia/Baghdad': ['العراق', 'Iraq'],
    'Asia/Damascus': ['سوريا', 'Syria'],
    'Asia/Gaza': ['فلسطين', 'Palestine'],
    'Asia/Hebron': ['فلسطين', 'Palestine'],
    'Asia/Aden': ['اليمن', 'Yemen'],
    'Africa/Cairo': ['مصر', 'Egypt'],
    'Africa/Khartoum': ['السودان', 'Sudan'],
    'Africa/Tripoli': ['ليبيا', 'Libya'],
    'Africa/Tunis': ['تونس', 'Tunisia'],
    'Africa/Algiers': ['الجزائر', 'Algeria'],
    'Africa/Casablanca': ['المغرب', 'Morocco'],
    'Europe/Istanbul': ['تركيا', 'Turkey'],
    'Europe/London': ['المملكة المتحدة', 'UK'],
    'Europe/Paris': ['فرنسا', 'France'],
    'Europe/Berlin': ['ألمانيا', 'Germany'],
    'Europe/Madrid': ['إسبانيا', 'Spain'],
    'Europe/Rome': ['إيطاليا', 'Italy'],
    'Europe/Amsterdam': ['هولندا', 'Netherlands'],
    'America/New_York': ['الساحل الشرقي الأمريكي', 'US East Coast'],
    'America/Chicago': ['وسط أمريكا', 'US Central'],
    'America/Denver': ['جبال أمريكا', 'US Mountain'],
    'America/Los_Angeles': ['الساحل الغربي الأمريكي', 'US West Coast'],
    'America/Toronto': ['كندا', 'Canada'],
    'Asia/Karachi': ['باكستان', 'Pakistan'],
    'Asia/Kolkata': ['الهند', 'India'],
    'Asia/Dhaka': ['بنغلاديش', 'Bangladesh'],
    'Asia/Manila': ['الفلبين', 'Philippines'],
    'Asia/Jakarta': ['إندونيسيا', 'Indonesia'],
    'Asia/Kuala_Lumpur': ['ماليزيا', 'Malaysia'],
    'Australia/Sydney': ['أستراليا', 'Australia']
  };
  function zoneName(tz, en) {
    if (!tz) return '';
    if (TZ_NAMES[tz]) return TZ_NAMES[tz][en ? 1 : 0];
    try {
      var n = new Intl.DateTimeFormat(en ? 'en-GB' : 'ar-EG', { timeZone: tz, timeZoneName: 'longGeneric' })
        .formatToParts(new Date()).filter(function (x) { return x.type === 'timeZoneName'; })[0];
      var v = n ? n.value : '';
      if (v && v.indexOf('غرينتش') < 0 && v.indexOf('GMT') < 0) return v.replace(/^(توقيت|التوقيت)\s+/, '');
    } catch (e) {}
    var city = tz.split('/').pop().replace(/_/g, ' ');
    return city;
  }

  function visitorTz() {
    try {
      if (window.__tzOverride) return window.__tzOverride;
      var so = null;
      try { so = sessionStorage.getItem('__tzOverride'); } catch (e) {}
      if (so) return so;
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo';
    } catch (e) { return 'Africa/Cairo'; }
  }
  function tzClock(d, tz) {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true })
      .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    var h = Number(p.hour), pm = String(p.dayPeriod || '').toUpperCase() === 'PM';
    return { h: ((h + 11) % 12) + 1, m: p.minute, pm: pm };
  }
  function clockText(c, en) {
    return c.h + ':' + c.m + ' ' + (en ? (c.pm ? 'PM' : 'AM') : (c.pm ? 'م' : 'ص'));
  }
  function fmtDT(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var en = lang() === 'en';
    var wd = d.toLocaleDateString(en ? 'en-GB' : 'ar-EG', { weekday: 'long', timeZone: 'Africa/Cairo' });
    var day = d.toLocaleDateString('en-GB', { day: 'numeric', timeZone: 'Africa/Cairo' });
    var mon = d.toLocaleDateString(en ? 'en-GB' : 'ar-EG', { month: 'long', timeZone: 'Africa/Cairo' });
    var s = wd + ' ' + day + ' ' + mon + (en ? ' at ' : '، ') + clockText(tzClock(d, 'Africa/Cairo'), en);
    var vt = visitorTz();
    if (vt && vt !== 'Africa/Cairo') {
      var zn = zoneName(vt, en);
      s += en ? ' Egypt time (' + clockText(tzClock(d, vt), true) + ' ' + zn + ' time)'
              : ' بتوقيت مصر (' + clockText(tzClock(d, vt), false) + ' بتوقيت ' + zn + ')';
    } else {
      s += en ? ' (Egypt time)' : ' (بتوقيت مصر)';
    }
    return s;
  }
  function fmtD(v) {
    if (!v) return '';
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v);
    return d.toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function sessWord(n) {
    if (lang() === 'en') return n === 1 ? 'session' : 'sessions';
    return (n >= 3 && n <= 10) ? 'حصص' : 'حصة';
  }
  function icsFor(rows, groupName) {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//STEPSY//EN'];
    rows.forEach(function (r) {
      var st = new Date(r.starts_at), en = new Date(st.getTime() + 60 * 60000);
      var f = function (d) { return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; };
      lines.push('BEGIN:VEVENT', 'UID:' + r.id + '@stepsy', 'DTSTART:' + f(st), 'DTEND:' + f(en), 'SUMMARY:STEPSY ' + (groupName || ''), 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }
  function downloadIcs(rows, groupName) {
    var blob = new Blob([icsFor(rows, groupName)], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'stepsy-schedule.ics';
    document.body.appendChild(a); a.click(); a.remove();
  }
  /* «جدولي» chips: both lists are already in the page, so the switch is instant and needs no refetch */
  if (!window.__ptSchF) {
    window.__ptSchF = 1;
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-schf]') : null;
      if (!b) return;
      var host = b.closest('.pt-mini');
      if (!host) return;
      var want = b.getAttribute('data-schf');
      Array.prototype.forEach.call(host.querySelectorAll('[data-schf]'), function (x) { x.classList.toggle('on', x === b); });
      Array.prototype.forEach.call(host.querySelectorAll('[data-schlist]'), function (x) { x.hidden = x.getAttribute('data-schlist') !== want; });
    }, true);
  }
  function studentPages() {
    var box = document.getElementById('pagesSec');
    if (!box) return;
    var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
    Promise.all([
      bselOne('students', function () { return sb.from('students').select('id,group_id,level_no,level,progress').eq('id', me.id).maybeSingle(); }),
      bselOne('student_progress', function () { return sb.from('student_progress').select('level_no,held,total,remaining,attendance_pct,absences,lates').eq('student_id', me.id).maybeSingle(); }),
      bsel('levels', function () { return sb.from('levels').select('no,code,name_ar,name_en,description_ar,description_en,sessions_count').order('no'); })
    ]).then(function (res) {
      var st = res[0].data, pr = res[1].data, levels = res[2].data || [];
      if (!st) { box.innerHTML = ''; return; }
      var gid = st.group_id;
      Promise.all([
        gid ? bselOne('groups', function () { return sb.from('groups').select('id,name,schedule,join_url,teacher_id,days,start_time,duration_min').eq('id', gid).maybeSingle(); }) : Promise.resolve({ data: null }),
        gid ? bsel('sessions', function () { return sb.from('sessions').select('id,starts_at,status,cancel_reason,topic').eq('group_id', gid).order('starts_at'); }) : Promise.resolve({ data: [] }),
        bsel('attendance', function () { return sb.from('attendance').select('status,homework_done,session_id,sessions(held_on,topic,starts_at,status)').eq('student_id', me.id).limit(60); })
      ]).then(function (r2) {
        var g = r2[0].data, sess = r2[1].data || [], atts = r2[2].data || [];
        var lvlNo = pr ? pr.level_no : (st.level_no || st.level);
        var cur = levels.filter(function (l) { return l.no === lvlNo; })[0] || null;
        var lname = function (l) { return lang() === 'en' ? (l.name_en || l.code) : (l.name_ar || l.code); };
        var h = '';

        /* جدولي: the approved filter row — upcoming / past, both lists built here and switched in place */
        var nowT = Date.now();
        var future = sess.filter(function (x) { return x.starts_at && new Date(x.starts_at).getTime() > nowT - 60 * 60000; })
          .sort(function (a, b) { return Date.parse(a.starts_at) - Date.parse(b.starts_at); });
        var past = sess.filter(function (x) { return x.starts_at && new Date(x.starts_at).getTime() <= nowT - 60 * 60000; })
          .sort(function (a, b) { return Date.parse(b.starts_at) - Date.parse(a.starts_at); }).slice(0, 12);
        var sRow = function (x) {
          var isCancelled = x.status === 'cancelled';
          return '<div class="pt-row sx-sched-row"><div class="pt-m sx-sched-text"' + dirltr() + '><time class="sx-session-time" datetime="' + esc(x.starts_at) + '">' + esc(fmtDT(x.starts_at)) + '</time>' +
            (x.topic ? '<span class="sx-sched-topic"> · ' + esc(x.topic) + '</span>' : '') + '</div>' +
            (isCancelled ? '<span class="pt-tag no">' + t('holiday') + (x.cancel_reason ? ': ' + esc(x.cancel_reason) : '') + '</span>' :
              (x.status === 'postponed' ? '<span class="pt-tag late">' + t('postponed') + '</span>' : '<span class="pt-tag ok">' + t('scheduled') + '</span>')) + '</div>';
        };
        var enS = lang() === 'en';
        h += '<h2 class="pt-sec-h">' + t('schedule_h') + '</h2><div class="glass pt-mini">';
        h += '<div class="sx-hwf pt-schf">' +
          '<button class="sx-chip on" type="button" data-schf="up">' + (enS ? 'Upcoming' : 'القادمة') + ' · ' + future.length + '</button>' +
          '<button class="sx-chip" type="button" data-schf="past">' + (enS ? 'Past' : 'الفاتت') + ' · ' + past.length + '</button>' +
          '</div>';
        h += '<div data-schlist="up">' + (future.length ? future.map(sRow).join('') +
          '<div class="pt-btn-row"><button class="btn sm ghost" type="button" id="icsBtn">' + t('add_calendar') + '</button></div>'
          : '<p class="pt-m">' + t('no_upcoming') + '</p>') + '</div>';
        h += '<div data-schlist="past" hidden>' + (past.length ? past.map(sRow).join('')
          : '<p class="pt-m">' + (enS ? 'No past sessions yet' : 'مفيش حصص فاتت لسه') + '</p>') + '</div>';
        h += '</div>';

        /* تقدمي */
        h += '<h2 class="pt-sec-h">' + t('progress_h') + '</h2><div class="glass pt-mini">';
        if (cur) {
          var desc = lang() === 'en' ? (cur.description_en || '') : (cur.description_ar || '');
          h += '<p class="pt-v">' + esc(lvlLabel(lvlNo)) + ' · ' + esc(lname(cur)) + '</p>' +
            (desc ? '<p class="pt-m">' + esc(desc) + '</p>' : '') +
            '<div class="pt-bar"><i style="width:' + (pr && pr.total ? Math.round(100 * pr.held / pr.total) : 0) + '%"></i></div>' +
            '<p class="pt-m">' + (pr ? (t('held_of').replace('{h}', pr.held).replace('{t}', pr.total).replace('{w}', sessWord(pr.total)) + ' · ' + t('remaining_n').replace('{n}', pr.remaining).replace('{w}', sessWord(pr.remaining))) : '') + '</p>';
        }
        h += '<div class="pt-levels">';
        levels.forEach(function (l) {
          var cls = l.no < lvlNo ? 'done' : (l.no === lvlNo ? 'now' : 'next');
          h += '<span class="pt-lv ' + cls + '">' + esc(l.code || l.no) + ' · ' + esc(lname(l)) + '</span>';
        });
        h += '</div>';
        h += '<div class="pt-btn-row"><button class="btn sm" type="button" id="renewBtn">' + t('renew_level') + '</button></div></div>';

        /* حضوري */
        h += '<h2 class="pt-sec-h">' + t('att_h') + '</h2><div class="glass pt-mini">' +
          '<div class="pt-row"><span class="pt-m">' + t('att_pct') + '</span><span class="pt-v">' + (pr && pr.attendance_pct != null ? pr.attendance_pct + '%' : '—') + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('absent_n') + '</span><span>' + (pr ? pr.absences : 0) + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('late_n') + '</span><span>' + (pr ? pr.lates : 0) + '</span></div>' +
          '<div class="pt-scroll pt-desk-only"><table class="pt-table"><thead><tr><th>' + t('date') + '</th><th>' + t('topic') + '</th><th>' + t('th_status') + '</th><th></th></tr></thead><tbody>';
        if (!atts.length) h += '<tr><td colspan="4">' + t('no_data') + '</td></tr>';
        var nowMs = Date.now();
        atts = atts.filter(function (a) {
          if (!a.sessions || !a.sessions.held_on) return false;
          if (a.sessions.status === 'cancelled') return false;
          if (a.sessions.starts_at) return new Date(a.sessions.starts_at).getTime() <= nowMs;
          return String(a.sessions.held_on) < todayStr();
        });
        atts.forEach(function (a) {
          var tag = a.status === 'present' ? 'ok' : (a.status === 'late' ? 'late' : (a.status === 'excused' ? 'late' : 'no'));
          h += '<tr><td>' + esc(a.sessions ? fmtD(a.sessions.held_on) : '') + '</td><td>' + esc(a.sessions && a.sessions.topic ? a.sessions.topic : '—') + '</td>' +
            '<td><span class="pt-tag ' + tag + '">' + t(a.status) + '</span></td>' +
            '<td>' + (a.session_id ? '<button class="btn sm ghost" type="button" data-dispute="' + a.session_id + '">' + t('dispute') + '</button>' : '') + '</td></tr>';
        });
        h += '</tbody></table></div>';
        h += '<div class="pt-pay-cards">';
        atts.slice(0, 12).forEach(function (a) {
          var tag = a.status === 'present' ? 'ok' : (a.status === 'late' ? 'late' : (a.status === 'excused' ? 'late' : 'no'));
          h += '<div class="pt-pcard"><div class="pt-row"><span class="pt-m">' + t('date') + '</span><span>' + esc(a.sessions ? fmtD(a.sessions.held_on) : '') + '</span></div>' +
            '<div class="pt-row"><span class="pt-m">' + t('topic') + '</span><span>' + esc(a.sessions && a.sessions.topic ? a.sessions.topic : '—') + '</span></div>' +
            '<div class="pt-row"><span class="pt-m">' + t('th_status') + '</span><span class="pt-tag ' + tag + '">' + t(a.status) + '</span></div>' +
            (a.session_id ? '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-dispute="' + a.session_id + '">' + t('dispute') + '</button></div>' : '') + '</div>';
        });
        h += '</div>';
        h += '<p class="pt-m">' + t('disp_general_hint') + '</p><div class="pt-btn-row"><button class="btn sm" type="button" data-dispute-gen="1">' + t('disp_general') + '</button></div></div>';

        /* مدرسي ومجموعتي */
        h += '<h2 class="pt-sec-h">' + t('group_h') + '</h2><div class="glass pt-mini">' +
          '<div class="pt-row"><span class="pt-m">' + t('th_group') + '</span><span>' + esc(g ? g.name : '—') + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('my_teacher') + '</span><span id="tName">…</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('classmates') + '</span><span id="mates">…</span></div>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="' + WA + '?text=' + encodeURIComponent(t('wa_msg')) + '" target="_blank" rel="noopener">' + t('contact_stepsy') + '</a>' +
          '<button class="btn sm ghost" type="button" id="gcBtn">' + t('request_group_change') + '</button></div>' +
          '<div id="gcForm" style="display:none"><label><span>' + t('reason') + '</span><input id="gcReason" class="pt-in" type="text"></label>' +
          '<div class="pt-btn-row"><button class="btn sm" type="button" id="gcSend">' + t('send') + '</button></div></div></div>';

        /* طلباتي */
        h += '<h2 class="pt-sec-h">' + t('myreq_h') + '</h2><div class="glass pt-mini" id="myReqs"><p class="pt-m">' + t('myreq_load') + '</p></div>';

        /* المساعدة */
        h += '<h2 class="pt-sec-h">' + t('help_h') + '</h2><div class="glass pt-mini">' +
          '<p class="pt-m">' + t('faq1') + '</p><p class="pt-m">' + t('faq2') + '</p><p class="pt-m">' + t('faq3') + '</p>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="' + WA + '" target="_blank" rel="noopener">' + t('contact_wa') + '</a>' +
          '<button class="btn sm ghost" type="button" data-dispute-gen="1">' + t('disp_general') + '</button></div></div>';

        box.innerHTML = h;
        try { phase6Student(); } catch (e) { console.error(e); }
        try { loadMyReqs(); } catch (e) { console.error(e); }
        try { p8student(); } catch (e) { console.error(e); }

        bsel('my_group_people', function () { return sb.rpc('my_group_people'); }).then(function (gp) {
          var d = gp.data || {};
          var tn = document.getElementById('tName');
          var mm = document.getElementById('mates');
          if (tn) tn.textContent = d.teacher || '—';
          if (mm) mm.textContent = (d.classmates && d.classmates.length) ? d.classmates.join('، ') : '—';
        }, function () {});

        var ics = document.getElementById('icsBtn');
        if (ics) ics.addEventListener('click', function () {
          downloadIcs(future.filter(function (x) { return x.status !== 'cancelled'; }), g ? g.name : '');
        });
        var rb = document.getElementById('renewBtn');
        if (rb) rb.addEventListener('click', function () {
          if (rb.dataset.busy === '1') return;
          rb.dataset.busy = '1'; rb.disabled = true;
          sb.rpc('create_request', { p_type: 'renewal', p_body: null, p_session_id: null }).then(function (w) {
            rb.dataset.busy = ''; rb.disabled = false;
            if (w.error) { bad(); console.error(w.error); return; }
            ok(t('request_sent'));
          });
        });
        /* dispute buttons are handled by the document-level dispute window (see openDispute) */
        var gcb = document.getElementById('gcBtn');
        if (gcb) gcb.addEventListener('click', function () {
          var f = document.getElementById('gcForm');
          f.style.display = f.style.display === 'none' ? 'block' : 'none';
        });
        var gcs = document.getElementById('gcSend');
        if (gcs) gcs.addEventListener('click', function () {
          var reason = (document.getElementById('gcReason').value || '').trim();
          if (!reason) { flash(t('reason')); return; }
          if (hasPhone(reason)) { flash(t('phone_blocked')); return; }
          gcs.disabled = true;
          sb.rpc('create_request', { p_type: 'group_change', p_body: reason, p_session_id: null }).then(function (w) {
            gcs.disabled = false;
            if (w.error) { bad(); console.error(w.error); return; }
            ok(t('request_sent'));
            document.getElementById('gcForm').style.display = 'none';
            document.getElementById('gcReason').value = '';
          });
        });
      });
    });
  }

  /* ---------- phase 4: admin requests ---------- */
  var reqFilter = { type: 'all', status: 'open' };
  function renderRequestsAdmin() {
    var box = document.getElementById('reqAdmin');
    if (!box) return;
    Promise.all([
      sb.from('requests').select('id,student_id,type,session_id,body,status,created_at,handled_at,new_name_ar,new_name_en').order('created_at', { ascending: false }).limit(100),
      sb.from('profiles').select('id,full_name,email,role').in('role', ['student', 'teacher'])
    ]).then(function (res) {
      if (res[0].error) { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; console.error(res[0].error); return; }
      var rows = res[0].data || [], nm = {};
      (res[1].data || []).forEach(function (p) { nm[p.id] = p.full_name || p.email; });
      var view = rows.filter(function (r) {
        if (reqFilter.type !== 'all' && r.type !== reqFilter.type) return false;
        if (reqFilter.status !== 'all' && r.status !== reqFilter.status) return false;
        return true;
      });
      var TYPE_KEY = { absence: 'req_absence', group_change: 'req_group', renewal: 'req_renewal', attendance_dispute: 'req_dispute', other: 'req_other' };
      var h = '<div class="pt-filters">' +
        '<label><span>' + t('req_type') + '</span><select id="rqType">' +
        [['all', 'filter_all'], ['absence', 'req_absence'], ['group_change', 'req_group'], ['renewal', 'req_renewal'], ['attendance_dispute', 'req_dispute'], ['other', 'req_other']].map(function (o) {
          return '<option value="' + o[0] + '"' + (reqFilter.type === o[0] ? ' selected' : '') + '>' + t(o[1]) + '</option>';
        }).join('') + '</select></label>' +
        '<label><span>' + t('th_status') + '</span><select id="rqStatus">' +
        [['open', 'req_open'], ['done', 'req_done'], ['rejected', 'req_rejected'], ['all', 'filter_all']].map(function (o) {
          return '<option value="' + o[0] + '"' + (reqFilter.status === o[0] ? ' selected' : '') + '>' + t(o[1]) + '</option>';
        }).join('') + '</select></label></div>' +
        '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('student_lbl') + '</th><th>' + t('req_type') + '</th><th>' + t('req_body') + '</th><th>' + t('date') + '</th><th>' + t('th_status') + '</th><th></th></tr></thead><tbody>';
      if (!view.length) h += '<tr><td colspan="6">' + t('no_data') + '</td></tr>';
      view.forEach(function (r) {
        var acts = r.status === 'open'
          ? '<button class="btn sm" type="button" data-rq="done" data-id="' + r.id + '">' + t('req_done') + '</button> <button class="btn sm ghost" type="button" data-rq="rejected" data-id="' + r.id + '">' + t('req_rejected') + '</button>'
          : '';
        var nameCells = '';
        if (r.type === 'name_change') {
          nameCells = '<div class="pt-form" style="gap:6px">' +
            '<input class="rq-nar" data-id="' + r.id + '" type="text" value="' + esc(r.new_name_ar || '') + '" placeholder="' + esc(t('acct_name')) + '">' +
            '<input class="rq-nen" data-id="' + r.id + '" type="text" dir="ltr" value="' + esc(r.new_name_en || '') + '" placeholder="' + esc(t('acct_name_en')) + '">' +
            '</div>';
        }
        h += '<tr><td>' + esc(nm[r.student_id] || '') + '</td><td>' + esc(t(TYPE_KEY[r.type] || 'req_other')) + '</td>' +
          '<td>' + (nameCells || esc(r.body || '—')) + '</td><td dir="ltr">' + esc(String(r.created_at || '').slice(0, 10)) + '</td>' +
          '<td><span class="pt-tag ' + (r.status === 'open' ? 'late' : (r.status === 'done' ? 'ok' : 'no')) + '">' + esc(t('req_' + r.status)) + '</span></td><td class="pt-act">' + acts + '</td></tr>';
      });
      h += '</tbody></table></div>';
      box.innerHTML = h;
      renderLeaveAdmin(box);
      var ty = document.getElementById('rqType'), stx = document.getElementById('rqStatus');
      if (ty) ty.addEventListener('change', function () { reqFilter.type = this.value; renderRequestsAdmin(); });
      if (stx) stx.addEventListener('change', function () { reqFilter.status = this.value; renderRequestsAdmin(); });
      Array.prototype.forEach.call(box.querySelectorAll('[data-rq]'), function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          b.disabled = true;
          var rid = b.getAttribute('data-id'), verdict = b.getAttribute('data-rq');
          var row = view.filter(function (x) { return x.id === rid; })[0] || {};
          var closeIt = function () {
            return sb.from('requests').update({ status: verdict, handled_by: me.id, handled_at: new Date().toISOString() }).eq('id', rid).then(function (w) {
              b.disabled = false;
              if (w.error) { bad(); console.error(w.error); return; }
              ok(t('saved')); renderRequestsAdmin();
            });
          };
          /* an approved name change has to land on the profile, otherwise the office "approves" a
             name the student never gets - the certificate keeps printing the old one */
          if (verdict === 'done' && row.type === 'name_change') {
            var enEl = box.querySelector('.rq-nen[data-id="' + rid + '"]');
            var arEl = box.querySelector('.rq-nar[data-id="' + rid + '"]');
            var en = enEl ? enEl.value.trim() : String(row.new_name_en || '').trim();
            var ar = arEl ? arEl.value.trim() : String(row.new_name_ar || '').trim();
            if (en && !/^[A-Za-z][A-Za-z .'-]{2,59}$/.test(en)) { b.disabled = false; bad(); enEl && enEl.focus(); return; }
            var patch = {};
            if (ar) patch.full_name = ar;
            if (en) patch.name_en = en;
            if (!Object.keys(patch).length) { b.disabled = false; bad(); return; }
            sb.from('profiles').update(patch).eq('id', row.student_id).then(function (pu) {
              if (pu.error) { b.disabled = false; bad(); console.error(pu.error); return; }
              closeIt();
            });
            return;
          }
          closeIt();
        });
      });
    });
  }

  /* ---------- phase 3: payments clear ---------- */
  var PAY_LABEL = { paid: 'pay_paid', partial: 'pay_partial', pending_review: 'pay_pending', due: 'pay_due' };
  var payFilter = 'all';
  function payLabel(st) { return t(PAY_LABEL[st] || 'pay_due'); }
  function payTag(st) { return st === 'paid' ? 'ok' : (st === 'due' ? 'no' : 'late'); }
  function todayStr() { return ymdLocal(); }
  function isLate(p) { return p.status !== 'paid' && p.due_on && p.due_on < todayStr(); }
  function methodLabel(list, id) {
    if (!id) return '—';
    var m = (list || []).filter(function (x) { return x && x.id === id; })[0];
    if (!m) return id;
    return lang() === 'en' ? (m.label_en || m.id) : (m.label_ar || m.id);
  }

  function studentPayments() {
    var box = document.getElementById('paySec');
    if (!box) return;
    var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
    Promise.all([
      bsel('payments', function () { return sb.from('payments').select('id,period,status,amount,method,reference,due_on,receipt_path,paid_on,created_at,person_code').eq('student_id', me.id).order('created_at', { ascending: false }); }),
      memoRead('pm', function () { return sb.from('settings').select('value').eq('key', 'payment_methods').maybeSingle(); })
    ]).then(function (res) {
      if (res[0].error) { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; console.error(res[0].error); return; }
      var rows = res[0].data || [];
      var methods = (res[1] && res[1].data && res[1].data.value && res[1].data.value.methods) || [];
      var cur = rows[0] || null;
      var h = '<div class="pt-grid">';
      h += '<div class="glass pt-mini"><span class="pt-k">' + t('pay_status') + '</span>' +
        (cur ? '<p class="pt-v">' + payLabel(cur.status) + '</p>' +
          '<p class="pt-m">' + esc(receiptPeriod(cur.period, lang() === 'en')) + (cur.amount != null ? ' · ' + esc(receiptAmount(cur.amount, lang() === 'en')) : '') + '</p>' +
          (cur.due_on ? '<p class="pt-m">' + t('th_due_date') + ': <span' + dirltr() + '>' + esc(fmtD(cur.due_on)) + '</span></p>' : '')
          : '<p class="pt-m">' + t('no_data') + '</p>') +
        '</div>';
      var mm = methods.filter(function (m) { return m && String(m.number || '').trim(); });
      h += '<div class="glass pt-mini"><span class="pt-k">' + t('how_to_pay') + '</span>' +
        (mm.length ? mm.map(function (m) {
          var ins = lang() === 'en' ? (m.instructions_en || '') : (m.instructions_ar || '');
          /* a method with a payment link (InstaPay) shows the link as a real link; a method with no
             holder simply leaves that part out instead of printing an empty gap (2026-12-25) */
          var lnk = String(m.link || '').trim();
          /* the method's own mark sits before its name; the image comes from settings so a new
             method can carry its own icon without touching this file (2026-12-25) */
          var icon = String(m.icon || '').trim();
          var mark = icon ? '<img class="pt-payic" src="' + esc(icon) + '" alt="" aria-hidden="true">' : '';
          return '<div class="pt-row"><span class="pt-m">' + mark + esc(methodLabel(methods, m.id)) + '</span><span class="pt-m" dir="ltr">' + esc(m.number) + (m.holder ? ' · ' + esc(m.holder) : '') + '</span></div>' +
            (ins ? '<p class="pt-m">' + esc(ins) + '</p>' : '') +
            (/^https?:\/\//i.test(lnk) ? '<p class="pt-m"><a href="' + esc(lnk) + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">' + (lang() === 'en' ? 'Pay with this link' : 'ادفع من اللينك ده') + '</a></p>' : '');
        }).join('') : '<p class="pt-m">' + t('pay_no_methods') + '</p>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="' + WA + '" target="_blank" rel="noopener">' + t('contact_wa') + '</a></div>') +
        '</div>';
      h += '</div>';
      /* the receipt control lives on every row, in every status (see the card + table below) */
      h += '<div class="pt-pay-cards">';
      if (!rows.length) h += '<p class="pt-m">' + t('no_data') + '</p>';
      rows.forEach(function (p) {
        h += '<div class="pt-pcard">' +
          '<div class="pt-row"><span class="pt-m">' + t('th_period') + '</span><span>' + esc(receiptPeriod(p.period, lang() === 'en')) + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_amount') + '</span><span>' + (p.amount != null ? esc(receiptAmount(p.amount, lang() === 'en')) : '—') + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_method') + '</span><span>' + esc(methodLabel(methods, p.method)) + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_due_date') + '</span><span>' + esc(p.due_on ? fmtD(p.due_on) : '—') + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_status') + '</span><span class="pt-tag ' + payTag(p.status) + '">' + payLabel(p.status) + '</span></div>' +
          '<div class="pt-btn-row" style="margin-top:8px;flex-wrap:wrap;gap:8px;align-items:center">' +
            (p.receipt_path
              ? '<button class="btn sm ghost" type="button" data-rcreceipt="' + esc(p.receipt_path) + '">' + t('open_receipt') + '</button>'
              : '<span class="pt-m">' + (lang() === 'en' ? 'No receipt uploaded' : 'مفيش إيصال مرفوع') + '</span>') +
            (p.status === 'due' || p.status === 'partial'
              ? '<label class="btn sm">' + (p.receipt_path ? (lang() === 'en' ? 'Replace receipt' : 'استبدل الإيصال') : t('upload_receipt')) +
                '<input type="file" data-rcup="' + esc(p.id) + '" accept="image/jpeg,image/png,application/pdf" style="display:none"></label>'
              : '') +
            (p.status === 'paid' ? '<button class="btn sm ghost" type="button" data-rcprint="' + esc(p.id) + '">' + t('pay_print') + '</button>' : '') +
          '</div>' +
          '</div>';
      });
      h += '</div>';
      h += '<div class="pt-scroll pt-desk-only"><table class="pt-table"><thead><tr><th>' + t('th_period') + '</th><th>' + t('th_amount') + '</th><th>' + t('th_method') + '</th><th>' + t('th_due_date') + '</th><th>' + t('th_status') + '</th><th>' + (lang() === 'en' ? 'Receipt' : 'الإيصال') + '</th></tr></thead><tbody>';
      if (!rows.length) h += '<tr><td colspan="6">' + t('no_data') + '</td></tr>';
      rows.forEach(function (p) {
        h += '<tr><td>' + esc(receiptPeriod(p.period, lang() === 'en')) + '</td><td>' + (p.amount != null ? esc(receiptAmount(p.amount, lang() === 'en')) : '—') + '</td><td>' + esc(methodLabel(methods, p.method)) + '</td><td>' + esc(p.due_on ? fmtD(p.due_on) : '—') + '</td><td><span class="pt-tag ' + payTag(p.status) + '">' + payLabel(p.status) + '</span></td>' +
          '<td>' + (p.receipt_path
            ? '<button class="btn sm ghost" type="button" data-rcreceipt="' + esc(p.receipt_path) + '">' + t('open_receipt') + '</button>'
            : '<span class="pt-m">' + (lang() === 'en' ? 'No receipt uploaded' : 'مفيش إيصال مرفوع') + '</span>') +
            (p.status === 'due' || p.status === 'partial'
              ? ' <label class="btn sm">' + (p.receipt_path ? (lang() === 'en' ? 'Replace' : 'استبدل') : (lang() === 'en' ? 'Upload' : 'ارفع')) +
                '<input type="file" data-rcup="' + esc(p.id) + '" accept="image/jpeg,image/png,application/pdf" style="display:none"></label>'
              : '') + '</td></tr>';
      });
      h += '</tbody></table></div>';
      box.innerHTML = h;
      box.querySelectorAll('[data-rcprint]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-rcprint');
          var p = rows.filter(function (x) { return x.id === id; })[0];
          if (p) printReceipt(p, (me && me.full_name) || '', p.person_code || (me && me.person_code) || '', methods);
        });
      });
      box.querySelectorAll('[data-rcreceipt]').forEach(function (b) {
        b.addEventListener('click', function () { p6open('receipts', b.getAttribute('data-rcreceipt'), false); });
      });
      box.querySelectorAll('[data-rcup]').forEach(function (inp) {
        inp.addEventListener('change', function () {
          var id = inp.getAttribute('data-rcup');
          var row = rows.filter(function (x) { return x.id === id; })[0];
          uploadReceipt(inp.files && inp.files[0], row, inp);
        });
      });
    }, function () { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; });
  }

  try { window.__studentPayments = studentPayments; } catch (e) {}
  try { window.__studentP8 = p8student; } catch (e) {}

  function uploadReceipt(file, cur, inpEl) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { flash(t('receipt_big')); return; }
    var okTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (okTypes.indexOf(file.type) < 0) { flash(t('receipt_type')); return; }
    var ext = (String(file.name).split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var path = me.id + '/' + Date.now() + '.' + ext;
    if (/[?&]dry=1/.test(location.search)) {
      try {
        window.__dryLast = { path: path, payload: { receipt_path: path, storage: 'r2', status: 'pending_review' }, payment: (cur && cur.id) || null };
        console.log('[dry] receipt ' + path);
      } catch (e) {}
      return;
    }
    var inp = inpEl || document.getElementById('rcFile');
    if (inp) inp.disabled = true;
    p6upload('receipts', path, file, function (rErr) {
      if (rErr) { if (inp) inp.disabled = false; bad(); console.error(rErr); return; }
      if (!cur || !cur.id) { if (inp) inp.disabled = false; bad(); return; }
      /* a receipt may only be attached to a due or partial payment (the row policy says so), so the
         update has to come back with the row it changed - otherwise the student is told it worked
         while nothing was saved */
      sb.from('payments').update({ receipt_path: path, storage: 'r2', status: 'pending_review' }).eq('id', cur.id).select('id').then(function (w) {
        if (inp) inp.disabled = false;
        if (w.error || !(w.data && w.data.length)) { bad(); console.error(w.error || 'receipt not attached'); return; }
        ok(t('receipt_ok'));
        studentPayments();
      });
    });
  }

  function renderPaymentsAdmin() {
    var box = document.getElementById('payAdmin');
    if (!box) return;
    Promise.all([
      sb.from('payments').select('id,student_id,period,status,amount,method,reference,due_on,receipt_path,paid_on,created_at').order('created_at', { ascending: false }),
      sb.from('profiles').select('id,full_name,email,phone,role').in('role', ['student', 'teacher']),
      memoRead('pm', function () { return sb.from('settings').select('value').eq('key', 'payment_methods').maybeSingle(); })
    ]).then(function (res) {
      if (res[0].error) { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; console.error(res[0].error); return; }
      var rows = res[0].data || [], people = res[1].data || [];
      var methods = (res[2] && res[2].data && res[2].data.value && res[2].data.value.methods) || [];
      var nm = {}, ph = {}, studs = [];
      people.forEach(function (p) {
        nm[p.id] = p.full_name || p.email;
        ph[p.id] = p.phone || '';
        if (p.role === 'student') studs.push(p);
      });
      var isTestRow = function (id) {
        var pp = null;
        for (var ii = 0; ii < people.length; ii++) { if (people[ii].id === id) { pp = people[ii]; break; } }
        var ss = ((nm[id] || '') + ' ' + ((pp && pp.email) || '')).trim();
        return /(^|\s)TEST(\s|$)/i.test(ss) || /@stepsy\.test$/i.test(ss);
      };
      rows = rows.filter(function (p) { return !isTestRow(p.student_id); });
      studs = studs.filter(function (s) { return !isTestRow(s.id); });
      var late = rows.filter(isLate), wait = rows.filter(function (p) { return p.status === 'pending_review'; });
      var h = '<div class="pt-grid">' +
        '<button class="glass pt-mini" type="button" data-pf="late" style="text-align:start;cursor:pointer"><span class="pt-k">' + t('pay_late') + '</span><p class="pt-v">' + late.length + '</p></button>' +
        '<button class="glass pt-mini" type="button" data-pf="wait" style="text-align:start;cursor:pointer"><span class="pt-k">' + t('pay_waiting') + '</span><p class="pt-v">' + wait.length + '</p></button>' +
        '</div>';
      h += '<form class="pt-form" data-act="record-pay"><label><span>' + t('student_lbl') + '</span><select name="student_id" required>' +
        studs.map(function (s) { return '<option value="' + s.id + '">' + esc(nm[s.id] || '') + '</option>'; }).join('') + '</select></label>' +
        '<label><span>' + t('th_period') + '</span><input name="period" type="text" placeholder="2026-12" required></label>' +
        '<label><span>' + t('th_amount') + '</span><input name="amount" type="number" step="0.01" required></label>' +
        '<label><span>' + t('th_method') + '</span><select name="method">' + methods.map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(methodLabel(methods, m.id)) + '</option>'; }).join('') + '</select></label>' +
        '<label><span>' + t('reference') + '</span><input name="reference" type="text"></label>' +
        '<label><span>' + t('th_status') + '</span><select name="status"><option value="paid">' + t('pay_paid') + '</option><option value="due">' + t('pay_due') + '</option></select></label>' +
        '<label><span>' + t('paid_on') + '</span><input name="paid_on" type="date"></label>' +
        '<label><span>' + t('th_due_date') + '</span><input name="due_on" type="date"></label>' +
        '<button class="btn sm" type="submit">' + t('record_pay') + '</button></form>';
      h += '<div class="pt-filters"><label><span>' + t('filter') + '</span><select id="payFilter">' +
        [['all', 'filter_all'], ['late', 'pay_late'], ['wait', 'pay_waiting'], ['paid', 'pay_paid']].map(function (o) {
          return '<option value="' + o[0] + '"' + (payFilter === o[0] ? ' selected' : '') + '>' + t(o[1]) + '</option>';
        }).join('') + '</select></label></div>';
      h += '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('student_lbl') + '</th><th>' + t('th_period') + '</th><th>' + t('th_amount') + '</th><th>' + t('th_method') + '</th><th>' + t('th_status') + '</th><th>' + t('th_due_date') + '</th><th></th></tr></thead><tbody>';
      var view = rows.filter(function (p) {
        if (payFilter === 'late') return isLate(p);
        if (payFilter === 'wait') return p.status === 'pending_review';
        if (payFilter === 'paid') return p.status === 'paid';
        return true;
      });
      if (!view.length) h += '<tr><td colspan="7">' + t('no_data') + '</td></tr>';
      view.forEach(function (p) {
        var acts = '';
        if (p.status === 'pending_review') acts += '<button class="btn sm" type="button" data-pay-act="confirm" data-id="' + p.id + '">' + t('confirm') + '</button> ';
        if (p.receipt_path) acts += '<button class="btn sm ghost" type="button" data-pay-act="receipt" data-path="' + esc(p.receipt_path) + '">' + t('open_receipt') + '</button> ';
        if (p.status !== 'paid' && ph[p.student_id]) acts += '<button class="btn sm ghost" type="button" data-pay-act="remind" data-id="' + p.id + '" data-phone="' + esc(ph[p.student_id]) + '" data-period="' + esc(p.period || '') + '" data-amount="' + esc(p.amount == null ? '' : p.amount) + '">' + t('remind') + '</button>';
        h += '<tr><td>' + esc(nm[p.student_id] || '') + '</td><td dir="ltr">' + esc(p.period || '') + '</td><td>' + (p.amount != null ? esc(p.amount) : '—') + '</td>' +
          '<td>' + esc(methodLabel(methods, p.method)) + '</td><td><span class="pt-tag ' + payTag(p.status) + '">' + payLabel(p.status) + '</span></td>' +
          '<td>' + esc(p.due_on ? fmtD(p.due_on) : '—') + '</td><td class="pt-act">' + acts + '</td></tr>';
      });
      h += '</tbody></table></div>';
      box.innerHTML = h;

      var pf = document.getElementById('payFilter');
      if (pf) pf.addEventListener('change', function () { payFilter = this.value; renderPaymentsAdmin(); });
      Array.prototype.forEach.call(box.querySelectorAll('[data-pf]'), function (b) {
        b.addEventListener('click', function () {
          payFilter = this.getAttribute('data-pf') === 'late' ? 'late' : 'wait';
          renderPaymentsAdmin();
        });
      });
      Array.prototype.forEach.call(box.querySelectorAll('[data-pay-act]'), function (b) {
        b.addEventListener('click', function () {
          var act = this.getAttribute('data-pay-act');
          if (act === 'confirm') {
            if (!confirm(t('pay_confirm_q'))) return;
            b.disabled = true;
            sb.rpc('admin_confirm_payment', { p_payment_id: b.getAttribute('data-id') }).then(function (r) {
              b.disabled = false;
              if (r.error) { bad(); console.error(r.error); return; }
              ok(t('pay_confirmed')); renderPaymentsAdmin();
            });
          } else if (act === 'receipt') {
            b.disabled = false;
            p6open('receipts', b.getAttribute('data-path'), false);
          } else if (act === 'remind') {
            var phone = String(b.getAttribute('data-phone') || '').replace(/[^0-9]/g, '');
            var msg = t('remind_msg').replace('{period}', b.getAttribute('data-period')).replace('{amount}', b.getAttribute('data-amount'));
            window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
          }
        });
      });
      var rf = box.querySelector('form[data-act="record-pay"]');
      if (rf) rf.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!busyOn(rf)) return;
        var st = rf.status.value;
        var goPay = st === 'due'
          ? sb.from('payments').insert({ student_id: rf.student_id.value, period: rf.period.value.trim(), amount: Number(rf.amount.value), method: rf.method.value || null, reference: rf.reference.value.trim() || null, due_on: rf.due_on.value || null, status: 'due' })
          : sb.rpc('admin_record_payment', {
              p_student_id: rf.student_id.value,
              p_period: rf.period.value.trim(),
              p_amount: Number(rf.amount.value),
              p_method: rf.method.value || null,
              p_reference: rf.reference.value.trim() || null,
              p_paid_on: rf.paid_on.value || null,
              p_due_on: rf.due_on.value || null
            });
        goPay.then(function (r) {
          if (r.error) { bad(); console.error(r.error); busyOff(rf); return; }
          ok(t('pay_recorded')); busyOff(rf); renderPaymentsAdmin();
        });
      });
    });
  }

  /* ---------- phase 1: trust foundation ---------- */
  var IDLE_MS = 30 * 60 * 1000, idleTimer = null, idleArmed = false;

  var offlineProbe = false;
  function offlineBar() {
    var bar = document.getElementById('ptOffline');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'ptOffline';
      bar.className = 'pt-offline';
      bar.setAttribute('role', 'status');
      bar.textContent = t('offline');
      document.body.appendChild(bar);
      window.addEventListener('online', function () { offlineBar(); });
      window.addEventListener('offline', function () { offlineBar(); });
    }
    if (navigator.onLine) { bar.style.display = 'none'; return; }
    /* navigator.onLine reads false on devices that are online: a flaky adapter, a suspended tab,
       a proxy. Ask the site itself before telling the student they are offline, and only show the
       bar when that request fails - the bar used to appear for a moment and then stay. */
    if (offlineProbe) return;
    offlineProbe = true;
    var settle = function (ok) {
      offlineProbe = false;
      bar.style.display = ok ? 'none' : '';
    };
    var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); settle(false); }, 6000);
    fetch('/site.webmanifest?ping=' + Date.now(), { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { clearTimeout(timer); settle(!!(r && r.ok)); },
            function () { clearTimeout(timer); settle(false); });
  }

  function armIdle() {
    if (idleArmed) return;
    idleArmed = true;
    var bump = function () { clearTimeout(idleTimer); idleTimer = setTimeout(idleOut, IDLE_MS); };
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) {
      document.addEventListener(ev, bump, { passive: true });
    });
    document.addEventListener('visibilitychange', bump);
    bump();
  }

  function idleOut() {
    try { sessionStorage.setItem('stepsy-msg', t('idle_out')); } catch (e) {}
    sb.auth.signOut().then(function () { location.href = '/login'; });
  }

  function passScore(v) {
    if (!v) return 0;
    var s = 0;
    if (v.length >= 8) s++;
    if (v.length >= 12) s++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
    if (/[0-9]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    return Math.min(3, Math.max(1, s - 1));
  }
  function strengthLabel(s) { return s >= 3 ? t('strong') : (s === 2 ? t('medium') : t('weak')); }

  function closeAccount(restore) {
    var p = document.getElementById('acctPanel');
    if (!p || p.hidden) return;
    p.hidden = true;
    if (restore && window.__acctY != null) {
      try { window.scrollTo({ top: window.__acctY }); } catch (e) { window.scrollTo(0, window.__acctY); }
    }
  }

  function toggleAccount() {
    var p = document.getElementById('acctPanel');
    if (p && !p.hidden) { closeAccount(true); return; }
    if (!p) {
      buildAccount();
      p = document.getElementById('acctPanel');
      if (!p) return;
    }
    window.__acctY = window.pageYOffset || 0;
    p.hidden = false;
    try { p.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
    if (!window.__acctBound) {
      window.__acctBound = true;
      document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeAccount(true); });
      document.addEventListener('click', function (ev) {
        var panel = document.getElementById('acctPanel');
        if (!panel || panel.hidden) return;
        var btn = document.getElementById('liveAcct');
        if (panel.contains(ev.target) || (btn && btn.contains(ev.target))) return;
        closeAccount(true);
      }, true);
    }
  }

  /* Arabic -> Latin suggestion for the English name; the student edits it before sending */
  var TR_AR = { 'ء': '', 'آ': 'a', 'أ': 'a', 'إ': 'e', 'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'g', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ى': 'a', 'ة': 'a', 'ؤ': 'o', 'ئ': 'e', 'ٱ': 'a' };
  function trAr(txt) {
    var out = String(txt || '').split('').map(function (ch) { return TR_AR[ch] !== undefined ? TR_AR[ch] : ch; }).join('');
    out = out.replace(/\s+/g, ' ').trim();
    return out.split(' ').map(function (w) { return w ? w.charAt(0).toUpperCase() + w.slice(1) : w; }).join(' ');
  }

  function buildAccount() {
    if (document.getElementById('acctPanel')) return;
    var sec = document.createElement('section');
    sec.id = 'acctPanel';
    sec.className = 'glass pt-mini pt-acct';
    sec.innerHTML =
      '<div class="pt-row"><span class="pt-k">' + t('account') + '</span>' +
      '<button class="btn sm ghost" type="button" id="acctClose">' + t('close') + '</button></div>' +
      '<div class="pt-form">' +
      '<label><span>' + t('acct_name') + '</span><input id="acctName" type="text"></label>' +
      '<label><span>' + t('acct_name_en') + '</span><div class="pt-btn-row"><input id="acctNameEn" type="text" dir="ltr"><button class="btn sm ghost" type="button" id="acctNameSug">' + t('name_suggest') + '</button></div><small class="pt-m">' + t('acct_name_hint') + '</small></label>' +
      '<label><span>' + t('my_id') + '</span><div class="pt-btn-row"><input id="acctId" type="text" dir="ltr" readonly style="font-weight:700;letter-spacing:1px"><button class="btn sm ghost" type="button" id="acctIdCopy">' + t('id_copy') + '</button></div></label>' +
      '<label><span>' + t('acct_email') + '</span><input id="acctEmail" type="email" dir="ltr" readonly></label>' +
      '<label><span>' + t('acct_phone') + '</span><input id="acctPhone" type="tel" dir="ltr" inputmode="tel" placeholder="+20 1x xxx xxxx"></label>' +
      '<label><span>' + t('acct_lang') + '</span><select id="acctLang"><option value="ar">العربية</option><option value="en">English</option></select></label>' +
      '<button class="btn sm" type="button" id="acctSave">' + t('save_changes') + '</button>' +
      '</div>' +
      '<div class="pt-form pt-pass">' +
      '<label><span>' + t('new_pass') + '</span><input id="pw1" type="password" dir="ltr" autocomplete="new-password"></label>' +
      '<div class="pt-pwbar"><i id="pwbar"></i></div><small class="pt-m" id="pwlab"></small>' +
      '<label><span>' + t('confirm_pass') + '</span><input id="pw2" type="password" dir="ltr" autocomplete="new-password"></label>' +
      '<button class="btn sm" type="button" id="pwSave">' + t('change_pass') + '</button>' +
      '</div>' +
      '<div class="pt-btn-row"><button class="btn sm ghost" type="button" id="signoutAll">' + t('signout_all') + '</button></div>' +
      '<p class="pt-msg" id="acctMsg" role="status" aria-live="polite" style="display:none"></p>';
    var lb = document.getElementById('liveBody');
    if (lb && lb.parentNode === live) live.insertBefore(sec, lb); else live.appendChild(sec);

    var n = document.getElementById('acctName'), e = document.getElementById('acctEmail'),
        ph = document.getElementById('acctPhone'), lg = document.getElementById('acctLang'),
        msg = document.getElementById('acctMsg');
    n.value = me.full_name || '';
    var nEn = document.getElementById('acctNameEn');
    if (nEn) nEn.value = me.name_en || trAr(me.full_name || '');
    var sugBtn = document.getElementById('acctNameSug');
    if (sugBtn) sugBtn.addEventListener('click', function () { if (nEn) nEn.value = trAr(n.value || ''); });
    e.value = me.email || '';
    (function () { var ai = document.getElementById('acctId'), ab = document.getElementById('acctIdCopy'); if (ai) ai.value = me.person_code || ''; if (ab) ab.addEventListener('click', function () { if (me.person_code) idCopy(ab, me.person_code); }); })();
    ph.value = me.phone || '';
    lg.value = (me.lang === 'en' || lang() === 'en') ? (me.lang || lang()) : (me.lang || 'ar');

    function say(text, okv) {
      msg.textContent = text || '';
      msg.className = 'pt-msg' + (okv ? ' ok' : ' err');
      msg.style.display = text ? '' : 'none';
    }

    document.getElementById('acctSave').addEventListener('click', function () {
      var v = ph.value.trim();
      if (v && !/^[+0-9 ()-]{7,20}$/.test(v)) { say(t('bad_phone'), false); return; }
      var btn = this; btn.disabled = true;
      var patch = { phone: v || null, lang: lg.value };
      var norm = function (x) { return String(x || '').replace(/\s+/g, ' ').trim(); };
      var wantAr = norm(n.value), wantEn = norm(nEn && nEn.value);
      var curAr = norm(me.full_name), curEn = norm(me.name_en);
      /* the English name goes on the certificate: letters of the Latin alphabet, spaces, dots,
         hyphens and apostrophes only, so an Arabic name can never end up in that column */
      if (wantEn && !/^[A-Za-z][A-Za-z .'-]{2,59}$/.test(wantEn)) { say(t('bad_name_en'), false); return; }
      var nameChanged = (wantAr && wantAr !== curAr) || (wantEn && wantEn !== curEn);
      sb.from('profiles').update(patch).eq('id', me.id).then(function (r) {
        btn.disabled = false;
        if (r.error) { say(t('error'), false); return; }
        me.phone = patch.phone; me.lang = patch.lang;
        if (nameChanged) {
          /* a name is not written straight to the account: it goes in as a request the office approves */
          var body = t('acct_name') + ': ' + curAr + (curEn ? ' / ' + curEn : '') + ' → ' + (wantAr || curAr) + (wantEn ? ' / ' + wantEn : '');
          sb.from('requests').insert({ student_id: me.id, type: 'name_change', status: 'open', body: body, new_name_ar: wantAr || null, new_name_en: wantEn || null }).then(function (rr) {
            if (rr.error) { say(t('error'), false); return; }
            say(t('name_req_sent'), true);
            try { if (window.STEPSY_REFRESH_REQS) window.STEPSY_REFRESH_REQS(); } catch (er2) {}
          });
        } else {
          say(t('acct_saved'), true);
        }
        if (patch.lang !== lang()) {
          try { localStorage.setItem('stepsy-lang', patch.lang); } catch (er) {}
          setTimeout(function () { location.reload(); }, 700);
        }
      });
    });

    var p1 = document.getElementById('pw1'), p2 = document.getElementById('pw2'),
        bar = document.getElementById('pwbar'), lab = document.getElementById('pwlab');
    p1.addEventListener('input', function () {
      var s = passScore(p1.value);
      bar.style.width = (s * 33) + '%';
      bar.className = s >= 3 ? 's3' : (s === 2 ? 's2' : (s === 1 ? 's1' : ''));
      lab.textContent = p1.value ? strengthLabel(s) : '';
    });
    document.getElementById('pwSave').addEventListener('click', function () {
      var btn = this;
      if (p1.value.length < 8) { say(t('pass_short'), false); return; }
      if (p1.value !== p2.value) { say(t('pass_mismatch'), false); return; }
      btn.disabled = true;
      sb.auth.updateUser({ password: p1.value }).then(function (r) {
        btn.disabled = false;
        if (r.error) { say(t('error') + ' ' + (r.error.message || ''), false); return; }
        p1.value = ''; p2.value = ''; bar.style.width = '0'; lab.textContent = '';
        say(t('pass_saved'), true);
      });
    });

    try { pwEnhance(document.getElementById('pw1')); pwEnhance(document.getElementById('pw2')); } catch (e) { console.error(e); }
    var acl = document.getElementById('acctClose');
    if (acl) acl.addEventListener('click', function () { closeAccount(true); });

    document.getElementById('signoutAll').addEventListener('click', function () {
      var btn = this;
      pAsk(t('ask_logout_all'), function () {
      btn.disabled = true;
      try { sessionStorage.setItem('stepsy-msg', t('logged_out')); } catch (e) {}
      sb.auth.signOut({ scope: 'global' }).then(function () { location.href = '/login'; });
      }, t('ask_logout_yes'));
    });
  }

  function pwEnhance(inp) {
    if (!inp || inp.getAttribute('data-pweye')) return;
    var holder = document.createElement('div');
    holder.className = 'pt-pwin';
    inp.parentNode.insertBefore(holder, inp);
    holder.appendChild(inp);
    inp.setAttribute('data-pweye', '1');
    var eye = document.createElement('button');
    eye.type = 'button'; eye.className = 'pt-eye';
    eye.textContent = t('pass_show');
    eye.addEventListener('click', function () {
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      eye.textContent = show ? t('pass_hide') : t('pass_show');
    });
    holder.appendChild(eye);
  }

  /* forgot password: neutral message + WhatsApp fallback (no promise of mail until SMTP exists) */
  function wireForgot(loginCard) {
    var form = loginCard.querySelector('form');
    if (!form || document.getElementById('forgotLink')) return;

    var pw = form.querySelector('input[type=password]');
    if (pw) pwEnhance(pw);

    var link = document.createElement('button');
    link.type = 'button'; link.id = 'forgotLink'; link.className = 'pt-link';
    link.textContent = t('forgot');
    form.parentNode.insertBefore(link, form.nextSibling);

    var ov = document.createElement('div');
    ov.className = 'pt-modal'; ov.id = 'forgotModal'; ov.hidden = true;
    ov.innerHTML = '<div class="pt-modal-in" role="dialog" aria-modal="true" aria-labelledby="fmH">' +
      '<h3 id="fmH">' + t('forgot_title') + '</h3><p class="pt-m">' + t('forgot_sub') + '</p>' +
      '<input id="fmEmail" type="email" dir="ltr" placeholder="name@email.com" autocomplete="email">' +
      '<p class="pt-msg" id="fmMsg" role="status" aria-live="polite" style="display:none"></p>' +
      '<div class="pt-btn-row"><button class="btn sm" type="button" id="fmSend">' + t('send_link') + '</button>' +
      '<button class="btn sm ghost" type="button" id="fmClose">' + t('close') + '</button></div>' +
      '<div class="pt-wa"><p class="pt-m">' + t('wa_fallback') + '</p>' +
      '<a class="btn sm ghost" href="https://wa.me/message/Z7FOYX2NVGAII1" target="_blank" rel="noopener">' + t('wa_fallback_btn') + '</a></div>' +
      '</div>';
    document.body.appendChild(ov);

    function close() { ov.hidden = true; }
    function open() { ov.hidden = false; var i = document.getElementById('fmEmail'); if (i) i.focus(); }
    link.addEventListener('click', open);
    document.getElementById('fmClose').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) close(); });

    document.getElementById('fmSend').addEventListener('click', function () {
      var btn = this, m = document.getElementById('fmMsg');
      var em = (document.getElementById('fmEmail').value || '').trim();
      function say(txt) { m.textContent = txt; m.className = 'pt-msg ok'; m.style.display = ''; }
      if (!em || !/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(em)) { m.textContent = t('error'); m.className = 'pt-msg err'; m.style.display = ''; return; }
      btn.disabled = true;
      loadSdk(function () {
        var c = mkSB();
        c.auth.resetPasswordForEmail(em, { redirectTo: location.origin + '/reset' }).then(function () {
          btn.disabled = false;
          say(t('link_sent'));
        });
      });
    });
  }

  /* ---------- phase 5: teacher closes the session properly ---------- */
  var bellRows = [];

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function timeOf(x) {
    if (!x) return '';
    var d = new Date(x);
    if (isNaN(d.getTime())) return '';
    return clockText(tzClock(d, 'Africa/Cairo'), lang() === 'en');
  }

  function bellTitle(k) {
    var m = { session_cancelled: t('notif_session_cancelled'), session_postponed: t('notif_session_postponed') };
    return m[k] || (k || '');
  }

  function loadBell() {
    var btn = document.getElementById('notifBell');
    if (!btn || !me) return;
    bsel('notifications', function () { return sb.from('notifications').select('id,title,body,read_at,created_at').order('created_at', { ascending: false }).limit(40); }).then(function (r) {
      if (r.error) { console.error(r.error); return; }
      bellRows = r.data || [];
      var unread = bellRows.filter(function (n) { return !n.read_at; }).length;
      var b = btn.querySelector('.nb-count');
      if (!b) return;
      b.textContent = unread > 9 ? '9+' : String(unread);
      b.hidden = !unread;
      btn.hidden = false;
    });
  }

  function openBell() {
    var old = document.getElementById('bellModal');
    if (old) old.parentNode.removeChild(old);
    var ov = document.createElement('div');
    ov.className = 'pt-modal'; ov.id = 'bellModal';
    var h = '<div class="pt-modal-in pt-wide" role="dialog" aria-modal="true"><h3>' + t('notifications') + '</h3>';
    if (!bellRows.length) h += '<p class="pt-m">' + t('no_notifications') + '</p>';
    else {
      h += '<div class="nb-list">';
      bellRows.forEach(function (n) {
        h += '<div class="nb-row' + (n.read_at ? '' : ' unread') + '"><p class="nb-t">' + esc(bellTitle(n.title)) + '</p>' +
          (n.body ? '<p class="pt-m">' + esc(n.body) + '</p>' : '') +
          '<span class="nb-time" dir="ltr">' + esc(String(n.created_at || '').replace('T', ' ').slice(0, 16)) + '</span></div>';
      });
      h += '</div>';
    }
    h += '<div class="pt-btn-row"><button type="button" class="btn sm" id="nbAll">' + t('mark_all_read') + '</button>' +
      '<button type="button" class="btn sm ghost" id="nbClose">' + t('close') + '</button></div></div>';
    ov.innerHTML = h;
    document.body.appendChild(ov);
    function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); }
    document.getElementById('nbClose').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.getElementById('nbAll').addEventListener('click', function () {
      var btn = this; btn.disabled = true;
      var ids = bellRows.filter(function (n) { return !n.read_at; }).map(function (n) { return n.id; });
      if (!ids.length) { close(); return; }
      sb.from('notifications').update({ read_at: new Date().toISOString() }).in('id', ids).then(function (r) {
        if (r.error) { bad(); btn.disabled = false; return; }
        close(); loadBell();
      });
    });
  }

  /* teacher home: today's sessions + unsaved alert */
  function teacherToday(groups) {
    var box = document.getElementById('teachTop');
    if (!box) return;
    var now = new Date();
    var d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var d1 = new Date(d0.getTime() + 86400000);
    var gmap = {};
    groups.forEach(function (g) { gmap[g.id] = g; });
    q(sb.from('sessions').select('id,group_id,starts_at,status,topic,cancel_reason,created_at').gte('starts_at', d0.toISOString()).lt('starts_at', d1.toISOString()).order('starts_at'), function (today) {
      q(sb.from('sessions').select('id,group_id,starts_at,status').lt('starts_at', now.toISOString()).eq('status', 'scheduled'), function (missed) {
        var attBy = {};
        var ids = today.map(function (s) { return s.id; });
        function draw() {
        var h = '<h2 class="pt-sec-h">' + t('today_sessions') + '</h2>';
        if (!today.length) h += '<div class="glass pt-mini"><p class="pt-m">' + t('no_sessions_today') + '</p></div>';
        today.forEach(function (s) {
          var g = gmap[s.group_id] || {};
          var st = new Date(s.starts_at).getTime();
          var canStart = s.status === 'scheduled' && g.join_url && now.getTime() >= st - JOINCFG.before * 60000 && now.getTime() <= st + 5400000;
          var chip = s.status === 'held' ? 'scheduled' : (s.status || 'scheduled');
          var lbl = s.status === 'held' ? t('held_done') : (s.status === 'cancelled' ? t('holiday') : (s.status === 'postponed' ? t('postponed') : t('scheduled')));
          h += '<div class="glass pt-mini"><div class="ts-head"><span class="pt-k">' + esc(g.name || '') + '</span>' +
            '<span class="pt-chip ' + esc(chip) + '">' + esc(lbl) + '</span></div>' +
            '<p class="pt-v">' + esc(timeOf(s.starts_at)) + '</p>' +
            '<p class="pt-m">' + esc(s.topic || '—') + '</p>' +
            '<p class="pt-m">' + esc(attLine(s)) + '</p>' +
            (s.cancel_reason ? '<p class="pt-m">' + t('reason') + ': ' + esc(s.cancel_reason) + '</p>' : '') +
            '<div class="pt-btn-row">' +
            (g.join_url ? '<a class="btn sm' + (canStart ? '' : ' ghost') + '" href="' + esc(g.join_url) + '" target="_blank" rel="noopener">' + (canStart ? t('start_session') : t('zoom_link')) + '</a>' : '') +
            '<button class="btn sm" type="button" data-reg="' + esc(s.group_id) + '">' + t('register_session') + '</button>' +
            (s.status === 'scheduled' ? '<button class="btn sm ghost" type="button" data-cancel="' + esc(s.id) + '">' + t('cancel_session') + '</button>' +
              '<button class="btn sm ghost" type="button" data-post="' + esc(s.id) + '">' + t('postpone_session') + '</button>' : '') +
            '</div></div>';
        });
        if (missed.length) {
          h += '<div class="glass pt-mini pt-alert"><p class="pt-k">' + t('unsaved_sessions') + '</p><p class="pt-m">' +
            esc(t('unsaved_n').replace('{n}', String(missed.length))) + '</p></div>';
        }
        box.innerHTML = h;
        box.querySelectorAll('[data-reg]').forEach(function (b) {
          b.addEventListener('click', function () { teacherSession(b.dataset.reg, gmap[b.dataset.reg] || {}); });
        });
        box.querySelectorAll('[data-cancel]').forEach(function (b) {
          b.addEventListener('click', function () { sessionAction('cancel', b.dataset.cancel); });
        });
        box.querySelectorAll('[data-post]').forEach(function (b) {
          b.addEventListener('click', function () { sessionAction('postpone', b.dataset.post); });
        });
        }
        function attLine(s) {
          var a = attBy[s.id];
          if (!a) return t('no_attendance_yet');
          return t('sum_line').replace('{p}', String(a.p)).replace('{a}', String(a.a)).replace('{l}', String(a.l)).replace('{e}', String(a.e));
        }
        if (!ids.length) { draw(); return; }
        q(sb.from('attendance').select('session_id,status').in('session_id', ids), function (ar) {
          (ar || []).forEach(function (x) {
            var o = attBy[x.session_id] || (attBy[x.session_id] = { p: 0, a: 0, l: 0, e: 0 });
            if (x.status === 'present') o.p++; else if (x.status === 'absent') o.a++;
            else if (x.status === 'late') o.l++; else if (x.status === 'excused') o.e++;
          });
          draw();
        });
      });
    });
  }

  /* cancel / postpone a session, with a reason (and a new time for postpone) */
  function sessionAction(kind, sid) {
    var old = document.getElementById('sessModal');
    if (old) old.parentNode.removeChild(old);
    var ov = document.createElement('div');
    ov.className = 'pt-modal'; ov.id = 'sessModal';
    var nx = new Date(Date.now() + 86400000);
    var def = nx.getFullYear() + '-' + pad2(nx.getMonth() + 1) + '-' + pad2(nx.getDate()) + 'T18:00';
    ov.innerHTML = '<div class="pt-modal-in" role="dialog" aria-modal="true"><h3>' + t(kind === 'cancel' ? 'cancel_session' : 'postpone_session') + '</h3>' +
      '<div class="pt-form"><label><span>' + t('reason') + '</span><input id="saReason" type="text" maxlength="140"></label>' +
      (kind === 'postpone' ? '<label><span>' + t('new_time') + '</span><input id="saWhen" type="datetime-local" dir="ltr" value="' + def + '"></label>' : '') +
      '</div><p class="pt-msg" id="saMsg" role="status" aria-live="polite" style="display:none"></p>' +
      '<div class="pt-btn-row"><button class="btn sm" type="button" id="saGo">' + t('confirm') + '</button>' +
      '<button class="btn sm ghost" type="button" id="saClose">' + t('close') + '</button></div></div>';
    document.body.appendChild(ov);
    function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); }
    function say(txt) {
      var m = document.getElementById('saMsg');
      m.textContent = txt || ''; m.className = 'pt-msg err'; m.style.display = txt ? '' : 'none';
    }
    document.getElementById('saClose').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.getElementById('saGo').addEventListener('click', function () {
      var btn = this;
      var reason = document.getElementById('saReason').value.trim();
      if (!reason) { say(t('need_reason')); return; }
      var pr;
      if (kind === 'cancel') pr = sb.rpc('cancel_session', { p_session_id: sid, p_reason: reason });
      else {
        var w = document.getElementById('saWhen').value;
        if (!w) { say(t('need_time')); return; }
        pr = sb.rpc('postpone_session', { p_session_id: sid, p_new_starts_at: new Date(w + ':00+02:00').toISOString(), p_reason: reason });
      }
      btn.disabled = true;
      pr.then(function (r) {
        btn.disabled = false;
        if (r.error) { console.error(r.error); say(t('error')); return; }
        close(); ok(t('saved')); loadBell(); teacherView();
      });
    });
  }

  /* record a session: 4 states per student, homework, recording, rating, summary */
  function teacherSession(groupId, group) {
    var box = document.getElementById('attBox') || document.getElementById('teachTop');
    if (!box) return;
    box.innerHTML = '<div class="glass pt-mini"><p class="pt-m">' + t('loading') + '</p></div>';
    q(sb.from('students').select('id').eq('group_id', groupId), function (studs) {
      var ids = studs.map(function (s) { return s.id; });
      var namesQ = ids.length ? sb.rpc('people_directory') : Promise.resolve({ data: [] });
      namesQ.then(function (pr) {
        var names = {};
        ((pr && pr.data) || []).forEach(function (p) { names[p.id] = p.full_name; });
        q(sb.from('sessions').select('id,held_on,starts_at,status,topic,recording_url,rating,created_at,cancel_reason').eq('group_id', groupId).order('starts_at', { ascending: false }).limit(20), function (sessions) {
          var t0 = new Date();
          var defDate = t0.getFullYear() + '-' + pad2(t0.getMonth() + 1) + '-' + pad2(t0.getDate());
          var st = String(group.start_time || '18:00:00').slice(0, 5);
          var opts = [5, 4, 3, 2, 1].map(function (n) { return '<option value="' + n + '">' + new Array(n + 1).join('★') + '</option>'; }).join('');
          var rows = '';
          if (!ids.length) rows = '<tr><td colspan="3">' + t('no_students') + '</td></tr>';
          studs.forEach(function (s) {
            rows += '<tr><td><span>' + esc(names[s.id] || '') + '</span> <button class="rt-star" type="button" data-rate="' + esc(s.id) + '" data-nm="' + esc(names[s.id] || '') + '">★</button></td><td>' +
              '<select data-st="' + esc(s.id) + '" style="display:none">' +
              ['present', 'absent', 'late', 'excused'].map(function (v) {
                return '<option value="' + v + '"' + (v === 'present' ? ' selected' : '') + '>' + t(v) + '</option>';
              }).join('') + '</select>' +
              '<button class="pt-chip st-present" type="button" data-stb="' + esc(s.id) + '" data-st="present" style="min-height:40px;padding:6px 16px;cursor:pointer;font-size:14px">' + t('present') + '</button></td>' +
              '<td><label class="hw-tap"><input type="checkbox" data-hw="' + esc(s.id) + '"></label></td></tr>';
          });
          var past = sessions.filter(function (x) { return x.status === 'held'; });
          var pick = '<option value="">' + t('new_session') + '</option>' + past.map(function (x) {
            return '<option value="' + esc(x.id) + '">' + esc(String(x.held_on || '')) + (x.topic ? ' · ' + esc(x.topic) : '') + '</option>';
          }).join('');
          box.innerHTML = '<h2 class="pt-sec-h">' + t('register_session') + ' · ' + esc(group.name || '') + '</h2><div class="glass pt-mini">' +
            '<label><span>' + t('edit_recorded') + '</span><select id="tsPick">' + pick + '</select></label>' +
            '<div class="pt-form">' +
            '<label><span>' + t('date') + '</span><input id="tsDate" type="date" dir="ltr" value="' + defDate + '"><span class="pt-m" id="tsDateAr" style="display:block;margin-top:4px"></span></label>' +
            '<label><span>' + t('topic') + '</span><input id="tsTopic" type="text"></label>' +
            '<label><span>' + t('recording_url') + '</span><input id="tsRec" type="url" dir="ltr" placeholder="https://"></label>' +
            '<label><span>' + t('rating') + '</span><select id="tsRating">' + opts + '</select></label>' +
            '</div>' +
            '<p class="pt-sum" id="tsSum"></p>' +
            '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('th_name') + '</th><th>' + t('present') + '</th><th>' + t('homework') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
            '<div class="pt-btn-row"><button class="btn sm ghost" type="button" id="tsAll">' + t('all_present') + '</button>' +
            '<button class="btn sm" type="button" id="tsSave">' + t('save') + '</button>' +
            '<button class="btn sm ghost" type="button" id="tsClose">' + t('close') + '</button></div>' +
            '<p class="pt-msg" id="tsMsg" role="status" aria-live="polite" style="display:none"></p></div>';
          try { box.scrollIntoView({ block: 'start' }); } catch (e) { console.error(e); }

          var locked = false;
          var origStatus = {};
          function summarize() {
            var c = { present: 0, absent: 0, late: 0, excused: 0 };
            box.querySelectorAll('select[data-st]').forEach(function (sel) { c[sel.value] = (c[sel.value] || 0) + 1; });
            document.getElementById('tsSum').textContent = t('sum_line')
              .replace('{p}', c.present).replace('{a}', c.absent).replace('{l}', c.late).replace('{e}', c.excused);
          }
          function setLock(on) {
            locked = on;
            document.getElementById('tsSave').disabled = on;
            var m = document.getElementById('tsMsg');
            m.textContent = on ? t('locked_48') : '';
            m.className = 'pt-msg err';
            m.style.display = on ? '' : 'none';
          }
          function showDate() {
            var el = document.getElementById('tsDateAr');
            if (el) el.textContent = wordDate(document.getElementById('tsDate').value);
          }
          document.getElementById('tsDate').addEventListener('change', showDate);
          showDate();
          box.querySelectorAll('select[data-st]').forEach(function (sel) { sel.addEventListener('change', summarize); });
          function paintChip(sid, v) {
            var b = box.querySelector('button[data-stb="' + sid + '"]');
            if (!b) return;
            b.dataset.st = v;
            b.className = 'pt-chip st-' + v;
            b.textContent = t(v);
          }
          box.querySelectorAll('button[data-stb]').forEach(function (b) {
            b.addEventListener('click', function () {
              var sel = box.querySelector('select[data-st="' + b.dataset.stb + '"]');
              if (!sel) return;
              var order = ['present', 'absent', 'late', 'excused'];
              var nv = order[(order.indexOf(sel.value) + 1) % order.length];
              sel.value = nv;
              paintChip(b.dataset.stb, nv);
              summarize();
            });
          });
          summarize();

          function fill(sel) {
            box.querySelectorAll('select[data-st]').forEach(function (s2) { s2.value = 'present'; paintChip(s2.dataset.st, 'present'); });
            box.querySelectorAll('input[data-hw]').forEach(function (cb) { cb.checked = false; });
            origStatus = {};
            document.getElementById('tsTopic').value = '';
            document.getElementById('tsRec').value = '';
            setLock(false);
            if (!sel) { summarize(); return; }
            var sess = sessions.filter(function (x) { return x.id === sel; })[0];
            if (!sess) { summarize(); return; }
            document.getElementById('tsDate').value = String(sess.held_on || '').slice(0, 10);
            showDate();
            document.getElementById('tsTopic').value = sess.topic || '';
            document.getElementById('tsRec').value = sess.recording_url || '';
            if (sess.rating) document.getElementById('tsRating').value = String(sess.rating);
            var made = new Date(sess.created_at || 0).getTime();
            if (made && Date.now() - made > 48 * 3600 * 1000) setLock(true);
            sb.from('attendance').select('student_id,status,homework_done').eq('session_id', sess.id).then(function (ar) {
              ((ar.data) || []).forEach(function (a) {
                var s2 = box.querySelector('select[data-st="' + a.student_id + '"]');
                if (s2) { s2.value = a.status || 'present'; origStatus[a.student_id] = s2.value; paintChip(a.student_id, s2.value); }
                var cb = box.querySelector('input[data-hw="' + a.student_id + '"]');
                if (cb) cb.checked = !!a.homework_done;
              });
              summarize();
            });
          }
          document.getElementById('tsPick').addEventListener('change', function (e) { fill(e.target.value); });
          document.getElementById('tsAll').addEventListener('click', function () {
            box.querySelectorAll('select[data-st]').forEach(function (s2) { s2.value = 'present'; paintChip(s2.dataset.st, 'present'); });
            summarize();
          });
          document.getElementById('tsClose').addEventListener('click', function () { box.innerHTML = ''; });
          box.querySelectorAll('button[data-rate]').forEach(function (b) {
            b.addEventListener('click', function () {
              openRateStudent(b.dataset.rate, b.dataset.nm, group, document.getElementById('tsDate').value);
            });
          });
          document.getElementById('tsSave').addEventListener('click', function () {
            if (locked) return;
            var btn = this; btn.disabled = true;
            var rows2 = [];
            box.querySelectorAll('select[data-st]').forEach(function (sel) {
              var cb = box.querySelector('input[data-hw="' + sel.dataset.st + '"]');
              rows2.push({ student_id: sel.dataset.st, status: sel.value, homework_done: !!(cb && cb.checked) });
            });
            var d = document.getElementById('tsDate').value;
            if (!d) { btn.disabled = false; return; }
            var starts = new Date(d + 'T' + st + ':00+02:00').toISOString();
            var existing = sessions.filter(function (x) { return x.starts_at && new Date(x.starts_at).getTime() === new Date(starts).getTime(); })[0];
            if (existing && existing.status === 'held' && !window.confirm(t('edit_recorded_q'))) { btn.disabled = false; return; }
            sb.rpc('save_session', {
              p_group_id: groupId, p_starts_at: starts,
              p_topic: document.getElementById('tsTopic').value.trim() || null,
              p_recording_url: document.getElementById('tsRec').value.trim() || null,
              p_rating: Number(document.getElementById('tsRating').value) || null,
              p_rows: rows2
            }).then(function (r) {
              btn.disabled = false;
              if (r.error) { console.error(r.error); bad(); return; }
              ok(t('session_saved'));
              teacherView();
            });
          });
        });
      });
    });
  }

  /* ---------- ratings: teacher -> student, admin -> teacher ---------- */
  function rtCriteria(role, cb) {
    (role === 'teacher' ? sb.rpc('rating_criteria', { p_role: 'teacher' }) : bsel('rating_criteria', function () { return sb.rpc('rating_criteria', { p_role: 'student' }); })).then(function (r) {
      var crit = (r && !r.error && r.data) || [];
      if (crit.length) { cb(crit); return; }
      sb.from('settings').select('value').eq('key', role === 'teacher' ? 'rating_criteria_teacher' : 'rating_criteria_student').maybeSingle().then(function (r2) {
        var v = (r2 && r2.data && r2.data.value) || {};
        cb(v.criteria || []);
      });
    });
  }
  function rtStars(key, label) {
    var o = '';
    for (var n = 5; n >= 1; n--) o += '<option value="' + n + '">' + new Array(n + 1).join('★') + '</option>';
    return '<label class="rt-row"><span>' + esc(label) + '</span><select data-rt="' + esc(key) + '">' + o + '</select></label>';
  }
  function openRateStudent(sid, name, group, dateStr) {
    var old = document.getElementById('rtModal');
    if (old) old.parentNode.removeChild(old);
    var ov = document.createElement('div');
    ov.className = 'pt-modal'; ov.id = 'rtModal';
    ov.innerHTML = '<div class="pt-modal-in" role="dialog" aria-modal="true"><h3>' + t('rt_rate_h') + ' · ' + esc(name || '') + '</h3><div id="rtBody"><p class="pt-m">' + t('loading') + '</p></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov && ov.parentNode) ov.parentNode.removeChild(ov); });
    rtCriteria('student', function (crit) {
      var per = dateStr || todayStr();
      var rowsH = crit.map(function (c) { return rtStars(c.key, lang() === 'en' ? (c.en || c.ar) : (c.ar || c.en)); }).join('');
      document.getElementById('rtBody').innerHTML = '<div class="pt-form">' + rowsH + '</div>' +
        '<label><span>' + t('rt_comment') + '</span><input id="rtComment" type="text" maxlength="200"></label>' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="rtSave">' + t('save') + '</button>' +
        '<button class="btn sm ghost" type="button" id="rtCancel">' + t('close') + '</button></div>' +
        '<p class="pt-msg" id="rtMsg" role="status" aria-live="polite" style="display:none"></p>';
      document.getElementById('rtCancel').addEventListener('click', function () { ov.parentNode.removeChild(ov); });
      document.getElementById('rtSave').addEventListener('click', function () {
        var btn = this; btn.disabled = true;
        var scores = {};
        ov.querySelectorAll('select[data-rt]').forEach(function (s) { scores[s.dataset.rt] = Number(s.value) || 0; });
        var row = {
          subject_id: sid, subject_role: 'student', rater_id: me.id, rater_role: 'teacher',
          source: 'session', period_key: per, group_id: (group && group.id) || null,
          level_no: (group && group.level_no) || null, scores: scores,
          comment: (document.getElementById('rtComment').value || '').trim() || null,
          visible_to_subject: true
        };
        sb.from('ratings').select('id').eq('subject_id', sid).eq('source', 'session').eq('period_key', per).limit(1).then(function (ex) {
          var hit = (ex.data || [])[0];
          var p = hit ? sb.from('ratings').update(row).eq('id', hit.id) : sb.from('ratings').insert(row);
          p.then(function (r2) {
            btn.disabled = false;
            if (r2.error) {
              console.error(r2.error);
              var m = document.getElementById('rtMsg');
              m.className = 'pt-msg err'; m.textContent = t('error'); m.style.display = '';
              return;
            }
            ok(t('rt_saved'));
            if (ov.parentNode) ov.parentNode.removeChild(ov);
          });
        });
      });
    });
  }
  function renderMyRating(el) {
    if (!el) return;
    bsel('ratings', function () { return sb.from('ratings').select('scores,score,comment,created_at').eq('subject_id', me.id).eq('visible_to_subject', true).order('created_at', { ascending: false }).limit(50); }).then(function (r) {
      var rows = r.data || [];
      rtCriteria('student', function (crit) {
        if (!rows.length) { el.innerHTML = '<p class="pt-m">' + t('rt_none') + '</p>'; return; }
        var sum = 0, avg = {};
        rows.forEach(function (row) {
          sum += Number(row.score || 0);
          crit.forEach(function (c) { var v = Number((row.scores || {})[c.key] || 0); if (v) avg[c.key] = (avg[c.key] || 0) + v; });
        });
        var comp = rows.length ? sum / rows.length : 0;
        crit.forEach(function (c) { if (avg[c.key]) avg[c.key] = avg[c.key] / rows.length; });
        var h = '<div class="rt-hero"><div class="rt-big" dir="ltr">' + comp.toFixed(0) + '<small>/100</small></div>' +
          '<div class="rt-hero-side"><span class="rt-grade">' + esc(gradeOf(comp)) + '</span><span class="pt-m">' + t('rt_level_avg') + '</span></div></div>';
        crit.forEach(function (c) {
          var v = Number(avg[c.key] || 0);
          h += '<div class="rt-bar-row"><span class="rt-lb">' + esc(lang() === 'en' ? (c.en || c.ar) : (c.ar || c.en)) + ' <small>' + c.weight + '%</small></span>' +
            '<span class="rt-bar"><i style="width:' + (v / 5 * 100) + '%"></i></span>' +
            '<span class="rt-num" dir="ltr">' + (Math.round(v * 10) / 10) + '/5</span></div>';
        });
        if (rows[0] && rows[0].comment) h += '<p class="rt-note">' + esc(rows[0].comment) + '</p>';
        el.innerHTML = h;
      });
    });
  }

  /* teacher student file: level, attendance, last sessions, my notes */
  function teacherStudentFile(sid, name) {
    var old = document.getElementById('tstModal');
    if (old) old.parentNode.removeChild(old);
    var ov = document.createElement('div');
    ov.className = 'pt-modal'; ov.id = 'tstModal';
    ov.innerHTML = '<div class="pt-modal-in pt-wide" role="dialog" aria-modal="true"><h3>' + t('student_file') + ' · ' + esc(name || '') + '</h3>' +
      '<div id="tsfBody"><p class="pt-m">' + t('loading') + '</p></div>' +
      '<div class="pt-form"><label><span>' + t('add_note') + '</span><input id="tsfNote" type="text" maxlength="400"></label></div>' +
      '<p class="pt-msg" id="tsfMsg" role="status" aria-live="polite" style="display:none"></p>' +
      '<div class="pt-btn-row"><button class="btn sm" type="button" id="tsfSave">' + t('save') + '</button>' +
      '<button class="btn sm ghost" type="button" id="tsfClose">' + t('close') + '</button></div></div>';
    document.body.appendChild(ov);
    function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); }
    document.getElementById('tsfClose').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });

    function drawNotes() {
      sb.from('student_notes').select('id,body,created_at').eq('student_id', sid).order('created_at', { ascending: false }).then(function (nr) {
        var list = nr.data || [];
        var nb = document.getElementById('tsfNotes');
        if (!nb) return;
        nb.innerHTML = list.length ? list.map(function (n) {
          return '<div class="nb-row"><p class="nb-t">' + esc(n.body) + '</p><span class="nb-time" dir="ltr">' +
            esc(String(n.created_at || '').replace('T', ' ').slice(0, 16)) + '</span></div>';
        }).join('') : '<p class="pt-m">' + t('no_notes') + '</p>';
      });
    }

    sb.from('student_progress').select('level_no,attendance_pct,absences,lates,held,total').eq('student_id', sid).maybeSingle().then(function (r) {
      var p = r.data || {};
      var h = '<div class="pt-grid">' +
        '<div class="glass pt-mini"><span class="pt-k">' + t('level') + '</span><p class="pt-v">' + esc(p.level_no == null ? '—' : p.level_no) + '</p></div>' +
        '<div class="glass pt-mini"><span class="pt-k">' + t('att_pct') + '</span><p class="pt-v">' + (p.attendance_pct == null ? '—' : esc(p.attendance_pct) + '%') + '</p></div>' +
        '<div class="glass pt-mini"><span class="pt-k">' + t('absent_n') + '</span><p class="pt-v">' + esc(p.absences == null ? 0 : p.absences) + '</p></div>' +
        '</div><h2 class="pt-sec-h">' + t('notes_h') + '</h2><div class="nb-list" id="tsfNotes"></div>';
      document.getElementById('tsfBody').innerHTML = h;
      drawNotes();
    });

    document.getElementById('tsfSave').addEventListener('click', function () {
      var btn = this;
      var body = document.getElementById('tsfNote').value.trim();
      var m = document.getElementById('tsfMsg');
      if (!body) { m.textContent = t('error'); m.className = 'pt-msg err'; m.style.display = ''; return; }
      btn.disabled = true;
      sb.from('student_notes').insert({ student_id: sid, author_id: me.id, body: body }).then(function (r) {
        btn.disabled = false;
        if (r.error) { console.error(r.error); m.textContent = t('error'); m.className = 'pt-msg err'; m.style.display = ''; return; }
        document.getElementById('tsfNote').value = '';
        m.textContent = t('saved'); m.className = 'pt-msg ok'; m.style.display = '';
        drawNotes();
      });
    });
  }

  /* teacher: upcoming sessions (next 30 days) with cancel/postpone */
  var upWindow = 7;
  function teacherUpcoming(groups) {
    var box = document.getElementById('teachNext');
    if (!box) return;
    var gmap = {};
    groups.forEach(function (g) { gmap[g.id] = g; });
    var now = new Date();
    var d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var end = new Date(d0.getTime() + upWindow * 86400000);
    q(sb.from('sessions').select('id,group_id,starts_at,status,topic,cancel_reason').gte('starts_at', new Date(d0.getTime() + 86400000).toISOString()).lt('starts_at', end.toISOString()).order('starts_at').limit(40), function (list) {
      var h = '<h2 class="pt-sec-h">' + t('upcoming_sessions') + '</h2>' +
        '<div class="pt-btn-row"><button class="btn sm ' + (upWindow === 7 ? '' : 'ghost') + '" type="button" data-win="7">' + t('week_view') + '</button>' +
        '<button class="btn sm ' + (upWindow === 31 ? '' : 'ghost') + '" type="button" data-win="31">' + t('month_view') + '</button></div>';
      if (!list.length) { h += '<div class="glass pt-mini"><p class="pt-m">' + t('no_upcoming_sessions') + '</p></div>'; }
      else {
        h += '<div class="glass pt-mini"><div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('date') + '</th><th>' + t('group') + '</th><th>' + t('topic') + '</th><th>' + t('th_status') + '</th><th></th></tr></thead><tbody>';
        list.forEach(function (s) {
          var g = gmap[s.group_id] || {};
          var lbl = s.status === 'cancelled' ? t('holiday') : (s.status === 'postponed' ? t('postponed') : t('scheduled'));
          h += '<tr><td' + dirltr() + '>' + esc(dayOf(s.starts_at)) + (lang() === 'en' ? ' · ' : '، ') + esc(timeOf(s.starts_at)) + '</td><td>' + esc(g.name || '') + '</td>' +
            '<td>' + esc(s.topic || '—') + '</td><td><span class="pt-chip ' + esc(s.status || 'scheduled') + '">' + esc(lbl) + '</span></td>' +
            '<td><div class="pt-btn-row">' +
            (s.status === 'scheduled' ? '<button class="btn sm danger" type="button" data-cancel="' + esc(s.id) + '">' + t('cancel_session') + '</button>' +
              '<button class="btn sm ghost" type="button" data-post="' + esc(s.id) + '">' + t('postpone_session') + '</button>' : '') +
            '</div></td></tr>';
        });
        h += '</tbody></table></div></div>';
      }
      box.innerHTML = h;
      box.querySelectorAll('[data-win]').forEach(function (b) { b.addEventListener('click', function () { upWindow = Number(b.dataset.win) || 7; teacherUpcoming(groups); }); });
      box.querySelectorAll('[data-cancel]').forEach(function (b) { b.addEventListener('click', function () { sessionAction('cancel', b.dataset.cancel); }); });
      box.querySelectorAll('[data-post]').forEach(function (b) { b.addEventListener('click', function () { sessionAction('postpone', b.dataset.post); }); });
    });
  }

  function wordDate(v) {
    if (!v) return '';
    var d = new Date(v + 'T12:00:00');
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  function dayOf(x) {
    if (!x) return '';
    return new Date(x).toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'short' });
  }

  /* ---------- phase 5: teacher leave requests ---------- */
  function teacherLeave() {
    var box = document.getElementById('teachLeave');
    if (!box) return;
    var today = new Date();
    var def = today.getFullYear() + '-' + pad2(today.getMonth() + 1) + '-' + pad2(today.getDate());
    var h = '<h2 class="pt-sec-h">' + t('leave_h') + '</h2><div class="glass pt-mini">' +
      '<div class="pt-form">' +
      '<label><span>' + t('from_date') + '</span><input id="lvFrom" type="date" dir="ltr" value="' + def + '"><span class="pt-m" id="lvFromAr" style="display:block;margin-top:4px"></span></label>' +
      '<label><span>' + t('to_date') + '</span><input id="lvTo" type="date" dir="ltr" value="' + def + '"><span class="pt-m" id="lvToAr" style="display:block;margin-top:4px"></span></label>' +
      '<label><span>' + t('reason') + '</span><input id="lvReason" type="text" maxlength="200"></label>' +
      '</div>' +
      '<div class="pt-btn-row"><button class="btn sm" type="button" id="lvSend">' + t('request_leave') + '</button></div>' +
      '<p class="pt-msg" id="lvMsg" role="status" aria-live="polite" style="display:none"></p>' +
      '<div id="lvList"></div></div>';
    box.innerHTML = h;
    function showDates() {
      var a = document.getElementById('lvFromAr'), b = document.getElementById('lvToAr');
      if (a) a.textContent = wordDate(document.getElementById('lvFrom').value);
      if (b) b.textContent = wordDate(document.getElementById('lvTo').value);
    }
    document.getElementById('lvFrom').addEventListener('change', showDates);
    document.getElementById('lvTo').addEventListener('change', showDates);
    showDates();

    function drawList() {
      sb.from('teacher_leave').select('id,starts_on,ends_on,reason,status,created_at').order('created_at', { ascending: false }).limit(20).then(function (r) {
        var rows = r.data || [];
        var el = document.getElementById('lvList');
        if (!el) return;
        if (!rows.length) { el.innerHTML = '<p class="pt-m">' + t('no_leaves') + '</p>'; return; }
        var s = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('from_date') + '</th><th>' + t('to_date') + '</th><th>' + t('reason') + '</th><th>' + t('th_status') + '</th></tr></thead><tbody>';
        rows.forEach(function (x) {
          s += '<tr><td dir="ltr">' + esc(String(x.starts_on || '')) + '</td><td dir="ltr">' + esc(String(x.ends_on || '')) + '</td>' +
            '<td>' + esc(x.reason || '—') + '</td><td><span class="pt-tag ' + (x.status === 'open' ? 'late' : (x.status === 'done' ? 'ok' : 'no')) + '">' + esc(t('req_' + x.status)) + '</span></td></tr>';
        });
        el.innerHTML = s + '</tbody></table></div>';
      });
    }
    drawList();

    document.getElementById('lvSend').addEventListener('click', function () { return; /* handled by the delegated listener */
      var btn = this, m = document.getElementById('lvMsg');
      var a = document.getElementById('lvFrom').value, b = document.getElementById('lvTo').value;
      if (!a || !b) { m.textContent = t('error'); m.className = 'pt-msg err'; m.style.display = ''; return; }
      btn.disabled = true;
      sb.rpc('create_teacher_leave', { p_starts_on: a, p_ends_on: b, p_reason: document.getElementById('lvReason').value.trim() || null }).then(function (r) {
        btn.disabled = false;
        if (r.error) { console.error(r.error); m.textContent = t('error'); m.className = 'pt-msg err'; m.style.display = ''; return; }
        m.textContent = t('leave_sent'); m.className = 'pt-msg ok'; m.style.display = '';
        document.getElementById('lvReason').value = '';
        teacherLeave();
        var m2 = document.getElementById('lvMsg');
        if (m2) { m2.textContent = t('leave_sent'); m2.className = 'pt-msg ok'; m2.style.display = ''; }
      });
    });
  }

  /* admin: teacher leave list inside the requests panel */
  function renderLeaveAdmin(box) {
    if (!box) return;
    var old = document.getElementById('leaveAdmin');
    if (old) old.parentNode.removeChild(old);
    var d = document.createElement('div');
    d.id = 'leaveAdmin';
    box.appendChild(d);
    sb.from('teacher_leave').select('id,teacher_id,starts_on,ends_on,reason,status').order('created_at', { ascending: false }).limit(50).then(function (r) {
      if (r.error) { console.error(r.error); return; }
      var rows = r.data || [];
      var h = '<h2 class="pt-sec-h">' + t('teacher_leave_h') + '</h2><div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('teacher') + '</th><th>' + t('from_date') + '</th><th>' + t('to_date') + '</th><th>' + t('reason') + '</th><th>' + t('th_status') + '</th><th></th></tr></thead><tbody>';
      if (!rows.length) h += '<tr><td colspan="6">' + t('no_leaves') + '</td></tr>';
      rows.forEach(function (x) {
        var acts = x.status === 'open'
          ? '<button class="btn sm" type="button" data-lv="done" data-id="' + esc(x.id) + '">' + t('req_done') + '</button> <button class="btn sm ghost" type="button" data-lv="rejected" data-id="' + esc(x.id) + '">' + t('req_rejected') + '</button>'
          : '';
        h += '<tr><td data-tid="' + esc(x.teacher_id) + '"></td><td dir="ltr">' + esc(String(x.starts_on || '')) + '</td><td dir="ltr">' + esc(String(x.ends_on || '')) + '</td>' +
          '<td>' + esc(x.reason || '—') + '</td><td><span class="pt-tag ' + (x.status === 'open' ? 'late' : (x.status === 'done' ? 'ok' : 'no')) + '">' + esc(t('req_' + x.status)) + '</span></td>' +
          '<td class="pt-act">' + acts + '</td></tr>';
      });
      h += '</tbody></table></div>';
      d.innerHTML = h;
      var ids = rows.map(function (x) { return x.teacher_id; });
      if (ids.length) {
        sb.from('profiles').select('id,full_name,email').in('id', ids).then(function (pr) {
          var nm = {};
          (pr.data || []).forEach(function (p) { nm[p.id] = p.full_name || p.email; });
          d.querySelectorAll('[data-tid]').forEach(function (td) { td.textContent = nm[td.dataset.tid] || ''; });
        });
      }
      Array.prototype.forEach.call(d.querySelectorAll('[data-lv]'), function (b) {
        b.addEventListener('click', function () {
          b.disabled = true;
          sb.from('teacher_leave').update({ status: b.dataset.lv, handled_by: me.id, handled_at: new Date().toISOString() }).eq('id', b.dataset.id).then(function (r2) {
            if (r2.error) { console.error(r2.error); bad(); b.disabled = false; return; }
            ok(t('saved'));
            renderLeaveAdmin(box);
          });
        });
      });
    });
  }

  /* ---------- teacher page (phase 5 version) ---------- */
  function teacherView() {
    var body = document.getElementById('liveBody');
    q(sb.from('groups').select('id,name,level,schedule,start_time,join_url,days').order('name'), function (groups) {
      q(sb.from('students').select('id,level,progress,group_id').order('created_at'), function (studs) {
        q(sb.rpc('people_directory'), function (all) {
          var people = (all || []).filter(function (x) { return x.role === 'student'; });
          var names = {}, codes = {};
          people.forEach(function (p) { names[p.id] = p.full_name; codes[p.id] = p.person_code || ''; });
          var h = '<h2 class="pt-sec-h">' + t('teacher_h') + '</h2><div id="teachTop"></div><div id="teachNext"></div><div id="teachLeave"></div><div class="pt-grid">';
          if (!groups.length) h += '<div class="glass pt-mini"><p class="pt-m">' + t('no_data') + '</p></div>';
          groups.forEach(function (g) {
            var mine = studs.filter(function (s) { return s.group_id === g.id; });
            h += '<div class="glass pt-mini"><span class="pt-k">' + esc(g.name) + '</span><p class="pt-v">' + mine.length + ' ' + t('k_students') + '</p>' +
              '<p class="pt-m">' + esc(schedLabel(g.schedule)) + '</p>' +
              '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-reg="' + esc(g.id) + '">' + t('register_session') + '</button></div></div>';
          });
          h += '</div>';
          h += '<h2 class="pt-sec-h">' + t('myscore_h') + '</h2><div class="glass pt-mini" id="myScoreBox"><p class="pt-m">' + t('loading') + '</p></div>';

          h += '<h2 class="pt-sec-h">' + t('roster') + '</h2><div class="glass pt-mini"><div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('th_name') + '</th><th>' + t('th_group') + '</th><th>' + t('level') + '</th><th>' + t('th_progress') + '</th></tr></thead><tbody>';
          var rows = 0;
          groups.forEach(function (g) {
            studs.filter(function (s) { return s.group_id === g.id; }).forEach(function (s) {
              rows++;
              h += '<tr><td><button class="lnk" type="button" data-file="' + esc(s.id) + '">' + esc(names[s.id] || '') + '</button></td><td>' + esc(g.name) + '</td><td dir="ltr">' + esc(s.level || '') + '</td>' +
                '<td><div class="pt-bar"><i style="width:' + (s.progress || 0) + '%"></i></div></td></tr>';
            });
          });
          if (!rows) h += '<tr><td colspan="4">' + t('no_students') + '</td></tr>';
          h += '</tbody></table></div></div>';
          body.innerHTML = h;

          try { renderMyScore(); } catch (e) { console.error(e); }
          teacherToday(groups);
          teacherUpcoming(groups);
          teacherLeave();
          try { phase6Teacher(groups, studs, names); } catch (e) { console.error(e); }
          try { p7teacher(); } catch (e) { console.error(e); }
          try { p8teacher(); } catch (e) { console.error(e); }
          live.querySelectorAll('[data-reg]').forEach(function (b) {
            b.addEventListener('click', function () {
              var g = groups.filter(function (x) { return x.id === b.dataset.reg; })[0] || {};
              teacherSession(b.dataset.reg, g);
            });
          });
          live.querySelectorAll('[data-file]').forEach(function (b) {
            b.addEventListener('click', function () { teacherStudentFile(b.dataset.file, names[b.dataset.file] || ''); });
          });
          try { collapsibleizeLater(body, 'teacher', [t('teacher_h')]); } catch (e) { console.error(e); }
          var ab = document.createElement('div');
          ab.id = 'attBox';
          body.appendChild(ab);
          wireAdmin();
        });
      });
    });
  }

  Object.assign(T.ar, {
    notifications: 'التنبيهات', mark_all_read: 'علّم الكل مقروء', no_notifications: 'مفيش تنبيهات لسه.',
    notif_session_cancelled: 'اتلغت حصة', notif_session_postponed: 'حصتك اتأجلت',
    today_sessions: 'حصصي النهاردة', no_sessions_today: 'مفيش حصص النهاردة.', no_attendance_yet: 'الحضور لسه ماتسجلش.',
    start_session: 'ابدأ الحصة', cancel_session: 'ألغي الحصة', postpone_session: 'أجّل الحصة', new_time: 'الميعاد الجديد',
    register_session: 'تسجيل الحصة', recording_url: 'رابط التسجيل', all_present: 'الكل حاضر',
    unsaved_sessions: 'حصص ماتسجلتش', unsaved_n: 'فيه {n} حصة عدّت ولسه ماتسجلتش.',
    held_done: 'اتسجلت', excused: 'بعذر', edit_recorded: 'تعديل حصة مسجلة',
    edit_recorded_q: 'الحصة دي مسجلة قبل كده. تعدّل المسجل؟', locked_48: 'تعديل الحضور مقفول بعد ٤٨ ساعة من تسجيل الحصة.',
    notes_h: 'ملاحظاتي', add_note: 'أضف ملاحظة', no_notes: 'مفيش ملاحظات لسه.',
    need_reason: 'اكتب السبب الأول.', need_time: 'اختار الميعاد الجديد.',
    upcoming_sessions: 'حصص جاية', no_upcoming_sessions: 'مفيش حصص جاية مسجلة.',
    week_view: 'أسبوع', month_view: 'شهر',
    leave_h: 'إجازتي', request_leave: 'اطلب إجازة', leave_sent: 'طلب الإجازة وصل.',
    no_leaves: 'مفيش طلبات إجازة.', teacher_leave_h: 'إجازات المدرسين',
    sum_line: '{p} حاضر · {a} غايب · {l} متأخر · {e} بعذر'
  });
  Object.assign(T.en, {
    notifications: 'Notifications', mark_all_read: 'Mark all read', no_notifications: 'No notifications yet.',
    notif_session_cancelled: 'A session was cancelled', notif_session_postponed: 'Your session was moved',
    today_sessions: "Today's sessions", no_sessions_today: 'No sessions today.', no_attendance_yet: 'Attendance not recorded yet.',
    start_session: 'Start session', cancel_session: 'Cancel session', postpone_session: 'Postpone session', new_time: 'New time',
    register_session: 'Record a session', recording_url: 'Recording link', all_present: 'All present',
    unsaved_sessions: 'Sessions not recorded', unsaved_n: '{n} sessions passed and are not recorded yet.',
    held_done: 'Recorded', excused: 'Excused', edit_recorded: 'Edit a recorded session',
    edit_recorded_q: 'This session is already recorded. Update it?', locked_48: 'Attendance is locked 48 hours after the session was recorded.',
    notes_h: 'My notes', add_note: 'Add a note', no_notes: 'No notes yet.',
    need_reason: 'Write the reason first.', need_time: 'Pick the new time.',
    upcoming_sessions: 'Upcoming sessions', no_upcoming_sessions: 'No upcoming sessions booked.',
    week_view: 'Week', month_view: 'Month',
    leave_h: 'My leave', request_leave: 'Request leave', leave_sent: 'Your leave request was sent.',
    no_leaves: 'No leave requests yet.', teacher_leave_h: 'Teacher leave requests',
    sum_line: '{p} present · {a} absent · {l} late · {e} excused'
  });

  Object.assign(T.ar, {
    ask_sure: 'متأكد؟', ask_yes: 'تأكيد', ask_no: 'إلغاء',
    ask_logout: 'متأكد إنك عايز تخرج من الحساب؟', ask_logout_yes: 'خروج', ask_logout_all: 'متأكد إنك عايز تخرج من كل الأجهزة؟', logged_out: 'اتسجّل خروجك.',
    ask_rm_role: 'متأكد إنك عايز تشيل الصلاحية دي من المستخدم؟', msg_role_removed: 'اتشالت الصلاحية.',
    ask_perm: 'متأكد إنك عايز تغيّر صلاحيات الدور ده؟',
    ask_reset_perms: 'متأكد إنك عايز ترجّع صلاحيات الدور للوضع الافتراضي؟',
    ask_suspend: 'متأكد إنك عايز توقف الحساب ده؟ مش هيقدر يدخل لحد ما تفعّله تاني.', ask_activate: 'متأكد إنك عايز تفعّل الحساب ده؟',
    msg_suspended: 'الحساب اتوقف.', msg_activated: 'الحساب اتفعّل.',
    ask_pay_teacher: 'متأكد إنك عايز تسجّل دفع المستحق للمدرس ده؟', msg_paid: 'اتسجّل دفع المدرس.',
    ask_gen: 'متأكد إنك عايز تولّد حصص الشهر للجروب ده؟', ask_reminders: 'متأكد إنك عايز تشغّل التذكيرات دلوقتي؟ هتتبعت رسايل فعلية للطلاب.',
    disp_h: 'اعتراض / شكوى', disp_lbl: 'اكتب السبب', disp_ph: 'اشرح مشكلتك بالتفصيل…', disp_send: 'إرسال', disp_cancel: 'إلغاء',
    disp_need: 'اكتب السبب الأول.', disp_sent: 'اتبعت. هنراجعه ونرد عليك، وتقدر تتابع حالته من «طلباتي».',
    disp_general: 'اعتراض أو شكوى', disp_general_hint: 'عندك اعتراض على الحضور أو أي شكوى؟ ابعتها وهنراجعها.',
    myreq_h: 'طلباتي', myreq_none: 'لسه مبعتّش أي طلبات.', myreq_load: 'بنحمّل طلباتك…',
    st_open_s: 'قيد المراجعة', st_done_s: 'تم', st_rejected_s: 'اترفض', myreq_noreason: 'بدون تفاصيل'
  });

  Object.assign(T.en, {
    ask_sure: 'Are you sure?', ask_yes: 'Confirm', ask_no: 'Cancel',
    ask_logout: 'Are you sure you want to log out?', ask_logout_yes: 'Log out', ask_logout_all: 'Log out from all devices?', logged_out: 'You are logged out.',
    ask_rm_role: 'Remove this role from the user?', msg_role_removed: 'Role removed.',
    ask_perm: 'Change this role permission?',
    ask_reset_perms: 'Reset this role to its default permissions?',
    ask_suspend: 'Suspend this account? They will not be able to log in until you activate it again.', ask_activate: 'Activate this account?',
    msg_suspended: 'Account suspended.', msg_activated: 'Account activated.',
    ask_pay_teacher: 'Record this teacher payout as paid?', msg_paid: 'Teacher payout recorded.',
    ask_gen: 'Generate this month\'s sessions for this group?', ask_reminders: 'Run the reminders now? Real messages will go out to students.',
    disp_h: 'Dispute / complaint', disp_lbl: 'Write the reason', disp_ph: 'Explain your issue in detail…', disp_send: 'Send', disp_cancel: 'Cancel',
    disp_need: 'Write the reason first.', disp_sent: 'Sent. We will review it and reply. You can follow its status under "My requests".',
    disp_general: 'Dispute or complaint', disp_general_hint: 'Disagree with an attendance record, or have a complaint? Send it and we will review it.',
    myreq_h: 'My requests', myreq_none: 'You have not sent any requests yet.', myreq_load: 'Loading your requests…',
    st_open_s: 'Under review', st_done_s: 'Done', st_rejected_s: 'Rejected', myreq_noreason: 'No details'
  });

  /* confirmation dialog: "are you sure?" with confirm / cancel, site modal style */
  function pAsk(msg, onYes, label, onNo) {
    var ov = document.createElement('div');
    ov.className = 'pt-modal';
    ov.innerHTML = '<div class="pt-modal-in" role="alertdialog" aria-modal="true"><h3>' + t('ask_sure') + '</h3><p class="pt-m">' + esc(msg) + '</p>' +
      '<div class="pt-btn-row"><button class="btn sm" type="button" data-ask="y">' + esc(label || t('ask_yes')) + '</button>' +
      '<button class="btn sm ghost" type="button" data-ask="n">' + t('ask_no') + '</button></div></div>';
    document.body.appendChild(ov);
    var done = false;
    function close() { done = true; document.removeEventListener('keydown', onKey, true); if (ov.parentNode) ov.parentNode.removeChild(ov); }
    function no() { if (done) return; close(); if (onNo) onNo(); }
    function onKey(e) { if (e.key === 'Escape') no(); }
    document.addEventListener('keydown', onKey, true);
    ov.querySelector('[data-ask=n]').addEventListener('click', no);
    ov.addEventListener('click', function (e) { if (e.target === ov) no(); });
    ov.querySelector('[data-ask=y]').addEventListener('click', function () { if (done) return; close(); onYes(); });
    try { ov.querySelector('[data-ask=n]').focus(); } catch (e) {}
  }
  function pLogout() {
    pAsk(t('ask_logout'), function () {
      /* v22: reload the same page. What a person sees after signing out is exactly what a
         visitor sees before signing in - no banner, no separate landing page. */
      sb.auth.signOut().then(function () { location.href = '/login'; });
    }, t('ask_logout_yes'));
  }

  /* student: dispute / complaint window (reason is required) */
  function openDispute(sid) {
    var old = document.getElementById('dispModal');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var ov = document.createElement('div');
    ov.className = 'pt-modal'; ov.id = 'dispModal';
    ov.innerHTML = '<div class="pt-modal-in" role="dialog" aria-modal="true" aria-labelledby="dpH"><h3 id="dpH">' + t('disp_h') + '</h3>' +
      '<div id="dpForm"><label><span>' + t('disp_lbl') + '</span><textarea id="dpReason" class="pt-in" rows="4" maxlength="500" placeholder="' + esc(t('disp_ph')) + '" style="width:100%;resize:vertical"></textarea></label>' +
      '<p class="pt-msg" id="dpMsg" role="status" aria-live="polite" style="display:none"></p>' +
      '<div class="pt-btn-row"><button class="btn sm" type="button" id="dpGo">' + t('disp_send') + '</button>' +
      '<button class="btn sm ghost" type="button" id="dpNo">' + t('disp_cancel') + '</button></div></div></div>';
    document.body.appendChild(ov);
    function close() { document.removeEventListener('keydown', onKey, true); if (ov.parentNode) ov.parentNode.removeChild(ov); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey, true);
    function say(txt, good) {
      var m = document.getElementById('dpMsg');
      m.textContent = txt || ''; m.className = 'pt-msg ' + (good ? 'ok' : 'err'); m.style.display = txt ? '' : 'none';
    }
    document.getElementById('dpNo').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    var ta = document.getElementById('dpReason');
    try { ta.focus(); } catch (e) {}
    document.getElementById('dpGo').addEventListener('click', function () {
      var btn = this;
      var reason = (ta.value || '').trim();
      if (!reason) { say(t('disp_need')); try { ta.focus(); } catch (e) {} return; }
      if (hasPhone(reason)) { say(t('phone_blocked')); return; }
      if (btn.dataset.busy === '1') return;
      btn.dataset.busy = '1'; btn.disabled = true;
      sb.rpc('create_request', { p_type: sid ? 'attendance_dispute' : 'other', p_body: reason, p_session_id: sid || null }).then(function (w) {
        btn.dataset.busy = ''; btn.disabled = false;
        if (w.error) { console.error(w.error); say(t('error')); return; }
        var f = document.getElementById('dpForm');
        f.innerHTML = '<p class="pt-msg ok" role="status">' + esc(t('disp_sent')) + '</p><div class="pt-btn-row"><button class="btn sm" type="button" id="dpOk">' + t('close') + '</button></div>';
        document.getElementById('dpOk').addEventListener('click', close);
        try { loadMyReqs(); } catch (e) { console.error(e); }
      });
    });
  }
  document.addEventListener('click', function (e) {
    var tg = e.target && e.target.closest ? e.target.closest('[data-dispute],[data-dispute-gen]') : null;
    if (!tg) return;
    e.preventDefault();
    openDispute(tg.getAttribute('data-dispute') || null);
  });

  /* student: my requests with status */
  function loadMyReqs() {
    var box = document.getElementById('myReqs');
    if (!box || !me) return;
    var TK = { absence: 'req_absence', group_change: 'req_group', renewal: 'req_renewal', attendance_dispute: 'req_dispute', other: 'req_other' };
    bselMap('requests', function (a) { return a.slice(0, 20); }, function () { return sb.from('requests').select('id,type,body,status,created_at,handled_at').eq('student_id', me.id).order('created_at', { ascending: false }).limit(20); }).then(function (r) {
      if (r.error) { console.error(r.error); box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; return; }
      var rows = r.data || [];
      if (!rows.length) { box.innerHTML = '<p class="pt-m">' + t('myreq_none') + '</p>'; return; }
      var h = '';
      rows.forEach(function (x) {
        var st = x.status === 'done' ? ['ok', 'st_done_s'] : (x.status === 'rejected' ? ['no', 'st_rejected_s'] : ['late', 'st_open_s']);
        h += '<div class="pt-pcard"><div class="pt-row"><span class="pt-v">' + esc(t(TK[x.type] || 'req_other')) + '</span><span class="pt-tag ' + st[0] + '">' + t(st[1]) + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + esc(x.body || t('myreq_noreason')) + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + esc(fmtD(String(x.created_at || '').slice(0, 10))) + '</span></div></div>';
      });
      box.innerHTML = h;
    });
  }

  /* leave request button: document-level delegation so a re-render can never orphan it */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#lvSend') : null;
    if (!b || b.dataset.lvBusy === '1') return;
    var a = document.getElementById('lvFrom'), z = document.getElementById('lvTo'), rsn = document.getElementById('lvReason'), m = document.getElementById('lvMsg');
    if (!a || !z || !rsn) return;
    if (!a.value || !z.value) {
      if (m) { m.textContent = t('error'); m.className = 'pt-msg err'; m.style.display = ''; }
      return;
    }
    b.dataset.lvBusy = '1';
    b.disabled = true;
    sb.rpc('create_teacher_leave', { p_starts_on: a.value, p_ends_on: z.value, p_reason: rsn.value.trim() || null }).then(function (r) {
      b.disabled = false;
      delete b.dataset.lvBusy;
      if (r.error) {
        console.error('leave rpc failed', r.error);
        if (m) { m.textContent = t('error'); m.className = 'pt-msg err'; m.style.display = ''; }
        return;
      }
      teacherLeave();
      var m2 = document.getElementById('lvMsg');
      if (m2) { m2.textContent = t('leave_sent'); m2.className = 'pt-msg ok'; m2.style.display = ''; }
    });
  }, true);

  /* ---------- phase 6: homework + materials ---------- */
  var HW_MAX = 5 * 1024 * 1024;
  var HW_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];
  var HW_MAX_GRADE = 10;

  function p6overlay(title, inner, wide) {
    var ov = document.createElement('div');
    ov.className = 'pt-modal';
    ov.innerHTML = '<div class="pt-modal-in' + (wide ? ' wide' : '') + '"><div class="pt-row"><span class="pt-v">' + esc(title) +
      '</span><button class="btn sm ghost" type="button" data-p6close="1">✕</button></div>' + inner + '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      var t2 = e.target;
      if (t2 === ov || (t2.getAttribute && t2.getAttribute('data-p6close'))) ov.parentNode.removeChild(ov);
    });
    return ov;
  }

  function p6say(el, text, okv) {
    if (!el) return;
    el.textContent = text;
    el.className = 'pt-msg ' + (okv ? 'ok' : 'err');
    el.style.display = '';
  }

    function askDeleteSub(sid, path, after) {
      var ov = p6overlay(t('hw_del_title'),
        '<p class="pt-m">' + t('hw_del_ask') + '</p>' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="delYes">' + t('hw_del_yes') + '</button>' +
        '<button class="btn sm ghost" type="button" id="delNo">' + t('hw_del_no') + '</button></div>' +
        '<p class="pt-msg" id="delMsg" style="display:none"></p>');
      var yes = ov.querySelector('#delYes'), no = ov.querySelector('#delNo'), msg = ov.querySelector('#delMsg');
      no.addEventListener('click', function () { if (ov.parentNode) ov.parentNode.removeChild(ov); });
      yes.addEventListener('click', function () {
        yes.disabled = true;
        p6say(msg, t('saving'), true);
        sb.from('submissions').delete().eq('id', sid).select('id').then(function (r) {
          if (r.error) { console.error(r.error); yes.disabled = false; p6say(msg, t('error')); return; }
          if (!r.data || !r.data.length) { yes.disabled = false; p6say(msg, t('hw_del_denied')); return; }
          var done = function () {
            if (ov.parentNode) ov.parentNode.removeChild(ov);
            ok(t('hw_deleted'));
            if (after) after();
          };
          if (path) {
            fileAuth(function (tok) {
              if (!tok) { done(); return; }
              fetch('/api/files?b=submissions&p=' + encodeURIComponent(path), { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } })
                .then(function (u) { if (!u.ok) console.error('file delete failed', u.status); done(); },
                      function (e) { console.error(e); done(); });
            });
          } else done();
        });
      });
    }

  function p6safe(name) {
    return String(name || 'file').replace(/[^A-Za-z0-9._-]+/g, '-').slice(-60) || 'file';
  }

  /* every file byte goes through /api/files: Supabase token in, R2 out (see functions/api/files.js) */
  function fileAuth(cb) {
    sb.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session;
      cb(s ? s.access_token : null);
    }, function () { cb(null); });
  }

  function p6open(bucket, path, dl) {
    var name = String(path).split('/').pop();
    if (bucket === 'submissions' && me && me.role === 'student' && String(path).indexOf(me.id + '/') !== 0) {
      console.error('blocked: submission path outside the signed-in student prefix');
      flash(t('file_no_access'));
      return;
    }
    fileAuth(function (tok) {
      if (!tok) { bad(); return; }
      var u = '/api/files?b=' + encodeURIComponent(bucket) + '&p=' + encodeURIComponent(path) + (dl ? '&dl=1' : '');
      fetch(u, { headers: { Authorization: 'Bearer ' + tok }, redirect: 'follow' }).then(function (r) {
        if (!r.ok) { console.error('file open failed', r.status); bad(); return null; }
        return r.blob();
      }).then(function (b) {
        if (!b) return;
        var ou = URL.createObjectURL(b);
        if (dl) {
          var a = document.createElement('a');
          a.href = ou; a.download = name; a.target = '_blank'; a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove();
        } else {
          var w = window.open(ou, '_blank', 'noopener');
          if (!w) {
            var a2 = document.createElement('a');
            a2.href = ou; a2.target = '_blank'; a2.rel = 'noopener';
            document.body.appendChild(a2); a2.click(); a2.remove();
          }
        }
        setTimeout(function () { URL.revokeObjectURL(ou); }, 180000);
      }, function (e) { console.error(e); bad(); });
    });
  }

  function p6upload(bucket, path, file, cb) {
    fileAuth(function (tok) {
      if (!tok) { cb({ message: 'no session' }, null); return; }
      var fd = new FormData();
      fd.append('bucket', bucket);
      fd.append('path', path);
      fd.append('file', file, file.name || 'file');
      fetch('/api/files', { method: 'POST', headers: { Authorization: 'Bearer ' + tok }, body: fd })
        .then(function (r) {
          return r.json().then(function (j) { return { ok: r.ok, j: j || {} }; }, function () { return { ok: r.ok, j: {} }; });
        })
        .then(function (x) {
          if (x.ok) cb(null, path);
          else { console.error(x.j); cb(x.j.error || { message: 'upload failed' }, null); }
        }, function (e) { cb({ message: String(e) }, null); });
    });
  }

  function p6local(v) {
    if (!v) return null;
    var d = new Date(v);
    return isNaN(d.getTime()) ? null : d.toISOString();
  }

  /* ---------- student: homework + materials ---------- */
  function phase6Student() {
    var box = document.getElementById('pagesSec');
    if (!box) return;
    var old = document.getElementById('p6Student');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var host = document.createElement('div');
    host.id = 'p6Student';
    var anchor = null;
    Array.prototype.forEach.call(box.querySelectorAll('.pt-sec-h'), function (h) {
      if (!anchor && h.textContent.replace(/\s+/g, ' ').trim() === t('group_h')) anchor = h;
    });
    if (anchor) box.insertBefore(host, anchor); else box.appendChild(host);

    var S = { tab: 'todo', items: [], mats: [], mq: '', mk: 'all' };

    host.innerHTML =
      '<h2 class="pt-sec-h">' + t('hw_h') + '</h2><div class="glass pt-mini">' +
        '<div class="pt-tabs" id="hwTabs">' +
          ['todo', 'sent', 'graded', 'late'].map(function (k) {
            return '<button class="pt-tab' + (S.tab === k ? ' on' : '') + '" type="button" data-hwtab="' + k + '">' + t('hw_tab_' + k) + '</button>';
          }).join('') +
        '</div><div id="hwList"><p class="pt-m">' + t('loading') + '</p></div>' +
      '</div>' +
      '<h2 class="pt-sec-h">' + t('mat_h') + '</h2><div class="glass pt-mini">' +
        '<div class="pt-filters"><input id="matQ" class="pt-in" type="search" placeholder="' + esc(t('mat_search')) + '">' +
        '<select id="matK" class="pt-in"><option value="all">' + t('mat_k_all') + '</option>' +
        '<option value="file">' + t('mat_k_file') + '</option><option value="link">' + t('mat_k_link') + '</option>' +
        '<option value="recording">' + t('mat_k_rec') + '</option></select></div>' +
        '<div id="matList"><p class="pt-m">' + t('loading') + '</p></div>' +
      '</div>';

    function tabOf(it) {
      if (!it.s) return 'todo';
      return it.s.graded_at ? 'graded' : 'sent';
    }
    /* «متأخر»: either the due date passed with nothing sent, or it was sent after the due date */
    function isLate(it) {
      var a = it.a || {}, sm = it.s;
      if (!a.due_at) return false;
      var due = new Date(a.due_at).getTime();
      if (!sm) return due < Date.now();
      return !!sm.submitted_at && new Date(sm.submitted_at).getTime() > due;
    }

    function drawTabs() {
      Array.prototype.forEach.call(host.querySelectorAll('[data-hwtab]'), function (b) {
        if (b.dataset.hwtab === S.tab) b.classList.add('on'); else b.classList.remove('on');
      });
    }

    function drawList() {
      var el = document.getElementById('hwList');
      if (!el) return;
      var list = S.items.filter(function (x) { return S.tab === 'late' ? isLate(x) : tabOf(x) === S.tab; });
      if (!list.length) { el.innerHTML = '<p class="pt-m">' + t('hw_empty_' + S.tab) + '</p>'; return; }
      el.innerHTML = list.map(function (it) {
        var a = it.a, s = it.s, tab = tabOf(it);
        var late = a.due_at && new Date(a.due_at).getTime() < Date.now() && !s;
        var sentLate = Boolean(s && a.due_at && new Date(s.submitted_at).getTime() > new Date(a.due_at).getTime());
        var tag = tab === 'graded' ? '<span class="pt-tag ok">' + t('hw_st_graded') + '</span>' :
          (tab === 'sent' ? '<span class="pt-tag late">' + t('hw_st_sent') + '</span>' :
            (late ? '<span class="pt-tag no">' + t('hw_st_late') + '</span>' : '<span class="pt-tag">' + t('hw_st_todo') + '</span>'));
        if (sentLate) tag = '<span class="pt-tag no">' + t('hw_late_tag') + '</span>' + tag;
        var h = '<div class="pt-card2' + (late ? ' late' : '') + '">' +
          '<div class="pt-row"><span class="pt-v">' + esc(a.title) + '</span>' + tag + '</div>' +
          '<div class="pt-m">' + (a.due_at ? t('hw_due') + ': ' + esc(fmtDT(a.due_at)) : t('hw_no_due')) + '</div>' +
          (a.instructions ? '<p class="pt-m">' + esc(a.instructions) + '</p>' : '') +
          (a.url || a.file_path ? '<div class="pt-btn-row">' +
            (a.url ? '<a class="btn sm ghost" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + t('hw_att') + '</a>' : '') +
            (a.file_path ? '<button class="btn sm ghost" type="button" data-hwatt="' + esc(a.file_path) + '">' + t('hw_att') + '</button>' : '') +
            '</div>' : '');
        if (s) {
          h += '<div class="pt-row"><span class="pt-m">' + t('hw_sent_at') + '</span><span class="pt-m"' + dirltr() + '>' + esc(fmtDT(s.submitted_at)) + '</span></div>';
          if (s.file_path) h += '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-hwview="' + esc(s.file_path) + '">' + t('hw_view') + '</button></div>';
          if (!s.graded_at) h += '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-hwdel="' + esc(s.id) + '" data-hwdelpath="' + esc(s.file_path || '') + '">' + t('hw_del') + '</button></div>';
          if (s.text) h += '<p class="pt-m">' + esc(s.text) + '</p>';
          if (s.graded_at) {
            h += '<div class="pt-grade"><span class="pt-k">' + t('hw_grade') + '</span><span class="pt-v">' + esc(s.grade == null ? '—' : (s.grade + ' / ' + HW_MAX_GRADE)) + '</span></div>';
            if (s.feedback) h += '<p class="pt-m">' + t('hw_feedback') + ': ' + esc(s.feedback) + '</p>';
          }
        }
        if (tab !== 'graded') {
          h += '<div class="pt-btn-row"><button class="btn sm" type="button" data-hwgo="' + esc(a.id) + '">' + (s ? t('hw_edit') : t('hw_upload')) + '</button></div>';
        }
        return h + '</div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-hwgo]'), function (b) {
        b.addEventListener('click', function () {
          var it = S.items.filter(function (x) { return x.a.id === b.dataset.hwgo; })[0];
          if (it) openSend(it);
        });
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-hwview]'), function (b) {
        b.addEventListener('click', function () { p6open('submissions', b.dataset.hwview, false); });
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-hwdel]'), function (b) {
        b.addEventListener('click', function () { askDeleteSub(b.dataset.hwdel, b.dataset.hwdelpath, load); });
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-hwatt]'), function (b) {
        b.addEventListener('click', function () { p6open('materials', b.dataset.hwatt, false); });
      });
    }

    function openSend(it) {
      var a = it.a, s = it.s;
      var ov = p6overlay(t('hw_send_title'),
        '<p class="pt-m">' + esc(a.title) + '</p>' +
        '<label class="pt-lbl"><span>' + t('hw_answer') + '</span><textarea id="hwTxt" class="pt-in" rows="4">' + esc(s && s.text ? s.text : '') + '</textarea></label>' +
        '<label class="pt-lbl"><span>' + t('hw_file') + '</span><input id="hwFile" class="pt-in" type="file" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"></label>' +
        '<p class="pt-hint">' + t('hw_file_hint') + '</p>' +
        (s && s.file_path ? '<p class="pt-m">' + t('hw_current_file') + ': <span dir="ltr">' + esc(String(s.file_path).split('/').pop()) + '</span></p>' : '') +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="hwSendBtn">' + t('hw_submit') + '</button></div>' +
        '<p class="pt-msg" id="hwMsg" style="display:none"></p>');
      var btn = ov.querySelector('#hwSendBtn');
      btn.addEventListener('click', function () {
        var txt = (ov.querySelector('#hwTxt').value || '').trim();
        var f = ov.querySelector('#hwFile').files[0];
        var msg = ov.querySelector('#hwMsg');
        if (hasPhone(txt)) { p6say(msg, t('phone_blocked')); return; }
        if (!txt && !f && !(s && s.file_path)) { p6say(msg, t('hw_need_one')); return; }
        if (f && f.size > HW_MAX) { p6say(msg, t('hw_too_big')); return; }
        if (f && HW_TYPES.indexOf(f.type) === -1) { p6say(msg, t('hw_bad_type')); return; }
        btn.disabled = true;
        p6say(msg, t('saving'), true);
        var save = function (path) {
          /* a re-upload replaces the old attempt: clear the grade and the return marker, or a
             homework the teacher sent back would still look returned after the student fixes it */
          var row = { assignment_id: a.id, student_id: me.id, text: txt || null, submitted_at: new Date().toISOString(), grade: null, feedback: null, graded_by: null, graded_at: null };
          if (path) { row.file_path = path; row.storage = 'r2'; }
          sb.from('submissions').upsert(row, { onConflict: 'assignment_id,student_id' }).then(function (r) {
            btn.disabled = false;
            if (r.error) { console.error(r.error); p6say(msg, t('error')); return; }
            ov.parentNode.removeChild(ov);
            ok(t('hw_saved'));
            load();
          });
        };
        if (f) {
          var path = me.id + '/' + a.id + '/' + Date.now() + '-' + p6safe(f.name);
          p6upload('submissions', path, f, function (err, p) {
            if (err) { console.error(err); btn.disabled = false; p6say(msg, t('error')); return; }
            save(p);
          });
        } else save(null);
      });
    }

    function drawMats() {
      var el = document.getElementById('matList');
      if (!el) return;
      var q2 = (S.mq || '').toLowerCase();
      var list = S.mats.filter(function (m) {
        if (S.mk !== 'all' && m.kind !== S.mk) return false;
        if (q2 && String(m.title || '').toLowerCase().indexOf(q2) === -1) return false;
        return true;
      });
      if (!list.length) { el.innerHTML = '<p class="pt-m">' + t('mat_empty') + '</p>'; return; }
      el.innerHTML = list.map(function (m) {
        var ktag = m.kind === 'file' ? t('mat_k_file') : (m.kind === 'link' ? t('mat_k_link') : t('mat_k_rec'));
        var h = '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + esc(m.title) + '</span><span class="pt-tag">' + ktag + '</span></div>' +
          '<div class="pt-m">' + esc(fmtD(m.created_at)) + '</div><div class="pt-btn-row">';
        if (m.url) h += '<a class="btn sm" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + t('mat_open') + '</a>';
        if (m.file_path) {
          h += '<button class="btn sm' + (m.url ? ' ghost' : '') + '" type="button" data-matopen="' + esc(m.file_path) + '">' + t('mat_open') + '</button>' +
            '<button class="btn sm ghost" type="button" data-matdl="' + esc(m.file_path) + '">' + t('mat_dl') + '</button>';
        }
        return h + '</div></div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-matopen]'), function (b) {
        b.addEventListener('click', function () { p6open('materials', b.dataset.matopen, false); });
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-matdl]'), function (b) {
        b.addEventListener('click', function () { p6open('materials', b.dataset.matdl, true); });
      });
    }

    function load() {
      bsel('assignments', function () { return sb.from('assignments').select('id,title,instructions,due_at,created_at,url,file_path').order('due_at', { ascending: true, nullsFirst: false }); }).then(function (r1) {
        if (r1.error) { console.error(r1.error); }
        var asg = r1.data || [];
        bsel('submissions', function () { return sb.from('submissions').select('id,assignment_id,file_path,text,submitted_at,grade,feedback,graded_at').eq('student_id', me.id); }).then(function (r2) {
          var subs = r2.data || [];
          S.items = asg.map(function (a) {
            return { a: a, s: subs.filter(function (x) { return x.assignment_id === a.id; })[0] || null };
          });
          drawList();
        });
      });
      bsel('materials', function () { return sb.from('materials').select('id,title,kind,url,file_path,level_no,group_id,created_at').order('created_at', { ascending: false }); }).then(function (r3) {
        S.mats = r3.data || [];
        drawMats();
      });
    }

    Array.prototype.forEach.call(host.querySelectorAll('[data-hwtab]'), function (b) {
      b.addEventListener('click', function () {
        S.tab = b.dataset.hwtab;
        drawTabs();
        drawList();
      });
    });
    var qi = document.getElementById('matQ');
    if (qi) qi.addEventListener('input', function () { S.mq = this.value; drawMats(); });
    var ks = document.getElementById('matK');
    if (ks) ks.addEventListener('change', function () { S.mk = this.value; drawMats(); });

    load();
  }

  /* ---------- teacher: homework + materials ---------- */
  function phase6Teacher(groups, studs, names) {
    var body = document.getElementById('liveBody');
    if (!body) return;
    var old = document.getElementById('p6Teacher');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var mine = [];
    var host = document.createElement('div');
    host.id = 'p6Teacher';
    body.appendChild(host);
    var S = { items: [], mats: [] };

    host.innerHTML =
      '<h2 class="pt-sec-h">' + t('hw_t_h') + '</h2><div class="glass pt-mini">' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="t6New">' + t('hw_new') + '</button></div>' +
        '<div id="t6List"><p class="pt-m">' + t('loading') + '</p></div>' +
      '</div>' +
      '<h2 class="pt-sec-h">' + t('mat_h') + '</h2><div class="glass pt-mini">' +
        '<div class="pt-btn-row"><button class="btn sm ghost" type="button" id="t6Mat">' + t('mat_upload') + '</button></div>' +
        '<div id="t6Mats"><p class="pt-m">' + t('loading') + '</p></div>' +
      '</div>';

    function groupName(id) {
      var g = mine.filter(function (x) { return x.id === id; })[0];
      return g ? g.name : '';
    }

    function drawList() {
      var el = document.getElementById('t6List');
      if (!el) return;
      if (!S.items.length) { el.innerHTML = '<p class="pt-m">' + t('hw_t_empty') + '</p>'; return; }
      el.innerHTML = S.items.map(function (it) {
        var a = it.a, subs = it.subs;
        var graded = subs.filter(function (s) { return s.graded_at; }).length;
        return '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + esc(a.title) + '</span>' +
          '<span class="pt-tag">' + esc(groupName(a.group_id)) + '</span></div>' +
          '<div class="pt-m">' + (a.due_at ? t('hw_due') + ': ' + esc(fmtDT(a.due_at)) : t('hw_no_due')) + '</div>' +
          '<div class="pt-m">' + t('hw_count') + ': ' + subs.length + ' · ' + t('hw_graded_n') + ': ' + graded + '</div>' +
          '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-t6subs="' + esc(a.id) + '">' + t('hw_subs') + '</button></div></div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-t6subs]'), function (b) {
        b.addEventListener('click', function () {
          var it = S.items.filter(function (x) { return x.a.id === b.dataset.t6subs; })[0];
          if (it) openSubs(it);
        });
      });
    }

    function openSubs(it) {
      var a = it.a;
      var roster = (studs || []).filter(function (s) { return s.group_id === a.group_id; });
      var onlyUn = false, lateOnly = false;
      var ov = p6overlay(t('hw_subs') + ' — ' + a.title,
        '<div class="pt-filters"><button class="pt-tab" type="button" id="subF">' + t('hw_only_ungraded') + '</button>' +
        '<button class="pt-tab" type="button" id="subL">' + t('hw_late_filter') + '</button></div>' +
        '<div id="subList"></div>', true);
      var subsNow = it.subs;
      var drawS = function () {
        var el = ov.querySelector('#subList');
        var rows = roster.map(function (st) {
          return { st: st, s: subsNow.filter(function (x) { return x.student_id === st.id; })[0] || null };
        }).filter(function (r) { return !onlyUn || !(r.s && r.s.graded_at); })
          .filter(function (r) {
            return !lateOnly || Boolean(r.s && a.due_at && new Date(r.s.submitted_at).getTime() > new Date(a.due_at).getTime());
          });
        if (!rows.length) { el.innerHTML = '<p class="pt-m">' + t('hw_none_here') + '</p>'; return; }
        el.innerHTML = rows.map(function (r) {
          var s = r.s;
          var nm = (names && names[r.st.id]) || '';
          var h = '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + esc(nm) + '</span>' +
            (s ? (s.graded_at ? '<span class="pt-tag ok">' + t('hw_st_graded') + '</span>' : '<span class="pt-tag late">' + t('hw_st_sent') + '</span>')
               : '<span class="pt-tag no">' + t('hw_not_sent') + '</span>') + '</div>';
          if (s) {
            var tLate = a.due_at && new Date(s.submitted_at).getTime() > new Date(a.due_at).getTime();
            h += '<div class="pt-m">' + t('hw_sent_at') + ': ' + esc(fmtDT(s.submitted_at)) +
              (tLate ? ' <span class="pt-tag no">' + t('hw_late_tag') + '</span>' : '') + '</div>';
            if (s.text) h += '<p class="pt-m">' + esc(s.text) + '</p>';
            if (s.file_path) h += '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-t6view="' + esc(s.file_path) + '">' + t('hw_view') + '</button></div>';
            if (s.graded_at) h += '<div class="pt-grade"><span class="pt-k">' + t('hw_grade') + '</span><span class="pt-v">' + esc(s.grade == null ? '—' : (s.grade + ' / ' + HW_MAX_GRADE)) + '</span></div>' +
              (s.feedback ? '<p class="pt-m">' + esc(s.feedback) + '</p>' : '');
            h += '<div class="pt-gradeform"><label class="pt-lbl"><span>' + t('hw_grade') + ' (' + t('hw_grade_of') + ')</span>' +
              '<input class="pt-in" type="number" min="0" max="' + HW_MAX_GRADE + '" step="0.5" id="g_' + esc(s.id) + '" value="' + esc(s.grade == null ? '' : String(s.grade)) + '"></label>' +
              '<label class="pt-lbl"><span>' + t('hw_comment') + '</span>' +
              '<input class="pt-in" type="text" id="c_' + esc(s.id) + '" value="' + esc(s.feedback || '') + '"></label>' +
              '<div class="pt-btn-row"><button class="btn sm" type="button" data-t6grade="' + esc(s.id) + '">' + t('hw_return') + '</button></div>' +
              '<p class="pt-msg" id="gm_' + esc(s.id) + '" style="display:none"></p></div>';
            h += '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-t6del="' + esc(s.id) + '" data-t6delpath="' + esc(s.file_path || '') + '">' + t('hw_del') + '</button></div>';
          }
          return h + '</div>';
        }).join('');
        Array.prototype.forEach.call(el.querySelectorAll('[data-t6view]'), function (b) {
          b.addEventListener('click', function () { p6open('submissions', b.dataset.t6view, false); });
        });
        Array.prototype.forEach.call(el.querySelectorAll('[data-t6grade]'), function (b) {
          b.addEventListener('click', function () {
            var sid = b.dataset.t6grade;
            var gv = el.querySelector('#g_' + sid), cv = el.querySelector('#c_' + sid);
            var grade = gv && gv.value !== '' ? Number(gv.value) : null;
            var gmsg = el.querySelector('#gm_' + sid);
            if (grade != null && (isNaN(grade) || grade < 0 || grade > HW_MAX_GRADE)) { p6say(gmsg, t('hw_grade_range')); return; }
            b.disabled = true;
            sb.from('submissions').update({
              grade: grade, feedback: (cv && cv.value.trim()) || null,
              graded_by: me.id, graded_at: new Date().toISOString()
            }).eq('id', sid).then(function (r) {
              b.disabled = false;
              if (r.error) { console.error(r.error); bad(); return; }
              ok(t('hw_returned'));
              var row = subsNow.filter(function (x) { return x.id === sid; })[0];
              if (row) { row.grade = grade; row.feedback = (cv && cv.value.trim()) || null; row.graded_at = new Date().toISOString(); }
              drawS();
              load();
            });
          });
        });
        Array.prototype.forEach.call(el.querySelectorAll('[data-t6del]'), function (b) {
          b.addEventListener('click', function () {
            askDeleteSub(b.dataset.t6del, b.dataset.t6delpath, function () {
              if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
              load();
            });
          });
        });
      };
      var fb = ov.querySelector('#subF');
      fb.addEventListener('click', function () {
        onlyUn = !onlyUn;
        if (onlyUn) fb.classList.add('on'); else fb.classList.remove('on');
        drawS();
      });
      var lb = ov.querySelector('#subL');
      lb.addEventListener('click', function () {
        lateOnly = !lateOnly;
        if (lateOnly) lb.classList.add('on'); else lb.classList.remove('on');
        drawS();
      });
      drawS();
    }

    function openNew() {
      if (!mine.length) { bad(); return; }
      var ov = p6overlay(t('hw_new_title'),
        '<label class="pt-lbl"><span>' + t('hw_group') + '</span><select id="naG" class="pt-in">' +
          mine.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>'; }).join('') + '</select></label>' +
        '<label class="pt-lbl"><span>' + t('title') + '</span><input id="naT" class="pt-in" type="text"></label>' +
        '<label class="pt-lbl"><span>' + t('hw_instructions') + '</span><textarea id="naI" class="pt-in" rows="3"></textarea></label>' +
        '<label class="pt-lbl"><span>' + t('hw_due') + '</span><input id="naD" class="pt-in" type="datetime-local"></label>' +
        '<label class="pt-lbl"><span>' + t('hw_att_url') + '</span><input id="naU" class="pt-in" type="url" dir="ltr"></label>' +
        '<label class="pt-lbl"><span>' + t('hw_att_file') + '</span><input id="naF" class="pt-in" type="file"></label>' +
        '<label class="pt-lbl"><span>' + t('hw_link_session') + '</span><select id="naS" class="pt-in"><option value="">' + t('hw_none') + '</option></select></label>' +
        '<p class="pt-hint">' + t('hw_due_hint') + '</p>' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="naGo">' + t('save') + '</button></div>' +
        '<p class="pt-msg" id="naMsg" style="display:none"></p>');
      var gsel = ov.querySelector('#naG'), ssel = ov.querySelector('#naS');
      var loadSess = function () {
        ssel.innerHTML = '<option value="">' + t('hw_none') + '</option>';
        sb.from('sessions').select('id,starts_at,topic').eq('group_id', gsel.value).order('starts_at', { ascending: false }).limit(12).then(function (r) {
          (r.data || []).forEach(function (x) {
            var o = document.createElement('option');
            o.value = x.id;
            o.textContent = fmtDT(x.starts_at) + (x.topic ? ' · ' + x.topic : '');
            ssel.appendChild(o);
          });
        });
      };
      gsel.addEventListener('change', loadSess);
      loadSess();
      var msg = ov.querySelector('#naMsg');
      ov.querySelector('#naGo').addEventListener('click', function () {
        var btn = this;
        var title = (ov.querySelector('#naT').value || '').trim();
        if (!title) { p6say(msg, t('hw_need_title')); return; }
        btn.disabled = true;
        var url = (ov.querySelector('#naU').value || '').trim();
        var nf = ov.querySelector('#naF').files[0];
        var doInsert = function (path) {
          sb.from('assignments').insert({
            group_id: gsel.value,
            title: title,
            instructions: (ov.querySelector('#naI').value || '').trim() || null,
            due_at: p6local(ov.querySelector('#naD').value),
            session_id: ssel.value || null,
            url: url || null,
            file_path: path || null,
            storage: path ? 'r2' : 'supabase',
            created_by: me.id
          }).then(function (r) {
            btn.disabled = false;
            if (r.error) { console.error(r.error); p6say(msg, t('error')); return; }
            ov.parentNode.removeChild(ov);
            ok(t('hw_created'));
            load();
          });
        };
        if (nf) {
          var apath = me.id + '/' + gsel.value + '/assignments/' + Date.now() + '-' + p6safe(nf.name);
          p6upload('materials', apath, nf, function (err, pp) {
            if (err) { console.error(err); btn.disabled = false; p6say(msg, t('error')); return; }
            doInsert(pp);
          });
        } else doInsert(null);
      });
    }

    function drawMats() {
      var el = document.getElementById('t6Mats');
      if (!el) return;
      if (!S.mats.length) { el.innerHTML = '<p class="pt-m">' + t('mat_saved_empty') + '</p>'; return; }
      el.innerHTML = S.mats.map(function (m) {
        var ktag = m.kind === 'file' ? t('mat_k_file') : (m.kind === 'link' ? t('mat_k_link') : t('mat_k_rec'));
        var scope = m.group_id ? groupName(m.group_id) : (t('mat_level_opt') + ' ' + (m.level_no || ''));
        var h = '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + esc(m.title) + '</span><span class="pt-tag">' + ktag + '</span></div>' +
          '<div class="pt-m">' + esc(scope) + ' · ' + esc(fmtD(m.created_at)) + '</div><div class="pt-btn-row">';
        if (m.url) h += '<a class="btn sm ghost" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + t('mat_open') + '</a>';
        if (m.file_path) h += '<button class="btn sm ghost" type="button" data-t6mopen="' + esc(m.file_path) + '">' + t('hw_view') + '</button>';
        return h + '</div></div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-t6mopen]'), function (b) {
        b.addEventListener('click', function () { p6open('materials', b.dataset.t6mopen, false); });
      });
    }

    function openMat() {
      if (!mine.length) { bad(); return; }
      var ov = p6overlay(t('mat_up_title'),
        '<label class="pt-lbl"><span>' + t('hw_group') + '</span><select id="maG" class="pt-in">' +
          mine.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>'; }).join('') +
          '<option value="level">' + t('mat_level_opt') + '</option></select></label>' +
        '<label class="pt-lbl" id="maLvlWrap" style="display:none"><span>' + t('level') + '</span><input id="maLvl" class="pt-in" type="number" min="1" max="20"></label>' +
        '<label class="pt-lbl"><span>' + t('title') + '</span><input id="maT" class="pt-in" type="text"></label>' +
        '<label class="pt-lbl"><span>' + t('mat_kind') + '</span><select id="maK" class="pt-in">' +
          '<option value="link">' + t('mat_k_link') + '</option><option value="recording">' + t('mat_k_rec') + '</option>' +
          '<option value="file">' + t('mat_k_file') + '</option></select></label>' +
        '<label class="pt-lbl"><span>' + t('mat_url') + '</span><input id="maU" class="pt-in" type="url" dir="ltr"></label>' +
        '<label class="pt-lbl"><span>' + t('mat_file_opt') + '</span><input id="maF" class="pt-in" type="file"></label>' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="maGo">' + t('save') + '</button></div>' +
        '<p class="pt-msg" id="maMsg" style="display:none"></p>');
      var gsel = ov.querySelector('#maG');
      gsel.addEventListener('change', function () {
        ov.querySelector('#maLvlWrap').style.display = gsel.value === 'level' ? '' : 'none';
      });
      var msg = ov.querySelector('#maMsg');
      ov.querySelector('#maGo').addEventListener('click', function () {
        var btn = this;
        var title = (ov.querySelector('#maT').value || '').trim();
        var kind = ov.querySelector('#maK').value;
        var url = (ov.querySelector('#maU').value || '').trim();
        var f = ov.querySelector('#maF').files[0];
        var isLevel = gsel.value === 'level';
        var lvl = isLevel ? Number(ov.querySelector('#maLvl').value || 0) : null;
        if (!title) { p6say(msg, t('hw_need_title')); return; }
        if (!url && !f) { p6say(msg, t('mat_need_url')); return; }
        if (isLevel && !lvl) { p6say(msg, t('error')); return; }
        btn.disabled = true;
        p6say(msg, t('saving'), true);
        var folder = isLevel ? ('level-' + lvl) : gsel.value;
        var done = function (path) {
          sb.from('materials').insert({
            group_id: isLevel ? null : gsel.value,
            level_no: isLevel ? lvl : null,
            title: title, kind: kind, url: url || null,
            file_path: path || null, storage: path ? 'r2' : 'supabase', created_by: me.id
          }).then(function (r) {
            btn.disabled = false;
            if (r.error) { console.error(r.error); p6say(msg, t('error')); return; }
            ov.parentNode.removeChild(ov);
            ok(t('mat_saved'));
            load();
          });
        };
        if (f) {
          var path = me.id + '/' + folder + '/' + Date.now() + '-' + p6safe(f.name);
          p6upload('materials', path, f, function (err, p) {
            if (err) { console.error(err); btn.disabled = false; p6say(msg, t('error')); return; }
            done(p);
          });
        } else done(null);
      });
    }

    function load() {
      var gids = mine.map(function (g) { return g.id; });
      if (!gids.length) {
        document.getElementById('t6List').innerHTML = '<p class="pt-m">' + t('no_data') + '</p>';
        document.getElementById('t6Mats').innerHTML = '<p class="pt-m">' + t('mat_saved_empty') + '</p>';
        return;
      }
      sb.from('assignments').select('id,group_id,title,instructions,due_at,created_at').in('group_id', gids)
        .order('created_at', { ascending: false }).then(function (r1) {
          var asg = r1.data || [];
          var ids = asg.map(function (a) { return a.id; });
          if (!ids.length) { S.items = []; drawList(); return; }
          sb.from('submissions').select('id,assignment_id,student_id,file_path,text,submitted_at,grade,feedback,graded_at').in('assignment_id', ids).then(function (r2) {
            var subs = r2.data || [];
            S.items = asg.map(function (a) {
              return { a: a, subs: subs.filter(function (s) { return s.assignment_id === a.id; }) };
            });
            drawList();
          });
        });
      sb.from('materials').select('id,title,kind,url,file_path,group_id,level_no,created_at').order('created_at', { ascending: false }).then(function (r3) {
        S.mats = r3.data || [];
        drawMats();
      });
    }

    var nb = document.getElementById('t6New');
    if (nb) nb.addEventListener('click', openNew);
    var mb = document.getElementById('t6Mat');
    if (mb) mb.addEventListener('click', openMat);
    sb.from('groups').select('id,name,teacher_id').order('name').then(function (r) {
      mine = (r.data || []).filter(function (g) { return g.teacher_id === me.id; });
      load();
    });
  }

  Object.assign(T.ar, {
    hw_h: 'واجباتي', hw_tab_todo: 'مطلوب', hw_tab_sent: 'اتسلم', hw_tab_graded: 'اتصحح', hw_tab_late: 'متأخر',
    hw_st_todo: 'مطلوب', hw_st_sent: 'اتسلم', hw_st_graded: 'اتصحح', hw_st_late: 'متأخر',
    hw_due: 'الموعد', hw_no_due: 'من غير موعد محدد', hw_upload: 'ارفع الحل', hw_edit: 'عدّل التسليم',
    hw_send_title: 'تسليم الواجب', hw_answer: 'حلّك (نص)', hw_file: 'أو ارفع صورة أو PDF',
    hw_file_hint: 'jpg أو png أو pdf، ٥ ميجا كحد أقصى.', hw_current_file: 'الملف المرفوع',
    hw_submit: 'سلّم', hw_need_one: 'اكتب الحل أو ارفع ملف الأول.',
    hw_too_big: 'الملف أكبر من ٥ ميجا.', hw_bad_type: 'الملف لازم يكون jpg أو png أو pdf.',
    hw_saved: 'اتسلم. المدرس هيصححه.', hw_view: 'شوف الملف', hw_sent_at: 'اتسلم في',
    hw_grade: 'الدرجة', hw_feedback: 'تعليق المدرس',
    hw_empty_late: 'مفيش واجبات متأخرة.', hw_empty_todo: 'مفيش واجبات مطلوبة دلوقتي.', hw_empty_sent: 'مفيش تسليمات مستنية التصحيح.',
    hw_empty_graded: 'مفيش واجبات اتصححت لسه.',
    mat_h: 'المواد', mat_search: 'ابحث في المواد', mat_k_all: 'كل الأنواع', mat_k_file: 'ملف',
    mat_k_link: 'رابط', mat_k_rec: 'تسجيل حصة', mat_open: 'افتح', mat_dl: 'نزّل',
    mat_empty: 'المدرس لسه مارفعش مواد.',
    hw_t_h: 'واجبات وتسليمات', hw_new: 'واجب جديد', hw_subs: 'التسليمات',
    hw_only_ungraded: 'لسه ما اتصححش', hw_not_sent: 'لم يسلّم', hw_return: 'رجّع للطالب',
    hw_att: 'مرفق الواجب', hw_late_tag: 'متأخر', hw_late_filter: 'اتسلم متأخر',
    hw_grade_of: 'من ١٠', hw_grade_range: 'الدرجة من ١٠ بس.',
    hw_att_url: 'رابط مرفق للواجب (اختياري)', hw_att_file: 'أو ملف مرفق (اختياري)',
    hw_comment: 'تعليق للطالب', hw_returned: 'الدرجة اتحفظت ورجعت للطالب.',
    hw_new_title: 'واجب جديد', hw_group: 'المجموعة', hw_instructions: 'التعليمات',
    hw_link_session: 'اربط بحصة (اختياري)', hw_none: 'بدون', hw_created: 'الواجب اتنشأ.',
    hw_due_hint: 'الموعد بتوقيتك المحلي.', hw_count: 'تسليمات', hw_graded_n: 'اتصححت',
    hw_t_empty: 'مفيش واجبات لسه.', hw_none_here: 'مفيش حاجة هنا.',
    mat_upload: 'ارفع مادة', mat_up_title: 'مادة جديدة', mat_kind: 'النوع',
    mat_url: 'الرابط (درايف مثلاً)', mat_file_opt: 'أو ارفع ملف (اختياري)',
    mat_level_opt: 'لكل المستوى', mat_saved: 'المادة اتضافت.', mat_need_url: 'حط الرابط الأول.',
    mat_saved_empty: 'مفيش مواد لسه.', hw_need_title: 'اكتب عنوان الواجب.',
    hw_del: 'احذف التسليم', hw_del_title: 'حذف التسليم',
    hw_del_ask: 'متأكد؟ التسليم هيتشال خالص ومش هينفع ترجعه.',
    hw_del_yes: 'احذفه', hw_del_no: 'رجوع',
    hw_deleted: 'التسليم اتشال. تقدر ترفع واحد جديد.',
    hw_del_denied: 'مش متاح تحذف التسليم ده.'
  });
  Object.assign(T.en, {
    hw_h: 'My homework', hw_tab_todo: 'To do', hw_tab_sent: 'Submitted', hw_tab_graded: 'Graded', hw_tab_late: 'Late',
    hw_st_todo: 'To do', hw_st_sent: 'Submitted', hw_st_graded: 'Graded', hw_st_late: 'Late',
    hw_due: 'Due', hw_no_due: 'No due date', hw_upload: 'Upload answer', hw_edit: 'Edit submission',
    hw_send_title: 'Submit homework', hw_answer: 'Your answer (text)', hw_file: 'Or upload an image or PDF',
    hw_file_hint: 'jpg, png or pdf, 5 MB max.', hw_current_file: 'Uploaded file',
    hw_submit: 'Submit', hw_need_one: 'Write your answer or attach a file first.',
    hw_too_big: 'File is larger than 5 MB.', hw_bad_type: 'File must be jpg, png or pdf.',
    hw_saved: 'Submitted. Your teacher will grade it.', hw_view: 'View file', hw_sent_at: 'Submitted',
    hw_grade: 'Grade', hw_feedback: 'Teacher comment',
    hw_empty_late: 'Nothing is late.', hw_empty_todo: 'No homework due right now.', hw_empty_sent: 'Nothing waiting to be graded.',
    hw_empty_graded: 'No graded homework yet.',
    mat_h: 'Materials', mat_search: 'Search materials', mat_k_all: 'All types', mat_k_file: 'File',
    mat_k_link: 'Link', mat_k_rec: 'Session recording', mat_open: 'Open', mat_dl: 'Download',
    mat_empty: 'Your teacher has not added materials yet.',
    hw_t_h: 'Homework and submissions', hw_new: 'New homework', hw_subs: 'Submissions',
    hw_only_ungraded: 'Not graded yet', hw_not_sent: 'Not submitted', hw_return: 'Return to student',
    hw_att: 'Homework file', hw_late_tag: 'Late', hw_late_filter: 'Submitted late',
    hw_grade_of: 'out of 10', hw_grade_range: 'Grade is out of 10.',
    hw_att_url: 'Attachment link (optional)', hw_att_file: 'Or attachment file (optional)',
    hw_comment: 'Comment for the student', hw_returned: 'Grade saved and returned to the student.',
    hw_del: 'Delete submission', hw_del_title: 'Delete submission',
    hw_del_ask: 'Sure? The submission is removed for good and cannot be undone.',
    hw_del_yes: 'Delete it', hw_del_no: 'Back',
    hw_deleted: 'Submission removed. You can upload a new one.',
    hw_del_denied: 'You cannot delete this submission.',
    hw_new_title: 'New homework', hw_group: 'Group', hw_instructions: 'Instructions',
    hw_link_session: 'Link to a session (optional)', hw_none: 'None', hw_created: 'Homework created.',
    hw_due_hint: 'Due time is in your local timezone.', hw_count: 'Submissions', hw_graded_n: 'Graded',
    hw_t_empty: 'No homework yet.', hw_none_here: 'Nothing here.',
    mat_upload: 'Add material', mat_up_title: 'New material', mat_kind: 'Type',
    mat_url: 'Link (Drive, for example)', mat_file_opt: 'Or upload a file (optional)',
    mat_level_opt: 'Whole level', mat_saved: 'Material added.', mat_need_url: 'Add the link first.',
    mat_saved_empty: 'No materials yet.', hw_need_title: 'Write a title.'
  });

  /* ---------- phase 7: announcements + reminders ---------- */
  function p7audLabel(a) {
    if (a.audience === 'students') return t('p7_aud_students');
    if (a.audience === 'teachers') return t('p7_aud_teachers');
    if (a.audience === 'group') return t('p7_aud_group') + (a.group_name ? ': ' + a.group_name : '');
    if (a.audience === 'level') return t('p7_aud_level') + (a.level_no ? ' ' + a.level_no : '');
    return t('p7_aud_all');
  }

  function p7isNew(v) {
    if (!v) return false;
    return (Date.now() - new Date(v).getTime()) < 7 * 24 * 3600 * 1000;
  }

  function p7admin() {
    var body = document.getElementById('p7Admin');
    if (!body) return;
    var S = { groups: [], rows: [] };

    body.innerHTML =
      '<h2 class="pt-sec-h">' + t('announcements') + '</h2><div class="glass pt-mini">' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="p7New">' + t('p7_new_ann') + '</button></div>' +
        '<div id="p7AnnList"><p class="pt-m">' + t('loading') + '</p></div>' +
      '</div>' +
      '<h2 class="pt-sec-h">' + t('p7_rem_h') + '</h2><div class="glass pt-mini">' +
        '<div id="p7RemForm"><p class="pt-m">' + t('loading') + '</p></div>' +
      '</div>';

    function drawList() {
      var el = document.getElementById('p7AnnList');
      if (!el) return;
      if (!S.rows.length) { el.innerHTML = '<p class="pt-m">' + t('no_data') + '</p>'; return; }
      el.innerHTML = S.rows.map(function (a) {
        var g = S.groups.filter(function (x) { return x.id === a.group_id; })[0];
        var tags = (a.pinned ? '<span class="pt-tag ok">' + t('p7_pinned') + '</span>' : '') +
          (a.archived ? '<span class="pt-tag no">' + t('p7_archived') + '</span>' : '') +
          (a.publish_at && new Date(a.publish_at).getTime() > Date.now() ? '<span class="pt-tag late">' + t('p7_scheduled') + '</span>' : '');
        return '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + esc(a.title) + '</span><span>' + tags + '</span></div>' +
          (a.body ? '<p class="pt-m">' + esc(a.body) + '</p>' : '') +
          '<div class="pt-m">' + esc(p7audLabel({ audience: a.audience, group_name: g ? g.name : '', level_no: a.level_no })) +
          ' · ' + esc(fmtDT(a.publish_at || a.created_at)) + '</div>' +
          '<div class="pt-btn-row">' +
            '<button class="btn sm ghost" type="button" data-p7pin="' + esc(a.id) + '" data-v="' + (a.pinned ? '0' : '1') + '">' + (a.pinned ? t('p7_unpin') : t('p7_pin')) + '</button>' +
            '<button class="btn sm ghost" type="button" data-p7arch="' + esc(a.id) + '" data-v="' + (a.archived ? '0' : '1') + '">' + (a.archived ? t('p7_restore') : t('p7_archive')) + '</button>' +
          '</div></div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-p7pin]'), function (b) {
        b.addEventListener('click', function () { p7patchAnn(b.dataset.p7pin, { pinned: b.dataset.v === '1' }); });
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-p7arch]'), function (b) {
        b.addEventListener('click', function () { p7patchAnn(b.dataset.p7arch, { archived: b.dataset.v === '1' }); });
      });
    }

    function p7patchAnn(id, patch) {
      sb.from('announcements').update(patch).eq('id', id).then(function (r) {
        if (r.error) { console.error(r.error); bad(); return; }
        ok(t('saved'));
        load();
      });
    }

    function drawRem(cfg) {
      cfg = cfg || {};
      var el = document.getElementById('p7RemForm');
      if (!el) return;
      var kinds = [['session_1h', 'p7_rem_session'], ['payment_due', 'p7_rem_pay'], ['renewal_soon', 'p7_rem_ren']];
      el.innerHTML = kinds.map(function (k) {
        var on = cfg[k[0]] !== false;
        return '<div class="pt-card2"><label class="pt-chk"><input type="checkbox" id="p7_' + k[0] + '"' + (on ? ' checked' : '') + '> <span>' + t(k[1]) + '</span></label>' +
          '<label class="pt-lbl"><span>' + t('p7_title') + '</span><input class="pt-in" type="text" id="p7_' + k[0] + '_t" value="' + esc(cfg[k[0] + '_title'] || '') + '"></label>' +
          '<label class="pt-lbl"><span>' + t('p7_body') + '</span><input class="pt-in" type="text" id="p7_' + k[0] + '_b" value="' + esc(cfg[k[0] + '_body'] || '') + '"></label></div>';
      }).join('') +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="p7RemSave">' + t('save') + '</button>' +
        '<button class="btn sm ghost" type="button" id="p7RemRun">' + t('p7_run_now') + '</button></div>' +
        '<p class="pt-hint">' + t('p7_rem_hint') + '</p>' +
        '<p class="pt-msg" id="p7RemMsg" style="display:none"></p>';
      el.querySelector('#p7RemSave').addEventListener('click', function () {
        var out = {};
        kinds.forEach(function (k) {
          out[k[0]] = el.querySelector('#p7_' + k[0]).checked;
          var tt = el.querySelector('#p7_' + k[0] + '_t').value.trim();
          var bb = el.querySelector('#p7_' + k[0] + '_b').value.trim();
          if (tt) out[k[0] + '_title'] = tt;
          if (bb) out[k[0] + '_body'] = bb;
        });
        sb.from('settings').upsert({ key: 'reminders', value: out }).then(function (r) {
          var m = document.getElementById('p7RemMsg');
          if (r.error) { console.error(r.error); p6say(m, t('error')); return; }
          p6say(m, t('saved'), true);
        });
      });
      el.querySelector('#p7RemRun').addEventListener('click', function () {
        var b = this;
        pAsk(t('ask_reminders'), function () {
        b.disabled = true;
        sb.rpc('run_reminders_admin').then(function (r) {
          b.disabled = false;
          var m = document.getElementById('p7RemMsg');
          if (r.error) { console.error(r.error); p6say(m, t('error')); return; }
          var d = r.data || {};
          p6say(m, t('p7_run_done') + ' ' + (d.session_1h || 0) + ' / ' + (d.payment_due || 0) + ' / ' + (d.renewal_soon || 0), true);
        });
        });
      });
    }

    function openNew() {
      var ov = p6overlay(t('p7_new_ann'),
        '<label class="pt-lbl"><span>' + t('title') + '</span><input id="p7T" class="pt-in" type="text"></label>' +
        '<label class="pt-lbl"><span>' + t('body') + '</span><textarea id="p7B" class="pt-in" rows="3"></textarea></label>' +
        '<label class="pt-lbl"><span>' + t('p7_audience') + '</span><select id="p7A" class="pt-in">' +
          '<option value="all">' + t('p7_aud_all') + '</option><option value="students">' + t('p7_aud_students') + '</option>' +
          '<option value="teachers">' + t('p7_aud_teachers') + '</option><option value="group">' + t('p7_aud_group') + '</option>' +
          '<option value="level">' + t('p7_aud_level') + '</option></select></label>' +
        '<label class="pt-lbl" id="p7GW" style="display:none"><span>' + t('hw_group') + '</span><select id="p7G" class="pt-in">' +
          S.groups.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>'; }).join('') + '</select></label>' +
        '<label class="pt-lbl" id="p7LW" style="display:none"><span>' + t('level') + '</span><input id="p7L" class="pt-in" type="number" min="1" max="20"></label>' +
        '<label class="pt-lbl"><span>' + t('p7_publish_at') + '</span><input id="p7P" class="pt-in" type="datetime-local"></label>' +
        '<label class="pt-chk"><input id="p7Pin" type="checkbox"> <span>' + t('p7_pin') + '</span></label>' +
        '<div class="pt-btn-row"><button class="btn sm" type="button" id="p7Save">' + t('publish') + '</button></div>' +
        '<p class="pt-msg" id="p7Msg" style="display:none"></p>');
      var a = ov.querySelector('#p7A');
      a.addEventListener('change', function () {
        ov.querySelector('#p7GW').style.display = a.value === 'group' ? '' : 'none';
        ov.querySelector('#p7LW').style.display = a.value === 'level' ? '' : 'none';
      });
      ov.querySelector('#p7Save').addEventListener('click', function () {
        var btn = this;
        var title = ov.querySelector('#p7T').value.trim();
        var msg = ov.querySelector('#p7Msg');
        if (!title) { p6say(msg, t('hw_need_title')); return; }
        var aud = a.value;
        btn.disabled = true;
        sb.from('announcements').insert({
          title: title,
          body: ov.querySelector('#p7B').value.trim() || null,
          audience: aud,
          group_id: aud === 'group' ? ov.querySelector('#p7G').value : null,
          level_no: aud === 'level' ? Number(ov.querySelector('#p7L').value || 0) || null : null,
          pinned: ov.querySelector('#p7Pin').checked,
          publish_at: p6local(ov.querySelector('#p7P').value) || new Date().toISOString(),
          created_by: me.id
        }).then(function (r) {
          btn.disabled = false;
          if (r.error) { console.error(r.error); p6say(msg, t('error')); return; }
          ov.parentNode.removeChild(ov);
          ok(t('saved'));
          load();
        });
      });
    }

    function load() {
      sb.from('groups').select('id,name').order('name').then(function (r) {
        S.groups = r.data || [];
        sb.from('announcements').select('id,title,body,audience,group_id,level_no,pinned,publish_at,created_at,archived')
          .order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(40).then(function (r2) {
            S.rows = r2.data || [];
            drawList();
          });
      });
      sb.from('settings').select('value').eq('key', 'reminders').maybeSingle().then(function (r3) {
        drawRem((r3.data && r3.data.value) || {});
      });
    }

    var nb = document.getElementById('p7New');
    if (nb) nb.addEventListener('click', openNew);
    load();
  }

  Object.assign(T.ar, { saving: 'جاري الحفظ…' });
  Object.assign(T.en, { saving: 'Saving…' });

  /* ---------- phase 8: levels, certificates, reports ---------- */
  function hasPhone(s) {
    if (!s) return false;
    var t = String(s).replace(/\u00a0/g, ' ');
    t = t.replace(/[\u0660-\u0669]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 1584); })
         .replace(/[\u06f0-\u06f9]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 1728); });
    t = t.replace(/[0-9]{4}[-/.][0-9]{1,2}[-/.][0-9]{1,2}/g, ' ')
         .replace(/[0-9]{1,2}[-/.][0-9]{1,2}[-/.][0-9]{2,4}/g, ' ');
    if (/(^|[^0-9])(\+|00)?[0-9]{7,}/.test(t)) return true;
    var re = /(?:\+?[0-9]{1,5}[ \t\-.()]{1,2}){2,}[0-9]{2,5}/g, m;
    while ((m = re.exec(t)) !== null) {
      if (m[0].replace(/[^0-9]/g, '').length >= 8) return true;
      if (m.index === re.lastIndex) re.lastIndex++;
    }
    return false;
  }

  function p8host(id) {
    /* the student shell moves these hosts into the visible screen; reuse the one that is
       already on the page instead of rebuilding it inside the hidden #liveBody */
    var old = document.getElementById(id);
    if (old) return old;
    var body = document.getElementById('liveBody');
    if (!body) return null;
    var host = document.createElement('div');
    host.id = id;
    body.appendChild(host);
    return host;
  }

  function p8statusTag(st) {
    if (st === 'graded') return '<span class="pt-tag ok">' + t('p8_st_graded') + '</span>';
    if (st === 'submitted') return '<span class="pt-tag late">' + t('p8_st_submitted') + '</span>';
    return '<span class="pt-tag no">' + t('p8_st_pending') + '</span>';
  }


  function p8narrow() { return (window.innerWidth || 999) < 560; }

  function p8cards(rows, cols, extra) {
    if (!rows.length) return '<p class="pt-m">' + t('no_data') + '</p>';
    return rows.map(function (r) {
      var h = '<div class="pt-card2">';
      cols.forEach(function (c, i) {
        h += '<div class="pt-row"><span class="pt-m">' + esc(c[0]) + '</span><b>' + esc(r[c[1]] == null ? '—' : String(r[c[1]])) + '</b></div>';
      });
      if (extra) h += extra(r);
      return h + '</div>';
    }).join('');
  }

  function p8csv(rows, cols, name) {
    var head = cols.map(function (c) { return '"' + c[0] + '"'; }).join(',');
    var body = rows.map(function (r) {
      return cols.map(function (c) {
        var v = r[c[1]];
        if (v === null || v === undefined) v = '';
        return '"' + String(v).replace(/"/g, '""') + '"';
      }).join(',');
    }).join('\r\n');
    var blob = new Blob(['\ufeff' + head + '\r\n' + body], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1500);
  }

  function p8student() {
    var host = p8host('p8Student');
    if (!host) return;
    host.innerHTML =
      '<div class="sxstrip" id="p8Strip"><div class="sxstrip-h"><span class="sxstrip-t">' + t('p8_strip_h') + '</span>' +
      '<span class="sxstrip-c" id="p8StripC"></span></div><div class="sxstrip-rail" id="p8StripRail"></div>' +
      '<p class="sxstrip-note" id="p8StripNote"></p></div>' +
      '<h2 class="pt-sec-h" id="p8ProjH">' + t('p8_project_h') + '</h2><div class="glass pt-mini" id="p8Proj"><p class="pt-m">' + t('loading') + '</p></div>' +
      '<h2 class="pt-sec-h">' + t('p8_cert_h') + '</h2><div class="glass pt-mini" id="p8Cert"><p class="pt-m">' + t('loading') + '</p></div>';
    p8strip();

    bselOne('students', function () { return memoRead('lv:' + me.id, function () { return sb.from('students').select('level_no').eq('id', me.id).maybeSingle(); }); }).then(function (r) {
      var baseLvl = Number((r.data && r.data.level_no) || 1) || 1;
      memoRead('certs:' + me.id, function () { return sb.from('certificates').select('level_no,kind').eq('student_id', me.id); }).then(function (cr) {
        /* level 12 sealed means every level is done, so the student is on the end-of-course project */
        var sealed12 = (cr.data || []).some(function (c) { return (c.kind || 'level') === 'level' && c.level_no === 12; });
        p8paintProject(sealed12 ? 13 : baseLvl);
      });
    });

    /* read straight from the table: the student bootstrap cache predates the kind column, so a
       cached row would silently look like a level certificate */
    /* one type of certificate now: the end-of-course one. Level certificates are not issued any
       more, so a level row is never shown here (and the server refuses to draw one). */
    memoRead('certfinal:' + me.id, function () { return sb.from('certificates').select('level_no,kind,code,issued_at,person_code').eq('student_id', me.id).eq('kind', 'final').order('issued_at', { ascending: false }); }).then(function (r) {
      var el = document.getElementById('p8Cert');
      if (!el) return;
      var rows = r.data || [];
      if (!rows.length) { el.innerHTML = '<p class="pt-m">' + t('p8_no_cert') + '</p>'; return; }
      el.innerHTML = rows.map(function (c) {
        return '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + esc(t('p8_final_cert')) + '</span>' +
          '<span class="pt-tag ok">' + t('p8_issued') + '</span></div>' +
          '<div class="pt-m">' + t('p8_id') + ': <b dir="ltr">' + esc(c.person_code || me.person_code || '') + '</b></div>' +
          '<div class="pt-m">' + t('p8_code') + ': <b dir="ltr">' + esc(c.code) + '</b></div>' +
          '<div class="pt-m">' + esc(fmtDT(c.issued_at)) + '</div>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="/verify?code=' + encodeURIComponent(c.code) + '" target="_blank" rel="noopener">' + t('p8_verify') + '</a>' +
          (String(me.name_en || '').trim()
            ? '<button class="btn sm" type="button" data-p8pdf="' + esc(c.code) + '" data-p8day="' + esc(p8day(c.issued_at)) + '">' + t('p8_print') + '</button>'
            : '<button class="btn sm" type="button" disabled title="' + esc(t('p8_need_en')) + '">' + t('p8_print') + '</button>') +
          '</div>' +
          (String(me.name_en || '').trim() ? '' : '<p class="pt-m">' + t('p8_need_en') + '</p>') + '</div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-p8pdf]'), function (b) {
        b.addEventListener('click', function () { p8certPdf(b.getAttribute('data-p8pdf'), b, b.getAttribute('data-p8day')); });
      });
    });
  }

  /* The course certificate is a real PDF, drawn by the Pages Function in functions/api/cert-pdf.js:
     the student's own token goes in, R2 comes out. Nothing is stored in the browser and no design
     lives in this file, so a change of artwork never needs a front-end change. */
  /* the day the certificate prints: the same Cairo day the card shows */
  function p8day(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-GB', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) { return ''; }
  }

  function p8certPdf(code, btn, day) {
    if (!code) return;
    var old = btn ? btn.textContent : '';
    function done() { if (btn) { btn.disabled = false; btn.textContent = old; } }
    if (btn) { btn.disabled = true; btn.textContent = t('p8_pdf_wait'); }
    sb.auth.getSession().then(function (r) {
      var tok = r && r.data && r.data.session && r.data.session.access_token;
      if (!tok) { done(); return; }
      return fetch('/api/cert-pdf?code=' + encodeURIComponent(code) + (day ? '&d=' + encodeURIComponent(day) : ''), { headers: { Authorization: 'Bearer ' + tok } }).then(function (res) {
        if (!res.ok) {
          return res.clone().json().then(function (jj) {
            done();
            alert((jj && jj.error) === 'name_en_missing' ? t('p8_need_en') : t('p8_pdf_fail'));
            return null;
          }, function () { done(); alert(t('p8_pdf_fail')); return null; });
        }
        return res.blob();
      }).then(function (blob) {
        if (!blob) return;
        var u = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = u;
        a.download = 'STEPSY-' + code + '.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
        done();
      });
    }).catch(function () { done(); alert(t('p8_pdf_fail')); });
  }

  /* the project block: the student's current level, or the end-of-course project
     (level 13, a reserved slot that is not one of the 12 levels) once level 12 is sealed */
  function p8paintProject(lvl) {
    if (Number(lvl) > 12) { p8paintFinalProject(); return; }
    bselFirst('level_projects', function (x) { return x.level_no === lvl; }, function () { return sb.from('level_projects').select('id,level_no,status,file_path,link,grade,feedback,submitted_at,graded_at')
      .eq('student_id', me.id).eq('level_no', lvl).maybeSingle(); }).then(function (r2) {
        var p = r2.data || null;
        var el = document.getElementById('p8Proj');
        if (!el) return;
        var projH = document.getElementById('p8ProjH');
        if (projH) projH.textContent = t('p8_project_h');
        var h = '<span class="pt-k">' + esc(lvlLabel(lvl)) + '</span>';
        h += '<p class="pt-m">' + t('p8_project_intro') + '</p>';
        if (p) {
          h += '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + t('p8_project') + '</span><span>' + p8statusTag(p.status) + '</span></div>';
          if (p.submitted_at) h += '<div class="pt-m">' + t('p8_submitted_at') + ': ' + esc(fmtDT(p.submitted_at)) + '</div>';
          if (p.status === 'graded') {
            h += '<div class="pt-m">' + t('p8_grade') + ': <b>' + esc(String(p.grade == null ? '' : p.grade)) + ' / 100</b></div>';
            if (p.feedback) h += '<div class="pt-m">' + t('p8_feedback') + ': ' + esc(p.feedback) + '</div>';
          }
          if (p.file_path) h += '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-p8file="' + esc(p.file_path) + '">' + t('p8_open_file') + '</button></div>';
          if (p.link) h += '<div class="pt-btn-row"><a class="btn sm ghost" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + t('p8_open_link') + '</a></div>';
          h += '</div>';
        } else {
          h += '<p class="pt-m">' + t('p8_no_project') + '</p>';
        }
        if (!p || p.status !== 'graded') {
          h += '<div class="pt-form"><span class="pt-k">' + t('p8_upload') + '</span>' +
            '<div class="pt-file"><input id="p8File" class="pt-file-in" type="file" accept=".pdf,image/png,image/jpeg">' +
            '<label class="btn sm ghost pt-file-btn" for="p8File">' + t('p8_choose') + '</label>' +
            '<span class="pt-file-name" id="p8FileName">' + t('p8_no_file') + '</span></div>' +
            '<div class="pt-btn-row"><button class="btn sm" type="button" id="p8Send">' + (p && p.status === 'submitted' ? t('p8_resend') : t('p8_submit')) + '</button></div>' +
            '<p class="pt-hint">' + t('p8_upload_hint') + '</p><p class="pt-msg" id="p8Msg" style="display:none"></p></div>';
        }
        el.innerHTML = h;
        var fb = el.querySelector('[data-p8file]');
        if (fb) fb.addEventListener('click', function () { p6open('submissions', fb.getAttribute('data-p8file'), false); });
        var fin = el.querySelector('#p8File'), fname = el.querySelector('#p8FileName');
        if (fin && fname) fin.addEventListener('change', function () {
          fname.textContent = (fin.files && fin.files[0]) ? fin.files[0].name : t('p8_no_file');
        });
        var send = el.querySelector('#p8Send');
        if (send) send.addEventListener('click', function () {
          var inp = el.querySelector('#p8File');
          var msg = el.querySelector('#p8Msg');
          var f = inp && inp.files && inp.files[0];
          if (!f) { p6say(msg, t('p8_need_file')); return; }
          if (f.size > 5 * 1024 * 1024) { p6say(msg, t('p8_big')); return; }
          send.disabled = true;
          var path = me.id + '/project-l' + lvl + '-' + Date.now() + (f.name && f.name.toLowerCase().slice(-4) === '.pdf' ? '.pdf' : '.png');
          p6upload('submissions', path, f, function (upErr) {
            if (upErr) { console.error(upErr); send.disabled = false; p6say(msg, t('error')); return; }
            sb.from('level_projects').upsert({
              student_id: me.id, level_no: lvl, status: 'submitted', file_path: path, storage: 'r2', submitted_at: new Date().toISOString()
            }, { onConflict: 'student_id,level_no' }).then(function (w) {
              send.disabled = false;
              if (w.error) { console.error(w.error); p6say(msg, t('error')); return; }
              ok(t('p8_sent_ok'));
              p8student();
            });
          });
        });
      });
  }

  /* the end-of-course project: its own record, its own heading, graded like a level project but
     it finishes the course instead of unlocking a level */
  function p8paintFinalProject() {
    var el = document.getElementById('p8Proj');
    if (!el) return;
    var projH = document.getElementById('p8ProjH');
    if (projH) projH.textContent = t('p8_final_sec_h');
    sb.from('final_projects').select('id,status,file_path,link,grade,feedback,submitted_at').eq('student_id', me.id).maybeSingle().then(function (r) {
      var p = r.data || null;
      var h = '<span class="pt-k">' + esc(t('p8_stage_final')) + '</span>';
      h += '<p class="pt-m">' + t('p8_final_project_intro') + '</p>';
      if (p) {
        h += '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + t('p8_final_sec_h') + '</span><span>' + p8statusTag(p.status) + '</span></div>';
        if (p.submitted_at) h += '<div class="pt-m">' + t('p8_submitted_at') + ': ' + esc(fmtDT(p.submitted_at)) + '</div>';
        if (p.status === 'graded') {
          h += '<div class="pt-m">' + t('p8_grade') + ': <b>' + esc(String(p.grade == null ? '' : p.grade)) + ' / 100</b></div>';
          if (p.feedback) h += '<div class="pt-m">' + t('p8_feedback') + ': ' + esc(p.feedback) + '</div>';
        }
        if (p.file_path) h += '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-p8ffile="' + esc(p.file_path) + '">' + t('p8_open_file') + '</button></div>';
        if (p.link) h += '<div class="pt-btn-row"><a class="btn sm ghost" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + t('p8_open_link') + '</a></div>';
        h += '</div>';
      } else {
        h += '<p class="pt-m">' + t('p8_no_project') + '</p>';
      }
      if (!p || p.status !== 'graded') {
        h += '<div class="pt-form"><span class="pt-k">' + t('p8_upload') + '</span>' +
          '<div class="pt-file"><input id="p8FFile" class="pt-file-in" type="file" accept=".pdf,image/png,image/jpeg">' +
          '<label class="btn sm ghost pt-file-btn" for="p8FFile">' + t('p8_choose') + '</label>' +
          '<span class="pt-file-name" id="p8FFileName">' + t('p8_no_file') + '</span></div>' +
          '<div class="pt-btn-row"><button class="btn sm" type="button" id="p8FSend">' + (p && p.status === 'submitted' ? t('p8_resend') : t('p8_submit')) + '</button></div>' +
          '<p class="pt-hint">' + t('p8_upload_hint') + '</p><p class="pt-msg" id="p8FMsg" style="display:none"></p></div>';
      }
      el.innerHTML = h;
      var fb = el.querySelector('[data-p8ffile]');
      if (fb) fb.addEventListener('click', function () { p6open('submissions', fb.getAttribute('data-p8ffile'), false); });
      var fin = el.querySelector('#p8FFile'), fname = el.querySelector('#p8FFileName');
      if (fin && fname) fin.addEventListener('change', function () {
        fname.textContent = (fin.files && fin.files[0]) ? fin.files[0].name : t('p8_no_file');
      });
      var send = el.querySelector('#p8FSend');
      if (send) send.addEventListener('click', function () {
        var inp = el.querySelector('#p8FFile');
        var msg = el.querySelector('#p8FMsg');
        var f = inp && inp.files && inp.files[0];
        if (!f) { p6say(msg, t('p8_need_file')); return; }
        if (f.size > 5 * 1024 * 1024) { p6say(msg, t('p8_big')); return; }
        send.disabled = true;
        var path = me.id + '/project-final-' + Date.now() + (f.name && f.name.toLowerCase().slice(-4) === '.pdf' ? '.pdf' : '.png');
        p6upload('submissions', path, f, function (upErr) {
          if (upErr) { console.error(upErr); send.disabled = false; p6say(msg, t('error')); return; }
          sb.from('final_projects').upsert({
            student_id: me.id, status: 'submitted', file_path: path, storage: 'r2', submitted_at: new Date().toISOString()
          }, { onConflict: 'student_id' }).then(function (w) {
            send.disabled = false;
            if (w.error) { console.error(w.error); p6say(msg, t('error')); return; }
            ok(t('p8_sent_ok'));
            p8paintFinalProject();
          });
        });
      });
    });
  }

  /* the route to the final certificate: 12 level points plus the certificate itself at the end.
     Read from students.level_no (where the student is) and certificates (which levels are sealed),
     so it is right for a student at level 1 and for one at level 11. */
  function p8strip() {
    var rail = document.getElementById('p8StripRail');
    var note = document.getElementById('p8StripNote');
    var cnt = document.getElementById('p8StripC');
    if (!rail) return;
    memoRead('lv:' + me.id, function () { return sb.from('students').select('level_no').eq('id', me.id).maybeSingle(); }).then(function (sr) {
      var raw = Number((sr.data && sr.data.level_no) || 1);
      if (!raw || raw < 1) raw = 1;
      memoRead('certs:' + me.id, function () { return sb.from('certificates').select('level_no,kind').eq('student_id', me.id); }).then(function (cr) {
        var rows = cr.data || [], sealed = {}, finalCert = null;
        rows.forEach(function (c) {
          var k = c.kind || 'level';
          if (k === 'final') finalCert = c; else sealed[c.level_no] = true;
        });
        var allSealed = !!sealed[12] || raw > 12;
        /* a certificate row alone is not proof the course was finished: the congratulation and the
           earned state wait for the levels too, so a stray row cannot tell a level-1 student they
           are done (the server refuses to issue one before that anyway) */
        var earned = !!finalCert && allSealed;
        var doneCount = 0, h = '';
        for (var n = 1; n <= 12; n++) {
          var done = !!(sealed[n] || n < raw || allSealed);
          var now = (n === raw && !done);
          if (done) doneCount++;
          h += '<div class="sxstep' + (done ? ' done' : '') + (now ? ' now' : '') + '">' +
            '<b>' + n + '</b><i>' + (done ? '&#10003;' : (now ? t('p8_strip_here') : '')) + '</i></div>';
        }
        var lock = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/></svg>';
        h += '<div class="sxstep fin ' + (earned ? 'earned' : 'locked') + '"><b>' +
          (earned ? '&#10003; ' : lock) + t('p8_strip_final') + '</b><i>' +
          (earned ? t('p8_strip_open') : (allSealed ? t('p8_strip_here') : t('p8_strip_shut'))) + '</i></div>';
        rail.innerHTML = h;
        if (cnt) cnt.textContent = t('p8_strip_done') + ' ' + doneCount + ' / 12';
        if (note) note.textContent = earned ? t('p8_strip_ready') : t('p8_strip_locked');
        try {
          var mark = rail.querySelector('.now') || rail.querySelector('.fin');
          if (mark && rail.scrollWidth > rail.clientWidth + 4) mark.scrollIntoView({ inline: 'center', block: 'nearest' });
        } catch (e) { }
      });
    });
  }

  /* one certificate design, two types: the level certificate (levels 1 to 12) and the course
     certificate, which only exists after all 12 levels and the end-of-course project are passed.
     Always English and always A4, whatever the interface language is. */
  function p8certPrint(code, lvl, issued, pcode, kind) {
    var name = (me && me.full_name) || '';
    var isFinal = kind === 'final';
    var w = window.open('', '_blank');
    if (!w) { bad(); return; }
    var when = String(issued || '');
    try { when = new Date(issued).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { }
    var sub = isFinal ? 'Full Course &middot; Levels 1 to 12' : 'Level ' + esc(String(lvl)) + ' of 12';
    var line = isFinal
      ? 'Completed all 12 levels of the Basic Course and passed the end-of-course project'
      : 'Completed Level ' + esc(String(lvl)) + ' of 12 successfully';
    var html = '<!doctype html><html dir="ltr" lang="en"><head><meta charset="utf-8"><title>' + esc(code) + '</title>' +
      '<style>@page{size:A4;margin:14mm}body{font-family:"Cairo",Tahoma,Arial,sans-serif;margin:0;padding:40px;color:#111}' +
      '.c{border:8px double #5b8cff;border-radius:16px;padding:48px;text-align:center;max-width:760px;margin:0 auto}' +
      'h1{font-size:34px;margin:0 0 6px}b{font-size:26px}span{display:block;margin-top:10px;font-size:16px;color:#444}' +
      '.sub{margin-top:2px;font-size:14px;letter-spacing:1.5px;text-transform:uppercase;color:#5b8cff}' +
      '.code{margin-top:26px;font-family:monospace;font-size:18px;letter-spacing:2px}</style></head><body>' +
      '<div class="c"><h1>STEPSY</h1><span>Certificate of Completion</span><span class="sub">' + sub + '</span>' +
      '<b style="display:block;margin-top:22px">' + esc(name) + '</b>' +
      '<span style="font-family:monospace;font-size:20px;letter-spacing:2px;color:#111">' + esc(pcode || '') + '</span>' +
      '<span>' + line + '</span>' +
      '<span>Issued: ' + esc(when) + '</span>' +
      '<div class="code">' + esc(code) + '</div>' +
      '<span>Verify at stepsyenglish.com/verify</span></div>' +
      '<script>window.onload=function(){setTimeout(function(){window.print();},300);};</scr' + 'ipt></body></html>';
    w.document.open(); w.document.write(html); w.document.close();
  }

  function p8teacher() {
    var host = p8host('p8Teacher');
    if (!host) return;
    host.innerHTML = '<h2 class="pt-sec-h">' + t('p8_endproject_h') + '</h2><div class="glass pt-mini" id="p8TList"><p class="pt-m">' + t('loading') + '</p></div>' +
      '<h2 class="pt-sec-h">' + t('p8_final_sec_h') + '</h2><div class="glass pt-mini" id="p8TFinal"><p class="pt-m">' + t('loading') + '</p></div>';
    sb.from('groups').select('id,name').eq('teacher_id', me.id).then(function (gr) {
      var gids = (gr.data || []).map(function (g) { return g.id; });
      if (!gids.length) { var e0 = document.getElementById('p8TList'); if (e0) e0.innerHTML = '<p class="pt-m">' + t('no_data') + '</p>'; return; }
      sb.from('students').select('id,group_id,level_no').in('group_id', gids).then(function (sr) {
        var studs = sr.data || [];
        if (!studs.length) { var e1 = document.getElementById('p8TList'); if (e1) e1.innerHTML = '<p class="pt-m">' + t('no_students') + '</p>'; return; }
        var ids = studs.map(function (s) { return s.id; });
        sb.rpc('people_directory').then(function (pr) {
          var names = {};
          (pr.data || []).forEach(function (p) { names[p.id] = p.full_name; });
          sb.from('level_projects').select('id,student_id,level_no,status,grade,file_path,submitted_at').in('student_id', ids).then(function (lr) {
            var projs = lr.data || [];
            var el = document.getElementById('p8TList');
            if (!el) return;
            var h = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('th_name') + '</th><th>' + t('p8_level') + '</th><th>' + t('p8_status') + '</th><th>' + t('p8_grade') + '</th><th></th></tr></thead><tbody>';
            studs.forEach(function (s) {
              var p = projs.filter(function (x) { return x.student_id === s.id && x.level_no === (s.level_no || 1); })[0];
              var st = p ? p.status : 'pending';
              h += '<tr><td>' + esc(names[s.id] || '') + '</td><td>' + esc(lvlLabel(s.level_no || 1)) + '</td><td>' + p8statusTag(st) + '</td>' +
                '<td>' + esc(p && p.grade != null ? String(p.grade) : '—') + '</td><td><div class="pt-btn-row">' +
                (p && p.status !== 'pending' ? '<button class="btn sm ghost" type="button" data-p8grade="' + esc(p.id) + '" data-lv="' + esc(String(p.level_no)) + '" data-sid="' + esc(s.id) + '" data-nm="' + esc(names[s.id] || '') + '">' + t('p8_grade_btn') + '</button>' : '') +
                (p && p.status === 'graded' ? '<button class="btn sm" type="button" data-p8close="' + esc(s.id) + '" data-lv="' + esc(String(p.level_no)) + '" data-nm="' + esc(names[s.id] || '') + '">' + t('p8_close_level') + '</button>' : '') +
                '</div></td></tr>';
            });
            h += '</tbody></table></div>';
            el.innerHTML = h;
            Array.prototype.forEach.call(el.querySelectorAll('[data-p8grade]'), function (b) {
              b.addEventListener('click', function () { p8gradeModal(b.getAttribute('data-p8grade'), b.getAttribute('data-nm'), b.getAttribute('data-sid'), false); });
            });
            p8teacherFinal(ids, names);
            Array.prototype.forEach.call(el.querySelectorAll('[data-p8close]'), function (b) {
              b.addEventListener('click', function () {
                if (!window.confirm(t('p8_close_confirm') + ' ' + b.getAttribute('data-nm') + '؟')) return;
                b.disabled = true;
                sb.rpc('close_level', { p_student_id: b.getAttribute('data-p8close'), p_level_no: Number(b.getAttribute('data-lv')) }).then(function (r) {
                  b.disabled = false;
                  if (r.error) { console.error(r.error); bad(); return; }
                  ok(t('p8_closed') + ' ' + ((r.data && r.data.code) || ''));
                  p8teacher();
                });
              });
            });
          });
        });
      });
    });
  }

  /* the end-of-course project sits in its own section, with its own name, so a teacher looks for
     it where the course ends instead of scanning twelve level rows for it */
  function p8teacherFinal(ids, names) {
    var el = document.getElementById('p8TFinal');
    if (!el) return;
    sb.from('final_projects').select('id,student_id,status,grade,file_path,submitted_at').in('student_id', ids).then(function (fr) {
      var rows = fr.data || [];
      var reached = {};
      rows.forEach(function (x) { reached[x.student_id] = true; });
      sb.from('certificates').select('student_id,level_no,kind').in('student_id', ids).then(function (cr) {
        (cr.data || []).forEach(function (c) {
          if ((c.kind || 'level') === 'level' && c.level_no === 12) reached[c.student_id] = true;
        });
        var list = ids.filter(function (id) { return reached[id]; });
        if (!list.length) { el.innerHTML = '<p class="pt-m">' + t('p8_final_none') + '</p>'; return; }
        var h = '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('th_name') + '</th><th>' + t('p8_status') + '</th><th>' + t('p8_grade') + '</th><th></th></tr></thead><tbody>';
        list.forEach(function (id) {
          var p = rows.filter(function (x) { return x.student_id === id; })[0] || null;
          var st = p ? p.status : 'pending';
          h += '<tr><td>' + esc(names[id] || '') + '</td><td>' + p8statusTag(st) + '</td>' +
            '<td>' + esc(p && p.grade != null ? String(p.grade) : '—') + '</td><td><div class="pt-btn-row">' +
            (p && p.status !== 'pending'
              ? '<button class="btn sm ghost" type="button" data-p8fgrade="' + esc(p.id) + '" data-sid="' + esc(id) + '" data-nm="' + esc(names[id] || '') + '">' + t('p8_grade_btn') + '</button>'
              : '<span class="pt-m">' + t('p8_final_waiting') + '</span>') +
            '</div></td></tr>';
        });
        h += '</tbody></table></div><p class="pt-hint">' + t('p8_final_auto') + '</p>';
        el.innerHTML = h;
        Array.prototype.forEach.call(el.querySelectorAll('[data-p8fgrade]'), function (b) {
          b.addEventListener('click', function () { p8gradeModal(b.getAttribute('data-p8fgrade'), b.getAttribute('data-nm'), b.getAttribute('data-sid'), true); });
        });
      });
    });
  }

  function p8gradeModal(id, name, sid, isFinalProj) {
    var ov = p6overlay(t('p8_grade_btn') + ' — ' + (name || ''), 
      (isFinalProj ? '<p class="pt-m">' + t('p8_final_auto_hint') + '</p>' : '') +
      '<label class="pt-lbl"><span>' + t('p8_grade') + ' (0–100)</span><input id="p8G" class="pt-in" type="number" min="0" max="100"></label>' +
      '<label class="pt-lbl"><span>' + t('p8_feedback') + '</span><textarea id="p8F" class="pt-in" rows="3"></textarea></label>' +
      '<div class="pt-btn-row"><button class="btn sm" type="button" id="p8GSave">' + t('save') + '</button></div>' +
      '<p class="pt-msg" id="p8GMsg" style="display:none"></p>');
    ov.querySelector('#p8GSave').addEventListener('click', function () {
      var b = this;
      var g = ov.querySelector('#p8G').value.trim();
      var msg = ov.querySelector('#p8GMsg');
      var n = Number(g);
      if (g === '' || isNaN(n) || n < 0 || n > 100) { p6say(msg, t('p8_grade_bad')); return; }
      b.disabled = true;
      var tbl = isFinalProj ? 'final_projects' : 'level_projects';
      sb.from(tbl).update({
        status: 'graded', grade: n, feedback: ov.querySelector('#p8F').value.trim() || null,
        graded_by: me.id, graded_at: new Date().toISOString()
      }).eq('id', id).then(function (r) {
        b.disabled = false;
        if (r.error) { console.error(r.error); p6say(msg, t('error')); return; }
        ov.parentNode.removeChild(ov);
        if (!isFinalProj) { ok(t('saved')); p8teacher(); return; }
        /* the end-of-course project is the last step: grading it issues the final certificate in
           the same action, with the same checks the function has always made */
        sb.rpc('issue_final_certificate', { p_student_id: sid }).then(function (x) {
          if (x.error) { console.error(x.error); ok(t('p8_final_not_yet')); }
          else ok(t('p8_final_issued') + ' ' + ((x.data && x.data.code) || ''));
          p8teacher();
        });
      });
    });
  }

  function p8admin() {
    var host = p8host('p8Admin');
    if (!host) return;
    host.innerHTML =
      '<h2 class="pt-sec-h">' + t('p8_reports_h') + '</h2><div class="glass pt-mini" id="p8Att"><p class="pt-m">' + t('loading') + '</p></div>' +
      '<div class="glass pt-mini" id="p8Abs"><p class="pt-m">' + t('loading') + '</p></div>' +
      '<div class="glass pt-mini" id="p8Sales"><p class="pt-m">' + t('loading') + '</p></div>' +
      '<h2 class="pt-sec-h">' + t('p8_payroll_h') + '</h2><div class="glass pt-mini" id="p8Pay"><p class="pt-m">' + t('loading') + '</p></div>';

    sb.from('attendance_by_group').select('*').then(function (r) {
      var el = document.getElementById('p8Att');
      if (!el) return;
      if (r.error) { console.error(r.error); el.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; return; }
      var rows = r.data || [];
      var h = '<div class="pt-row"><span class="pt-k">' + t('p8_att_h') + '</span>' +
        '<button class="btn sm ghost" type="button" id="p8CsvAtt">' + t('p8_csv') + '</button></div>';
      if (p8narrow()) {
        h += p8cards(rows.map(function (g) {
          return { group_name: g.group_name, sessions_held: g.sessions_held, present: g.present, absent: g.absent,
                   pct: g.attendance_pct == null ? '—' : String(g.attendance_pct) + '%' };
        }), [[t('hw_group'), 'group_name'], [t('p8_sessions'), 'sessions_held'], [t('p8_present'), 'present'], [t('p8_absent'), 'absent'], ['%', 'pct']]);
      } else {
        h += '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('hw_group') + '</th><th>' + t('p8_sessions') + '</th><th>' + t('p8_present') + '</th><th>' + t('p8_absent') + '</th><th>%</th></tr></thead><tbody>';
        if (!rows.length) h += '<tr><td colspan="5">' + t('no_data') + '</td></tr>';
        rows.forEach(function (g) {
          h += '<tr><td>' + esc(g.group_name || '') + '</td><td>' + esc(String(g.sessions_held || 0)) + '</td><td>' + esc(String(g.present || 0)) + '</td><td>' + esc(String(g.absent || 0)) + '</td><td>' + esc(g.attendance_pct == null ? '—' : String(g.attendance_pct)) + '</td></tr>';
        });
        h += '</tbody></table></div>';
      }
      el.innerHTML = h;
      var cb = document.getElementById('p8CsvAtt');
      if (cb) cb.addEventListener('click', function () {
        p8csv(rows, [['المجموعة', 'group_name'], ['حصص', 'sessions_held'], ['حضور', 'present'], ['غياب', 'absent'], ['نسبة الحضور', 'attendance_pct']], 'attendance-by-group.csv');
      });
    });

    sb.from('attendance_absentees').select('*').limit(5).then(function (r) {
      var el = document.getElementById('p8Abs');
      if (!el) return;
      var rows = r.data || [];
      el.innerHTML = '<span class="pt-k">' + t('p8_top_absent') + '</span>' + (rows.length ? rows.map(function (a) {
        return '<div class="pt-row"><span class="pt-m">' + esc(a.full_name || '') + ' · ' + esc(a.group_name || '') + '</span><span class="pt-tag late">' + esc(String(a.absences)) + '</span></div>';
      }).join('') : '<p class="pt-m">' + t('no_data') + '</p>');
    });

    sb.from('sales_by_month').select('*').limit(12).then(function (r) {
      var el = document.getElementById('p8Sales');
      if (!el) return;
      var rows = r.data || [];
      var h = '<div class="pt-row"><span class="pt-k">' + t('p8_sales_h') + '</span>' +
        '<button class="btn sm ghost" type="button" id="p8CsvSales">' + t('p8_csv') + '</button></div>';
      if (p8narrow()) {
        h += p8cards(rows.map(function (m) {
          return { month: String(m.month || '').slice(0, 7), new_students: m.new_students || 0, renewals: m.renewals || 0, collected: m.collected == null ? 0 : m.collected };
        }), [[t('p8_month'), 'month'], [t('p8_new'), 'new_students'], [t('p8_renew'), 'renewals'], [t('p8_collected'), 'collected']]);
      } else {
        h += '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('p8_month') + '</th><th>' + t('p8_new') + '</th><th>' + t('p8_renew') + '</th><th>' + t('p8_collected') + '</th></tr></thead><tbody>';
        if (!rows.length) h += '<tr><td colspan="4">' + t('no_data') + '</td></tr>';
        rows.forEach(function (m) {
          h += '<tr><td dir="ltr">' + esc(String(m.month || '').slice(0, 7)) + '</td><td>' + esc(String(m.new_students || 0)) + '</td><td>' + esc(String(m.renewals || 0)) + '</td><td>' + esc(String(m.collected == null ? 0 : m.collected)) + '</td></tr>';
        });
        h += '</tbody></table></div>';
      }
      el.innerHTML = h;
      var cb = document.getElementById('p8CsvSales');
      if (cb) cb.addEventListener('click', function () {
        p8csv(rows, [['الشهر', 'month'], ['طلاب جدد', 'new_students'], ['تجديدات', 'renewals'], ['المحصّل', 'collected'], ['المفوتر', 'invoiced']], 'sales-by-month.csv');
      });
    });

    sb.from('teacher_payroll').select('*').then(function (r) {
      var el = document.getElementById('p8Pay');
      if (!el) return;
      if (r.error) { console.error(r.error); el.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; return; }
      var rows = r.data || [];
      var tids = [];
      rows.forEach(function (x) { if (x.teacher_id && tids.indexOf(x.teacher_id) < 0) tids.push(x.teacher_id); });
      var paint = function (names) {
        var h = '<div class="pt-row"><span class="pt-k">' + t('p8_payroll_h') + '</span>' +
          '<button class="btn sm ghost" type="button" id="p8CsvPay">' + t('p8_csv') + '</button></div>';
        if (p8narrow()) {
          h += rows.length ? rows.map(function (x, i) {
            return '<div class="pt-card2">' +
              '<div class="pt-row"><span class="pt-v">' + esc(names[x.teacher_id] || '') + '</span><span class="pt-m" dir="ltr">' + esc(String(x.month || '').slice(0, 7)) + '</span></div>' +
              '<div class="pt-row"><span class="pt-m">' + t('p8_sessions') + '</span><b>' + esc(String(x.sessions_held || 0)) + '</b></div>' +
              '<div class="pt-row"><span class="pt-m">' + t('p8_rate') + '</span><b dir="ltr">' + esc(String(x.rate || 0)) + '</b></div>' +
              '<div class="pt-row"><span class="pt-m">' + t('p8_due') + '</span><b data-p8due="' + i + '">' + esc(String(x.due || 0)) + '</b></div>' +
              '<div class="pt-btn-row">' + (x.paid ? '<span class="pt-tag ok">' + t('p8_paid') + '</span>' : '<button class="btn sm" type="button" data-p8pay="' + i + '">' + t('p8_pay_btn') + '</button>') + '</div></div>';
          }).join('') : '<p class="pt-m">' + t('no_data') + '</p>';
        } else {
          h += '<div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('p8_month') + '</th><th>' + t('p8_teacher') + '</th><th>' + t('p8_sessions') + '</th><th>' + t('p8_rate') + '</th><th>' + t('p8_due') + '</th><th></th></tr></thead><tbody>';
          if (!rows.length) h += '<tr><td colspan="6">' + t('no_data') + '</td></tr>';
          rows.forEach(function (x, i) {
            h += '<tr><td dir="ltr">' + esc(String(x.month || '').slice(0, 7)) + '</td><td>' + esc(names[x.teacher_id] || '') + '</td>' +
              '<td>' + esc(String(x.sessions_held || 0)) + '</td>' +
              '<td dir="ltr">' + esc(String(x.rate || 0)) + '</td>' +
              '<td data-p8due="' + i + '">' + esc(String(x.due || 0)) + '</td>' +
              '<td>' + (x.paid ? '<span class="pt-tag ok">' + t('p8_paid') + '</span>' : '<button class="btn sm" type="button" data-p8pay="' + i + '">' + t('p8_pay_btn') + '</button>') + '</td></tr>';
          });
          h += '</tbody></table></div>';
        }
        el.innerHTML = h;
        var cb = document.getElementById('p8CsvPay');
        if (cb) cb.addEventListener('click', function () {
          p8csv(rows, [['الشهر', 'month'], ['المدرس', 'teacher_id'], ['حصص', 'sessions_held'], ['سعر الحصة', 'rate'], ['المستحق', 'due']], 'teacher-payroll.csv');
        });
        Array.prototype.forEach.call(el.querySelectorAll('[data-p8pay]'), function (b) {
          b.addEventListener('click', function () {
            var x = rows[Number(b.getAttribute('data-p8pay'))];
            if (!x) return;
            pAsk(t('ask_pay_teacher'), function () {
            b.disabled = true;
            sb.rpc('admin_pay_teacher', { p_teacher_id: x.teacher_id, p_month: x.month }).then(function (w) {
              b.disabled = false;
              if (w.error) { console.error(w.error); bad(); return; }
              ok(t('msg_paid'));
              p8admin();
            });
            });
          });
        });
      };
      if (!tids.length) { paint({}); return; }
      sb.from('profiles').select('id,full_name').in('id', tids).then(function (pr) {
        var names = {};
        (pr.data || []).forEach(function (p) { names[p.id] = p.full_name; });
        paint(names);
      });
    });
  }

  function p7teacher() {
    var body = document.getElementById('liveBody');
    if (!body) return;
    var old = document.getElementById('p7Teacher');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var host = document.createElement('div');
    host.id = 'p7Teacher';
    body.appendChild(host);
    host.innerHTML = '<h2 class="pt-sec-h">' + t('announcements') + '</h2><div class="glass pt-mini" id="p7TList"><p class="pt-m">' + t('loading') + '</p></div>';
    sb.from('announcements').select('title,body,created_at,pinned')
      .order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(10).then(function (r) {
        var el = document.getElementById('p7TList');
        if (!el) return;
        var rows = r.data || [];
        if (!rows.length) { el.innerHTML = '<p class="pt-m">' + t('no_data') + '</p>'; return; }
        el.innerHTML = rows.map(function (a) {
          return '<div class="pt-row"><strong>' + esc(a.title) + (a.pinned ? ' <span class="pt-tag ok">' + t('p7_pinned') + '</span>' : '') +
            (p7isNew(a.created_at) ? ' <span class="pt-tag late">' + t('p7_new') + '</span>' : '') +
            '</strong><span class="pt-m">' + esc(a.body || '') + '</span></div>';
        }).join('');
      });
  }

  Object.assign(T.ar, {
    p7_new_ann: 'إعلان جديد', p7_audience: 'الجمهور', p7_aud_all: 'الكل', p7_aud_students: 'الطلاب',
    p7_aud_teachers: 'المدرسين', p7_aud_group: 'مجموعة', p7_aud_level: 'مستوى',
    p7_publish_at: 'وقت النشر (اختياري)', p7_pin: 'تثبيت', p7_unpin: 'إلغاء التثبيت',
    p7_pinned: 'مثبت', p7_archive: 'أرشفة', p7_restore: 'إرجاع', p7_archived: 'مؤرشف',
    p7_scheduled: 'مجدول', p7_new: 'جديد', p7_rem_h: 'التذكيرات',
    p7_rem_session: 'تذكير قبل الحصة بساعة', p7_rem_pay: 'تذكير بالدفع', p7_rem_ren: 'تنبيه تجديد المستوى',
    p7_title: 'عنوان الرسالة', p7_body: 'نص الرسالة', p7_run_now: 'شغّل التذكيرات دلوقتي',
    p7_run_done: 'اتبعت (حصة/دفع/تجديد):',
    p7_rem_hint: 'التذكيرات بتوصل جوه الموقع في جرس التنبيهات. الإيميل لسه مش متفعّل.'
  });
  Object.assign(T.en, {
    p7_new_ann: 'New announcement', p7_audience: 'Audience', p7_aud_all: 'Everyone', p7_aud_students: 'Students',
    p7_aud_teachers: 'Teachers', p7_aud_group: 'Group', p7_aud_level: 'Level',
    p7_publish_at: 'Publish time (optional)', p7_pin: 'Pin', p7_unpin: 'Unpin',
    p7_pinned: 'Pinned', p7_archive: 'Archive', p7_restore: 'Restore', p7_archived: 'Archived',
    p7_scheduled: 'Scheduled', p7_new: 'New', p7_rem_h: 'Reminders',
    p7_rem_session: 'Session reminder one hour before', p7_rem_pay: 'Payment reminder', p7_rem_ren: 'Level renewal notice',
    p7_title: 'Message title', p7_body: 'Message body', p7_run_now: 'Run reminders now',
    p7_run_done: 'Sent (session/payment/renewal):',
    p7_rem_hint: 'Reminders arrive in the in-app bell. Email is not enabled yet.'
  });

  Object.assign(T.ar, { p8_choose: 'اختار ملف', p8_no_file: 'مفيش ملف مختار' });
  Object.assign(T.en, { p8_choose: 'Choose file', p8_no_file: 'No file chosen' });
  Object.assign(T.ar, { file_no_access: 'مش مسموح تفتح الملف ده.' });
  Object.assign(T.en, { file_no_access: 'You are not allowed to open this file.' });

})();
