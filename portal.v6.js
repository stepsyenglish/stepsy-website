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
      v_prog: 'خلصت ٣ من ٩ مستويات',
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
