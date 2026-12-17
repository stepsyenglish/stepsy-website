/* ==== portal.v6.js ==== */
/* STEPSY portal - menu, language and layout for the portal pages. */
(function () {
  var KEY = 'stepsy-lang';

  var S = {
    ar: {
      menu_home: 'الرئيسية',
      menu_login: 'دخول',
      login_h: 'سجّل دخول',
      login_sub: 'اختار نوع حسابك.',
      role_student: 'طالب',
      role_teacher: 'مدرس',
      role_admin: 'إدارة',
      login_foot: 'الشروط والخصوصية',
      menu_student: 'دخول الطلاب',
      menu_teacher: 'دخول المدرس',
      menu_admin: 'Admin',
      nav_home: 'الرئيسية',
      f_email: 'الـID أو الإيميل',
      f_pass: 'الباسورد',
      f_name: 'الاسم',
      f_wa: 'رقم الواتساب',
      f_group: 'المجموعة',
      f_level: 'المستوى',
      f_teacher: 'المدرس',
      ph_name: 'مثال: أحمد محمد',
      ph_teacher: 'مثال: أ. مصطفى',
      b_add: 'إضافة',
      b_save: 'حفظ',
      b_join: 'انضم للحصة',
      b_hw: 'ارفع الحل',
      b_ann: '+ إعلان لمجموعتي',
      n_ahmed: 'أحمد',
      n_ali: 'علي',
      n_yousef: 'يوسف',
      n_sara: 'سارة',
      t_mostafa: 'أ. مصطفى',
      t_mona: 'أ. منى',

      st_h: 'دخول الطلاب',
      st_sub: 'اكتب الإيميل والباسورد اللي STEPSY بعتتهملك. الحساب بيتعمل من STEPSY، مفيش تسجيل ذاتي.',
      f_login: 'دخول',
      st_hint: 'دخول بالـID (زي STU-1001) أو بالإيميل. الحسابات بتتعمل من STEPSY، وكل حساب بيشوف بياناته وبس. لو نسيت الباسورد، استرجعه من الإيميل.',
      hello: 'أهلاً يا أحمد',
      hello_sub: 'A2 · المستوى ٣ · مع أ. مصطفى',
      k_next: 'الحصة الجاية',
      v_next: 'الأحد ٧ م',
      m_next: 'A2 · المستوى ٣ · أ. مصطفى',
      k_prog: 'تقدمك',
      v_prog: 'خلصت ٣ من ١٢ مستوى',
      m_prog: 'المستوى الجاي: ٤ · B1',
      k_hw: 'واجب مطلوب',
      v_hw: 'تسليم الخميس',
      m_hw: 'مشروع الوحدة ٥',
      k_ann: 'إعلان',
      v_ann: 'إجازة الجمعة',
      m_ann: 'مفيش حصة الجمعة ١٢ ديسمبر',
      k_pay: 'حالة الدفع',
      v_pay: 'مدفوع حتى ١٠ يناير',
      m_pay: 'الدفع بيتسجل يدوي من الإدارة',

      te_h: 'دخول المدرس',
      te_sub: 'زي دخول الطالب: الإيميل والباسورد اللي STEPSY عملتهملك.',
      thello: 'أهلاً يا أ. مصطفى',
      thello_sub: '٣ مجموعات · ١٩ طالب',
      k_groups: 'مجموعتي',
      g1: 'A2 · المستوى ٣ · ٧ طالب',
      g1m: 'الأحد ٧ م',
      g2: 'B1 · المستوى ٥ · ٦ طالب',
      g2m: 'الثلاثاء ٨ م',
      g3: 'Private · سارة',
      g3m: 'الأربعاء ٥ م',
      k_att: 'حصة الأحد · الحضور',
      th_student: 'الطالب',
      th_att: 'الحضور',
      th_hw: 'الواجب',
      st_here: 'حاضر',
      st_absent: 'غايب',
      st_late: 'متأخر',
      hw_yes: 'عمل',
      hw_no: 'ما عملش',
      k_rate: 'تقييم الحصة',
      k_notes: 'ملاحظات',
      notes_ph: 'ملاحظة قصيرة عن الحصة...',

      ad_h: 'دخول الإدارة',
      ad_sub: 'الإيميل والباسورد بتوع حساب الإدارة.',
      ad_note: 'الصفحة دي للإدارة بس، والدخول ليها بحساب الإدارة.',
      k_add_t: 'إضافة مدرس',
      k_add_s: 'إضافة طالب',
      k_students: 'الطلاب',
      th_name: 'الطالب',
      th_level: 'المستوى',
      th_group: 'المجموعة',
      th_teacher: 'المدرس',
      th_pay: 'الدفع',
      th_last: 'آخر حصة',
      pay_paid: 'مدفوع',
      pay_due: 'متأخر',
      foot_site: 'الرجوع للموقع الرئيسي'
    },
    en: {
      menu_home: 'Home',
      menu_login: 'Log in',
      login_h: 'Log in',
      login_sub: 'Choose your account type.',
      role_student: 'Student',
      role_teacher: 'Teacher',
      role_admin: 'Admin',
      login_foot: 'Terms and privacy',
      menu_student: 'Student login',
      menu_teacher: 'Teacher login',
      menu_admin: 'Admin',
      nav_home: 'Home',
      f_email: 'ID or email',
      f_pass: 'Password',
      f_name: 'Name',
      f_wa: 'WhatsApp number',
      f_group: 'Group',
      f_level: 'Level',
      f_teacher: 'Teacher',
      ph_name: 'e.g. Ahmed Mohamed',
      ph_teacher: 'e.g. Mr. Mostafa',
      b_add: 'Add',
      b_save: 'Save',
      b_join: 'Join the session',
      b_hw: 'Upload',
      b_ann: '+ Announce to my group',
      n_ahmed: 'Ahmed',
      n_ali: 'Ali',
      n_yousef: 'Yousef',
      n_sara: 'Sara',
      t_mostafa: 'Mr. Mostafa',
      t_mona: 'Ms. Mona',

      st_h: 'Student login',
      st_sub: 'Use the email and password STEPSY sent you. Accounts are created by STEPSY, there is no self sign-up.',
      f_login: 'Log in',
      st_hint: 'Sign in with your ID (like STU-1001) or your email. Accounts are created by STEPSY, and each account sees only its own data. Forgot your password? Recover it by email.',
      hello: 'Hi Ahmed',
      hello_sub: 'A2 · Level 3 · with Mr. Mostafa',
      k_next: 'Next session',
      v_next: 'Sunday 7 PM',
      m_next: 'A2 · Level 3 · Mr. Mostafa',
      k_prog: 'Your progress',
      v_prog: '3 of 12 levels done',
      m_prog: 'Next level: 4 · B1',
      k_hw: 'Homework due',
      v_hw: 'Due Thursday',
      m_hw: 'Unit 5 project',
      k_ann: 'Announcement',
      v_ann: 'Friday off',
      m_ann: 'No session Friday, Dec 12',
      k_pay: 'Payment status',
      v_pay: 'Paid until Jan 10',
      m_pay: 'Payment is recorded manually by the admin',

      te_h: 'Teacher login',
      te_sub: 'Same as the student login: the email and password STEPSY set up for you.',
      thello: 'Hi Mr. Mostafa',
      thello_sub: '3 groups · 19 students',
      k_groups: 'My groups',
      g1: 'A2 · Level 3 · 7 students',
      g1m: 'Sunday 7 PM',
      g2: 'B1 · Level 5 · 6 students',
      g2m: 'Tuesday 8 PM',
      g3: 'Private · Sara',
      g3m: 'Wednesday 5 PM',
      k_att: 'Sunday session · attendance',
      th_student: 'Student',
      th_att: 'Attendance',
      th_hw: 'Homework',
      st_here: 'Present',
      st_absent: 'Absent',
      st_late: 'Late',
      hw_yes: 'Done',
      hw_no: 'Not done',
      k_rate: 'Session rating',
      k_notes: 'Notes',
      notes_ph: 'A short note about the session...',

      ad_h: 'Admin login',
      ad_sub: 'The email and password for the admin account.',
      ad_note: 'This page is for the admin only, and you get in with the admin account.',
      k_add_t: 'Add a teacher',
      k_add_s: 'Add a student',
      k_students: 'Students',
      th_name: 'Student',
      th_level: 'Level',
      th_group: 'Group',
      th_teacher: 'Teacher',
      th_pay: 'Payment',
      th_last: 'Last session',
      pay_paid: 'Paid',
      pay_due: 'Late',
      foot_site: 'Back to the main site'
    }
  };

  function lang() {
    var l = 'ar';
    try { l = localStorage.getItem(KEY) || 'ar'; } catch (e) {}
    return l === 'en' ? 'en' : 'ar';
  }
  function t(k) {
    var l = lang();
    return (S[l] && S[l][k]) || S.ar[k] || '';
  }

  var busy = false;
  function apply() {
    if (busy) return;
    busy = true;
    var l = lang(), d = l === 'ar' ? 'rtl' : 'ltr';
    if (document.documentElement.lang !== l) document.documentElement.lang = l;
    if (document.documentElement.dir !== d) document.documentElement.dir = d;

    var nodes = document.querySelectorAll('[data-p]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-p');
      if (!k) continue;
      var v = t(k);
      if (v) nodes[i].innerHTML = v;
    }
    var ph = document.querySelectorAll('[data-pp]');
    for (var j = 0; j < ph.length; j++) {
      var v2 = t(ph[j].getAttribute('data-pp'));
      if (v2) ph[j].setAttribute('placeholder', v2);
    }
    var lb = document.getElementById('lang');
    if (lb) lb.textContent = l === 'ar' ? 'EN' : 'عربي';
    var mb = document.getElementById('mnBtn');
    if (mb) mb.setAttribute('aria-label', l === 'ar' ? 'القائمة' : 'Menu');

    function bare(v) { v = (v || '').toLowerCase().replace(/\.html$/, '').replace(/\/$/, ''); return v === '' ? 'index' : v; }
    var path = bare(location.pathname.split('/').pop() || 'index.html');
    var links = document.querySelectorAll('.mn-links a');
    for (var m = 0; m < links.length; m++) {
      var href = bare(links[m].getAttribute('href') || '');
      var on = href === path;
      links[m].classList.toggle('on', on);
      if (on) links[m].setAttribute('aria-current', 'page');
      else links[m].removeAttribute('aria-current');
    }
    busy = false;
  }

  /* drawer */
  var btn = document.getElementById('mnBtn');
  var drawer = document.getElementById('mnDrawer');
  var scrim = document.getElementById('mnScrim');
  var closeBtn = document.getElementById('mnClose');

  function openDrawer() {
    document.body.classList.add('mn-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (drawer) { drawer.setAttribute('aria-hidden', 'false'); drawer.removeAttribute('inert'); }
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeDrawer(back) {
    document.body.classList.remove('mn-open');
    if (btn) { btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus({ preventScroll: true }); }
    if (drawer) { drawer.setAttribute('aria-hidden', 'true'); drawer.setAttribute('inert', ''); }
  }
  if (btn) btn.addEventListener('click', function (e) {
    e.preventDefault();
    if (document.body.classList.contains('mn-open')) closeDrawer(true); else openDrawer();
  });
  if (scrim) scrim.addEventListener('click', function () { closeDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(true); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('mn-open')) closeDrawer(true);
  });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (a) closeDrawer(false);
    });
  }

  /* language button (portal pages own it; on the home page app.js handles the same button) */
  var langBtn = document.getElementById('lang');
  if (langBtn && document.body.classList.contains('pt')) {
    langBtn.addEventListener('click', function () {
      var next = lang() === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply();
      /* portal content is rendered from data, so reload to re-render it in the new language */
      location.reload();
    });
  }

  /* mock progress bars */
  function bars() {
    var b = document.querySelectorAll('.pt-bar i[data-w]');
    for (var i = 0; i < b.length; i++) {
      (function (el) { setTimeout(function () { el.style.width = el.getAttribute('data-w'); }, 120); })(b[i]);
    }
  }

  if (window.MutationObserver) {
    new MutationObserver(function () { apply(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(); bars(); });
  } else { apply(); bars(); }
  window.addEventListener('load', function () { apply(); bars(); });
  apply();
})();
;
/* ==== portal-bar.v1.js ==== */
/* v1: feeds --navlogo on the portal pages the way app.v13.js does on the public
   pages, so the wordmark in the bar fades in over the same 200-400px of scroll. */
(function () {
  if (!document.body || !document.body.classList.contains('pt')) return;
  var last = -1, tick = false;
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var nav = Math.min(1, Math.max(0, (y - 200) / 200));
    if (nav !== last) { last = nav; document.documentElement.style.setProperty('--navlogo', nav.toFixed(2)); }
    tick = false;
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
;
/* ==== portal-theme.v2.js ==== */
/* v2: the light/dark button sits in the drawer at every width and never in the
   bar, so the portal bar matches the public bar on a phone and on a desktop.
   v1 did this on phones only.
   The button itself is not re-implemented: theme.v1.js still builds it and owns
   the theme, this only moves that same element, so its label, its aria state
   and the saved choice all keep working. */
(function () {
  var ICON = '<i class="mn-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16">' +
    '<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '<circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></i>';

  function drawer() { return document.getElementById('mnDrawer'); }

  function place() {
    var b = document.getElementById('themeToggle');
    var d = drawer();
    if (!b || !d) return;
    if (b.parentElement === d && b.classList.contains('mn-theme')) return;
    if (!b.querySelector('.mn-ic')) b.insertAdjacentHTML('afterbegin', ICON);
    b.classList.add('mn-theme');
    var links = d.querySelector('.mn-links');
    if (links) d.insertBefore(b, links); else d.appendChild(b);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place);
  else place();
  /* theme.v1.js builds the button on its own schedule; a few retries cover it */
  [60, 250, 700, 1500, 3000].forEach(function (ms) { setTimeout(place, ms); });
})();
;
/* ==== portal-live.v114.js ==== */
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
    return window.supabase.createClient(SB_URL, SB_KEY, o);
  }
  function clearStoredToken() {
    try { var k = sbStorageKey(), had = !!localStorage.getItem(k); if (had) localStorage.removeItem(k); return had; } catch (e) { return false; }
  }
  function idCopy(btn, code) {
    var done = function () { var o = btn.textContent; btn.textContent = T[lang()].id_copied; setTimeout(function () { btn.textContent = o; }, 1400); };
    try { navigator.clipboard.writeText(code).then(done, function () {}); } catch (e) {}
  }
    var RC_METHOD_AR = { vodafone_cash: 'فودافون كاش', instapay: 'إنستاباي', cash: 'كاش', bank: 'تحويل بنكي', bank_transfer: 'تحويل بنكي', visa: 'فيزا', mastercard: 'ماستركارد', fawry: 'فوري', wallet: 'محفظة إلكترونية', paypal: 'باي بال', wise: 'وايز' };
  function receiptMethodLabel(list, id, en) {
    if (!id) return '';
    var m = (list || []).filter(function (x) { return x && x.id === id; })[0];
    if (m) return en ? (m.label_en || m.id) : (m.label_ar || m.id);
    return en ? id : (RC_METHOD_AR[id] || id);
  }
  function printReceipt(p, name, code, methods) {
    var w = window.open('', '_blank');
    if (!w) { return; }
    var en = lang() === 'en';
    var rows = [[en ? 'Student' : 'الطالب', name], [en ? 'Student ID' : 'رقم الطالب (ID)', code], [en ? 'Period' : 'الفترة', p.period || ''],
      [en ? 'Amount' : 'المبلغ', p.amount != null ? String(p.amount) : ''], [en ? 'Method' : 'طريقة الدفع', receiptMethodLabel(methods, p.method, en)],
      [en ? 'Paid on' : 'تاريخ الدفع', p.paid_on ? String(p.paid_on).slice(0, 10) : '']];
    if (p.reference) { rows.splice(rows.length - 1, 0, [en ? 'Reference' : 'المرجع', p.reference]); }
    var html = '<!doctype html><html dir="' + (en ? 'ltr' : 'rtl') + '" lang="' + (en ? 'en' : 'ar') + '"><head><meta charset="utf-8"><title>' + esc(code) + '</title>' +
      '<style>body{font-family:"Cairo",Tahoma,sans-serif;margin:0;padding:40px;color:#111}.c{border:2px solid #1B2340;border-radius:14px;padding:32px;max-width:640px;margin:0 auto}' +
      'h1{font-size:30px;margin:0 0 4px;color:#1B2340}.sub{color:#555;margin:0 0 20px}.id{font-family:monospace;font-size:24px;letter-spacing:2px;text-align:center;border:1px dashed #1B2340;border-radius:10px;padding:10px;margin:0 0 20px}' +
      'table{width:100%;border-collapse:collapse}td{padding:9px 6px;border-bottom:1px solid #ddd}td:first-child{color:#555;width:38%}</style></head><body><div class="c"><h1>STEPSY</h1>' +
      '<p class="sub">' + (en ? 'Payment receipt' : 'إيصال دفع') + '</p><div class="id" dir="ltr">' + esc(code) + '</div><table>' +
      rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<script>window.onload=function(){setTimeout(function(){window.print();},300);};</scr' + 'ipt></body></html>';
    w.document.open(); w.document.write(html); w.document.close();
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
    p8_verify: "تحقق من الشهادة",
    p8_print: "نزّل PDF",
    p8_no_cert: "لسه مفيش شهادات. الشهادة بتطلع بعد ما تخلص مشروع المستوى وتتعتمد.",
    p8_endproject_h: "مشروع آخر المستوى",
    p8_status: "الحالة",
    p8_grade_btn: "صحّح المشروع",
    p8_close_level: "اعتمد انتهاء المستوى",
    p8_close_confirm: "متأكد إنك عايز تعتمد انتهاء المستوى لـ",
    p8_closed: "اتعتمد المستوى، كود الشهادة:",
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
    p8_verify: "Verify certificate",
    p8_print: "Download PDF",
    p8_no_cert: "No certificates yet. One is issued after your level project is graded and approved.",
    p8_endproject_h: "End-of-level project",
    p8_status: "Status",
    p8_grade_btn: "Grade project",
    p8_close_level: "Approve level completion",
    p8_close_confirm: "Approve level completion for ",
    p8_closed: "Level approved, certificate code:",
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
    account: 'حسابي', acct_name: 'الاسم', acct_email: 'الإيميل', acct_phone: 'رقم الواتساب',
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
    receipt_type: 'Upload a JPG, PNG or PDF.', pay_admin_h: 'Payments and receipts', pay_late: 'Late', pay_waiting: 'Receipts waiting',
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
    account: 'My account', acct_name: 'Name', acct_email: 'Email', acct_phone: 'WhatsApp number',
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
  Object.assign(T.en, { join_link_15: 'The link opens 15 minutes before the session.' });
  function t(k) { var d = T[lang()]; return (d && d[k]) || T.ar[k] || k; }
  Object.assign(T.ar, {tscore_h:'سكور المدرسين', trate_h:'تقييم المدرسين', myscore_h:'سكوري', trate_open:'تقييم', trate_save:'حفظ التقييم', trate_level:'المستوى', trate_note:'تعليق يظهر للمدرس', trate_reason:'سبب التعديل (لو التقييم مقفول)', trate_done:'التقييم اتحفظ', trate_capped:'السكور اتحدد بـ60 لأن حضور طلاب المدرس أقل من 70٪', tscore_none:'مفيش مدرسين', tscore_att:'حضور الطلاب', tscore_rated:'آخر تقييم', tscore_no_perm:'مش مسموح تشوف مقارنة المدرسين', tr_grade:'التقدير', myscore_none:'لسه مفيش تقييم ليك من الإدارة', myscore_admin_note:'تعليق الإدارة', rt_level_avg:'متوسط تقييماتك في المستوى'});
  Object.assign(T.en, {tscore_h:'Teacher scores', trate_h:'Rate teachers', myscore_h:'My score', trate_open:'Rate', trate_save:'Save rating', trate_level:'Level', trate_note:'Comment shown to the teacher', trate_reason:'Reason for editing (if locked)', trate_done:'Rating saved', trate_capped:'Capped at 60: student attendance below 70%', tscore_none:'No teachers', tscore_att:'Student attendance', tscore_rated:'Last rating', tscore_no_perm:'Not allowed to compare teachers', tr_grade:'Grade', myscore_none:'No rating from the admin yet', myscore_admin_note:'Admin comment', rt_level_avg:'Your average in the level'});

  var ORD_AR = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
  function ordAr(n) {
    var k = Number(n);
    if (k >= 1 && k <= 9) return ORD_AR[k - 1];
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function lvlLabel(n) {
    var k = Number(n) || 1;
    var adv = k >= 10;
    var inC = adv ? k - 9 : k;
    var size = adv ? 3 : 9;
    var cname = adv ? 'Advanced Conversation' : 'Basic Course';
    if (lang() === 'en') return cname + ' · Level ' + inC + ' of ' + size;
    return cname + ' · المستوى ' + inC + ' من ' + size;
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
  function locSched(s) {
    if (s == null) return '';
    var out = String(s);
    if (lang() === 'en') return out;
    out = out.replace(/\b(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tues|tue|wed|thurs|thur|thu|fri|sat)\b\.?/gi, function (m) {
      return AR_WD[m.toLowerCase().replace(/\.$/, '')] || m;
    });
    out = out.replace(/(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?/gi, function (m, h, mi, ap) { return h + ':' + (mi || '00') + ' ' + (ap.toLowerCase() === 'a' ? 'ص' : 'م'); });
    out = out.replace(/\b(a\.?m\.?)\b/gi, 'ص').replace(/\b(p\.?m\.?)\b/gi, 'م');
    return out;
  }

  var stackTimer = null;
  function stackSoon() { clearTimeout(stackTimer); stackTimer = setTimeout(function () { try { stackTables(document.body); } catch (e) { console.error(e); } try { arDigits(document.body); } catch (e) { console.error(e); } }, 120); }
  try {
    if (window.MutationObserver) new MutationObserver(stackSoon).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', stackSoon);
    window.addEventListener('load', stackSoon);
    stackSoon();
  } catch (e) { console.error(e); }

  var sb = null, me = null, live = null, msgEl = null;
  /* perf: one GET cache shared by every admin script on the page (5s window, cleared on any write) */
  window.__pfCache = window.__pfCache || {};
  window.__pfWrap = window.__pfWrap || function (c) {
    if (!c || c.__pfWrapped) return c;
    c.__pfWrapped = true;
    var TTL = 5000;
    /* money and people data always come from the server: never served from this cache */
    var NO_CACHE = { payments: 1, signup_requests: 1 };
    var realFrom = c.from.bind(c);
    var realRpc = c.rpc ? c.rpc.bind(c) : null;
    function cached(key, run) {
      var cache = window.__pfCache, hit = cache[key];
      if (hit && Date.now() - hit.t < TTL) return hit.p;
      var p = run().then(function (r) {
        if (r && Array.isArray(r.data)) return { data: r.data.slice(), error: r.error, status: r.status, count: r.count };
        return r;
      }, function (e) { return { data: null, error: e || true }; });
      cache[key] = { t: Date.now(), p: p };
      return p;
    }
    function thenable(p, api) {
      api.then = function (res, rej) { return p().then(res, rej); };
      api.catch = function (rej) { return p().then(null, rej); };
      api.finally = function (f) { return p().then(function (v) { f(); return v; }, function (e) { f(); throw e; }); };
      return api;
    }
    c.from = function (table) {
      var q = realFrom(table);
      ['update', 'insert', 'upsert', 'delete'].forEach(function (m) {
        var f = q[m].bind(q);
        q[m] = function () { window.__pfCache = {}; return f.apply(null, arguments); };
      });
      var realSelect = q.select.bind(q);
      q.select = function (cols, opts) {
        if (opts) return realSelect(cols, opts);
        var ops = [];
        var run = function () {
          var rq = realFrom(table).select(cols);
          ops.forEach(function (o) { if (typeof rq[o[0]] === 'function') rq = rq[o[0]].apply(rq, o[1]); });
          return rq;
        };
        var key = function () { return table + '|' + cols + '|' + JSON.stringify(ops); };
        var api = {};
        ['in', 'eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'is', 'not', 'like', 'ilike', 'or', 'filter', 'order', 'limit', 'range', 'maybeSingle', 'single', 'csv'].forEach(function (m) {
          api[m] = function () { ops.push([m, [].slice.call(arguments)]); return api; };
        });
        thenable(function () { return NO_CACHE[table] ? run() : cached(key(), run); }, api);
        return new Proxy(api, {
          get: function (t, p) {
            if (p in t) return t[p];
            return function () { return run(); };
          }
        });
      };
      return q;
    };
    var READ_RPC = { my_perms: 1, teacher_leaderboard: 1, signup_handlers: 1 };
    if (realRpc) {
      c.rpc = function (name) {
        var args = [].slice.call(arguments, 1);
        var api = {};
        ['eq', 'in', 'order', 'limit'].forEach(function (m) {
          api[m] = function () { args = args.concat([[m, [].slice.call(arguments)]]); return api; };
        });
        thenable(function () {
          var p = cached('rpc|' + name + '|' + JSON.stringify(args), function () { return realRpc.apply(null, [name].concat(args)); });
          /* a write RPC must not leave the read cache holding pre-write rows */
          if (!READ_RPC[name]) p = p.then(function (r) { window.__pfCache = {}; return r; }, function (e) { window.__pfCache = {}; return { data: null, error: e || true }; });
          return p;
        }, api);
        return api;
      };
    }
    return c;
  };

  /* perf: one profiles fetch feeds every screen instead of one request per screen */
  var PFP = null;
  function pfAll() {
    if (!PFP) {
      PFP = sb.from('profiles').select('id,role,admin_role,full_name,name_en,email,phone,active,terms_accepted_at,lang,person_code,username,created_at').then(function (r) {
        return { data: (r && r.data) || [], error: (r && r.error) || null };
      }, function (e) { return { data: [], error: e || true }; });
    }
    return PFP;
  }
  window.pfAllProfiles = pfAll;
  function pfPick(fn, orderCol, desc) {
    return pfAll().then(function (r) {
      var rows = (r.data || []).filter(fn);
      if (orderCol) {
        rows = rows.slice().sort(function (a, b) {
          var x = a[orderCol], y = b[orderCol];
          if (x == null && y == null) return 0;
          if (x == null) return 1;
          if (y == null) return -1;
          if (x === y) return 0;
          return (x > y ? 1 : -1) * (desc ? -1 : 1);
        });
      }
      return { data: rows, error: r.error };
    });
  }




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
          if (!sb) sb = window.__pfWrap(mkSB());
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
      if (!sb) sb = window.__pfWrap(mkSB());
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
    sb.from('profiles').select('id,role,admin_role,full_name,name_en,email,phone,active,terms_accepted_at,lang,person_code').eq('id', uid).maybeSingle().then(function (r) { cb(r || {}); }, function () { cb({ error: true }); });
  }
  function noProfile() {
    sb.rpc('my_status').then(function (st) {
      var v = (st && st.data) || 'missing';
      showGate();
      sb.auth.signOut();
      flash(v === 'suspended' ? t('suspended') : t('no_profile'));
    }, function () { sb.auth.signOut(); flash(t('no_profile')); });
  }
  function applyProfile(p) {
    me = p;
    if (me.active === false) { showGate(); sb.auth.signOut(); flash(t('suspended')); return; }
    if (me.role !== page) { showGate(); var RN = (lang() === 'ar') ? { admin: 'إدارة', teacher: 'مدرس', student: 'طالب' } : { admin: 'an admin', teacher: 'a teacher', student: 'a student' }; flash(RN[me.role] ? t('wrong_role_x').replace(/\{r\}/g, RN[me.role]).replace('{p}', RN[page]) : t('wrong_role')); return; }
    if (!me.terms_accepted_at) { gateConsent(); return; }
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
      '<h1 class="pt-h">' + t('consent_title') + '</h1>' +
      '<p class="pt-sub">' + t('consent_sub') + '</p>' +
      '<label class="pt-check"><input type="checkbox" id="cbox"><span>' + t('consent_check') + '</span></label>' +
      '<div class="pt-btn-row">' +
      '<a class="btn sm ghost" href="legal.html#terms" target="_blank" rel="noopener">' + t('terms_link') + '</a>' +
      '<a class="btn sm ghost" href="legal.html#privacy" target="_blank" rel="noopener">' + t('privacy_link') + '</a>' +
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
    var main = document.querySelector('.pt-main .wrap');
    var loginCard = main.querySelector('.pt-login');
    var foot = main.querySelector('.pt-foot');
    if (loginCard) loginCard.style.display = 'none';
    var n = loginCard && loginCard.nextElementSibling;
    while (n && n !== foot) { n.style.display = 'none'; n = n.nextElementSibling; }
    live.style.display = '';
    var head = '<div class="pt-hello"><div><h2>' + (me.full_name ? esc(me.full_name) : '<bdi dir="ltr">' + esc(me.email || '') + '</bdi>') + '</h2><p><bdi dir="ltr">' + esc(me.email || '') + '</bdi></p></div>' +
      '<div class="pt-hello-btns"><button class="btn sm ghost nb" id="notifBell" type="button" aria-label="' + t('notifications') + '"><span class="nb-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg></span><span class="nb-count" hidden>0</span></button><button class="btn sm ghost" id="liveAcct" type="button">' + t('account') + '</button>' +
      '<button class="btn sm ghost" id="liveOut" type="button">' + t('logout') + '</button></div></div>';
    live.innerHTML = head + '<p class="pt-note" id="liveMsg" style="display:none"></p><div id="liveBody">' + skel() + '</div>';
    document.getElementById('liveOut').addEventListener('click', function () { pLogout(); });
    try {
      var home = '/' + page;
      var nh = document.querySelector('.nav-home'), bd = document.querySelector('.nav .brand');
      if (nh) { nh.setAttribute('href', home); }
      if (bd) { bd.setAttribute('href', home); }
    } catch (e) { console.error(e); }
    document.getElementById('liveAcct').addEventListener('click', toggleAccount);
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
          try { if (window.admReveal) window.admReveal(x.sec); } catch (e) {}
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
    pfPick(function (p) { return p.role === 'admin'; }, 'created_at').then(function (r) {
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
    /* v111: the four admin tables do not depend on each other, but the q() chain below asked for
       them one after another (groups -> profiles -> students -> payments), four round trips deep.
       Firing the same four queries here first puts them all in flight at once; the fetch wrapper
       answers the chain below from those in-flight promises, so the wait is one round trip. */
    try {
      var _w = function (b) { try { b.then(function () {}, function () {}); } catch (e) {} };
      _w(sb.from('groups').select('id,name,level,schedule,teacher_id,join_url').order('name'));
      _w(pfPick(function (p) { return p.role === 'teacher' || p.role === 'student'; }));
      _w(sb.from('students').select('id,level,progress,group_id').order('created_at'));
      _w(sb.from('payments').select('student_id,period,status,amount,created_at').order('created_at', { ascending: false }));
    } catch (e) {}
    q(sb.from('groups').select('id,name,level,schedule,teacher_id,join_url').order('name'), function (groups) {
      q(pfPick(function (p) { return p.role === 'teacher' || p.role === 'student'; }), function (people) {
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
            h += '<div class="pt-grid eq"><div class="glass pt-mini" data-perm="teachers.create"><span class="pt-k">' + t('add_teacher') + '</span>' +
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
              '<button class="btn sm" type="submit">' + t('add') + '</button></form></div>';

            // add group
            h += '<div class="glass pt-mini" data-perm="groups.manage"><span class="pt-k">' + t('add_group') + '</span>' +
              '<form class="pt-form" data-act="add-group">' +
              '<label><span>' + t('name') + '</span><input name="name" type="text" dir="ltr" placeholder="A2 · G3" required></label>' +
              '<label><span>' + t('level') + '</span><input name="level" type="text" dir="ltr" placeholder="A2"></label>' +
              '<label><span>' + t('teacher') + '</span><select name="teacher_id"><option value="">' + t('none') + '</option>' +
              teachers.map(function (x) { return '<option value="' + x.id + '">' + esc(x.full_name || x.email) + '</option>'; }).join('') + '</select></label>' +
              '<label><span>' + t('schedule') + '</span><input name="schedule" type="text" placeholder="' + t('ph_sched') + '"></label>' +
              '<button class="btn sm" type="submit">' + t('add') + '</button></form></div></div>';

            // groups list
            h += '<h2 class="pt-sec-h">' + t('k_groups') + '</h2><div class="glass pt-mini"><div class="pt-scroll"><table class="pt-table"><thead><tr><th>' + t('name') + '</th><th>' + t('level') + '</th><th>' + t('teacher') + '</th><th>' + t('schedule') + '</th><th>' + t('k_students') + '</th></tr></thead><tbody>';
            if (!groups.length) h += '<tr><td colspan="5">' + t('no_data') + '</td></tr>';
            groups.forEach(function (g) {
              var count = studs.filter(function (s) { return s.group_id === g.id; }).length;
              h += '<tr><td dir="ltr">' + esc(g.name) + '</td><td dir="ltr">' + esc(g.level || '') + '</td><td>' + esc(names[g.teacher_id] || t('none')) + '</td><td>' + esc(locSched(g.schedule)) + '</td><td>' + count + '</td></tr>';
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
  function studentView() {
    var body = document.getElementById('liveBody');
    var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
    q(sb.from('students').select('id,level,progress,group_id').eq('id', me.id).maybeSingle(), function (st) {
      var s = Array.isArray(st) ? st[0] : st;
      if (!s) {
        body.innerHTML = '<div class="glass pt-mini"><p class="pt-m">' + t('no_profile') + '</p>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="' + WA + '" target="_blank" rel="noopener">' + t('contact_wa') + '</a></div></div>';
        return;
      }
      var gid = s.group_id || '00000000-0000-0000-0000-000000000000';
      q(sb.from('groups').select('id,name,level,schedule,teacher_id').eq('id', gid), function (gs) {
        var g = gs[0];
        var tasks = [
          sb.from('payments').select('period,status,amount,paid_on').eq('student_id', me.id).order('created_at', { ascending: false }),
          Promise.all([sb.from('announcements').select('title,body,created_at,pinned').order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(5), sb.from('student_policy_notices').select('title,body,created_at').eq('student_id',me.id)]).then(function(r){return {data:(r[1].data||[]).map(function(a){a.policy_notice=true;return a;}).concat(r[0].data||[])};}),
          sb.from('attendance').select('status,homework_done,session_id,sessions(held_on,topic)').eq('student_id', me.id).limit(60),
          sb.from('sessions').select('id,held_on,topic,rating').eq('group_id', gid).order('held_on', { ascending: true })
        ];
        Promise.all(tasks).then(function (res) {
          var pays = res[0].data || [], anns = res[1].data || [], atts = res[2].data || [], sess = res[3].data || [];
          var today = new Date().toISOString().slice(0, 10);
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
      sbar.innerHTML = '<input type="search" id="admSearchIn" autocomplete="off" placeholder="' + (lang() === 'en' ? 'Find a section…' : 'دوّر على قسم…') + '" aria-label="' + (lang() === 'en' ? 'Find a section' : 'بحث في أقسام لوحة الإدارة') + '">' +
        '<input type="search" id="admStuIn" autocomplete="off" dir="ltr" placeholder="' + (lang() === 'en' ? 'Find a student by email…' : 'دوّر على طالب بالإيميل…') + '" aria-label="' + (lang() === 'en' ? 'Find a student by email' : 'بحث عن طالب بالإيميل') + '">' +
        '<p class="pt-m" id="admStuNote" role="status" style="display:none;margin:0;flex:1 1 100%"></p>';
      body.insertBefore(sbar, body.firstChild);
      sbar.querySelector('#admSearchIn').addEventListener('input', function () {
        var v = this.value.trim();
        Array.prototype.forEach.call(body.querySelectorAll('.pt-blk'), function (b) {
          var hd = b.querySelector('.pt-blk-h');
          var tx = hd ? hd.textContent : '';
          b.style.display = (!v || tx.indexOf(v) >= 0) ? '' : 'none';
        });
      });
      /* v101: find a student by email from the first screen */
      sbar.querySelector('#admStuIn').addEventListener('input', function () {
        var v = this.value.trim().toLowerCase();
        var tb = document.getElementById('stuTable');
        if (!tb) return;
        var hit = 0;
        Array.prototype.forEach.call(tb.querySelectorAll('tbody tr'), function (tr) {
          if (tr.getAttribute('data-email') == null) return;
          var em = tr.getAttribute('data-email') || '', nm = tr.getAttribute('data-name') || '';
          var ok2 = !v || em.indexOf(v) >= 0 || nm.indexOf(v) >= 0;
          tr.style.display = ok2 ? '' : 'none';
          if (ok2) hit++;
        });
        var blk = tb.closest ? tb.closest('.pt-blk') : null;
        if (v && blk) {
          if (blk.getAttribute('data-open') !== '1') { var bh = blk.querySelector('.pt-blk-h'); if (bh) bh.click(); }
          try { if (window.admReveal) window.admReveal(blk); } catch (e) {}
          setTimeout(function () { try { blk.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { window.scrollTo(0, blk.offsetTop - 70); } }, 80);
        }
        var note = document.getElementById('admStuNote');
        if (note) {
          note.textContent = (v && !hit) ? (lang() === 'en' ? 'No student with that email or name.' : 'مفيش طالب بالإيميل أو الاسم ده.') : '';
          note.style.display = (v && !hit) ? '' : 'none';
        }
      });
    }
    /* v101: the big numbers open the section they count */
    var wireNumbers = function () {
      var map = {};
      map[t('k_teachers')] = t('teachers_h');
      map[t('k_students')] = t('students_list');
      map[t('k_groups')] = t('k_groups');
      map[t('paid_n')] = t('pay_admin_h');
      map[t('partial_n')] = t('pay_admin_h');
      map[t('unpaid_n')] = t('pay_admin_h');
      Array.prototype.forEach.call(body.querySelectorAll('.pt-grid > .pt-mini'), function (card) {
        if (card.getAttribute('data-numlink') === '1') return;
        var k = card.querySelector(':scope > .pt-k');
        var v = card.querySelector(':scope > .pt-v');
        if (!k || !v) return;
        var target = map[k.textContent.replace(/\s+/g, ' ').trim()];
        if (!target) return;
        card.setAttribute('data-numlink', '1');
        card.classList.add('pt-num-link');
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('title', target);
        var go2 = function () {
          var dest = null;
          Array.prototype.forEach.call(body.querySelectorAll('.pt-blk'), function (b) {
            if (dest) return;
            var l = b.querySelector('.pt-blk-h .pt-blk-l');
            if (l && l.textContent.replace(/\s+/g, ' ').trim() === target) dest = b;
          });
          if (!dest) return;
          if (dest.getAttribute('data-open') !== '1') { var dh = dest.querySelector('.pt-blk-h'); if (dh) dh.click(); }
          try { if (window.admReveal) window.admReveal(dest); } catch (e) {}
          setTimeout(function () { try { dest.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { window.scrollTo(0, dest.offsetTop - 70); } }, 80);
        };
        card.addEventListener('click', go2);
        card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); go2(); } });
      });
    };
    [900, 1800, 3600].forEach(function (ms) { setTimeout(function () { try { wireNumbers(); } catch (e) {} }, ms); });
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
    q(pfPick(function (p) { return p.role === 'student'; }), function (people) {
      var byId = {};
      people.forEach(function (p) { byId[p.id] = p; });
      Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
        var sel = tr.querySelector('select[data-act=set-group]');
        if (!sel) return;
        var sid = sel.dataset.id, p = byId[sid] || {};
        try { tr.setAttribute('data-email', String(p.email || '').toLowerCase()); tr.setAttribute('data-name', String(p.full_name || '').toLowerCase()); } catch (e) {}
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
        a.download = 'stepsy-students-' + new Date().toISOString().slice(0, 10) + '.csv';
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
    q(pfPick(function (p) { return p.role === 'teacher'; }, 'full_name'), function (rows) {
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
      q(pfPick(function (p) { return p.role === 'teacher'; }), function (teachers) {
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
            var from = new Date(d.getFullYear(), d.getMonth(), 1).toISOString().slice(0, 10);
            var to = new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString().slice(0, 10);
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
  var AU_ROLE = { ar: { manager: 'مدير', marketing: 'تسويق', accountant: 'محاسب', support: 'دعم', admin: 'إدارة', teacher: 'مدرس', student: 'طالب' }, en: {} };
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
    q(pfPick(function (p) { return p.role !== 'student'; }, 'full_name'), function (staff) {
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
            h += '<tr><td dir="ltr">' + esc((r.at || '').replace('T', ' ').slice(0, 16)) + '</td><td>' + esc(who) + '</td><td>' + esc(auAction(r.action)) + '</td><td>' + esc(entRef(r)) + '</td></tr>';
          });
          h += '</tbody></table></div>';
          rowsBox.innerHTML = h;
          };
        if (!unk.length) { go(); return; }
        q(pfPick(function (p) { return unk.indexOf(p.id) >= 0; }), function (ex) { (ex || []).forEach(function (x) { names[x.id] = x.full_name || ''; }); go(); });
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
    sb.from('students').select('id,group_id,level_no,level').eq('id', me.id).maybeSingle().then(function (r) {
      var s = r.data;
      if (!s || !s.group_id) { box.innerHTML = ''; try { stickyNext(null); } catch (e) { } return; }
      sb.from('groups').select('id,name,schedule,join_url,duration_min,teacher_id').eq('id', s.group_id).maybeSingle().then(function (gr) {
      var g = gr.data;
      if (!g) { box.innerHTML = ''; try { stickyNext(null); } catch (e) { } return; }
      sb.from('sessions').select('id,starts_at,status,cancel_reason,topic').eq('group_id', g.id).order('starts_at').limit(20).then(function (r2) {
        var rows = r2.data || [], now = Date.now(), next = null, i;
        for (i = 0; i < rows.length; i++) {
          var ts = rows[i].starts_at ? new Date(rows[i].starts_at).getTime() : 0;
          if (rows[i].status !== 'cancelled' && ts && ts > now - 30 * 60000) { next = rows[i]; break; }
        }
        var load = function (teacher) {
          var h = '<div class="glass pt-mini"><span class="pt-k">' + t('next_session') + '</span>';
          if (!next) {
            h += '<p class="pt-m">' + t('no_upcoming') + '</p><p class="pt-m pt-note">' + t('cant_attend_hint') + '</p>';
          } else {
            var st = new Date(next.starts_at), dur = Number(g.duration_min || 60);
            var open = st.getTime() - 15 * 60000, close = st.getTime() + dur * 60000;
            var canJoin = now >= open && now <= close;
            h += '<p class="pt-v"' + dirltr() + '>' + esc(fmtDT(next.starts_at)) + '</p>' +
              '<p class="pt-m">' + esc(g.name || '') + (teacher ? ' · ' + esc(teacher) : '') + (next.topic ? ' · ' + esc(next.topic) : '') + '</p>' +
              '<p class="pt-m" id="cdown">' + (canJoin ? t('session_open') : t('opens_before')) + '</p>' +
              '<div class="pt-btn-row">' +
              (g.join_url && canJoin ? '<a class="btn sm" href="' + esc(g.join_url) + '" target="_blank" rel="noopener">' + t('join_session') + '</a>' :
                '<button class="btn sm" type="button" disabled>' + t('join_session') + '</button>') +
              '<button class="btn sm ghost" type="button" id="cantGo">' + t('cant_attend') + '</button></div>' +
              (!g.join_url ? '<p class="pt-m pt-note">' + t('join_link_soon') + '</p>' : (!canJoin ? '<p class="pt-m pt-note">' + t('join_link_15') + '</p>' : ''));
          }
          h += '</div>';
          box.innerHTML = h;
          try { stickyNext(next, g, canJoin); } catch (e) { console.error(e); }
          if (next) {
            var tick = function () {
              var cd = document.getElementById('cdown');
              if (!cd) return;
              var n = Date.now(), st2 = new Date(next.starts_at).getTime();
              if (n < st2 - 15 * 60000) {
                var mins = Math.ceil((st2 - 15 * 60000 - n) / 60000);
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
        if (g.teacher_id) {
          sb.rpc('people_directory').then(function (r) {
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
    return d.toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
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
  function studentPages() {
    var box = document.getElementById('pagesSec');
    if (!box) return;
    var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
    Promise.all([
      sb.from('students').select('id,group_id,level_no,level,progress').eq('id', me.id).maybeSingle(),
      sb.from('student_progress').select('level_no,held,total,remaining,attendance_pct,absences,lates').eq('student_id', me.id).maybeSingle(),
      sb.from('levels').select('no,code,name_ar,name_en,description_ar,description_en,sessions_count').order('no')
    ]).then(function (res) {
      var st = res[0].data, pr = res[1].data, levels = res[2].data || [];
      if (!st) { box.innerHTML = ''; return; }
      var gid = st.group_id;
      Promise.all([
        gid ? sb.from('groups').select('id,name,schedule,join_url,teacher_id,days,start_time,duration_min').eq('id', gid).maybeSingle() : Promise.resolve({ data: null }),
        gid ? sb.from('sessions').select('id,starts_at,status,cancel_reason,topic').eq('group_id', gid).order('starts_at') : Promise.resolve({ data: [] }),
        sb.from('attendance').select('status,homework_done,session_id,sessions(held_on,topic,starts_at,status)').eq('student_id', me.id).limit(60)
      ]).then(function (r2) {
        var g = r2[0].data, sess = r2[1].data || [], atts = r2[2].data || [];
        var lvlNo = pr ? pr.level_no : (st.level_no || st.level);
        var cur = levels.filter(function (l) { return l.no === lvlNo; })[0] || null;
        var lname = function (l) { return lang() === 'en' ? (l.name_en || l.code) : (l.name_ar || l.code); };
        var h = '';

        /* جدولي */
        var future = sess.filter(function (x) { return x.starts_at && new Date(x.starts_at).getTime() > Date.now() - 60 * 60000; });
        h += '<h2 class="pt-sec-h">' + t('schedule_h') + '</h2><div class="glass pt-mini">';
        if (!future.length) h += '<p class="pt-m">' + t('no_upcoming') + '</p>';
        else {
          future.forEach(function (x) {
            var isCancelled = x.status === 'cancelled';
            h += '<div class="pt-row"><span class="pt-m"' + dirltr() + '>' + esc(fmtDT(x.starts_at)) + (x.topic ? ' · ' + esc(x.topic) : '') + '</span>' +
              (isCancelled ? '<span class="pt-tag no">' + t('holiday') + (x.cancel_reason ? ': ' + esc(x.cancel_reason) : '') + '</span>' :
                (x.status === 'postponed' ? '<span class="pt-tag late">' + t('postponed') + '</span>' : '<span class="pt-tag ok">' + t('scheduled') + '</span>')) + '</div>';
          });
          h += '<div class="pt-btn-row"><button class="btn sm ghost" type="button" id="icsBtn">' + t('add_calendar') + '</button></div>';
        }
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

        sb.rpc('my_group_people').then(function (gp) {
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
      sb.from('requests').select('id,student_id,type,session_id,body,status,created_at,handled_at,new_name_ar,new_name_en').order('created_at', { ascending: false }).limit(200),
      pfPick(function (p) { return p.role === 'student' || p.role === 'teacher'; })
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
        h += '<tr><td>' + esc(nm[r.student_id] || '') + '</td><td>' + esc(t(TYPE_KEY[r.type] || 'req_other')) + '</td>' +
          '<td>' + esc(r.body || '—') + '</td><td dir="ltr">' + esc(String(r.created_at || '').slice(0, 10)) + '</td>' +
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
          sb.from('requests').update({ status: b.getAttribute('data-rq'), handled_by: me.id, handled_at: new Date().toISOString() }).eq('id', b.getAttribute('data-id')).then(function (w) {
            b.disabled = false;
            if (w.error) { bad(); console.error(w.error); return; }
            ok(t('saved')); renderRequestsAdmin();
          });
        });
      });
    });
  }

  /* ---------- phase 3: payments clear ---------- */
  var PAY_LABEL = { paid: 'pay_paid', partial: 'pay_partial', pending_review: 'pay_pending', due: 'pay_due' };
  var payFilter = 'all';
  function payLabel(st) { return t(PAY_LABEL[st] || 'pay_due'); }
  function payTag(st) { return st === 'paid' ? 'ok' : (st === 'due' ? 'no' : 'late'); }
  function todayStr() { return new Date().toISOString().slice(0, 10); }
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
      sb.from('payments').select('id,period,status,amount,method,reference,due_on,receipt_path,paid_on,created_at,person_code').eq('student_id', me.id).order('created_at', { ascending: false }),
      sb.from('settings').select('value').eq('key', 'payment_methods').maybeSingle()
    ]).then(function (res) {
      if (res[0].error) { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; console.error(res[0].error); return; }
      var rows = res[0].data || [];
      var methods = (res[1] && res[1].data && res[1].data.value && res[1].data.value.methods) || [];
      var cur = rows[0] || null;
      var h = '<div class="pt-grid">';
      h += '<div class="glass pt-mini"><span class="pt-k">' + t('pay_status') + '</span>' +
        (cur ? '<p class="pt-v">' + payLabel(cur.status) + '</p>' +
          '<p class="pt-m">' + esc(cur.period || '') + (cur.amount != null ? ' · ' + esc(cur.amount) : '') + '</p>' +
          (cur.due_on ? '<p class="pt-m">' + t('th_due_date') + ': <span' + dirltr() + '>' + esc(fmtD(cur.due_on)) + '</span></p>' : '')
          : '<p class="pt-m">' + t('no_data') + '</p>') +
        '</div>';
      var mm = methods.filter(function (m) { return m && String(m.number || '').trim(); });
      h += '<div class="glass pt-mini"><span class="pt-k">' + t('how_to_pay') + '</span>' +
        (mm.length ? mm.map(function (m) {
          var ins = lang() === 'en' ? (m.instructions_en || '') : (m.instructions_ar || '');
          return '<div class="pt-row"><span class="pt-m">' + esc(methodLabel(methods, m.id)) + '</span><span class="pt-m" dir="ltr">' + esc(m.number) + (m.holder ? ' · ' + esc(m.holder) : '') + '</span></div>' +
            (ins ? '<p class="pt-m">' + esc(ins) + '</p>' : '');
        }).join('') : '<p class="pt-m">' + t('pay_no_methods') + '</p>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="' + WA + '" target="_blank" rel="noopener">' + t('contact_wa') + '</a></div>') +
        '</div>';
      h += '</div>';
      var dueRow = rows.filter(function (p) { return p.status === 'due' || p.status === 'partial'; })[0] || null;
      var waitRow = rows.filter(function (p) { return p.status === 'pending_review'; })[0] || null;
      if (dueRow) {
        h += '<div class="pt-btn-row" style="margin:12px 0"><label class="btn sm">' + t('upload_receipt') +
          '<input id="rcFile" type="file" accept="image/jpeg,image/png,application/pdf" style="display:none"></label></div>';
      } else if (waitRow) {
        h += '<p class="pt-m">' + t('receipt_ok') + '</p>';
      }
      h += '<div class="pt-pay-cards">';
      if (!rows.length) h += '<p class="pt-m">' + t('no_data') + '</p>';
      rows.forEach(function (p) {
        h += '<div class="pt-pcard">' +
          '<div class="pt-row"><span class="pt-m">' + t('th_period') + '</span><span dir="ltr">' + esc(p.period || '') + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_amount') + '</span><span>' + (p.amount != null ? esc(p.amount) : '—') + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_method') + '</span><span>' + esc(methodLabel(methods, p.method)) + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_due_date') + '</span><span>' + esc(p.due_on ? fmtD(p.due_on) : '—') + '</span></div>' +
          '<div class="pt-row"><span class="pt-m">' + t('th_status') + '</span><span class="pt-tag ' + payTag(p.status) + '">' + payLabel(p.status) + '</span></div>' +
          (p.status === 'paid' ? '<div class="pt-btn-row"><button class="btn sm ghost" type="button" data-rcprint="' + esc(p.id) + '">' + t('pay_print') + '</button></div>' : '') +
          '</div>';
      });
      h += '</div>';
      h += '<div class="pt-scroll pt-desk-only"><table class="pt-table"><thead><tr><th>' + t('th_period') + '</th><th>' + t('th_amount') + '</th><th>' + t('th_method') + '</th><th>' + t('th_due_date') + '</th><th>' + t('th_status') + '</th></tr></thead><tbody>';
      if (!rows.length) h += '<tr><td colspan="5">' + t('no_data') + '</td></tr>';
      rows.forEach(function (p) {
        h += '<tr><td dir="ltr">' + esc(p.period || '') + '</td><td>' + (p.amount != null ? esc(p.amount) : '—') + '</td><td>' + esc(methodLabel(methods, p.method)) + '</td><td>' + esc(p.due_on ? fmtD(p.due_on) : '—') + '</td><td><span class="pt-tag ' + payTag(p.status) + '">' + payLabel(p.status) + '</span></td></tr>';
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
      var fi = document.getElementById('rcFile');
      if (fi) fi.addEventListener('change', function () { uploadReceipt(this.files && this.files[0], dueRow); });
    }, function () { box.innerHTML = '<p class="pt-m">' + t('error') + '</p>'; });
  }

  function uploadReceipt(file, cur) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { flash(t('receipt_big')); return; }
    var okTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (okTypes.indexOf(file.type) < 0) { flash(t('receipt_type')); return; }
    var ext = (String(file.name).split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var path = me.id + '/' + Date.now() + '.' + ext;
    var inp = document.getElementById('rcFile');
    if (inp) inp.disabled = true;
    p6upload('receipts', path, file, function (rErr) {
      if (rErr) { if (inp) inp.disabled = false; bad(); console.error(rErr); return; }
      if (!cur || !cur.id) { if (inp) inp.disabled = false; bad(); return; }
      sb.from('payments').update({ receipt_path: path, storage: 'r2', status: 'pending_review' }).eq('id', cur.id).then(function (w) {
        if (inp) inp.disabled = false;
        if (w.error) { bad(); console.error(w.error); return; }
        ok(t('receipt_ok'));
        studentPayments();
      });
    });
  }

  function renderPaymentsAdmin() {
    var box = document.getElementById('payAdmin');
    if (!box) return;
    Promise.all([
      sb.from('payments').select('id,student_id,period,status,amount,method,reference,due_on,receipt_path,paid_on,created_at').order('created_at', { ascending: false }).limit(600),
      pfPick(function (p) { return p.role === 'student' || p.role === 'teacher'; }),
      sb.from('settings').select('value').eq('key', 'payment_methods').maybeSingle()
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
        /* the receipt stays reachable on every row, whatever the status: the admin can open
           what the student uploaded and check it even after the row was marked paid */
        if (p.receipt_path) acts += '<button class="btn sm ghost" type="button" data-pay-act="receipt" data-path="' + esc(p.receipt_path) + '">' + t('open_receipt') + '</button> ';
        else acts += '<span class="pt-m">' + (lang() === 'en' ? 'No receipt' : 'مفيش إيصال') + '</span> ';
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

  function offlineBar() {
    var bar = document.getElementById('ptOffline');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'ptOffline';
      bar.className = 'pt-offline';
      bar.setAttribute('role', 'status');
      bar.textContent = t('offline');
      document.body.appendChild(bar);
    }
    bar.style.display = navigator.onLine ? 'none' : '';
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

  function buildAccount() {
    if (document.getElementById('acctPanel')) return;
    var sec = document.createElement('section');
    sec.id = 'acctPanel';
    sec.className = 'glass pt-mini pt-acct';
    sec.innerHTML =
      '<div class="pt-row"><span class="pt-k">' + t('account') + '</span>' +
      '<button class="btn sm ghost" type="button" id="acctClose">' + t('close') + '</button></div>' +
      '<div class="pt-form">' +
      '<label><span>' + t('acct_name') + '</span><input id="acctName" type="text" readonly></label>' +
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
      sb.from('profiles').update(patch).eq('id', me.id).then(function (r) {
        btn.disabled = false;
        if (r.error) { say(t('error'), false); return; }
        me.phone = patch.phone; me.lang = patch.lang;
        say(t('acct_saved'), true);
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
    sb.from('notifications').select('id,title,body,read_at,created_at').order('created_at', { ascending: false }).limit(40).then(function (r) {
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
        var missedTxt = missed.length ? (missed.length === 1 ? t('unsaved_one') : t('unsaved_n').replace('{n}', String(missed.length))) : '';
        var h = '<h2 class="pt-sec-h">' + t('today_sessions') + '</h2>';
        if (!today.length && missed.length) {
          /* one card for the empty state: nothing today + the sessions that passed unrecorded */
          h += '<div class="glass pt-mini pt-alert"><p class="pt-m">' + t('no_sessions_today') + '</p>' +
            '<p class="pt-k" style="margin-top:14px">' + t('unsaved_sessions') + '</p><p class="pt-m">' + esc(missedTxt) + '</p></div>';
        } else if (!today.length) h += '<div class="glass pt-mini"><p class="pt-m">' + t('no_sessions_today') + '</p></div>';
        today.forEach(function (s) {
          var g = gmap[s.group_id] || {};
          var st = new Date(s.starts_at).getTime();
          var canStart = s.status === 'scheduled' && g.join_url && now.getTime() >= st - 900000 && now.getTime() <= st + 5400000;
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
        if (missed.length && today.length) {
          h += '<div class="glass pt-mini pt-alert"><p class="pt-k">' + t('unsaved_sessions') + '</p><p class="pt-m">' +
            esc(missedTxt) + '</p></div>';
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
    sb.rpc('rating_criteria', { p_role: role === 'teacher' ? 'teacher' : 'student' }).then(function (r) {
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
    sb.from('ratings').select('scores,score,comment,created_at').eq('subject_id', me.id).eq('visible_to_subject', true).order('created_at', { ascending: false }).limit(50).then(function (r) {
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
        pfPick(function (p) { return ids.indexOf(p.id) >= 0; }).then(function (pr) {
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
              '<p class="pt-m">' + esc(locSched(g.schedule)) + '</p>' +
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
    unsaved_sessions: 'حصص ماتسجلتش', unsaved_n: 'فيه {n} حصة عدّت ولسه ماتسجلتش.', unsaved_one: 'فيه حصة واحدة عدّت ولسه ماتسجلتش.',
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
    unsaved_sessions: 'Sessions not recorded', unsaved_n: '{n} sessions passed and are not recorded yet.', unsaved_one: '1 session passed and is not recorded yet.',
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
    sb.from('requests').select('id,type,body,status,created_at,handled_at').eq('student_id', me.id).order('created_at', { ascending: false }).limit(20).then(function (r) {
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
          ['todo', 'sent', 'graded'].map(function (k) {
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

    function drawTabs() {
      Array.prototype.forEach.call(host.querySelectorAll('[data-hwtab]'), function (b) {
        if (b.dataset.hwtab === S.tab) b.classList.add('on'); else b.classList.remove('on');
      });
    }

    function drawList() {
      var el = document.getElementById('hwList');
      if (!el) return;
      var list = S.items.filter(function (x) { return tabOf(x) === S.tab; });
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
          var row = { assignment_id: a.id, student_id: me.id, text: txt || null, submitted_at: new Date().toISOString() };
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
      sb.from('assignments').select('id,title,instructions,due_at,created_at,url,file_path').order('due_at', { ascending: true, nullsFirst: false }).then(function (r1) {
        if (r1.error) { console.error(r1.error); }
        var asg = r1.data || [];
        sb.from('submissions').select('id,assignment_id,file_path,text,submitted_at,grade,feedback,graded_at').eq('student_id', me.id).then(function (r2) {
          var subs = r2.data || [];
          S.items = asg.map(function (a) {
            return { a: a, s: subs.filter(function (x) { return x.assignment_id === a.id; })[0] || null };
          });
          drawList();
        });
      });
      sb.from('materials').select('id,title,kind,url,file_path,level_no,group_id,created_at').order('created_at', { ascending: false }).then(function (r3) {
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
    hw_h: 'واجباتي', hw_tab_todo: 'مطلوب', hw_tab_sent: 'اتسلم', hw_tab_graded: 'اتصحح',
    hw_st_todo: 'مطلوب', hw_st_sent: 'اتسلم', hw_st_graded: 'اتصحح', hw_st_late: 'متأخر',
    hw_due: 'الموعد', hw_no_due: 'من غير موعد محدد', hw_upload: 'ارفع الحل', hw_edit: 'عدّل التسليم',
    hw_send_title: 'تسليم الواجب', hw_answer: 'حلّك (نص)', hw_file: 'أو ارفع صورة أو PDF',
    hw_file_hint: 'jpg أو png أو pdf، ٥ ميجا كحد أقصى.', hw_current_file: 'الملف المرفوع',
    hw_submit: 'سلّم', hw_need_one: 'اكتب الحل أو ارفع ملف الأول.',
    hw_too_big: 'الملف أكبر من ٥ ميجا.', hw_bad_type: 'الملف لازم يكون jpg أو png أو pdf.',
    hw_saved: 'اتسلم. المدرس هيصححه.', hw_view: 'شوف الملف', hw_sent_at: 'اتسلم في',
    hw_grade: 'الدرجة', hw_feedback: 'تعليق المدرس',
    hw_empty_todo: 'مفيش واجبات مطلوبة دلوقتي.', hw_empty_sent: 'مفيش تسليمات مستنية التصحيح.',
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
    hw_h: 'My homework', hw_tab_todo: 'To do', hw_tab_sent: 'Submitted', hw_tab_graded: 'Graded',
    hw_st_todo: 'To do', hw_st_sent: 'Submitted', hw_st_graded: 'Graded', hw_st_late: 'Late',
    hw_due: 'Due', hw_no_due: 'No due date', hw_upload: 'Upload answer', hw_edit: 'Edit submission',
    hw_send_title: 'Submit homework', hw_answer: 'Your answer (text)', hw_file: 'Or upload an image or PDF',
    hw_file_hint: 'jpg, png or pdf, 5 MB max.', hw_current_file: 'Uploaded file',
    hw_submit: 'Submit', hw_need_one: 'Write your answer or attach a file first.',
    hw_too_big: 'File is larger than 5 MB.', hw_bad_type: 'File must be jpg, png or pdf.',
    hw_saved: 'Submitted. Your teacher will grade it.', hw_view: 'View file', hw_sent_at: 'Submitted',
    hw_grade: 'Grade', hw_feedback: 'Teacher comment',
    hw_empty_todo: 'No homework due right now.', hw_empty_sent: 'Nothing waiting to be graded.',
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
    var body = document.getElementById('liveBody');
    if (!body) return null;
    var old = document.getElementById(id);
    if (old && old.parentNode) old.parentNode.removeChild(old);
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
      '<h2 class="pt-sec-h">' + t('p8_project_h') + '</h2><div class="glass pt-mini" id="p8Proj"><p class="pt-m">' + t('loading') + '</p></div>' +
      '<h2 class="pt-sec-h">' + t('p8_cert_h') + '</h2><div class="glass pt-mini" id="p8Cert"><p class="pt-m">' + t('loading') + '</p></div>';

    sb.from('students').select('level_no').eq('id', me.id).maybeSingle().then(function (r) {
      var lvl = (r.data && r.data.level_no) || 1;
      sb.from('level_projects').select('id,level_no,status,file_path,link,grade,feedback,submitted_at,graded_at')
        .eq('student_id', me.id).eq('level_no', lvl).maybeSingle().then(function (r2) {
          var p = r2.data || null;
          var el = document.getElementById('p8Proj');
          if (!el) return;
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
    });

    sb.from('certificates').select('level_no,code,issued_at,person_code').eq('student_id', me.id).order('level_no', { ascending: false }).then(function (r) {
      var el = document.getElementById('p8Cert');
      if (!el) return;
      var rows = r.data || [];
      if (!rows.length) { el.innerHTML = '<p class="pt-m">' + t('p8_no_cert') + '</p>'; return; }
      el.innerHTML = rows.map(function (c) {
        return '<div class="pt-card2"><div class="pt-row"><span class="pt-v">' + esc(lvlLabel(c.level_no)) + '</span>' +
          '<span class="pt-tag ok">' + t('p8_issued') + '</span></div>' +
          '<div class="pt-m">' + t('p8_code') + ': <b dir="ltr">' + esc(c.code) + '</b></div>' +
          '<div class="pt-m">' + esc(fmtDT(c.issued_at)) + '</div>' +
          '<div class="pt-btn-row"><a class="btn sm ghost" href="/verify?code=' + encodeURIComponent(c.code) + '" target="_blank" rel="noopener">' + t('p8_verify') + '</a>' +
          '<button class="btn sm" type="button" data-p8print="' + esc(c.code) + '" data-p8lvl="' + esc(String(c.level_no)) + '" data-p8date="' + esc(c.issued_at) + '" data-p8pc="' + esc(c.person_code || me.person_code || '') + '">' + t('p8_print') + '</button></div></div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-p8print]'), function (b) {
        b.addEventListener('click', function () {
          p8certPrint(b.getAttribute('data-p8print'), b.getAttribute('data-p8lvl'), b.getAttribute('data-p8date'), b.getAttribute('data-p8pc'));
        });
      });
    });
  }

  function p8certPrint(code, lvl, issued, pcode) {
    var name = (me && me.full_name) || '';
    var w = window.open('', '_blank');
    if (!w) { bad(); return; }
    var html = '<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>' + esc(code) + '</title>' +
      '<style>body{font-family:"Cairo",Tahoma,sans-serif;margin:0;padding:40px;color:#111}' +
      '.c{border:8px double #5b8cff;border-radius:16px;padding:48px;text-align:center;max-width:760px;margin:0 auto}' +
      'h1{font-size:34px;margin:0 0 6px}b{font-size:26px}span{display:block;margin-top:10px;font-size:16px;color:#444}' +
      '.code{margin-top:26px;font-family:monospace;font-size:18px;letter-spacing:2px}</style></head><body>' +
      '<div class="c"><h1>STEPSY</h1><span>شهادة إتمام مستوى</span>' +
      '<b style="display:block;margin-top:22px">' + esc(name) + '</b>' +
      '<span style="font-family:monospace;font-size:20px;letter-spacing:2px;color:#111" dir="ltr">' + esc(pcode || '') + '</span>' +
      '<span>أتم المستوى ' + esc(ordAr(lvl)) + ' بنجاح</span>' +
      '<span>تاريخ الإصدار: ' + esc(fmtDT(issued)) + '</span>' +
      '<div class="code">' + esc(code) + '</div>' +
      '<span>للتحقق: stepsyenglish.com/verify</span></div>' +
      '<script>window.onload=function(){setTimeout(function(){window.print();},300);};</scr' + 'ipt></body></html>';
    w.document.open(); w.document.write(html); w.document.close();
  }

  function p8teacher() {
    var host = p8host('p8Teacher');
    if (!host) return;
    host.innerHTML = '<h2 class="pt-sec-h">' + t('p8_endproject_h') + '</h2><div class="glass pt-mini" id="p8TList"><p class="pt-m">' + t('loading') + '</p></div>';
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
                (p && p.status !== 'pending' ? '<button class="btn sm ghost" type="button" data-p8grade="' + esc(p.id) + '" data-nm="' + esc(names[s.id] || '') + '">' + t('p8_grade_btn') + '</button>' : '') +
                (p && p.status === 'graded' ? '<button class="btn sm" type="button" data-p8close="' + esc(s.id) + '" data-lv="' + esc(String(p.level_no)) + '" data-nm="' + esc(names[s.id] || '') + '">' + t('p8_close_level') + '</button>' : '') +
                '</div></td></tr>';
            });
            h += '</tbody></table></div>';
            el.innerHTML = h;
            Array.prototype.forEach.call(el.querySelectorAll('[data-p8grade]'), function (b) {
              b.addEventListener('click', function () { p8gradeModal(b.getAttribute('data-p8grade'), b.getAttribute('data-nm')); });
            });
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

  function p8gradeModal(id, name) {
    var ov = p6overlay(t('p8_grade_btn') + ' — ' + (name || ''), 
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
      sb.from('level_projects').update({
        status: 'graded', grade: n, feedback: ov.querySelector('#p8F').value.trim() || null,
        graded_by: me.id, graded_at: new Date().toISOString()
      }).eq('id', id).then(function (r) {
        b.disabled = false;
        if (r.error) { console.error(r.error); p6say(msg, t('error')); return; }
        ov.parentNode.removeChild(ov);
        ok(t('saved'));
        p8teacher();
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

    sb.from('attendance_absentees').select('*').limit(8).then(function (r) {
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
      pfPick(function (p) { return tids.indexOf(p.id) >= 0; }).then(function (pr) {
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
;
/* ==== build.v1.js ==== */
/* build stamp: regenerated on every deploy so a person can name the build they are on */
window.STEPSY_BUILD = { id: "b-85988100", at: "2026-12-08 00:00 EET" };
;
/* ==== cc.v3.js ==== */
window.CC_ARAB=[{"i":"EG","d":"20","min":10,"max":10,"ar":"مصر","en":"Egypt","p":"1[0125]"},{"i":"SA","d":"966","min":9,"max":9,"ar":"السعودية","en":"Saudi Arabia","p":"5|1[1-9]"},{"i":"AE","d":"971","min":9,"max":9,"ar":"الإمارات","en":"United Arab Emirates","p":"5|[2-9]"},{"i":"KW","d":"965","min":8,"max":8,"ar":"الكويت","en":"Kuwait","p":"[569]"},{"i":"QA","d":"974","min":8,"max":8,"ar":"قطر","en":"Qatar","p":"[3-7]"},{"i":"BH","d":"973","min":8,"max":8,"ar":"البحرين","en":"Bahrain","p":"[136]"},{"i":"OM","d":"968","min":8,"max":8,"ar":"عُمان","en":"Oman","p":"[279]"},{"i":"JO","d":"962","min":8,"max":9,"ar":"الأردن","en":"Jordan","p":""},{"i":"LB","d":"961","min":7,"max":8,"ar":"لبنان","en":"Lebanon","p":""},{"i":"LY","d":"218","min":9,"max":9,"ar":"ليبيا","en":"Libya","p":"9"},{"i":"MA","d":"212","min":9,"max":9,"ar":"المغرب","en":"Morocco","p":"[5-7]"},{"i":"DZ","d":"213","min":9,"max":9,"ar":"الجزائر","en":"Algeria","p":"[5-7]"},{"i":"TN","d":"216","min":8,"max":8,"ar":"تونس","en":"Tunisia","p":"[2-9]"},{"i":"IQ","d":"964","min":10,"max":10,"ar":"العراق","en":"Iraq","p":"7"},{"i":"SY","d":"963","min":8,"max":9,"ar":"سوريا","en":"Syria","p":""},{"i":"YE","d":"967","min":9,"max":9,"ar":"اليمن","en":"Yemen","p":"7"},{"i":"PS","d":"970","min":9,"max":9,"ar":"فلسطين","en":"Palestine","p":"5"},{"i":"SD","d":"249","min":9,"max":9,"ar":"السودان","en":"Sudan","p":"[19]"},{"i":"MR","d":"222","min":8,"max":8,"ar":"موريتانيا","en":"Mauritania","p":""},{"i":"SO","d":"252","min":7,"max":9,"ar":"الصومال","en":"Somalia","p":""},{"i":"DJ","d":"253","min":8,"max":8,"ar":"جيبوتي","en":"Djibouti","p":""},{"i":"KM","d":"269","min":7,"max":7,"ar":"جزر القمر","en":"Comoros","p":""}];
window.CC_REST=[{"i":"US","d":"1","min":10,"max":10,"ar":"الولايات المتحدة","en":"United States","p":"[2-9]"},{"i":"CA","d":"1","min":10,"max":10,"ar":"كندا","en":"Canada","p":"[2-9]"},{"i":"GB","d":"44","min":10,"max":10,"ar":"المملكة المتحدة","en":"United Kingdom","p":"[1-9]"},{"i":"DE","d":"49","min":10,"max":11,"ar":"ألمانيا","en":"Germany","p":""},{"i":"FR","d":"33","min":9,"max":9,"ar":"فرنسا","en":"France","p":"[1-9]"},{"i":"IT","d":"39","min":9,"max":11,"ar":"إيطاليا","en":"Italy","p":""},{"i":"ES","d":"34","min":9,"max":9,"ar":"إسبانيا","en":"Spain","p":"[5-9]"},{"i":"NL","d":"31","min":9,"max":9,"ar":"هولندا","en":"Netherlands","p":""},{"i":"BE","d":"32","min":8,"max":9,"ar":"بلجيكا","en":"Belgium","p":""},{"i":"CH","d":"41","min":9,"max":9,"ar":"سويسرا","en":"Switzerland","p":""},{"i":"AT","d":"43","min":10,"max":13,"ar":"النمسا","en":"Austria","p":""},{"i":"SE","d":"46","min":7,"max":10,"ar":"السويد","en":"Sweden","p":""},{"i":"NO","d":"47","min":8,"max":8,"ar":"النرويج","en":"Norway","p":""},{"i":"DK","d":"45","min":8,"max":8,"ar":"الدنمارك","en":"Denmark","p":""},{"i":"FI","d":"358","min":8,"max":10,"ar":"فنلندا","en":"Finland","p":""},{"i":"IE","d":"353","min":8,"max":9,"ar":"أيرلندا","en":"Ireland","p":""},{"i":"PT","d":"351","min":9,"max":9,"ar":"البرتغال","en":"Portugal","p":"[29]"},{"i":"GR","d":"30","min":10,"max":10,"ar":"اليونان","en":"Greece","p":""},{"i":"TR","d":"90","min":10,"max":10,"ar":"تركيا","en":"Turkey","p":"5"},{"i":"CY","d":"357","min":8,"max":8,"ar":"قبرص","en":"Cyprus","p":""},{"i":"RU","d":"7","min":10,"max":10,"ar":"روسيا","en":"Russia","p":""},{"i":"UA","d":"380","min":9,"max":9,"ar":"أوكرانيا","en":"Ukraine","p":""},{"i":"PL","d":"48","min":9,"max":9,"ar":"بولندا","en":"Poland","p":""},{"i":"RO","d":"40","min":9,"max":9,"ar":"رومانيا","en":"Romania","p":""},{"i":"CZ","d":"420","min":9,"max":9,"ar":"التشيك","en":"Czechia","p":""},{"i":"HU","d":"36","min":8,"max":9,"ar":"المجر","en":"Hungary","p":""},{"i":"BG","d":"359","min":8,"max":9,"ar":"بلغاريا","en":"Bulgaria","p":""},{"i":"RS","d":"381","min":8,"max":9,"ar":"صربيا","en":"Serbia","p":""},{"i":"HR","d":"385","min":8,"max":9,"ar":"كرواتيا","en":"Croatia","p":""},{"i":"AL","d":"355","min":8,"max":9,"ar":"ألبانيا","en":"Albania","p":""},{"i":"BA","d":"387","min":8,"max":8,"ar":"البوسنة والهرسك","en":"Bosnia and Herzegovina","p":""},{"i":"IR","d":"98","min":10,"max":10,"ar":"إيران","en":"Iran","p":"9"},{"i":"AF","d":"93","min":9,"max":9,"ar":"أفغانستان","en":"Afghanistan","p":"7"},{"i":"PK","d":"92","min":10,"max":10,"ar":"باكستان","en":"Pakistan","p":"3"},{"i":"IN","d":"91","min":10,"max":10,"ar":"الهند","en":"India","p":"[6-9]"},{"i":"BD","d":"880","min":10,"max":10,"ar":"بنغلاديش","en":"Bangladesh","p":"1"},{"i":"LK","d":"94","min":9,"max":9,"ar":"سريلانكا","en":"Sri Lanka","p":""},{"i":"NP","d":"977","min":10,"max":10,"ar":"نيبال","en":"Nepal","p":""},{"i":"CN","d":"86","min":11,"max":11,"ar":"الصين","en":"China","p":"1"},{"i":"HK","d":"852","min":8,"max":8,"ar":"هونغ كونغ","en":"Hong Kong","p":""},{"i":"TW","d":"886","min":9,"max":9,"ar":"تايوان","en":"Taiwan","p":""},{"i":"JP","d":"81","min":10,"max":10,"ar":"اليابان","en":"Japan","p":""},{"i":"KR","d":"82","min":9,"max":10,"ar":"كوريا الجنوبية","en":"South Korea","p":""},{"i":"SG","d":"65","min":8,"max":8,"ar":"سنغافورة","en":"Singapore","p":"[3689]"},{"i":"MY","d":"60","min":9,"max":10,"ar":"ماليزيا","en":"Malaysia","p":""},{"i":"ID","d":"62","min":9,"max":12,"ar":"إندونيسيا","en":"Indonesia","p":""},{"i":"TH","d":"66","min":9,"max":9,"ar":"تايلاند","en":"Thailand","p":""},{"i":"VN","d":"84","min":9,"max":10,"ar":"فيتنام","en":"Vietnam","p":""},{"i":"PH","d":"63","min":10,"max":10,"ar":"الفلبين","en":"Philippines","p":"9"},{"i":"KZ","d":"7","min":10,"max":10,"ar":"كازاخستان","en":"Kazakhstan","p":""},{"i":"AU","d":"61","min":9,"max":9,"ar":"أستراليا","en":"Australia","p":"4"},{"i":"NZ","d":"64","min":8,"max":10,"ar":"نيوزيلندا","en":"New Zealand","p":""},{"i":"ZA","d":"27","min":9,"max":9,"ar":"جنوب أفريقيا","en":"South Africa","p":""},{"i":"NG","d":"234","min":10,"max":10,"ar":"نيجيريا","en":"Nigeria","p":""},{"i":"KE","d":"254","min":9,"max":9,"ar":"كينيا","en":"Kenya","p":""},{"i":"ET","d":"251","min":9,"max":9,"ar":"إثيوبيا","en":"Ethiopia","p":""},{"i":"GH","d":"233","min":9,"max":9,"ar":"غانا","en":"Ghana","p":""},{"i":"TZ","d":"255","min":9,"max":9,"ar":"تنزانيا","en":"Tanzania","p":""},{"i":"UG","d":"256","min":9,"max":9,"ar":"أوغندا","en":"Uganda","p":""},{"i":"SN","d":"221","min":9,"max":9,"ar":"السنغال","en":"Senegal","p":""},{"i":"CI","d":"225","min":10,"max":10,"ar":"ساحل العاج","en":"Cote d'Ivoire","p":""},{"i":"CM","d":"237","min":9,"max":9,"ar":"الكاميرون","en":"Cameroon","p":""},{"i":"ER","d":"291","min":7,"max":7,"ar":"إريتريا","en":"Eritrea","p":""},{"i":"SS","d":"211","min":9,"max":9,"ar":"جنوب السودان","en":"South Sudan","p":""},{"i":"TD","d":"235","min":8,"max":8,"ar":"تشاد","en":"Chad","p":""},{"i":"NE","d":"227","min":8,"max":8,"ar":"النيجر","en":"Niger","p":""},{"i":"ML","d":"223","min":8,"max":8,"ar":"مالي","en":"Mali","p":""},{"i":"BR","d":"55","min":10,"max":11,"ar":"البرازيل","en":"Brazil","p":""},{"i":"AR","d":"54","min":10,"max":11,"ar":"الأرجنتين","en":"Argentina","p":""},{"i":"MX","d":"52","min":10,"max":10,"ar":"المكسيك","en":"Mexico","p":""},{"i":"CO","d":"57","min":10,"max":10,"ar":"كولومبيا","en":"Colombia","p":""},{"i":"CL","d":"56","min":9,"max":9,"ar":"تشيلي","en":"Chile","p":""},{"i":"PE","d":"51","min":9,"max":9,"ar":"بيرو","en":"Peru","p":""},{"i":"VE","d":"58","min":10,"max":10,"ar":"فنزويلا","en":"Venezuela","p":""}];
;
/* ==== admin-app.v1.js ==== */
/* Latin spelling helper, inlined so this page does not depend on name-lat.v1.js */
if (!window.STEPSY_LAT) {
/* STEPSY — suggested Latin spelling of an Arabic name (v1).
   Runs entirely in the browser: no API, no network, no cost.
   1) A small dictionary of the names that show up most often in the portal gives the spelling
      people actually use (محمد -> Mohamed, not "mhmd").
   2) Anything not in the dictionary goes through a letter map, with short vowels inserted so the
      result is readable instead of a consonant cluster.
   The result is only a suggestion: the student (or the admin) can correct it, and the Arabic
   name is never touched. */
(function () {
  var DICT = {
    'احمد': 'Ahmed', 'أحمد': 'Ahmed', 'محمد': 'Mohamed', 'محمود': 'Mahmoud', 'مصطفى': 'Mostafa',
    'مصطفي': 'Mostafa', 'رضا': 'Reda', 'مريم': 'Mariam', 'كريم': 'Karim', 'علي': 'Ali', 'عمر': 'Omar',
    'حسن': 'Hassan', 'حسين': 'Hussein', 'يوسف': 'Yousef', 'ابراهيم': 'Ibrahim', 'إبراهيم': 'Ibrahim',
    'خالد': 'Khaled', 'سارة': 'Sara', 'ساره': 'Sara', 'فاطمة': 'Fatma', 'فاطمه': 'Fatma',
    'هدى': 'Hoda', 'نور': 'Nour', 'سلمى': 'Salma', 'ياسمين': 'Yasmine', 'منى': 'Mona', 'مني': 'Mona',
    'دينا': 'Dina', 'رنا': 'Rana', 'هبة': 'Heba', 'شريف': 'Sherif', 'طارق': 'Tarek', 'وليد': 'Walid',
    'اسلام': 'Islam', 'إسلام': 'Islam', 'عمرو': 'Amr', 'اسامة': 'Osama', 'أسامة': 'Osama',
    'مازن': 'Mazen', 'زياد': 'Ziad', 'ادهم': 'Adham', 'أدهم': 'Adham', 'مروان': 'Marwan',
    'يحيى': 'Yehia', 'عبدالله': 'Abdullah', 'عبد الله': 'Abdullah', 'عبدالرحمن': 'Abdelrahman',
    'عبد الرحمن': 'Abdelrahman', 'عبدالعزيز': 'Abdelaziz', 'عبد العزيز': 'Abdelaziz',
    'مينا': 'Mina', 'بيشوي': 'Bishoy', 'جرجس': 'Girgis', 'ماجد': 'Maged', 'نادين': 'Nadine',
    'رامي': 'Ramy', 'رامى': 'Ramy', 'شادي': 'Shady', 'شادى': 'Shady', 'تامر': 'Tamer', 'هشام': 'Hisham',
    'ايمن': 'Ayman', 'أيمن': 'Ayman', 'اشرف': 'Ashraf', 'أشرف': 'Ashraf', 'سامح': 'Sameh',
    'ايمان': 'Eman', 'إيمان': 'Eman', 'اميرة': 'Amira', 'أميرة': 'Amira', 'نهى': 'Noha',
    'مي': 'Mai', 'مى': 'Mai', 'روان': 'Rawan', 'جنى': 'Jana', 'حبيبة': 'Habiba', 'ملك': 'Malak',
    'عادل': 'Adel', 'فتحي': 'Fathy', 'فتحى': 'Fathy', 'صبري': 'Sabry', 'صبرى': 'Sabry',
    'عبد': 'Abd', 'الرحمن': 'Elrahman', 'رحمن': 'Rahman', 'سعيد': 'Saeed', 'سمير': 'Samir',
    'نبيل': 'Nabil', 'مجدي': 'Magdy', 'مجدى': 'Magdy', 'رمضان': 'Ramadan', 'شعبان': 'Shaban',
    'عاطف': 'Atef', 'صلاح': 'Salah', 'فؤاد': 'Fouad', 'كمال': 'Kamal', 'جمال': 'Gamal',
    'حسام': 'Hossam', 'زكي': 'Zaki', 'زكى': 'Zaki', 'فارس': 'Fares', 'ايمن': 'Ayman',
    'رانيا': 'Rania', 'شيماء': 'Shaimaa', 'ايه': 'Aya', 'آية': 'Aya', 'اية': 'Aya',
    'محمود': 'Mahmoud', 'سيد': 'Sayed', 'السيد': 'Elsayed', 'عبدالفتاح': 'Abdelfattah',
    'حمدي': 'Hamdy', 'حمدى': 'Hamdy', 'سهام': 'Soham', 'ايمان': 'Eman', 'اسراء': 'Esraa',
    'نورهان': 'Nourhan', 'سوسن': 'Sawsan', 'منال': 'Manal', 'هند': 'Hend', 'أسماء': 'Asmaa', 'اسماء': 'Asmaa', 'رضوى': 'Radwa', 'ندى': 'Nada', 'لمياء': 'Lamia'
  };
  var MAP = {
    'ا': 'a', 'أ': 'a', 'إ': 'e', 'آ': 'aa', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'g', 'ح': 'h',
    'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd',
    'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm',
    'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ى': 'a', 'ة': 'a', 'ء': '', 'ئ': 'e', 'ؤ': 'o', 'لا': 'la'
  };
  var VOWELS = 'aeiou';

  function cap(w) { return w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w; }

  function mapWord(w) {
    var out = '', i, ch;
    for (i = 0; i < w.length; i++) {
      ch = w.charAt(i);
      if (MAP[ch] !== undefined) out += MAP[ch];
      else if (/[\u064B-\u0652\u0640]/.test(ch)) continue;   /* diacritics and tatweel */
      else out += ch;
    }
    /* break up consonant runs so the result can be read: e after the first of three
       consonants, o in the first run of a word */
    out = out.replace(/([bcdfghjklmnpqrstvwxyz])([bcdfghjklmnpqrstvwxyz])([bcdfghjklmnpqrstvwxyz])/g, '$1e$2$3');
    out = out.replace(/^aa/, 'a');
    out = out.replace(/^([bcdfghjklmnpqrstvwxyz])([bcdfghjklmnpqrstvwxyz])(?![aeiou])/, function (m, a, b) {
      return a + 'a' + b;
    });
    out = out.replace(/^([bcdfghjklmnpqrstvwxyz])([bcdfghjklmnpqrstvwxyz])/, function (m, a, b) {
      return a + 'o' + b;
    });
    return out;
  }

  function one(token) {
    var key = token.trim();
    if (!key) return '';
    if (DICT[key]) return DICT[key];
    var bare = key.replace(/^ال/, '');
    if (DICT[bare]) return DICT[bare];
    return cap(mapWord(key));
  }

  window.STEPSY_LAT = function (arabic) {
    if (!arabic) return '';
    var s = String(arabic).trim();
    if (!/[\u0600-\u06FF]/.test(s)) return s;            /* already Latin */
    if (DICT[s]) return DICT[s];                          /* whole name known as one entry */
    return s.split(/\s+/).map(one).filter(Boolean).join(' ');
  };

  /* Display name: Arabic interface keeps the stored Arabic name; English interface shows the
     stored English spelling, or the suggested Latin spelling when none is stored. */
  window.STEPSY_DN = function (full, nameEn) {
    if (!full) return full;
    var l = 'ar';
    try { if (localStorage.getItem('stepsy-lang') === 'en') l = 'en'; } catch (e) {}
    if (l !== 'en') return full;
    var en = nameEn && String(nameEn).trim();
    if (en) return en;
    return window.STEPSY_LAT ? window.STEPSY_LAT(full) : full;
  };
})();

}
/* STEPSY — admin page v1 (admin.html only).
   A rebuild of the admin screen around the jobs an admin actually does, not around the
   sixteen accordions the old page stacked on top of each other. It talks to the same
   Supabase tables and RPCs the old page used, so nothing in the database changes.
   Loaded after portal-live.js, which still owns sign-in and the shared Supabase client. */
(function () {
  var isAdmin = /\/admin(\.html)?$/.test(location.pathname) || window.ADMIN_PREVIEW;
  if (!isAdmin) return;

  var MOCK = window.ADMIN_MOCK || null;
  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';

  /* ---------------- language ---------------- */
  var S = {
    ar: {
      app: 'لوحة الإدارة',
      nav_home: 'الرئيسية', nav_students: 'الطلاب', nav_teachers: 'المدرسين', nav_groups: 'المجموعات',
      nav_requests: 'الطلبات', nav_money: 'الفلوس', nav_content: 'المحتوى', nav_reports: 'التقارير', nav_settings: 'الإعدادات',
      more: 'المزيد', all_sections: 'كل الأقسام', logout: 'خروج', owner: 'مالك', admin: 'إدارة',

      add: 'إضافة', save: 'حفظ', cancel: 'إلغاء', close: 'إغلاق', open: 'فتح', edit: 'تعديل', remove: 'إزالة',
      search_ph: 'دوّر على طالب أو مدرس أو مجموعة…', search_short: 'دوّر…',
      loading: 'بيحمّل…', no_data: 'مفيش حاجة هنا', error: 'حصلت مشكلة، جرّب تاني', saved: 'اتحفظ',
      confirm: 'متأكد؟', yes: 'أيوه', no: 'لأ', actions: 'إجراءات', status: 'الحالة', date: 'التاريخ',
      name: 'الاسم', email: 'الإيميل', phone: 'الموبايل', group: 'المجموعة', level: 'المستوى',
      teacher: 'المدرس', student: 'الطالب', students: 'الطلاب', teachers: 'المدرسين', groups: 'المجموعات',
      amount: 'المبلغ', month: 'الشهر', notes: 'ملاحظات', reason: 'السبب', optional: 'اختياري',
      all: 'الكل', filter: 'فلترة', export_csv: 'نزّل CSV', total: 'الإجمالي', today: 'النهاردة',
      code: 'الكود', progress: 'التقدم', payment: 'الدفع', preview_note: 'دي معاينة ببيانات تجريبية. مفيش أي تغيير في الداتابيز.',

      /* home */
      hi: 'أهلاً {n}', home_sub: 'دي نظرة سريعة على البوابة النهاردة.',
      attn_h: 'محتاج انتباهك', attn_none: 'مفيش حاجة محتاجة انتباهك دلوقتي. تمام.',
      activity_h: 'آخر النشاط', quick_h: 'إجراءات سريعة',
      st_students: 'طلاب نشطين', st_groups: 'مجموعات شغالة', st_requests: 'طلبات جديدة', st_due: 'مستحق الشهر',
      st_students_note: 'من {n} مسجل', st_groups_note: 'على 12 مستوى', st_requests_note: 'مستنية ردك', st_due_note: 'لسه متحصّلش', all_months: 'كل الشهور',
      attn_signups: '{n} طلب تسجيل جديد', attn_signups_sub: 'محتاجين مراجعة وتحويل لحساب',
      attn_receipts: '{n} إيصال مستني تأكيد', attn_receipts_sub: 'الطلبة رفعوا إيصالات الدفع',
      attn_late: '{n} طالب متأخر في الدفع', attn_late_sub: 'عليهم مستحقات من الشهر ده أو اللي فات',
      attn_reqs: '{n} طلب من الطلبة مفتوح', attn_reqs_sub: 'طلبات إجازة أو استفسار مستنية رد',
      attn_rate: '{n} مدرس محتاج تقييم', attn_rate_sub: 'لسه ماتقيّموش الشهر ده',
      go: 'افتح', go_requests: 'اعرض الطلبات', go_money: 'راجع الفلوس', go_students: 'شوف الطلاب', go_rate: 'قيّم',

      /* students */
      students_sub: '{n} طالب مسجل على البوابة',
      add_student: 'أضف طالب', search_students: 'دوّر بالاسم أو الإيميل أو الكود…',
      f_group: 'كل المجموعات', f_course: 'كل الكورسات', course: 'الكورس', level_in_course: 'المستوى في الكورس', f_level: 'كل المستويات', f_pay: 'كل حالات الدفع',
      th_student: 'الطالب', th_group: 'المجموعة', th_level: 'المستوى', th_progress: 'التقدم', th_pay: 'آخر دفعة',
      paid: 'مدفوع', partial: 'جزئي', due: 'متأخر', none_pay: 'مفيش دفعة',
      empty_students: 'مفيش طالب مطابق للفلتر ده', empty_students_sub: 'جرّب تشيل الفلتر أو تدوّر باسم تاني.',
      no_students: 'لسه مفيش طلاب', no_students_sub: 'أول ما تضيف طالب هيتظهر هنا.',
      panel_student: 'ملف الطالب', basics: 'البيانات', group_level: 'المجموعة والمستوى',
      move_group: 'نقل لمجموعة', suspend: 'تعليق الحساب', activate: 'تنشيط الحساب', reset_link: 'رابط تعيين كلمة السر',
      last_payments: 'آخر الدفعات', record_payment: 'سجّل دفعة', no_payments: 'مفيش دفعات مسجلة',
      save_changes: 'حفظ التعديلات', pick_group: 'اختار المجموعة الأول', moved: 'الطالب اتنقل',
      acct_saved: 'بيانات الحساب اتحدثت', reset_sent: 'رابط تعيين كلمة السر اتبعت', confirm_suspend: 'تقفل حساب {n}؟ مش هيقدر يدخل البوابة.',
      confirm_activate: 'ترجّع حساب {n}؟', show_inactive: 'اعرض الموقوفين',

      /* teachers */
      teachers_sub: '{n} مدرس على البوابة', add_teacher: 'أضف مدرس',
      th_teacher: 'المدرس', th_rate: 'أجر الحصة', th_sessions: 'حصص الشهر', th_rating: 'التقييم',
      rate: 'قيّم', suspend_t: 'تعليق', activate_t: 'تنشيط',
      empty_teachers: 'لسه مفيش مدرسين', empty_teachers_sub: 'أضف مدرس من الزرار فوق.',
      rate_title: 'تقييم {n}', rate_hint: 'التقييم بيتحسب في ترتيب المدرسين ومكافآتهم.',
      rate_att: 'الالتزام والانتظام', rate_teach: 'جودة الشرح', rate_comm: 'التواصل مع الطلبة', rate_note: 'ملاحظة (اختياري)',

      /* groups */
      groups_sub: '{n} مجموعة على البوابة', add_group: 'أضف مجموعة',
      g_students: '{n} طالب', g_schedule: 'الميعاد', g_teacher: 'المدرس', g_link: 'لينك الحصة',
      no_groups: 'لسه مفيش مجموعات', no_groups_sub: 'أضف أول مجموعة وابدأ تضيف طلاب فيها.',
      edit_group: 'بيانات المجموعة', gen_month: 'ولّد حصص الشهر', gen_done: 'اتولدت {n} حصة', roster: 'طلاب المجموعة',
      zoom_link: 'لينك زووم',

      /* requests */
      requests_sub: 'كل اللي مستني ردك، في مكان واحد', tab_signups: 'تسجيل جديد', tab_student_reqs: 'طلبات الطلبة',
      th_city: 'المدينة', th_test: 'المستوى المبدئي', th_type: 'النوع', th_body: 'الطلب',
      st_new: 'جديد', st_contacted: 'اتكلمنا معاه', st_rejected: 'مرفوض', st_converted: 'بقى حساب', st_open: 'مفتوح', st_done: 'اتنفذ',
      convert: 'حوّله لحساب', convert_q: 'نعمل حساب لـ {n}؟ هنبعتله رابط يعيّن كلمة السر.', converted: 'اتعمل الحساب',
      wa: 'واتساب', signup_none: 'مفيش طلبات تسجيل جديدة', signup_none_sub: 'أول ما حد يسجل من الموقع هتلاقيه هنا.',
      req_none: 'مفيش طلبات مفتوحة', req_none_sub: 'طلبات الإجازة والاستفسار بتوصل هنا.',
      panel_request: 'تفاصيل الطلب', rq_student: 'الطالب', rq_type: 'نوع الطلب', rq_date: 'تاريخ الطلب', rq_body: 'نص الطلب', rq_status: 'الحالة', rq_handled: 'اتعامل معاه', rq_none_body: 'الطلب ده مفيش معاه نص.',
      name_en: 'الاسم بالإنجليزي', name_en_hint: 'مقترح تلقائي من الاسم العربي — عدّله لو مش مظبوط',
      rq_new_names: 'الأسماء المطلوبة',
      type_name_change: 'تغيير اسم',
      mark_done: 'اتنفذ', reject: 'رفض', need_email: 'الطلب مالوش إيميل، مينفعش يتحوّل لحساب',

      /* money */
      money_sub: 'التحصيل والإيصالات ومستحقات المدرسين', tab_payments: 'دفعات الطلبة', tab_payroll: 'مستحقات المدرسين', tab_receipts: 'الإيصالات',
      receipts_none: 'مفيش إيصالات مرفوعة لسه', receipts_none_sub: 'أول ما طالب يرفع إيصال تحويل، أو ترفعه إنت من صف الدفعة، هيظهر هنا.', receipts_sub: 'الإيصال اللي اتدفع بيه، جنب حالة الدفع',
      pay_paid: 'اتحصّل', pay_partial: 'جزئي', pay_due: 'متأخر', pay_wait: 'إيصالات مستنية',
      th_period: 'الشهر', th_method: 'طريقة الدفع', th_due: 'مستحق', th_paid_on: 'تاريخ التحصيل',
      confirm_pay: 'تأكيد الدفعة', open_receipt: 'الإيصال', upload_receipt: 'ارفع إيصال', replace_receipt: 'استبدل الإيصال', receipt_saved: 'الإيصال اتحفظ', receipt_big: 'الملف أكبر من ٥ ميجا', receipt_type: 'ارفع صورة JPG أو PNG أو PDF', remind: 'تذكير واتساب', record_pay: 'تسجيل الدفعة',
      mark_paid: 'اتدفع النهاردة',
      bulk_sel: 'مختار {n}', bulk_group: 'نقل لمجموعة', bulk_level: 'تحديد المستوى', bulk_apply: 'تطبيق', bulk_clear: 'إلغاء التحديد', bulk_pick: 'اختار مجموعة أو مستوى الأول', bulk_reason: 'تعديل بالجملة من صفحة الطلاب', recent_h: 'آخر طلاب فتحتهم', owes_h: 'مستحق عليهم الشهر ده', owes_none: 'مفيش مستحقات على حد الشهر ده', next_action: 'الخطوة الجاية', na_owes: 'عليه {m}', na_wait: 'إيصال مستني تأكيدك', na_ok: 'مفيش مستحقات عليه',
      empty_pay: 'مفيش دفعات مطابقة', empty_pay_sub: 'غيّر الفلتر أو سجّل دفعة جديدة.',
      load_fail: 'في بيانات مش رجعت من السيرفر — دي مش كل حاجة.', reload: 'تحديث',
      pay_confirm_q: 'تأكيد إن الدفعة وصلت؟', pay_recorded: 'الدفعة اتسجلت',
      payroll_note: 'المستحق = عدد الحصص × أجر الحصة', th_sessions_n: 'الحصص', th_due_amt: 'المستحق',
      pay_teacher: 'علّم إنه اتدفع', payroll_paid: 'مدفوع', payroll_none: 'مفيش مستحقات الشهر ده',
      remind_msg: 'تذكير ودّي: دفعة شهر {period} ({amount} جنيه) لسه مستنية. لو حوّلت خلاص ابعتلنا صورة التحويل. شكراً!',

      /* content */
      content_sub: 'الإعلانات والرسايل التلقائية', tab_anns: 'الإعلانات', tab_reminders: 'الرسايل التلقائية',
      new_ann: 'إعلان جديد', ann_title: 'العنوان', ann_body: 'نص الإعلان', ann_aud: 'مين يشوفه',
      aud_all: 'الكل', aud_students: 'الطلاب', aud_teachers: 'المدرسين', aud_group: 'مجموعة', aud_level: 'مستوى',
      publish_now: 'انشره دلوقتي', publish_later: 'وقت النشر', pin: 'ثبّت', unpin: 'شيل التثبيت',
      archive: 'أرشف', restore: 'رجّعه', pinned: 'مثبت', archived: 'مؤرشف', scheduled: 'مجدول',
      no_anns: 'مفيش إعلانات', no_anns_sub: 'اكتب أول إعلان من الزرار فوق.',
      ann_published: 'الإعلان اتنشر', rem_save: 'حفظ الرسايل', rem_run: 'شغّل التذكيرات دلوقتي',
      rem_hint: 'دي الرسايل اللي البوت بيبعتها لوحده. عدّل النص واحفظ.',
      rem_s1: 'تذكير حصة بعد ساعة', rem_pay: 'تذكير دفعة متأخرة', rem_ren: 'تذكير تجديد',

      /* reports */
      reports_sub: 'أرقام البوابة، جاهزة للتنزيل', rep_att: 'الحضور حسب المجموعة', rep_abs: 'أكتر الطلبة غياب',
      rep_sales: 'المبيعات بالشهر', rep_scores: 'ترتيب المدرسين', rep_audit: 'سجل التعديلات',
      th_group: 'المجموعة', th_sessions: 'الحصص', th_present: 'حضر', th_late: 'متأخر', th_absent: 'غاب', th_pct: 'النسبة',
      th_new: 'طلاب جداد', th_renew: 'تجديدات', th_collected: 'المتحصل', th_month: 'الشهر',
      th_who: 'مين', th_action: 'عمل إيه', th_entity: 'على إيه', th_at: 'امتى',
      audit_filter_actor: 'كل الناس', audit_from: 'من تاريخ', audit_to: 'لتاريخ', apply: 'طبّق',
      no_audit: 'مفيش تعديلات في الفترة دي', no_rows: 'مفيش بيانات', no_rows_sub: 'الأرقام هتظهر أول ما يبقى فيه حركة على البوابة.',

      /* settings */
      settings_sub: 'الفريق والصلاحيات', tab_team: 'الفريق', tab_perms: 'الصلاحيات',
      team_hint: 'كل واحد في الفريق واخد دور. الدور بيحدد هو يقدر يعمل إيه.',
      add_role: 'أضف دور', role_saved: 'الدور اتحدث', team_you: 'أنت',
      team_role: 'الدور', team_roles: 'الأدوار', tscore_rated: 'عدد التقييمات',
      perm_limited: 'شايف الأقسام المسموح لدورك بيها بس. الباقي بيتظبط من الإعدادات عند المالك.',
      perms_hint: 'علّم على الصلاحية عشان تدّيها للدور. المالك دايمًا عنده كل حاجة.',
      perm_reset: 'رجّع الافتراضي', perm_saved: 'الصلاحية اتحدثت', perm_owner_ro: 'ثابت للمالك',
      no_perm: 'مش مسموح لك بالإجراء ده',
      roles: { owner: 'مالك', manager: 'مدير', supervisor: 'مشرف', operations: 'تشغيل', finance: 'حسابات', marketing: 'تسويق', support: 'دعم' },
      role_student: 'طالب', role_teacher: 'مدرس', role_admin: 'إدارة'
    },
    en: {
      app: 'Admin',
      nav_home: 'Home', nav_students: 'Students', nav_teachers: 'Teachers', nav_groups: 'Groups',
      nav_requests: 'Requests', nav_money: 'Money', nav_content: 'Content', nav_reports: 'Reports', nav_settings: 'Settings',
      more: 'More', all_sections: 'All sections', logout: 'Log out', owner: 'Owner', admin: 'Admin',

      add: 'Add', save: 'Save', cancel: 'Cancel', close: 'Close', open: 'Open', edit: 'Edit', remove: 'Remove',
      search_ph: 'Find a student, teacher or group…', search_short: 'Search…',
      loading: 'Loading…', no_data: 'Nothing here', error: 'Something went wrong, try again', saved: 'Saved',
      confirm: 'Are you sure?', yes: 'Yes', no: 'No', actions: 'Actions', status: 'Status', date: 'Date',
      name: 'Name', email: 'Email', phone: 'Phone', group: 'Group', level: 'Level',
      teacher: 'Teacher', student: 'Student', students: 'Students', teachers: 'Teachers', groups: 'Groups',
      amount: 'Amount', month: 'Month', notes: 'Notes', reason: 'Reason', optional: 'optional',
      all: 'All', filter: 'Filter', export_csv: 'Export CSV', total: 'Total', today: 'Today',
      code: 'Code', progress: 'Progress', payment: 'Payment', preview_note: 'Preview with sample data. Nothing in the database changes.',

      hi: 'Hi {n}', home_sub: "Here's the portal at a glance today.",
      attn_h: 'Needs your attention', attn_none: 'Nothing needs you right now. All clear.',
      activity_h: 'Recent activity', quick_h: 'Quick actions',
      st_students: 'Active students', st_groups: 'Running groups', st_requests: 'New requests', st_due: 'Due this month',
      st_students_note: 'of {n} enrolled', st_groups_note: 'across 12 levels', st_requests_note: 'waiting on you', st_due_note: 'not collected yet', all_months: 'All months',
      attn_signups: '{n} new sign-up requests', attn_signups_sub: 'Review them and turn them into accounts',
      attn_receipts: '{n} receipts to confirm', attn_receipts_sub: 'Students uploaded payment receipts',
      attn_late: '{n} students behind on payment', attn_late_sub: 'They owe this month or the last one',
      attn_reqs: '{n} open student requests', attn_reqs_sub: 'Leave and question requests waiting for a reply',
      attn_rate: '{n} teachers to rate', attn_rate_sub: 'Not rated this month yet',
      go: 'Open', go_requests: 'See requests', go_money: 'Review money', go_students: 'See students', go_rate: 'Rate',

      students_sub: '{n} students enrolled', add_student: 'Add student', search_students: 'Search by name, email or ID…',
      f_group: 'All groups', f_course: 'All courses', course: 'Course', level_in_course: 'Level in course', f_level: 'All levels', f_pay: 'All payment states',
      th_student: 'Student', th_group: 'Group', th_level: 'Level', th_progress: 'Progress', th_pay: 'Last payment',
      paid: 'Paid', partial: 'Partial', due: 'Behind', none_pay: 'No payment',
      empty_students: 'No student matches this filter', empty_students_sub: 'Clear the filter or search another name.',
      no_students: 'No students yet', no_students_sub: 'The first student you add shows up here.',
      panel_student: 'Student file', basics: 'Details', group_level: 'Group and level',
      move_group: 'Move to another group', suspend: 'Suspend account', activate: 'Activate account', reset_link: 'Password reset link',
      last_payments: 'Recent payments', record_payment: 'Record a payment', no_payments: 'No payments recorded',
      save_changes: 'Save changes', pick_group: 'Pick a group first', moved: 'Student moved',
      acct_saved: 'Account updated', reset_sent: 'Password reset link sent', confirm_suspend: 'Close {n}’s account? They will not be able to sign in.',
      confirm_activate: 'Reopen {n}’s account?', show_inactive: 'Show suspended',

      teachers_sub: '{n} teachers on the portal', add_teacher: 'Add teacher',
      th_teacher: 'Teacher', th_rate: 'Rate / session', th_sessions: 'Sessions this month', th_rating: 'Rating',
      rate: 'Rate', suspend_t: 'Suspend', activate_t: 'Activate',
      empty_teachers: 'No teachers yet', empty_teachers_sub: 'Add a teacher with the button above.',
      rate_title: 'Rate {n}', rate_hint: 'Ratings feed the teacher leaderboard and bonuses.',
      rate_att: 'Reliability', rate_teach: 'Teaching quality', rate_comm: 'Communication', rate_note: 'Note (optional)',

      groups_sub: '{n} groups on the portal', add_group: 'Add group',
      g_students: '{n} students', g_schedule: 'Schedule', g_teacher: 'Teacher', g_link: 'Class link',
      no_groups: 'No groups yet', no_groups_sub: 'Create the first group, then add students to it.',
      edit_group: 'Group details', gen_month: 'Generate month sessions', gen_done: '{n} sessions created', roster: 'Students in this group',
      zoom_link: 'Zoom link',

      requests_sub: 'Everything waiting on your reply, in one place', tab_signups: 'New sign-ups', tab_student_reqs: 'Student requests',
      th_city: 'City', th_test: 'Entry level', th_type: 'Type', th_body: 'Request',
      st_new: 'New', st_contacted: 'Contacted', st_rejected: 'Rejected', st_converted: 'Account made', st_open: 'Open', st_done: 'Done',
      convert: 'Turn into account', convert_q: 'Create an account for {n}? They get a link to set a password.', converted: 'Account created',
      wa: 'WhatsApp', signup_none: 'No new sign-up requests', signup_none_sub: 'The moment someone signs up on the site they land here.',
      req_none: 'No open requests', req_none_sub: 'Leave and question requests arrive here.',
      panel_request: 'Request details', rq_student: 'Student', rq_type: 'Request type', rq_date: 'Requested', rq_body: 'Request text', rq_status: 'Status', rq_handled: 'Handled', rq_none_body: 'This request has no text.',
      name_en: 'Name in English', name_en_hint: 'Suggested from the Arabic name — edit it if it is wrong',
      rq_new_names: 'Requested names',
      type_name_change: 'Name change',
      mark_done: 'Done', reject: 'Reject', need_email: 'This request has no email, so it cannot become an account',

      money_sub: 'Collections, receipts and teacher pay', tab_payments: 'Student payments', tab_payroll: 'Teacher pay', tab_receipts: 'Receipts',
      receipts_none: 'No receipts uploaded yet', receipts_none_sub: 'When a student uploads a transfer receipt, or you add one on a payment row, it shows here.', receipts_sub: 'The receipt used to pay, next to its payment status',
      pay_paid: 'Collected', pay_partial: 'Partial', pay_due: 'Behind', pay_wait: 'Receipts to confirm',
      th_period: 'Month', th_method: 'Method', th_due: 'Due', th_paid_on: 'Paid on',
      confirm_pay: 'Confirm payment', open_receipt: 'Receipt', upload_receipt: 'Add receipt', replace_receipt: 'Replace receipt', receipt_saved: 'Receipt saved', receipt_big: 'File is larger than 5 MB', receipt_type: 'Upload a JPG, PNG or PDF', remind: 'WhatsApp reminder', record_pay: 'Record payment',
      mark_paid: 'Mark paid today',
      bulk_sel: '{n} selected', bulk_group: 'Assign group', bulk_level: 'Set level', bulk_apply: 'Apply', bulk_clear: 'Clear', bulk_pick: 'Pick a group or a level first', bulk_reason: 'Bulk change from the students page', recent_h: 'Recently opened', owes_h: 'Who owes this month', owes_none: 'Nobody owes for this month', next_action: 'Next action', na_owes: 'owes {m}', na_wait: 'A receipt is waiting for your confirmation', na_ok: 'No payment due',
      empty_pay: 'No payments match', empty_pay_sub: 'Change the filter or record a new payment.',
      load_fail: 'Some data did not load from the server — this is not everything.', reload: 'Refresh',
      pay_confirm_q: 'Confirm the money arrived?', pay_recorded: 'Payment recorded',
      payroll_note: 'Due = sessions × rate per session', th_sessions_n: 'Sessions', th_due_amt: 'Due',
      pay_teacher: 'Mark as paid', payroll_paid: 'Paid', payroll_none: 'Nothing due this month',
      remind_msg: 'Quick reminder: the payment for {period} ({amount} EGP) is still open. If you already transferred it, send us the receipt. Thank you!',

      content_sub: 'Announcements and automatic messages', tab_anns: 'Announcements', tab_reminders: 'Automatic messages',
      new_ann: 'New announcement', ann_title: 'Title', ann_body: 'Announcement text', ann_aud: 'Who sees it',
      aud_all: 'Everyone', aud_students: 'Students', aud_teachers: 'Teachers', aud_group: 'A group', aud_level: 'A level',
      publish_now: 'Publish now', publish_later: 'Publish at', pin: 'Pin', unpin: 'Unpin',
      archive: 'Archive', restore: 'Restore', pinned: 'Pinned', archived: 'Archived', scheduled: 'Scheduled',
      no_anns: 'No announcements', no_anns_sub: 'Write the first one with the button above.',
      ann_published: 'Announcement published', rem_save: 'Save messages', rem_run: 'Run reminders now',
      rem_hint: 'These are the messages the bot sends on its own. Edit the text and save.',
      rem_s1: 'Session in one hour', rem_pay: 'Late payment', rem_ren: 'Renewal soon',

      reports_sub: 'The portal’s numbers, ready to download', rep_att: 'Attendance by group', rep_abs: 'Most absent students',
      rep_sales: 'Sales by month', rep_scores: 'Teacher leaderboard', rep_audit: 'Audit log',
      th_group: 'Group', th_sessions: 'Sessions', th_present: 'Present', th_late: 'Late', th_absent: 'Absent', th_pct: 'Rate',
      th_new: 'New students', th_renew: 'Renewals', th_collected: 'Collected', th_month: 'Month',
      th_who: 'Who', th_action: 'Did what', th_entity: 'On what', th_at: 'When',
      audit_filter_actor: 'Everyone', audit_from: 'From', audit_to: 'To', apply: 'Apply',
      no_audit: 'No changes in this period', no_rows: 'No data', no_rows_sub: 'Numbers appear once there is activity on the portal.',

      settings_sub: 'Team and permissions', tab_team: 'Team', tab_perms: 'Permissions',
      team_hint: 'Everyone on the team holds a role. The role decides what they can do.',
      add_role: 'Add role', role_saved: 'Role updated', team_you: 'you',
      team_role: 'Role', team_roles: 'Roles', tscore_rated: 'Ratings',
      perm_limited: 'You see only the sections your role allows. An owner can change that in Settings.',
      perms_hint: 'Tick a permission to give it to that role. The owner always has everything.',
      perm_reset: 'Reset to default', perm_saved: 'Permission updated', perm_owner_ro: 'Fixed for owner',
      no_perm: 'You are not allowed to do that',
      roles: { owner: 'Owner', manager: 'Manager', supervisor: 'Supervisor', operations: 'Operations', finance: 'Finance', marketing: 'Marketing', support: 'Support' },
      role_student: 'Student', role_teacher: 'Teacher', role_admin: 'Admin'
    }
  };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t(k, v) {
    var s = (S[lang()] && S[lang()][k] != null) ? S[lang()][k] : (S.ar[k] != null ? S.ar[k] : k);
    if (typeof s !== 'string') return s;
    if (v) Object.keys(v).forEach(function (key) { s = s.split('{' + key + '}').join(v[key]); });
    return s;
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function n0(v) { return Number(v || 0).toLocaleString(lang() === 'ar' ? 'en-US' : 'en-US'); }
  function money(v) { return n0(v) + ' ' + (lang() === 'ar' ? 'ج.م' : 'EGP'); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dateOf(v) {
    if (!v) return null;
    if (v instanceof Date) return isNaN(v) ? null : v;
    var d = new Date(v);
    return isNaN(d) ? null : d;
  }
  function fmtDate(v) {
    var d = dateOf(v); if (!d) return '';
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  /* every time shown on the site is 12-hour with ص/م (Egypt time), never 24-hour */
  function h12(d) {
    var ap = d.getHours() >= 12 ? (lang() === 'ar' ? 'م' : 'PM') : (lang() === 'ar' ? 'ص' : 'AM');
    var hh = d.getHours() % 12; if (!hh) hh = 12;
    return hh + ':' + pad(d.getMinutes()) + ' ' + ap;
  }
  function fmtDT(v) {
    var d = dateOf(v); if (!d) return '';
    return fmtDate(d) + ' · ' + h12(d);
  }
  function relTime(v) {
    var d = dateOf(v); if (!d) return '';
    var diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 90) return lang() === 'ar' ? 'دلوقتي' : 'just now';
    if (diff < 3600) { var m = Math.round(diff / 60); return lang() === 'ar' ? 'من ' + m + ' دقيقة' : m + 'm ago'; }
    if (diff < 86400) { var h = Math.round(diff / 3600); return lang() === 'ar' ? 'من ' + h + ' ساعة' : h + 'h ago'; }
    if (diff < 86400 * 7) { var dd = Math.round(diff / 86400); return lang() === 'ar' ? 'من ' + dd + ' يوم' : dd + 'd ago'; }
    return fmtDate(d);
  }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function monthISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function monthLabel(iso) {
    var m = /^(\d{4})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return String(iso || '');
    var i = Number(m[2]) - 1;
    if (i < 0 || i > 11) return String(iso || '');
    return (lang() === 'ar' ? MONTHS_AR[i] : MONTHS_EN[i]) + ' ' + m[1];
  }
  function initials(name) {
    var p = String(name || '').trim().split(/\s+/).filter(Boolean);
    return ((p[0] || '')[0] || '') + ((p[1] || '')[0] || '');
  }
  function schedText(s) {
    if (!s) return '';
    var out = String(s);
    out = out.replace(/\b(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tues|tue|wed|thurs|thur|thu|fri|sat)\b\.?/gi, function (m) {
      var ar = { sunday: 'الأحد', monday: 'الاتنين', tuesday: 'التلات', wednesday: 'الأربع', thursday: 'الخميس', friday: 'الجمعة', saturday: 'السبت', sun: 'الأحد', mon: 'الاتنين', tues: 'التلات', tue: 'التلات', wed: 'الأربع', thurs: 'الخميس', thur: 'الخميس', thu: 'الخميس', fri: 'الجمعة', sat: 'السبت' };
      return lang() === 'ar' ? (ar[m.toLowerCase().replace(/\./g, '')] || m) : m;
    });
    return out;
  }

  var IC = {
    home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6"/><path d="M16 4.5a3 3 0 0 1 0 6"/><path d="M18 14.6c2.1.6 3.5 2.1 3.5 4.4"/>',
    teach: '<path d="M3 6.5h13a2 2 0 0 1 2 2V19H5a2 2 0 0 1-2-2z"/><path d="M6 3.5h11a2 2 0 0 1 2 2V17"/><path d="M7 10h7M7 14h5"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    inbox: '<path d="M3.5 12.5 6 5.5h12l2.5 7v5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 12.5h5l1 2h5l1-2h5"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="3"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/>',
    megaphone: '<path d="M4 10v4a1 1 0 0 0 1 1h2l7 4V5L7 9H5a1 1 0 0 0-1 1z"/><path d="M17.5 9a4 4 0 0 1 0 6"/>',
    chart: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.6 7.4l2 1.2M17.4 15.4l2 1.2M4.6 16.6l2-1.2M17.4 8.6l2-1.2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M4 12.5l5 5 11-11"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
    out: '<path d="M15 12H4"/><path d="M8 8l-4 4 4 4"/><path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/>',
    dots: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    wallet: '<path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M3.5 9.5h13"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
    star: '<path d="M12 4l2.5 5.2 5.5.8-4 3.9 1 5.6L12 16.9 6.9 19.5l1-5.6-4-3.9 5.5-.8z"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || '') + '</svg>'; }

  /* ---------------- state ---------------- */
  var sb = null, root = null, toastEl = null;
  var ST = {
    me: null, perms: [], view: 'home', loaded: false,
    students: [], teachers: [], admins: [], groups: [], payments: [], signups: [], requests: [],
    anns: [], audit: [], rates: [], teamRoles: {}, permsMatrix: null, reminders: null,
    attendance: [], absentees: [], sales: [], payroll: [], leaderboard: [],
    f: { q: '', group: '', level: '', pay: '', tab: '', actor: '', from: '', to: '', period: '', pstat: '' },
    panel: null, sel: {}, rf: null
  };

  /* report filters remembered per section */
  var RF_KEY = 'stepsy-rep-filters';
  function rfLoad() {
    var d = {};
    try { d = JSON.parse(localStorage.getItem(RF_KEY) || '{}') || {}; } catch (e) { d = {}; }
    ST.rf = {
      attendance: { group: (d.attendance && d.attendance.group) || '' },
      sales: { from: (d.sales && d.sales.from) || '', to: (d.sales && d.sales.to) || '' },
      audit: { actor: (d.audit && d.audit.actor) || '', from: (d.audit && d.audit.from) || '', to: (d.audit && d.audit.to) || '' }
    };
    return ST.rf;
  }
  function rf() { return ST.rf || rfLoad(); }
  function rfSet(sec, key, val) {
    var R = rf();
    if (!R[sec]) R[sec] = {};
    R[sec][key] = val;
    try { localStorage.setItem(RF_KEY, JSON.stringify(R)); } catch (e) {}
  }
  function rfAny(o) { return Object.keys(o || {}).some(function (k) { return o[k]; }); }
  function can(p) {
    if (ST.me && ST.me.admin_role === 'owner') return true;
    if (MOCK) return true;
    return ST.perms.indexOf(p) >= 0;
  }

  /* ---------------- data ---------------- */
  var QFAIL = [];
  function q(p) {
    return p.then(function (r) {
      if (r && r.error) { var m = String((r.error && r.error.message) || (r.error && r.error.code) || 'error'); QFAIL.push(m); QLOG(m); }
      return (r && r.data) || [];
    }, function (e) {
      var m = String((e && e.message) || e || 'network'); QFAIL.push(m); QLOG(m); return [];
    });
  }
  /* every failure is kept on the window so a blank dashboard can always be explained:
     what failed, in which query, and how many rows each query returned */
  function QLOG(msg) { try { (window.__admQ = window.__admQ || { q: [], fails: [] }).fails.push(msg); } catch (e) {} }
  function rows(x) { return Array.isArray(x) ? x : (x ? [x] : []); }

  /* ---- data loading: two waves ----
     Wave 1 is everything the shell and the people screens need. Wave 2 is money, requests,
     content, reports and the permission matrix. The shell paints after wave 1 and repaints once
     wave 2 lands, so the admin waits for ~7 queries instead of all 20. Same data either way. */
  var LOADERS = [
    /* 0 profiles */ function () { return window.pfAllProfiles ? window.pfAllProfiles() : sb.from('profiles').select('id,role,admin_role,full_name,name_en,email,phone,active,person_code,username').in('role', ['student', 'teacher', 'admin']); },
    /* 1 students */ function () { return sb.from('students').select('id,level,progress,group_id').order('created_at'); },
    /* 2 teachers */ function () { return sb.from('teachers').select('id,rate_per_session'); },
    /* 3 groups */ function () { return sb.from('groups').select('id,name,level,schedule,teacher_id,join_url').order('name'); },
    /* 4 payments */ function () { return sb.from('payments').select('id,student_id,period,status,amount,method,reference,due_on,paid_on,receipt_path,created_at').order('created_at', { ascending: false }).limit(600); },
    /* 5 signups */ function () { return sb.from('signup_requests').select('id,created_at,name,whatsapp,email,test_level,city,status,note,converted_user_id,converted_person_code').order('created_at', { ascending: false }).limit(120); },
    /* 6 requests */ function () { return sb.from('requests').select('id,student_id,type,session_id,body,status,created_at,handled_at,new_name_ar,new_name_en').order('created_at', { ascending: false }).limit(200); },
    /* 7 announcements */ function () { return sb.from('announcements').select('id,title,body,audience,group_id,level_no,pinned,archived,publish_at,created_at').order('created_at', { ascending: false }).limit(80); },
    /* 8 audit */ function () { return sb.from('audit_log').select('at,actor,action,entity,entity_id').order('at', { ascending: false }).limit(120); },
    /* 9 user_roles */ function () { return sb.from('user_roles').select('user_id,role'); },
    /* 10 role_permissions */ function () { return sb.from('role_permissions').select('role,permission'); },
    /* 11 perm defaults */ function () { return sb.from('role_permission_defaults').select('role,permission'); },
    /* 12 perm catalog */ function () { return sb.from('permission_catalog').select('permission,group_key'); },
    /* 13 reminders */ function () { return sb.from('settings').select('key,value').eq('key', 'reminders'); },
    /* 14 attendance */ function () { return sb.from('attendance_by_group').select('*'); },
    /* 15 absentees */ function () { return sb.from('attendance_absentees').select('*').limit(8); },
    /* 16 sales */ function () { return sb.from('sales_by_month').select('*').limit(12); },
    /* 17 payroll */ function () { return sb.from('teacher_payroll').select('*'); },
    /* 18 leaderboard */ function () { return sb.rpc('teacher_leaderboard'); },
    /* 19 my_perms */ function () { return sb.rpc('my_perms'); }
  ];
  var FIRST_WAVE = { 0: 1, 1: 1, 2: 1, 3: 1, 9: 1, 13: 1, 19: 1 };

  function applyFirst(slots) {
    var profs = rows(slots[0]), studs = rows(slots[1]), trs = rows(slots[2]);
    var sBy = {}; studs.forEach(function (s) { sBy[s.id] = s; });
    var tBy = {}; trs.forEach(function (x) { tBy[x.id] = x; });
    ST.students = profs.filter(function (p) { return p.role === 'student'; }).map(function (p) {
      var s = sBy[p.id] || {};
      return { id: p.id, full_name: p.full_name, name_en: p.name_en, email: p.email, phone: p.phone, person_code: p.person_code, active: p.active !== false, level: s.level || 1, progress: s.progress || 0, group_id: s.group_id || null };
    });
    ST.teachers = profs.filter(function (p) { return p.role === 'teacher'; }).map(function (p) {
      var x = tBy[p.id] || {};
      return { id: p.id, full_name: p.full_name, name_en: p.name_en, email: p.email, phone: p.phone, person_code: p.person_code, active: p.active !== false, rate: x.rate_per_session || 0 };
    });
    var roleMap = {};
    rows(slots[9]).forEach(function (x) { (roleMap[x.user_id] = roleMap[x.user_id] || []).push(x.role); });
    ST.admins = profs.filter(function (p) { return p.role === 'admin'; }).map(function (p) {
      return { id: p.id, full_name: p.full_name, name_en: p.name_en, email: p.email, admin_role: p.admin_role, active: p.active !== false, roles: roleMap[p.id] || [] };
    });
    ST.groups = rows(slots[3]);
    ST.perms = rows(slots[19]);
    if (slots[13]) ST.reminders = (rows(slots[13])[0] || {}).value || null;
  }

  function applySecond(slots) {
    if (slots[4]) ST.payments = rows(slots[4]);
    if (slots[5]) ST.signups = rows(slots[5]);
    if (slots[6]) ST.requests = rows(slots[6]);
    if (slots[7]) ST.anns = rows(slots[7]);
    if (slots[8]) ST.audit = rows(slots[8]);
    if (slots[10] || slots[11] || slots[12]) ST.permsMatrix = { on: rows(slots[10]), def: rows(slots[11]), cat: rows(slots[12]) };
    if (slots[14]) ST.attendance = rows(slots[14]);
    if (slots[15]) ST.absentees = rows(slots[15]);
    if (slots[16]) ST.sales = rows(slots[16]);
    if (slots[17]) ST.payroll = rows(slots[17]);
    if (slots[18]) ST.leaderboard = rows(slots[18]);
    ST.dataReady = true;
  }

  var BOOT_KEYS = ['profiles', 'students', 'teachers', 'groups', 'payments', 'signup_requests', 'requests', 'announcements', 'audit_log', 'user_roles', 'role_permissions', 'role_permission_defaults', 'permission_catalog', 'reminders', 'attendance_by_group', 'attendance_absentees', 'sales_by_month', 'teacher_payroll'];
  var BOOT_TTL = 45000;
  var BOOT_SLOTS = window.__admBootSlots = [];
  function bootOnce() {
    var c = window.__admBootCache;
    if (c && c.data && (Date.now() - c.at) < BOOT_TTL) {
      BOOT_KEYS.forEach(function (k, i) { BOOT_SLOTS[i] = c.data[i]; });
      return Promise.resolve(true);
    }
    return sb.rpc('admin_bootstrap').then(function (r) {
      if (!r || r.error || !r.data) {
        try { (window.__admQ = window.__admQ || { q: [], fails: [] }).fails.push('bootstrap:' + String((r && r.error && (r.error.message || r.error.code)) || 'empty')); } catch (e) {}
        return false;
      }
      var d = r.data, arr = BOOT_KEYS.map(function (k) { return d[k] || []; });
      window.__admBootCache = { at: Date.now(), data: arr };
      BOOT_KEYS.forEach(function (k, i) { BOOT_SLOTS[i] = arr[i]; });
      return true;
    }, function (e) {
      try { (window.__admQ = window.__admQ || { q: [], fails: [] }).fails.push('bootstrap:' + String((e && e.message) || 'network')); } catch (x) {}
      return false;
    });
  }

  /* a failed load must never look like an empty account */
  function loadFailNotice(fails) {
    var id = 'admLoadFail', el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;inset-inline:0;top:0;z-index:9999;padding:10px 14px;text-align:center;font:600 13px/1.5 system-ui,sans-serif;background:#7a1f1f;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.3)';
      document.body.appendChild(el);
    }
    var ar = 'تعذر تحميل جزء من بيانات الداشبورد — اضغط للتحديث';
    var en = 'Part of the dashboard failed to load — tap to retry';
    el.textContent = (document.documentElement.lang === 'en' ? en : ar);
    el.onclick = function () { el.remove(); try { refresh(); } catch (e) {} };
    try { console.warn('[admin] failed queries:', fails.length, fails.slice(0, 5)); } catch (e) {}
  }

  function loadAll() {
    if (MOCK) return Promise.resolve(applyMock());
    QFAIL = [];
    try { window.__admQ = { t0: Math.round(performance.now()), session: false, q: [], fails: [] }; } catch (e) {}
    var slots = [];
    var first = [], second = [];
    LOADERS.forEach(function (f, i) { (FIRST_WAVE[i] ? first : second).push(i); });
    function wave(idxs) {
      return Promise.all(idxs.map(function (i) {
        var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
        return q(LOADERS[i]()).then(function (r) {
          slots[i] = r;
          try {
            window.__admQ.q.push({
              i: i, ms: Math.round(((window.performance && performance.now) ? performance.now() : Date.now()) - t0),
              rows: Array.isArray(r) ? r.length : (r ? 1 : 0)
            });
          } catch (e) {}
        });
      }));
    }
    /* the twenty loaders used to fire before the Supabase session settled, come back 401, and
       paint an empty dashboard with no error. Wait (briefly) for a session before asking. */
    function sessionGate() {
      var waited = 0;
      function check() {
        return sb.auth.getSession().then(function (r) {
          var has = !!(r && r.data && r.data.session);
          try { window.__admQ.session = has; window.__admQ.sessionWaitMs = waited; } catch (e) {}
          if (has || waited >= 2500) return true;
          waited += 250;
          return new Promise(function (res) { setTimeout(res, 250); }).then(check);
        }).catch(function () { return true; });
      }
      try { if (!sb || !sb.auth || !sb.auth.getSession) return Promise.resolve(true); } catch (e) { return Promise.resolve(true); }
      return check();
    }
    /* one wave, not two: the dashboard used to fetch the first seven tables, paint, then fetch the
       other thirteen and paint again, which doubled the wait for no visible gain. Every loader
       already swallows its own failure into QFAIL, so a slow or failing query cannot stop the
       paint; everything goes out together and the screen is painted once. */
    return sessionGate().then(function () {
      /* bootstrap and my_perms go out together: my_perms decides what the admin may see, so it
         cannot be deferred, but it no longer waits behind the bootstrap. teacher_leaderboard is
         reports-only and now lands after the first paint instead of blocking it. */
      return Promise.all([bootOnce(), q(LOADERS[19]())]).then(function (res) {
        if (res[0]) { slots[19] = res[1]; }
        return res[0];
      });
    }).then(function (booted) {
      /* one round trip instead of twenty: admin_bootstrap() returns every table the dashboard
         needs in a single JSON. Two RPCs (leaderboard, my_perms) still go on their own, so a
         normal load is 3 requests instead of 20. If the function is missing or refuses, we fall
         back to the old per-table wave so the page can never hang on it. */
      if (booted) {
        setTimeout(function () {
          q(LOADERS[18]()).then(function (r) { ST.leaderboard = r; try { render(); } catch (e) {} });
        }, 0);
        return Promise.resolve();
      }
      return wave(LOADERS.map(function (_, i) { return i; }));
    }).then(function () {
      try { BOOT_SLOTS.forEach(function (v, i) { if (v !== undefined) slots[i] = v; }); } catch (e) {}
      try { applyFirst(slots); } catch (e) { window.__admErr = String((e && e.message) || e); }
      ST.loaded = true;
      ST.qfail = QFAIL.length;
      /* a load that runs before the session token settles comes back all-empty; retry once
         so the portal never shows a plausible but empty dashboard */
      if (QFAIL.length && !ST.retried) { ST.retried = true; setTimeout(function () { try { refresh(); } catch (e) {} }, 1500); }
      if (!QFAIL.length) ST.retried = false;
      try { window.__admFirst = Math.round(performance.now()); } catch (e) {}
      try { applySecond(slots); } catch (e) { window.__admErr = String((e && e.message) || e); }
      ST.qfail = QFAIL.length;
      try { window.__admRest = Math.round(performance.now()); } catch (e) {}
      try { if (document.querySelector('#adPanel.on, #adModal.on')) paintBadges(); else render(); } catch (e) { window.__admErr = String((e && e.message) || e); }
      try { if (QFAIL.length) loadFailNotice(QFAIL); } catch (e) {}
      return ST;
    });
  }

  function applyMock() {
    var m = MOCK;
    ST.me = m.me; ST.students = m.students; ST.teachers = m.teachers; ST.admins = m.admins; ST.groups = m.groups;
    ST.payments = m.payments; ST.signups = m.signups; ST.requests = m.requests; ST.anns = m.anns; ST.audit = m.audit;
    ST.permsMatrix = m.permsMatrix || { on: [], def: [], cat: [] };
    ST.reminders = m.reminders || null;
    ST.attendance = m.attendance || []; ST.absentees = m.absentees || []; ST.sales = m.sales || [];
    ST.payroll = m.payroll || []; ST.leaderboard = m.leaderboard || []; ST.perms = [];
    /* preview only: ?sim=<role> shows the page as an admin with that role */
    var sim = '';
    try { sim = new URLSearchParams(location.search).get('sim') || ''; } catch (e) {}
    if (sim && sim !== 'owner') {
      var src = (m.permsMatrix && m.permsMatrix.on) || [];
      ST.perms = src.filter(function (x) { return x.role === sim; }).map(function (x) { return { permission: x.permission }; });
      ST.me = Object.assign({}, ST.me, { admin_role: sim, roles: [sim] });
    }
    ST.loaded = true;
    ST.dataReady = true;
    return ST;
  }

  function groupName(id) { var g = ST.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }
  /* Displayed name: Arabic interface keeps the stored Arabic name; English interface shows the
     English spelling the admin typed, or the automatic Latin spelling when none is stored.
     Same rule the old admin page, the teacher page and the student page use. */
  function dn(o) {
    if (!o) return '';
    var full = o.full_name || o.name || o.teacher_name || '';
    if (!full) return '';
    if (window.STEPSY_DN) return window.STEPSY_DN(full, o.name_en);
    var en = o.name_en && String(o.name_en).trim();
    if (lang() === 'en') return en || (window.STEPSY_LAT ? window.STEPSY_LAT(full) : full);
    return full;
  }
  function teacherName(id) { var x = ST.teachers.filter(function (y) { return y.id === id; })[0]; return x ? (dn(x) || x.email) : ''; }
  function studentById(id) { return ST.students.filter(function (x) { return x.id === id; })[0] || null; }
  function lastPay(sid) {
    var list = ST.payments.filter(function (p) { return p.student_id === sid; });
    return list[0] || null;
  }
  function payState(sid) { var p = lastPay(sid); return p ? (p.status || 'due') : 'due'; }

  /* ---------------- chrome helpers ---------------- */
  function toast(msg, bad) {
    if (!toastEl) { toastEl = document.getElementById('adToast'); }
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.className = 'ad-toast on' + (bad ? ' bad' : '');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.className = 'ad-toast' + (bad ? ' bad' : ''); }, 2600);
  }
  function openPanel(title, sub, body, foot) {
    var p = document.getElementById('adPanel');
    p.innerHTML = '<div class="ad-panel-h"><div><h3>' + esc(title) + '</h3>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      '<button class="ad-x" type="button" data-do="panel-close" aria-label="' + esc(t('close')) + '">×</button></div>' +
      '<div class="ad-panel-b">' + body + '</div>' +
      (foot ? '<div class="ad-panel-f">' + foot + '</div>' : '');
    document.getElementById('adScrim').classList.add('on');
    p.classList.add('on');
    document.body.style.overflow = 'hidden';
    var f = p.querySelector('input,select,textarea,button');
    if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function closePanel() {
    var p = document.getElementById('adPanel');
    if (!p) return;
    p.classList.remove('on');
    document.getElementById('adScrim').classList.remove('on');
    document.body.style.overflow = '';
    ST.panel = null;
  }
  function openModal(title, hint, body, foot) {
    var m = document.getElementById('adModal');
    document.getElementById('adModalIn').innerHTML = '<div class="ad-modal-h"><h3>' + esc(title) + '</h3>' +
      '<button class="ad-x" type="button" data-do="modal-close" aria-label="' + esc(t('close')) + '">\u00d7</button></div>' +
      (hint ? '<p class="ad-hint">' + esc(hint) + '</p>' : '') + body +
      '<div class="ad-modal-f">' + (foot || '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('close')) + '</button>') + '</div>';
    m.classList.add('on');
    var f = m.querySelector('input,select,textarea');
    if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function closeModal() { var m = document.getElementById('adModal'); if (m) m.classList.remove('on'); }
  function ask(text, yesLabel, onYes, danger) {
    openModal(t('confirm'), text, '',
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('no')) + '</button>' +
      '<button class="ad-btn ' + (danger ? 'danger' : '') + '" type="button" id="adYes">' + esc(yesLabel || t('yes')) + '</button>');
    document.getElementById('adYes').addEventListener('click', function () { closeModal(); onYes(); });
  }
  function field(label, inner, hint) {
    return '<label class="ad-field"><span>' + esc(label) + '</span>' + inner + (hint ? '<small>' + esc(hint) + '</small>' : '') + '</label>';
  }
  function tag(text, kind) { return '<span class="ad-tag ' + (kind || 'mute') + '">' + esc(text) + '</span>'; }
  function payTag(st) {
    if (st === 'paid') return tag(t('paid'), 'ok');
    if (st === 'partial') return tag(t('partial'), 'warn');
    if (st === 'pending_review') return tag(t('pay_wait'), 'info');
    return tag(t('due'), 'bad');
  }
  function empty(title, sub, icon) {
    return '<div class="ad-empty">' + ic(icon || 'inbox') + '<b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>';
  }
  function skel() { return '<div class="ad-skel" aria-hidden="true"><i></i><i></i><i></i></div>'; }
  function csv(name, head, body) {
    var rows2 = [head].concat(body);
    var text = rows2.map(function (r) { return r.map(function (c) { return '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
    var blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------------- navigation ---------------- */
  var NAV = [
    { id: 'home', k: 'nav_home', i: 'home', perm: '' },
    { id: 'students', k: 'nav_students', i: 'users', perm: 'students' },
    { id: 'teachers', k: 'nav_teachers', i: 'teach', perm: 'teachers' },
    { id: 'groups', k: 'nav_groups', i: 'grid', perm: 'groups' },
    { id: 'requests', k: 'nav_requests', i: 'inbox', perm: 'requests' },
    { id: 'money', k: 'nav_money', i: 'cash', perm: 'payments' },
    { id: 'content', k: 'nav_content', i: 'megaphone', perm: 'announcements' },
    { id: 'reports', k: 'nav_reports', i: 'chart', perm: 'reports' },
    { id: 'settings', k: 'nav_settings', i: 'cog', perm: 'roles' }
  ];
  var BOTTOM = ['home', 'students', 'requests', 'money'];

  function badgeFor(id) {
    if (id === 'requests') {
      return ST.signups.filter(function (s) { return s.status === 'new'; }).length +
        ST.requests.filter(function (r) { return r.status === 'open'; }).length;
    }
    if (id === 'money') return ST.payments.filter(function (p) { return p.status === 'pending_review'; }).length;
    return 0;
  }

  /* Section visibility. Fail-open on purpose: if the permission list is missing or
     uses prefixes this build does not know, every section stays visible, exactly
     like the page does today. The database still enforces the real rules. */
  function allow(prefix) {
    if (!prefix) return true;
    if (ST.me && ST.me.admin_role === 'owner') return true;
    if (!ST.perms || !ST.perms.length) return true;
    return ST.perms.some(function (x) {
      var k = String((x && x.permission) || x || '');
      return k === prefix || k.indexOf(prefix + '.') === 0;
    });
  }
  function visibleNav() {
    return NAV.filter(function (n) { return allow(n.perm); });
  }
  function permOf(id) {
    var n = NAV.filter(function (x) { return x.id === id; })[0];
    return n ? n.perm : '';
  }
  function ok(id) { return allow(permOf(id)); }

  function syncHdr() {
    var n = document.querySelector('.nav');
    if (n) {
      var card = n.querySelector('.nav-in') || n;
      var r = card.getBoundingClientRect();
      /* clear the bar's real bottom edge, and line up with its inner card, not the full-width wrapper */
      document.documentElement.style.setProperty('--ad-hdr', Math.round(r.bottom + 10) + 'px');
      document.documentElement.style.setProperty('--ad-inset', Math.round(r.left) + 'px');
    }
  }
  window.addEventListener('resize', syncHdr);

  function buildShell() {
    if (root) return root;
    var vis = visibleNav();
    var navHtml = vis.map(function (n) {
      return '<button type="button" data-go="' + n.id + '">' + ic(n.i) + '<span>' + esc(t(n.k)) + '</span><i class="ad-nb ad-hide"></i></button>';
    }).join('');
    var botIds = BOTTOM.filter(function (id) { return vis.some(function (n) { return n.id === id; }); });
    if (!botIds.length) botIds = ['home'];
    var botHtml = botIds.map(function (id) {
      var n = NAV.filter(function (x) { return x.id === id; })[0];
      return '<button type="button" data-go="' + id + '">' + ic(n.i) + '<span>' + esc(t(n.k)) + '</span><i class="ad-nb ad-hide"></i></button>';
    }).join('') + '<button type="button" data-do="more">' + ic('dots') + '<span>' + esc(t('more')) + '</span></button>';

    var shellHtml = '<div class="ad-app" id="adApp">' +
      '<aside class="ad-side">' +
        '<div class="ad-side-h"><span>' + esc(t('app')) + '</span></div>' +
        '<nav class="ad-nav" id="adNav" aria-label="' + esc(t('app')) + '">' + navHtml + '</nav>' +
        '<div class="ad-side-foot"><div class="ad-user" id="adUser"></div>' +
        (vis.length < NAV.length ? '<p class="ad-hint" style="margin:8px 0 0">' + esc(t('perm_limited')) + '</p>' : '') +
        '<button class="ad-btn sec sm" type="button" id="adOut" style="width:100%;margin-top:8px">' + ic('out') + '<span>' + esc(t('logout')) + '</span></button></div>' +
      '</aside>' +
      '<div class="ad-main">' +
        '<div class="ad-top">' +
          '<div class="ad-title-row"><div><h1 id="adH1"></h1><p id="adSub"></p></div><div class="ad-title-actions" id="adActs"></div></div>' +
          '<div class="ad-search">' + ic('search') + '<input id="adQ" type="search" autocomplete="off" placeholder="' + esc(t('search_ph')) + '" aria-label="' + esc(t('search_ph')) + '"><div id="adQres" style="position:relative"></div></div>' +
        '</div>' +
        '<div id="adView"></div>' +
      '</div>' +
    '</div>' +
    '<nav class="ad-bot" id="adBot" aria-label="' + esc(t('app')) + '">' + botHtml + '</nav>' +
    '<div class="ad-scrim" id="adScrim"></div>' +
    '<div class="ad-panel" id="adPanel" role="dialog" aria-modal="true"></div>' +
    '<div class="ad-modal" id="adModal" role="dialog" aria-modal="true"><div class="ad-modal-in" id="adModalIn"></div></div>' +
    '<div class="ad-toast" id="adToast" role="status" aria-live="polite"></div>' +
    '<div class="ad-sheet" id="adSheet"><div class="ad-sheet-in"><div class="ad-sheet-h"><h3>' + esc(t('all_sections')) + '</h3><button class="ad-sheet-x" type="button" data-do="sheet-close" aria-label="' + esc(t('close') || 'إغلاق') + '">\u00d7</button></div><nav class="ad-nav" id="adSheetNav">' + navHtml + '</nav></div></div>';

    var holder = document.createElement('div');
    holder.innerHTML = shellHtml;
    syncHdr();
    var main = document.querySelector('.pt-main') || document.body;
    while (holder.firstChild) main.appendChild(holder.firstChild);
    root = document.getElementById('adApp');
    /* overlays live on <body>: inside .pt-main they would sit under the fixed site header */
    ['adBot', 'adScrim', 'adPanel', 'adModal', 'adToast', 'adSheet'].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) document.body.appendChild(n);
    });
    document.body.classList.add('ad-ready');
    /* the login layout is keyed off html.lf-login and nothing took it off once the app was up,
       so login-fit.v1.css kept styling a page that is not a login page any more. Drop the
       class and the preloader with it; the app owns the page from here. */
    document.documentElement.classList.remove('lf-login');
    ['lfPre', 'lfPreSub'].forEach(function (id) { var n = document.getElementById(id); if (n && n.parentNode) n.parentNode.removeChild(n); });
    /* the old admin page is rendered by portal-live into .pt-main and can run a second pass
       after us (its own profile fetch), which replaces our markup. Keep our shell on <body>
       in its own host and hide the legacy container, then re-attach if anything removes us. */
    var host = document.getElementById('adHost');
    if (!host) { host = document.createElement('div'); host.id = 'adHost'; document.body.appendChild(host); }
    host.appendChild(root);
    var hideLegacy = function () {
      var m = document.querySelector('.pt-main');
      if (m && m.style.display !== 'none') m.style.display = 'none';
      var lv = document.getElementById('live');
      if (lv && lv.style.display !== 'none') lv.style.display = 'none';
    };
    hideLegacy();
    if (!window.__adGuard) {
      window.__adGuard = setInterval(function () {
        hideLegacy();
        if (!document.getElementById('adApp')) document.body.appendChild(root);
      }, 400);
    }

    document.getElementById('adUser').innerHTML = '<span class="ad-av">' + esc(initials(ST.me && dn(ST.me)) || 'A') + '</span>' +
      '<div><b>' + esc((ST.me && dn(ST.me)) || '') + '</b><span>' + esc((t('roles') || {})[ST.me && ST.me.admin_role] || t('admin')) + '</span></div>';

    document.getElementById('adOut').addEventListener('click', function () {
      var lo = document.getElementById('liveOut');
      if (lo) lo.click();
      else if (sb) sb.auth.signOut().then(function () { location.reload(); });
    });

    document.addEventListener('click', onClick);
    document.addEventListener('focusin', function (e) {
      if (e.target && e.target.id === 'adQ' && !e.target.value) { try { showRecent(); } catch (err) { } }
    });
    document.addEventListener('change', onChange);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closePanel(); closeSheet(); hideQ(); }
      if (e.key === '/' && ['INPUT', 'TEXTAREA'].indexOf(document.activeElement.tagName) < 0) {
        e.preventDefault(); var qq = document.getElementById('adQ'); if (qq) qq.focus();
      }
    });
    var qi = document.getElementById('adQ');
    var qt = null;
    qi.addEventListener('input', function () { clearTimeout(qt); var v = this.value.trim(); qt = setTimeout(function () { globalSearch(v); }, 160); });
    qi.addEventListener('focus', function () { if (this.value.trim()) globalSearch(this.value.trim()); });

    var start = (location.hash || '').replace(/^#\/?/, '');
    go(NAV.some(function (n) { return n.id === start; }) ? start : 'home');
    return root;
  }

  function closeSheet() { var s = document.getElementById('adSheet'); if (s) s.classList.remove('on'); }
  function hideQ() { var r = document.getElementById('adQres'); if (r) r.innerHTML = ''; }

  function go(v) {
    if (!visibleNav().some(function (n) { return n.id === v; })) v = 'home';
    ST.view = v;
    try { history.replaceState(null, '', location.pathname + location.search + (v === 'home' ? '' : '#/' + v)); } catch (e) {}
    Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-go') === v);
    });
    closePanel(); hideQ();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function paintBadges() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (b) {
      var n = badgeFor(b.getAttribute('data-go'));
      var nb = b.querySelector('.ad-nb');
      if (!nb) return;
      nb.textContent = n || '';
      nb.classList.toggle('ad-hide', !n);
    });
  }

  /* ---------------- global search ---------------- */
  function globalSearch(v) {
    var box = document.getElementById('adQres');
    if (!box) return;
    if (!v) { box.innerHTML = ''; return; }
    var needle = v.toLowerCase();
    function hit(s) { return String(s || '').toLowerCase().indexOf(needle) >= 0; }
    var allS = ok('students') ? ST.students.filter(function (s) { return hit(s.full_name) || hit(dn(s)) || hit(s.email) || hit(s.person_code) || hit(s.phone); }) : [];
    var allT = ok('teachers') ? ST.teachers.filter(function (s) { return hit(s.full_name) || hit(dn(s)) || hit(s.email) || hit(s.person_code); }) : [];
    var allG = ok('groups') ? ST.groups.filter(function (s) { return hit(s.name) || hit(s.level); }) : [];
    /* one clear match: open that person's file straight away instead of a list of one */
    if (v.length >= 2 && (allS.length + allT.length + allG.length) === 1) {
      var one = allS[0] || allT[0] || allG[0];
      box.innerHTML = '';
      var qel = document.getElementById('adQ');
      if (qel) qel.blur();
      if (allS[0]) openStudent(one.id); else if (allT[0]) openTeacher(one.id); else openGroup(one.id);
      return;
    }
    var studs = allS.slice(0, 5), teas = allT.slice(0, 4), grps = allG.slice(0, 4);
    var h = '';
    if (!studs.length && !teas.length && !grps.length) {
      h = '<div class="ad-empty" style="padding:14px"><b>' + esc(lang() === 'ar' ? 'مفيش نتايج' : 'No matches') + '</b><span>' + esc(lang() === 'ar' ? 'جرّب اسم تاني، أو إيميل، أو كود الطالب.' : 'Try another name, an email, or a student ID.') + '</span></div>';
    }
    function section(title, list, kind) {
      if (!list.length) return '';
      return '<div class="ad-sec-title" style="margin:8px 0 4px">' + esc(title) + '</div>' + list.map(function (x) {
        return '<button type="button" class="ad-row" style="width:100%;background:transparent;border:0;border-bottom:1px solid var(--line);color:var(--ink);font:inherit;text-align:start;cursor:pointer" data-do="' + kind + '-open" data-id="' + esc(x.id) + '">' +
          '<span class="ad-grow"><b>' + esc(dn(x) || x.name) + '</b> <span class="ad-m">' + esc(x.person_code || x.level || '') + '</span></span>' +
          '<span class="ad-m">' + esc(x.email || groupName(x.teacher_id) || '') + '</span></button>';
      }).join('');
    }
    h += section(t('students'), studs, 'student') + section(t('teachers'), teas, 'teacher') + section(t('groups'), grps, 'group');
    box.innerHTML = '<div class="ad-card" style="max-height:60vh;overflow:auto;padding:10px 14px">' + h + '</div>';
  }

  /* ---------------- render dispatch ---------------- */
  function render() {
    paintBadges();
    var v = ST.view, H = document.getElementById('adH1'), SUB = document.getElementById('adSub'), ACT = document.getElementById('adActs'), VW = document.getElementById('adView');
    if (!VW) return;
    if (!ST.loaded) {
      H.textContent = t('app'); SUB.textContent = ''; ACT.innerHTML = ''; VW.innerHTML = '<div class="ad-card">' + skel() + '</div>';
      return;
    }
    var out = { h: '', sub: '', acts: '', html: '' };
    if (v === 'home') out = viewHome();
    else if (v === 'students') out = viewStudents();
    else if (v === 'teachers') out = viewTeachers();
    else if (v === 'groups') out = viewGroups();
    else if (v === 'requests') out = viewRequests();
    else if (v === 'money') out = viewMoney();
    else if (v === 'content') out = viewContent();
    else if (v === 'reports') out = viewReports();
    else if (v === 'settings') out = viewSettings();
    H.textContent = out.h; SUB.textContent = out.sub || ''; ACT.innerHTML = out.acts || '';
    VW.innerHTML = out.html;
    if (ST.qfail) {
      var warn = el('<div class="ad-card" style="padding:9px 14px;font-size:12px;display:flex;gap:10px;align-items:center;justify-content:space-between"><span>' + esc(t('load_fail')) + '</span><button class="ad-btn sec sm" type="button" data-do="ad-reload">' + esc(t('reload')) + '</button></div>');
      VW.insertBefore(warn, VW.firstChild);
    }
    if (MOCK) {
      var n = el('<div class="ad-card" style="padding:9px 14px;font-size:12px;color:var(--mute)">' + esc(t('preview_note')) + '</div>');
      VW.insertBefore(n, VW.firstChild);
    }
  }

  function teachersToRate() {
    var lb = {};
    ST.leaderboard.forEach(function (x) { lb[x.teacher_id || x.id] = x; });
    return ST.teachers.filter(function (x) {
      if (x.active === false) return false;
      var r = lb[x.id];
      return !r || !Number(r.rated || r.ratings || 0);
    });
  }

  /* ---------------- home ---------------- */
  function viewHome() {
    var active = ST.students.filter(function (s) { return s.active !== false; });
    var newSignups = ST.signups.filter(function (s) { return s.status === 'new'; });
    var openReqs = ST.requests.filter(function (r) { return r.status === 'open'; });
    var receipts = ST.payments.filter(function (p) { return p.status === 'pending_review'; });
    var late = active.filter(function (s) { return payState(s.id) !== 'paid'; });
    var dueSum = late.reduce(function (a, s) { var p = lastPay(s.id); return a + Number((p && p.amount) || 0); }, 0);
    var hour = new Date().getHours();
    var greet = hour < 12 ? (lang() === 'ar' ? 'صباح الخير' : 'Good morning') : (lang() === 'ar' ? 'مساء الخير' : 'Good evening');
    var first = String((ST.me && dn(ST.me)) || '').split(' ')[0];

    var attn = [];
    if (newSignups.length && ok('requests')) attn.push({ i: 'inbox', b: t('attn_signups', { n: newSignups.length }), s: t('attn_signups_sub'), a: t('go_requests'), do: 'go', id: 'requests' });
    if (receipts.length && ok('money')) attn.push({ i: 'wallet', b: t('attn_receipts', { n: receipts.length }), s: t('attn_receipts_sub'), a: t('go_money'), do: 'go', id: 'money' });
    if (late.length && ok('students')) attn.push({ i: 'cash', b: t('attn_late', { n: late.length }), s: t('attn_late_sub'), a: t('go_students'), do: 'go', id: 'students' });
    if (openReqs.length && ok('requests')) attn.push({ i: 'bell', b: t('attn_reqs', { n: openReqs.length }), s: t('attn_reqs_sub'), a: t('go_requests'), do: 'go', id: 'requests' });
    var toRate = teachersToRate();
    if (toRate.length && ok('teachers')) attn.push({ i: 'star', b: t('attn_rate', { n: toRate.length }), s: t('attn_rate_sub'), a: t('go_rate'), do: 'go', id: 'teachers' });

    var r1 = !!ST.loaded, r2 = !!ST.dataReady;
    function num(ready, v) { return ready ? n0(v) : '—'; }
    var statDefs = [];
    if (ok('students')) statDefs.push('<button class="ad-stat" type="button" data-do="go" data-id="students"><span class="ad-k">' + ic('users') + esc(t('st_students')) + '</span><span class="ad-v ad-num">' + num(r1, active.length) + '</span><span class="ad-note">' + (r1 ? esc(t('st_students_note', { n: n0(active.length) })) : '') + '</span></button>');
    if (ok('groups')) statDefs.push('<button class="ad-stat" type="button" data-do="go" data-id="groups"><span class="ad-k">' + ic('grid') + esc(t('st_groups')) + '</span><span class="ad-v ad-num">' + num(r1, ST.groups.length) + '</span><span class="ad-note">' + (r1 ? esc(t('st_groups_note')) : '') + '</span></button>');
    if (ok('requests')) statDefs.push('<button class="ad-stat" type="button" data-do="go" data-id="requests"><span class="ad-k">' + ic('inbox') + esc(t('st_requests')) + '</span><span class="ad-v ad-num">' + num(r2, newSignups.length + openReqs.length) + '</span><span class="ad-note">' + (r2 ? esc(t('st_requests_note')) : '') + '</span>' + ((r2 && (newSignups.length + openReqs.length)) ? '<i class="ad-pin">' + (newSignups.length + openReqs.length) + '</i>' : '') + '</button>');
    if (ok('money')) statDefs.push('<button class="ad-stat" type="button" data-do="go" data-id="money"><span class="ad-k">' + ic('cash') + esc(t('st_due')) + '</span><span class="ad-v ad-num">' + (r2 ? n0(dueSum) + '<small>' + esc(lang() === 'ar' ? 'ج.م' : 'EGP') + '</small>' : '—') + '</span><span class="ad-note">' + (r2 ? esc(t('st_due_note')) : '') + '</span></button>');
    var stats = statDefs.length ? '<div class="ad-stats">' + statDefs.join('') + '</div>' : '';

    var attnHtml = !r2 ? skel() : (attn.length ? '<div class="ad-attn">' + attn.map(function (a) {
      return '<div class="ad-attn-row"><span class="ad-ic">' + ic(a.i) + '</span>' +
        '<span class="ad-tx"><b>' + esc(a.b) + '</b><span>' + esc(a.s) + '</span></span>' +
        '<button class="ad-btn sec sm" type="button" data-do="' + a.do + '" data-id="' + a.id + '">' + esc(a.a) + '</button></div>';
    }).join('') + '</div>' : empty(t('attn_none'), '', 'check'));

    var actHtml = !r2 ? skel() : (ST.audit.length ? '<div class="ad-rows">' + ST.audit.slice(0, 7).map(function (a) {
      var who = dn(ST.admins.filter(function (x) { return x.id === a.actor; })[0]) || (lang() === 'ar' ? 'النظام' : 'System');
      return '<div class="ad-row"><span class="ad-grow"><b>' + esc(who) + '</b> <span class="ad-m">' + esc(humanAction(a)) + '</span></span><span class="ad-when">' + esc(relTime(a.at)) + '</span></div>';
    }).join('') + '</div>' : empty(t('no_audit'), '', 'clock'));

    var qbtns = [];
    if (ok('students')) qbtns.push('<button class="ad-btn" type="button" data-do="add-student">' + ic('plus') + esc(t('add_student')) + '</button>');
    if (ok('teachers')) qbtns.push('<button class="ad-btn sec" type="button" data-do="add-teacher">' + esc(t('add_teacher')) + '</button>');
    if (ok('groups')) qbtns.push('<button class="ad-btn sec" type="button" data-do="add-group">' + esc(t('add_group')) + '</button>');
    if (ok('content')) qbtns.push('<button class="ad-btn sec" type="button" data-do="add-ann">' + esc(t('new_ann')) + '</button>');
    var quick = qbtns.length ? '<div class="ad-flex">' + qbtns.join('') + '</div>' : '';

    return {
      h: greet + (lang() === 'ar' ? '، ' : ', ') + (first || ''), sub: t('home_sub'), acts: '',
      html: stats +
        '<div class="ad-2col" style="margin-top:16px">' +
          '<div class="ad-card"><div class="ad-card-h"><h2>' + esc(t('attn_h')) + '</h2>' + ((r2 && attn.length) ? tag(String(attn.length), 'bad') : '') + '</div>' + attnHtml + '</div>' +
          ((allow('reports') || allow('audit')) ? '<div class="ad-card"><div class="ad-card-h"><h2>' + esc(t('activity_h')) + '</h2><button class="ad-btn sec sm ad-more" type="button" data-do="go" data-id="reports">' + esc(t('rep_audit')) + '</button></div>' + actHtml + '</div>' : '') +
        '</div>' +
        (quick ? '<div class="ad-card" style="margin-top:16px"><div class="ad-card-h"><h2>' + esc(t('quick_h')) + '</h2></div>' + quick + '</div>' : '')
    };
  }

  var ENT_AR = { 'auth.users': 'حساب', 'auth_users': 'حساب', profiles: 'حساب', students: 'طالب', teachers: 'مدرس', groups: 'مجموعة', payments: 'دفعة', signup_requests: 'تسجيل جديد', requests: 'طلب', announcements: 'إعلان', role_permissions: 'صلاحيات', user_roles: 'أدوار', teacher_ratings: 'تقييم', settings: 'إعدادات', audit_log: 'سجل' };
  var ENT_EN = { 'auth.users': 'Account', 'auth_users': 'Account', profiles: 'Account', students: 'Student', teachers: 'Teacher', groups: 'Group', payments: 'Payment', signup_requests: 'Signup', requests: 'Request', announcements: 'Announcement', role_permissions: 'Permissions', user_roles: 'Roles', teacher_ratings: 'Rating', settings: 'Settings', audit_log: 'Audit' };
  /* A readable reference for one audit row: the account or group it touched, by name, instead of
     the table name plus the first 8 characters of a uuid. Resolution uses the lists this screen
     already loaded for the reader who is looking (profiles, groups); when the id is not among them
     it falls back to the label and the short id, and nothing extra is fetched, so no reader sees a
     row they could not see before. */
  function entRef(a) {
    var e = String((a && a.entity) || ''), id = a && a.entity_id, label = entLabel(a);
    if (!id) return label;
    var pools = [];
    if (e === 'groups') pools = [ST.groups || []];
    else if (e === 'teachers') pools = [ST.teachers || []];
    else if (e === 'students') pools = [ST.students || []];
    else if (e === 'profiles' || e === 'user_roles' || e === 'role_permissions' || e === 'auth.users' || e === 'auth_users') pools = [ST.students || [], ST.teachers || [], ST.admins || []];
    var hit = null;
    pools.forEach(function (list) {
      if (hit) return;
      hit = list.filter(function (x) { return x && x.id === id; })[0] || null;
    });
    var nm = hit ? (dn(hit) || hit.full_name || hit.name || '') : '';
    return nm ? (label + ' \u00b7 ' + nm) : (label + ' \u00b7 ' + String(id).slice(0, 8));
  }

  function entLabel(a) {
    var k = String((a && a.entity) || '');
    var m = lang() === 'ar' ? ENT_AR : ENT_EN;
    return m[k] || k || '—';
  }

  function humanAction(a) {
    var m = {
      'payment.confirm': lang() === 'ar' ? 'أكّد دفعة' : 'confirmed a payment',
      'payment.record': lang() === 'ar' ? 'سجّل دفعة' : 'recorded a payment',
      'student.move': lang() === 'ar' ? 'نقل طالب' : 'moved a student',
      'student.update': lang() === 'ar' ? 'عدّل بيانات طالب' : 'updated a student',
      'signup.convert': lang() === 'ar' ? 'حوّل طلب تسجيل لحساب' : 'converted a sign-up',
      'announcement.create': lang() === 'ar' ? 'نشر إعلان' : 'posted an announcement',
      'role.update': lang() === 'ar' ? 'عدّل صلاحيات' : 'changed permissions',
      'teacher.rate': lang() === 'ar' ? 'قيّم مدرس' : 'rated a teacher'
    };
    return m[a.action] || a.action || '';
  }

  /* ---------------- students ---------------- */
  function studentFiltered() {
    var qq = (ST.f.q || '').toLowerCase();
    return ST.students.filter(function (s) {
      if (ST.f.hideInactive !== false && s.active === false && !ST.f.showInactive) return true; /* handled below */
      return true;
    }).filter(function (s) {
      if (!ST.f.showInactive && s.active === false) return false;
      if (qq && !(String(dn(s) || '').toLowerCase().indexOf(qq) >= 0 || String(s.email || '').toLowerCase().indexOf(qq) >= 0 || String(s.person_code || '').toLowerCase().indexOf(qq) >= 0)) return false;
      if (ST.f.group && s.group_id !== ST.f.group) return false;
      if (ST.f.course && courseOf(s.level) !== ST.f.course) return false;
      if (ST.f.level && String(s.level) !== String(ST.f.level)) return false;
      if (ST.f.pay && payState(s.id) !== ST.f.pay) return false;
      return true;
    });
  }

  var COURSE_SIZE = { basic: 9, advanced: 3 };
  function courseOf(no) { no = Number(no) || 0; return no >= 10 ? 'advanced' : 'basic'; }
  function courseLevelOf(no) { no = Number(no) || 0; return no >= 10 ? no - 9 : no; }
  function courseName(c) { return c === 'advanced' ? 'Advanced Conversation' : 'Basic Course'; }
  function levelText(no) { no = Number(no) || 0; if (!no) return '-'; var c = courseOf(no); return courseName(c) + ' · ' + courseLevelOf(no) + '/' + COURSE_SIZE[c]; }
  function levelOpts(from, to, sel) { var h = ''; for (var i = from; i <= to; i++) h += '<option value="' + i + '"' + (String(sel) === String(i) ? ' selected' : '') + '>' + (i > 9 ? (i - 9) + ' / 3' : i + ' / 9') + '</option>'; return h; }
  window.__adCourse = function (c) { var sel = document.getElementById('sfLevel'); if (!sel) return; sel.innerHTML = c === 'advanced' ? levelOpts(10, 12, 10) : levelOpts(1, 9, 1); };
  window.__adCourseNS = function (c) { var sel = document.getElementById('nsLevel'); if (!sel) return; sel.innerHTML = c === 'advanced' ? levelOpts(10, 12, 10) : levelOpts(1, 9, 1); };

  function viewStudents() {
    var list = studentFiltered();
    var levels = [];
    for (var i = 1; i <= 12; i++) levels.push(i);
    var selIds = Object.keys(ST.sel || {});
    var bulkBar = selIds.length ? '<div class="ad-bulk">' +
      '<b>' + esc(t('bulk_sel', { n: selIds.length })) + '</b>' +
      '<select id="bulkGroup"><option value="">' + esc(t('bulk_group')) + '</option>' + ST.groups.map(function (g) {
        return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>';
      }).join('') + '</select>' +
      '<select id="bulkLevel"><option value="">' + esc(t('bulk_level')) + '</option>' + levels.map(function (l) {
        return '<option value="' + l + '">' + l + '</option>';
      }).join('') + '</select>' +
      '<button class="ad-btn sm" type="button" data-do="bulk-apply">' + esc(t('bulk_apply')) + '</button>' +
      '<button class="ad-btn sec sm" type="button" data-do="bulk-clear">' + esc(t('bulk_clear')) + '</button>' +
      '</div>' : '';
    var filters = '<div class="ad-filters">' +
      '<input id="adStuQ" type="search" placeholder="' + esc(t('search_students')) + '" value="' + esc(ST.f.q || '') + '" style="flex:1 1 220px">' +
      '<select data-f="course"><option value="">' + esc(t('f_course')) + '</option>' + ['basic', 'advanced'].map(function (c) {
        return '<option value="' + c + '"' + (ST.f.course === c ? ' selected' : '') + '>' + courseName(c) + '</option>';
      }).join('') + '</select>' +
      '<select data-f="level" dir="ltr" style="text-align:right"><option value="">' + esc(t('f_level')) + '</option>' + levels.filter(function (l) { return !ST.f.course || courseOf(l) === ST.f.course; }).map(function (l) {
        return '<option value="' + l + '"' + (String(ST.f.level) === String(l) ? ' selected' : '') + '>' + levelText(l) + '</option>';
      }).join('') + '</select>' +
      '<select data-f="group"><option value="">' + esc(t('f_group')) + '</option>' + ST.groups.map(function (g) {
        return '<option value="' + esc(g.id) + '"' + (ST.f.group === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>';
      }).join('') + '</select>' +
      '<select data-f="pay"><option value="">' + esc(t('f_pay')) + '</option>' +
        ['paid', 'partial', 'due'].map(function (p) { return '<option value="' + p + '"' + (ST.f.pay === p ? ' selected' : '') + '>' + esc(t(p)) + '</option>'; }).join('') +
      '</select>' +
      '<label class="ad-flex" style="gap:6px;font-size:12.5px;color:var(--mute)"><input type="checkbox" data-f="showInactive"' + (ST.f.showInactive ? ' checked' : '') + '> ' + esc(t('show_inactive')) + '</label>' +
      '</div>';

    var head = '<tr><th class="ad-selcol"><input type="checkbox" data-do="stu-sel-all" aria-label="' + esc(t('bulk_sel', { n: '' })) + '"></th><th>' + esc(t('th_student')) + '</th><th>' + esc(t('th_group')) + '</th><th>' + esc(t('th_level')) + '</th><th>' + esc(t('th_progress')) + '</th><th>' + esc(t('th_pay')) + '</th><th class="ad-act"></th></tr>';
    var body = list.map(function (s) {
      var st = payState(s.id);
      return '<tr data-do="student-open" data-id="' + esc(s.id) + '">' +
        '<td class="ad-selcol"><input type="checkbox" data-do="stu-sel" data-id="' + esc(s.id) + '"' + (ST.sel && ST.sel[s.id] ? ' checked' : '') + ' aria-label="' + esc(dn(s)) + '"></td>' +
        '<td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub">' + esc(s.person_code || '') + (s.email ? ' · ' + esc(s.email) : '') + (s.active === false ? ' · ' + esc(t('archived')) : '') + '</span></td>' +
        '<td>' + esc(groupName(s.group_id) || '—') + '</td>' +
        '<td>' + esc(levelText(s.level)) + '</td>' +
        '<td><span class="ad-progress"><i style="width:' + Math.max(0, Math.min(100, s.progress || 0)) + '%"></i></span> <span class="ad-m ad-num">' + (s.progress || 0) + '%</span></td>' +
        '<td>' + payTag(st) + '</td>' +
        '<td class="ad-act"><button class="ad-btn sec sm" type="button" data-do="student-open" data-id="' + esc(s.id) + '">' + esc(t('open')) + '</button></td></tr>';
    }).join('');

    var cards = list.map(function (s) {
      var st = payState(s.id);
      return '<div class="ad-mcard" data-do="student-open" data-id="' + esc(s.id) + '">' +
        '<div class="ad-mcard-top"><input type="checkbox" data-do="stu-sel" data-id="' + esc(s.id) + '"' + (ST.sel && ST.sel[s.id] ? ' checked' : '') + ' aria-label="' + esc(dn(s)) + '"><b>' + esc(dn(s)) + '</b><span class="ad-spacer"></span>' + payTag(st) + '</div>' +
        '<div class="ad-kv"><span>' + esc(t('code')) + ': <b class="ad-ltr">' + esc(s.person_code || '—') + '</b></span>' +
        '<span>' + esc(t('group')) + ': <b>' + esc(groupName(s.group_id) || '—') + '</b></span>' +
        '<span>' + esc(t('level')) + ': <b>' + esc(levelText(s.level)) + '</b></span></div></div>';
    }).join('');

    var bodyHtml = list.length
      ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
        '<div class="ad-cards-mobile">' + cards + '</div>'
      : empty(ST.f.q || ST.f.group || ST.f.level || ST.f.pay ? t('empty_students') : t('no_students'), ST.f.q || ST.f.group || ST.f.level || ST.f.pay ? t('empty_students_sub') : t('no_students_sub'), 'users');

    return {
      h: t('nav_students'), sub: t('students_sub', { n: n0(ST.students.filter(function (s) { return s.active !== false; }).length) }),
      acts: '<button class="ad-btn" type="button" data-do="add-student">' + ic('plus') + esc(t('add_student')) + '</button>' +
        '<button class="ad-btn sec" type="button" data-do="students-csv">' + esc(t('export_csv')) + '</button>',
      html: '<div class="ad-card">' + bulkBar + filters + bodyHtml + '</div>'
    };
  }

  function bulkApply() {
    var ids = Object.keys(ST.sel || {});
    if (!ids.length) return;
    var gid = (document.getElementById('bulkGroup') || {}).value || '';
    var lvl = (document.getElementById('bulkLevel') || {}).value || '';
    if (!gid && !lvl) { toast(t('bulk_pick'), true); return; }
    if (MOCK) { toast(t('saved')); ST.sel = {}; render(); return; }
    var jobs = ids.map(function (id) {
      var s = studentById(id) || {};
      if (gid && gid !== s.group_id) {
        return sb.rpc('admin_move_student', { uid: id, new_group: gid, reason: t('bulk_reason') });
      }
      return Promise.resolve();
    });
    Promise.all(jobs).then(function () {
      if (!lvl) { toast(t('saved')); ST.sel = {}; refresh(); return null; }
      return Promise.all(ids.map(function (id) {
        var s = studentById(id) || {};
        return sb.rpc('admin_update_student', { uid: id, p_level: Number(lvl), p_group: gid || s.group_id || null });
      })).then(function () { toast(t('saved')); ST.sel = {}; refresh(); });
    }, function () { toast(t('error'), true); });
  }

  function recentIds() {
    try { return JSON.parse(localStorage.getItem('stepsy-recent') || '[]') || []; } catch (e) { return []; }
  }
  function pushRecent(id) {
    try {
      var a = recentIds().filter(function (x) { return x !== id; });
      a.unshift(id);
      localStorage.setItem('stepsy-recent', JSON.stringify(a.slice(0, 5)));
    } catch (e) { }
  }
  /* the search box offers the last five student files he opened, so a repeat visit is one tap */
  function showRecent() {
    var box = document.getElementById('adQres');
    if (!box) return;
    var list = recentIds().map(function (id) { return studentById(id); }).filter(Boolean);
    if (!list.length) return;
    box.innerHTML = '<div class="ad-sec-title" style="margin:8px 0 4px">' + esc(t('recent_h')) + '</div>' +
      list.map(function (x) {
        return '<button type="button" class="ad-row" style="width:100%;background:transparent;border:0;border-bottom:1px solid var(--line);color:var(--ink);font:inherit;text-align:inherit" data-do="student-open" data-id="' + esc(x.id) + '">' +
          '<span class="ad-grow"><b>' + esc(dn(x)) + '</b> <span class="ad-m ad-ltr">' + esc(x.person_code || '') + '</span></span>' +
          '<span class="ad-m">' + esc(groupName(x.group_id) || '') + '</span></button>';
      }).join('');
  }

  /* Arabic -> Latin suggestion for the English name. It is only a suggestion:
     the student (or the admin) edits it, and the stored name_en always wins. */
  var TR_AR = { 'ء': '', 'آ': 'a', 'أ': 'a', 'إ': 'e', 'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'g', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ى': 'a', 'ة': 'a', 'ؤ': 'o', 'ئ': 'e', 'ٱ': 'a' };
  function trAr(txt) {
    var out = String(txt || '').split('').map(function (ch) { return TR_AR[ch] !== undefined ? TR_AR[ch] : ch; }).join('');
    out = out.replace(/\s+/g, ' ').trim();
    return out.split(' ').map(function (w) { return w ? w.charAt(0).toUpperCase() + w.slice(1) : w; }).join(' ');
  }

  function openStudent(id) {
    pushRecent(id);
    var s = studentById(id);
    if (!s) return;
    ST.panel = { kind: 'student', id: id };
    /* one next-action row: the single thing to do about this student right now */
    var myDue = ST.payments.filter(function (p) { return p.student_id === id && (p.status === 'due' || p.status === 'partial'); });
    var myWait = ST.payments.filter(function (p) { return p.student_id === id && p.status === 'pending_review'; });
    var dueSum = myDue.reduce(function (a, b) { return a + Number(b.amount || 0); }, 0);
    var naRow;
    if (myDue.length) {
      naRow = '<div class="ad-row ad-next ad-owes-row"><span class="ad-grow"><b>' + esc(t('na_owes', { m: money(dueSum) })) + '</b>' +
        (myDue[0].due_on ? ' <span class="ad-m">' + esc(t('th_due')) + ': ' + esc(fmtDate(myDue[0].due_on) || '') + '</span>' : '') + '</span>' +
        (s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(myDue[0].id) + '">' + esc(t('remind')) + '</button>' : '') +
        '<button class="ad-btn sm" type="button" data-do="pay-mark-paid" data-id="' + esc(myDue[0].id) + '">' + esc(t('mark_paid')) + '</button></div>';
    } else if (myWait.length) {
      naRow = '<div class="ad-row ad-next ad-owes-row"><span class="ad-grow"><b>' + esc(t('na_wait')) + '</b></span>' +
        '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(myWait[0].id) + '">' + esc(t('confirm_pay')) + '</button></div>';
    } else {
      naRow = '<div class="ad-row ad-next ad-owes-row"><span class="ad-grow"><b>' + esc(t('na_ok')) + '</b></span></div>';
    }
    var nextAction = '<div class="ad-sec-title">' + esc(t('next_action')) + '</div><div class="ad-rows">' + naRow + '</div>';
    var pays = ST.payments.filter(function (p) { return p.student_id === id; }).slice(0, 5);
    var payRows = pays.length ? '<div class="ad-rows">' + pays.map(function (p) {
      return '<div class="ad-row"><span class="ad-grow"><b class="ad-ltr">' + esc(p.period || '') + '</b> <span class="ad-m">· ' + esc(money(p.amount || 0)) + '</span></span>' + payTag(p.status) + '</div>';
    }).join('') + '</div>' : '<p class="ad-hint">' + esc(t('no_payments')) + '</p>';

    var body = nextAction +
      '<div class="ad-sec-title">' + esc(t('basics')) + '</div>' +
      field(t('name'), '<input id="sfName" value="' + esc(dn(s)) + '">') +
      field(t('name_en'), '<input id="sfNameEn" dir="ltr" value="' + esc(s.name_en || trAr(dn(s))) + '"><div class="ad-hint" style="margin:6px 0 0">' + esc(t('name_en_hint')) + '</div>') +
      '<div class="ad-field-row">' +
        field(t('phone'), '<input id="sfPhone" dir="ltr" value="' + esc(s.phone || '') + '">') +
        field(t('code'), '<input value="' + esc(s.person_code || '') + '" disabled>') +
      '</div>' +
      field(t('email'), '<input dir="ltr" value="' + esc(s.email || '') + '" disabled>') +
      '<div class="ad-sec-title">' + esc(t('group_level')) + '</div>' +
      '<div class="ad-field-row">' +
        field(t('group'), '<select id="sfGroup"><option value="">' + esc(t('none')) + '</option>' + ST.groups.map(function (g) {
          return '<option value="' + esc(g.id) + '"' + (s.group_id === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>';
        }).join('') + '</select>') +
        field(t('course'), '<select id="sfCourse" onchange="__adCourse(this.value)">' + ['basic', 'advanced'].map(function (c) {
          return '<option value="' + c + '"' + (courseOf(s.level) === c ? ' selected' : '') + '>' + courseName(c) + '</option>';
        }).join('') + '</select>') +
        field(t('level'), '<select id="sfLevel" dir="ltr" style="text-align:right">' + (courseOf(s.level) === 'advanced' ? levelOpts(10, 12, s.level) : levelOpts(1, 9, s.level)) + '</select>') +
      '</div>' +
      field(t('reason'), '<input id="sfReason" placeholder="' + esc(t('optional')) + '">', lang() === 'ar' ? 'بيتسجل مع نقل الطالب في سجل التعديلات.' : 'Recorded with the move in the audit log.') +
      '<div class="ad-sec-title">' + esc(t('last_payments')) + '</div>' + payRows +
      '<div class="ad-sec-title">' + esc(t('actions')) + '</div>' +
      '<div class="ad-flex">' +
        '<button class="ad-btn sec sm" type="button" data-do="student-reset" data-id="' + esc(id) + '">' + esc(t('reset_link')) + '</button>' +
        '<button class="ad-btn ' + (s.active === false ? '' : 'danger') + ' sm" type="button" data-do="student-active" data-id="' + esc(id) + '">' + esc(s.active === false ? t('activate') : t('suspend')) + '</button>' +
      '</div>';

    var foot = '<button class="ad-btn sec" type="button" data-do="panel-close">' + esc(t('close')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="student-save" data-id="' + esc(id) + '">' + esc(t('save_changes')) + '</button>';

    openPanel(t('panel_student'), (dn(s) || '') + (s.person_code ? ' · ' + s.person_code : ''), body, foot);
  }

  /* ---------------- teachers ---------------- */
  function viewTeachers() {
    var list = ST.teachers;
    var lb = {};
    ST.leaderboard.forEach(function (x) { lb[x.teacher_id || x.id] = x; });
    var rows2 = list.map(function (x) {
      var r = lb[x.id] || {};
      var sessions = r.sessions || r.sessions_held || 0;
      var rating = r.avg || r.rating || 0;
      return '<tr data-do="teacher-open" data-id="' + esc(x.id) + '">' +
        '<td><span class="ad-name">' + esc(dn(x)) + '</span><span class="ad-sub">' + esc(x.person_code || '') + (x.phone ? ' · ' + esc(x.phone) : '') + '</span></td>' +
        '<td class="ad-ltr ad-num">' + esc(money(x.rate || 0)) + '</td>' +
        '<td class="ad-num">' + n0(sessions) + '</td>' +
        '<td>' + (Number(rating) ? '<span class="ad-flex">' + ic('star') + '<b class="ad-num">' + Number(rating).toFixed(1) + '</b></span>' : '<span class="ad-m">—</span>') + '</td>' +
        '<td>' + (x.active === false ? tag(lang() === 'ar' ? 'موقوف' : 'Suspended', 'bad') : tag(lang() === 'ar' ? 'شغال' : 'Active', 'ok')) + '</td>' +
        '<td class="ad-act"><button class="ad-btn sec sm" type="button" data-do="teacher-rate" data-id="' + esc(x.id) + '">' + esc(t('rate')) + '</button></td></tr>';
    }).join('');
    var cards = list.map(function (x) {
      var r = lb[x.id] || {};
      return '<div class="ad-mcard" data-do="teacher-open" data-id="' + esc(x.id) + '">' +
        '<div class="ad-mcard-top"><b>' + esc(dn(x)) + '</b><span class="ad-spacer"></span>' + (x.active === false ? tag(lang() === 'ar' ? 'موقوف' : 'Suspended', 'bad') : tag(lang() === 'ar' ? 'شغال' : 'Active', 'ok')) + '</div>' +
        '<div class="ad-kv"><span>' + esc(t('th_rate')) + ': <b class="ad-ltr">' + esc(money(x.rate || 0)) + '</b></span>' +
        '<span>' + esc(t('th_sessions')) + ': <b>' + n0(r.sessions || 0) + '</b></span></div></div>';
    }).join('');

    return {
      h: t('nav_teachers'), sub: t('teachers_sub', { n: n0(list.length) }),
      acts: '<button class="ad-btn" type="button" data-do="add-teacher">' + ic('plus') + esc(t('add_teacher')) + '</button>',
      html: '<div class="ad-card">' + (list.length
        ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('th_teacher')) + '</th><th>' + esc(t('th_rate')) + '</th><th>' + esc(t('th_sessions')) + '</th><th>' + esc(t('th_rating')) + '</th><th>' + esc(t('status')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + rows2 + '</tbody></table></div>' +
          '<div class="ad-cards-mobile">' + cards + '</div>'
        : empty(t('empty_teachers'), t('empty_teachers_sub'), 'teach')) + '</div>'
    };
  }

  function openTeacher(id) {
    var x = ST.teachers.filter(function (y) { return y.id === id; })[0];
    if (!x) return;
    ST.panel = { kind: 'teacher', id: id };
    var body = '<div class="ad-sec-title">' + esc(t('basics')) + '</div>' +
      field(t('name'), '<input id="tfName" value="' + esc(dn(x)) + '">') +
      '<div class="ad-field-row">' + field(t('phone'), '<input id="tfPhone" dir="ltr" value="' + esc(x.phone || '') + '">') +
      field(t('th_rate'), '<input id="tfRate" type="number" min="0" step="10" dir="ltr" value="' + esc(String(x.rate || 0)) + '">') + '</div>' +
      field(t('email'), '<input dir="ltr" value="' + esc(x.email || '') + '" disabled>') +
      '<div class="ad-sec-title">' + esc(t('actions')) + '</div>' +
      '<div class="ad-flex">' +
        '<button class="ad-btn sec sm" type="button" data-do="teacher-rate" data-id="' + esc(id) + '">' + esc(t('rate')) + '</button>' +
        '<button class="ad-btn sec sm" type="button" data-do="teacher-reset" data-id="' + esc(id) + '">' + esc(t('reset_link')) + '</button>' +
        '<button class="ad-btn ' + (x.active === false ? '' : 'danger') + ' sm" type="button" data-do="teacher-active" data-id="' + esc(id) + '">' + esc(x.active === false ? t('activate_t') : t('suspend_t')) + '</button>' +
      '</div>';
    openPanel(t('nav_teachers'), dn(x) || '', body,
      '<button class="ad-btn sec" type="button" data-do="panel-close">' + esc(t('close')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="teacher-save" data-id="' + esc(id) + '">' + esc(t('save')) + '</button>');
  }

  function rateModal(id) {
    var x = ST.teachers.filter(function (y) { return y.id === id; })[0];
    if (!x) return;
    function stars(name, label) {
      var opts = [1, 2, 3, 4, 5].map(function (n) {
        return '<label style="display:inline-flex;align-items:center;gap:4px;margin-inline-end:10px;font-size:13px"><input type="radio" name="' + name + '" value="' + n + '"' + (n === 5 ? ' checked' : '') + '> ' + n + '</label>';
      }).join('');
      return '<div class="ad-field"><span>' + esc(label) + '</span><div>' + opts + '</div></div>';
    }
    openModal(t('rate_title', { n: dn(x) }), t('rate_hint'),
      stars('r_att', t('rate_att')) + stars('r_teach', t('rate_teach')) + stars('r_comm', t('rate_comm')) +
      field(t('rate_note'), '<input id="rNote">'),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="teacher-rate-save" data-id="' + esc(id) + '">' + esc(t('save')) + '</button>');
  }

  /* ---------------- groups ---------------- */
  function viewGroups() {
    var cards = ST.groups.map(function (g) {
      var n = ST.students.filter(function (s) { return s.group_id === g.id && s.active !== false; }).length;
      return '<button class="ad-gcard" type="button" data-do="group-open" data-id="' + esc(g.id) + '">' +
        '<div class="ad-flex"><b>' + esc(g.name) + '</b><span class="ad-spacer"></span>' + tag(g.level || '—', 'info') + '</div>' +
        '<span class="ad-m">' + esc(teacherName(g.teacher_id) || t('none')) + ' · ' + esc(t('g_students', { n: n })) + '</span>' +
        '<span class="ad-m">' + esc(schedText(g.schedule) || '—') + '</span>' +
        (g.join_url ? '<span class="ad-tag ok" style="align-self:flex-start">' + esc(t('g_link')) + '</span>' : '') +
        '</button>';
    }).join('');

    return {
      h: t('nav_groups'), sub: t('groups_sub', { n: n0(ST.groups.length) }),
      acts: '<button class="ad-btn" type="button" data-do="add-group">' + ic('plus') + esc(t('add_group')) + '</button>',
      html: '<div class="ad-card">' + (ST.groups.length ? '<div class="ad-gcards">' + cards + '</div>' : empty(t('no_groups'), t('no_groups_sub'), 'grid')) + '</div>'
    };
  }

  function openGroup(id) {
    var g = ST.groups.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    ST.panel = { kind: 'group', id: id };
    var roster = ST.students.filter(function (s) { return s.group_id === id; });
    var body = field(t('name'), '<input id="gfName" dir="ltr" value="' + esc(g.name || '') + '">') +
      '<div class="ad-field-row">' +
        field(t('level'), '<input id="gfLevel" dir="ltr" value="' + esc(g.level || '') + '">') +
        field(t('teacher'), '<select id="gfTeacher"><option value="">' + esc(t('none')) + '</option>' + ST.teachers.map(function (x) {
          return '<option value="' + esc(x.id) + '"' + (g.teacher_id === x.id ? ' selected' : '') + '>' + esc(dn(x)) + '</option>';
        }).join('') + '</select>') +
      '</div>' +
      field(t('g_schedule'), '<input id="gfSched" value="' + esc(g.schedule || '') + '">', lang() === 'ar' ? 'مثال: السبت والتلات 6م' : 'e.g. Sat & Tue 6pm') +
      field(t('zoom_link'), '<input id="gfLink" dir="ltr" type="url" placeholder="https://zoom.us/j/..." value="' + esc(g.join_url || '') + '">') +
      '<div class="ad-sec-title">' + esc(t('roster')) + ' (' + roster.length + ')</div>' +
      (roster.length ? '<div class="ad-rows">' + roster.map(function (s) {
        return '<div class="ad-row"><span class="ad-grow">' + esc(dn(s)) + '</span><span class="ad-m ad-ltr">' + esc(s.person_code || '') + '</span></div>';
      }).join('') + '</div>' : '<p class="ad-hint">' + esc(t('no_students')) + '</p>');

    openPanel(t('edit_group'), g.name, body,
      '<button class="ad-btn sec" type="button" data-do="group-gen" data-id="' + esc(id) + '">' + esc(t('gen_month')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="group-save" data-id="' + esc(id) + '">' + esc(t('save')) + '</button>');
  }

  /* ---------------- requests ---------------- */
  function viewRequests() {
    var nNew = ST.signups.filter(function (s) { return s.status === 'new'; }).length;
    var nOpen = ST.requests.filter(function (r) { return r.status === 'open'; }).length;
    var tab = ST.f.rtab || (nNew ? 'signups' : (nOpen ? 'reqs' : 'signups'));
    var seg = '<div class="ad-seg" style="margin-bottom:12px">' +
      '<button type="button" data-f="rtab" data-v="signups" class="' + (tab === 'signups' ? 'on' : '') + '">' + esc(t('tab_signups')) + ' ' + (nNew ? '(' + nNew + ')' : '') + '</button>' +
      '<button type="button" data-f="rtab" data-v="reqs" class="' + (tab === 'reqs' ? 'on' : '') + '">' + esc(t('tab_student_reqs')) + ' ' + (nOpen ? '(' + nOpen + ')' : '') + '</button>' +
      '</div>';

    if (tab === 'signups') {
      var list = ST.signups;
      var rows2 = list.map(function (s) {
        var wa = String(s.whatsapp || '').replace(/[^0-9]/g, '');
        var st = s.status || 'new';
        return '<tr data-do="signup-open" data-id="' + esc(s.id) + '">' +
          '<td><span class="ad-name">' + esc(s.name || '') + '</span><span class="ad-sub">' + esc(s.city || '') + '</span></td>' +
          '<td class="ad-ltr">' + esc(s.whatsapp || '') + '</td>' +
          '<td>' + esc(s.test_level || '—') + '</td>' +
          '<td>' + tag(t('st_' + st) || st, st === 'new' ? 'info' : (st === 'converted' ? 'ok' : (st === 'rejected' ? 'bad' : 'mute'))) + '</td>' +
          '<td class="ad-m">' + esc(fmtDate(s.created_at)) + '</td>' +
          '<td class="ad-act">' +
            (wa ? '<a class="ad-btn sec sm" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + esc(t('wa')) + '</a>' : '') +
            (s.converted_user_id ? tag(t('st_converted'), 'ok') : '<button class="ad-btn sm" type="button" data-do="signup-convert" data-id="' + esc(s.id) + '">' + esc(t('convert')) + '</button>') +
          '</td></tr>';
      }).join('');
      var cards = list.map(function (s) {
        return '<div class="ad-mcard" data-do="signup-open" data-id="' + esc(s.id) + '">' +
          '<div class="ad-mcard-top"><b>' + esc(s.name || '') + '</b><span class="ad-spacer"></span>' + tag(t('st_' + (s.status || 'new')), 'info') + '</div>' +
          '<div class="ad-kv"><span class="ad-ltr">' + esc(s.whatsapp || '') + '</span><span>' + esc(s.city || '') + '</span><span>' + esc(s.test_level || '') + '</span></div></div>';
      }).join('');
      return {
        h: t('nav_requests'), sub: t('requests_sub'), acts: '',
        html: '<div class="ad-card">' + seg + (list.length
          ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('name')) + '</th><th>' + esc(t('phone')) + '</th><th>' + esc(t('th_test')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(t('date')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + rows2 + '</tbody></table></div><div class="ad-cards-mobile">' + cards + '</div>'
          : (!ST.loaded ? empty(t('loading'), '', 'inbox') : empty(t('signup_none'), t('signup_none_sub'), 'inbox'))) + '</div>'
      };
    }

    var reqs = ST.requests;
    var rrows = reqs.map(function (r) {
      var s = studentById(r.student_id) || {};
      return '<tr data-do="req-open" data-id="' + esc(r.id) + '">' +
        '<td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub">' + esc(s.person_code || '') + '</span></td>' +
        '<td>' + esc(r.type || '') + '</td>' +
        '<td class="ad-m">' + esc(String(r.body || '').slice(0, 60)) + '</td>' +
        '<td class="ad-m">' + esc(fmtDate(r.created_at)) + '</td>' +
        '<td>' + tag(t('st_' + (r.status || 'open')) || r.status, r.status === 'open' ? 'warn' : 'ok') + '</td>' +
        '<td class="ad-act">' + (r.status === 'open'
          ? '<button class="ad-btn sm" type="button" data-do="req-done" data-id="' + esc(r.id) + '">' + esc(t('mark_done')) + '</button>' +
            '<button class="ad-btn sec sm" type="button" data-do="req-reject" data-id="' + esc(r.id) + '">' + esc(t('reject')) + '</button>'
          : '') + '</td></tr>';
    }).join('');
    var rcards = reqs.map(function (r) {
      var s = studentById(r.student_id) || {};
      var st = r.status || 'open';
      return '<div class="ad-mcard" data-do="req-open" data-id="' + esc(r.id) + '">' +
        '<div class="ad-mcard-top"><b>' + esc(dn(s) || '—') + '</b><span class="ad-spacer"></span>' + tag(t('st_' + st) || st, st === 'open' ? 'warn' : 'ok') + '</div>' +
        '<div class="ad-kv"><span>' + esc(r.type || '') + '</span><span class="ad-ltr">' + esc(fmtDate(r.created_at)) + '</span></div>' +
        (r.body ? '<div class="ad-hint" style="margin:6px 0 0">' + esc(String(r.body).slice(0, 90)) + '</div>' : '') +
        '</div>';
    }).join('');
    return {
      h: t('nav_requests'), sub: t('requests_sub'), acts: '',
      html: '<div class="ad-card">' + seg + (reqs.length
        ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('student')) + '</th><th>' + esc(t('th_type')) + '</th><th>' + esc(t('th_body')) + '</th><th>' + esc(t('date')) + '</th><th>' + esc(t('status')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + rrows + '</tbody></table></div><div class="ad-cards-mobile">' + rcards + '</div>'
        : empty(t('req_none'), t('req_none_sub'), 'bell')) + '</div>'
    };
  }

  /* ---------------- money ---------------- */
  function payFiltered() {
    return ST.payments.filter(function (p) {
      if (ST.f.pstat && p.status !== ST.f.pstat) return false;
      if (ST.f.period && String(p.period || '').indexOf(ST.f.period) !== 0) return false;
      return true;
    });
  }

  function viewMoney() {
    var tab = ST.f.mtab || 'payments';
    var seg = '<div class="ad-seg" style="margin-bottom:12px">' +
      '<button type="button" data-f="mtab" data-v="payments" class="' + (tab === 'payments' ? 'on' : '') + '">' + esc(t('tab_payments')) + '</button>' +
      '<button type="button" data-f="mtab" data-v="payroll" class="' + (tab === 'payroll' ? 'on' : '') + '">' + esc(t('tab_payroll')) + '</button>' +
      '<button type="button" data-f="mtab" data-v="receipts" class="' + (tab === 'receipts' ? 'on' : '') + '">' + esc(t('tab_receipts')) + '</button>' +
      '</div>';

    if (tab === 'receipts') return viewReceipts(seg);

    if (tab === 'payroll') {
      var pr = ST.payroll;
      var prow = pr.map(function (x, i) {
        return '<tr><td>' + esc(x.month || '') + '</td><td>' + esc(x.teacher_name || teacherName(x.teacher_id) || '') + '</td>' +
          '<td class="ad-num">' + n0(x.sessions_held || 0) + '</td><td class="ad-ltr ad-num">' + esc(money(x.rate || 0)) + '</td>' +
          '<td class="ad-ltr ad-num"><b>' + esc(money(x.due || 0)) + '</b></td>' +
          '<td class="ad-act">' + (x.paid ? tag(t('payroll_paid'), 'ok') : '<button class="ad-btn sm" type="button" data-do="payroll-pay" data-id="' + i + '">' + esc(t('pay_teacher')) + '</button>') + '</td></tr>';
      }).join('');
      var prcards = pr.map(function (x, i) {
        return '<div class="ad-mcard"><div class="ad-mcard-top"><b>' + esc(x.teacher_name || teacherName(x.teacher_id) || '') + '</b><span class="ad-spacer"></span>' + (x.paid ? tag(t('payroll_paid'), 'ok') : '') + '</div>' +
          '<div class="ad-kv" style="margin-top:4px"><span class="ad-ltr">' + esc(x.month || '') + '</span><span>' + esc(n0(x.sessions_held || 0)) + ' ' + esc(t('th_sessions_n')) + '</span><span class="ad-ltr">' + esc(money(x.due || 0)) + '</span></div>' +
          (x.paid ? '' : '<div class="ad-mcard-acts"><button class="ad-btn sm" type="button" data-do="payroll-pay" data-id="' + i + '">' + esc(t('pay_teacher')) + '</button></div>') + '</div>';
      }).join('');
      return {
        h: t('nav_money'), sub: t('money_sub'), acts: '',
        html: '<div class="ad-card">' + seg + '<p class="ad-hint">' + esc(t('payroll_note')) + '</p>' +
          (pr.length ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('th_month')) + '</th><th>' + esc(t('th_teacher')) + '</th><th>' + esc(t('th_sessions_n')) + '</th><th>' + esc(t('th_rate')) + '</th><th>' + esc(t('th_due_amt')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + prow + '</tbody></table></div><div class="ad-cards-mobile">' + prcards + '</div>'
            : empty(t('payroll_none'), '', 'wallet')) + '</div>'
      };
    }

    var all = ST.payments;
    var nPaid = all.filter(function (p) { return p.status === 'paid'; }).length;
    var nPart = all.filter(function (p) { return p.status === 'partial'; }).length;
    var nDue = all.filter(function (p) { return p.status === 'due'; }).length;
    var nWait = all.filter(function (p) { return p.status === 'pending_review'; }).length;
    var tiles = '<div class="ad-stats">' +
      ['paid', 'partial', 'due', 'pending_review'].map(function (k) {
        var n = k === 'paid' ? nPaid : (k === 'partial' ? nPart : (k === 'due' ? nDue : nWait));
        var label = k === 'pending_review' ? t('pay_wait') : t(k);
        return '<button class="ad-stat" type="button" data-f="pstat" data-v="' + (ST.f.pstat === k ? '' : k) + '">' +
          '<span class="ad-k">' + esc(label) + '</span><span class="ad-v ad-num">' + n0(n) + '</span>' +
          (ST.f.pstat === k ? '<span class="ad-note">' + esc(lang() === 'ar' ? 'الفلتر شغال — اضغط تشيله' : 'Filter on — tap to clear') + '</span>' : '') + '</button>';
      }).join('') + '</div>';

    var waitList = all.filter(function (p) { return p.status === 'pending_review'; });
    var waitCard = waitList.length ? '<div class="ad-card" style="margin-top:14px"><div class="ad-card-h"><h2>' + esc(t('pay_wait')) + '</h2>' + tag(String(waitList.length), 'info') + '</div><div class="ad-rows">' +
      waitList.map(function (p) {
        var s = studentById(p.student_id) || {};
        return '<div class="ad-row"><span class="ad-grow"><b>' + esc(dn(s)) + '</b> <span class="ad-m ad-ltr">' + esc(p.period || '') + ' · ' + esc(money(p.amount || 0)) + '</span></span>' +
          '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' +
          '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button></div>';
      }).join('') + '</div></div>' : '';

    /* who owes this month: one row per student with an unpaid payment in the current month,
       carrying the same reminder and mark-paid actions the table rows use */
    var curM = new Date().toISOString().slice(0, 7);
    var owesBy = {};
    all.forEach(function (p) {
      if (p.status !== 'due' && p.status !== 'partial') return;
      if (String(p.period || '').indexOf(curM) !== 0) return;
      if (!owesBy[p.student_id]) owesBy[p.student_id] = { sid: p.student_id, total: 0, pid: p.id };
      owesBy[p.student_id].total += Number(p.amount || 0);
    });
    var owesList = Object.keys(owesBy).map(function (k) { return owesBy[k]; }).sort(function (a, b) { return b.total - a.total; });
    var owesTotal = owesList.reduce(function (a, b) { return a + b.total; }, 0);
    var owesCard = '<div class="ad-card" style="margin-top:14px"><div class="ad-card-h"><h2>' + esc(t('owes_h')) + '</h2>' +
      tag(owesList.length ? n0(owesList.length) + ' · ' + money(owesTotal) : '0', owesList.length ? 'warn' : 'ok') + '</div><div class="ad-rows">' +
      (owesList.length ? owesList.map(function (x) {
        var s = studentById(x.sid) || {};
        return '<div class="ad-row ad-owes-row"><span class="ad-grow"><b>' + esc(dn(s)) + '</b> <span class="ad-m ad-ltr">' + esc(s.person_code || '') + '</span></span>' +
          '<span class="ad-ltr ad-num"><b>' + esc(money(x.total)) + '</b></span>' +
          (s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(x.pid) + '">' + esc(t('remind')) + '</button>' : '') +
          '<button class="ad-btn sm" type="button" data-do="pay-mark-student" data-id="' + esc(x.sid) + '">' + esc(t('mark_paid')) + '</button>' +
          '</div>';
      }).join('') : '<p class="ad-hint">' + esc(t('owes_none')) + '</p>') + '</div></div>';

    var list = payFiltered();
    var rows2 = list.map(function (p) {
      var s = studentById(p.student_id) || {};
      return '<tr><td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub ad-ltr">' + esc(s.person_code || '') + '</span></td>' +
        '<td class="ad-ltr"><span>' + esc(p.period || '') + '</span>' + payWhen(p) + '</td>' +
        '<td class="ad-ltr ad-num">' + esc(money(p.amount || 0)) + '</td>' +
        '<td>' + esc(p.method || '—') + '</td>' +
        '<td>' + payTag(p.status) + '</td>' +
        '<td class="ad-act">' +
          (p.status === 'pending_review' ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
          (p.receipt_path ? '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' : '') +
          (Number(p.amount || 0) > 0 ? '<button class="ad-btn sec sm" type="button" data-do="pay-upload" data-id="' + esc(p.id) + '">' + esc(p.receipt_path ? t('replace_receipt') : t('upload_receipt')) + '</button>' : '') +
          (p.status !== 'paid' && s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(p.id) + '">' + esc(t('remind')) + '</button>' : '') +
          (p.status === 'due' || p.status === 'partial' ? '<button class="ad-btn sm" type="button" data-do="pay-mark-paid" data-id="' + esc(p.id) + '">' + esc(t('mark_paid')) + '</button>' : '') +
        '</td></tr>';
    }).join('');
    var pcards = list.map(function (p) {
      var s = studentById(p.student_id) || {};
      return '<div class="ad-mcard">' +
        '<div class="ad-mcard-top"><b>' + esc(dn(s)) + '</b><span class="ad-spacer"></span>' + payTag(p.status) + '</div>' +
        '<div class="ad-kv" style="margin-top:4px"><span class="ad-ltr">' + esc(p.period || '') + payWhen(p) + '</span><span class="ad-ltr">' + esc(money(p.amount || 0)) + '</span><span>' + esc(p.method || '—') + '</span></div>' +
        '<div class="ad-mcard-acts">' +
          (p.status === 'pending_review' ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
          (p.receipt_path ? '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' : '') +
          (Number(p.amount || 0) > 0 ? '<button class="ad-btn sec sm" type="button" data-do="pay-upload" data-id="' + esc(p.id) + '">' + esc(p.receipt_path ? t('replace_receipt') : t('upload_receipt')) + '</button>' : '') +
          (p.status !== 'paid' && s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(p.id) + '">' + esc(t('remind')) + '</button>' : '') +
          (p.status === 'due' || p.status === 'partial' ? '<button class="ad-btn sm" type="button" data-do="pay-mark-paid" data-id="' + esc(p.id) + '">' + esc(t('mark_paid')) + '</button>' : '') +
        '</div></div>';
    }).join('');

    var periods = {};
    all.forEach(function (p) { var k = String(p.period || '').slice(0, 7); if (/^\d{4}-\d{2}$/.test(k)) periods[k] = 1; });
    var periodKeys = Object.keys(periods).sort().reverse();
    var filters = '<div class="ad-filters">' +
      '<select data-f="period"><option value="">' + esc(t('all_months')) + '</option>' +
        periodKeys.map(function (k) { return '<option value="' + esc(k) + '"' + (ST.f.period === k ? ' selected' : '') + '>' + esc(monthLabel(k)) + '</option>'; }).join('') +
      '</select>' +
      '<select data-f="pstat"><option value="">' + esc(t('all')) + '</option>' +
        ['paid', 'partial', 'due', 'pending_review'].map(function (k) { return '<option value="' + k + '"' + (ST.f.pstat === k ? ' selected' : '') + '>' + esc(k === 'pending_review' ? t('pay_wait') : t(k)) + '</option>'; }).join('') +
      '</select></div>';

    return {
      h: t('nav_money'), sub: t('money_sub'),
      acts: '<button class="ad-btn" type="button" data-do="record-pay">' + ic('plus') + esc(t('record_pay')) + '</button>',
      html: '<div class="ad-card">' + seg + tiles + '</div>' + waitCard + owesCard +
        '<div class="ad-card" style="margin-top:14px">' + filters + (list.length
          ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('student')) + '</th><th>' + esc(t('th_period')) + '</th><th>' + esc(t('amount')) + '</th><th>' + esc(t('th_method')) + '</th><th>' + esc(t('status')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + rows2 + '</tbody></table></div><div class="ad-cards-mobile">' + pcards + '</div>'
          : empty(t('empty_pay'), t('empty_pay_sub'), 'cash')) + '</div>'
    };
  }

  /* receipts tab: the receipt a payment was made with, next to its status.
     the date sits under the period it belongs to, not in a column of its own */
  function viewReceipts(seg) {
    var withR = ST.payments.filter(function (p) { return !!p.receipt_path; })
      .sort(function (a, b) { return String(b.period || '').localeCompare(String(a.period || '')); });
    var rows2 = withR.map(function (p) {
      var s = studentById(p.student_id) || {};
      var when = p.paid_on ? fmtDate(p.paid_on) : (p.due_on ? fmtDate(p.due_on) : '');
      return '<tr>' +
        '<td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub ad-ltr">' + esc(s.person_code || '') + '</span></td>' +
        '<td class="ad-ltr"><span>' + esc(p.period || '') + '</span>' + (when ? '<span class="ad-sub">' + esc(when) + '</span>' : '') + '</td>' +
        '<td class="ad-ltr ad-num">' + esc(money(p.amount || 0)) + '</td>' +
        '<td>' + payTag(p.status) + '</td>' +
        '<td class="ad-act">' +
          '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' +
          (p.status === 'pending_review' ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
        '</td></tr>';
    }).join('');
    var cards = withR.map(function (p) {
      var s = studentById(p.student_id) || {};
      var when = p.paid_on ? fmtDate(p.paid_on) : (p.due_on ? fmtDate(p.due_on) : '');
      return '<div class="ad-mcard">' +
        '<div class="ad-mcard-top"><b>' + esc(dn(s)) + '</b><span class="ad-spacer"></span>' + payTag(p.status) + '</div>' +
        '<div class="ad-kv" style="margin-top:4px"><span class="ad-ltr">' + esc(p.period || '') + '</span><span class="ad-ltr">' + esc(money(p.amount || 0)) + '</span>' + (when ? '<span class="ad-ltr">' + esc(when) + '</span>' : '') + '</div>' +
        '<div class="ad-mcard-acts">' +
          '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' +
          (p.status === 'pending_review' ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
        '</div></div>';
    }).join('');
    return {
      h: t('nav_money'), sub: t('receipts_sub'), acts: '',
      html: '<div class="ad-card">' + seg + '</div>' +
        '<div class="ad-card" style="margin-top:14px">' + (withR.length
          ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('student')) + '</th><th>' + esc(t('th_period')) + '</th><th>' + esc(t('amount')) + '</th><th>' + esc(t('status')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + rows2 + '</tbody></table></div><div class="ad-cards-mobile">' + cards + '</div>'
          : empty(t('receipts_none'), t('receipts_none_sub'), 'wallet')) + '</div>'
    };
  }

  /* ---------------- content ---------------- */
  function viewContent() {
    var tab = ST.f.ctab || 'anns';
    var seg = '<div class="ad-seg" style="margin-bottom:12px">' +
      '<button type="button" data-f="ctab" data-v="anns" class="' + (tab === 'anns' ? 'on' : '') + '">' + esc(t('tab_anns')) + '</button>' +
      '<button type="button" data-f="ctab" data-v="reminders" class="' + (tab === 'reminders' ? 'on' : '') + '">' + esc(t('tab_reminders')) + '</button>' +
      '</div>';

    if (tab === 'reminders') {
      var rem = ST.reminders || {};
      var kinds = [['s1', t('rem_s1')], ['pay', t('rem_pay')], ['ren', t('rem_ren')]];
      var body = '<p class="ad-hint">' + esc(t('rem_hint')) + '</p>' + kinds.map(function (k) {
        return '<div class="ad-sec-title">' + esc(k[1]) + '</div>' +
          field(t('ann_title'), '<input id="rm_' + k[0] + '_t" value="' + esc(rem[k[0] + '_title'] || '') + '">') +
          field(t('ann_body'), '<textarea id="rm_' + k[0] + '_b">' + esc(rem[k[0] + '_body'] || '') + '</textarea>');
      }).join('') +
      '<div class="ad-flex"><button class="ad-btn" type="button" data-do="rem-save">' + esc(t('rem_save')) + '</button>' +
      '<button class="ad-btn sec" type="button" data-do="rem-run">' + esc(t('rem_run')) + '</button></div>';
      return { h: t('nav_content'), sub: t('content_sub'), acts: '', html: '<div class="ad-card">' + seg + body + '</div>' };
    }

    var list = ST.anns;
    var rows2 = list.map(function (a) {
      var aud = a.audience === 'students' ? t('aud_students') : a.audience === 'teachers' ? t('aud_teachers') :
        a.audience === 'group' ? t('aud_group') + (groupName(a.group_id) ? ': ' + groupName(a.group_id) : '') :
        a.audience === 'level' ? t('aud_level') + ' ' + (a.level_no || '') : t('aud_all');
      return '<tr><td><span class="ad-name">' + esc(a.title || '') + '</span><span class="ad-sub">' + esc(String(a.body || '').slice(0, 70)) + '</span></td>' +
        '<td class="ad-m">' + esc(aud) + '</td>' +
        '<td>' + (a.pinned ? tag(t('pinned'), 'ok') : '') + ' ' + (a.archived ? tag(t('archived'), 'mute') : '') +
          (a.publish_at && dateOf(a.publish_at) && dateOf(a.publish_at).getTime() > Date.now() ? ' ' + tag(t('scheduled'), 'warn') : '') + '</td>' +
        '<td class="ad-m">' + esc(fmtDate(a.publish_at || a.created_at)) + '</td>' +
        '<td class="ad-act">' +
          '<button class="ad-btn sec sm" type="button" data-do="ann-pin" data-id="' + esc(a.id) + '">' + esc(a.pinned ? t('unpin') : t('pin')) + '</button>' +
          '<button class="ad-btn sec sm" type="button" data-do="ann-arch" data-id="' + esc(a.id) + '">' + esc(a.archived ? t('restore') : t('archive')) + '</button>' +
        '</td></tr>';
    }).join('');
    var cards = list.map(function (a) {
      var aud = a.audience === 'students' ? t('aud_students') : a.audience === 'teachers' ? t('aud_teachers') :
        a.audience === 'group' ? t('aud_group') : a.audience === 'level' ? t('aud_level') + ' ' + (a.level_no || '') : t('aud_all');
      return '<div class="ad-mcard">' +
        '<div class="ad-mcard-top"><b>' + esc(a.title || '') + '</b><span class="ad-spacer"></span>' +
        (a.pinned ? tag(t('pinned'), 'ok') : '') + (a.archived ? tag(t('archived'), 'mute') : '') + '</div>' +
        '<div class="ad-kv" style="margin-top:4px"><span>' + esc(aud) + '</span><span>' + esc(fmtDate(a.publish_at || a.created_at)) + '</span></div>' +
        '<div class="ad-mcard-acts">' +
          '<button class="ad-btn sec sm" type="button" data-do="ann-pin" data-id="' + esc(a.id) + '">' + esc(a.pinned ? t('unpin') : t('pin')) + '</button>' +
          '<button class="ad-btn sec sm" type="button" data-do="ann-arch" data-id="' + esc(a.id) + '">' + esc(a.archived ? t('restore') : t('archive')) + '</button>' +
        '</div></div>';
    }).join('');
    return {
      h: t('nav_content'), sub: t('content_sub'),
      acts: '<button class="ad-btn" type="button" data-do="add-ann">' + ic('plus') + esc(t('new_ann')) + '</button>',
      html: '<div class="ad-card">' + seg + (list.length
        ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('ann_title')) + '</th><th>' + esc(t('ann_aud')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(t('date')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + rows2 + '</tbody></table></div><div class="ad-cards-mobile">' + cards + '</div>'
        : empty(t('no_anns'), t('no_anns_sub'), 'megaphone')) + '</div>'
    };
  }

  function attPct(x) {
    var v = (x && (x.attendance_pct != null ? x.attendance_pct : x.pct));
    v = Number(v);
    return isFinite(v) ? Math.round(v) : 0;
  }
  /* ---------------- reports ---------------- */
  function viewReports() {
    var R = rf();
    var attRows = ST.attendance.filter(function (x) { return !R.attendance.group || x.group_id === R.attendance.group; });
    var salesRows = ST.sales.filter(function (x) {
      var m = String(x.month || '').slice(0, 7);
      if (R.sales.from && m < R.sales.from) return false;
      if (R.sales.to && m > R.sales.to) return false;
      return true;
    });
    var att = attRows.map(function (x) {
      return '<tr><td>' + esc(x.group_name || groupName(x.group_id) || '') + '</td>' +
        '<td class="ad-num">' + n0(x.sessions_held || 0) + '</td><td class="ad-num">' + n0(x.present || 0) + '</td>' +
        '<td class="ad-num">' + n0(x.late || 0) + '</td>' +
        '<td class="ad-num">' + n0(x.absent || 0) + '</td><td class="ad-num">' + n0(attPct(x)) + '%</td></tr>';
    }).join('');
    var sales = salesRows.map(function (x) {
      return '<tr><td class="ad-ltr">' + esc(x.month || '') + '</td><td class="ad-num">' + n0(x.new_students || 0) + '</td>' +
        '<td class="ad-num">' + n0(x.renewals || 0) + '</td><td class="ad-ltr ad-num">' + esc(money(x.collected || 0)) + '</td></tr>';
    }).join('');
    var lb = ST.leaderboard.map(function (x, i) {
      return '<tr><td class="ad-num">' + (i + 1) + '</td><td>' + esc(dn(x) || x.teacher_name || '') + '</td>' +
        '<td class="ad-num">' + n0(x.sessions || x.sessions_held || 0) + '</td>' +
        '<td class="ad-num">' + (Number(x.avg || x.rating || 0) ? Number(x.avg || x.rating).toFixed(1) : '—') + '</td>' +
        '<td class="ad-num">' + n0(x.rated || x.ratings || 0) + '</td></tr>';
    }).join('');
    var abs = ST.absentees.map(function (x) {
      return '<div class="ad-row"><span class="ad-grow"><b>' + esc(dn(x) || x.name || '') + '</b> <span class="ad-m">' + esc(x.group_name || '') + '</span></span><span class="ad-tag bad">' + n0(x.absent || x.count || 0) + '</span></div>';
    }).join('');

    var audit = ST.audit.filter(function (a) {
      if (R.audit.actor && a.actor !== R.audit.actor) return false;
      if (R.audit.from && String(a.at || '') < R.audit.from) return false;
      if (R.audit.to && String(a.at || '') > R.audit.to + 'T23:59') return false;
      return true;
    }).slice(0, 40).map(function (a) {
      var who = dn(ST.admins.filter(function (x) { return x.id === a.actor; })[0]) || (lang() === 'ar' ? 'النظام' : 'System');
      return '<tr><td class="ad-m">' + esc(fmtDT(a.at)) + '</td><td>' + esc(who) + '</td><td>' + esc(humanAction(a)) + '</td><td class="ad-m">' + esc(entRef(a)) + '</td></tr>';
    }).join('');

    var auditFilters = '<div class="ad-filters">' +
      '<select data-rf="audit:actor"><option value="">' + esc(t('audit_filter_actor')) + '</option>' + ST.admins.map(function (x) {
        return '<option value="' + esc(x.id) + '"' + (R.audit.actor === x.id ? ' selected' : '') + '>' + esc(dn(x)) + '</option>';
      }).join('') + '</select>' +
      '<input type="date" data-rf="audit:from" value="' + esc(R.audit.from || '') + '" aria-label="' + esc(t('audit_from')) + '">' +
      '<input type="date" data-rf="audit:to" value="' + esc(R.audit.to || '') + '" aria-label="' + esc(t('audit_to')) + '">' +
      '</div>';
    var attFilters = '<div class="ad-filters">' +
      '<select data-rf="attendance:group"><option value="">' + esc(t('f_group')) + '</option>' + ST.groups.map(function (g) {
        return '<option value="' + esc(g.id) + '"' + (R.attendance.group === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>';
      }).join('') + '</select></div>';
    var salesFilters = '<div class="ad-filters">' +
      '<input type="month" data-rf="sales:from" value="' + esc(R.sales.from || '') + '" aria-label="' + esc(t('audit_from')) + '">' +
      '<input type="month" data-rf="sales:to" value="' + esc(R.sales.to || '') + '" aria-label="' + esc(t('audit_to')) + '">' +
      '</div>';

    return {
      h: t('nav_reports'), sub: t('reports_sub'), acts: '',
      html:
        '<div class="ad-2col">' +
          '<div class="ad-card"><div class="ad-card-h"><h2>' + esc(t('rep_att')) + '</h2><button class="ad-btn sec sm ad-more" type="button" data-do="csv-att">' + esc(t('export_csv')) + '</button></div>' + attFilters +
            (att ? '<div class="ad-tablewrap"><table class="ad-table"><thead><tr><th>' + esc(t('th_group')) + '</th><th>' + esc(t('th_sessions')) + '</th><th>' + esc(t('th_present')) + '</th><th>' + esc(t('th_late')) + '</th><th>' + esc(t('th_absent')) + '</th><th>' + esc(t('th_pct')) + '</th></tr></thead><tbody>' + att + '</tbody></table></div>' : empty(t('no_rows'), t('no_rows_sub'), 'chart')) + '</div>' +
          '<div class="ad-card"><div class="ad-card-h"><h2>' + esc(t('rep_abs')) + '</h2></div>' + (abs || empty(t('no_rows'), '', 'users')) + '</div>' +
        '</div>' +
        '<div class="ad-2col" style="margin-top:16px">' +
          '<div class="ad-card"><div class="ad-card-h"><h2>' + esc(t('rep_sales')) + '</h2><button class="ad-btn sec sm ad-more" type="button" data-do="csv-sales">' + esc(t('export_csv')) + '</button></div>' + salesFilters +
            (sales ? '<div class="ad-tablewrap"><table class="ad-table"><thead><tr><th>' + esc(t('th_month')) + '</th><th>' + esc(t('th_new')) + '</th><th>' + esc(t('th_renew')) + '</th><th>' + esc(t('th_collected')) + '</th></tr></thead><tbody>' + sales + '</tbody></table></div>' : empty(t('no_rows'), t('no_rows_sub'), 'cash')) + '</div>' +
          '<div class="ad-card"><div class="ad-card-h"><h2>' + esc(t('rep_scores')) + '</h2></div>' +
            (lb ? '<div class="ad-tablewrap"><table class="ad-table ad-rank"><thead><tr><th>#</th><th>' + esc(t('name')) + '</th><th>' + esc(t('th_sessions')) + '</th><th>' + esc(t('th_rating')) + '</th><th>' + esc(t('tscore_rated') || '') + '</th></tr></thead><tbody>' + lb + '</tbody></table></div>' : empty(t('no_rows'), '', 'star')) + '</div>' +
        '</div>' +
        '<div class="ad-card" style="margin-top:16px"><div class="ad-card-h"><h2>' + esc(t('rep_audit')) + '</h2></div>' + auditFilters +
          (audit ? '<div class="ad-tablewrap"><table class="ad-table"><thead><tr><th>' + esc(t('th_at')) + '</th><th>' + esc(t('th_who')) + '</th><th>' + esc(t('th_action')) + '</th><th>' + esc(t('th_entity')) + '</th></tr></thead><tbody>' + audit + '</tbody></table></div>' : empty(t('no_audit'), '', 'clock')) + '</div>'
    };
  }

  /* plain-language names for every permission key in permission_catalog (44) */
  var PERM_EN = {
  "accounts.reset_password": "Reset anyone's password",
  "accounts.reset_password.student": "Reset a student's password",
  "accounts.suspend": "Suspend any account",
  "accounts.suspend.student": "Suspend a student's account",
  "admins.create": "Add team members",
  "audit.view": "See the audit log",
  "content.manage": "Manage site content",
  "discounts.create": "Create discounts",
  "discounts.manage": "Manage discounts",
  "export.academic": "Export academic data",
  "export.all": "Export all data",
  "export.finance": "Export finance data",
  "export.leads": "Export leads",
  "export.operations": "Export operations data",
  "groups.assign_teacher": "Assign teachers to groups",
  "groups.manage": "Manage groups",
  "ids.override": "Change student IDs",
  "leads.view": "See leads",
  "lessons.content": "Edit lesson content",
  "payments.record": "Record payments",
  "payments.refund.approve": "Approve refunds",
  "payments.refund.request": "Request refunds",
  "payments.view": "See payments",
  "payments.view.status": "See payment status",
  "pricing.manage": "Manage pricing",
  "ratings.compare": "Compare teacher ratings",
  "ratings.edit_after_lock": "Change a rating after it is locked",
  "ratings.write": "Record ratings",
  "reports.academic": "See academic reports",
  "reports.all": "See all reports",
  "reports.finance": "See finance reports",
  "reports.marketing": "See marketing reports",
  "reports.operations": "See operations reports",
  "requests.view": "See student requests",
  "roles.change": "Change people's roles",
  "settings.manage": "Manage settings",
  "signups.assign": "Assign sign-ups",
  "signups.handle": "Handle sign-ups",
  "students.assign_group": "Move students between groups",
  "students.assign_group.request": "Ask for a group change",
  "students.create": "Add students",
  "students.view_personal": "See students' personal details",
  "teachers.create": "Add teachers",
  "teachers.manage": "Manage teachers"
};
  var PERM_AR = {
  "accounts.reset_password": "يصفّر باسورد أي حد",
  "accounts.reset_password.student": "يصفّر باسورد طالب",
  "accounts.suspend": "يوقف أي حساب",
  "accounts.suspend.student": "يوقف حساب طالب",
  "admins.create": "يضيف أعضاء للفريق",
  "audit.view": "يشوف سجل التغييرات",
  "content.manage": "يتحكم في محتوى الموقع",
  "discounts.create": "يعمل خصومات",
  "discounts.manage": "يتحكم في الخصومات",
  "export.academic": "ينزّل بيانات الدراسة",
  "export.all": "ينزّل كل البيانات",
  "export.finance": "ينزّل بيانات الفلوس",
  "export.leads": "ينزّل بيانات المهتمين",
  "export.operations": "ينزّل بيانات التشغيل",
  "groups.assign_teacher": "يوزّع مدرسين على المجموعات",
  "groups.manage": "يتحكم في المجموعات",
  "ids.override": "يغيّر أكواد الطلبة",
  "leads.view": "يشوف المهتمين",
  "lessons.content": "يعدّل محتوى الدروس",
  "payments.record": "يسجّل دفعات",
  "payments.refund.approve": "يوافق على الاسترداد",
  "payments.refund.request": "يطلب استرداد",
  "payments.view": "يشوف الدفعات",
  "payments.view.status": "يشوف حالة الدفع",
  "pricing.manage": "يتحكم في الأسعار",
  "ratings.compare": "يقارن تقييمات المدرسين",
  "ratings.edit_after_lock": "يغيّر تقييم بعد ما يتقفل",
  "ratings.write": "يسجّل التقييمات",
  "reports.academic": "يشوف تقارير الدراسة",
  "reports.all": "يشوف كل التقارير",
  "reports.finance": "يشوف تقارير الفلوس",
  "reports.marketing": "يشوف تقارير التسويق",
  "reports.operations": "يشوف تقارير التشغيل",
  "requests.view": "يشوف طلبات الطلبة",
  "roles.change": "يغيّر أدوار الناس",
  "settings.manage": "يتحكم في الإعدادات",
  "signups.assign": "يوزّع التسجيلات الجديدة",
  "signups.handle": "يتعامل مع التسجيلات الجديدة",
  "students.assign_group": "ينقل طلاب بين المجموعات",
  "students.assign_group.request": "يطلب نقل طالب لمجموعة",
  "students.create": "يضيف طلاب",
  "students.view_personal": "يشوف بيانات الطلاب الشخصية",
  "teachers.create": "يضيف مدرسين",
  "teachers.manage": "يتحكم في المدرسين"
};

  /* ---------------- settings ---------------- */
  function viewSettings() {
    var tab = ST.f.stab || 'team';
    var seg = '<div class="ad-seg" style="margin-bottom:12px">' +
      '<button type="button" data-f="stab" data-v="team" class="' + (tab === 'team' ? 'on' : '') + '">' + esc(t('tab_team')) + '</button>' +
      '<button type="button" data-f="stab" data-v="perms" class="' + (tab === 'perms' ? 'on' : '') + '">' + esc(t('tab_perms')) + '</button>' +
      '</div>';
    /* which build is this: a person can read the stamp on the settings screen and we can both name it */
    var BUILD = window.STEPSY_BUILD || null;
    if (BUILD) seg += '<p class="ad-hint ad-ltr" style="margin:-4px 0 10px">' + esc(String(BUILD.id || '') + (BUILD.at ? ' · ' + BUILD.at : '')) + '</p>';

    if (tab === 'team') {
      var ROLES = ['owner', 'manager', 'supervisor', 'operations', 'finance', 'marketing', 'support'];
      var rows2 = ST.admins.map(function (u) {
        var chips = (u.roles || []).map(function (r) {
          var mine = ST.me && ST.me.id === u.id && r === 'owner';
          return '<span class="ad-tag info" style="margin-inline-end:4px">' + esc((t('roles') || {})[r] || r) +
            (mine ? ' · ' + esc(t('team_you')) : ' <button type="button" data-do="team-rm-role" data-id="' + esc(u.id) + '" data-role="' + esc(r) + '" style="background:none;border:0;color:inherit;cursor:pointer">×</button>') + '</span>';
        }).join('') || '<span class="ad-m">—</span>';
        var addable = ROLES.filter(function (r) { return (u.roles || []).indexOf(r) < 0; });
        return '<tr><td><span class="ad-name">' + esc(dn(u)) + '</span><span class="ad-sub">' + esc(u.email || '') + '</span></td>' +
          '<td>' + (u.admin_role ? tag((t('roles') || {})[u.admin_role] || u.admin_role, 'mute') : '') + '</td>' +
          '<td>' + chips + (addable.length ? ' <select data-do="team-add-role" data-id="' + esc(u.id) + '"><option value="">' + esc(t('add_role')) + '</option>' +
            addable.map(function (r) { return '<option value="' + r + '">' + esc((t('roles') || {})[r] || r) + '</option>'; }).join('') + '</select>' : '') + '</td></tr>';
      }).join('');
      var cards2 = ST.admins.map(function (u) {
        var chips = (u.roles || []).map(function (r) { return tag((t('roles') || {})[r] || r, 'info'); }).join(' ') || '<span class="ad-m">—</span>';
        var addable = ROLES.filter(function (r) { return (u.roles || []).indexOf(r) < 0; });
        return '<div class="ad-mcard"><div class="ad-mcard-top"><b>' + esc(dn(u)) + '</b></div>' +
          '<div class="ad-kv"><span>' + esc(u.email || '') + '</span></div>' +
          '<div class="ad-kv" style="margin-top:6px">' + chips + '</div>' +
          (addable.length ? '<div class="ad-mcard-acts"><select data-do="team-add-role" data-id="' + esc(u.id) + '"><option value="">' + esc(t('add_role')) + '</option>' +
            addable.map(function (r) { return '<option value="' + r + '">' + esc((t('roles') || {})[r] || r) + '</option>'; }).join('') + '</select></div>' : '') + '</div>';
      }).join('');
      return {
        h: t('nav_settings'), sub: t('settings_sub'), acts: '',
        html: '<div class="ad-card">' + seg + '<p class="ad-hint">' + esc(t('team_hint')) + '</p>' +
          '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('name')) + '</th><th>' + esc(t('team_role')) + '</th><th>' + esc(t('team_roles')) + '</th></tr></thead><tbody>' + rows2 + '</tbody></table></div><div class="ad-cards-mobile">' + cards2 + '</div></div>'
      };
    }

    var m = ST.permsMatrix || { on: [], def: [], cat: [] };
    var byRole = {};
    m.cat.forEach(function (c) { byRole[c.permission] = c.group_key || ''; });
    var onSet = {};
    m.on.forEach(function (x) { onSet[x.role + '|' + x.permission] = true; });
    var perms = m.cat.map(function (c) { return c.permission; });
    if (!perms.length) perms = Array.from(new Set(m.on.map(function (x) { return x.permission; }).concat(m.def.map(function (x) { return x.permission; }))));
    var roles = ['owner', 'manager', 'supervisor', 'operations', 'finance', 'marketing', 'support'];
    var ENT = lang() === 'ar' ? ENT_AR : ENT_EN;
    var VERB = lang() === 'ar'
      ? { read: 'يشوف', view: 'يشوف', list: 'يشوف', create: 'يضيف', add: 'يضيف', update: 'يعدّل', edit: 'يعدّل', delete: 'يمسح', remove: 'يمسح', manage: 'يتحكم في', export: 'ينزّل', approve: 'يوافق', assign: 'يوزّع', send: 'يبعت', confirm: 'يأكد', review: 'يراجع' }
      : { read: 'See', view: 'See', list: 'See', create: 'Add', add: 'Add', update: 'Edit', edit: 'Edit', delete: 'Delete', remove: 'Delete', manage: 'Manage', export: 'Export', approve: 'Approve', assign: 'Assign', send: 'Send', confirm: 'Confirm', review: 'Review' };
    var OVER = lang() === 'ar'
      ? { 'accounts.reset_password': 'يصفّر باسورد أي حد', 'ratings.write': 'يسجّل التقييمات', 'ratings.edit_after_lock': 'يغيّر تقييم بعد ما يتقفل', 'reports.audit': 'يشوف سجل التغييرات', 'reports.sales': 'يشوف تقارير الفلوس', 'reports.attendance': 'يشوف تقارير الحضور' }
      : { 'accounts.reset_password': 'Reset anyone\u2019s password', 'ratings.write': 'Record ratings', 'ratings.edit_after_lock': 'Change a rating after it is locked', 'reports.audit': 'See the audit log', 'reports.sales': 'See the money reports', 'reports.attendance': 'See the attendance reports' };
    function plainPerm(p) {
      var M = lang() === 'ar' ? PERM_AR : PERM_EN;
      if (M[p]) return M[p];
      if (OVER[p]) return OVER[p];
      var bits = String(p).split('.');
      var ent = bits[0], act = bits.slice(1).join('.') || '';
      var en = ENT[ent] || ent;
      if (lang() === 'ar') return (VERB[act] || (act ? act.replace(/_/g, ' ') : 'كل حاجة')) + ' ' + en;
      return (VERB[act] || (act ? act.replace(/_/g, ' ') : 'Everything')) + ' ' + String(en).toLowerCase();
    }
    var cards = roles.map(function (r) {
      var isOwner = r === 'owner';
      var mineCount = perms.filter(function (p) { return isOwner || onSet[r + '|' + p]; }).length;
      var rows = perms.map(function (p) {
        var on = isOwner || !!onSet[r + '|' + p];
        return '<label class="ad-permrow' + (on ? ' on' : '') + '">' +
          '<input type="checkbox" data-do="perm-toggle" data-role="' + r + '" data-perm="' + esc(p) + '"' + (on ? ' checked' : '') + (isOwner ? ' disabled' : '') + ' aria-label="' + esc(r + ' ' + p) + '">' +
          '<span>' + esc(plainPerm(p)) + '</span></label>';
      }).join('');
      return '<div class="ad-mcard ad-permcard">' +
        '<div class="ad-mcard-top"><b>' + esc((t('roles') || {})[r] || r) + '</b><span class="ad-spacer"></span>' +
        '<span class="ad-tag mute">' + mineCount + ' / ' + perms.length + '</span></div>' +
        (isOwner ? '<p class="ad-hint" style="margin:6px 0 0">' + esc(t('perm_owner_ro')) + '</p>' : '') +
        '<div class="ad-permlist">' + rows + '</div></div>';
    }).join('');
    return {
      h: t('nav_settings'), sub: t('settings_sub'), acts: '',
      html: '<div class="ad-card">' + seg + '<p class="ad-hint">' + esc(t('perms_hint')) + '</p><div class="ad-permcards">' + cards + '</div></div>'
    };
  }

  /* ---------------- writes ---------------- */
  function W(p, okMsg, after) {
    if (MOCK) { toast(okMsg || t('saved')); if (after) after(); return Promise.resolve(); }
    return p.then(function (r) {
      if (r && r.error) { console.error(r.error); toast(t('error'), true); return; }
      toast(okMsg || t('saved'));
      if (after) after(); else refresh();
    }, function (e) { console.error(e); toast(t('error'), true); });
  }
  function refresh() {
    /* a refresh always re-reads: the short bootstrap cache must never hide a save the admin just made */
    try { window.__admBootCache = null; } catch (e) {}
    return loadAll().then(function () { render(); });
  }

  function saveStudent(id) {
    var s = studentById(id); if (!s) return;
    var name = (document.getElementById('sfName') || {}).value || '';
    var nameEnEl = document.getElementById('sfNameEn');
    var nameEn = nameEnEl ? (nameEnEl.value || '').trim() : null;
    var phone = (document.getElementById('sfPhone') || {}).value || '';
    var gid = (document.getElementById('sfGroup') || {}).value || null;
    var lvl = Number((document.getElementById('sfLevel') || {}).value || s.level || 1);
    var reason = (document.getElementById('sfReason') || {}).value || '';
    if (MOCK) { s.full_name = name; s.phone = phone; s.group_id = gid; s.level = lvl; toast(t('acct_saved')); closePanel(); render(); return; }
    var patch = { full_name: name || null, phone: phone || null };
    if (nameEn !== null) patch.name_en = nameEn || null;
    sb.from('profiles').update(patch).eq('id', id).then(function (r1) {
      if (r1.error) { toast(t('error'), true); return; }
      sb.rpc('admin_update_student', { uid: id, p_level: lvl, p_group: gid }).then(function (r2) {
        if (r2.error) { toast(t('error'), true); return; }
        if (gid !== s.group_id && gid) {
          sb.rpc('admin_move_student', { uid: id, new_group: gid, reason: reason || null }).then(function () {
            toast(t('acct_saved')); closePanel(); refresh();
          });
        } else {
          toast(t('acct_saved')); closePanel(); refresh();
        }
      });
    });
  }

  function setActive(id, active, isTeacher) {
    if (MOCK) {
      var arr = isTeacher ? ST.teachers : ST.students;
      var x = arr.filter(function (y) { return y.id === id; })[0]; if (x) x.active = active;
      toast(t('saved')); closePanel(); render(); return;
    }
    sb.rpc('admin_set_active', { uid: id, is_active: active }).then(function (r) {
      if (r.error) { toast(t('error'), true); return; }
      toast(t('saved')); closePanel(); refresh();
    });
  }

  function sendReset(email) {
    if (!email) { toast(t('error'), true); return; }
    if (MOCK) { toast(t('reset_sent')); return; }
    sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/reset' }).then(function (r) {
      if (r && r.error) { toast(t('error'), true); return; }
      toast(t('reset_sent'));
    }, function () { toast(t('error'), true); });
  }

  function rateModalLive(id) {
    var x = ST.teachers.filter(function (y) { return y.id === id; })[0];
    if (!x) return;
    var go2 = function (crit) {
      var list = (crit && crit.length) ? crit : [{ key: 'attendance', ar: 'الالتزام', en: 'Reliability', weight: 40 }, { key: 'quality', ar: 'جودة الشرح', en: 'Teaching', weight: 40 }, { key: 'communication', ar: 'التواصل', en: 'Communication', weight: 20 }];
      var html = list.map(function (c) {
        return field((lang() === 'en' ? (c.en || c.ar) : (c.ar || c.en)) + ' · ' + (c.weight || '') + '%',
          '<select data-crit="' + esc(c.key) + '">' + [1, 2, 3, 4, 5].map(function (v) {
            return '<option value="' + v + '"' + (v === 4 ? ' selected' : '') + '>' + v + ' / 5</option>';
          }).join('') + '</select>');
      }).join('');
      openModal(t('rate_title', { n: dn(x) }), t('rate_hint'),
        html + field(t('rate_note'), '<textarea id="rNote" rows="3"></textarea>'),
        '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
        '<button class="ad-btn" type="button" data-do="teacher-rate-save" data-id="' + esc(id) + '">' + esc(t('save')) + '</button>');
    };
    if (MOCK) { go2([]); return; }
    sb.rpc('rating_criteria', { p_role: 'teacher' }).then(function (r) {
      var crit = (r && !r.error && r.data) || [];
      if (crit.length) { go2(crit); return; }
      sb.from('settings').select('value').eq('key', 'rating_criteria_teacher').maybeSingle().then(function (r2) {
        var v = (r2 && r2.data && r2.data.value) || {};
        go2(v.criteria || []);
      }, function () { go2([]); });
    }, function () { go2([]); });
  }

  function saveRating(id) {
    var scores = {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-crit]'), function (s) { scores[s.getAttribute('data-crit')] = Number(s.value); });
    var note = (document.getElementById('rNote') || {}).value || '';
    if (MOCK) { toast(t('saved')); closeModal(); return; }
    sb.rpc('save_teacher_rating', { p_teacher: id, p_level: 1, p_scores: scores, p_comment: note, p_reason: null }).then(function (r) {
      if (r.error) { toast(t('error'), true); return; }
      toast(t('saved')); closeModal(); refresh();
    });
  }

  /* ---------------- add dialogs ---------------- */
  /* ---- country code for the add-student phone box: same list the sign-up form uses ---- */
  function ccAll() { return (window.CC_ARAB || []).concat(window.CC_REST || []); }
  function ccDefault() {
    var list = ccAll();
    for (var i = 0; i < list.length; i++) { if (list[i].i === 'EG') return list[i]; }
    return list[0] || { i: 'EG', d: '20', min: 8, max: 10 };
  }
  function ccByIso(iso) {
    var list = ccAll();
    for (var i = 0; i < list.length; i++) { if (list[i].i === iso) return list[i]; }
    return ccDefault();
  }
  function ccOptionsHtml() {
    var list = ccAll(), def = ccDefault();
    if (!list.length) return '<option value="' + def.i + '">+' + def.d + '</option>';
    return list.map(function (c) {
      return '<option value="' + esc(c.i) + '"' + (c.i === def.i ? ' selected' : '') + '>' +
        esc((lang() === 'ar' ? c.ar : c.en) + ' +' + c.d) + '</option>';
    }).join('');
  }
  function nsDigits(v) { return String(v == null ? '' : v).replace(/\D/g, '').replace(/^00/, ''); }
  /* what actually gets stored: "+20" plus the national digits the admin typed */
  function nsPhoneValue() {
    var sel = document.getElementById('nsCC');
    var box = document.getElementById('nsPhone');
    var cc = ccByIso(sel ? sel.value : '');
    var raw = String((box && box.value) || '').trim();
    if (!raw) return '';
    var dg = raw.replace(/\D/g, '');
    if (!dg) return '';
    if (raw.charAt(0) === '+' || dg.slice(0, 2) === '00') return '+' + dg.replace(/^00/, '');
    if (dg.indexOf(cc.d) === 0 && dg.length > cc.d.length + 5) return '+' + dg;
    return '+' + cc.d + dg.replace(/^0+/, '');
  }
  /* a sign-up still waiting for an account that matches this phone or email */
  var NS_SIGNUP = null;
  function nsMatch() {
    var tail = nsDigits(nsPhoneValue()).slice(-9);
    var email = String((document.getElementById('nsEmail') || {}).value || '').trim().toLowerCase();
    if (!tail && !email) return null;
    var list = (ST.signups || []).filter(function (s) {
      if (s.converted_user_id || s.status === 'converted' || s.status === 'rejected') return false;
      var sp = nsDigits(s.whatsapp);
      var se = String(s.email || '').trim().toLowerCase();
      return (!!tail && sp.slice(-9) === tail) || (!!email && se === email);
    });
    return list[0] || null;
  }
  /* offered, never applied on its own: the admin sees who it is and decides */
  function nsSuggest() {
    var box = document.getElementById('nsMatch');
    if (!box) return;
    var m = nsMatch();
    if (!m) { box.innerHTML = ''; box.style.display = 'none'; return; }
    box.style.display = '';
    box.innerHTML = (lang() === 'ar' ? 'الرقم ده مسجّل في الفورم: ' : 'This number signed up on the form: ') +
      '<b>' + esc(m.name || '') + '</b>' + (m.city ? ' · ' + esc(m.city) : '') + ' ' +
      '<button class="ad-btn sm" type="button" data-do="ns-fill" data-id="' + esc(m.id) + '">' +
      (lang() === 'ar' ? 'استخدم بياناته' : 'Use their details') + '</button>';
  }
  function nsFill(id) {
    var s = (ST.signups || []).filter(function (y) { return y.id === id; })[0];
    if (!s) return;
    var nm = document.getElementById('nsName'), em = document.getElementById('nsEmail');
    var ph = document.getElementById('nsPhone'), sel = document.getElementById('nsCC');
    if (nm && !nm.value) nm.value = s.name || '';
    if (em && !em.value) em.value = s.email || '';
    if (ph && !ph.value && s.whatsapp) {
      var full = nsDigits(s.whatsapp);
      var hit = ccAll().filter(function (c) { return full.indexOf(c.d) === 0; })
        .sort(function (a, b) { return b.d.length - a.d.length; })[0];
      if (hit && sel) { sel.value = hit.i; ph.value = full.slice(hit.d.length); }
      else ph.value = String(s.whatsapp || '');
    }
    NS_SIGNUP = id;
    nsSuggest();
    toast(lang() === 'ar' ? 'البيانات اتحطت، عدّلها زي ما تحب' : 'Details filled in, edit them as you like');
  }

  function addStudentModal() {
    var groups = ST.groups.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>'; }).join('');
    openModal(t('add_student'), lang() === 'ar' ? 'بعت له الإيميل وكلمة السر، وهو يقدر يدخل من صفحة الطالب.' : 'They sign in on the student page with this email and password.',
      field(t('name'), '<input id="nsName" required>') +
      field(t('email'), '<input id="nsEmail" type="email" dir="ltr" required>') +
      field(t('phone'), '<div style="display:flex;gap:6px;align-items:center"><select id="nsCC" dir="ltr" style="width:9.5rem;flex:none">' + ccOptionsHtml() + '</select><input id="nsPhone" type="tel" dir="ltr" placeholder="10xxxxxxxx" style="flex:1;min-width:6rem"></div><div id="nsMatch" style="display:none;margin-top:6px;font-size:.85em"></div>') +
      field(t('password'), '<input id="nsPass" dir="ltr" value="' + esc(randPass()) + '">') +
      field(t('group'), '<select id="nsGroup"><option value="">' + esc(t('none')) + '</option>' + groups + '</select>') +
      '<div class="ad-field-row">' +
        field(t('course'), '<select id="nsCourse" onchange="__adCourseNS(this.value)"><option value="basic">' + courseName('basic') + '</option><option value="advanced">' + courseName('advanced') + '</option></select>') +
        field(t('level'), '<select id="nsLevel" dir="ltr" style="text-align:right">' + levelOpts(1, 9, 1) + '</select>') +
      '</div>',
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-student">' + esc(t('add')) + '</button>');
    NS_SIGNUP = null;
    ['nsPhone', 'nsEmail', 'nsCC'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', nsSuggest);
      el.addEventListener('change', nsSuggest);
    });
  }
  function addTeacherModal() {
    openModal(t('add_teacher'), lang() === 'ar' ? 'المدرس بيدخل من صفحة المدرس بنفس الإيميل والباسورد.' : 'They sign in on the teacher page with this email and password.',
      field(t('name'), '<input id="ntName" required>') +
      field(t('email'), '<input id="ntEmail" type="email" dir="ltr" required>') +
      '<div class="ad-field-row">' +
        field(t('phone'), '<input id="ntPhone" type="tel" dir="ltr">') +
        field(t('password'), '<input id="ntPass" dir="ltr" value="' + esc(randPass()) + '">') +
      '</div>' + field(t('th_rate'), '<input id="ntRate" type="number" min="0" step="10" dir="ltr" value="150">'),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-teacher">' + esc(t('add')) + '</button>');
  }
  function addGroupModal() {
    openModal(t('add_group'), lang() === 'ar' ? 'اسم المجموعة زي اللي في الجدول، مثلاً A2 · G3.' : 'Name it the way it appears in your schedule, e.g. A2 · G3.',
      field(t('name'), '<input id="ngName" dir="ltr" placeholder="A2 · G3" required>') +
      '<div class="ad-field-row">' +
        field(t('level'), '<input id="ngLevel" dir="ltr" placeholder="A2">') +
        field(t('teacher'), '<select id="ngTeacher"><option value="">' + esc(t('none')) + '</option>' + ST.teachers.map(function (x) {
          return '<option value="' + esc(x.id) + '">' + esc(dn(x)) + '</option>';
        }).join('') + '</select>') +
      '</div>' + field(t('g_schedule'), '<input id="ngSched">', lang() === 'ar' ? 'مثال: السبت والتلات 6م' : 'e.g. Sat & Tue 6pm'),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-group">' + esc(t('add')) + '</button>');
  }
  function addAnnModal() {
    openModal(t('new_ann'), lang() === 'ar' ? 'الإعلان بيظهر للطلاب في صفحتهم.' : 'It shows on the student page.',
      field(t('ann_title'), '<input id="naTitle" required>') +
      field(t('ann_body'), '<textarea id="naBody" rows="4"></textarea>') +
      '<div class="ad-field-row">' +
        field(t('ann_aud'), '<select id="naAud"><option value="all">' + esc(t('aud_all')) + '</option><option value="students">' + esc(t('aud_students')) + '</option><option value="teachers">' + esc(t('aud_teachers')) + '</option></select>') +
        field(t('publish_later'), '<input id="naWhen" type="datetime-local">') +
      '</div>',
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-ann">' + esc(t('publish_now')) + '</button>');
  }
  function recordPayModal(studentId) {
    var opts = ST.students.filter(function (s) { return s.active !== false; }).map(function (s) {
      return '<option value="' + esc(s.id) + '"' + (s.id === studentId ? ' selected' : '') + '>' + esc((dn(s) || '') + (s.person_code ? ' · ' + s.person_code : '')) + '</option>';
    }).join('');
    openModal(t('record_pay'), lang() === 'ar' ? 'سجّل اللي اتحصّل فعلًا. لو الطالب حوّل ورفع إيصال، هتلاقيه في «إيصالات مستنية».' : 'Record what was actually collected.',
      field(t('student'), '<select id="npStudent">' + opts + '</select>') +
      '<div class="ad-field-row">' +
        field(t('th_period'), '<input id="npPeriod" type="month" value="' + monthISO() + '">') +
        field(t('amount'), '<input id="npAmount" type="number" min="0" step="50" dir="ltr" value="1200">') +
      '</div>' +
      '<div class="ad-field-row">' +
        field(t('th_method'), '<select id="npMethod"><option value="cash">' + (lang() === 'ar' ? 'كاش' : 'Cash') + '</option><option value="instapay">InstaPay</option><option value="vodafone">Vodafone Cash</option><option value="bank">' + (lang() === 'ar' ? 'تحويل بنكي' : 'Bank transfer') + '</option></select>') +
        field(t('status'), '<select id="npStatus"><option value="paid">' + esc(t('paid')) + '</option><option value="partial">' + esc(t('partial')) + '</option><option value="due">' + esc(t('due')) + '</option></select>') +
      '</div>' + field(t('th_paid_on'), '<input id="npPaidOn" type="date" value="' + todayISO() + '">'),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-pay">' + esc(t('record_pay')) + '</button>');
  }
  function randPass() {
    var a = new Uint8Array(9);
    try { (window.crypto || window.msCrypto).getRandomValues(a); } catch (e) {}
    var hex = Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    return 'S' + hex + 'a9!';
  }
  function createAccount(payload) {
    return sb.auth.getSession().then(function (ss) {
      var tk = ss && ss.data && ss.data.session ? ss.data.session.access_token : null;
      if (!tk) return { ok: false, body: 'no_session' };
      return fetch(SB_URL + '/functions/v1/admin-create-user', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + tk, apikey: SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) { return res.json().then(function (j) { return { ok: res.ok, body: j }; }, function () { return { ok: res.ok, body: null }; }); });
    }, function (e) { return { ok: false, body: String(e) }; });
  }

  /* ---------------- events ---------------- */
  function onClick(e) {
    var go2 = e.target.closest('[data-go]');
    if (go2) { closeSheet(); go(go2.getAttribute('data-go')); return; }
    /* segmented tab buttons and the money stat cards carry data-f/data-v, not data-do: they were
       only wired to 'change', which buttons never fire, so tapping a tab did nothing */
    var fbtn = e.target.closest('button[data-f]');
    if (fbtn) {
      var fk = fbtn.getAttribute('data-f'), fv = fbtn.getAttribute('data-v');
      if (fv === null) return;
      ST.f[fk] = fv; render(); return;
    }
    var b = e.target.closest('[data-do]');
    if (!b) {
      if (e.target.id === 'adScrim') closePanel();
      if (e.target.id === 'adModal') closeModal();
      if (e.target.id === 'adSheet') closeSheet();
      return;
    }
    var d = b.getAttribute('data-do'), id = b.getAttribute('data-id') || '';
    /* selects and inputs are the filter controls, so a click on them is not an action. The bulk
       checkboxes are the exception: they carry their own data-do and must reach the switch. */
    if ((b.tagName === 'SELECT' || b.tagName === 'INPUT') && d !== 'stu-sel' && d !== 'stu-sel-all') return;
    switch (d) {
      /* the attention buttons and the home stat cards all render data-do="go"; without this
         case every one of them was inert */
      case 'go': go(id); break;
      case 'more': document.getElementById('adSheet').classList.add('on'); break;
      case 'sheet-close': closeSheet(); break;
      case 'panel-close': closePanel(); break;
      case 'modal-close': closeModal(); break;
      case 'student-open': openStudent(id); break;
      case 'stu-sel': {
        var sid = b.getAttribute('data-id');
        ST.sel = ST.sel || {};
        if (ST.sel[sid]) delete ST.sel[sid]; else ST.sel[sid] = true;
        render(); break;
      }
      case 'stu-sel-all': {
        var all = studentFiltered(), i2;
        var every = all.every(function (x) { return ST.sel && ST.sel[x.id]; });
        ST.sel = {};
        if (!every) { for (i2 = 0; i2 < all.length; i2++) ST.sel[all[i2].id] = true; }
        render(); break;
      }
      case 'bulk-apply': bulkApply(); break;
      case 'bulk-clear': ST.sel = {}; render(); break;
      case 'student-save': saveStudent(id); break;
      case 'student-active': {
        var s = studentById(id) || {};
        var on = s.active === false;
        ask(t(on ? 'confirm_activate' : 'confirm_suspend', { n: dn(s) }), t(on ? 'activate' : 'suspend'), function () { setActive(id, on, false); }, !on);
        break;
      }
      case 'student-reset': sendReset((studentById(id) || {}).email); break;
      case 'teacher-open': openTeacher(id); break;
      case 'teacher-save': {
        var tt = ST.teachers.filter(function (y) { return y.id === id; })[0] || {};
        var nm = (document.getElementById('tfName') || {}).value || '';
        var ph = (document.getElementById('tfPhone') || {}).value || '';
        var rt = Number((document.getElementById('tfRate') || {}).value || 0);
        if (MOCK) { tt.full_name = nm; tt.phone = ph; tt.rate = rt; toast(t('saved')); closePanel(); render(); break; }
        sb.from('profiles').update({ full_name: nm, phone: ph }).eq('id', id).then(function () {
          sb.rpc('admin_set_teacher_rate', { p_teacher_id: id, p_rate: rt }).then(function (r) {
            if (r.error) { toast(t('error'), true); return; }
            toast(t('saved')); closePanel(); refresh();
          });
        });
        break;
      }
      case 'teacher-rate': rateModalLive(id); break;
      case 'teacher-rate-save': saveRating(id); break;
      case 'teacher-active': {
        var x = ST.teachers.filter(function (y) { return y.id === id; })[0] || {};
        var on2 = x.active === false;
        ask(t(on2 ? 'confirm_activate' : 'confirm_suspend', { n: dn(x) }), t(on2 ? 'activate_t' : 'suspend_t'), function () { setActive(id, on2, true); }, !on2);
        break;
      }
      case 'teacher-reset': sendReset((ST.teachers.filter(function (y) { return y.id === id; })[0] || {}).email); break;
      case 'group-open': openGroup(id); break;
      case 'group-save': {
        var patch = {
          name: (document.getElementById('gfName') || {}).value || '',
          level: (document.getElementById('gfLevel') || {}).value || null,
          teacher_id: (document.getElementById('gfTeacher') || {}).value || null,
          schedule: (document.getElementById('gfSched') || {}).value || null,
          join_url: (document.getElementById('gfLink') || {}).value || null
        };
        if (MOCK) {
          var g = ST.groups.filter(function (y) { return y.id === id; })[0]; if (g) Object.keys(patch).forEach(function (k) { g[k] = patch[k]; });
          toast(t('saved')); closePanel(); render(); break;
        }
        W(sb.from('groups').update(patch).eq('id', id), t('saved'), function () { closePanel(); refresh(); });
        break;
      }
      case 'group-gen': {
        var from = todayISO();
        var d2 = new Date(); d2.setDate(d2.getDate() + 30);
        var to = d2.getFullYear() + '-' + pad(d2.getMonth() + 1) + '-' + pad(d2.getDate());
        ask(t('gen_month') + '؟', t('gen_month'), function () {
          if (MOCK) { toast(t('gen_done', { n: 8 })); return; }
          sb.rpc('admin_generate_sessions', { p_group_id: id, p_from: from, p_to: to }).then(function (r) {
            if (r.error) { toast(t('error'), true); return; }
            toast(t('gen_done', { n: r.data == null ? 0 : r.data }));
          });
        });
        break;
      }
      case 'signup-open': break;
      case 'req-open': openReq(id); break;
      case 'signup-convert': convertSignup(id); break;
      case 'req-done': setReq(id, 'done'); break;
      case 'req-reject': ask(t('reject') + '؟', t('reject'), function () { setReq(id, 'rejected'); }, true); break;
      case 'pay-confirm': ask(t('pay_confirm_q'), t('confirm_pay'), function () { confirmPay(id); }); break;
      case 'pay-receipt': openReceipt(id); break;
      case 'pay-upload': pickReceipt(id); break;
      case 'ad-reload': window.__adReload(); break;
      case 'pay-remind': remindPay(id); break;
      case 'pay-mark-paid': markPaid(id); break;
      case 'pay-mark-student': ask(t('pay_mark_q'), t('mark_paid'), function () { markPaidStudent(id); }); break;
      case 'record-pay': recordPayModal(id); break;
      case 'create-pay': createPay(); break;
      case 'payroll-pay': {
        var row = ST.payroll[Number(id)];
        if (!row) break;
        ask(t('pay_teacher') + '؟ ' + (row.teacher_name || '') + ' · ' + money(row.due || 0), t('yes'), function () {
          if (MOCK) { row.paid = true; toast(t('saved')); render(); return; }
          sb.rpc('admin_pay_teacher', { p_teacher: row.teacher_id, p_month: row.month }).then(function (r) {
            if (r.error) { toast(t('error'), true); return; }
            toast(t('saved')); refresh();
          }, function () { toast(t('error'), true); });
        });
        break;
      }
      case 'ann-pin': toggleAnn(id, 'pinned'); break;
      case 'ann-arch': toggleAnn(id, 'archived'); break;
      case 'add-ann': addAnnModal(); break;
      case 'create-ann': createAnn(); break;
      case 'rem-save': saveReminders(); break;
      case 'rem-run': ask(t('rem_run') + '؟', t('yes'), function () {
        if (MOCK) { toast(t('saved')); return; }
        sb.rpc('run_reminders_admin').then(function (r) { if (r.error) { toast(t('error'), true); return; } toast(t('saved')); });
      }); break;
      case 'add-student': addStudentModal(); break;
      case 'add-teacher': addTeacherModal(); break;
      case 'add-group': addGroupModal(); break;
      case 'create-student': createUser('student'); break;
      case 'ns-fill': nsFill(b.getAttribute('data-id')); break;
      case 'create-teacher': createUser('teacher'); break;
      case 'create-group': createGroup(); break;
      case 'students-csv': {
        var list = studentFiltered();
        csv('stepsy-students', [t('name'), t('code'), t('email'), t('phone'), t('group'), t('course'), t('level_in_course'), t('level'), t('progress'), t('payment')], list.map(function (s) {
          return [s.full_name, s.person_code, s.email, s.phone, groupName(s.group_id), courseName(courseOf(s.level)), courseLevelOf(s.level) + '/' + COURSE_SIZE[courseOf(s.level)], s.level, (s.progress || 0) + '%', t(payState(s.id))];
        }));
        break;
      }
      case 'csv-att': csv('stepsy-attendance', [t('th_group'), t('th_sessions'), t('th_present'), t('th_late'), t('th_absent'), t('th_pct')], ST.attendance.map(function (x) {
        return [x.group_name || groupName(x.group_id), x.sessions_held || 0, x.present || 0, x.late || 0, x.absent || 0, attPct(x)];
      })); break;
      case 'csv-sales': csv('stepsy-sales', [t('th_month'), t('th_new'), t('th_renew'), t('th_collected')], ST.sales.map(function (x) {
        return [x.month, x.new_students || 0, x.renewals || 0, x.collected || 0];
      })); break;
      case 'team-rm-role': removeRole(id, b.getAttribute('data-role')); break;
    }
  }

  function onChange(e) {
    var rfe = e.target.closest('[data-rf]');
    if (rfe) {
      var bits = String(rfe.getAttribute('data-rf')).split(':');
      rfSet(bits[0], bits[1], rfe.type === 'checkbox' ? rfe.checked : rfe.value);
      render();
      return;
    }
    var f = e.target.closest('[data-f]');
    if (f) {
      var key = f.getAttribute('data-f');
      if (key === 'rtab' || key === 'mtab' || key === 'ctab' || key === 'stab') ST.f[key] = f.getAttribute('data-v');
      else if (f.type === 'checkbox') ST.f[key] = f.checked;
      else ST.f[key] = f.value;
      if (key === 'q') ST.f.q = f.value;
      render();
      return;
    }
    var sel = e.target.closest('[data-do]');
    if (!sel) return;
    var d = sel.getAttribute('data-do'), id = sel.getAttribute('data-id') || '';
    if (d === 'signup-status') {
      if (MOCK) { var s = ST.signups.filter(function (y) { return y.id === id; })[0]; if (s) s.status = sel.value; toast(t('saved')); render(); return; }
      W(sb.from('signup_requests').update({ status: sel.value }).eq('id', id), t('saved'));
    } else if (d === 'team-add-role') {
      if (!sel.value) return;
      addRole(id, sel.value);
    } else if (d === 'perm-toggle') {
      setPerm(sel.getAttribute('data-role'), sel.getAttribute('data-perm'), sel.checked);
    }
  }

  /* ---------------- actions ---------------- */
  function convertSignup(id) {
    var s = ST.signups.filter(function (y) { return y.id === id; })[0];
    if (!s) return;
    if (!s.email) { toast(t('need_email'), true); return; }
    ask(t('convert_q', { n: s.name || '' }), t('convert'), function () {
      if (MOCK) { s.converted_user_id = 'x'; s.status = 'converted'; toast(t('converted')); render(); return; }
      var pwd = randPass();
      sb.rpc('convert_signup_request', { p_id: id, p_email: s.email, p_password: pwd }).then(function (r) {
        if (r.error) { toast(t('error') + ' ' + (r.error.message || ''), true); return; }
        sb.auth.resetPasswordForEmail(s.email, { redirectTo: location.origin + '/reset' }).then(function () {
          toast(t('converted')); refresh();
        });
      });
    });
  }
  function openReq(id) {
    var r = ST.requests.filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    var s = studentById(r.student_id) || {};
    var st = r.status || 'open';
    var kv = function (label, val, ltr) {
      return '<div class="ad-kv"><span>' + esc(label) + '</span><b' + (ltr ? ' class="ad-ltr"' : '') + '>' + val + '</b></div>';
    };
    var body = '';
    body += kv(t('rq_student'), esc(dn(s) || t('nobody')) + (s.person_code ? ' · ' + esc(s.person_code) : ''));
    body += kv(t('rq_type'), esc(r.type === 'name_change' ? t('type_name_change') : (r.type || '—')));
    body += kv(t('rq_date'), esc(fmtDT(r.created_at)), true);
    body += kv(t('rq_status'), tag(t('st_' + st) || st, st === 'open' ? 'warn' : 'ok'));
    if (r.new_name_ar || r.new_name_en) {
      body += kv(t('rq_new_names'), esc([r.new_name_ar, r.new_name_en].filter(Boolean).join(' · ')));
    }
    if (r.handled_at) body += kv(t('rq_handled'), esc(fmtDT(r.handled_at)), true);
    body += '<div style="margin-top:12px"><div class="ad-hint" style="margin:0 0 6px">' + esc(t('rq_body')) + '</div>' +
      '<div style="padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.05);white-space:pre-wrap;line-height:1.75;word-break:break-word">' +
      (r.body ? esc(r.body) : '<i style="opacity:.65">' + esc(t('rq_none_body')) + '</i>') + '</div></div>';
    var foot = st === 'open'
      ? '<button class="ad-btn" type="button" data-do="req-done" data-id="' + esc(r.id) + '">' + esc(t('mark_done')) + '</button>' +
        '<button class="ad-btn sec" type="button" data-do="req-reject" data-id="' + esc(r.id) + '">' + esc(t('reject')) + '</button>'
      : '';
    openPanel(t('panel_request'), dn(s) || '', body, foot);
  }
  function setReq(id, status) {
    if (MOCK) { var r = ST.requests.filter(function (y) { return y.id === id; })[0]; if (r) r.status = status; toast(t('saved')); render(); return; }
    var at = new Date().toISOString();
    var me = (ST.me && ST.me.id) || null;
    /* take the row back from the write itself: a second read can still return the old status */
    return sb.from('requests').update({ status: status, handled_by: me, handled_at: at })
      .eq('id', id).select('id,status,handled_at').then(function (res) {
        if (res && res.error) { console.error(res.error); toast(t('error'), true); return; }
        var fresh = (res && res.data && res.data[0]) || { id: id, status: status, handled_at: at };
        var row = ST.requests.filter(function (y) { return y.id === id; })[0];
        if (row) { row.status = fresh.status || status; row.handled_at = fresh.handled_at || at; }
        if (status === 'done' && row && row.type === 'name_change') applyNameChange(row);
        toast(t('saved')); closePanel(); render();
      }, function (e) { console.error(e); toast(t('error'), true); });
  }
  function confirmPay(id) {
    if (MOCK) { var p = ST.payments.filter(function (y) { return y.id === id; })[0]; if (p) p.status = 'paid'; toast(t('saved')); render(); return; }
    sb.rpc('admin_confirm_payment', { p_payment_id: id }).then(function (r) {
      if (r.error) { toast(t('error'), true); return; }
      toast(t('saved')); refresh();
    });
  }
  function markPaid(id) {
    var today = new Date().toISOString().slice(0, 10);
    if (MOCK) { var p = ST.payments.filter(function (y) { return y.id === id; })[0]; if (p) { p.status = 'paid'; p.paid_on = today; } toast(t('saved')); render(); return; }
    W(sb.from('payments').update({ status: 'paid', paid_on: today }).eq('id', id), t('saved'), function () { refresh(); });
  }
  /* the same one-tap from the owes list: every unpaid row that student has this month */
  function markPaidStudent(sid) {
    var today = new Date().toISOString().slice(0, 10);
    var curM = today.slice(0, 7);
    var ids = ST.payments.filter(function (p) {
      return p.student_id === sid && (p.status === 'due' || p.status === 'partial') && String(p.period || '').indexOf(curM) === 0;
    }).map(function (p) { return p.id; });
    if (!ids.length) return;
    if (MOCK) { toast(t('saved')); render(); return; }
    W(sb.from('payments').update({ status: 'paid', paid_on: today }).in('id', ids), t('saved'), function () { refresh(); });
  }
  /* a name-change request only lands on the account when the admin marks it done */
  function applyNameChange(r) {
    var patch = {};
    if (r.new_name_ar) patch.full_name = r.new_name_ar;
    if (r.new_name_en) patch.name_en = r.new_name_en;
    if (!Object.keys(patch).length) return;
    sb.from('profiles').update(patch).eq('id', r.student_id).then(function (res) {
      if (res.error) { console.error(res.error); toast(t('error'), true); return; }
      var s = ST.students.filter(function (x) { return x.id === r.student_id; })[0];
      if (s) { if (patch.full_name) s.full_name = patch.full_name; if (patch.name_en) s.name_en = patch.name_en; }
      /* the audit row comes from the profiles trigger, which records the acting admin */
      toast(t('saved')); render();
    });
  }

  /* the payment date sits under its period, wherever a period is shown */
  function payWhen(p) {
    var d = p.paid_on ? fmtDate(p.paid_on) : (p.due_on ? fmtDate(p.due_on) : '');
    return d ? '<span class="ad-sub">' + esc(d) + '</span>' : '';
  }

  function pickReceipt(id) {
    var p = ST.payments.filter(function (y) { return y.id === id; })[0];
    if (!p) return;
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/jpeg,image/png,application/pdf';
    inp.style.display = 'none';
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0];
      if (inp.parentNode) inp.parentNode.removeChild(inp);
      if (f) uploadReceiptAdmin(f, p);
    });
    document.body.appendChild(inp);
    inp.click();
  }

  function uploadReceiptAdmin(file, p) {
    if (file.size > 5 * 1024 * 1024) { toast(t('receipt_big'), true); return; }
    if (['image/jpeg', 'image/png', 'application/pdf'].indexOf(file.type) < 0) { toast(t('receipt_type'), true); return; }
    var ext = (String(file.name).split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var path = p.student_id + '/' + Date.now() + '.' + ext;
    sb.storage.from('receipts').upload(path, file, { upsert: false, contentType: file.type }).then(function (up) {
      if (up.error) { console.error(up.error); toast(t('error'), true); return; }
      sb.from('payments').update({ receipt_path: path }).eq('id', p.id).select('id,receipt_path').then(function (r) {
        if (r.error) { console.error(r.error); toast(t('error'), true); return; }
        p.receipt_path = (r.data && r.data[0] && r.data[0].receipt_path) || path;
        toast(t('receipt_saved')); render();
      });
    });
  }

  function openReceipt(id) {
    var p = ST.payments.filter(function (y) { return y.id === id; })[0];
    if (!p || !p.receipt_path) { toast(t('no_data'), true); return; }
    if (MOCK) { toast(lang() === 'ar' ? 'هيفتح صورة الإيصال من التخزين' : 'Opens the receipt from storage'); return; }
    sb.storage.from('receipts').createSignedUrl(p.receipt_path, 600).then(function (r) {
      if (r.error || !r.data) { toast(t('error'), true); return; }
      window.open(r.data.signedUrl, '_blank', 'noopener');
    });
  }
  function remindPay(id) {
    var p = ST.payments.filter(function (y) { return y.id === id; })[0];
    if (!p) return;
    var s = studentById(p.student_id) || {};
    var phone = String(s.phone || '').replace(/[^0-9]/g, '');
    var msg = t('remind_msg', { period: p.period || '', amount: p.amount == null ? '' : p.amount });
    window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  }
  function createPay() {
    var payload = {
      student_id: (document.getElementById('npStudent') || {}).value,
      period: (document.getElementById('npPeriod') || {}).value,
      amount: Number((document.getElementById('npAmount') || {}).value || 0),
      method: (document.getElementById('npMethod') || {}).value,
      status: (document.getElementById('npStatus') || {}).value,
      paid_on: (document.getElementById('npPaidOn') || {}).value || null
    };
    if (!payload.student_id) { toast(t('error'), true); return; }
    if (MOCK) {
      ST.payments.unshift({ id: 'mock-' + Date.now(), student_id: payload.student_id, period: payload.period, status: payload.status, amount: payload.amount, method: payload.method, paid_on: payload.paid_on, created_at: new Date().toISOString() });
      toast(t('pay_recorded')); closeModal(); render(); return;
    }
    sb.rpc('admin_record_payment', {
      p_student: payload.student_id, p_period: payload.period, p_amount: payload.amount,
      p_method: payload.method, p_status: payload.status, p_paid_on: payload.paid_on
    }).then(function (r) {
      if (r.error) { console.error(r.error); toast(t('error'), true); return; }
      toast(t('pay_recorded')); closeModal(); refresh();
    });
  }
  function toggleAnn(id, field2) {
    var a = ST.anns.filter(function (y) { return y.id === id; })[0];
    if (!a) return;
    var patch = {}; patch[field2] = !a[field2];
    if (MOCK) { a[field2] = !a[field2]; toast(t('saved')); render(); return; }
    W(sb.from('announcements').update(patch).eq('id', id), t('saved'));
  }
  function createAnn() {
    var payload = {
      title: (document.getElementById('naTitle') || {}).value || '',
      body: (document.getElementById('naBody') || {}).value || '',
      audience: (document.getElementById('naAud') || {}).value || 'all',
      publish_at: (document.getElementById('naWhen') || {}).value || null
    };
    if (!payload.title) { toast(t('error'), true); return; }
    if (MOCK) {
      ST.anns.unshift({ id: 'mock-a' + Date.now(), title: payload.title, body: payload.body, audience: payload.audience, created_at: new Date().toISOString(), pinned: false });
      toast(t('ann_published')); closeModal(); render(); return;
    }
    var row = { title: payload.title, body: payload.body, audience: payload.audience };
    if (payload.publish_at) row.publish_at = new Date(payload.publish_at).toISOString();
    W(sb.from('announcements').insert(row), t('ann_published'), function () { closeModal(); refresh(); });
  }
  function saveReminders() {
    var out = {};
    ['s1', 'pay', 'ren'].forEach(function (k) {
      out[k + '_title'] = (document.getElementById('rm_' + k + '_t') || {}).value || '';
      out[k + '_body'] = (document.getElementById('rm_' + k + '_b') || {}).value || '';
    });
    if (MOCK) { ST.reminders = out; toast(t('saved')); return; }
    W(sb.from('settings').upsert({ key: 'reminders', value: out }), t('saved'));
  }
  function createUser(role) {
    /* one click, one account: a double-fired handler was creating the user twice and the second
       call came back with a duplicate-email error over the top of a successful first one */
    if (window.__creatingUser) return;
    window.__creatingUser = true;
    setTimeout(function () { window.__creatingUser = false; }, 20000);
    var isT = role === 'teacher';
    var payload = {
      role: role,
      full_name: (document.getElementById(isT ? 'ntName' : 'nsName') || {}).value || '',
      email: (document.getElementById(isT ? 'ntEmail' : 'nsEmail') || {}).value || '',
      phone: isT ? ((document.getElementById('ntPhone') || {}).value || '') : nsPhoneValue(),
      password: (document.getElementById(isT ? 'ntPass' : 'nsPass') || {}).value || '',
      group_id: isT ? null : ((document.getElementById('nsGroup') || {}).value || null),
      admin_role: null
    };
    if (!payload.full_name || !payload.email || !payload.password) { toast(t('error'), true); return; }
    if (MOCK) {
      if (isT) ST.teachers.push({ id: 'mock-t' + Date.now(), full_name: payload.full_name, email: payload.email, phone: payload.phone, active: true, rate: Number((document.getElementById('ntRate') || {}).value || 0) });
      else ST.students.push({ id: 'mock-s' + Date.now(), full_name: payload.full_name, email: payload.email, phone: payload.phone, active: true, level: Number((document.getElementById('nsLevel') || {}).value || 1), progress: 0, group_id: payload.group_id });
      toast(t('saved')); closeModal(); render(); return;
    }
    /* a sign-up row can only become an account through convert_signup_request: a trigger refuses
       to let anything else set status=converted or the converted_* fields, and that RPC creates the
       account itself. So when the phone matches a pending sign-up, that is the path we take. */
    var sig = isT ? null : (NS_SIGNUP || (nsMatch() || {}).id || null);
    if (sig) {
      sb.rpc('convert_signup_request', { p_id: sig, p_email: payload.email, p_password: payload.password }).then(function (cr) {
        if (cr.error || !(cr.data && cr.data.user_id)) {
          toast(t('error') + ' ' + ((cr.error && cr.error.message) || ''), true);
          return;
        }
        var uid = cr.data.user_id;
        var lvl = Number((document.getElementById('nsLevel') || {}).value || 1);
        sb.rpc('admin_update_student', { uid: uid, p_level: lvl, p_group: payload.group_id }).then(function () {
          sb.from('profiles').update({ full_name: payload.full_name, phone: payload.phone }).eq('id', uid).then(function () {
            toast(t('saved')); closeModal(); refresh();
          }, function () { toast(t('saved')); closeModal(); refresh(); });
        }, function () { toast(t('saved')); closeModal(); refresh(); });
      });
      return;
    }
    createAccount(payload).then(function (res) {
      if (!res.ok) { console.error(res.body); toast(t('error'), true); return; }
      toast(t('saved')); closeModal(); refresh();
    });
  }
  function createGroup() {
    var row = {
      name: (document.getElementById('ngName') || {}).value || '',
      level: (document.getElementById('ngLevel') || {}).value || null,
      teacher_id: (document.getElementById('ngTeacher') || {}).value || null,
      schedule: (document.getElementById('ngSched') || {}).value || null
    };
    if (!row.name) { toast(t('error'), true); return; }
    if (MOCK) { ST.groups.push({ id: 'mock-g' + Date.now(), name: row.name, level: row.level, teacher_id: row.teacher_id, schedule: row.schedule }); toast(t('saved')); closeModal(); render(); return; }
    W(sb.from('groups').insert(row), t('saved'), function () { closeModal(); refresh(); });
  }
  function addRole(userId, role) {
    if (MOCK) {
      var u = ST.admins.filter(function (x) { return x.id === userId; })[0];
      if (u) { u.roles = u.roles || []; if (u.roles.indexOf(role) < 0) u.roles.push(role); }
      toast(t('role_saved')); render(); return;
    }
    W(sb.from('user_roles').insert({ user_id: userId, role: role }), t('role_saved'));
  }
  function removeRole(userId, role) {
    if (MOCK) {
      var u = ST.admins.filter(function (x) { return x.id === userId; })[0];
      if (u) u.roles = (u.roles || []).filter(function (r) { return r !== role; });
      toast(t('role_saved')); render(); return;
    }
    W(sb.from('user_roles').delete().eq('user_id', userId).eq('role', role), t('role_saved'));
  }
  function setPerm(role, perm, on) {
    if (MOCK) {
      var m = ST.permsMatrix; m.on = m.on.filter(function (x) { return !(x.role === role && x.permission === perm); });
      if (on) m.on.push({ role: role, permission: perm });
      toast(t('perm_saved')); return;
    }
    var op = on ? sb.from('role_permissions').insert({ role: role, permission: perm })
                : sb.from('role_permissions').delete().eq('role', role).eq('permission', perm);
    W(op, t('perm_saved'));
  }

  /* ---------------- boot ---------------- */
  function boot() {
    /* v2: one boot at a time. A retry while the first boot is still in flight used to
       start a second one, and the two could paint over each other (blank page). */
    if (window.__admBooting) { window.__admBootSkipped = (window.__admBootSkipped || 0) + 1; window.__admStep = 'boot already running'; return; }
    window.__admBooting = 1; window.__admBoots = (window.__admBoots || 0) + 1; window.__admBootAt = Date.now();
    clearTimeout(window.__admBootLock);
    window.__admBootLock = setTimeout(function () { window.__admBooting = 0; }, 25000);
    if (MOCK) {
      applyMock();
      var qp = new URLSearchParams(location.search);
      var v0 = qp.get('view');
      if (v0) { try { location.hash = '#/' + v0; } catch (e) {} }
      buildShell();
      var pn = qp.get('panel');
      if (pn) setTimeout(function () {
        if (pn.indexOf('s:') === 0) openStudent(pn.slice(2));
        else if (pn.indexOf('g:') === 0) openGroup(pn.slice(2));
        else if (pn.indexOf('t:') === 0) openTeacher(pn.slice(2));
      }, 250);
      return;
    }
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      var lib = window.supabase;
      window.__admStep = 'waiting for supabase sdk (attempt ' + tries + ')';
      if (lib && typeof lib.createClient === 'function' && lib.createClient.__sxShared) {
        window.__admStep = 'sdk ready';
        clearInterval(iv);
        sb = (window.__pfWrap || function (x) { return x; })(lib.createClient(SB_URL, SB_KEY));
        sb.auth.getSession().then(function (r) {
          var sess = r && r.data && r.data.session;
          if (!sess) { window.__admStep = 'no session in this browser for this address'; return; }
          window.__admStep = 'session found, reading profile';
          sb.from('profiles').select('id,role,admin_role,full_name,name_en,email,phone,active,terms_accepted_at,lang,person_code').eq('id', sess.user.id).maybeSingle().then(function (pr) {
            var p = pr && pr.data;
            if (!p) { window.__admStep = 'profile row not found for this account'; return; }
            if (p.role !== 'admin') { window.__admStep = 'this account is not an admin (role=' + p.role + ')'; return; }
            window.__admStep = 'profile ok, loading data';
            ST.me = p;
            loadAll().then(function () { window.__admStep = 'building shell'; buildShell(); window.__admBooting = 0; clearTimeout(window.__admBootLock); }, function () { window.__admStep = 'data load failed'; window.__admBooting = 0; clearTimeout(window.__admBootLock); });
          }, function () {});
        }, function () {});
      }
      if (tries > 120) { clearInterval(iv); window.__admStep = 'gave up waiting for the supabase sdk'; }
    }, 250);
  }

  /* one Supabase client for the page: portal-live injects the SDK after this file loads,
     so wrap createClient as the global lands and hand every caller the same instance */
  var made = {}, cur = null;
  /* concurrent reads were serialising behind supabase-js's global auth lock: seven parallel
     queries measured 5.9s in the page but 1.0s when the same client skipped the lock.
     Skip the lock only while the stored token is comfortably fresh; near expiry fall back
     to the real navigator lock so a refresh can never race. */
  function freshToken() {
    try {
      var raw = localStorage.getItem('sb-gragwxrldlovyncaawye-auth-token');
      if (!raw) return false;
      var o = JSON.parse(raw);
      var exp = (o && o.expires_at ? o.expires_at : 0) * 1000;
      return exp - Date.now() > 180000;
    } catch (e) { return false; }
  }
  function smartLock(name, a, b) {
    var fn = typeof a === 'function' ? a : b;
    if (typeof fn !== 'function') return fn;
    if (freshToken()) return fn();
    try { if (navigator.locks && navigator.locks.request) return navigator.locks.request(name, fn); } catch (e) {}
    return fn();
  }
  function wrap(lib) {
    if (!lib || typeof lib.createClient !== 'function' || lib.createClient.__sxShared) return lib;
    var orig = lib.createClient;
    var fn = function (url, key, opts) {
      var k = String(url) + '|' + String(key);
      if (!made[k]) {
        opts = opts || {};
        opts.auth = opts.auth || {};
        if (!opts.auth.lock) opts.auth.lock = smartLock;
        made[k] = orig.call(lib, url, key, opts);
      }
      return made[k];
    };
    fn.__sxShared = 1;
    try { lib.createClient = fn; } catch (e) {}
    return lib;
  }
  if (window.supabase) cur = wrap(window.supabase);
  try {
    Object.defineProperty(window, 'supabase', {
      configurable: true,
      get: function () { return cur; },
      set: function (v) { cur = wrap(v); }
    });
  } catch (e) {}

  window.__adReload = function(){ window.__admStep='retry requested'; try{ boot(); }catch(e){ window.__admErr=String((e&&e.message)||e); } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
;
/* ==== legal.v3.js ==== */
/* Terms / privacy reader: opens the legal text in a layer on top of the current page,
   so the sign-up form (or the first-login consent screen) is never left and nothing typed is lost. */
(function () {
  var cache = {}, open = null;
  function isEn() { return document.documentElement.lang === 'en'; }
  function L(ar, en) { return isEn() ? en : ar; }
  function css() {
    if (document.getElementById('lgl-css')) return;
    var s = document.createElement('style'); s.id = 'lgl-css';
    s.textContent =
      '.lgl{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:stretch;justify-content:center;background:rgba(3,5,14,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transition:opacity .22s}' +
      '.lgl.on{opacity:1}' +
      '.lgl-box{position:relative;display:flex;flex-direction:column;width:100%;max-width:760px;max-height:100%;margin:0 auto;background:#0d1330;border:1px solid rgba(223,231,255,.14);color:#EEF1FA;overflow:hidden}' +
      '@media(min-width:700px){.lgl{padding:28px 20px}.lgl-box{border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.6)}}' +
      '.lgl-top{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 12px;border-bottom:1px solid rgba(223,231,255,.12);background:#0d1330}' +
      '.lgl-top h2{margin:0;font-size:18px;line-height:1.4}' +
      '.lgl-x{flex:0 0 auto;min-height:44px;min-width:44px;padding:8px 18px;border-radius:999px;border:1.5px solid rgba(201,211,255,.5);background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
      '.lgl-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:8px 20px 24px;overflow-wrap:anywhere}' +
      '.lgl-body h1{display:none}' +
      '.lgl-body h2{font-size:18px;margin:24px 0 8px}' +
      '.lgl-body p,.lgl-body li{color:#9AA4C4;font-size:15.5px;line-height:1.9}' +
      '.lgl-body ul{padding-inline-start:20px;margin:8px 0}' +
      '.lgl-body .meta{font-size:13px;opacity:.8}' +
      '.lgl-body a{color:#c9d3ff}' +
      '.lgl-body .jump{display:flex;flex-wrap:wrap;gap:8px 18px;margin:10px 0}' +
      '.lgl-body .sec{margin-top:22px}' +
      '.lgl-bot{flex:0 0 auto;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 84px);border-top:1px solid rgba(223,231,255,.12);background:#0d1330}' +
      '@media(min-width:700px){.lgl-bot{padding-bottom:16px}}' +
      '.lgl-bot button{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;padding:12px 18px;border-radius:14px;border:0;background:#fff;color:#1B2340;font:inherit;font-size:16px;font-weight:700;cursor:pointer}';
    document.head.appendChild(s);
  }
  function load(url, cb) {
    if (cache[url]) return cb(cache[url]);
    fetch(url, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html');
      var o = { ar: d.querySelector('.legal [data-ar]'), en: d.querySelector('.legal [data-en]') };
      if (!o.ar && !o.en) throw 0;
      cache[url] = { ar: o.ar ? o.ar.innerHTML : '', en: o.en ? o.en.innerHTML : '' };
      cb(cache[url]);
    }).catch(function () { cb(null); });
  }
  function close(fromPop) {
    if (!open) return;
    var o = open; open = null;
    document.removeEventListener('keydown', o.key, true);
    o.el.classList.remove('on');
    document.documentElement.style.overflow = o.ovH; document.body.style.overflow = o.ovB;
    setTimeout(function () { if (o.el.parentNode) o.el.parentNode.removeChild(o.el); }, 220);
    if (o.opener && o.opener.focus) { try { o.opener.focus({ preventScroll: true }); } catch (e) { } }
    if (!fromPop && history.state && history.state.stepsyLegal) { try { history.back(); } catch (e) { } }
  }
  function show(url, opener, section) {
    load(url, function (c) {
      if (!c) { window.location.href = url; return; }
      css();
      if (open) close(true);
      var en = isEn(), html = en ? (c.en || c.ar) : (c.ar || c.en);
      var title = (html.match(/<h1[^>]*>([^<]*)<\/h1>/) || [0, ''])[1];
      var el = document.createElement('div');
      el.className = 'lgl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      el.dir = en ? 'ltr' : 'rtl'; el.lang = en ? 'en' : 'ar';
      var closeTxt = L('إغلاق', 'Close'), backTxt = L('تمام، رجوع', 'Done, go back');
      el.innerHTML = '<div class="lgl-box"><div class="lgl-top"><h2></h2><button type="button" class="lgl-x" data-lgl-close></button></div>' +
        '<div class="lgl-body"></div><div class="lgl-bot"><button type="button" data-lgl-close></button></div></div>';
      el.querySelector('h2').textContent = title;
      el.querySelector('.lgl-body').innerHTML = html;
      var bs = el.querySelectorAll('[data-lgl-close]'); bs[0].textContent = '✕ ' + closeTxt; bs[1].textContent = backTxt;
      el.addEventListener('click', function (e) { var ja = e.target.closest && e.target.closest('a[href^="#"]'); if (ja && el.contains(ja)) { e.preventDefault(); e.stopPropagation(); var jt = el.querySelector(ja.getAttribute('href')); if (jt) jt.scrollIntoView(); return; }
        if (e.target === el || e.target.closest('[data-lgl-close]')) close(false); });
      var key = function (e) { if (e.key === 'Escape') { e.preventDefault(); close(false); } };
      document.addEventListener('keydown', key, true);
      open = { el: el, key: key, opener: opener, ovH: document.documentElement.style.overflow, ovB: document.body.style.overflow };
      document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
      document.body.appendChild(el);
      try { history.pushState({ stepsyLegal: 1 }, '', location.href); } catch (e) { }
      requestAnimationFrame(function () { el.classList.add('on'); });
      el.querySelector('.lgl-x').focus({ preventScroll: true });
      if (section) { var tgt = el.querySelector('#' + section + (en ? '-en' : '-ar')); if (tgt) setTimeout(function () { tgt.scrollIntoView(); }, 60); }
    });
  }
  window.addEventListener('popstate', function () { if (open) close(true); });
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href');
    var m = /^(?:\/)?(legal|terms|privacy)(?:\.html)?(?:#(terms|privacy))?$/.exec(h); if (!m) return;
    e.preventDefault();
    show('legal.html', a, m[1] === 'legal' ? m[2] : m[1]);
  });
})();
;
/* ==== login.v2.js ==== */
/* login v2 - back link, remember-email (localStorage, never the password) */
(function(){
  var KEY='stepsy-email';
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
  ready(function(){
    var card=document.querySelector('.pt-login');
    /* header "home" button: when the student is not signed in, it goes to the public site */
    if(/(student|teacher|admin|login)(\.html)?$/.test(location.pathname)){
      var isAuthed=function(){
        var a=false;
        try{
          for(var i=0;i<localStorage.length;i++){
            var k=localStorage.key(i);
            if(/-auth-token$/.test(k)){var v=localStorage.getItem(k);if(v&&v!=='null'&&v.length>10)a=true}
          }
        }catch(e){}
        return a;
      };
      var fixHome=function(){
        var home=document.querySelector('.nav-in a.nav-home');
        if(!home)return;
        if(!isAuthed()||document.querySelector('.pt-login'))home.setAttribute('href','index.html');
      };
      fixHome();
      /* the page script may repaint the header later, so keep re-applying for a few seconds */
      var ticks=0,t=setInterval(function(){fixHome();if(++ticks>10)clearInterval(t)},400);
      /* signed out: the header "home" button always goes to the public site */
      document.addEventListener('click',function(e){
        var a=e.target&&e.target.closest?e.target.closest('.nav-in a.nav-home'):null;
        if(!a)return;
        if(isAuthed())return;
        e.preventDefault();
        location.href='index.html';
      },true);
    }
    if(!card)return;
    var form=card.querySelector('.pt-form');
    var isRolePage=!!card.querySelector('.pt-roles');
    var back=document.createElement('a');
    back.className='pt-backlink';
    back.href=isRolePage?'index.html':'login.html';
    var isEn=function(){return document.documentElement.lang==='en'};
    var label=function(){
      return isEn()
        ? (isRolePage?'\u2190 Back to the site':'\u2190 Back to role choice')
        : (isRolePage?'\u2192 \u0627\u0644\u0631\u062c\u0648\u0639 \u0644\u0644\u0645\u0648\u0642\u0639':'\u2192 \u0627\u0644\u0631\u062c\u0648\u0639 \u0644\u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062f\u0648\u0631');
    };
    back.textContent=label();
    var h1=card.querySelector('.pt-h');
    if(h1){
      var top=document.createElement('div');
      top.className='pt-top';
      h1.parentNode.insertBefore(top,h1);
      top.appendChild(h1);
      top.appendChild(back);
    }else{
      card.insertBefore(back,card.firstChild);
    }
    var relabel=function(){back.textContent=label()};
    try{new MutationObserver(relabel).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
    var lb=document.getElementById('lang');
    if(lb)lb.addEventListener('click',function(){setTimeout(relabel,120);setTimeout(relabel,700)});
    if(!form)return;
    var email=form.querySelector('input[name=email]');
    if(!email)return;
    var emailLabel=email.closest('label')||email;
    var pass=form.querySelector('input[type=password]');
    var passLabel=pass?(pass.closest('label')||pass):null;
    var row=document.createElement('label');
    row.className='pt-remember';
    row.innerHTML='<input type="checkbox" id="rememberEmail"><span></span>';
    var anchor=passLabel||emailLabel;
    anchor.parentNode.insertBefore(row,anchor.nextSibling);
    var remSpan=row.querySelector('span');
    var setRem=function(){
      if(!remSpan)return;
      remSpan.textContent=isEn()?'Remember my ID or email on this device':'\u0627\u062d\u0641\u0638 \u0627\u0644\u0640ID \u0623\u0648 \u0627\u0644\u0625\u064a\u0645\u064a\u0644 \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632';
    };
    setRem();
    try{new MutationObserver(setRem).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
    var lb2=document.getElementById('lang');
    if(lb2)lb2.addEventListener('click',function(){setTimeout(setRem,120);setTimeout(setRem,700)});
    var cb=row.querySelector('input');
    try{var saved=localStorage.getItem(KEY);if(saved){email.value=saved;cb.checked=true}}catch(e){}
    function persist(){
      try{if(cb.checked&&email.value.trim())localStorage.setItem(KEY,email.value.trim());else if(!cb.checked)localStorage.removeItem(KEY)}catch(e){}
    }
    cb.addEventListener('change',persist);
    form.addEventListener('submit',persist,true);
    var btn=form.querySelector('button[type=submit]');
    if(btn)btn.addEventListener('click',persist);
  });
})();
;
/* ==== loginguard.v1.js ==== */
/* loginguard v1 - the login screen never waits silently */
(function(){
  var LIMIT=20000;
  function isEn(){return document.documentElement.lang==='en'}
  function txt(){return isEn()
    ? 'This is taking longer than usual. Check your connection and try again.'
    : '\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u064a\u0627\u062e\u062f \u0648\u0642\u062a \u0623\u0637\u0648\u0644 \u0645\u0646 \u0627\u0644\u0645\u0639\u062a\u0627\u062f. \u0631\u0627\u062c\u0639 \u0627\u062a\u0635\u0627\u0644\u0643 \u0628\u0627\u0644\u0625\u0646\u062a\u0631\u0646\u062a \u0648\u062d\u0627\u0648\u0644 \u062a\u0627\u0646\u064a.'}
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
  ready(function(){
    var card=document.querySelector('.pt-login');
    var form=card&&card.querySelector('.pt-form');
    if(!card||!form)return;
    var timer=null;
    function appReady(){
      var lv=document.getElementById('live');
      return !!(lv&&lv.textContent.trim().length>80);
    }
    function warn(){
      if(appReady())return;
      var host=(getComputedStyle(card).display!=='none')?card:document.getElementById('live');
      if(!host||host.querySelector('.lg-warn'))return;
      var p=document.createElement('p');
      p.className='pt-msg err lg-warn';
      p.setAttribute('role','alert');
      p.textContent=txt();
      p.style.display='flex';
      host.insertBefore(p,host.firstChild);
      var btn=form.querySelector('button[type=submit]');
      if(btn)btn.disabled=false;
    }
    form.addEventListener('submit',function(){
      if(timer)clearTimeout(timer);
      timer=setTimeout(function(){timer=null;warn()},LIMIT);
    },true);
    Array.prototype.forEach.call(document.querySelectorAll('script[src*="supabase"]'),function(s){
      s.addEventListener('error',function(){setTimeout(warn,50)});
    });
    try{
      var lv=document.getElementById('live');
      if(lv)new MutationObserver(function(){if(timer&&appReady()){clearTimeout(timer);timer=null}}).observe(lv,{childList:true,subtree:true});
    }catch(e){}
  });
})();
;
/* ==== digits.v1.js ==== */
/* digits v1 - show latin digits everywhere in the interface (text and placeholders).
   Skips script/style/inputs and any element marked data-nodigits. Idempotent. */
(function () {
  var RE = /[\u0660-\u0669\u06F0-\u06F9]/;
  var REG = /[\u0660-\u0669\u06F0-\u06F9]/g;
  function conv(s) {
    return s.replace(REG, function (c) {
      var n = c.charCodeAt(0);
      if (n >= 0x0660 && n <= 0x0669) return String(n - 0x0660);
      return String(n - 0x06F0);
    });
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function doAttrs(el) {
    if (!el.getAttribute) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (v && RE.test(v)) el.setAttribute(a, conv(v));
    }
  }
  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (t && RE.test(t)) { var n = conv(t); if (n !== t) node.nodeValue = n; }
      return;
    }
    if (node.nodeType !== 1) return;
    if (SKIP[node.tagName] === 1) { doAttrs(node); return; }
    if (node.hasAttribute && node.hasAttribute('data-nodigits')) return;
    doAttrs(node);
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }
  function run() {
    try { walk(document.body || document.documentElement); } catch (e) {}
  }
  function ready(f) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f);
    else f();
  }
  ready(function () {
    run();
    setTimeout(run, 300);
    setTimeout(run, 1200);
    setTimeout(run, 3000);
    try {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'characterData') walk(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  });
})();
;
