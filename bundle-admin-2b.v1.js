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
      nav_home: 'الرئيسية', nav_students: 'الطلاب', nav_teachers: 'المدرسين', nav_admins: 'الإدارة', nav_groups: 'المجموعات',
      nav_chat: 'إدارة الشات',
      mark_paid_zero: 'الصف ده مبلغه صفر — مفيش حاجة تتسدد.',
      nav_requests: 'الطلبات', nav_money: 'الفلوس', nav_content: 'المحتوى', nav_reports: 'التقارير', nav_settings: 'الإعدادات', nav_owner: 'إعدادات المالك', nav_hw: 'الواجبات',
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
      st_students_note: 'من {c}', st_groups_note: 'على 12 مستوى', st_requests_note: 'مستنية ردك', st_due_note: 'لسه متحصّلش', all_months: 'كل الشهور',
      attn_signups: '{n} طلب تسجيل جديد', attn_signups_sub: 'محتاجين مراجعة وتحويل لحساب',
      attn_receipts: '{n} إيصال مستني تأكيد', attn_receipts_sub: 'الطلبة رفعوا إيصالات الدفع',
      attn_late: 'طالب واحد متأخر في الدفع', attn_late_many: '{n} طالب متأخر في الدفع', attn_late_sub: 'عليهم مستحقات الشهر ده',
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
      g_students: '{n} طالب', g_schedule: 'الميعاد', g_duration: 'مدة الحصة', g_days: 'أيام الحصة', g_start: 'وقت البداية', g_teacher: 'المدرس', g_link: 'لينك الحصة',
      no_groups: 'لسه مفيش مجموعات', no_groups_sub: 'أضف أول مجموعة وابدأ تضيف طلاب فيها.',
      pay_mode: 'طريقة الحساب', pay_per_session: 'بالحصة', pay_hourly: 'بالساعة', pay_salaried: 'راتب شهري',
      hourly_rate: 'سعر الساعة', pay_note: 'طريقة الحساب بتتغير من هنا. الحساب نفسه لسه بالحصة لحد ما يتفعّل غير كده.',
      g_kind: 'نوع المجموعة', g_kind_group: 'مجموعة', g_kind_private: 'برايفت', g_kind_unset: 'غير محدد',
      g_kind_req: 'اختار نوع المجموعة', g_all: 'الكل', g_kind_only_group: 'مجموعة', g_kind_only_private: 'برايفت',
      g_extra: 'أضف حصة زيادة', g_extra_hint: 'الحصة دي مش من الـ٨، بتتسجل كحصة زيادة على المستوى.', g_extra_ok: 'اتضافت حصة زيادة',
      g_extra_date: 'تاريخ الحصة', g_extra_time: 'وقتها',
      gen_level: 'ولّد حصص المستوى ({n} حصص)', gen_level_q: 'هنولّد لحد {n} حصص للمستوى ده، من أول حصة جاية. لو المستوى خلص {n} حصص مش هيتولّد حاجة.', gen_mock: 'المعاينة مش بتولّد حصص حقيقية',
      g_live_tab: 'المجموعات ({n})', g_deleted_tab: 'المحذوفة ({n})', g_delete: 'حذف المجموعة',
      g_delete_warn: '{c}. لو حذفتها، الطلاب هيتشالوا منها ويفضلوا في سجل الطلاب من غير مجموعة. تقدر ترجّع المجموعة بعدين، بس الطلاب مش هيرجعوا لوحدهم.',
      g_reason: 'سبب الحذف', g_reason_short: 'اكتب سبب (٣ حروف على الأقل)', g_deleted_ok: 'المجموعة اتنقلت للمحذوفة',
      g_restore: 'رجّع', g_purge: 'حذف نهائي', g_deleted_by: 'اتشالت بواسطة {who} · {when}',
      g_restored: 'المجموعة رجعت', g_purge_q: 'حذف نهائي؟ مش هيرجع تاني.', g_none_deleted: 'مفيش مجموعات محذوفة',
      g_restore_note: 'الطلاب اللي كانوا فيها مش هيرجعوا معاها.',
      edit_group: 'بيانات المجموعة', gen_month: 'ولّد حصص الشهر', gen_done: 'اتولدت {n} حصة', roster: 'طلاب المجموعة',
      zoom_link: 'لينك الحصة (Zoom)',
      zoom_hint: 'الطالب بيشوف اللينك ده على كل حصة قادمة في «جدولي» وفي كارت «الحصة الجاية». لازم يبدأ بـ https://',
      zoom_bad: 'لينك الحصة لازم يبدأ بـ https://، واللينك ما اتحفظش.',

      /* requests */
      requests_sub: 'كل اللي مستني ردك، في مكان واحد', tab_signups: 'تسجيل جديد', tab_student_reqs: 'طلبات الطلبة', tab_teacher_leave: 'إجازات المدرسين', tab_deleted_signups: 'المحذوفة',
      lv_teacher: 'المدرس', lv_from: 'من تاريخ', lv_to: 'لتاريخ', lv_reason: 'السبب', lv_status: 'الحالة',
      leave_none: 'مفيش طلبات إجازة', leave_none_sub: 'أول ما مدرس يطلب إجازة هتلاقيها هنا.',
      leave_open: 'مستنية', leave_done: 'مقبولة', leave_rejected: 'مرفوضة',
      leave_approve: 'يعتمد الإجازات', leave_set: 'الإجازة اتحدثت', leave_fail: 'التحديث مشي — جرّب تاني',
      /* the button says what it does; the tag beside it says what the request is */
      leave_btn_ok: 'اعتمد', leave_btn_no: 'ارفض',
      st_nothing: 'مفيش مستحق', st_upcoming: 'قادم', st_overdue: 'متأخر', st_unknown: 'محتاج مراجعة',
      role_confirm: 'تشيل الدور ده؟', role_refused: 'مش مسموح تغيّر دور المالك',
      name_en: 'الاسم بالإنجليزي', name_en_hint: 'مقترح تلقائي من الاسم العربي — عدّله لو مش مظبوط',
      th_city: 'المدينة', th_test: 'المستوى المبدئي', th_type: 'النوع', th_body: 'الطلب',
      st_new: 'جديد', st_contacted: 'اتكلمنا معاه', st_rejected: 'مرفوض', st_converted: 'بقى حساب', st_open: 'مفتوح', st_done: 'اتنفذ',
      convert: 'حوّله لحساب', convert_q: 'نعمل حساب لـ {n}؟ هنبعتله رابط يعيّن كلمة السر.', converted: 'اتعمل الحساب',
      wa: 'واتساب', signup_none: 'مفيش طلبات تسجيل جديدة', signup_none_sub: 'أول ما حد يسجل من الموقع هتلاقيه هنا.',
      email_copy: 'نسخ', email_copied: 'الإيميل اتنسخ', email_none: 'مفيش إيميل',
      del_signup: 'حذف', del_signup_t: 'حذف طلب تسجيل', del_signup_q: 'الطلب هيختفي من القائمة ومن العدادات، ويفضل محفوظ بسبب الحذف ومين مسحه ووقته في سجل التعديلات.',
      del_signup_hint: 'الطلب: {n}', del_none: 'مفيش طلبات محذوفة', del_none_sub: 'الطلب اللي بتحذفه بيفضل محفوظ هنا بسبب الحذف ومين مسحه.', del_by: 'مسحه', del_when: 'وقت الحذف', restore_signup: 'استرجاع', restored: 'الطلب رجع للقائمة', restore_fail: 'الاسترجاع مشي — جرّب تاني', del_reason: 'سبب الحذف', del_reason_hint: 'إجباري، ٣ حروف على الأقل — السجل بيحفظ نسخة من الطلب.',
      del_leave: 'حذف', del_leave_t: 'حذف طلب إجازة', del_leave_q: 'الطلب هيسيب قائمة الإجازات ويروح سلة المحذوفات.', del_leave_hint: 'الإجازة: {n}', del_leave_done: 'الطلب اتحذف وراح سلة المحذوفات', del_leave_fail: 'الحذف مشي — جرّب تاني',
      deleted_signups_h: 'طلبات التسجيل المحذوفة', deleted_leaves_h: 'إجازات محذوفة', select_all: 'تحديد الكل', select_one: 'تحديد',
      purge_sel: 'حذف نهائي', purge_t: 'حذف نهائي', purge_q: 'الحذف النهائي مش بيرجع.', purge_warn: '{c} هيتشال من الداتا خالص، ومش هينفع نرجّعه بعد كده.', purge_go: 'امسح خالص', purge_done: 'اتمسح {n} طلب خالص', purge_part: 'اتمسح {ok} من {n} — الباقي فشل',
      del_reason_short: 'اكتب سبب الحذف الأول', del_signup_done: 'الطلب اتشال من القائمة', del_signup_fail: 'الحذف ماحصلش — جرّب تاني',
      req_none: 'مفيش طلبات مفتوحة', req_none_sub: 'طلبات الإجازة والاستفسار بتوصل هنا.',
      panel_request: 'تفاصيل الطلب', nobody: 'بدون اسم', rq_student: 'الطالب', rq_type: 'نوع الطلب', rq_date: 'تاريخ الطلب', rq_body: 'نص الطلب', rq_status: 'الحالة', rq_handled: 'اتعامل معاه', rq_none_body: 'الطلب ده مفيش معاه نص.',
      name_en: 'الاسم بالإنجليزي', name_en_hint: 'مقترح تلقائي من الاسم العربي — عدّله لو مش مظبوط',
      rq_new_names: 'الأسماء المطلوبة',
      type_name_change: 'تغيير اسم',
      mark_done: 'اتنفذ', reject: 'رفض', need_email: 'الطلب مالوش إيميل، مينفعش يتحوّل لحساب',

      /* money */
      money_sub: 'التحصيل والإيصالات ومستحقات المدرسين', tab_payments: 'دفعات الطلبة', tab_payroll: 'مستحقات المدرسين', tab_receipts: 'الإيصالات',
      receipts_none: 'مفيش إيصالات مرفوعة لسه', receipts_none_sub: 'أول ما طالب يرفع إيصال تحويل، أو ترفعه إنت من صف الدفعة، هيظهر هنا.', receipts_sub: 'الإيصال اللي اتدفع بيه، جنب حالة الدفع',
      pay_paid: 'اتحصّل', pay_partial: 'جزئي', pay_due: 'متأخر', pay_unpaid: 'غير مدفوع', pay_wait: 'إيصالات مستنية',
      pay_due_now: 'دفعات متأخرة', pay_due_next: 'قادم', pay_due_note: 'دفعات متأخرة = ميعادها النهاردة أو فات، قادم = ميعاده لسه جاي',
      th_period: 'الشهر', th_method: 'طريقة الدفع', th_due: 'مستحق', th_paid_on: 'تاريخ التحصيل',
      confirm_pay: 'تأكيد الدفعة', open_receipt: 'الإيصال', upload_receipt: 'ارفع إيصال', replace_receipt: 'استبدل الإيصال', receipt_saved: 'الإيصال اتحفظ', receipt_big: 'الملف أكبر من ٥ ميجا', receipt_type: 'ارفع صورة JPG أو PNG أو PDF', remind: 'تذكير واتساب', record_pay: 'تسجيل الدفعة',
      err: 'حصلت مشكلة، جرّب تاني', no_perm: 'مش مسموح بالعملية دي', pay_mark_q: 'تأكيد إن الدفعة اتحصّلت؟', mark_paid: 'اتدفع النهاردة',
      bulk_sel: 'مختار {n}', bulk_group: 'نقل لمجموعة', bulk_level: 'تحديد المستوى', bulk_apply: 'تطبيق', bulk_clear: 'إلغاء التحديد', bulk_pick: 'اختار مجموعة أو مستوى الأول', bulk_reason: 'تعديل بالجملة من صفحة الطلاب', recent_h: 'آخر طلاب فتحتهم', owes_h: 'مستحق عليهم الشهر ده', owes_none: 'مفيش مستحقات على حد الشهر ده', next_action: 'الخطوة الجاية', na_owes: 'عليه {m}', na_wait: 'إيصال مستني تأكيدك', na_ok: 'مفيش مستحقات عليه',
      empty_pay: 'مفيش دفعات مطابقة', empty_pay_sub: 'غيّر الفلتر أو سجّل دفعة جديدة.',
      load_fail: 'في بيانات مش رجعت من السيرفر — دي مش كل حاجة.', reload: 'تحديث',
      pay_confirm_q: 'تأكيد إن الدفعة وصلت؟', pay_recorded: 'الدفعة اتسجلت',
      payroll_note: 'المستحق بيتحسب حسب طريقة الحساب: بالحصة = عدد الحصص × أجر الحصة، بالساعة = مجموع دقايق الحصص ÷ ٦٠ × سعر الساعة، وبراتب شهري = الراتب مقسوم على أيام الشهر بعدد الأيام اللي شغال فيها.', th_sessions_n: 'الحصص', th_due_amt: 'المستحق',
      pay_teacher: 'علّم إنه اتدفع', payroll_paid: 'مدفوع', payroll_none: 'مفيش مستحقات الشهر ده',
      remind_msg: 'تذكير ودّي: دفعة شهر {period} ({amount} جنيه) لسه مستنية. لو حوّلت خلاص ابعتلنا صورة التحويل. شكراً!',

      /* content */
      content_sub: 'الإعلانات والرسايل التلقائية', tab_anns: 'الإعلانات', tab_reminders: 'الرسايل التلقائية',
      new_ann: 'إعلان جديد', ann_title: 'العنوان', ann_body: 'نص الإعلان', ann_aud: 'مين يشوفه',
      aud_all: 'الكل', aud_students: 'الطلاب', aud_teachers: 'المدرسين', aud_group: 'مجموعة', aud_level: 'مستوى',
      publish_now: 'انشره دلوقتي', publish_later: 'وقت النشر', pin: 'ثبّت', unpin: 'شيل التثبيت',
      archive: 'أرشف', restore: 'رجّعه', pinned: 'مثبت', archived: 'مؤرشف', suspended: 'موقوف', active: 'شغال', scheduled: 'مجدول',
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
      team_role: 'الدور', team_roles: 'الأدوار', personal_data: 'بيانات شخصية', finance_totals: 'أرقام التحصيل', finance_on: 'أرقام التحصيل مسموحة', perm_on: 'مسموح', save_failed: 'تعذر الحفظ', tscore_rated: 'عدد التقييمات',
      perm_limited: 'شايف الأقسام المسموح لدورك بيها بس. الباقي بيتظبط من الإعدادات عند المالك.',
      perms_hint: 'علّم على الصلاحية عشان تدّيها للدور. المالك دايمًا عنده كل حاجة.',
      perm_reset: 'رجّع الافتراضي', perm_saved: 'الصلاحية اتحدثت', perm_owner_ro: 'ثابت للمالك',
      no_perm: 'مش مسموح لك بالإجراء ده',
      roles: { owner: 'مالك', manager: 'مدير', supervisor: 'مشرف', operations: 'تشغيل', finance: 'حسابات', marketing: 'تسويق', support: 'دعم' },
      role_student: 'طالب', role_teacher: 'مدرس', role_admin: 'إدارة'
    },
    en: {
      app: 'Admin',
      nav_home: 'Home', nav_students: 'Students', nav_teachers: 'Teachers', nav_admins: 'Admins', nav_groups: 'Groups',
      nav_chat: 'Chat admin',
      mark_paid_zero: 'This row is zero — there is nothing to settle.',
      nav_requests: 'Requests', nav_money: 'Money', nav_content: 'Content', nav_reports: 'Reports', nav_settings: 'Settings', nav_owner: 'Owner settings', nav_hw: 'Homework',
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
      st_students_note: 'of {c} enrolled', st_groups_note: 'across 12 levels', st_requests_note: 'waiting on you', st_due_note: 'not collected yet', all_months: 'All months',
      attn_signups: '{n} new sign-up requests', attn_signups_sub: 'Review them and turn them into accounts',
      attn_receipts: '{n} receipts to confirm', attn_receipts_sub: 'Students uploaded payment receipts',
      attn_late: '{n} student overdue on payment', attn_late_many: '{n} students overdue on payment', attn_late_sub: 'They owe for this month',
      attn_reqs: '{n} open student requests', attn_reqs_sub: 'Leave and question requests waiting for a reply',
      attn_rate: '{n} teachers to rate', attn_rate_sub: 'Not rated this month yet',
      go: 'Open', go_requests: 'See requests', go_money: 'Review money', go_students: 'See students', go_rate: 'Rate',

      students_sub: '{n} students enrolled', add_student: 'Add student', search_students: 'Search by name, email or ID…',
      f_group: 'All groups', f_course: 'All courses', course: 'Course', level_in_course: 'Level in course', f_level: 'All levels', f_pay: 'All payment states',
      th_student: 'Student', th_group: 'Group', th_level: 'Level', th_progress: 'Progress', th_pay: 'Last payment',
      paid: 'Paid', partial: 'Partial', due: 'Overdue', none_pay: 'No payment',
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
      g_students: '{n} students', g_schedule: 'Schedule', g_duration: 'Session length', g_days: 'Session days', g_start: 'Start time', g_teacher: 'Teacher', g_link: 'Class link',
      no_groups: 'No groups yet', no_groups_sub: 'Create the first group, then add students to it.',
      pay_mode: 'How pay is worked out', pay_per_session: 'Per session', pay_hourly: 'Per hour', pay_salaried: 'Monthly salary',
      hourly_rate: 'Hourly rate', pay_note: 'The mode is set here. The calculation stays per session until a mode is switched on.',
      g_kind: 'Group type', g_kind_group: 'Group', g_kind_private: 'Private', g_kind_unset: 'Not set',
      g_kind_req: 'Choose the group type', g_all: 'All', g_kind_only_group: 'Group', g_kind_only_private: 'Private',
      g_extra: 'Add an extra session', g_extra_hint: 'This one is not part of the 8; it is recorded as an extra on this level.', g_extra_ok: 'Extra session added',
      g_extra_date: 'Session date', g_extra_time: 'Time',
      gen_level: 'Generate this level ({n} sessions)', gen_level_q: 'This creates up to {n} sessions for this level, starting from the next scheduled session. A level that already has its {n} gets nothing.', gen_mock: 'Preview does not create real sessions',
      g_live_tab: 'Groups ({n})', g_deleted_tab: 'Deleted ({n})', g_delete: 'Delete group',
      g_delete_warn: '{c}. Deleting it removes them from the group; they stay in the students register with no group. You can restore the group later, but the students will not be put back automatically.',
      g_reason: 'Reason for deleting', g_reason_short: 'Write a reason (at least 3 characters)', g_deleted_ok: 'Group moved to Deleted',
      g_restore: 'Restore', g_purge: 'Delete for good', g_deleted_by: 'Deleted by {who} · {when}',
      g_restored: 'Group restored', g_purge_q: 'Delete for good? This cannot be undone.', g_none_deleted: 'No deleted groups',
      g_restore_note: 'Students who were in it will not come back with it.',
      edit_group: 'Group details', gen_month: 'Generate month sessions', gen_done: '{n} sessions created', roster: 'Students in this group',
      zoom_link: 'Session link (Zoom)',
      zoom_hint: 'Students see this link on every upcoming session in "My schedule" and in the "Next session" card. It must start with https://',
      zoom_bad: 'The session link must start with https:// - nothing was saved.',

      requests_sub: 'Everything waiting on your reply, in one place', tab_signups: 'New sign-ups', tab_student_reqs: 'Student requests', tab_teacher_leave: 'Teacher leave', tab_deleted_signups: 'Deleted',
      lv_teacher: 'Teacher', lv_from: 'From', lv_to: 'To', lv_reason: 'Reason', lv_status: 'Status',
      leave_none: 'No leave requests', leave_none_sub: 'A teacher leave request lands here.',
      leave_open: 'Pending', leave_done: 'Approved', leave_rejected: 'Rejected',
      leave_approve: 'Approves leave', leave_set: 'Leave updated', leave_fail: 'The update did not go through — try again',
      leave_btn_ok: 'Approve', leave_btn_no: 'Reject',
      st_nothing: 'Nothing due', st_upcoming: 'Upcoming', st_overdue: 'Overdue', st_unknown: 'Needs review',
      role_confirm: 'Remove this role?', role_refused: 'Only an owner can change an owner role',
      name_en: 'Name in English', name_en_hint: 'Suggested from the Arabic name — edit it if it is wrong',
      th_city: 'City', th_test: 'Entry level', th_type: 'Type', th_body: 'Request',
      st_new: 'New', st_contacted: 'Contacted', st_rejected: 'Rejected', st_converted: 'Account made', st_open: 'Open', st_done: 'Done',
      convert: 'Turn into account', convert_q: 'Create an account for {n}? They get a link to set a password.', converted: 'Account created',
      wa: 'WhatsApp', signup_none: 'No new sign-up requests', signup_none_sub: 'The moment someone signs up on the site they land here.',
      email_copy: 'Copy', email_copied: 'Email copied', email_none: 'No email',
      del_signup: 'Delete', del_signup_t: 'Delete sign-up', del_signup_q: 'The request leaves the list and the counters, and stays saved with the reason, who deleted it and when in the audit log.',
      del_signup_hint: 'Request: {n}', del_none: 'No deleted sign-ups', del_none_sub: 'A sign-up you delete stays here with the reason and who removed it.', del_by: 'Deleted by', del_when: 'Deleted at', restore_signup: 'Restore', restored: 'The request is back in the list', restore_fail: 'The restore did not go through — try again', del_reason: 'Reason for deleting', del_reason_hint: 'Required, at least 3 characters — the log keeps a copy of the request.',
      del_leave: 'Delete', del_leave_t: 'Delete leave request', del_leave_q: 'The request leaves the leave list and moves to the Deleted basket.', del_leave_hint: 'Leave: {n}', del_leave_done: 'Request deleted and moved to the basket', del_leave_fail: 'The delete did not go through — try again',
      deleted_signups_h: 'Deleted sign-up requests', deleted_leaves_h: 'Deleted leave requests', select_all: 'Select all', select_one: 'Select',
      purge_sel: 'Delete for good', purge_t: 'Delete for good', purge_q: 'This cannot be undone.', purge_warn: '{c} will be removed from the data completely and cannot be brought back.', purge_go: 'Delete permanently', purge_done: '{n} request(s) removed for good', purge_part: 'Removed {ok} of {n} — the rest failed',
      del_reason_short: 'Write the reason first', del_signup_done: 'Request removed from the list', del_signup_fail: 'The delete did not go through — try again',
      req_none: 'No open requests', req_none_sub: 'Leave and question requests arrive here.',
      panel_request: 'Request details', nobody: 'No name', rq_student: 'Student', rq_type: 'Request type', rq_date: 'Requested', rq_body: 'Request text', rq_status: 'Status', rq_handled: 'Handled', rq_none_body: 'This request has no text.',
      name_en: 'Name in English', name_en_hint: 'Suggested from the Arabic name — edit it if it is wrong',
      rq_new_names: 'Requested names',
      type_name_change: 'Name change',
      mark_done: 'Done', reject: 'Reject', need_email: 'This request has no email, so it cannot become an account',

      money_sub: 'Collections, receipts and teacher pay', tab_payments: 'Student payments', tab_payroll: 'Teacher pay', tab_receipts: 'Receipts',
      receipts_none: 'No receipts uploaded yet', receipts_none_sub: 'When a student uploads a transfer receipt, or you add one on a payment row, it shows here.', receipts_sub: 'The receipt used to pay, next to its payment status',
      pay_paid: 'Collected', pay_partial: 'Partial', pay_due: 'Overdue', pay_unpaid: 'Unpaid', pay_wait: 'Receipts to confirm',
      pay_due_now: 'Overdue payments', pay_due_next: 'Upcoming', pay_due_note: 'Overdue payments = the date is today or past, Upcoming = the date is still ahead',
      th_period: 'Month', th_method: 'Method', th_due: 'Due', th_paid_on: 'Paid on',
      confirm_pay: 'Confirm payment', open_receipt: 'Receipt', upload_receipt: 'Add receipt', replace_receipt: 'Replace receipt', receipt_saved: 'Receipt saved', receipt_big: 'File is larger than 5 MB', receipt_type: 'Upload a JPG, PNG or PDF', remind: 'WhatsApp reminder', record_pay: 'Record payment',
      err: 'Something went wrong, try again', no_perm: 'You are not allowed to do that', pay_mark_q: 'Mark this payment as paid?', mark_paid: 'Mark paid today',
      bulk_sel: '{n} selected', bulk_group: 'Assign group', bulk_level: 'Set level', bulk_apply: 'Apply', bulk_clear: 'Clear', bulk_pick: 'Pick a group or a level first', bulk_reason: 'Bulk change from the students page', recent_h: 'Recently opened', owes_h: 'Who owes this month', owes_none: 'Nobody owes for this month', next_action: 'Next action', na_owes: 'owes {m}', na_wait: 'A receipt is waiting for your confirmation', na_ok: 'No payment due',
      empty_pay: 'No payments match', empty_pay_sub: 'Change the filter or record a new payment.',
      load_fail: 'Some data did not load from the server — this is not everything.', reload: 'Refresh',
      pay_confirm_q: 'Confirm the money arrived?', pay_recorded: 'Payment recorded',
      payroll_note: 'Due follows the pay mode: per session = sessions × rate per session; hourly = total session minutes ÷ 60 × hourly rate; monthly salary = the salary split by the days of the month, counting the days they are on payroll.', th_sessions_n: 'Sessions', th_due_amt: 'Due',
      pay_teacher: 'Mark as paid', payroll_paid: 'Paid', payroll_none: 'Nothing due this month',
      remind_msg: 'Quick reminder: the payment for {period} ({amount} EGP) is still open. If you already transferred it, send us the receipt. Thank you!',

      content_sub: 'Announcements and automatic messages', tab_anns: 'Announcements', tab_reminders: 'Automatic messages',
      new_ann: 'New announcement', ann_title: 'Title', ann_body: 'Announcement text', ann_aud: 'Who sees it',
      aud_all: 'Everyone', aud_students: 'Students', aud_teachers: 'Teachers', aud_group: 'A group', aud_level: 'A level',
      publish_now: 'Publish now', publish_later: 'Publish at', pin: 'Pin', unpin: 'Unpin',
      archive: 'Archive', restore: 'Restore', pinned: 'Pinned', archived: 'Archived', suspended: 'Suspended', active: 'Active', scheduled: 'Scheduled',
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
      team_role: 'Role', team_roles: 'Roles', personal_data: 'Personal data', finance_totals: 'Collection totals', finance_on: 'Collection totals allowed', perm_on: 'Allowed', save_failed: 'Could not save', tscore_rated: 'Ratings',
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
  /* "من ٣ ساعات" / "من ١٣ ساعة": the unit follows the count, the same rule as everywhere else */
  function agoUnit(k, one, two, few, many) {
    if (k === 1) return one;
    if (k === 2) return two;
    return arNum(k) + ' ' + (k >= 3 && k <= 10 ? few : many);
  }
  function relTime(v) {
    var d = dateOf(v); if (!d) return '';
    var diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 90) return lang() === 'ar' ? 'دلوقتي' : 'just now';
    if (diff < 3600) { var m = Math.max(1, Math.round(diff / 60)); return lang() === 'ar' ? 'من ' + agoUnit(m, 'دقيقة واحدة', 'دقيقتين', 'دقايق', 'دقيقة') : m + 'm ago'; }
    if (diff < 86400) { var h = Math.round(diff / 3600); return lang() === 'ar' ? 'من ' + agoUnit(h, 'ساعة واحدة', 'ساعتين', 'ساعات', 'ساعة') : h + 'h ago'; }
    if (diff < 86400 * 7) { var dd = Math.round(diff / 86400); return lang() === 'ar' ? 'من ' + agoUnit(dd, 'يوم واحد', 'يومين', 'أيام', 'يوم') : dd + 'd ago'; }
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
  /* "السبت · 6:00 م" built from the columns the session generator actually uses */
  function groupWhen(g) {
    var parts = [];
    var ds = (g && g.days) || [];
    if (ds.length) {
      var names = ds.slice().sort(function (a, b) { return a - b; }).map(function (i) { return ht(DAY_AR[i], DAY_EN[i]); });
      parts.push(names.join(lang() === 'en' ? ', ' : ' و'));
    }
    /* the group's schedule is the days and the length only: no clock time (owner, 18 Dec).
       Session times still show on the sessions themselves. */
    if (g && g.duration_min) parts.push(durText(g.duration_min));
    return parts.join(lang() === 'en' ? ' · ' : '، ');
  }
  /* a group's schedule is days only (owner, 18 Dec): «السبت والتلات», never a clock time. The
     stored text may still carry one from before, so the hour is dropped here at render time. */
  function schedNoTime(s) {
    var out = String(s == null ? '' : s);
    out = out.replace(/[(\[\{]?\s*\d{1,2}(:\d{2})?\s*(a\.?m\.?|p\.?m\.?|مساءً?|صباحاً?|م|ص)\s*[)\]\}]?/gi, ' ');
    out = out.replace(/\s*\b\d{1,2}:\d{2}\b\s*$/g, '');
    out = out.replace(/\s*[-–—·،,]+\s*$/g, '');
    out = out.replace(/\s{2,}/g, ' ');
    out = out.replace(/^[\s،,·-]+|[\s،,·-]+$/g, '');
    return out;
  }
  function schedText(s) {
    if (!s) return '';
    var out = schedNoTime(s);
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
    chat: '<path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5V16.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/><path d="M8 9.5h8M8 12.5h5"/>',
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
    star: '<path d="M12 4l2.5 5.2 5.5.8-4 3.9 1 5.6L12 16.9 6.9 19.5l1-5.6-4-3.9 5.5-.8z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6a3 3 0 0 0-3 3v6.5A2.5 2.5 0 0 0 5.5 15"/>'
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

  /* Only Students filter controls are saved, scoped to this admin in this browser. */
  function studentFilterKey() {
    return ST.me && ST.me.id ? 'stepsy-student-filters-v1:' + ST.me.id : '';
  }
  function loadStudentFilters() {
    var key = studentFilterKey(), raw = {};
    if (!key) return;
    try { raw = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) {}
    ST.f.course = ['basic', 'advanced'].indexOf(raw.course) >= 0 ? raw.course : '';
    ST.f.level = /^(?:[1-9]|1[0-2])$/.test(String(raw.level || '')) ? String(raw.level) : '';
    if (ST.f.course && ST.f.level && courseOf(ST.f.level) !== ST.f.course) ST.f.level = '';
    ST.f.group = typeof raw.group === 'string' ? raw.group : '';
    ST.f.pay = ['paid', 'partial', 'due'].indexOf(raw.pay) >= 0 ? raw.pay : '';
    ST.f.showInactive = raw.showInactive === true;
  }
  function saveStudentFilters() {
    var key = studentFilterKey();
    if (!key) return;
    try {
      var saved = { course: ST.f.course, level: ST.f.level, group: ST.f.group, showInactive: ST.f.showInactive === true };
      if (!readOnly()) saved.pay = ST.f.pay;
      localStorage.setItem(key, JSON.stringify(saved));
    } catch (e) {}
  }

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
  /* the filter sheet reads the same on every screen: one badge on the «فلترة» button that counts
     what is actually applied, and one «امسح الفلتر» that clears all of it, search included. */
  function fltCount(o) { return Object.keys(o || {}).filter(function (k) { return o[k]; }).length; }
  function fltBadge(n) { return n > 0 ? ' · ' + arNum(n) : ''; }
  /* ST.perms holds {permission} objects, so a plain indexOf would answer false for a role that
     does hold the permission. This reads both shapes. */
  function canP(p) {
    if (ST.me && ST.me.admin_role === 'owner') return true;
    if (MOCK) return true;
    return (ST.perms || []).some(function (x) {
      var k = String((x && x.permission) || x || '');
      return k === p;
    });
  }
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
    /* 0 profiles */ function () { return window.pfAllProfiles ? window.pfAllProfiles() : sb.from('profiles').select('id,role,admin_role,full_name,name_en,email,phone,active,person_code,username,deleted_at,deleted_by,deleted_reason,restored_at').in('role', ['student', 'teacher', 'admin']); },
    /* 1 students */ function () { return sb.from('students').select('id,level,progress,group_id,level_no').order('created_at'); },
    /* 2 teachers */ function () { return sb.from('teachers').select('id,rate_per_session,hourly_rate,pay_mode,monthly_salary,payroll_start_on,payroll_end_on'); },
    /* 3 groups */ function () { return sb.from('groups').select('id,name,kind,level,level_no,schedule,teacher_id,join_url,days,start_time,duration_min,deleted_at,deleted_by,deleted_reason,restored_at,restored_by').order('name'); },
    /* 4 payments */ function () { return sb.from('payments').select('id,student_id,period,status,amount,method,reference,due_on,paid_on,receipt_path,created_at').order('created_at', { ascending: false }).limit(600); },
    /* 5 signups */ function () { return sb.from('signup_requests').select('id,created_at,name,whatsapp,email,test_level,city,status,note,converted_user_id,converted_person_code,deleted_at,deleted_by,deleted_reason,sheet_synced_at,sheet_error').order('created_at', { ascending: false }).limit(120); },
    /* 6 requests */ function () { return sb.from('requests').select('id,student_id,type,session_id,body,status,created_at,handled_at,new_name_ar,new_name_en').order('created_at', { ascending: false }).limit(200); },
    /* 7 announcements */ function () { return sb.from('announcements').select('id,title,body,audience,group_id,level_no,pinned,archived,publish_at,created_at').order('created_at', { ascending: false }).limit(80); },
    /* 8 audit */ function () { return sb.from('audit_log').select('at,actor,action,entity,entity_id,after').order('at', { ascending: false }).limit(120); },
    /* 9 user_roles */ function () { return sb.from('user_roles').select('user_id,role'); },
    /* 10 role_permissions */ function () { return sb.from('role_permissions').select('role,permission'); },
    /* 11 perm defaults */ function () { return sb.from('role_permission_defaults').select('role,permission'); },
    /* 12 perm catalog */ function () { return sb.from('permission_catalog').select('permission,group_key,label_ar,note_ar,label_en,note_en'); },
    /* 13 settings: reminders, the group defaults and the join window. One query, three keys */
    /* 13 reminders */ function () { return sb.from('settings').select('key,value').in('key', ['reminders', 'group_defaults', 'session_join', 'sessions_per_level', 'chat', 'grades_purge', 'free_test_window_days', 'rate_limits']); },
    /* 14 attendance */ function () { return sb.from('attendance_by_group').select('*'); },
    /* 15 absentees */ function () { return sb.from('attendance_absentees').select('*').limit(8); },
    /* 16 sales */ function () { return sb.from('sales_by_month').select('*').limit(12); },
    /* 17 payroll */ function () { return sb.from('teacher_payroll').select('*'); },
    /* 18 leaderboard */ function () { return sb.rpc('teacher_leaderboard'); },
    /* 19 my_perms */ function () { return sb.rpc('my_perms'); },
    /* 20 student prices */ function () { return sb.from('student_prices').select('student_id,level_no,amount,currency,note'); },
    /* 21 sessions */ function () { return sb.from('sessions').select('id,group_id,starts_at,held_on,status,duration_min,counts_toward_hours,counted_by,counted_at').order('starts_at', { ascending: false }).limit(600); },
    /* 22 personal grants */ function () { return sb.from('user_permissions').select('user_id,permission'); },
    /* 23 admin pay */ function () { return sb.from('admin_pay').select('user_id,monthly_salary,currency'); }
  ];
  var FIRST_WAVE = { 0: 1, 1: 1, 2: 1, 3: 1, 9: 1, 13: 1, 19: 1 };

  function applyFirst(slots) {
    var profs = rows(slots[0]), studs = rows(slots[1]), trs = rows(slots[2]);
    var sBy = {}; studs.forEach(function (s) { sBy[s.id] = s; });
    var tBy = {}; trs.forEach(function (x) { tBy[x.id] = x; });
    /* a soft-deleted student leaves every list, every counter and every picker; the row stays in
       the database with who deleted it and why, and the «المحذوفة» tab is the only place it shows */
    ST.studentsDeleted = profs.filter(function (p) { return p.role === 'student' && p.deleted_at; }).map(function (p) {
      return { id: p.id, full_name: p.full_name, name_en: p.name_en, email: p.email, person_code: p.person_code,
               deleted_at: p.deleted_at, deleted_reason: p.deleted_reason, deleted_by: p.deleted_by };
    });
    ST.students = profs.filter(function (p) { return p.role === 'student' && !p.deleted_at; }).map(function (p) {
      var s = sBy[p.id] || {};
      /* the level on screen is the one the student is actually on. level_no is what a pass and a
         closed level write; level is the older manual column, so a row that has both must show the
         higher one, never the stale one. */
      return { id: p.id, full_name: p.full_name, name_en: p.name_en, email: p.email, phone: p.phone, person_code: p.person_code, active: p.active !== false, level: (s.level_no == null || s.level_no === '' ? (Number(s.level) || 1) : Number(s.level_no)), level_no: (s.level_no == null || s.level_no === '' ? null : Number(s.level_no)), progress: s.progress || 0, group_id: s.group_id || null };
    });
    ST.teachers = profs.filter(function (p) { return p.role === 'teacher'; }).map(function (p) {
      var x = tBy[p.id] || {};
      return { id: p.id, full_name: p.full_name, name_en: p.name_en, email: p.email, phone: p.phone, person_code: p.person_code, active: p.active !== false, rate: x.rate_per_session || 0 , hourly: x.hourly_rate, payMode: x.pay_mode || 'per_session',
      monthly: x.monthly_salary == null ? null : Number(x.monthly_salary),
      payStart: x.payroll_start_on || '', payEnd: x.payroll_end_on || '' };
    });
    var roleMap = {};
    rows(slots[9]).forEach(function (x) { (roleMap[x.user_id] = roleMap[x.user_id] || []).push(x.role); });
    ST.admins = profs.filter(function (p) { return p.role === 'admin'; }).map(function (p) {
      return { id: p.id, full_name: p.full_name, name_en: p.name_en, email: p.email, admin_role: p.admin_role, active: p.active !== false, roles: roleMap[p.id] || [] };
    });
    ST.groups = rows(slots[3]);
    ST.perms = rows(slots[19]);
    if (slots[13]) {
      var cfgRows = rows(slots[13]), byKey = {};
      cfgRows.forEach(function (x) { if (x && x.key) byKey[x.key] = x.value; });
      ST.reminders = byKey.reminders || null;
      ST.cfg = { groupDefaults: byKey.group_defaults || null, sessionJoin: byKey.session_join || null, sessionsPerLevel: byKey.sessions_per_level || null, chat: byKey.chat || null, gradesPurge: byKey.grades_purge || null, freeWindow: byKey.free_test_window_days || null, rateLimits: byKey.rate_limits || null };
      /* the settings rows land after the first paint. On the two screens that show them as
         switches, paint again so a switch never sits on a value the database does not hold. */
      try {
        if (ST.view === 'owner' || ST.view === 'settings') render();
      } catch (e) {}
    }
  }

  function applySecond(slots) {
    if (slots[4]) ST.payments = rows(slots[4]);
    if (slots[5]) {
      var sg = rows(slots[5]);
      /* a soft-deleted sign-up is not part of the list or its counters any more: it lives in
         its own tab with who removed it, when and why */
      ST.signups = sg.filter(function (x) { return !x.deleted_at; });
      ST.signupsDeleted = sg.filter(function (x) { return !!x.deleted_at; });
    }
    if (slots[6]) ST.requests = rows(slots[6]);
    if (slots[7]) ST.anns = rows(slots[7]);
    if (slots[8]) ST.audit = rows(slots[8]);
    if (slots[10] || slots[11] || slots[12]) ST.permsMatrix = { on: rows(slots[10]), def: rows(slots[11]), cat: rows(slots[12]) };
    if (slots[14]) ST.attendance = rows(slots[14]);
    if (slots[15]) ST.absentees = rows(slots[15]);
    if (slots[16]) ST.sales = rows(slots[16]);
    if (slots[17]) ST.payroll = rows(slots[17]);
    if (slots[18]) ST.leaderboard = rows(slots[18]);
    if (slots[20]) ST.prices = rows(slots[20]);
    if (slots[21]) ST.sessions = rows(slots[21]);
    if (slots[22]) ST.personalGrants = rows(slots[22]);
    if (slots[23]) ST.adminPay = rows(slots[23]);
    ST.dataReady = true;
  }

  var BOOT_KEYS = ['profiles', 'students', 'teachers', 'groups', 'payments', 'signup_requests', 'requests', 'announcements', 'audit_log', 'user_roles', 'role_permissions', 'role_permission_defaults', 'permission_catalog', 'reminders', 'attendance_by_group', 'attendance_absentees', 'sales_by_month', 'teacher_payroll'];
  var BOOT_TTL = 45000;
  var BOOT_SLOTS = window.__admBootSlots = [];
  function bootOnce() {
    var c = window.__admBootCache;
    if (c && c.data && (Date.now() - c.at) < BOOT_TTL) {
      BOOT_KEYS.forEach(function (k, i) { BOOT_SLOTS[i] = c.data[i]; });
      ST.userPerms = c.perms || [];
      return Promise.resolve(true);
    }
    return sb.rpc('admin_bootstrap').then(function (r) {
      if (!r || r.error || !r.data) {
        try { (window.__admQ = window.__admQ || { q: [], fails: [] }).fails.push('bootstrap:' + String((r && r.error && (r.error.message || r.error.code)) || 'empty')); } catch (e) {}
        return false;
      }
      var d = r.data, arr = BOOT_KEYS.map(function (k) { return d[k] || []; });
      window.__admBootCache = { at: Date.now(), data: arr, perms: d.user_perms || [] };
      BOOT_KEYS.forEach(function (k, i) { BOOT_SLOTS[i] = arr[i]; });
      ST.userPerms = d.user_perms || [];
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
  function payState(sid) {
    /* earliest unpaid instalment decides: nothing unpaid = nothing, future = upcoming, past = overdue,
       part-paid = partial, unreadable = unknown. Never a default to Behind. */
    var rows = ST.payments.filter(function (p) { return p.student_id === sid; });
    var unpaid = rows.filter(function (p) { return (p.status || '') !== 'paid'; });
    if (!unpaid.length) return 'nothing';
    var partial = unpaid.filter(function (p) { return p.status === 'partial'; })[0];
    if (partial) return 'partial';
    var dated = unpaid.filter(function (p) { return !!p.due_on; });
    if (!dated.length) return 'unknown';
    dated.sort(function (a, b) { return String(a.due_on) < String(b.due_on) ? -1 : 1; });
    /* the same boundary as the money cards: today counts as due, not upcoming */
    return String(dated[0].due_on).slice(0, 10) <= todayISO() ? 'overdue' : 'upcoming';
  }

  /* the word for that state. payState returns the internal key, and the labels live under st_*,
     so a raw t(payState(...)) printed "nothing"/"upcoming" into the exported CSV instead of Arabic. */
  function payLabel(sid) {
    var st = payState(sid);
    return st === 'partial' ? t('partial') : t('st_' + st);
  }

  /* ---------------- one definition of "owes money now" ----------------
     The home attention card, the home «مستحق الشهر» tile and the Money screen's owes card
     all read these two, so they can never show different numbers again. A student owes when
     they have a due/partial payment row for the current month, and the amount is the sum of
     those rows. The month is the admin's own month (Africa/Cairo), not UTC. */
  function curPeriod() {
    try {
      var f = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit' });
      return f.format(new Date());
    } catch (e) { return new Date().toISOString().slice(0, 7); }
  }
  function owesNow() {
    var m = curPeriod(), by = {};
    (ST.payments || []).forEach(function (p) {
      if (p.status !== 'due' && p.status !== 'partial') return;
      if (String(p.period || '').indexOf(m) !== 0) return;
      if (!by[p.student_id]) by[p.student_id] = { sid: p.student_id, total: 0, pid: p.id };
      by[p.student_id].total += Number(p.amount || 0);
    });
    var list = Object.keys(by).map(function (k) { return by[k]; })
      .sort(function (a, b) { return b.total - a.total; });
    return { month: m, list: list, total: list.reduce(function (a, b) { return a + b.total; }, 0) };
  }

  /* sessions held this month, read from the same teacher_payroll row the Money → teacher pay
     tab quotes, so the Teachers list, the reports leaderboard and the pay tab cannot disagree.
     (teacher_leaderboard never returned a sessions field, which is why those two showed 0.) */
  function sessionsThisMonth(tid) {
    var m = curPeriod();
    var row = (ST.payroll || []).filter(function (x) {
      return String(x.teacher_id || '') === String(tid || '') && String(x.month || '').indexOf(m) === 0;
    })[0];
    return row ? Number(row.sessions_held || 0) : 0;
  }

  /* ---------------- chrome helpers ---------------- */
  /* the support role reads, it does not write: every money/role/personal-data action hangs off this */
  function readOnly() { return String((ST.me && ST.me.admin_role) || '') === 'support'; }

  /* Every personal grant is written through one server function. It re-checks the caller's
     permission, refuses a grant to yourself and refuses to touch an owner's rows, and it writes
     an audit row naming who granted or revoked what, so the log answers "who did this". */
  function setUserPerm(userId, perm, on) {
    if (!userId || !perm) return;
    if (MOCK) { toast(t('saved')); return; }
    sb.rpc('set_user_permission', { p_user: userId, p_permission: perm, p_enabled: !!on }).then(function (r) {
      if (r && r.error) {
        console.error(r.error);
        toast(String(r.error.message || r.error.code || t('save_failed')), true);
        return;
      }
      /* two copies of the same rows live in the client: ST.userPerms drives the switches and
         ST.personalGrants drives the list. Keep them in step here, or one of them lies until the
         next reload. */
      if (on) {
        if (!(ST.userPerms || []).some(function (x) { return x.user_id === userId && x.permission === perm; })) {
          (ST.userPerms = ST.userPerms || []).push({ user_id: userId, permission: perm });
        }
        if (!(ST.personalGrants || []).some(function (x) { return x.user_id === userId && x.permission === perm; })) {
          (ST.personalGrants = ST.personalGrants || []).push({ user_id: userId, permission: perm });
        }
      } else {
        ST.userPerms = (ST.userPerms || []).filter(function (x) { return !(x.user_id === userId && x.permission === perm); });
        ST.personalGrants = (ST.personalGrants || []).filter(function (x) { return !(x.user_id === userId && x.permission === perm); });
      }
      toast(t('saved'));
      dropCache();
      /* redraw the account panel in place, keeping the reader where they were in a long list */
      var b = document.querySelector('#adPanel .ad-panel-b');
      var sy = b ? b.scrollTop : 0;
      var open = document.getElementById('adPanel');
      if (open && open.classList.contains('on') && (ST.admins || []).some(function (x) { return x.id === userId; })) {
        adminPanel(userId);
        var b2 = document.querySelector('#adPanel .ad-panel-b');
        if (b2) b2.scrollTop = sy;
      }
      try { render(); } catch (e) {}
    }, function (e) { toast(String((e && e.message) || t('save_failed')), true); });
  }

  /* students.view_personal is granted per account in user_permissions; a support session
     starts with names only and sees email/phone once an admin turns it on. */
  function personalGrant(userId) {
    return (ST.userPerms || []).some(function (x) { return x.user_id === userId && x.permission === 'students.view_personal'; });
  }
  function canPersonal() { return !readOnly() || personalGrant((ST.me && ST.me.id) || ''); }
  function setPersonal(userId, on) {
    /* one write path for every personal grant: the audit trail and the guards live there */
    setUserPerm(userId, 'students.view_personal', !!on);
  }

  /* finance.view_totals is granted per account in user_permissions, like personal data:
     a support session sees collection totals only after an admin turns it on for that person.
     The database enforces the same rule, so this switch only mirrors it in the UI. */
  function financeGrant(userId) {
    return (ST.userPerms || []).some(function (x) { return x.user_id === userId && x.permission === 'finance.view_totals'; });
  }
  function canFinance() { return !readOnly() || financeGrant((ST.me && ST.me.id) || ''); }
  function setFinance(userId, on) {
    /* one write path for every personal grant: the audit trail and the guards live there */
    setUserPerm(userId, 'finance.view_totals', !!on);
  }

  /* leave.approve granted per account, like the two above: the database reads the same
     user_permissions rows, so the switch only mirrors what the server already enforces */
  function leaveGrant(userId) {
    return (ST.userPerms || []).some(function (x) { return x.user_id === userId && x.permission === 'leave.approve'; });
  }
  function setLeave(userId, on) {
    /* one write path for every personal grant: the audit trail and the guards live there */
    setUserPerm(userId, 'leave.approve', !!on);
  }

  function toast(msg, bad) {
    if (!toastEl) { toastEl = document.getElementById('adToast'); }
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.className = 'ad-toast on' + (bad ? ' bad' : '');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.className = 'ad-toast' + (bad ? ' bad' : ''); }, 2600);
  }
  /* one phone field for every admin form that takes a phone number (add teacher, add
     student, edit teacher, edit student). phonefield.v1.js is the same component the public
     signup form uses; it mounts on the existing input, so the ids and the save paths stay. */
  function phVal(id) {
    if (window.STEPSY_PHONE) return STEPSY_PHONE.value(id);
    return ((document.getElementById(id) || {}).value || '');
  }
  /* the phone field's own verdict before a save: a number that does not validate for the
     selected country stops the save and says why, instead of being reshaped into another one */
  function phOk(id) {
    if (!window.STEPSY_PHONE || !STEPSY_PHONE.issue) return true;
    var iss = STEPSY_PHONE.issue(id);
    if (!iss || iss.level !== 'bad') return true;
    var el = document.getElementById(id);
    if (el) { try { el.focus({ preventScroll: false }); } catch (e) { try { el.focus(); } catch (e2) {} } }
    toast(iss.msg, true);
    return false;
  }
  /* the "add" button locks while the phone field holds a number that does not fit the chosen
     country. The field already shows its own warning; the button comes back the moment the
     number is valid again, so nothing is ever saved from a bad phone field. */
  function gateAddBtn(phoneId, doName) {
    var pel = document.getElementById(phoneId);
    var btn = document.querySelector('#adModalIn [data-do="' + doName + '"]');
    if (!pel || !btn || !window.STEPSY_PHONE) return;
    var sync = function () {
      var iss = STEPSY_PHONE.issue(phoneId) || { level: 'ok' };
      btn.disabled = iss.level === 'bad';
    };
    if (pel._pf) pel._pf.oncheck = sync;
    pel.addEventListener('input', sync);
    pel.addEventListener('blur', sync);
    sync();
  }
  function mountPhones() {
    if (!window.STEPSY_PHONE) return;
    ['ntPhone', 'tfPhone', 'sfPhone'].forEach(function (id) {
      if (document.getElementById(id)) STEPSY_PHONE.mount(id);
    });
    if (document.getElementById('nsPhone')) STEPSY_PHONE.mount('nsPhone', 'nsCC');
  }
  function openPanel(title, sub, body, foot) {
    var p = document.getElementById('adPanel');
    p.innerHTML = '<div class="ad-panel-h"><div><h3>' + esc(title) + '</h3>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      '<button class="ad-x" type="button" data-do="panel-close" aria-label="' + esc(t('close')) + '">×</button></div>' +
      '<div class="ad-panel-b">' + body + '</div>' +
      (foot ? '<div class="ad-panel-f">' + foot + '</div>' : '');
    revealBars();
    document.getElementById('adScrim').classList.add('on');
    p.classList.add('on');
    document.body.style.overflow = 'hidden';
    var f = p.querySelector('input,select,textarea,button');
    mountPhones();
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
    revealBars();
    m.classList.add('on');
    var f = m.querySelector('input,select,textarea');
    mountPhones();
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
  function payTag(st, p) {
    if (st === 'paid') return tag(t('paid'), 'ok');
    if (st === 'partial') return tag(t('partial'), 'warn');
    if (st === 'pending_review') return tag(t('pay_wait'), 'info');
    /* a plain unpaid instalment says which one it is: behind once its due date has passed,
       upcoming while it has not, so unpaid money is never tagged as needing review */
    if (st === 'due') {
      var dd = p && p.due_on ? String(p.due_on).slice(0, 10) : '';
      return (dd && dd <= todayISO()) ? tag(t('st_overdue'), 'bad') : tag(t('st_upcoming'), 'info');
    }
    if (st === 'nothing') return tag(t('st_nothing'), 'mute');
    if (st === 'upcoming') return tag(t('st_upcoming'), 'info');
    if (st === 'overdue') return tag(t('st_overdue'), 'bad');
    return tag(t('st_unknown'), 'warn');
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
  /* the desktop sidebar, in the same order as the phone strip the owner set: new requests come
     first after home, then the people, then the rest. One order, both shapes. */
  /* desktop order: what is waiting on you first, then the people, then money, then the work,
     then what you publish, then the team and its permissions last. The phone strip keeps its
     own order below and is not affected by this list. */
  var NAV = [
    { id: 'home', k: 'nav_home', i: 'home', perm: '' },
    { id: 'requests', k: 'nav_requests', i: 'inbox', perm: 'requests' },
    { id: 'students', k: 'nav_students', i: 'users', perm: 'students' },
    { id: 'groups', k: 'nav_groups', i: 'grid', perm: 'groups' },
    { id: 'teachers', k: 'nav_teachers', i: 'teach', perm: 'teachers' },
    { id: 'money', k: 'nav_money', i: 'cash', perm: 'payments' },
    { id: 'hw', k: 'nav_hw', i: 'inbox', perm: 'groups' },
    { id: 'reports', k: 'nav_reports', i: 'chart', perm: 'reports' },
    { id: 'content', k: 'nav_content', i: 'megaphone', perm: 'announcements' },
    { id: 'admins', k: 'nav_admins', i: 'users', perm: '' },
    /* the chat review screen is its own page, so this entry navigates instead of switching view */
    { id: 'chat', k: 'nav_chat', i: 'chat', perm: 'chat.oversee', href: '/chat-admin' },
    { id: 'settings', k: 'nav_settings', i: 'cog', perm: 'roles' },
    /* the owner's own screen: the switches that only he decides, plus every permission he holds */
    { id: 'owner', k: 'nav_owner', i: 'cog', perm: '', ownerOnly: true, anyPerm: ['settings.manage', 'grades.purge'] }
  ];
  /* the phone strip, in the owner's order: Home, Students, Groups, Teachers, Requests, Money,
     then More. Admins stays in the More sheet: eight items shrink every tap to 41px on a phone. */
  var BOTTOM = ['home', 'students', 'groups', 'teachers', 'requests', 'money'];
  /* the phone strip's order, as he set it: new requests come first after home, then students and
     teachers, then the rest */
  var BOT_ORDER = ['home', 'requests', 'students', 'teachers', 'groups', 'admins', 'chat', 'money', 'hw', 'content', 'reports', 'settings'];

  /* Repeated taps on «طلب تجديد» created several identical open rows for the same student.
     This is the single place that folds them into one row per (student, type) with a xN count.
     The sidebar badge, the tab counter, the home tile and the table all read it, so their
     numbers always agree. The rows in the database are not touched. */
  function reqKey(r) {
    return String(r.student_id) + '|' + String(r.type) + '|' + String(r.body || '').trim();
  }
  function collapsedRequests() {
    var seen = {}, dupOf = {}, out = [];
    (ST.requests || []).forEach(function (r) {
      if (r.status !== 'open') { out.push(r); return; }
      var k = reqKey(r);
      if (seen[k]) { dupOf[seen[k]] = (dupOf[seen[k]] || 1) + 1; return; }
      seen[k] = r.id; out.push(r);
    });
    return { list: out, dupOf: dupOf };
  }
  /* A merged row stands for every identical open request underneath it, so Done/Reject on it
     must land on all of them; otherwise the copies stay open behind a row the admin thinks is
     handled. Same student, same type, same text. */
  function groupIds(id) {
    var r = (ST.requests || []).filter(function (x) { return x.id === id; })[0];
    if (!r) return [id];
    var k = reqKey(r);
    return (ST.requests || []).filter(function (x) { return x.status === 'open' && reqKey(x) === k; })
      .map(function (x) { return x.id; });
  }
  function openReqCount() {
    return collapsedRequests().list.filter(function (r) { return r.status === 'open'; }).length;
  }

  function badgeFor(id) {
    if (id === 'requests') {
      return ST.signups.filter(function (s) { return s.status === 'new'; }).length + openReqCount();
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
    if ((prefix === 'money' || prefix === 'payments') && canFinance()) return true;
    if (!ST.perms || !ST.perms.length) return true;
    return ST.perms.some(function (x) {
      var k = String((x && x.permission) || x || '');
      return k === prefix || k.indexOf(prefix + '.') === 0;
    });
  }
  function visibleNav() {
    return NAV.filter(function (n) {
      if (n.ownerOnly && !(ST.me && ST.me.admin_role === 'owner') && !(n.anyPerm || []).some(function (p) { return canP(p); })) return false;
      return allow(n.perm);
    });
  }
  function permOf(id) {
    var n = NAV.filter(function (x) { return x.id === id; })[0];
    return n ? n.perm : '';
  }
  function ok(id) { return allow(permOf(id)); }

  function syncHdr() {
    var n = document.querySelector('.nav');
    /* while the bar is tucked away its rect sits off-screen, so keep the last good measurement */
    if (n && !n.classList.contains('up')) {
      var card = n.querySelector('.nav-in') || n;
      var r = card.getBoundingClientRect();
      /* clear the bar's real bottom edge, and line up with its inner card, not the full-width wrapper */
      document.documentElement.style.setProperty('--ad-hdr', Math.round(r.bottom + 10) + 'px');
      document.documentElement.style.setProperty('--ad-inset', Math.round(r.left) + 'px');
    }
    syncStrip();
  }
  /* the phone strip is a fixed bar under the header, so the page reserves its measured height.
     A guessed 58px left the strip sitting on the first line of the page heading. */
  function syncStrip() {
    var bot = document.getElementById('adBot');
    var h = bot && getComputedStyle(bot).display !== 'none' ? Math.round(bot.offsetHeight) : 0;
    document.documentElement.style.setProperty('--ad-strip', h + 'px');
  }
  /* a panel or a modal opens from a row the reader scrolled to, so the strip comes back first:
     a panel that starts below a hidden strip would leave a band of empty page on top */
  function revealBars() {
    var bot = document.getElementById('adBot');
    if (bot) bot.classList.remove('up');
  }

  /* the strip no longer moves with scroll (owner, 14 Dec): it stays fixed under the header, and
     the 400ms slide-and-fade is gone with it. Nothing here listens to scroll any more. */
  function initTopBar() {
    if (window.__adTopBar) return;
    window.__adTopBar = true;
  }
  window.addEventListener('resize', syncHdr);

  function buildShell() {
    if (root) return root;
    var vis = visibleNav();
    var navHtml = vis.map(function (n) {
      return '<button type="button" data-go="' + n.id + '">' + ic(n.i) + '<span>' + esc(t(n.k)) + '</span><i class="ad-nb ad-hide"></i></button>';
    }).join('');
    /* a touch screen has no «المزيد» sheet any more: the strip carries every section the account
       can see, and you drag it sideways to reach the rest. The order he set stays: home, students,
       groups, teachers, then admins where he asked for it, then requests and money, then the rest.
       A mouse-only screen keeps the sheet it always had, because there is nothing to drag with. */
    var coarse = false;
    try { coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); } catch (e) {}
    var botIds;
    if (coarse) {
      botIds = BOT_ORDER.filter(function (id) { return vis.some(function (n) { return n.id === id; }); })
        .concat(vis.map(function (n) { return n.id; }).filter(function (id) { return BOT_ORDER.indexOf(id) < 0; }));
    } else {
      botIds = BOTTOM.filter(function (id) { return vis.some(function (n) { return n.id === id; }); });
    }
    if (!botIds.length) botIds = ['home'];
    var botHtml = botIds.map(function (id) {
      var n = NAV.filter(function (x) { return x.id === id; })[0];
      return '<button type="button" data-go="' + id + '">' + ic(n.i) + '<span>' + esc(t(n.k)) + '</span><i class="ad-nb ad-hide"></i></button>';
    }).join('');
    if (!coarse) botHtml += '<button type="button" data-do="more">' + ic('dots') + '<span>' + esc(t('more')) + '</span></button>';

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
    '<div class="ad-sheet" id="adSheet"><div class="ad-sheet-in"><div class="ad-sheet-h"><h3>' + esc(t('all_sections')) + '</h3><button class="ad-sheet-x" type="button" data-do="sheet-close" aria-label="' + esc(t('close') || 'إغلاق') + '">\u00d7</button></div><nav class="ad-nav" id="adSheetNav">' + navHtml + '</nav></div></div>' +
    '<div class="ad-sheet" id="adFltSheet"><div class="ad-sheet-in"><div class="ad-sheet-h"><h3>' + esc(ht('فلترة الطلبات', 'Filter requests')) + '</h3><button class="ad-sheet-x" type="button" data-do="req-flt-close" aria-label="' + esc(t('close') || 'إغلاق') + '">\u00d7</button></div><div id="adFltBody"></div></div></div>';

    var holder = document.createElement('div');
    holder.innerHTML = shellHtml;
    syncHdr();
    var main = document.querySelector('.pt-main') || document.body;
    while (holder.firstChild) main.appendChild(holder.firstChild);
    root = document.getElementById('adApp');
    /* overlays live on <body>: inside .pt-main they would sit under the fixed site header */
    ['adBot', 'adScrim', 'adPanel', 'adModal', 'adToast', 'adSheet', 'adFltSheet'].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) document.body.appendChild(n);
    });
    document.body.classList.add('ad-ready');
    /* the old login card stays in the DOM behind the app; its <h1> made a second, hidden page
       heading ("Admin login"). Once the app owns the page the card is gone visually, so its
       heading goes too — the app's own heading is the only h1 left. */
    try {
      var lh = document.querySelector('.pt-main h1.pt-h');
      if (lh) { var ld = document.createElement('div'); ld.className = lh.className; if (lh.getAttribute('data-p')) ld.setAttribute('data-p', lh.getAttribute('data-p')); ld.textContent = lh.textContent; lh.parentNode.replaceChild(ld, lh); }
    } catch (e) {}
    /* the top bar owns its own height and its own scroll behaviour from here */
    syncStrip();
    initTopBar();
    if (window.ResizeObserver) { try { new ResizeObserver(syncStrip).observe(document.getElementById('adBot')); } catch (e) {} }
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
    /* the strip starts at its first section on every load, whatever section the URL opened on
       and whatever scroll position the browser restored after a reload. The reset never fights
       a touch that already happened. */
    var strip = document.getElementById('adBot');
    if (strip) {
      ['pointerdown', 'touchstart', 'wheel'].forEach(function (ev) {
        strip.addEventListener(ev, function () { strip.__touched = true; }, { passive: true });
      });
    }
    var zeroStrip = function () {
      var b = document.getElementById('adBot');
      if (b && !b.__touched) b.scrollLeft = 0;
    };
    zeroStrip();
    (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(zeroStrip);
    window.addEventListener('load', zeroStrip);
    return root;
  }

  function closeSheet() { var s = document.getElementById('adSheet'); if (s) s.classList.remove('on'); }
  function hideQ() { var r = document.getElementById('adQres'); if (r) r.innerHTML = ''; }

  function go(v) {
    var target = NAV.filter(function (n) { return n.id === v; })[0];
    /* an entry with its own page leaves the panel instead of switching to a view */
    if (target && target.href) {
      if (!visibleNav().some(function (n) { return n.id === v; })) return;
      location.href = target.href; return;
    }
    if (!visibleNav().some(function (n) { return n.id === v; })) v = 'home';
    ST.view = v;
    try { history.replaceState(null, '', location.pathname + location.search + (v === 'home' ? '' : '#/' + v)); } catch (e) {}
    Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-go') === v);
    });
    closePanel(); hideQ();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
    /* the strip never scrolls itself: not on a tap, not on load. The tab he tapped stays exactly
       where it is under his finger, and the strip only moves when he drags it. */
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
    /* v3: one section reading a row or field it did not get used to blank the whole
       dashboard, because the throw escaped render() and killed the boot. Each section
       is drawn inside its own guard now: the shell, the nav and every other section
       stay usable, and the failed one says so and offers a retry. */
    try {
      if (v === 'home') out = viewHome();
      else if (v === 'students') out = viewStudents();
      else if (v === 'teachers') out = viewTeachers();
      else if (v === 'admins') out = viewAdmins();
      else if (v === 'groups') out = viewGroups();
      else if (v === 'requests') out = viewRequests();
      else if (v === 'money') out = viewMoney();
      else if (v === 'content') out = viewContent();
      else if (v === 'reports') out = viewReports();
      else if (v === 'hw') out = viewHw();
      else if (v === 'settings') out = viewSettings();
      else if (v === 'owner') out = viewOwner();
      H.textContent = out.h; SUB.textContent = out.sub || ''; ACT.innerHTML = out.acts || '';
      VW.innerHTML = out.html;
    } catch (e) {
      var arV = lang() === 'ar';
      window.__admViewErr = v + ': ' + String((e && e.message) || e);
      out = { h: t('app'), sub: '', acts: '', html: '<div class="ad-card" style="padding:14px 16px;font-size:13px;line-height:1.9">' +
        '<b>' + esc(arV ? 'القسم ده مش قادر يترسم' : 'This section could not render') + '</b><br>' +
        '<span style="opacity:.78">' + esc(arV ? 'باقي الصفحة شغالة. جرّب «إعادة المحاولة» أو افتح قسم تاني.' : 'The rest of the page still works. Retry, or open another section.') + '</span><br>' +
        '<button class="ad-btn sec sm" type="button" data-do="ad-reload" style="margin-top:10px">' + esc(t('reload')) + '</button></div>' };
      try { H.textContent = out.h; SUB.textContent = ''; ACT.innerHTML = ''; VW.innerHTML = out.html; } catch (e2) {}
    }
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
    var openReqs = collapsedRequests().list.filter(function (r) { return r.status === 'open'; });
    var receipts = ST.payments.filter(function (p) { return p.status === 'pending_review'; });
    /* was: every active student whose first payment row was not 'paid', summed by that row's
       amount - which counted a future month (2027-01) and printed its price as money owed. */
    var owesHome = owesNow();
    var late = owesHome.list;
    var dueSum = owesHome.total;
    var hour = new Date().getHours();
    var greet = hour < 12 ? (lang() === 'ar' ? 'صباح الخير' : 'Good morning') : (lang() === 'ar' ? 'مساء الخير' : 'Good evening');
    var first = String((ST.me && dn(ST.me)) || '').split(' ')[0];

    var attn = [];
    if (newSignups.length && ok('requests')) attn.push({ i: 'inbox', b: attnPhrase('signups', newSignups.length), s: t('attn_signups_sub'), a: t('go_requests'), do: 'go', id: 'requests' });
    if (receipts.length && ok('money')) attn.push({ i: 'wallet', b: attnPhrase('receipts', receipts.length), s: t('attn_receipts_sub'), a: t('go_money'), do: 'go', id: 'money' });
    if (late.length && ok('students') && !readOnly()) attn.push({ i: 'cash', b: attnPhrase('late', late.length), s: t('attn_late_sub'), a: t('go_students'), do: 'go', id: 'students' });
    if (openReqs.length && ok('requests')) attn.push({ i: 'bell', b: attnPhrase('reqs', openReqs.length), s: t('attn_reqs_sub'), a: t('go_requests'), do: 'go', id: 'requests' });
    var toRate = teachersToRate();
    if (toRate.length && ok('teachers')) attn.push({ i: 'star', b: attnPhrase('rate', toRate.length), s: t('attn_rate_sub'), a: t('go_rate'), do: 'go', id: 'teachers' });

    var r1 = !!ST.loaded, r2 = !!ST.dataReady;
    function num(ready, v) { return ready ? n0(v) : '—'; }
    var statDefs = [];
    if (ok('students')) statDefs.push('<button class="ad-stat" type="button" data-do="go" data-id="students"><span class="ad-k">' + ic('users') + esc(t('st_students')) + '</span><span class="ad-v ad-num">' + num(r1, active.length) + '</span><span class="ad-note">' + (r1 ? esc(gEnrolledNote(active.length)) : '') + '</span></button>');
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
    if (ok('students') && !readOnly()) qbtns.push('<button class="ad-btn" type="button" data-do="add-student">' + ic('plus') + esc(t('add_student')) + '</button>');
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

  var ENT_AR = { profiles: 'حساب', students: 'طالب', teachers: 'مدرس', groups: 'مجموعة', payments: 'دفعة', signup_requests: 'تسجيل جديد', requests: 'طلب', announcements: 'إعلان', role_permissions: 'صلاحيات', user_roles: 'أدوار', teacher_ratings: 'تقييم', settings: 'إعدادات', audit_log: 'سجل', 'auth.users': 'حساب دخول', attendance: 'حضور', submission: 'تسليم', submissions: 'تسليم', sessions: 'حصة', user_permissions: 'صلاحيات حساب', student_prices: 'سعر طالب', admin_pay: 'دفع إداري', payroll_payments: 'دفعة مرتب' };
  var ENT_EN = { profiles: 'Account', students: 'Student', teachers: 'Teacher', groups: 'Group', payments: 'Payment', signup_requests: 'Signup', requests: 'Request', announcements: 'Announcement', role_permissions: 'Permissions', user_roles: 'Roles', teacher_ratings: 'Rating', settings: 'Settings', audit_log: 'Audit', 'auth.users': 'Sign-in account', attendance: 'Attendance', submission: 'Submission', submissions: 'Submission', sessions: 'Session', user_permissions: 'Account permissions', student_prices: 'Student price', admin_pay: 'Admin pay', payroll_payments: 'Payroll payment' };
  function entLabel(a) {
    var k = String((a && a.entity) || '');
    var m = lang() === 'ar' ? ENT_AR : ENT_EN;
    return m[k] || k || '—';
  }

  /* the permission keys the audit log names, in words: the same labels the permissions screen uses */
  var PERMW_AR = {'accounts.manage_owner':'يدير حسابات الـ Owner', 'accounts.reset_password':'يصفّر باسورد أي حد', 'accounts.reset_password.admin':'يصفّر باسورد أدمن', 'accounts.reset_password.student':'يصفّر باسورد طالب', 'accounts.reset_password.teacher':'يصفّر باسورد مدرس', 'accounts.suspend':'يوقف أي حساب', 'accounts.suspend.admin':'يوقف أدمن', 'accounts.suspend.student':'يوقف طالب', 'accounts.suspend.teacher':'يوقف مدرس', 'admin.all':'كل صلاحيات الأدمن', 'admins.create':'يضيف أعضاء للفريق', 'audit.view':'يشوف سجل التغييرات', 'chat.oversee':'يراجع محادثات الشات', 'content.manage':'يتحكم في محتوى الموقع', 'discounts.create':'يعمل خصومات', 'discounts.manage':'يتحكم في الخصومات', 'export.academic':'ينزّل بيانات الدراسة', 'export.all':'ينزّل كل البيانات', 'export.finance':'ينزّل بيانات الفلوس', 'export.leads':'ينزّل بيانات المهتمين', 'export.operations':'ينزّل بيانات التشغيل', 'finance.view_totals':'يشوف إجماليات الفلوس', 'grades.purge':'يمسح درجات الطلبة', 'groups.assign_teacher':'يوزّع مدرسين على المجموعات', 'groups.manage':'يتحكم في المجموعات', 'groups.purge':'يمسح المجموعات نهائي', 'ids.override':'يغيّر أكواد الطلبة', 'leads.view':'يشوف المهتمين', 'leave.approve':'يوافق على إجازات المدرسين', 'lessons.content':'يعدّل محتوى الدروس', 'payments.record':'يسجّل دفعات', 'payments.refund.approve':'يوافق على الاسترداد', 'payments.refund.request':'يطلب استرداد', 'payments.view':'يشوف الدفعات', 'payments.view.status':'يشوف حالة الدفع', 'pricing.manage':'يتحكم في الأسعار', 'ratings.compare':'يقارن تقييمات المدرسين', 'ratings.edit_after_lock':'يغيّر تقييم بعد ما يتقفل', 'ratings.write':'يسجّل التقييمات', 'reports.academic':'يشوف تقارير الدراسة', 'reports.all':'يشوف كل التقارير', 'reports.finance':'يشوف تقارير الفلوس', 'reports.marketing':'يشوف تقارير التسويق', 'reports.operations':'يشوف تقارير التشغيل', 'requests.purge':'يمسح الطلبات نهائي', 'requests.view':'يشوف طلبات الطلبة', 'roles.change':'يغيّر أدوار الناس', 'roles.change_owner':'يغيّر حساب الـ Owner', 'settings.manage':'يتحكم في الإعدادات', 'signups.assign':'يوزّع التسجيلات الجديدة', 'signups.delete':'يمسح طلبات التسجيل', 'signups.handle':'يتعامل مع التسجيلات الجديدة', 'students.assign_group':'ينقل طلاب بين المجموعات', 'students.assign_group.request':'يطلب نقل طالب لمجموعة', 'students.create':'يضيف طلاب', 'students.view_personal':'يشوف بيانات الطلبة الشخصية', 'teachers.create':'يضيف مدرسين', 'teachers.edit':'يعدّل بيانات المدرسين', 'teachers.manage':'يتحكم في المدرسين', 'teachers.view':'يشوف المدرسين'};
  var PERMW_EN = {'accounts.manage_owner':'Manage the Owner\'s accounts', 'accounts.reset_password':'Reset anyone\'s password', 'accounts.reset_password.admin':'Reset an admin\'s password', 'accounts.reset_password.student':'Reset a student\'s password', 'accounts.reset_password.teacher':'Reset a teacher\'s password', 'accounts.suspend':'Suspend any account', 'accounts.suspend.admin':'Suspend an admin', 'accounts.suspend.student':'Suspend a student', 'accounts.suspend.teacher':'Suspend a teacher', 'admin.all':'All admin permissions', 'admins.create':'Add team members', 'audit.view':'See the audit log', 'chat.oversee':'Review chat conversations', 'content.manage':'Manage site content', 'discounts.create':'Create discounts', 'discounts.manage':'Manage discounts', 'export.academic':'Export academic data', 'export.all':'Export all data', 'export.finance':'Export finance data', 'export.leads':'Export leads', 'export.operations':'Export operations data', 'finance.view_totals':'See money totals', 'grades.purge':'Purge student grades', 'groups.assign_teacher':'Assign teachers to groups', 'groups.manage':'Manage groups', 'groups.purge':'Delete groups for good', 'ids.override':'Change student IDs', 'leads.view':'See leads', 'leave.approve':'Approve teacher leave', 'lessons.content':'Edit lesson content', 'payments.record':'Record payments', 'payments.refund.approve':'Approve refunds', 'payments.refund.request':'Request refunds', 'payments.view':'See payments', 'payments.view.status':'See payment status', 'pricing.manage':'Manage pricing', 'ratings.compare':'Compare teacher ratings', 'ratings.edit_after_lock':'Change a rating after it is locked', 'ratings.write':'Record ratings', 'reports.academic':'See academic reports', 'reports.all':'See all reports', 'reports.finance':'See finance reports', 'reports.marketing':'See marketing reports', 'reports.operations':'See operations reports', 'requests.purge':'Delete requests for good', 'requests.view':'See student requests', 'roles.change':'Change people\'s roles', 'roles.change_owner':'Change the Owner account', 'settings.manage':'Manage settings', 'signups.assign':'Assign new sign-ups', 'signups.delete':'Delete sign-up requests', 'signups.handle':'Handle new sign-ups', 'students.assign_group':'Move students between groups', 'students.assign_group.request':'Request a student transfer', 'students.create':'Add students', 'students.view_personal':'See students\' personal data', 'teachers.create':'Add teachers', 'teachers.edit':'Edit teacher details', 'teachers.manage':'Manage teachers', 'teachers.view':'See teachers'};
  function permWord(k, arOn) {
    /* the log can carry the key with stray whitespace, which silently missed the map */
    var key = String(k == null ? '' : k).replace(/\s+/g, ' ').trim();
    return (arOn ? PERMW_AR[key] : PERMW_EN[key]) || key;
  }

  function humanAction(a) {
    var ar = lang() === 'ar';
    var m = {
      'update': ar ? 'عدّل بيانات' : 'updated a record',
      'insert': ar ? 'أضاف سجل' : 'added a record',
      'delete': ar ? 'حذف سجل' : 'deleted a record',
      'admin_role_changed': ar ? 'غيّر دور أدمن' : 'changed an admin role',
      'submission_delete': ar ? 'حذف تسليم' : 'deleted a submission',
      'account_created': ar ? 'أنشأ حساب' : 'created an account',
      'password_set': ar ? 'عيّن كلمة سر' : 'set a password',
      'password_set_refused': ar ? 'رفض تعيين كلمة سر' : 'refused a password set',
      'signup_converted': ar ? 'حوّل طلب تسجيل لحساب' : 'converted a sign-up',
      'signup_delete': ar ? 'حذف طلب تسجيل' : 'deleted a sign-up',
      'signup_restored': ar ? 'رجّع طلب تسجيل' : 'restored a sign-up',
      'session_status_change': ar ? 'غيّر حالة حصة' : 'changed a session status',
      'stale_roles_pruned': ar ? 'نظّف أدوار قديمة' : 'pruned stale roles',
      'payment.confirm': ar ? 'أكّد دفعة' : 'confirmed a payment',
      'payment.record': ar ? 'سجّل دفعة' : 'recorded a payment',
      'student.move': ar ? 'نقل طالب' : 'moved a student',
      'student.update': ar ? 'عدّل بيانات طالب' : 'updated a student',
      'signup.convert': ar ? 'حوّل طلب تسجيل لحساب' : 'converted a sign-up',
      'announcement.create': ar ? 'نشر إعلان' : 'posted an announcement',
      'role.update': ar ? 'عدّل صلاحيات' : 'changed permissions',
      'teacher.rate': ar ? 'قيّم مدرس' : 'rated a teacher',
      'admin_pay_set': ar ? 'ظبط دفع المدرس' : "set a teacher's pay",
      /* the keys the audit table really holds: without these the report printed the raw key */
      'update': ar ? 'عدّل سجل' : 'edited a record',
      'insert': ar ? 'أضاف سجل' : 'added a record',
      'delete': ar ? 'حذف سجل' : 'deleted a record',
      'admin_role_changed': ar ? 'غيّر دور إداري' : 'changed an admin role',
      'signup_delete': ar ? 'حذف طلب تسجيل' : 'deleted a sign-up',
      'signup_restored': ar ? 'رجّع طلب تسجيل' : 'restored a sign-up',
      'signup_converted': ar ? 'حوّل طلب تسجيل لحساب' : 'converted a sign-up to an account',
      'submission_delete': ar ? 'حذف تسليم' : 'deleted a submission',
      'account_created': ar ? 'أنشأ حساب' : 'created an account',
      'account_active_changed': ar ? 'غيّر حالة حساب' : 'changed an account status',
      'stale_roles_pruned': ar ? 'شال أدوار قديمة' : 'pruned stale roles',
      'password_set': ar ? 'ظبط باسورد' : 'set a password',
      'password_set_refused': ar ? 'محاولة ظبط باسورد مرفوضة' : 'password set refused',
      'session_status_change': ar ? 'غيّر حالة حصة' : 'changed a session status',
      'session_counted': ar ? 'احتسب حصة' : 'counted a session',
      'price_set': ar ? 'حدّد سعر' : 'set a price',
      'grade_unset': ar ? 'شال درجة' : 'cleared a grade'
      ,'password_changed_self': ar ? 'غيّر كلمة السر بنفسه' : 'changed their own password'
      ,'student_deleted': ar ? 'حذف طالب' : 'deleted a student'
      ,'student_restored': ar ? 'رجّع طالب' : 'restored a student'
      ,'private_group_created': ar ? 'أنشأ جروب خاص' : 'created a private group'
    };
    var k = String((a && a.action) || '');
    if (m[k]) return m[k];
    var p = k.split(':');
    if (p[0] === 'perm_granted') return ar ? ('منح ' + permWord(p.slice(2).join(':'), ar) + ' لـ ' + roleName(p[1])) : ('granted ' + permWord(p.slice(2).join(':'), ar) + ' to ' + p[1]);
    if (p[0] === 'perm_revoked') return ar ? ('سحب ' + permWord(p.slice(2).join(':'), ar) + ' من ' + roleName(p[1])) : ('revoked ' + permWord(p.slice(2).join(':'), ar) + ' from ' + p[1]);
    if (p[0] === 'role_added') return ar ? ('أضاف دور ' + roleName(p[1])) : ('added the role ' + p[1]);
    if (p[0] === 'teacher_rated') return ar ? ('قيّم مدرس ' + p.slice(1).join(':')) : ('rated a teacher ' + p.slice(1).join(':'));
    if (p[0] === 'user_perm_granted') return ar ? ('منح صلاحية «' + permWord(p.slice(1).join(':'), ar) + '» لحساب') : ('granted ' + permWord(p.slice(1).join(':'), ar) + ' to an account');
    if (p[0] === 'user_perm_revoked') return ar ? ('سحب صلاحية «' + permWord(p.slice(1).join(':'), ar) + '» من حساب') : ('revoked ' + permWord(p.slice(1).join(':'), ar) + ' from an account');
    /* an action this build does not know yet: still never the bare key on screen */
    return (ar ? 'إجراء تاني' : 'another action') + (k ? ' · ' + k : '');
  }

  /* ---------------- students ---------------- */
  function studentFiltered() {
    var qq = (ST.f.q || '').toLowerCase();
    if (ST.f.stuDeleted) {
      return (ST.studentsDeleted || []).filter(function (s) {
        if (!qq) return true;
        return String(dn(s) || '').toLowerCase().indexOf(qq) >= 0 ||
               String(s.person_code || '').toLowerCase().indexOf(qq) >= 0 ||
               String(s.email || '').toLowerCase().indexOf(qq) >= 0;
      });
    }
    return ST.students.filter(function (s) {
      if (ST.f.hideInactive !== false && s.active === false && !ST.f.showInactive) return true; /* handled below */
      return true;
    }).filter(function (s) {
      if (!ST.f.showInactive && s.active === false) return false;
      if (qq && !(String(dn(s) || '').toLowerCase().indexOf(qq) >= 0 || String(s.email || '').toLowerCase().indexOf(qq) >= 0 || String(s.person_code || '').toLowerCase().indexOf(qq) >= 0)) return false;
      if (ST.f.group && s.group_id !== ST.f.group) return false;
      if (ST.f.course && courseOf(s.level) !== ST.f.course) return false;
      if (ST.f.level && String(s.level) !== String(ST.f.level)) return false;
      if (!readOnly() && ST.f.pay && payState(s.id) !== ST.f.pay) return false;
      var sq = ST.f.squick || '';
      if (sq === 'late' && payState(s.id) !== 'overdue') return false;
      if (sq === 'partial' && payState(s.id) !== 'partial') return false;
      if (sq === 'renew' && !(Number(s.progress) >= 100)) return false;
      if (sq === 'nogroup' && s.group_id) return false;
      return true;
    });
  }

  var COURSE_SIZE = { basic: 9, advanced: 3 };
  function courseOf(no) { no = Number(no) || 0; return no >= 10 ? 'advanced' : 'basic'; }
  function courseLevelOf(no) { no = Number(no) || 0; return no >= 10 ? no - 9 : no; }
  function courseName(c) { return c === 'advanced' ? 'Advanced Conversation' : 'Basic Course'; }
  /* one course of 12 levels (1-9 basic, 10-12 Advanced Conversation): the number shown is the
     real level out of 12, never an inside-the-track number and never the old nine-level denominator */
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  /* counted nouns, the way Arabic counts them: 0 «مفيش …», 1 «… واحد», 2 «…ين», 3-10 «n …» plural,
     11 and up back to the singular. English keeps its own 1/n form. */
  var CNT = {
    students: { none: 'مفيش طلبة', one: 'طالب واحد', two: 'طالبين', few: 'طلاب', many: 'طالب', en1: '1 student', enN: 'students', enNone: 'No students' },
    teachers: { none: 'مفيش مدرسين', one: 'مدرس واحد', two: 'مدرسين', few: 'مدرسين', many: 'مدرس', en1: '1 teacher', enN: 'teachers', enNone: 'No teachers' },
    groups: { none: 'مفيش مجموعات', one: 'مجموعة واحدة', two: 'مجموعتين', few: 'مجموعات', many: 'مجموعة', en1: '1 group', enN: 'groups', enNone: 'No groups' },
    sessions: { none: 'مفيش حصص', one: 'حصة واحدة', two: 'حصتين', few: 'حصص', many: 'حصة', en1: '1 session', enN: 'sessions', enNone: 'No sessions' },
    enrolled: { none: 'مفيش مسجلين', one: 'مسجل واحد', two: 'مسجلين', few: 'مسجلين', many: 'مسجل', en1: '1 enrolled', enN: 'enrolled', enNone: 'no one enrolled' },
    files: { none: 'مفيش ملفات', one: 'ملف واحد', two: 'ملفين', few: 'ملفات', many: 'ملف', en1: '1 file', enN: 'files', enNone: 'No files' },
    asgs: { none: 'مفيش واجبات', one: 'واجب واحد', two: 'واجبين', few: 'واجبات', many: 'واجب', en1: '1 homework', enN: 'homework items', enNone: 'No homework' },
    subs: { none: 'مفيش تسليمات', one: 'تسليم واحد', two: 'تسليمين', few: 'تسليمات', many: 'تسليم', en1: '1 submission', enN: 'submissions', enNone: 'No submissions' },
    reqs: { none: 'مفيش طلبات', one: 'طلب واحد', two: 'طلبين', few: 'طلبات', many: 'طلب', en1: '1 request', enN: 'requests', enNone: 'No requests' }
  };
  function cnt(n, kind) {
    var k = Number(n) || 0;
    var c = CNT[kind] || CNT.students;
    if (lang() === 'en') return k === 0 ? c.enNone : (k === 1 ? c.en1 : k + ' ' + c.enN);
    if (k === 0) return c.none;
    if (k === 1) return c.one;
    if (k === 2) return c.two;
    var w = (k >= 3 && k <= 10) ? c.few : c.many;
    return arNum(k) + ' ' + w;
  }
  /* the home alerts count a noun that also carries an adjective, so both follow the rule:
     0 مفيش / 1 واحد / 2 dual / 3-10 plural / 11+ singular. Kind picks the noun and its word. */
  /* "٢ من ٤ طلاب ليهم رسوم مسجلة"; with no students at all there is nothing to count */
  /* the delete warning opens with a whole sentence: with no students it says so on its own
     ("مفيش طلبة في المجموعة دي"), never a positive opener followed by a negation */
  /* the "of N enrolled" line under the active-students stat: the noun follows the count,
     and with nobody enrolled the line says that instead of "of none" */
  function gEnrolledNote(n) {
    var k = Number(n) || 0;
    if (lang() === 'en') return k === 0 ? 'no one enrolled yet' : 'of ' + k + ' enrolled';
    if (k === 0) return 'مفيش مسجلين لسه';
    if (k === 1) return 'من مسجل واحد';
    if (k === 2) return 'من مسجلين';
    return 'من ' + arNum(k) + (k <= 10 ? ' مسجلين' : ' مسجل');
  }
  function gDelWho(n) {
    var k = Number(n) || 0, A = lang() === 'ar';
    if (!A) {
      if (!k) return 'This group has no students';
      if (k === 1) return 'This group has 1 student';
      return 'This group has ' + k + ' students';
    }
    if (!k) return 'مفيش طلبة في المجموعة دي';
    if (k === 1) return 'المجموعة فيها طالب واحد';
    if (k === 2) return 'المجموعة فيها طالبين';
    return 'المجموعة فيها ' + arNum(k) + (k <= 10 ? ' طلاب' : ' طالب');
  }
  function gFeeLine(priced, total) {
    var k = Number(total) || 0, p = Number(priced) || 0;
    if (lang() === 'en') return k === 0 ? 'No students in this group yet' : p + ' of ' + k + (k === 1 ? ' student has a fee on record' : ' students have a fee on record');
    if (k === 0) return 'مفيش طلاب في المجموعة دي لسه';
    return arNum(p) + ' من ' + cnt(k, 'students') + ' ليهم رسوم مسجلة';
  }
  function attnPhrase(kind, n) {
    var k = Number(n) || 0, A = lang() === 'ar';
    if (!k) {
      var z = { signups: ['مفيش طلبات تسجيل جديدة', 'no new signups'], receipts: ['مفيش إيصالات مستنية تأكيد', 'no receipts awaiting confirmation'],
        late: ['مفيش طلاب متأخرين في الدفع', 'no students overdue'], reqs: ['مفيش طلبات من الطلبة', 'no open student requests'],
        rate: ['مفيش مدرسين محتاجين تقييم', 'no teachers to rate'] }[kind] || ['مفيش', 'none'];
      return A ? z[0] : z[1];
    }
    if (kind === 'signups') {
      if (!A) return k + (k === 1 ? ' new signup' : ' new signups');
      if (k === 1) return 'طلب تسجيل جديد واحد';
      if (k === 2) return 'طلبين تسجيل جداد';
      return arNum(k) + (k <= 10 ? ' طلبات تسجيل جديدة' : ' طلب تسجيل جديد');
    }
    if (kind === 'receipts') {
      if (!A) return k + (k === 1 ? ' receipt awaiting confirmation' : ' receipts awaiting confirmation');
      if (k === 1) return 'إيصال واحد مستني تأكيد';
      if (k === 2) return 'إيصالين مستنيين تأكيد';
      return arNum(k) + (k <= 10 ? ' إيصالات مستنية تأكيد' : ' إيصال مستني تأكيد');
    }
    if (kind === 'late') {
      if (!A) return k + (k === 1 ? ' student overdue on payment' : ' students overdue on payment');
      if (k === 1) return 'طالب واحد متأخر في الدفع';
      if (k === 2) return 'طالبين متأخرين في الدفع';
      return arNum(k) + (k <= 10 ? ' طلاب متأخرين في الدفع' : ' طالب متأخر في الدفع');
    }
    if (kind === 'reqs') {
      if (!A) return k + (k === 1 ? ' open student request' : ' open student requests');
      if (k === 1) return 'طلب واحد من الطلبة مفتوح';
      if (k === 2) return 'طلبين من الطلبة مفتوحين';
      return arNum(k) + (k <= 10 ? ' طلبات من الطلبة مفتوحة' : ' طلب من الطلبة مفتوح');
    }
    /* rate */
    if (!A) return k + (k === 1 ? ' teacher to rate' : ' teachers to rate');
    if (k === 1) return 'مدرس واحد محتاج تقييم';
    if (k === 2) return 'مدرسين اتنين محتاجين تقييم';
    return arNum(k) + (k <= 10 ? ' مدرسين محتاجين تقييم' : ' مدرس محتاج تقييم');
  }
  function lvlOf12(no) { var k = Number(no) || 0; return ht('المستوى ' + arNum(k) + ' من ١٢', 'Level ' + k + ' of 12'); }
  function levelText(no) { no = Number(no) || 0; if (!no) return '-'; var c = courseOf(no); return courseName(c) + ' · ' + lvlOf12(no); }
  function levelOpts(from, to, sel) { var h = ''; for (var i = from; i <= to; i++) h += '<option value="' + i + '"' + (String(sel) === String(i) ? ' selected' : '') + '>' + (lang() === 'en' ? 'Level ' + i + ' of 12' : 'المستوى ' + arNum(i) + ' من ١٢') + '</option>'; return h; }
  window.__adCourse = function (c) { var sel = document.getElementById('sfLevel'); if (!sel) return; sel.innerHTML = c === 'advanced' ? levelOpts(10, 12, 10) : levelOpts(1, 9, 1); };
  window.__adCourseNS = function (c) { var sel = document.getElementById('nsLevel'); if (!sel) return; sel.innerHTML = c === 'advanced' ? levelOpts(10, 12, 10) : levelOpts(1, 9, 1); };
  /* group or private: the picker only matters for a group, and a private student gets their own
     group created with them, so neither choice leaves a box that can be answered wrongly */
  window.__adNsType = function () {
    var v = (document.getElementById('nsType') || {}).value || '';
    var gw = document.getElementById('nsGroupWrap'), pn = document.getElementById('nsPrivateNote');
    var pw = document.getElementById('nsPrivWrap');
    if (gw) gw.style.display = v === 'group' ? '' : 'none';
    if (pn) pn.style.display = v === 'private' ? '' : 'none';
    if (pw) pw.style.display = v === 'private' ? '' : 'none';
  };

  function viewStudents() {
    if (ST.f.group && !ST.groups.some(function (g) { return g.id === ST.f.group; })) ST.f.group = '';
    if (readOnly()) ST.f.pay = '';
    var list = studentFiltered();
    var levels = [];
    for (var i = 1; i <= 12; i++) levels.push(i);
    var selIds = Object.keys(ST.sel || {});
    /* support is names-only: no payment column, no payment filter, no bulk selection */
    var mayPay = !readOnly();
    var maySel = !readOnly();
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
    /* the approved pattern again: a search box, chips for the quick states, and «فلترة» for the
       rest (course, level, group, payment state) in the sheet. */
    var sqk = ST.f.squick || '';
    function stuChip(v, lbl) {
      return '<button class="ad-chip' + (sqk === v ? ' on' : '') + '" type="button" data-do="stu-chip" data-v="' + v + '">' + esc(lbl) + '</button>';
    }
    var filters = '<div class="ad-filters">' +
      '<input id="adStuQ" type="search" data-f="q" autocomplete="off" placeholder="' + esc(t('search_students')) + '" value="' + esc(ST.f.q || '') + '" style="flex:1 1 220px">' +
      '<button class="ad-btn sec sm" type="button" data-do="flt-open">' + esc(t('filter')) + fltBadge(fltCount({ q: ST.f.q, squick: ST.f.squick, course: ST.f.course, level: ST.f.level, group: ST.f.group, pay: ST.f.pay, showInactive: ST.f.showInactive })) + '</button>' +
      '</div>' +
      '<div class="ad-chiprow">' +
        '<button class="ad-chip' + (ST.f.stuDeleted ? ' on' : '') + '" type="button" data-do="stu-del-view">' + esc(ht('المحذوفة', 'Deleted')) + ' · ' + arNum((ST.studentsDeleted || []).length) + '</button>' +
        stuChip('', t('all')) +
        (mayPay ? stuChip('late', ht('متأخر في الدفع', 'Overdue')) + stuChip('partial', ht('دفع جزئي', 'Part-paid')) : '') +
        stuChip('renew', ht('مستني تجديد', 'Awaiting renewal')) +
        stuChip('nogroup', ht('من غير مجموعة', 'No group')) +
      '</div>' +
      ((ST.f.q || sqk || ST.f.course || ST.f.level || ST.f.group || ST.f.pay)
        ? '<div class="ad-hint" style="margin:0 0 10px">' + esc(ht('بيعرض ' + list.length + ' من ' + ST.students.filter(function (x) { return ST.f.showInactive || x.active !== false; }).length + ' طالب', 'Showing ' + list.length + ' of ' + ST.students.filter(function (x) { return ST.f.showInactive || x.active !== false; }).length)) + '</div>'
        : '');
    var stuFltBody = document.getElementById('adFltBody');
    var stuFltH = document.querySelector('#adFltSheet h3');
    if (stuFltH) stuFltH.textContent = ht('فلترة الطلاب', 'Filter students');
    if (stuFltBody) {
      stuFltBody.innerHTML = '<div class="ad-filters ad-sh2">' +
        '<label class="ad-shf"><span>' + esc(t('course')) + '</span><select data-f="course"><option value="">' + esc(t('f_course')) + '</option>' + ['basic', 'advanced'].map(function (c) {
          return '<option value="' + c + '"' + (ST.f.course === c ? ' selected' : '') + '>' + courseName(c) + '</option>';
        }).join('') + '</select></label>' +
        '<label class="ad-shf"><span>' + esc(t('th_level')) + '</span><select data-f="level" dir="ltr" style="text-align:right"><option value="">' + esc(t('f_level')) + '</option>' + levels.filter(function (l) { return !ST.f.course || courseOf(l) === ST.f.course; }).map(function (l) {
          return '<option value="' + l + '"' + (String(ST.f.level) === String(l) ? ' selected' : '') + '>' + levelText(l) + '</option>';
        }).join('') + '</select></label>' +
        '<label class="ad-shf"><span>' + esc(t('th_group')) + '</span><select data-f="group"><option value="">' + esc(t('f_group')) + '</option>' + ST.groups.map(function (g) {
          return '<option value="' + esc(g.id) + '"' + (ST.f.group === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>';
        }).join('') + '</select></label>' +
        (mayPay ? '<label class="ad-shf"><span>' + esc(t('th_pay')) + '</span><select data-f="pay"><option value="">' + esc(t('f_pay')) + '</option>' +
          ['paid', 'partial', 'due'].map(function (p) { return '<option value="' + p + '"' + (ST.f.pay === p ? ' selected' : '') + '>' + esc(t(p)) + '</option>'; }).join('') +
        '</select></label>' : '') +
        '<label class="ad-flex" style="gap:8px;font-size:13px;color:var(--mute);flex-basis:100%"><input type="checkbox" data-f="showInactive"' + (ST.f.showInactive ? ' checked' : '') + '> ' + esc(t('show_inactive')) + '</label>' +
        '</div>' +
        '<div class="ad-flt-act"><button class="ad-btn" type="button" data-do="flt-close">' + esc(ht('تم', 'Done')) + '</button>' +
        '<button class="ad-btn sec" type="button" data-do="stu-flt-clear">' + esc(ht('امسح الفلتر', 'Clear filter')) + '</button></div>';
    }

    var head = '<tr>' + (maySel ? '<th class="ad-selcol"><input type="checkbox" data-do="stu-sel-all" aria-label="' + esc(t('bulk_sel', { n: '' })) + '"></th>' : '') + '<th>' + esc(t('th_student')) + '</th><th>' + esc(t('th_group')) + '</th><th>' + esc(t('th_level')) + '</th><th>' + esc(t('th_progress')) + '</th>' + (mayPay ? '<th>' + esc(t('th_pay')) + '</th>' : '') + '<th class="ad-act"></th></tr>';
    var body = list.map(function (s) {
      if (ST.f.stuDeleted) {
        return '<tr>' +
          '<td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub">' + esc(s.person_code || '') + (s.deleted_reason ? ' · ' + esc(s.deleted_reason) : '') + '</span></td>' +
          '<td colspan="' + (mayPay ? 4 : 3) + '" class="ad-m">' + esc(fmtDT(s.deleted_at)) + '</td>' +
          '<td class="ad-act"><button class="ad-btn sec sm" type="button" data-do="student-restore" data-id="' + esc(s.id) + '">' + esc(ht('رجّعه', 'Restore')) + '</button></td></tr>';
      }
      var st = payState(s.id);
      return '<tr data-do="student-open" data-id="' + esc(s.id) + '">' +
        (maySel ? '<td class="ad-selcol"><input type="checkbox" data-do="stu-sel" data-id="' + esc(s.id) + '"' + (ST.sel && ST.sel[s.id] ? ' checked' : '') + ' aria-label="' + esc(dn(s)) + '"></td>' : '') +
        '<td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub">' + esc(s.person_code || '') + (s.email && canPersonal() ? ' · ' + esc(s.email) : '') + (s.active === false ? ' · ' + esc(t('suspended')) : '') + '</span></td>' +
        '<td>' + esc(groupName(s.group_id) || '—') + '</td>' +
        '<td>' + esc(levelText(s.level)) + '</td>' +
        '<td><span class="ad-progress"><i style="width:' + Math.max(0, Math.min(100, s.progress || 0)) + '%"></i></span> <span class="ad-m ad-num">' + (s.progress || 0) + '%</span></td>' +
        (mayPay ? '<td>' + payTag(st) + '</td>' : '') +
        '<td class="ad-act"><button class="ad-btn sec sm" type="button" data-do="student-open" data-id="' + esc(s.id) + '">' + esc(t('open')) + '</button></td></tr>';
    }).join('');

    var cards = list.map(function (s) {
      if (ST.f.stuDeleted) {
        return '<div class="ad-mcard"><div class="ad-mcard-top"><b>' + esc(dn(s)) + '</b><span class="ad-spacer"></span>' +
          '<button class="ad-btn sec sm" type="button" data-do="student-restore" data-id="' + esc(s.id) + '">' + esc(ht('رجّعه', 'Restore')) + '</button></div>' +
          '<div class="ad-kv"><span>' + esc(t('code')) + ': <b class="ad-ltr">' + esc(s.person_code || '—') + '</b></span>' +
          '<span>' + esc(fmtDT(s.deleted_at)) + '</span>' +
          (s.deleted_reason ? '<span style="flex-basis:100%">' + esc(s.deleted_reason) + '</span>' : '') + '</div></div>';
      }
      var st = payState(s.id);
      return '<div class="ad-mcard" data-do="student-open" data-id="' + esc(s.id) + '">' +
        '<div class="ad-mcard-top">' + (maySel ? '<input type="checkbox" data-do="stu-sel" data-id="' + esc(s.id) + '"' + (ST.sel && ST.sel[s.id] ? ' checked' : '') + ' aria-label="' + esc(dn(s)) + '">' : '') + '<b>' + esc(dn(s)) + '</b><span class="ad-spacer"></span>' + (s.active === false ? tag(t('suspended'), 'bad') + ' ' : '') + (mayPay ? payTag(st) : '') + '</div>' +
        '<div class="ad-kv"><span>' + esc(t('code')) + ': <b class="ad-ltr">' + esc(s.person_code || '—') + '</b></span>' +
        '<span>' + esc(t('group')) + ': <b>' + esc(groupName(s.group_id) || '—') + '</b></span>' +
        '<span>' + esc(t('level')) + ': <b>' + esc(levelText(s.level)) + '</b></span>' +
        (canPersonal() && s.email ? '<span style="flex-basis:100%">' + esc(t('email')) + ': <b class="ad-ltr">' + esc(s.email) + '</b></span>' : '') +
        '</div></div>';
    }).join('');

    var bodyHtml = list.length
      ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
        '<div class="ad-cards-mobile">' + cards + '</div>'
      : empty(ST.f.q || ST.f.group || ST.f.level || ST.f.pay ? t('empty_students') : t('no_students'), ST.f.q || ST.f.group || ST.f.level || ST.f.pay ? t('empty_students_sub') : t('no_students_sub'), 'users');

    return {
      h: t('nav_students'), sub: cnt(ST.students.filter(function (s) { return s.active !== false; }).length, 'students') + ht(' على البوابة', ' enrolled'),
      acts: (readOnly() ? '' : '<button class="ad-btn" type="button" data-do="add-student">' + ic('plus') + esc(t('add_student')) + '</button>' +
        '<button class="ad-btn sec" type="button" data-do="students-csv">' + esc(t('export_csv')) + '</button>'),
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
        (!readOnly() && s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(myDue[0].id) + '">' + esc(t('remind')) + '</button>' : '') +
        (readOnly() ? '' : (noAmount(myDue[0].amount)
          ? '<button class="ad-btn sm" type="button" disabled title="' + esc(t('mark_paid_zero')) + '">' + esc(t('mark_paid')) + '</button>'
          : '<button class="ad-btn sm" type="button" data-do="pay-mark-paid" data-id="' + esc(myDue[0].id) + '">' + esc(t('mark_paid')) + '</button>')) + '</div>';
    } else if (myWait.length) {
      naRow = '<div class="ad-row ad-next ad-owes-row"><span class="ad-grow"><b>' + esc(t('na_wait')) + '</b></span>' +
        (readOnly() ? '' : '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(myWait[0].id) + '">' + esc(t('confirm_pay')) + '</button>') + '</div>';
    } else {
      naRow = '<div class="ad-row ad-next ad-owes-row"><span class="ad-grow"><b>' + esc(t('na_ok')) + '</b></span></div>';
    }
    var nextAction = '<div class="ad-sec-title">' + esc(t('next_action')) + '</div><div class="ad-rows">' + naRow + '</div>';
    var pays = ST.payments.filter(function (p) { return p.student_id === id; }).slice(0, 5);
    var payRows = pays.length ? '<div class="ad-rows">' + pays.map(function (p) {
      return '<div class="ad-row"><span class="ad-grow"><b class="ad-ltr">' + esc(p.period || '') + '</b> <span class="ad-m">· ' + esc(money(p.amount || 0)) + '</span></span>' + payTag(p.status, p) + '</div>';
    }).join('') + '</div>' : '<p class="ad-hint">' + esc(t('no_payments')) + '</p>';

    /* what this student pays at their current level: an internal amount of their own, never a
       published price and never a default. Gated on payments.view, and the database refuses the
       row to anyone without it, so hiding it here is a courtesy, not the rule. */
    var canSeePrice = (ST.me && ST.me.admin_role === 'owner') || can('payments.view') || can('finance.view_totals');
    var lvNo = (s.level_no != null ? Number(s.level_no) : (Number(s.level) || 1));
    if (!(lvNo >= 1 && lvNo <= 12)) lvNo = 1;
    var myPrice = (ST.prices || []).filter(function (x) { return x.student_id === id && Number(x.level_no) === lvNo; })[0] || null;
    var priceSec = (canSeePrice && !readOnly()) ? '<div class="ad-sec-title">' + esc(ht('الرسوم', 'Fees')) + '</div>' +
      '<div class="ad-field-row">' +
        field(ht('المبلغ لهذا المستوى', 'Amount for this level'), '<input id="sfPrice" dir="ltr" inputmode="decimal" value="' + esc(myPrice ? String(myPrice.amount) : '') + '" placeholder="' + esc(ht('غير محدد', 'not set')) + '">') +
        field(ht('ملاحظة', 'Note'), '<input id="sfPriceNote" value="' + esc(myPrice && myPrice.note ? myPrice.note : '') + '">') +
      '</div>' +
      '<div class="ad-hint" style="margin:0 0 10px">' + esc(ht('مبلغ داخلي للطالب في المستوى ' + lvNo + '، مش مربوط بأي قائمة أسعار معلنة.', 'An internal amount for this student at level ' + lvNo + ', not tied to any published price list.')) + '</div>' +
      '<div class="ad-flex" style="margin-bottom:12px"><button class="ad-btn sec sm" type="button" data-do="price-save" data-id="' + esc(id) + '">' + esc(ht('حفظ الرسوم', 'Save fee')) + '</button></div>' : '';

    /* the level result: the student's teacher, an admin or the manager records it. Passing moves
       the student up one level, writes the new level's fee when one is given, and files a renewal
       request; failing leaves the level alone. The database decides who may write; hiding the
       buttons from a read-only role here is a courtesy, not the rule. */
    var canOutcome = !readOnly() && (can('students.assign_group') || can('groups.manage'));
    var lvNow = (s.level_no != null ? Number(s.level_no) : (Number(s.level) || 1));
    if (!(lvNow >= 1 && lvNow <= 12)) lvNow = 1;
    var outcomeSec = canOutcome ? '<div class="ad-sec-title">' + esc(ht('النتيجة', 'Result')) + '</div>' +
      '<div class="ad-card" style="padding:12px 14px;margin-bottom:10px">' +
        '<b>' + esc(ht('المستوى الحالي: ', 'Current level: ')) + '<span class="ad-ltr">' + esc(lvLabel(lvNow)) + '</span></b>' +
        '<div class="ad-m" style="margin:4px 0 10px">' + esc(ht('المدرس أو الأدمن أو المدير بيسجّل النتيجة. النجاح بيرفع الطالب للمستوى اللي بعده وبيعمل طلب تجديد، والرسوب بيسيب المستوى زي ما هو.',
          'The teacher, an admin or the manager records the result. Passing moves the student up a level and files a renewal request; failing leaves the level as it is.')) + '</div>' +
        '<div class="ad-flex" style="gap:8px;flex-wrap:wrap">' +
          '<button class="ad-btn sm" type="button" data-do="student-pass" data-id="' + esc(id) + '">' + esc(ht('نجح', 'Passed')) + '</button>' +
          '<button class="ad-btn sec sm" type="button" data-do="student-fail" data-id="' + esc(id) + '">' + esc(ht('راسب', 'Failed')) + '</button>' +
        '</div></div>' : '';

    var body = nextAction +
      '<div class="ad-sec-title">' + esc(t('basics')) + '</div>' +
      field(t('name'), '<input id="sfName" value="' + esc(dn(s)) + '">') +
      field(t('name_en'), '<input id="sfNameEn" dir="ltr" value="' + esc(s.name_en || trAr(dn(s))) + '"><div class="ad-hint" style="margin:6px 0 0">' + esc(t('name_en_hint')) + '</div>') +
      field(t('phone'), canPersonal() ? '<input id="sfPhone" dir="ltr" value="' + esc(s.phone || '') + '">' : '<input dir="ltr" value="—" disabled>') +
      '<div class="ad-field-row">' +
        field(t('code'), '<input value="' + esc(s.person_code || '') + '" disabled>') +
      '</div>' +
      field(t('email'), '<input dir="ltr" value="' + esc(canPersonal() ? (s.email || '') : '—') + '" disabled>') +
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
      priceSec +
      outcomeSec +
      (readOnly() ? '' : '<div class="ad-sec-title">' + esc(t('last_payments')) + '</div>' + payRows) +
      (readOnly() ? '' : '<div class="ad-card" style="padding:12px 14px;margin-bottom:10px">' +
        '<b>' + esc(ht('تعيين باسورد جديد', 'Set a new password')) + '</b>' +
        '<div class="ad-m" style="margin:4px 0 8px">' + esc(ht('بيديك باسورد جديد على طول. مسار «نسيت الباسورد» بالإيميل بيفضل شغال زي ما هو.', 'Sets a new password right away. The email "forgot password" flow keeps working.')) + '</div>' +
        '<div class="ad-flex" style="gap:8px;flex-wrap:wrap">' +
        '<input id="sfNewPw" type="text" dir="ltr" autocomplete="new-password" placeholder="' + esc(ht('باسورد جديد (8 حروف على الأقل)', 'New password (8+ chars)')) + '" style="flex:1 1 180px;min-width:150px">' +
        '<button class="ad-btn sec sm" type="button" data-do="student-setpw" data-id="' + esc(id) + '">' + esc(ht('تعيين', 'Set')) + '</button>' +
        '</div></div>') +
      '<div class="ad-sec-title">' + esc(t('actions')) + '</div>' +
      '<div class="ad-flex">' +
        '<button class="ad-btn sec sm" type="button" data-do="student-reset" data-id="' + esc(id) + '">' + esc(t('reset_link')) + '</button>' +
        '<button class="ad-btn ' + (s.active === false ? '' : 'danger') + ' sm" type="button" data-do="student-active" data-id="' + esc(id) + '">' + esc(s.active === false ? t('activate') : t('suspend')) + '</button>' +
        (isOwnerMe() || can('students.delete')
          ? '<button class="ad-btn danger sm" type="button" data-do="student-delete" data-id="' + esc(id) + '">' + esc(ht('حذف الطالب', 'Delete student')) + '</button>'
          : '') +
      '</div>';

    /* same rule as the teacher and admin panels: a role that cannot write gets no Save button
       the server would refuse, and the form is disabled instead. */
    var roS = readOnly();
    if (roS) body = '<fieldset disabled style="border:0;margin:0;padding:0;min-width:0">' + body + '</fieldset>';
    var foot = '<button class="ad-btn sec" type="button" data-do="panel-close">' + esc(t('close')) + '</button>' +
      (roS
        ? '<span class="ad-hint" style="margin:0;max-width:16rem">' + esc(ht('الدور ده للقراءة بس، مش بيكتب.', 'This role reads only; it does not save.')) + '</span>'
        : '<button class="ad-btn" type="button" data-do="student-save" data-id="' + esc(id) + '">' + esc(t('save_changes')) + '</button>');

    openPanel(t('panel_student'), (dn(s) || '') + (s.person_code ? ' · ' + s.person_code : ''), body, foot);
  }

  /* ---------------- teachers ---------------- */
  function viewTeachers() {
    var list = ST.teachers;
    var lb = {};
    ST.leaderboard.forEach(function (x) { lb[x.teacher_id || x.id] = x; });
    var rows2 = list.map(function (x) {
      var r = lb[x.id] || {};
      var sessions = sessionsThisMonth(x.id) || r.sessions || r.sessions_held || 0;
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
        '<span>' + esc(t('th_sessions')) + ': <b>' + n0(sessionsThisMonth(x.id)) + '</b></span></div></div>';
    }).join('');

    return {
      h: t('nav_teachers'), sub: cnt(list.length, 'teachers') + ht(' على البوابة', ' on the portal'),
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
      field(t('phone'), '<input id="tfPhone" dir="ltr" value="' + esc(x.phone || '') + '">') +
      '<div class="ad-field-row">' + field(t('th_rate'), '<input id="tfRate" type="number" min="0" step="10" dir="ltr" value="' + esc(String(x.rate || 0)) + '">') +
        field(t('hourly_rate'), '<input id="tfHourly" type="number" min="0" step="10" dir="ltr" value="' + esc(x.hourly == null ? '' : String(x.hourly)) + '">') + '</div>' +
      field(t('pay_mode'), '<select id="tfMode">' +
        [['per_session', t('pay_per_session')], ['hourly', t('pay_hourly')], ['salaried', t('pay_salaried')]].map(function (o) {
          return '<option value="' + o[0] + '"' + ((x.payMode || 'per_session') === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
        }).join('') + '</select>', t('pay_note')) +
      '<div class="ad-field-row">' +
        field(ht('راتب شهري', 'Monthly salary'), '<input id="tfMonthly" type="number" min="0" step="100" dir="ltr" value="' + esc(x.monthly == null ? '' : String(x.monthly)) + '">') +
      '</div>' +
      '<div class="ad-field-row">' +
        field(ht('بداية الراتب', 'Payroll from'), '<input id="tfPayFrom" type="text" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="dd/mm/yyyy" data-dp value="' + esc(DMY.toText(x.payStart)) + '">') +
        field(ht('نهاية الراتب', 'Payroll to'), '<input id="tfPayTo" type="text" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="dd/mm/yyyy" data-dp value="' + esc(DMY.toText(x.payEnd)) + '">') +
      '</div>' +
      '<p class="ad-hint" style="margin:0 0 12px">' + esc(ht('الراتب الشهري بيتقسم على أيام الشهر: لو بدأ يوم ١١ في شهر ٣١ يوم، بياخد ٢١ يوم بس. سيبه فاضي لو مش راتب شهري.', 'The monthly salary is split by the days of the month: starting on the 11th of a 31-day month pays 21 days. Leave it empty unless the mode is a monthly salary.')) + '</p>' +
      field(t('email'), '<input dir="ltr" value="' + esc(x.email || '') + '" disabled>') +
      '<div class="ad-sec-title">' + esc(t('actions')) + '</div>' +
      '<div class="ad-flex">' +
        '<button class="ad-btn sec sm" type="button" data-do="teacher-rate" data-id="' + esc(id) + '">' + esc(t('rate')) + '</button>' +
        '<button class="ad-btn sec sm" type="button" data-do="teacher-reset" data-id="' + esc(id) + '">' + esc(t('reset_link')) + '</button>' +
        '<button class="ad-btn ' + (x.active === false ? '' : 'danger') + ' sm" type="button" data-do="teacher-active" data-id="' + esc(id) + '">' + esc(x.active === false ? t('activate_t') : t('suspend_t')) + '</button>' +
      '</div>';
    /* a role that cannot write must not be offered a Save button the server will refuse: the
       whole form is disabled and the footer says why, instead of a button that errors. */
    var roT = readOnly();
    if (roT) body = '<fieldset disabled style="border:0;margin:0;padding:0;min-width:0">' + body + '</fieldset>';
    openPanel(t('nav_teachers'), dn(x) || '', body,
      '<button class="ad-btn sec" type="button" data-do="panel-close">' + esc(t('close')) + '</button>' +
      (roT
        ? '<span class="ad-hint" style="margin:0;max-width:16rem">' + esc(ht('الدور ده للقراءة بس، مش بيكتب.', 'This role reads only; it does not save.')) + '</span>'
        : '<button class="ad-btn" type="button" data-do="teacher-save" data-id="' + esc(id) + '">' + esc(t('save')) + '</button>'));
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
  var GDEL_TAB = 'live';
  var GKIND = 'all';
  function viewGroups() {
    /* the shell's boot rows for groups can arrive without days/start_time/duration_min, which
       left the cards showing "—". pull the full rows once when the groups view is opened. */
    if (!window.__gFresh) {
      window.__gFresh = 1;
      sb.from('groups').select('id,name,kind,level,level_no,schedule,teacher_id,join_url,days,start_time,duration_min,deleted_at,deleted_by,deleted_reason,restored_at,restored_by').order('name').then(function (r) {
        if (r && r.data) {
          ST.groups = rows(r.data);
          try { if (!document.querySelector('#adPanel.on, #adModal.on')) render(); } catch (e) {}
        }
      }, function () {});
    }
    var allLive = ST.groups.filter(function (g) { return !g.deleted_at; });
    var liveGroups = allLive.filter(function (g) {
      if (GKIND === 'group') return g.kind === 'group';
      if (GKIND === 'private') return g.kind === 'private';
      return true;
    });
    /* the approved pattern: search + quick chips on the screen, teacher and level in the sheet */
    var gq = String(ST.f.gq || '').trim().toLowerCase();
    var gsk = ST.f.gquick || '';
    function gcount(g) { return ST.students.filter(function (x) { return x.group_id === g.id && x.active !== false; }).length; }
    liveGroups = liveGroups.filter(function (g) {
      if (ST.f.gteacher && g.teacher_id !== ST.f.gteacher) return false;
      if (ST.f.glevel && String(g.level || '') !== String(ST.f.glevel)) return false;
      if (gq) {
        var hay = (String(g.name || '') + ' ' + String(teacherName(g.teacher_id) || '')).toLowerCase();
        if (hay.indexOf(gq) < 0) return false;
      }
      if (gsk === 'full' && !gcount(g)) return false;
      if (gsk === 'empty' && gcount(g)) return false;
      if (gsk === 'noteacher' && g.teacher_id) return false;
      return true;
    });
    var kindTag = function (g) {
      var lbl = g.kind === 'group' ? t('g_kind_group') : (g.kind === 'private' ? t('g_kind_private') : t('g_kind_unset'));
      return '<span class="ad-tag ' + (g.kind ? 'info' : 'mute') + '">' + esc(lbl) + '</span>';
    };
    var deadGroups = ST.groups.filter(function (g) { return !!g.deleted_at; });
    var gwho = function (id) { var a = (ST.admins || []).filter(function (x) { return x.id === id; })[0]; return a ? dn(a) : ''; };
    var deadCards = deadGroups.map(function (g) {
      return '<div class="ad-gcard" style="cursor:default">' +
        '<div class="ad-flex"><b>' + esc(g.name) + '</b><span class="ad-spacer"></span>' + tag(g.level || '—', 'info') + '</div>' +
        '<span class="ad-m">' + esc(t('g_deleted_by', { who: gwho(g.deleted_by) || '—', when: fmtDT(g.deleted_at) })) + '</span>' +
        (g.deleted_reason ? '<span class="ad-m">' + esc(g.deleted_reason) + '</span>' : '') +
        '<div class="ad-flex" style="gap:6px;margin-top:8px">' +
          '<button class="ad-btn sec sm" type="button" data-do="group-restore" data-id="' + esc(g.id) + '">' + esc(t('g_restore')) + '</button>' +
          (can('groups.purge') ? '<button class="ad-btn danger sm" type="button" data-do="group-purge" data-id="' + esc(g.id) + '">' + esc(t('g_purge')) + '</button>' : '') +
        '</div></div>';
    }).join('');
    var cards = liveGroups.map(function (g) {
      var n = ST.students.filter(function (s) { return s.group_id === g.id && s.active !== false; }).length;
      return '<button class="ad-gcard" type="button" data-do="group-open" data-id="' + esc(g.id) + '">' +
        '<div class="ad-flex"><b>' + esc(g.name) + '</b><span class="ad-spacer"></span>' + kindTag(g) + tag(g.level || '—', 'info') + '</div>' +
        '<span class="ad-m">' + (teacherName(g.teacher_id) ? esc(teacherName(g.teacher_id)) + ' · ' : '') + esc(cnt(n, 'students')) + '</span>' +
        '<span class="ad-m">' + esc(groupWhen(g) || schedText(g.schedule) || '—') + '</span>' +
        (g.join_url ? '<span class="ad-tag ok" style="align-self:flex-start">' + esc(t('g_link')) + '</span>' : '') +
        '</button>';
    }).join('');

    var kindRow = '<div class="ad-flex" style="gap:8px;margin:0 0 8px;flex-wrap:wrap">' +
      [['all', t('g_all'), allLive.length], ['group', t('g_kind_only_group'), allLive.filter(function (g) { return g.kind === 'group'; }).length], ['private', t('g_kind_only_private'), allLive.filter(function (g) { return g.kind === 'private'; }).length]]
        .map(function (o) {
          return '<button class="ad-btn ' + (GKIND === o[0] ? '' : 'sec') + ' sm" type="button" data-do="group-kind" data-id="' + o[0] + '">' + esc(o[1]) + ' (' + n0(o[2]) + ')</button>';
        }).join('') + '</div>';
    var tabs = '<div class="ad-flex" style="gap:8px;margin:0 0 12px">' +
      '<button class="ad-btn ' + (GDEL_TAB === 'live' ? '' : 'sec') + ' sm" type="button" data-do="group-tab" data-id="live">' + esc(t('g_live_tab', { n: n0(liveGroups.length) })) + '</button>' +
      '<button class="ad-btn ' + (GDEL_TAB === 'deleted' ? '' : 'sec') + ' sm" type="button" data-do="group-tab" data-id="deleted">' + esc(t('g_deleted_tab', { n: n0(deadGroups.length) })) + '</button></div>';
    function grpChip(v, lbl) {
      return '<button class="ad-chip' + (gsk === v ? ' on' : '') + '" type="button" data-do="grp-chip" data-v="' + v + '">' + esc(lbl) + '</button>';
    }
    var grpFilters = '<div class="ad-filters">' +
        '<input id="adGrpQ" type="search" data-f="gq" autocomplete="off" placeholder="' + esc(ht('بحث باسم المجموعة أو المدرس', 'Search by group or teacher')) + '" value="' + esc(ST.f.gq || '') + '" style="flex:1 1 220px">' +
        '<button class="ad-btn sec sm" type="button" data-do="flt-open">' + esc(t('filter')) + fltBadge(fltCount({ gq: ST.f.gq, gquick: ST.f.gquick, gteacher: ST.f.gteacher, glevel: ST.f.glevel })) + '</button>' +
      '</div>' +
      '<div class="ad-chiprow">' + grpChip('', t('all')) + grpChip('full', ht('فيها طلبة', 'Has students')) +
        grpChip('empty', ht('فاضية', 'Empty')) + grpChip('noteacher', ht('من غير مدرس', 'No teacher')) + '</div>';
    var grpFltBody = document.getElementById('adFltBody');
    var grpFltH = document.querySelector('#adFltSheet h3');
    if (grpFltH) grpFltH.textContent = ht('فلترة المجموعات', 'Filter groups');
    if (grpFltBody) {
      var gteachers = (ST.teachers || []).slice().sort(function (a, b) { return String(dn(a)).localeCompare(String(dn(b))); });
      var glevels = [];
      allLive.forEach(function (g) { if (g.level && glevels.indexOf(g.level) < 0) glevels.push(g.level); });
      glevels.sort();
      grpFltBody.innerHTML = '<div class="ad-filters ad-sh2">' +
        '<label class="ad-shf"><span>' + esc(t('th_teacher')) + '</span><select data-f="gteacher"><option value="">' + esc(ht('كل المدرسين', 'All teachers')) + '</option>' +
          gteachers.map(function (x) { return '<option value="' + esc(x.id) + '"' + (ST.f.gteacher === x.id ? ' selected' : '') + '>' + esc(dn(x)) + '</option>'; }).join('') +
        '</select></label>' +
        '<label class="ad-shf"><span>' + esc(t('th_level')) + '</span><select data-f="glevel"><option value="">' + esc(t('f_level')) + '</option>' +
          glevels.map(function (l) { return '<option value="' + esc(l) + '"' + (ST.f.glevel === l ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') +
        '</select></label>' +
        '</div>' +
        '<div class="ad-flt-act"><button class="ad-btn" type="button" data-do="flt-close">' + esc(ht('تم', 'Done')) + '</button>' +
        '<button class="ad-btn sec" type="button" data-do="grp-flt-clear">' + esc(ht('امسح الفلتر', 'Clear filter')) + '</button></div>';
    }
    var body = GDEL_TAB === 'deleted'
      ? (deadGroups.length ? '<div class="ad-gcards">' + deadCards + '</div><p class="ad-hint" style="margin-top:10px">' + esc(t('g_restore_note')) + '</p>' : empty(t('g_none_deleted'), '', 'grid'))
      : (liveGroups.length ? '<div class="ad-gcards">' + cards + '</div>' : empty(t('no_groups'), t('no_groups_sub'), 'grid'));
    return {
      h: t('nav_groups'), sub: cnt(liveGroups.length, 'groups') + ht(' على البوابة', ' on the portal'),
      acts: '<button class="ad-btn" type="button" data-do="add-group">' + ic('plus') + esc(t('add_group')) + '</button>',
      html: '<div class="ad-card">' + kindRow + tabs + grpFilters + body + '</div>'
    };
  }

  /* session length: the admin types the minutes (quick buttons for the usual 60/90/120) and
     the label is generated from the number. The value lives in groups.duration_min and
     everything else (join window, student/teacher pages, hourly teacher pay) reads it there. */
  function durText(min) {
    var m = Math.round(Number(min) || 0);
    if (!m) return '';
    var en = lang() === 'en';
    var d = function (n) { return en ? String(n) : String(n).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[c]; }); };
    if (m === 60) return en ? '1 hour' : 'ساعة';
    if (m === 90) return en ? '1.5 hours' : 'ساعة ونص';
    if (m === 120) return en ? '2 hours' : 'ساعتين';
    if (m === 150) return en ? '2.5 hours' : 'ساعتين ونص';
    if (m === 180) return en ? '3 hours' : '٣ ساعات';
    if (m === 210) return en ? '3.5 hours' : '٣ ساعات ونص';
    if (m === 240) return en ? '4 hours' : '٤ ساعات';
    var h = Math.floor(m / 60), r = m % 60;
    var hw = h === 1 ? 'ساعة' : (h === 2 ? 'ساعتين' : d(h) + ' ساعات');
    var q = r === 15 ? 'ربع' : (r === 30 ? 'نص' : (r === 45 ? 'تلات أرباع' : ''));
    if (en) return m + ' min';
    if (h && !r) return hw;
    if (h && q) return hw + ' و' + q;
    if (h) return hw + ' و' + d(r) + ' دقيقة';
    return d(m) + ' دقيقة';
  }
  window.__durText = function (id) {
    var el = document.getElementById(id), out = document.getElementById(id + 'Txt');
    if (out) out.textContent = durText(el ? el.value : '');
  };
  function durRead(prefix) {
    var el = document.getElementById(prefix + 'Duration');
    var v = Math.round(Number(el ? el.value : NaN));
    return (v >= 15 && v <= 240) ? v : null;
  }
  /* the two settings rows the portal reads. Each one falls back to the value that used to be
     hardcoded here, so a missing or malformed row can never break the screen. */
  var QUICK_DEF = [60, 90, 120, 150, 180, 210, 240];
  function cfgGroupDefaults() {
    var v = (ST.cfg && ST.cfg.groupDefaults) || {};
    var d = Math.round(Number(v.duration_min));
    if (!(d >= 15 && d <= 240)) d = 90;
    var q = Array.isArray(v.quick_durations) ? v.quick_durations.map(function (n) { return Math.round(Number(n)); }).filter(function (n) { return n >= 15 && n <= 240; }) : [];
    if (!q.length) q = QUICK_DEF.slice();
    return { duration: d, quick: q };
  }
  /* who a student or a teacher may message: one designated person, kept in the settings row so
     it can be changed here without touching the database */
  function cfgChat() {
    var v = (ST.cfg && ST.cfg.chat) || {};
    return { contact: String(v.contact_user_id || '') };
  }
  /* whether the owner lets grades be purged at all. The database reads the same row: with the
     switch off, grades_purge_can answers false and grades_purge_apply refuses and records the
     refusal in the audit log. A missing row means on, which is how the portal behaved before. */
  function cfgPurge() {
    var v = (ST.cfg && ST.cfg.gradesPurge) || {};
    return { allowed: v.allowed === undefined || v.allowed === null ? true : !!v.allowed };
  }
  function cfgJoin() {
    var v = (ST.cfg && ST.cfg.sessionJoin) || {};
    var b = Math.round(Number(v.opens_before_min));
    if (!(b >= 1 && b <= 120)) b = 15;
    var a = Math.round(Number(v.close_after_min));
    if (!(a >= 15 && a <= 240)) a = 90;
    return { before: b, after: a };
  }
  /* how many sessions one level holds. The generator function in the database reads the same
     key, so this number and the button label can never drift apart from what it actually does. */
  function cfgSessionsPerLevel() {
    var v = (ST.cfg && ST.cfg.sessionsPerLevel) || {};
    var n = Math.round(Number(v.count));
    if (!(n >= 1 && n <= 40)) n = 8;
    return n;
  }
  /* the free placement window. days 0 means open to everyone; a larger number keeps the test
     free for that many days from signup and then closes the result. enforced=false ignores the
     number. The database reads this same row in placement_free_state(), which also refuses to
     save a result once the window is closed, so the page and the server cannot disagree. */
  function cfgFree() {
    var v = (ST.cfg && ST.cfg.freeWindow) || {};
    var d = Math.round(Number(v.days));
    if (!(d >= 0 && d <= 365)) d = 0;
    return { days: d, enforced: v.enforced === undefined || v.enforced === null ? false : !!v.enforced };
  }
  /* the three ceilings: failed sign-ins per IP per minute (the edge), failed sign-ins per account
     per quarter hour (the database - the real protection), and accounts an admin may open per hour.
     functions/_lib/rate.js and srv_login_gate read the same row through rate_limit_config(), so a
     number saved here is what the next check uses - no deploy, and nothing to keep in step. */
  function cfgRate() {
    var v = (ST.cfg && ST.cfg.rateLimits) || {};
    var a = Math.round(Number(v.login_fail_per_min));
    if (!(a >= 1 && a <= 600)) a = 30;
    var b = Math.round(Number(v.create_per_hour));
    if (!(b >= 1 && b <= 1000)) b = 30;
    var c = Math.round(Number(v.account_per_15min));
    if (!(c >= 1 && c <= 100)) c = 5;
    var d = Math.round(Number(v.signup_per_hour));
    if (!(d >= 1 && d <= 1000)) d = 30;
    var e = Math.round(Number(v.signup_per_email_hour));
    if (!(e >= 1 && e <= 20)) e = 3;
    return { loginFail: a, create: b, acct: c, signup: d, signupEmail: e };
  }
  /* the chat's own numbers: one row in chat_settings that the chat, the purge job and the
     attachment limit all read. The write goes through chat_set_settings, which checks
     settings.manage and writes before/after into the review log, so a change is never silent.
     The portal does not keep a second copy of these values: it reads the row every time. */
  var CHAT_CFG_F = [
    ['retention_months', 'الاحتفاظ بالمحادثات', 'Chat retention', 'شهور', 'months', 1, 36],
    ['purge_grace_days', 'مهلة قبل الحذف النهائي', 'Grace before final delete', 'أيام', 'days', 0, 365],
    ['attachment_retention_days', 'الاحتفاظ بالمرفقات', 'Attachment retention', 'أيام', 'days', 1, 365],
    ['attachment_max_bytes', 'أقصى حجم للمرفق', 'Max attachment size', 'ميجا', 'MB', 1, 50],
    ['attachment_max_width', 'أقصى عرض للصورة', 'Max image width', 'بكسل', 'px', 200, 4000],
    ['audit_retention_months', 'الاحتفاظ بسجل المراجعة', 'Audit log retention', 'شهور', 'months', 1, 120],
    ['poll_seconds', 'مدة تحديث الشات', 'Chat refresh', 'ثواني', 'seconds', 5, 300]
  ];
  var CHAT_CFG_MB = 1048576;
  function chatCfgLoad(cb) {
    sb.from('chat_settings').select('*').limit(1).then(function (r) {
      ST.chatCfg = rows(r && r.data)[0] || null;
      if (cb) cb();
    }, function () { ST.chatCfg = null; if (cb) cb(); });
  }
  function chatCfgCard() {
    if (!canP('settings.manage')) return '';
    var row = ST.chatCfg;
    if (!row) {
      /* the row lands a moment after the screen: read it, then paint again so no field ever
         shows a number the database does not hold */
      chatCfgLoad(function () { try { render(); } catch (e) {} });
      return '<div class="ad-card" style="margin-bottom:12px"><b>' + esc(ht('الشات والمرفقات', 'Chat and attachments')) + '</b>' +
        '<p class="ad-hint" style="margin:6px 0 0">' + esc(ht('بنجيب القيم من الداتابيز…', 'Reading the values…')) + '</p></div>';
    }
    var fields = CHAT_CFG_F.map(function (f) {
      var v = row[f[0]];
      if (f[0] === 'attachment_max_bytes' && v) v = Math.round(Number(v) / CHAT_CFG_MB);
      return field(ht(f[1], f[2]),
        '<div class="ad-flex" style="gap:6px;align-items:center"><input id="ccfg_' + f[0] + '" type="number" inputmode="numeric" min="' + f[5] + '" max="' + f[6] + '" step="1" dir="ltr" style="width:6rem" value="' + (v == null ? '' : esc(String(v))) + '"><span class="ad-m">' + esc(ht(f[3], f[4])) + '</span></div>',
        ht('من ' + f[5] + ' لـ' + f[6] + '.', 'From ' + f[5] + ' to ' + f[6] + '.'));
    }).join('');
    return '<div class="ad-card" style="margin-bottom:12px">' +
      '<div class="ad-flex" style="align-items:center;gap:8px;margin-bottom:6px"><b>' + esc(ht('الشات والمرفقات', 'Chat and attachments')) + '</b></div>' +
      '<p class="ad-hint" style="margin:0 0 12px">' + esc(ht('الشات نفسه بيقرا الأرقام دي، ومهمة الحذف الدوري بتستخدمها. الحفظ محتاج صلاحية إدارة الإعدادات، وبيتسجل في سجل المراجعة بالقيمة القديمة والجديدة، فالتغيير مش بيمر من غير أثر.', 'The chat reads these numbers, and the periodic purge job uses them. Saving needs the settings permission and is written to the review log with the old and new value, so no change goes through silently.')) + '</p>' +
      '<div class="ad-grid2">' + fields + '</div>' +
      '<button class="ad-btn" type="button" data-do="chatcfg-save">' + esc(ht('حفظ إعدادات الشات', 'Save chat settings')) + '</button>' +
      '</div>';
  }
  function durField(prefix, cur) {
    var gd = cfgGroupDefaults();
    var id = prefix + 'Duration';
    var v = Math.round(Number(cur) || gd.duration);
    if (!(v >= 15 && v <= 240)) v = gd.duration;
    return field(t('g_duration'),
      '<div class="ad-flex" style="gap:6px;flex-wrap:wrap;align-items:center">' +
        '<input id="' + id + '" type="number" min="15" max="240" step="5" dir="ltr" style="width:6rem" value="' + v + '" oninput="__durText(\'' + id + '\')">' +
        gd.quick.map(function (q) {
          return '<button class="ad-btn sec sm" type="button" data-do="dur-quick" data-target="' + id + '" data-v="' + q + '">' + q + '</button>';
        }).join('') +
        '<span id="' + id + 'Txt" style="margin:0 0 0 6px;font-weight:600;white-space:nowrap">' + esc(durText(v)) + '</span>' +
      '</div>',
      ht('بالدقايق، من ١٥ لـ٢٤٠. المدة اللي زرار الدخول بيفضل شغال عليها بعد بداية الحصة، وأرباح المدرس بالساعة بتتحسب عليها.', 'In minutes, 15 to 240. How long the join button stays open after the start time, and what hourly teacher pay is calculated from.'));
  }
  /* the level list comes from the levels table (12 rows today: 1-9 basic, 10-12 advanced).
     the label is what Tofi asked for - "Basic 1" ... "Advanced 3" - and the value saved is the
     row's own code, never a new level. */
  var LVL = null;
  function levelsLoad(cb) {
    if (LVL) { cb(); return; }
    sb.from('levels').select('no,code,course').order('no').then(function (r) {
      LVL = rows(r && r.data); cb();
    }, function () { LVL = []; cb(); });
  }
  function levelOptions(cur) {
    var lv = LVL || [];
    if (!lv.length) return '<option value="">—</option>';
    var c = String(cur || '').toUpperCase();
    return lv.map(function (x) {
      var n = Number(x.no);
      var lab = n <= 9 ? ('Basic ' + n) : ('Advanced ' + (n - 9));
      return '<option value="' + esc(x.code) + '" data-no="' + n + '"' + (c === String(x.code).toUpperCase() ? ' selected' : '') + '>' + esc(lab) + '</option>';
    }).join('');
  }
  function levelRead(prefix) {
    var el = document.getElementById(prefix + 'Level');
    if (!el) return { level: null, level_no: null };
    var o = el.options[el.selectedIndex];
    return { level: (el.value || null), level_no: o ? (Number(o.getAttribute('data-no')) || null) : null };
  }
  /* days are stored the way the session generator reads them: integer[] with 0=Sunday,
     matching extract(dow) in admin_generate_sessions. Any combination is allowed. */
  var DAY_AR = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  var DAY_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function dayRead(prefix) {
    var a = (window.__daySel && window.__daySel[prefix]) || [];
    return a.slice().sort(function (x, y) { return x - y; });
  }
  function timeRead(prefix) {
    var el = document.getElementById(prefix + 'Time');
    var v = el && el.value ? String(el.value).slice(0, 5) : '';
    return v ? v + ':00' : null;
  }
  function dayPick(prefix, days) {
    var sel = (days || []).map(Number);
    window.__daySel = window.__daySel || {};
    window.__daySel[prefix] = sel;
    return field(t('g_days'),
      '<div class="ad-flex" style="gap:4px;flex-wrap:wrap">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) {
        var nm = ht(DAY_AR[i], DAY_EN[i]);
        var onc = sel.indexOf(i) >= 0;
        return '<button class="ad-btn sec sm' + (onc ? ' on' : '') + '" type="button" data-do="day-toggle" data-prefix="' + prefix + '" data-v="' + i + '" data-name="' + esc(nm) + '">' + esc((onc ? '✓ ' : '') + nm) + '</button>';
      }).join('') + '</div>',
      ht('أي تركيبة أيام مسموحة. الحصص بتتولد على الأيام دي بالوقت اللي تحت.', 'Any combination of days. Sessions are generated on these days at the time below.'));
  }
  function timeField(prefix, cur) {
    var v = String(cur || '18:00').slice(0, 5);
    return field(t('g_start'), '<input id="' + prefix + 'Time" type="time" dir="ltr" value="' + v + '">',
      ht('وقت بداية الحصة بتوقيت القاهرة.', 'Session start time, Cairo time.'));
  }
  function openGroup(id) {
    var cached = ST.groups.filter(function (x) { return x.id === id; })[0];
    if (!cached) return;
    if (!LVL) { levelsLoad(function () { openGroup(id); }); return; }
    /* the shell caches its queries, so the list row can be older than the database - a stale
       duration/day/time read back here would be saved over the real one. read the row fresh. */
    sb.from('groups').select('id,name,kind,level,level_no,schedule,teacher_id,join_url,days,start_time,duration_min,deleted_at,deleted_by,deleted_reason,restored_at,restored_by').eq('id', id).maybeSingle().then(function (r) {
      renderGroupPanel((r && r.data) || cached, id);
    }, function () { renderGroupPanel(cached, id); });
  }
  function renderGroupPanel(g, id) {
    ST.panel = { kind: 'group', id: id };
    /* a suspended account is out of the roster and its count until the admin turns it back on */
    var roster = ST.students.filter(function (s) { return s.group_id === id && s.active !== false; });
    /* the sessions themselves, where an admin actually works with them. A cancelled session is
       out of the teacher's hours unless someone with the money permission says it counts, and the
       row then says who said so and when. */
    var canCount = (ST.me && ST.me.admin_role === 'owner') || can('payments.record');
    var whoName = {};
    (ST.admins || []).forEach(function (a) { whoName[a.id] = dn(a); });
    (ST.teachers || []).forEach(function (a) { whoName[a.id] = dn(a); });
    function sessRowsHtml(list) {
      return (list && list.length ? '<div class="ad-rows">' + list.map(function (x) {
        var d = x.held_on || String(x.starts_at || '').slice(0, 10);
        var stt = x.status || '';
        var tagTxt = stt === 'held' ? ht('اتحضرت', 'Taught') : (stt === 'cancelled' ? ht('ملغية', 'Cancelled') : ht('مجدولة', 'Scheduled'));
        var cls = stt === 'held' ? ' ok' : (stt === 'cancelled' ? ' warn' : '');
        var counted = x.counts_toward_hours === true;
        var who = counted && x.counted_by ? (whoName[x.counted_by] || '') : '';
        var when = counted && x.counted_at ? fmtDate(x.counted_at) : '';
        var btn = (stt === 'cancelled' && canCount)
          ? '<button class="ad-btn sec sm" type="button" data-do="sess-count" data-id="' + esc(x.id) + '">' + esc(counted ? ht('شيلها من الساعات', 'Do not count it') : ht('احتسبها', 'Count it')) + '</button>'
          : '';
        return '<div class="ad-row"><span class="ad-grow"><b class="ad-ltr">' + esc(fmtDate(d) || d || '') + '</b>' +
          '<span class="ad-m"> · ' + esc(String(x.duration_min || '') + ' ' + ht('دقيقة', 'min')) + '</span>' +
          (stt === 'cancelled' ? '<div class="ad-hint" style="margin:4px 0 0">' + esc(counted ? ht('محتسبة في ساعات المدرس', 'Counted in the teacher hours') + (who ? ' · ' + who : '') + (when ? ' · ' + when : '') : ht('مش محتسبة في ساعات المدرس', 'Not counted in the teacher hours')) + '</div>' : '') +
          '</span><span class="th-tag' + cls + '">' + esc(tagTxt) + '</span>' + btn + '</div>';
      }).join('') + '</div>' : '<p class="ad-hint">' + esc(ht('مفيش حصص للمجموعة دي', 'No sessions in this group')) + '</p>');
    }
    var sessSec = '<div class="ad-sec-title">' + esc(ht('الحصص', 'Sessions')) + '</div><div id="gSess"><span class="ad-m">…</span></div>';

    var body = field(t('name'), '<input id="gfName" dir="ltr" value="' + esc(g.name || '') + '">') +
      '<div class="ad-field-row">' +
        field(t('level'), '<select id="gfLevel">' + levelOptions(g.level) + '</select>') +
        field(t('teacher'), '<select id="gfTeacher"><option value="">' + esc(t('none')) + '</option>' + ST.teachers.map(function (x) {
          /* a suspended teacher is not offered for a new group, but the group that already has
             them keeps its value so saving the form does not silently unassign anyone */
          if (x.active === false && g.teacher_id !== x.id) return '';
          return '<option value="' + esc(x.id) + '"' + (g.teacher_id === x.id ? ' selected' : '') + '>' + esc(dn(x)) + (x.active === false ? ' · ' + esc(t('suspended')) : '') + '</option>';
        }).join('') + '</select>') +
      '</div>' +
      field(t('g_kind'), '<select id="gfKind"><option value="">' + esc(t('g_kind_unset')) + '</option><option value="group"' + (g.kind === 'group' ? ' selected' : '') + '>' + esc(t('g_kind_group')) + '</option><option value="private"' + (g.kind === 'private' ? ' selected' : '') + '>' + esc(t('g_kind_private')) + '</option></select>') +
      dayPick('gf', g.days) +
      timeField('gf', g.start_time) +
      durField('gf', g.duration_min) +
      field(t('zoom_link'), '<input id="gfLink" dir="ltr" type="url" placeholder="https://zoom.us/j/..." value="' + esc(g.join_url || '') + '">', t('zoom_hint')) +
      sessSec +
      '<div class="ad-sec-title">' + esc(t('roster')) + ' (' + roster.length + ')</div>' +
      (roster.length ? '<div class="ad-rows">' + roster.map(function (s) {
        return '<div class="ad-row"><span class="ad-grow">' + esc(dn(s)) + '</span><span class="ad-m ad-ltr">' + esc(s.person_code || '') + '</span></div>';
      }).join('') + '</div>' : '<p class="ad-hint">' + esc(t('no_students')) + '</p>');


    /* what the group brings in: the sum of its current students' own fees, computed on the server
       behind payments.view. Nothing is stored and nothing is added up in the browser. */
    var canMoney = (ST.me && ST.me.admin_role === 'owner') || can('payments.view') || can('finance.view_totals');
    if (canMoney) {
      body += '<div class="ad-sec-title">' + esc(ht('إجمالي المجموعة', 'Group money')) + '</div>' +
        '<div id="gMoney" class="ad-card" style="padding:12px 14px;margin-bottom:10px"><span class="ad-m">…</span></div>';
    }
    var roG = readOnly();
    if (roG) body = '<fieldset disabled style="border:0;margin:0;padding:0;min-width:0">' + body + '</fieldset>';
    openPanel(t('edit_group'), g.name, body,
      roG
        ? '<button class="ad-btn sec" type="button" data-do="panel-close">' + esc(t('close')) + '</button>' +
          '<span class="ad-hint" style="margin:0;max-width:16rem">' + esc(ht('الدور ده للقراءة بس، مش بيكتب.', 'This role reads only; it does not save.')) + '</span>'
        : '<button class="ad-btn sec" type="button" data-do="group-extra" data-id="' + esc(id) + '">' + esc(t('g_extra')) + '</button>' +
          '<button class="ad-btn danger" type="button" data-do="group-del" data-id="' + esc(id) + '">' + esc(t('g_delete')) + '</button>' +
          '<button class="ad-btn sec" type="button" data-do="group-gen" data-id="' + esc(id) + '">' + esc(t('gen_level', { n: n0(cfgSessionsPerLevel()) })) + '</button>' +
          '<button class="ad-btn" type="button" data-do="group-save" data-id="' + esc(id) + '">' + esc(t('save')) + '</button>');
    /* the panel asks for this group's own sessions: the shell's shared loaders never reached
       this panel, and a section that says "no sessions" on a group with six is worse than none */
    sb.from('sessions').select('id,group_id,starts_at,held_on,status,duration_min,counts_toward_hours,counted_by,counted_at').eq('group_id', id).order('starts_at', { ascending: false }).limit(12).then(function (r) {
      var box = document.getElementById('gSess'); if (!box) return;
      if (r && r.error) { box.innerHTML = '<p class="ad-hint">' + esc(ht('تعذر قراءة الحصص', 'The sessions could not be read')) + '</p>'; return; }
      box.innerHTML = sessRowsHtml((r && r.data) || []);
    }, function () {
      var box = document.getElementById('gSess'); if (box) box.innerHTML = '<p class="ad-hint">' + esc(ht('تعذر قراءة الحصص', 'The sessions could not be read')) + '</p>';
    });
    if (canMoney) {
      sb.rpc('admin_group_money', { p_group: id }).then(function (r) {
        var el = document.getElementById('gMoney'); if (!el) return;
        if (r && r.error) { el.innerHTML = '<span class="ad-m">' + esc(ht('تعذر قراءة الإجمالي', 'The total could not be read')) + '</span>'; return; }
        var d = r.data || {};
        el.innerHTML = '<div class="ad-flex" style="align-items:baseline;gap:10px;flex-wrap:wrap">' +
          '<b class="ad-ltr" style="font-size:1.15em">' + esc(money(d.total || 0)) + '</b>' +
          '<span class="ad-m">' + esc(gFeeLine(d.priced || 0, d.students || 0)) + '</span></div>';
      }, function () {
        var el = document.getElementById('gMoney'); if (el) el.innerHTML = '<span class="ad-m">' + esc(ht('تعذر قراءة الإجمالي', 'The total could not be read')) + '</span>';
      });
    }
  }

  /* ---------------- requests ---------------- */
  function viewRequests() {
    var nNew = ST.signups.filter(function (s) { return s.status === 'new'; }).length;
    var cReq = collapsedRequests();
    var nOpen = cReq.list.filter(function (r) { return r.status === 'open'; }).length;
    var nLeave = (ST.leaves || []).filter(function (l) { return l.status === 'open'; }).length;
    var nDel = (ST.signupsDeleted || []).length;
    var tab = ST.f.rtab || (nNew ? 'signups' : (nOpen ? 'reqs' : 'signups'));
    var seg = '<div class="ad-seg" style="margin-bottom:12px">' +
      '<button type="button" data-f="rtab" data-v="signups" class="' + (tab === 'signups' ? 'on' : '') + '">' + esc(t('tab_signups')) + ' ' + (nNew ? '(' + nNew + ')' : '') + '</button>' +
      '<button type="button" data-f="rtab" data-v="reqs" class="' + (tab === 'reqs' ? 'on' : '') + '">' + esc(t('tab_student_reqs')) + ' ' + (nOpen ? '(' + nOpen + ')' : '') + '</button>' +
      (can('requests.view') ? '<button type="button" data-f="rtab" data-v="leaves" class="' + (tab === 'leaves' ? 'on' : '') + '">' + esc(t('tab_teacher_leave')) + ' ' + (nLeave ? '(' + nLeave + ')' : '') + '</button>' : '') +
      ((can('signups.delete') || can('leave.approve')) ? '<button type="button" data-f="rtab" data-v="deleted" class="' + (tab === 'deleted' ? 'on' : '') + '">' + esc(t('tab_deleted_signups')) + ' ' + (nDel ? '(' + nDel + ')' : '') + '</button>' : '') +
      '</div>';

    if (tab === 'signups') {
      /* the approved filter pattern: a search box, chips for the quick states, and «فلترة» for
         the rest (a date range) in a sheet. Nothing here touches the data, only what is shown. */
      var RQ = rf().signups || {};
      var qq = String(ST.f.sq || '').trim().toLowerCase();
      var list = ST.signups.filter(function (s) {
        if (ST.f.sst && (s.status || 'new') !== ST.f.sst) return false;
        if (qq) {
          var hay = [s.name, s.whatsapp, s.email, s.city].join(' ').toLowerCase();
          if (hay.indexOf(qq) < 0) return false;
        }
        var day = String(s.created_at || '').slice(0, 10);
        if (day) {
          if (RQ.from && day < RQ.from) return false;
          if (RQ.to && day > RQ.to) return false;
        }
        return true;
      });
      var stCount = {};
      ST.signups.forEach(function (s) { var k2 = s.status || 'new'; stCount[k2] = (stCount[k2] || 0) + 1; });
      function reqChip(v, lbl) {
        return '<button class="ad-chip' + (String(ST.f.sst || '') === v ? ' on' : '') + '" type="button" data-do="req-chip" data-v="' + v + '">' + esc(lbl) + '</button>';
      }
      var reqFilters = '<div class="ad-filters">' +
        '<input id="adReqQ" type="search" data-f="sq" autocomplete="off" placeholder="' + esc(ht('بحث بالاسم أو الموبايل', 'Search by name or phone')) + '" aria-label="' + esc(ht('بحث بالاسم أو الموبايل', 'Search by name or phone')) + '" value="' + esc(ST.f.sq || '') + '" style="flex:1 1 220px">' +
        '<button class="ad-btn sec sm" type="button" data-do="req-flt-open">' + esc(t('filter')) + fltBadge(fltCount({ from: RQ.from, to: RQ.to, sst: ST.f.sst, sq: ST.f.sq })) + '</button>' +
        '</div>' +
        '<div class="ad-chiprow">' +
          reqChip('', t('all') + ' · ' + ST.signups.length) +
          reqChip('new', t('st_new') + ' · ' + (stCount.new || 0)) +
          reqChip('contacted', t('st_contacted') + ' · ' + (stCount.contacted || 0)) +
          reqChip('converted', t('st_converted') + ' · ' + (stCount.converted || 0)) +
          reqChip('rejected', t('st_rejected') + ' · ' + (stCount.rejected || 0)) +
        '</div>' +
        (list.length !== ST.signups.length
          ? '<div class="ad-hint" style="margin:0 0 10px">' + esc(ht('بيعرض ' + list.length + ' من ' + ST.signups.length + ' طلب', 'Showing ' + list.length + ' of ' + ST.signups.length)) + '</div>'
          : '');
      /* a signup whose sheet copy failed stays in the site but is missing from the sheet: say so
         at the top of the tab, in red, with the people it happened to, not only in a log */
      var sheetFails = ST.signups.filter(function (x) { return !x.deleted_at && x.sheet_error; });
      var sheetAlert = sheetFails.length
        ? '<div class="ad-alert" role="alert"><span class="ad-alert-ic">!</span><span><b>' +
            esc(ht(sheetFails.length + ' طلب متسجلش في الشيت', sheetFails.length + ' sign-ups never reached the sheet')) + '</b>' +
            '<ul>' + sheetFails.slice(0, 8).map(function (x) {
              return '<li>' + esc(x.name || '') + ' · <span dir="ltr">' + esc(x.whatsapp || '') + '</span> · ' + esc(fmtDate(x.created_at)) + '</li>';
            }).join('') + '</ul>' +
            '<span class="ad-alert-sub">' + esc(ht('الطلب محفوظ في الموقع — الشيت بس اللي ناقصه. اضغط «أعد المزامنة» وهو يحاول تاني، أو أضِفه يدوي.', 'The request is saved on the site; only the sheet copy is missing. Press “Re-sync” to try again, or add it by hand.')) + '</span>' +
            '<span class="ad-alert-act"><button class="ad-btn" type="button" data-do="signup-resync">' + esc(ht('أعد المزامنة', 'Re-sync')) + '</button></span></span></div>'
        : '';
      var fltBody = document.getElementById('adFltBody');
      var reqFltH = document.querySelector('#adFltSheet h3');
      if (reqFltH) reqFltH.textContent = ht('فلترة الطلبات', 'Filter requests');
      if (fltBody) {
        fltBody.innerHTML = '<div class="ad-filters ad-sh2">' +
          '<label class="ad-shf"><span>' + esc(ht('من تاريخ', 'From date')) + '</span><input type="date" data-rf="signups:from" value="' + esc(RQ.from || '') + '" aria-label="' + esc(ht('من تاريخ', 'From date')) + '"></label>' +
          '<label class="ad-shf"><span>' + esc(ht('إلى تاريخ', 'To date')) + '</span><input type="date" data-rf="signups:to" value="' + esc(RQ.to || '') + '" aria-label="' + esc(ht('إلى تاريخ', 'To date')) + '"></label>' +
          '</div>' +
          '<div class="ad-flt-act"><button class="ad-btn" type="button" data-do="flt-close">' + esc(ht('تم', 'Done')) + '</button>' +
          '<button class="ad-btn sec" type="button" data-do="req-flt-clear">' + esc(ht('امسح الفلتر', 'Clear filter')) + '</button></div>';
      }
      var rows2 = list.map(function (s) {
        var wa = String(s.whatsapp || '').replace(/[^0-9]/g, '');
        var st = s.status || 'new';
        var mail = String(s.email || '');
        return '<tr data-do="signup-open" data-id="' + esc(s.id) + '">' +
          '<td><span class="ad-name">' + esc(s.name || '') + '</span><span class="ad-sub">' + esc(s.city || '') + '</span></td>' +
          '<td class="ad-mail">' + (mail
            ? '<div class="ad-mailrow"><span class="ad-mailtxt" dir="ltr" title="' + esc(mail) + '">' + esc(mail) + '</span>' +
              '<button class="ad-mailcopy" type="button" data-do="signup-copy-mail" data-id="' + esc(s.id) + '" title="' + esc(t('email_copy')) + '" aria-label="' + esc(t('email_copy')) + '">' + ic('copy') + '</button></div>'
            : '<span style="opacity:.45" title="' + esc(t('email_none')) + '">—</span>') + '</td>' +
          '<td class="ad-ltr">' + esc(s.whatsapp || '') + '</td>' +
          '<td>' + esc(s.test_level || '—') + '</td>' +
          '<td>' + tag(t('st_' + st) || st, st === 'new' ? 'info' : (st === 'converted' ? 'ok' : (st === 'rejected' ? 'bad' : 'mute'))) +
            (s.sheet_error ? ' ' + tag(ht('الشيت ناقص', 'Sheet missing'), 'bad') : '') + '</td>' +
          '<td class="ad-note" title="' + esc(s.note || '') + '">' + (s.note ? esc(String(s.note).slice(0, 70)) + (String(s.note).length > 70 ? '…' : '') : '<span style="opacity:.45">—</span>') + '</td>' +
          '<td class="ad-m">' + esc(fmtDate(s.created_at)) + '</td>' +
          '<td class="ad-act">' +
            (wa ? '<a class="ad-btn sec sm" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + esc(t('wa')) + '</a>' : '') +
            (s.converted_user_id ? tag(t('st_converted'), 'ok') : (can('signups.convert') ? '<button class="ad-btn sm" type="button" data-do="signup-convert" data-id="' + esc(s.id) + '">' + esc(ht('حوّله لحساب', 'Convert')) + '</button>' : '')) +
            (can('signups.delete') ? '<button class="ad-btn danger sm" type="button" data-do="signup-delete" data-id="' + esc(s.id) + '">' + esc(t('del_signup')) + '</button>' : '') +
          '</td></tr>';
      }).join('');
      var cards = list.map(function (s) {
        var mmail = String(s.email || '');
        return '<div class="ad-mcard" data-do="signup-open" data-id="' + esc(s.id) + '">' +
          '<div class="ad-mcard-top"><b>' + esc(s.name || '') + '</b><span class="ad-spacer"></span>' + tag(t('st_' + (s.status || 'new')), 'info') + '</div>' +
          '<div class="ad-kv"><span class="ad-ltr">' + esc(s.whatsapp || '') + '</span><span>' + esc(s.city || '') + '</span><span>' + esc(s.test_level || '') + '</span></div>' +
          (s.note ? '<div class="ad-kv"><span style="opacity:.8">' + esc(String(s.note).slice(0, 90)) + '</span></div>' : '') +
          (mmail ? '<div class="ad-kv ad-mailrow"><span class="ad-mailtxt" dir="ltr" title="' + esc(mmail) + '">' + esc(mmail) + '</span>' +
            '<button class="ad-mailcopy" type="button" data-do="signup-copy-mail" data-id="' + esc(s.id) + '" title="' + esc(t('email_copy')) + '" aria-label="' + esc(t('email_copy')) + '">' + ic('copy') + '</button></div>' : '') +
          '<div class="ad-mcard-acts">' +
            (s.converted_user_id ? tag(t('st_converted'), 'ok') : (can('signups.convert') ? '<button class="ad-btn sm" type="button" data-do="signup-convert" data-id="' + esc(s.id) + '">' + esc(ht('حوّله لحساب', 'Convert')) + '</button>' : '')) +
            (can('signups.delete') ? '<button class="ad-btn danger sm" type="button" data-do="signup-delete" data-id="' + esc(s.id) + '">' + esc(t('del_signup')) + '</button>' : '') +
          '</div>' +
          '</div>';
      }).join('');
      return {
        h: t('nav_requests'), sub: t('requests_sub'), acts: '',
        html: '<div class="ad-card">' + seg + sheetAlert + reqFilters + (list.length
          ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('name')) + '</th><th>' + esc(t('email')) + '</th><th>' + esc(t('phone')) + '</th><th>' + esc(t('level')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(ht('ملاحظات', 'Notes')) + '</th><th>' + esc(t('date')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + rows2 + '</tbody></table></div><div class="ad-cards-mobile">' + cards + '</div>'
          : (!ST.loaded ? empty(t('loading'), '', 'inbox') : (rfAny(RQ) || qq || ST.f.sst
            ? empty(ht('مفيش طلبات بالفلتر ده', 'No requests match this filter'), ht('جرّب شرط تاني أو امسح الفلتر.', 'Try another condition or clear the filter.'), 'inbox')
            : empty(t('signup_none'), t('signup_none_sub'), 'inbox')))) + '</div>'
      };
    }

    if (tab === 'deleted') {
      /* the basket: every deleted request waits here with why, who and when, and can be put back
         or removed for good. Sign-ups and teacher leave share it. */
      if (!ST.delLoaded) {
        sb.from('signup_requests').select('id,created_at,name,whatsapp,email,city,status,deleted_at,deleted_by,deleted_reason').order('created_at', { ascending: false }).limit(200).then(function (r) {
          if (r && r.error) { toast(t('restore_fail'), true); return; }
          ST.delLoaded = true;
          ST.signupsDeleted = rows(r.data).filter(function (x) { return !!x.deleted_at; });
          render();
        });
        return { h: t('nav_requests'), sub: t('requests_sub'), acts: '', html: '<div class="ad-card">' + seg + empty(t('loading'), '', 'inbox') + '</div>' };
      }
      if (!ST.lvDelLoaded) {
        sb.from('teacher_leave').select('id,teacher_id,starts_on,ends_on,reason,status,created_at,deleted_at,deleted_by,deleted_reason').not('deleted_at', 'is', null).order('deleted_at', { ascending: false }).limit(200).then(function (r) {
          ST.lvDelLoaded = true;
          ST.leavesDeleted = (r && !r.error) ? rows(r.data) : [];
          render();
        });
        return { h: t('nav_requests'), sub: t('requests_sub'), acts: '', html: '<div class="ad-card">' + seg + empty(t('loading'), '', 'inbox') + '</div>' };
      }
      var dsel = ST.delSel || (ST.delSel = {});
      var dwho = {};
      (ST.admins || []).forEach(function (a) { dwho[a.id] = dn(a); });
      var dsign = ST.signupsDeleted || [];
      var dleave = ST.leavesDeleted || [];
      var dcount = Object.keys(dsel).length;
      function dcb(kind, id) {
        return '<input type="checkbox" data-do="del-sel" data-kind="' + kind + '" data-id="' + esc(id) + '"' + (dsel[kind + ':' + id] ? ' checked' : '') + ' aria-label="' + esc(t('select_one')) + '">';
      }
      function dall(kind, list) {
        var all = list.length > 0 && list.every(function (x) { return dsel[kind + ':' + x.id]; });
        return '<input type="checkbox" data-do="del-sel-all" data-kind="' + kind + '"' + (all ? ' checked' : '') + ' aria-label="' + esc(t('select_all')) + '">';
      }
      var drows = dsign.map(function (x) {
        return '<tr>' +
          '<td>' + dcb('signup', x.id) + '</td>' +
          '<td><span class="ad-name">' + esc(x.name || '') + '</span><span class="ad-sub">' + esc(x.city || '') + '</span></td>' +
          '<td class="ad-mail"><span class="ad-mailtxt" dir="ltr">' + esc(x.email || '—') + '</span></td>' +
          '<td>' + esc(x.deleted_reason || '—') + '</td>' +
          '<td>' + esc(dwho[x.deleted_by] || x.deleted_by || '—') + '</td>' +
          '<td class="ad-m">' + esc(fmtDT(x.deleted_at)) + '</td>' +
          '<td class="ad-act"><button class="ad-btn sm" type="button" data-do="signup-restore" data-id="' + esc(x.id) + '">' + esc(t('restore_signup')) + '</button></td></tr>';
      }).join('');
      var dcards = dsign.map(function (x) {
        return '<div class="ad-mcard"><div class="ad-mcard-top">' + dcb('signup', x.id) + '<b>' + esc(x.name || '') + '</b><span class="ad-spacer"></span><span class="ad-sub">' + esc(fmtDT(x.deleted_at)) + '</span></div>' +
          '<div class="ad-kv"><span class="ad-ltr">' + esc(x.email || '—') + '</span><span>' + esc(dwho[x.deleted_by] || '') + '</span></div>' +
          (x.deleted_reason ? '<div class="ad-hint" style="margin:6px 0 0">' + esc(x.deleted_reason) + '</div>' : '') +
          '<div class="ad-mcard-acts"><button class="ad-btn sm" type="button" data-do="signup-restore" data-id="' + esc(x.id) + '">' + esc(t('restore_signup')) + '</button></div></div>';
      }).join('');
      var lrows = dleave.map(function (x) {
        var ltch = (ST.teachers || []).filter(function (y) { return y.id === x.teacher_id; })[0] || {};
        return '<tr>' +
          '<td>' + dcb('leave', x.id) + '</td>' +
          '<td><span class="ad-name">' + esc(dn(ltch) || '—') + '</span><span class="ad-sub">' + esc(ltch.person_code || '') + '</span></td>' +
          '<td class="ad-ltr">' + esc(fmtDate(x.starts_on)) + ' → ' + esc(fmtDate(x.ends_on || x.starts_on)) + '</td>' +
          '<td>' + esc(x.reason || '—') + '</td>' +
          '<td>' + esc(x.deleted_reason || '—') + '</td>' +
          '<td>' + esc(dwho[x.deleted_by] || x.deleted_by || '—') + '</td>' +
          '<td class="ad-m">' + esc(fmtDT(x.deleted_at)) + '</td></tr>';
      }).join('');
      var lcards = dleave.map(function (x) {
        var ltch2 = (ST.teachers || []).filter(function (y) { return y.id === x.teacher_id; })[0] || {};
        return '<div class="ad-mcard"><div class="ad-mcard-top">' + dcb('leave', x.id) + '<b>' + esc(dn(ltch2) || '—') + '</b><span class="ad-spacer"></span><span class="ad-sub">' + esc(fmtDT(x.deleted_at)) + '</span></div>' +
          '<div class="ad-kv"><span class="ad-ltr">' + esc(fmtDate(x.starts_on)) + ' → ' + esc(fmtDate(x.ends_on || x.starts_on)) + '</span><span>' + esc(dwho[x.deleted_by] || '') + '</span></div>' +
          (x.deleted_reason ? '<div class="ad-hint" style="margin:6px 0 0">' + esc(x.deleted_reason) + '</div>' : '') + '</div>';
      }).join('');
      var acts = (dcount && can('requests.purge')) ? '<button class="ad-btn danger" type="button" data-do="del-purge">' + esc(t('purge_sel')) + ' · ' + dcount + '</button>' : '';
      var body = '';
      if (dsign.length) {
        body += '<h3 class="ad-h" style="margin:0 0 8px">' + esc(t('deleted_signups_h')) + '</h3>' +
          '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + dall('signup', dsign) + '</th><th>' + esc(t('name')) + '</th><th>' + esc(t('email')) + '</th><th>' + esc(t('del_reason')) + '</th><th>' + esc(t('del_by')) + '</th><th>' + esc(t('del_when')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + drows + '</tbody></table></div><div class="ad-cards-mobile">' + dcards + '</div>';
      }
      if (dleave.length) {
        body += '<h3 class="ad-h" style="margin:' + (dsign.length ? '18px' : '0') + ' 0 8px">' + esc(t('deleted_leaves_h')) + '</h3>' +
          '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + dall('leave', dleave) + '</th><th>' + esc(t('lv_teacher')) + '</th><th>' + esc(t('lv_from')) + '</th><th>' + esc(t('lv_reason')) + '</th><th>' + esc(t('del_reason')) + '</th><th>' + esc(t('del_by')) + '</th><th>' + esc(t('del_when')) + '</th></tr></thead><tbody>' + lrows + '</tbody></table></div><div class="ad-cards-mobile">' + lcards + '</div>';
      }
      return {
        h: t('nav_requests'), sub: t('requests_sub'), acts: acts,
        html: '<div class="ad-card">' + seg + (body || empty(t('del_none'), t('del_none_sub'), 'inbox')) + '</div>'
      };
    }

    if (tab === 'leaves') {
      if (!ST.leaves) {
        sb.from('teacher_leave').select('id,teacher_id,starts_on,ends_on,reason,status,created_at,deleted_at,deleted_by,deleted_reason').order('created_at', { ascending: false }).limit(200).then(function (r) {
          if (r && r.error) { toast(t('leave_fail'), true); return; }
          var allLv = rows(r.data);
          ST.leaves = allLv.filter(function (x) { return !x.deleted_at; });
          ST.leavesDeleted = allLv.filter(function (x) { return !!x.deleted_at; });
          render();
        });
        return { h: t('nav_requests'), sub: t('requests_sub'), acts: '', html: '<div class="ad-card">' + seg + empty(t('loading'), '', 'inbox') + '</div>' };
      }
      var lv = ST.leaves;
      var lrows = lv.map(function (x) {
        var tch = (ST.teachers || []).filter(function (y) { return y.id === x.teacher_id; })[0] || {};
        var word = t('leave_' + x.status) || x.status;
        var tone = x.status === 'done' ? 'ok' : (x.status === 'rejected' ? 'bad' : 'warn');
        return '<tr>' +
          '<td><span class="ad-name">' + esc(dn(tch)) + '</span><span class="ad-sub">' + esc(tch.person_code || '') + '</span></td>' +
          '<td class="ad-ltr">' + esc(fmtDate(x.starts_on)) + '</td>' +
          '<td class="ad-ltr">' + esc(fmtDate(x.ends_on || x.starts_on)) + '</td>' +
          '<td>' + esc(x.reason || '—') + '</td>' +
          '<td>' + tag(word, tone) + '</td>' +
          '<td class="ad-act">' + (x.status === 'open' && can('leave.approve')
            ? '<button class="ad-btn sm" type="button" data-do="leave-set" data-id="' + esc(x.id) + '" data-v="done">' + esc(t('leave_btn_ok')) + '</button> ' +
              '<button class="ad-btn danger sm" type="button" data-do="leave-set" data-id="' + esc(x.id) + '" data-v="rejected">' + esc(t('leave_btn_no')) + '</button>'
            : '') +
            (can('leave.approve') ? '<button class="ad-btn sec sm" type="button" data-do="leave-del" data-id="' + esc(x.id) + '">' + esc(t('del_leave')) + '</button>' : '') + '</td></tr>';
      }).join('');
      var lcards = lv.map(function (x) {
        var tch = (ST.teachers || []).filter(function (y) { return y.id === x.teacher_id; })[0] || {};
        var word = t('leave_' + x.status) || x.status;
        var tone = x.status === 'done' ? 'ok' : (x.status === 'rejected' ? 'bad' : 'warn');
        return '<div class="ad-mcard"><div class="ad-mcard-top"><b>' + esc(dn(tch) || '—') + '</b><span class="ad-spacer"></span>' + tag(word, tone) + '</div>' +
          '<div class="ad-kv"><span class="ad-ltr">' + esc(fmtDate(x.starts_on)) + ' → ' + esc(fmtDate(x.ends_on || x.starts_on)) + '</span></div>' +
          (x.reason ? '<div class="ad-hint" style="margin:6px 0 0">' + esc(String(x.reason).slice(0, 90)) + '</div>' : '') +
          (x.status === 'open' && can('leave.approve')
            ? '<div class="ad-mcard-acts"><button class="ad-btn sm" type="button" data-do="leave-set" data-id="' + esc(x.id) + '" data-v="done">' + esc(t('leave_btn_ok')) + '</button> ' +
              '<button class="ad-btn danger sm" type="button" data-do="leave-set" data-id="' + esc(x.id) + '" data-v="rejected">' + esc(t('leave_btn_no')) + '</button>' +
              (can('leave.approve') ? '<button class="ad-btn sec sm" type="button" data-do="leave-del" data-id="' + esc(x.id) + '">' + esc(t('del_leave')) + '</button>' : '') + '</div>'
            : (can('leave.approve') ? '<div class="ad-mcard-acts"><button class="ad-btn sec sm" type="button" data-do="leave-del" data-id="' + esc(x.id) + '">' + esc(t('del_leave')) + '</button></div>' : '')) + '</div>';
      }).join('');
      return {
        h: t('nav_requests'), sub: t('requests_sub'), acts: '',
        html: '<div class="ad-card">' + seg + (lv.length
          ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('lv_teacher')) + '</th><th>' + esc(t('lv_from')) + '</th><th>' + esc(t('lv_to')) + '</th><th>' + esc(t('lv_reason')) + '</th><th>' + esc(t('lv_status')) + '</th><th class="ad-act"></th></tr></thead><tbody>' + lrows + '</tbody></table></div><div class="ad-cards-mobile">' + lcards + '</div>'
          : empty(t('leave_none'), t('leave_none_sub'), 'inbox')) + '</div>'
      };
    }

    /* Same list the badge and the tab counter use, so the numbers cannot drift apart. */
    var dupOf2 = cReq.dupOf;
    var reqs = cReq.list;
    var rrows = reqs.map(function (r) {
      var s = studentById(r.student_id) || {};
      return '<tr data-do="req-open" data-id="' + esc(r.id) + '">' +
        '<td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub">' + esc(s.person_code || '') + '</span></td>' +
        '<td>' + esc(r.type || '') + (dupOf2[r.id] ? ' <span class="ad-sub" style="display:inline">×' + dupOf2[r.id] + '</span>' : '') + '</td>' +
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
      if (ST.f.pstat) {
        var pst = ST.f.pstat, pdd = p.due_on ? String(p.due_on).slice(0, 10) : '';
        if (pst === 'due_now') { if (!(p.status === 'due' && (!pdd || pdd <= todayISO()))) return false; }
        else if (pst === 'due_next') { if (!(p.status === 'due' && pdd && pdd > todayISO())) return false; }
        else if (p.status !== pst) return false;
      }
      if (ST.f.period && String(p.period || '').indexOf(ST.f.period) !== 0) return false;
      if (ST.f.pq) {
        var ps2 = studentById(p.student_id) || {};
        var phay = (String(dn(ps2) || '') + ' ' + String(ps2.person_code || '') + ' ' + String(ps2.email || '')).toLowerCase();
        if (phay.indexOf(String(ST.f.pq).toLowerCase()) < 0) return false;
      }
      if (ST.f.pmethod && String(p.method || '') !== ST.f.pmethod) return false;
      return true;
    });
  }

  /* payment month picker: three shapes picked with ?pp=1|2|3 so they can be compared side by side */
  var PPOPEN = false, PPYEAR = 0;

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
          '<td class="ad-act">' + (x.paid ? tag(t('payroll_paid'), 'ok') : (readOnly() ? '' : '<button class="ad-btn sm" type="button" data-do="payroll-pay" data-id="' + i + '">' + esc(t('pay_teacher')) + '</button>')) + '</td></tr>';
      }).join('');
      var prcards = pr.map(function (x, i) {
        return '<div class="ad-mcard"><div class="ad-mcard-top"><b>' + esc(x.teacher_name || teacherName(x.teacher_id) || '') + '</b><span class="ad-spacer"></span>' + (x.paid ? tag(t('payroll_paid'), 'ok') : '') + '</div>' +
          '<div class="ad-kv" style="margin-top:4px"><span class="ad-ltr">' + esc(x.month || '') + '</span><span>' + esc(n0(x.sessions_held || 0)) + ' ' + esc(t('th_sessions_n')) + '</span><span class="ad-ltr">' + esc(money(x.due || 0)) + '</span></div>' +
          ((x.paid || readOnly()) ? '' : '<div class="ad-mcard-acts"><button class="ad-btn sm" type="button" data-do="payroll-pay" data-id="' + i + '">' + esc(t('pay_teacher')) + '</button></div>') + '</div>';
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
    /* the unpaid card splits in two on the same boundary the student side uses: the date is today
       or past (due now) or still ahead (upcoming). An unpaid row with no date at all cannot be
       upcoming, so it sits with due now; the two always add back to nDue. */
    var dueNow = all.filter(function (p) { return p.status === 'due' && (!p.due_on || String(p.due_on).slice(0, 10) <= todayISO()); }).length;
    var dueNext = all.filter(function (p) { return p.status === 'due' && !!p.due_on && String(p.due_on).slice(0, 10) > todayISO(); }).length;
    var nWait = all.filter(function (p) { return p.status === 'pending_review'; }).length;
    /* the students screen decides a student's money state from the earliest unpaid instalment.
       The money screen counts payments, so on its own it can read "due" for an instalment that is
       not late yet. This strip states the same student-level breakdown, from the same rule. */
    var sCount = { nothing: 0, upcoming: 0, overdue: 0, partial: 0, unknown: 0 };
    (ST.students || []).forEach(function (x) { if (x.active === false) return; var k = payState(x.id); sCount[k] = (sCount[k] || 0) + 1; });
    var stripH = '<div class="ad-m" style="margin:0 0 4px">' + esc(lang() === 'ar' ? 'بالطلاب — كل طالب مرة واحدة' : 'By student — each student counted once') + '</div>';
    var strip = '<div class="ad-row" style="gap:14px;flex-wrap:wrap;margin:0 0 12px">' +
      ['nothing', 'upcoming', 'overdue', 'partial', 'unknown'].map(function (k) {
        return '<span class="ad-kv"><span>' + esc(k === 'partial' ? t('partial') : t('st_' + k)) + '</span><b class="ad-num">' + n0(sCount[k] || 0) + '</b></span>';
      }).join('') + '</div>';

    var tilesH = '<div class="ad-m" style="margin:14px 0 4px">' + esc(lang() === 'ar' ? 'بالدفعات — كل دفعة لوحدها' : 'By payment — each payment row counted separately') + '</div>';
    var tiles = '<div class="ad-stats">' +
      ['paid', 'partial', 'due_now', 'due_next', 'pending_review'].map(function (k) {
        var n = k === 'paid' ? nPaid : (k === 'partial' ? nPart : (k === 'due_now' ? dueNow : (k === 'due_next' ? dueNext : nWait)));
        var label = k === 'pending_review' ? t('pay_wait') : (k === 'due_now' ? t('pay_due_now') : (k === 'due_next' ? t('pay_due_next') : t(k)));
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
    var owesM = owesNow();
    var owesList = owesM.list;
    var owesTotal = owesM.total;
    var owesCard = '<div class="ad-card" style="margin-top:14px"><div class="ad-card-h"><h2>' + esc(t('owes_h')) + '</h2>' +
      tag(owesList.length ? n0(owesList.length) + ' · ' + money(owesTotal) : '0', owesList.length ? 'warn' : 'ok') + '</div><div class="ad-rows">' +
      (owesList.length ? owesList.map(function (x) {
        var s = studentById(x.sid) || {};
        return '<div class="ad-row ad-owes-row"><span class="ad-grow"><b>' + esc(dn(s)) + '</b> <span class="ad-m ad-ltr">' + esc(s.person_code || '') + '</span></span>' +
          '<span class="ad-ltr ad-num"><b>' + esc(money(x.total)) + '</b></span>' +
          (!readOnly() && s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(x.pid) + '">' + esc(t('remind')) + '</button>' : '') +
          (readOnly() ? '' : (noAmount(x.total)
            ? '<button class="ad-btn sm" type="button" disabled title="' + esc(t('mark_paid_zero')) + '">' + esc(t('mark_paid')) + '</button>'
            : '<button class="ad-btn sm" type="button" data-do="pay-mark-student" data-id="' + esc(x.sid) + '">' + esc(t('mark_paid')) + '</button>')) +
          '</div>';
      }).join('') : '<p class="ad-hint">' + esc(t('owes_none')) + '</p>') + '</div></div>';

    var list = payFiltered();
    var rows2 = list.map(function (p) {
      var s = studentById(p.student_id) || {};
      return '<tr><td><span class="ad-name">' + esc(dn(s)) + '</span><span class="ad-sub ad-ltr">' + esc(s.person_code || '') + '</span></td>' +
        '<td class="ad-ltr"><span>' + esc(monthLabel(p.period)) + '</span>' + payWhen(p) + '</td>' +
        '<td class="ad-ltr ad-num">' + esc(money(p.amount || 0)) + '</td>' +
        '<td>' + esc(p.method ? methodLabel(p.method) : '—') + '</td>' +
        '<td>' + payTag(p.status, p) + '</td>' +
        '<td class="ad-act">' +
          ((p.status === 'pending_review' && !readOnly()) ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
          (p.receipt_path ? '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' : '') +
          (!readOnly() && Number(p.amount || 0) > 0 ? '<button class="ad-btn sec sm" type="button" data-do="pay-upload" data-id="' + esc(p.id) + '">' + esc(p.receipt_path ? t('replace_receipt') : t('upload_receipt')) + '</button>' : '') +
          (!readOnly() && p.status !== 'paid' && s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(p.id) + '">' + esc(t('remind')) + '</button>' : '') +
          (!readOnly() && (p.status === 'due' || p.status === 'partial') ? (noAmount(p.amount)
            ? '<button class="ad-btn sm" type="button" disabled title="' + esc(t('mark_paid_zero')) + '">' + esc(t('mark_paid')) + '</button>'
            : '<button class="ad-btn sm" type="button" data-do="pay-mark-paid" data-id="' + esc(p.id) + '">' + esc(t('mark_paid')) + '</button>') : '') +
        '</td></tr>';
    }).join('');
    var pcards = list.map(function (p) {
      var s = studentById(p.student_id) || {};
      return '<div class="ad-mcard">' +
        '<div class="ad-mcard-top"><b>' + esc(dn(s)) + '</b><span class="ad-spacer"></span>' + payTag(p.status, p) + '</div>' +
        '<div class="ad-kv" style="margin-top:4px"><span class="ad-ltr">' + esc(monthLabel(p.period)) + '</span>' + (payWhenDate(p) ? '<span class="ad-ltr">' + esc(payWhenDate(p)) + '</span>' : '') + '<span class="ad-ltr">' + esc(money(p.amount || 0)) + '</span><span>' + esc(p.method ? methodLabel(p.method) : '—') + '</span></div>' +
        '<div class="ad-mcard-acts">' +
          ((p.status === 'pending_review' && !readOnly()) ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
          (p.receipt_path ? '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' : '') +
          (!readOnly() && Number(p.amount || 0) > 0 ? '<button class="ad-btn sec sm" type="button" data-do="pay-upload" data-id="' + esc(p.id) + '">' + esc(p.receipt_path ? t('replace_receipt') : t('upload_receipt')) + '</button>' : '') +
          (!readOnly() && p.status !== 'paid' && s.phone ? '<button class="ad-btn sec sm" type="button" data-do="pay-remind" data-id="' + esc(p.id) + '">' + esc(t('remind')) + '</button>' : '') +
          (!readOnly() && (p.status === 'due' || p.status === 'partial') ? (noAmount(p.amount)
            ? '<button class="ad-btn sm" type="button" disabled title="' + esc(t('mark_paid_zero')) + '">' + esc(t('mark_paid')) + '</button>'
            : '<button class="ad-btn sm" type="button" data-do="pay-mark-paid" data-id="' + esc(p.id) + '">' + esc(t('mark_paid')) + '</button>') : '') +
        '</div></div>';
    }).join('');

    var periods = {};
    all.forEach(function (p) { var k = String(p.period || '').slice(0, 7); if (/^\d{4}-\d{2}$/.test(k)) periods[k] = 1; });
    var periodKeys = Object.keys(periods).sort().reverse();
    /* the month picker ships as shape 2 (the scrolling chip row) — the owner's pick, 18 Dec */
    var ppPick = '2';
    var pstatSel = '<select data-f="pstat"><option value="">' + esc(t('all')) + '</option>' +
        ['paid', 'partial', 'due_now', 'due_next', 'pending_review'].map(function (k) { return '<option value="' + esc(k) + '"' + (ST.f.pstat === k ? ' selected' : '') + '>' + esc(k === 'pending_review' ? t('pay_wait') : (k === 'due_now' ? t('pay_due_now') : (k === 'due_next' ? t('pay_due_next') : t(k)))) + '</option>'; }).join('') +
      '</select>';
    var ppSel = String(ST.f.period || '');
    var filters;
    if (ppPick === '2') {
      var ppNow = new Date(), ppList = [];
      for (var pi = 0; pi < 8; pi++) { var pd = new Date(ppNow.getFullYear(), ppNow.getMonth() - pi, 1); ppList.push(pd.getFullYear() + '-' + pad(pd.getMonth() + 1)); }
      periodKeys.forEach(function (k) { if (ppList.indexOf(k) < 0) ppList.push(k); });
      /* the month row stays the owner's pick (shape 2); the state chips, the name search and the
         «فلترة» sheet (payment method) sit around it, the same way the other tabs read. */
      var pstV = String(ST.f.pstat || '');
      function payChip(v, lbl) {
        return '<button class="ad-chip' + (pstV === v ? ' on' : '') + '" type="button" data-do="pay-chip" data-v="' + v + '">' + esc(lbl) + '</button>';
      }
      var payChips = '<div class="ad-chiprow">' + payChip('', t('all')) +
        payChip('paid', t('paid')) + payChip('partial', t('partial')) +
        payChip('due_now', t('pay_due_now')) + payChip('due_next', t('pay_due_next')) +
        payChip('pending_review', t('pay_wait')) + '</div>';
      var payMethods = [];
      ST.payments.forEach(function (p) { if (p.method && payMethods.indexOf(p.method) < 0) payMethods.push(p.method); });
      var payFltBody = document.getElementById('adFltBody');
      var payFltH = document.querySelector('#adFltSheet h3');
      if (payFltH) payFltH.textContent = ht('فلترة الفلوس', 'Filter payments');
      if (payFltBody) {
        payFltBody.innerHTML = '<div class="ad-filters ad-sh2">' +
          '<label class="ad-shf"><span>' + esc(ht('طريقة الدفع', 'Payment method')) + '</span><select data-f="pmethod"><option value="">' + esc(ht('كل الطرق', 'All methods')) + '</option>' +
            payMethods.map(function (m) { return '<option value="' + esc(m) + '"' + (ST.f.pmethod === m ? ' selected' : '') + '>' + esc(methodLabel(m)) + '</option>'; }).join('') +
          '</select></label>' +
          '<label class="ad-shf"><span>' + esc(t('status')) + '</span>' + pstatSel + '</label>' +
          '</div>' +
          '<div class="ad-flt-act"><button class="ad-btn" type="button" data-do="flt-close">' + esc(ht('تم', 'Done')) + '</button>' +
          '<button class="ad-btn sec" type="button" data-do="pay-flt-clear">' + esc(ht('امسح الفلتر', 'Clear filter')) + '</button></div>';
      }
      filters = '<div class="ad-filters">' +
          '<input id="adPayQ" type="search" data-f="pq" autocomplete="off" placeholder="' + esc(ht('بحث باسم الطالب', 'Search by student')) + '" value="' + esc(ST.f.pq || '') + '" style="flex:1 1 220px">' +
          '<button class="ad-btn sec sm" type="button" data-do="flt-open">' + esc(t('filter')) + fltBadge(fltCount({ pq: ST.f.pq, pstat: ST.f.pstat, pmethod: ST.f.pmethod, period: ST.f.period })) + '</button>' +
        '</div>' +
        '<div class="ad-filters ad-pp2"><div class="ad-ppchips">' +
          '<button class="ad-chip' + (ppSel ? '' : ' on') + '" type="button" data-do="pay-period" data-v="">' + esc(t('all_months')) + '</button>' +
          ppList.map(function (k) { return '<button class="ad-chip' + (ppSel === k ? ' on' : '') + '" type="button" data-do="pay-period" data-v="' + esc(k) + '">' + esc(monthLabel(k)) + '</button>'; }).join('') +
        '</div></div>' + payChips;
    } else if (ppPick === '3') {
      var ppY = PPYEAR || Number(ppSel.slice(0, 4)) || new Date().getFullYear();
      var ppGrid = '';
      for (var pm = 1; pm <= 12; pm++) {
        var pmk = ppY + '-' + pad(pm);
        ppGrid += '<button class="ad-pm' + (ppSel === pmk ? ' on' : '') + '" type="button" data-do="pay-period" data-v="' + pmk + '">' + esc(monthLabel(pmk).replace(/\s+\d{4}$/, '')) + '</button>';
      }
      filters = '<div class="ad-filters ad-pp3">' +
        '<div class="ad-ppwrap">' +
          '<button class="ad-ppbtn" type="button" data-do="pay-period-open" aria-expanded="' + (PPOPEN ? 'true' : 'false') + '">' +
            esc(ppSel ? monthLabel(ppSel) : t('all_months')) + '<span class="ad-ppcar">&#9662;</span></button>' +
          (PPOPEN ? '<div class="ad-pppop"><div class="ad-pph">' +
            '<button class="ad-ppy" type="button" data-do="pay-period-year" data-v="-1" aria-label="prev">&#8249;</button>' +
            '<b class="ad-ltr">' + ppY + '</b>' +
            '<button class="ad-ppy" type="button" data-do="pay-period-year" data-v="1" aria-label="next">&#8250;</button>' +
            '</div><div class="ad-ppgrid">' + ppGrid + '</div>' +
            '<button class="ad-chip" type="button" data-do="pay-period" data-v="">' + esc(t('all_months')) + '</button>' +
            '</div>' : '') +
        '</div>' +
        '<button class="ad-btn sec sm" type="button" data-do="flt-open">' + esc(t('filter')) + fltBadge(fltCount({ pq: ST.f.pq, pstat: ST.f.pstat, pmethod: ST.f.pmethod, period: ST.f.period })) + '</button>' +
        pstatSel + '</div>';
    } else {
      filters = '<div class="ad-filters">' +
        '<select data-f="period"><option value="">' + esc(t('all_months')) + '</option>' +
          periodKeys.map(function (k) { return '<option value="' + esc(k) + '"' + (ST.f.period === k ? ' selected' : '') + '>' + esc(monthLabel(k)) + '</option>'; }).join('') +
        '</select>' +
        '<button class="ad-btn sec sm" type="button" data-do="flt-open">' + esc(t('filter')) + fltBadge(fltCount({ pq: ST.f.pq, pstat: ST.f.pstat, pmethod: ST.f.pmethod, period: ST.f.period })) + '</button>' +
        pstatSel + '</div>';
    }
    return {
      h: t('nav_money'), sub: t('money_sub'),
      acts: readOnly() ? '' : '<button class="ad-btn" type="button" data-do="record-pay">' + ic('plus') + esc(t('record_pay')) + '</button>',
      html: '<div class="ad-card">' + seg + stripH + strip + tilesH + tiles + '</div>' + waitCard + owesCard +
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
        '<td class="ad-ltr"><span>' + esc(monthLabel(p.period)) + '</span>' + (when ? '<span class="ad-sub">' + esc(when) + '</span>' : '') + '</td>' +
        '<td class="ad-ltr ad-num">' + esc(money(p.amount || 0)) + '</td>' +
        '<td>' + payTag(p.status, p) + '</td>' +
        '<td class="ad-act">' +
          '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' +
          ((p.status === 'pending_review' && !readOnly()) ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
        '</td></tr>';
    }).join('');
    var cards = withR.map(function (p) {
      var s = studentById(p.student_id) || {};
      var when = p.paid_on ? fmtDate(p.paid_on) : (p.due_on ? fmtDate(p.due_on) : '');
      return '<div class="ad-mcard">' +
        '<div class="ad-mcard-top"><b>' + esc(dn(s)) + '</b><span class="ad-spacer"></span>' + payTag(p.status, p) + '</div>' +
        '<div class="ad-kv" style="margin-top:4px"><span class="ad-ltr">' + esc(monthLabel(p.period)) + '</span><span class="ad-ltr">' + esc(money(p.amount || 0)) + '</span>' + (when ? '<span class="ad-ltr">' + esc(when) + '</span>' : '') + '</div>' +
        '<div class="ad-mcard-acts">' +
          '<button class="ad-btn sec sm" type="button" data-do="pay-receipt" data-id="' + esc(p.id) + '">' + esc(t('open_receipt')) + '</button>' +
          ((p.status === 'pending_review' && !readOnly()) ? '<button class="ad-btn sm" type="button" data-do="pay-confirm" data-id="' + esc(p.id) + '">' + esc(t('confirm_pay')) + '</button>' : '') +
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
        '<td class="ad-num">' + n0(sessionsThisMonth(x.teacher_id || x.id) || x.sessions || x.sessions_held || 0) + '</td>' +
        '<td class="ad-num">' + (Number(x.avg || x.rating || 0) ? Number(x.avg || x.rating).toFixed(1) : '—') + '</td>' +
        '<td class="ad-num">' + n0(x.rated || x.ratings || 0) + '</td></tr>';
    }).join('');
    /* "most absent" must not list a student who has no absences: a zero here is not a ranking,
       it is the empty state */
    /* the view returns `absences` — reading absent/count printed 0 for everyone, which made the
       card show a student with no absences and hid the real number */
    var absN = function (x) { return Number(x.absences != null ? x.absences : (x.absent != null ? x.absent : (x.count || 0))) || 0; };
    var abs = ST.absentees.filter(function (x) { return absN(x) > 0; }).map(function (x) {
      return '<div class="ad-row"><span class="ad-grow"><b>' + esc(dn(x) || x.full_name || x.name || '') + '</b> <span class="ad-m">' + esc(x.group_name || '') + '</span></span><span class="ad-tag bad">' + n0(absN(x)) + '</span></div>';
    }).join('');

    var audit = ST.audit.filter(function (a) {
      if (R.audit.actor && a.actor !== R.audit.actor) return false;
      if (R.audit.from && String(a.at || '') < R.audit.from) return false;
      if (R.audit.to && String(a.at || '') > R.audit.to + 'T23:59') return false;
      return true;
    }).slice(0, 40).map(function (a) {
      var who = dn(ST.admins.filter(function (x) { return x.id === a.actor; })[0]) || (lang() === 'ar' ? 'النظام' : 'System');
      var why = String((a && a.reason) || (a && a.after && a.after.reason) || '');
      var ent = entLabel(a) + (a.entity_id ? ' · ' + String(a.entity_id).slice(0, 8) : '');
      return { at: fmtDT(a.at), who: who, act: humanAction(a), why: why, ent: ent };
    });
    var auditRows = audit.map(function (a) {
      return '<tr><td class="ad-m ad-nowrap">' + esc(a.at) + '</td><td>' + esc(a.who) + '</td><td>' + esc(a.act) + (a.why ? '<div class="ad-m" style="font-size:11.5px;margin-top:2px">' + esc(a.why) + '</div>' : '') + '</td><td class="ad-m">' + esc(a.ent) + '</td></tr>';
    }).join('');
    /* phone: the same row as a card, so the date and time stay whole instead of being cut by the column */
    var auditCards = audit.map(function (a) {
      return '<div class="ad-mcard ad-audit-card"><div class="ad-mcard-top"><b>' + esc(a.act) + '</b><span class="ad-spacer"></span><span class="ad-sub ad-nowrap">' + esc(a.at) + '</span></div>' +
        '<div class="ad-kv"><span>' + esc(a.who) + '</span><span>' + esc(a.ent) + '</span></div>' +
        (a.why ? '<div class="ad-hint" style="margin:2px 0 0">' + esc(a.why) + '</div>' : '') + '</div>';
    }).join('');

    /* the two date fields carry the same labels the sales header uses, so the two filter rows read
       the same way (owner, 17 Dec) */
    var arA = lang() === 'ar';
    var auditFilters = '<div class="ad-filters ad-sh2">' +
      '<select data-rf="audit:actor"><option value="">' + esc(t('audit_filter_actor')) + '</option>' + ST.admins.map(function (x) {
        return '<option value="' + esc(x.id) + '"' + (R.audit.actor === x.id ? ' selected' : '') + '>' + esc(dn(x)) + '</option>';
      }).join('') + '</select>' +
      '<label class="ad-shf"><span>' + esc(arA ? 'من تاريخ' : 'From date') + '</span>' +
        '<input type="date" data-rf="audit:from" value="' + esc(R.audit.from || '') + '" aria-label="' + esc(t('audit_from')) + '"></label>' +
      '<label class="ad-shf"><span>' + esc(arA ? 'إلى تاريخ' : 'To date') + '</span>' +
        '<input type="date" data-rf="audit:to" value="' + esc(R.audit.to || '') + '" aria-label="' + esc(t('audit_to')) + '"></label>' +
      '</div>';
    var attFilters = '<div class="ad-filters">' +
      '<select data-rf="attendance:group"><option value="">' + esc(t('f_group')) + '</option>' + ST.groups.map(function (g) {
        return '<option value="' + esc(g.id) + '"' + (R.attendance.group === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>';
      }).join('') + '</select></div>';
    /* the sales header has three shapes, picked with ?sh=1|2|3 on the page so they can be
       compared side by side. 1 is the live row: two bare mm/yyyy boxes. */
    var arS = lang() === 'ar';
    var shPick = '2';
    try { var shm = /[?&]sh=([123])(?:&|$)/.exec(location.search); if (shm) shPick = shm[1]; } catch (e) {}
    var fFrom = '<input type="text" data-dp-month data-rf="sales:from" value="' + esc(R.sales.from || '') + '" aria-label="' + esc(t('audit_from')) + '" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="mm/yyyy">';
    var fTo = '<input type="text" data-dp-month data-rf="sales:to" value="' + esc(R.sales.to || '') + '" aria-label="' + esc(t('audit_to')) + '" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="mm/yyyy">';
    var salesFilters;
    if (shPick === '2') {
      salesFilters = '<div class="ad-filters ad-sh2">' +
        '<label class="ad-shf"><span>' + esc(arS ? 'من شهر' : 'From month') + '</span>' + fFrom + '</label>' +
        '<label class="ad-shf"><span>' + esc(arS ? 'إلى شهر' : 'To month') + '</span>' + fTo + '</label>' +
        '</div>';
    } else if (shPick === '3') {
      salesFilters = '<div class="ad-filters ad-sh3">' +
        '<div class="ad-shq">' +
          '<button class="ad-chip" type="button" data-do="sales-quick" data-v="0">' + esc(arS ? 'الشهر الحالي' : 'This month') + '</button>' +
          '<button class="ad-chip" type="button" data-do="sales-quick" data-v="3">' + esc(arS ? 'آخر ٣ شهور' : 'Last 3 months') + '</button>' +
          '<button class="ad-chip" type="button" data-do="sales-quick" data-v="6">' + esc(arS ? 'آخر ٦ شهور' : 'Last 6 months') + '</button>' +
        '</div>' + fFrom + fTo +
        '</div>';
    } else {
      salesFilters = '<div class="ad-filters">' + fFrom + fTo + '</div>';
    }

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
          (auditRows ? '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('th_at')) + '</th><th>' + esc(t('th_who')) + '</th><th>' + esc(t('th_action')) + '</th><th>' + esc(t('th_entity')) + '</th></tr></thead><tbody>' + auditRows + '</tbody></table></div>' +
            '<div class="ad-cards-mobile">' + auditCards + '</div>' : empty(t('no_audit'), '', 'clock')) + '</div>'
    };
  }

  /* plain-language names for every permission key in permission_catalog (44) */
  var PERM_EN = {
  "accounts.manage_owner": "Manage the owner account",
  "chat.oversee": "Oversee every chat thread",
  "groups.purge": "Purge groups",
  "grades.purge": "Purge grades",
  "finance.view_totals": "See money totals",
  "leave.approve": "Approve leave",
  "admin.all": "Every admin permission",
  "roles.change_owner": "Change the owner's role",
  "teachers.edit": "Edit teacher records",
  "teachers.view": "See teachers",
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
  "signups.delete": "Delete sign-up requests",
  "requests.purge": "Delete requests for good (cannot be undone)",
  "students.assign_group": "Move students between groups",
  "students.assign_group.request": "Ask for a group change",
  "students.create": "Add students",
  "students.view_personal": "See students' personal details",
  "teachers.create": "Add teachers",
  "teachers.manage": "Manage teachers"
};
  var PERM_AR = {
  "accounts.manage_owner": "يتحكم في حساب المالك",
  "chat.oversee": "يشوف كل محادثات الشات",
  "groups.purge": "يمسح مجموعات",
  "grades.purge": "يمسح درجات",
  "finance.view_totals": "يشوف إجماليات الفلوس",
  "leave.approve": "يوافق على الإجازات",
  "admin.all": "كل صلاحيات الإدارة",
  "roles.change_owner": "يغيّر دور المالك",
  "teachers.edit": "يعدّل بيانات المدرسين",
  "teachers.view": "يشوف المدرسين",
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
  "signups.delete": "يمسح طلبات التسجيل",
  "requests.purge": "يمسح الطلبات نهائيًا (مش بترجع)",
  "students.assign_group": "ينقل طلاب بين المجموعات",
  "students.assign_group.request": "يطلب نقل طالب لمجموعة",
  "students.create": "يضيف طلاب",
  "students.view_personal": "يشوف بيانات الطلاب الشخصية",
  "teachers.create": "يضيف مدرسين",
  "teachers.manage": "يتحكم في المدرسين"
};

  /* ---------------- settings ---------------- */

  /* ---------------- admins ---------------- */
  /* who an admin is: a profile with role admin and an admin_role, plus rows in user_roles and,
     for a few keys, a personal grant. Nothing here invents a second account model. */
  var ROLE_LIST = ['owner', 'manager', 'supervisor', 'operations', 'finance', 'marketing', 'support'];
  /* the keys only the Owner may hold. groups.purge and roles.change were here too until the owner
     settled it: the manager holds both from its role, so the panel shows them as inherited like any
     other permission. Who may grant or remove them is still guarded on the server. */
  var OWNER_ONLY = { 'requests.purge': 1, 'accounts.manage_owner': 1, 'roles.change_owner': 1 };
  var GROUP_AR = { accounts: 'الحسابات', content: 'المحتوى', groups: 'المجموعات', payments: 'الفلوس', reports: 'التقارير', requests: 'الطلبات', roles: 'الأدوار', settings: 'الإعدادات', students: 'الطلاب', teachers: 'المدرسين' };
  function roleName(r) {
    return { owner: ht('المالك', 'Owner'), manager: ht('مدير', 'Manager'), supervisor: ht('مشرف', 'Supervisor'), operations: ht('تشغيل', 'Operations'), finance: ht('مالية', 'Finance'), marketing: ht('تسويق', 'Marketing'), support: ht('دعم (قراءة بس)', 'Support (read-only)') }[r] || r;
  }
  function isOwnerMe() { return !!(ST.me && ST.me.admin_role === 'owner'); }
  /* the catalog carries every permission in both languages: pick by the language on screen,
     and fall back to the other one so a missing translation can never leave a blank row */
  function permLabel(c) {
    var en = lang() === 'en';
    return (en ? (c.label_en || c.label_ar) : (c.label_ar || c.label_en)) || c.permission;
  }
  function permNote(c) {
    var en = lang() === 'en';
    return (en ? (c.note_en || c.note_ar) : (c.note_ar || c.note_en)) || '';
  }
  var GROUP_EN = { accounts: 'Accounts', content: 'Content', groups: 'Groups', payments: 'Money', reports: 'Reports', requests: 'Requests', roles: 'Roles', settings: 'Settings', students: 'Students', teachers: 'Teachers' };
  function groupName(g) {
    var v = lang() === 'en' ? (GROUP_EN[g] || GROUP_AR[g]) : (GROUP_AR[g] || GROUP_EN[g]);
    if (v) return v;
    /* a student can still carry the id of a group that was deleted: print words, never a raw uuid */
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(g || ''))) return ht('مجموعة محذوفة', 'Deleted group');
    return g;
  }
  /* the account's admin_role is the strongest role it holds: that single column is what decides
     full admin or read-only (is_admin and the app's readOnly both read it), while the union of
     permissions comes from every role row in user_roles */
  var ROLE_RANK = { owner: 100, manager: 90, supervisor: 50, operations: 50, finance: 50, marketing: 50, support: 10 };
  function primaryRole(roles) {
    var best = null, bestRank = -1;
    (roles || []).forEach(function (r) { var k = ROLE_RANK[r] || 0; if (k > bestRank) { bestRank = k; best = r; } });
    return best || 'support';
  }
  function rolePermCount(roles, extra) {
    var m = ST.permsMatrix || { on: [] };
    var set = {};
    (m.on || []).forEach(function (x) { if ((roles || []).indexOf(x.role) >= 0) set[x.permission] = 1; });
    if ((roles || []).indexOf('owner') >= 0) (m.cat || []).forEach(function (c) { set[c.permission] = 1; });
    (extra || []).forEach(function (p) { set[p] = 1; });
    return Object.keys(set).length;
  }

  function permsPanel() {
    var m = ST.permsMatrix || { on: [], def: [], cat: [] };
    var role = ST.f.permRole || 'all';
    var q = String(ST.f.permQ || '').trim().toLowerCase();
    var onSet = {};
    m.on.forEach(function (x) { onSet[x.role + '|' + x.permission] = true; });
    var personal = {};
    (ST.personalGrants || []).forEach(function (x) { personal[x.permission] = (personal[x.permission] || 0) + 1; });
    var strip = '<div class="ad-seg" style="flex-wrap:wrap;margin-bottom:12px">' +
      [['all', ht('الكل', 'All')]].concat(ROLE_LIST.map(function (r) { return [r, roleName(r)]; })).map(function (x) {
        return '<button type="button" data-f="permRole" data-v="' + x[0] + '" class="' + (role === x[0] ? 'on' : '') + '">' + esc(x[1]) + '</button>';
      }).join('') + '</div>';
    var search = '<input data-f="permQ" class="ad-q" type="search" autocomplete="off" value="' + esc(ST.f.permQ || '') + '" placeholder="' + esc(ht('دوّر على صلاحية…', 'Search a permission…')) + '">';
    var groups = {};
    var cat = (ST.permCat && ST.permCat.length ? ST.permCat : (m.cat || []));
    var LAB = (lang() === 'ar') ? PERMW_AR : PERMW_EN;
    cat.forEach(function (c) {
      var label = permLabel(c);
      /* the catalog can arrive without its labels; the permission name alone is not readable */
      if (!label || label === c.permission) label = LAB[c.permission] || label;
      var note = permNote(c);
      if (q && (label + ' ' + note + ' ' + c.permission).toLowerCase().indexOf(q) < 0) return;
      var g = c.group_key || 'other';
      (groups[g] = groups[g] || []).push({ p: c.permission, label: label, note: note });
    });
    var html = strip + search;
    Object.keys(groups).sort().forEach(function (g) {
      html += '<div class="ad-sec-title">' + esc(groupName(g)) + '</div><div class="ad-rows">' + groups[g].map(function (x) {
        if (role === 'all') {
          var holds = ROLE_LIST.filter(function (r) { return onSet[r + '|' + x.p]; });
          return '<div class="ad-row"><span class="ad-grow"><b>' + esc(x.label) + '</b><div class="ad-hint" style="margin:2px 0 0">' + esc(x.note) + '</div></span>' +
            '<span class="ad-m" style="text-align:end">' + esc(holds.length ? holds.map(roleName).join(' · ') : ht('محدش', 'nobody')) +
            (personal[x.p] ? '<div>' + esc(ht(personal[x.p] + ' حساب بصلاحية شخصية', personal[x.p] + ' personal grant')) + '</div>' : '') + '</span></div>';
        }
        /* the owner row is fixed on for every permission except a feature switch like the student
           chat, which has to be off by default for the owner too */
        var ownerSwitch = (x.p === 'chat.student');
        var on = role === 'owner' ? (ownerSwitch ? !!onSet['owner|' + x.p] : true) : !!onSet[role + '|' + x.p];
        var disabled = (role === 'owner' && !ownerSwitch);
        return '<div class="ad-row"><span class="ad-grow"><b>' + esc(x.label) + '</b><div class="ad-hint" style="margin:2px 0 0">' + esc(x.note) + '</div></span>' +
          '<label class="ad-kv" style="gap:6px;align-items:center"><input type="checkbox" data-do="perm-toggle" data-role="' + esc(role) + '" data-perm="' + esc(x.p) + '"' + (on ? ' checked' : '') + (disabled ? ' disabled' : '') + '></label></div>';
      }).join('') + '</div>';
    });
    return html;
  }

  function viewAdmins() {
    var tab = readOnly() ? 'list' : (ST.f.atab || 'list');
    var seg = readOnly() ? '' : '<div class="ad-seg" style="margin-bottom:12px">' +
      '<button type="button" data-f="atab" data-v="list" class="' + (tab === 'list' ? 'on' : '') + '">' + esc(ht('الحسابات', 'Accounts')) + '</button>' +
      '<button type="button" data-f="atab" data-v="perms" class="' + (tab === 'perms' ? 'on' : '') + '">' + esc(ht('الصلاحيات', 'Permissions')) + '</button>' +
      '</div>';
    if (tab === 'perms') {
      /* the boot payload carries the catalog without its words, so the words are read here once */
      if (!ST.permCat) {
        sb.from('permission_catalog').select('permission,group_key,label_ar,note_ar,label_en,note_en').then(function (r) {
          ST.permCat = (r && r.data) || []; render();
        }, function () { ST.permCat = []; render(); });
      }
      return { h: t('nav_admins'), sub: ht('كل صلاحية وكل دور في مكان واحد', 'Every permission and every role in one place'), acts: '', html: '<div class="ad-card">' + seg + permsPanel() + '</div>' };
    }
    var pay = {};
    (ST.adminPay || []).forEach(function (x) { pay[x.user_id] = x; });
    var mayPay = isOwnerMe() || can('payments.view');
    var all = (ST.admins || []).slice().sort(function (a, b) { return String(a.full_name || '').localeCompare(String(b.full_name || '')); });
    var arole = ST.f.arole || 'all';
    var countBy = { all: all.length };
    ROLE_LIST.forEach(function (r) { countBy[r] = all.filter(function (a) { return (a.roles || [a.admin_role]).indexOf(r) >= 0; }).length; });
    var filterStrip = '<div class="ad-seg" style="flex-wrap:wrap;margin-bottom:12px">' +
      [['all', ht('الكل', 'All')]].concat(ROLE_LIST.map(function (r) { return [r, roleName(r)]; })).map(function (x) {
        return '<button type="button" data-f="arole" data-v="' + x[0] + '" class="' + (arole === x[0] ? 'on' : '') + '">' + esc(x[1]) + ' <span class="ad-m">' + (countBy[x[0]] || 0) + '</span></button>';
      }).join('') + '</div>';
    var list = arole === 'all' ? all : all.filter(function (a) { return (a.roles || [a.admin_role]).indexOf(arole) >= 0; });
    var rows2 = list.map(function (a) {
      var p = pay[a.id];
      return '<tr data-do="admin-open" data-id="' + esc(a.id) + '">' +
        '<td><span class="ad-name">' + esc(dn(a)) + '</span><span class="ad-sub">' + esc(a.person_code || '') + (a.active === false ? ' · ' + esc(t('suspended')) : '') + '</span></td>' +
        '<td>' + ((a.roles && a.roles.length ? a.roles : [a.admin_role || '']).map(function (r) { return tag(roleName(r), r === 'owner' ? 'info' : 'mute'); }).join(' ') || '<span class="ad-m">—</span>') + '</td>' +
        '<td class="ad-ltr ad-num">' + (mayPay ? esc(p && p.monthly_salary != null ? money(p.monthly_salary) : '—') : '—') + '</td>' +
        '<td class="ad-m">' + esc(a.email || '') + '</td></tr>';
    }).join('');
    /* phone: the table is hidden below 720px, so the same accounts are listed as cards —
       without them the whole Admins screen was empty on a phone (13 accounts invisible) */
    var cards2 = list.map(function (a) {
      var p = pay[a.id];
      var rl = (a.roles && a.roles.length ? a.roles : [a.admin_role || '']).map(function (r) { return tag(roleName(r), r === 'owner' ? 'info' : 'mute'); }).join(' ') || '<span class="ad-m">—</span>';
      return '<div class="ad-mcard" data-do="admin-open" data-id="' + esc(a.id) + '"><div class="ad-mcard-top"><b>' + esc(dn(a)) + '</b>' +
        '<span class="ad-spacer"></span><span class="ad-sub ad-nowrap">' + (mayPay && p && p.monthly_salary != null ? esc(money(p.monthly_salary)) : '') + '</span></div>' +
        '<div class="ad-kv"><span>' + esc(a.person_code || '') + '</span>' + (a.active === false ? '<span>' + esc(t('suspended')) + '</span>' : '') + '</div>' +
        '<div class="ad-kv">' + rl + '</div>' +
        (a.email ? '<div class="ad-kv"><span class="ad-ltr">' + esc(a.email) + '</span></div>' : '') + '</div>';
    }).join('');
    var table = '<div class="ad-tablewrap deskmode"><table class="ad-table"><thead><tr><th>' + esc(t('name')) + '</th><th>' + esc(ht('الدور', 'Role')) + '</th><th>' + esc(ht('راتب شهري', 'Monthly salary')) + '</th><th>' + esc(t('email')) + '</th></tr></thead><tbody>' + rows2 + '</tbody></table></div>' +
      '<div class="ad-cards-mobile">' + cards2 + '</div>';
    return {
      h: t('nav_admins'), sub: ht(n0(list.length) + ' حساب إداري', n0(list.length) + ' admin accounts'),
      acts: (isOwnerMe() || can('admins.create')) ? '<button class="ad-btn" type="button" data-do="add-admin">' + ic('plus') + esc(ht('أضف أدمن', 'Add an admin')) + '</button>' : '',
      html: '<div class="ad-card">' + seg + filterStrip + table + '</div>'
    };
  }

  function addAdminModal() {
    var m = ST.permsMatrix || { on: [], cat: [] };
    var groups = {};
    (ST.permCat && ST.permCat.length ? ST.permCat : (m.cat || [])).forEach(function (c) { var g = c.group_key || 'other'; (groups[g] = groups[g] || []).push(c); });
    var permHtml = Object.keys(groups).sort().map(function (g) {
      return '<div class="ad-sec-title">' + esc(groupName(g)) + '</div><div class="ad-rows">' + groups[g].map(function (c) {
        var locked = !!OWNER_ONLY[c.permission] && !isOwnerMe();
        return '<label class="ad-row" style="cursor:pointer"><span class="ad-grow"><b>' + esc(permLabel(c)) + '</b><div class="ad-hint" style="margin:2px 0 0">' + esc(permNote(c)) + '</div></span>' +
          '<input type="checkbox" id="axp_' + esc(c.permission) + '"' + (locked ? ' disabled' : '') + '></label>';
      }).join('') + '</div>';
    }).join('');
    openModal(ht('أضف أدمن', 'Add an admin'), ht('الحساب بيتعمل بالباسورد اللي تحت، ومفيش إيميل بيتبعت. الصلاحيات اللي تحددها هنا بتتضاف فوق صلاحيات الدور.', 'The account is created with the password below and no email is sent. The permissions you tick here come on top of the role.'),
      field(t('name'), '<input id="aaName" required>') +
      field(t('email'), '<input id="aaEmail" type="email" dir="ltr" required>') +
      field(t('phone'), '<input id="aaPhone" type="tel" dir="ltr" placeholder="10xxxxxxxx">') +
      field(ht('الباسورد', 'Password'), '<div style="display:flex;gap:6px;align-items:center"><input id="aaPass" type="text" dir="ltr" style="flex:1;min-width:8rem" value="' + esc(randPass()) + '"></div>', ht('سلّمهوله بنفسك.', 'Give it to them yourself.')) +
      field(ht('راتب شهري', 'Monthly salary'), '<input id="aaSalary" type="number" min="0" step="100" dir="ltr" placeholder="' + esc(t('optional')) + '">') +
      '<div class="ad-sec-title">' + esc(ht('الأدوار', 'Roles')) + '</div>' +
      '<div class="ad-rows">' + ROLE_LIST.filter(function (r) { return r !== 'owner' || isOwnerMe(); }).map(function (r) {
        return '<label class="ad-row" style="cursor:pointer"><span class="ad-grow"><b>' + esc(roleName(r)) + '</b></span>' +
          '<input type="checkbox" class="aaRoleBox" value="' + esc(r) + '"></label>';
      }).join('') + '</div>' +
      '<p id="aaPermCount" class="ad-hint" style="margin:8px 0 12px">' + esc(ht('اختار دور واحد على الأقل', 'Pick at least one role')) + '</p>' +
      '<div class="ad-sec-title">' + esc(ht('صلاحيات إضافية', 'Extra permissions')) + '</div>' +
      '<p class="ad-hint" style="margin:0 0 8px">' + esc(ht('الدور لوحده بيدي صلاحياته. اللي تعلّمه هنا بيتضاف للحساب ده لوحده.', 'The role already gives its own permissions. What you tick here is added for this account alone.')) + '</p>' +
      permHtml,
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-admin">' + esc(t('add')) + '</button>');
    setTimeout(function () {
      var boxes = document.querySelectorAll('.aaRoleBox');
      var upd = function () {
        var roles = [].filter.call(boxes, function (b) { return b.checked; }).map(function (b) { return b.value; });
        var extras = [];
        ((ST.permsMatrix && ST.permsMatrix.cat) || []).forEach(function (c) {
          var el = document.getElementById('axp_' + c.permission);
          if (el && el.checked && !el.disabled) extras.push(c.permission);
        });
        var box = document.getElementById('aaPermCount');
        if (box) box.textContent = roles.length
          ? ht('الحساب ده هيطلع بـ ' + rolePermCount(roles, extras) + ' صلاحية', 'This account will hold ' + rolePermCount(roles, extras) + ' permissions')
          : ht('اختار دور واحد على الأقل', 'Pick at least one role');
      };
      [].forEach.call(boxes, function (b) { b.addEventListener('change', upd); });
      [].forEach.call(document.querySelectorAll('.ad-modal.on input[id^="axp_"]'), function (b) { b.addEventListener('change', upd); });
      upd();
    }, 60);
  }

  function createAdmin() {
    if (window.__creatingAdmin) return;
    window.__creatingAdmin = true;
    setTimeout(function () { window.__creatingAdmin = false; }, 20000);
    var payload = {
      role: 'admin',
      full_name: (document.getElementById('aaName') || {}).value || '',
      name_en: null,
      email: (document.getElementById('aaEmail') || {}).value || '',
      phone: (document.getElementById('aaPhone') || {}).value || '',
      password: (document.getElementById('aaPass') || {}).value || '',
      group_id: null,
      admin_role: 'support'
    };
    var roleBoxes = [].filter.call(document.querySelectorAll('.aaRoleBox'), function (b) { return b.checked; });
    var pickedRoles = roleBoxes.map(function (b) { return b.value; });
    if (!pickedRoles.length) { toast(ht('اختار دور واحد على الأقل', 'Pick at least one role'), true); window.__creatingAdmin = false; return; }
    payload.admin_role = primaryRole(pickedRoles);
    var salaryRaw = String((document.getElementById('aaSalary') || {}).value || '').trim();
    var salary = salaryRaw === '' ? null : Number(salaryRaw);
    if (!payload.full_name || !payload.email || !payload.password) { toast(t('error'), true); window.__creatingAdmin = false; return; }
    if (salary != null && (!isFinite(salary) || salary < 0)) { toast(ht('راتب غير صحيح', 'Invalid salary'), true); window.__creatingAdmin = false; return; }
    var ticks = [];
    (ST.permsMatrix && ST.permsMatrix.cat || []).forEach(function (c) {
      var el = document.getElementById('axp_' + c.permission);
      if (el && el.checked && !el.disabled) ticks.push(c.permission);
    });
    var finish = function () { closeModal(); refresh(); };
    var after = function (uid) {
      var chain = Promise.resolve(true);
      if (salary != null) {
        chain = chain.then(function () { return sb.rpc('admin_set_admin_pay', { p_user: uid, p_salary: salary }); }).then(function (r) {
          if (r && r.error) toast(ht('اتعمل الحساب بس الراتب ما اتسجلش', 'Account created, but the salary was not saved') + ': ' + String(r.error.message || ''), true);
        });
      }
      pickedRoles.filter(function (r) { return r !== payload.admin_role; }).forEach(function (r) {
        chain = chain.then(function () { return sb.from('user_roles').insert({ user_id: uid, role: r }); }).then(function (rr) {
          if (rr && rr.error) toast(ht('الدور ما اتسجلش', 'A role was not saved') + ': ' + r, true);
        });
      });
      ticks.forEach(function (perm) {
        chain = chain.then(function () { return sb.from('user_permissions').insert({ user_id: uid, permission: perm }); }).then(function (r) {
          if (r && r.error) toast(ht('الصلاحية ما اتسجلتش', 'A permission was not saved') + ': ' + perm, true);
        });
      });
      chain.then(function () { toast(t('saved')); finish(); }, function () { finish(); });
    };
    createAccount(payload).then(function (res) {
      if (!res.ok) { console.error(res.body); toast(t('error'), true); window.__creatingAdmin = false; return; }
      var body = res.body || {};
      var uid = body.user_id || body.id || body.uid || null;
      if (uid) { after(uid); return; }
      sb.from('profiles').select('id').eq('email', payload.email).limit(1).then(function (r) {
        var row = (r && r.data && r.data[0]) || null;
        if (row) { after(row.id); return; }
        toast(ht('اتعمل الحساب بس مش لاقي الصلاحيات', 'The account was created but the permissions could not be attached'), true); finish();
      }, function () { toast(t('error'), true); finish(); });
    });
  }

  /* the three per-account switches used to sit on the Settings team table. They live here now,
     on the account's own panel, and this is the only place that writes those rows. */
  var GRANT_SWITCHES = [
    { perm: 'students.view_personal', do: 'uperm-toggle', label: function () { return t('personal_data'); } },
    { perm: 'finance.view_totals', do: 'fperm-toggle', label: function () { return t('finance_totals'); } },
    { perm: 'leave.approve', do: 'lperm-toggle', label: function () { return t('leave_approve'); } }
  ];
  /* Every permission the catalog knows, with this account's real state: a personal grant
     (a user_permissions row), inherited from one of its roles, or neither. The three switches he
     asked for are the first rows of the same list, so there is still exactly one place that
     writes these rows. Inherited permissions are shown but not removable here - they come from
     the role, and roles are edited in the Permissions tab. The three owner-only keys stay locked
     for everyone but the owner, and the server refuses them too. */
  function accountPerms(id, a) {
    var cat = (ST.permCat && ST.permCat.length ? ST.permCat : ((ST.permsMatrix && ST.permsMatrix.cat) || []));
    var roles = ((a && a.roles && a.roles.length ? a.roles : [(a && a.admin_role) || ''])).filter(Boolean);
    var roleOn = {};
    ((ST.permsMatrix && ST.permsMatrix.on) || []).forEach(function (x) {
      if (roles.indexOf(x.role) >= 0) (roleOn[x.permission] = roleOn[x.permission] || []).push(x.role);
    });
    var personal = {};
    (ST.personalGrants || []).forEach(function (x) { if (x.user_id === id) personal[x.permission] = 1; });
    var isOwnerTarget = roles.indexOf('owner') >= 0;
    var self = !!(ST.me && ST.me.id === id);
    var may = !isOwnerTarget && can('roles.change') && !(self && readOnly());
    var quick = {};
    GRANT_SWITCHES.forEach(function (g) { quick[g.perm] = 1; });

    function row(p, label, note) {
      var pers = !!personal[p], inh = roleOn[p] || null;
      var locked = !!OWNER_ONLY[p] && !isOwnerMe();
      var chips = '';
      if (pers) chips += tag(ht('شخصي', 'personal'), 'info') + ' ';
      if (inh) chips += tag(ht('موروث من ', 'from ') + inh.map(roleName).join(' · '), 'mute');
      var ctrl = '';
      if (locked) ctrl = '<span class="ad-m">' + esc(ht('للـ Owner بس', 'Owner only')) + '</span>';
      else if (may && (pers || !inh)) {
        ctrl = '<input type="checkbox" data-do="acct-perm" data-id="' + esc(id) + '" data-perm="' + esc(p) + '"' + (pers ? ' checked' : '') + '>';
      }
      return '<div class="ad-row"><span class="ad-grow"><b>' + esc(label) + '</b>' +
        (note ? '<div class="ad-hint" style="margin:2px 0 0">' + esc(note) + '</div>' : '') +
        '</span><span class="ad-kv" style="gap:6px;align-items:center;justify-content:flex-end">' + chips + ctrl + '</span></div>';
    }

    var html = '';
    if (!may) {
      html += '<p class="ad-hint" style="margin:0 0 10px">' + esc(isOwnerTarget
        ? ht('الـ Owner واخد كل الصلاحيات من دوره، فمفيش صلاحية شخصية هنا.', 'The owner holds every permission from the role, so there is nothing personal to add or remove here.')
        : ht('مش مسموح تعدّل صلاحيات الحساب ده.', 'You are not allowed to change this account’s permissions.')) + '</p>';
    }
    html += '<div class="ad-rows">' + GRANT_SWITCHES.map(function (g) { return row(g.perm, g.label(), ''); }).join('') + '</div>';
    var groups = {};
    cat.forEach(function (c) {
      if (quick[c.permission]) return;
      var g = c.group_key || 'other';
      (groups[g] = groups[g] || []).push(c);
    });
    Object.keys(groups).sort().forEach(function (g) {
      html += '<div class="ad-sec-title">' + esc(groupName(g)) + '</div><div class="ad-rows">' +
        groups[g].map(function (c) { return row(c.permission, permLabel(c), permNote(c)); }).join('') + '</div>';
    });
    return html;
  }

  function adminPanel(id) {
    var a = (ST.admins || []).filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    /* the boot payload carries the catalog without its words, so read the words once, here */
    if (!ST.permCat) {
      sb.from('permission_catalog').select('permission,group_key,label_ar,note_ar,label_en,note_en').then(function (r) {
        ST.permCat = (r && r.data) || [];
        var op = document.getElementById('adPanel');
        if (op && op.classList.contains('on')) adminPanel(id);
      }, function () { ST.permCat = []; });
    }
    var pay = (ST.adminPay || []).filter(function (x) { return x.user_id === id; })[0] || null;
    var mayPay = isOwnerMe() || can('payments.view');
    var myRoles = ((a.roles && a.roles.length ? a.roles : [a.admin_role || ''])).filter(Boolean);
    var body = field(t('name'), '<input id="apName" value="' + esc(dn(a)) + '">') +
      field(t('email'), '<input dir="ltr" value="' + esc(a.email || '') + '" disabled>') +
      '<div class="ad-kv" style="margin:0 0 12px;gap:6px;align-items:center"><span>' + esc(ht('الأدوار', 'Roles')) + '</span>' +
      (myRoles.length ? myRoles.map(function (r) { return tag(roleName(r), r === 'owner' ? 'info' : 'mute'); }).join(' ') : '<span class="ad-m">—</span>') +
      '</div>' +
      '<div class="ad-sec-title">' + esc(ht('تغيير الأدوار', 'Change roles')) + '</div>' +
      '<div class="ad-rows">' + ROLE_LIST.filter(function (r) { return r !== 'owner' || isOwnerMe(); }).map(function (r) {
        var has = (a.roles || [a.admin_role]).indexOf(r) >= 0;
        return '<label class="ad-row" style="cursor:pointer"><span class="ad-grow"><b>' + esc(roleName(r)) + '</b></span>' +
          '<input type="checkbox" class="apRoleBox" value="' + esc(r) + '"' + (has ? ' checked' : '') + '></label>';
      }).join('') + '</div>' +
      '<p class="ad-hint" style="margin:8px 0 12px">' + esc(ht('الصلاحيات بتيجي من كل الأدوار مع بعض. تغيير الأدوار بيمسح الأدوار القديمة، والصلاحيات الشخصية بتفضل زي ما هي.', 'Permissions come from every role together. Changing roles drops the old ones; personal grants stay as they are.')) + '</p>' +
      (mayPay ? field(ht('راتب شهري', 'Monthly salary'), '<input id="apSalary" type="number" min="0" step="100" dir="ltr" value="' + esc(pay && pay.monthly_salary != null ? String(pay.monthly_salary) : '') + '">') : '') +
      '<div class="ad-sec-title">' + esc(ht('صلاحيات الحساب', 'Account permissions')) + '</div>' +
      '<p class="ad-hint" style="margin:0 0 8px">' + esc(ht('كل صلاحية وحالتها للحساب ده: «شخصي» يعني متفعّلة للحساب لوحده، و«موروث من» يعني جاية من دوره ومش بتتشال من هنا. كل تغيير بيتحفظ أول ما تدوس عليه، وبيتسجل في سجل التعديلات بمين عمله.', 'Every permission and its state for this account: «personal» means it is on for this account alone, «from» means it comes from its role and is not removed here. Each change saves the moment you press it and is written to the audit log with who made it.')) + '</p>' +
      accountPerms(id, a);
    /* the admin panel writes roles, so it needs roles.change as well as a non-support role */
    var roA = readOnly() || !can('roles.change');
    if (roA) body = '<fieldset disabled style="border:0;margin:0;padding:0;min-width:0">' + body + '</fieldset>';
    openPanel(t('nav_admins'), dn(a) || '', body,
      '<button class="ad-btn sec" type="button" data-do="panel-close">' + esc(t('close')) + '</button>' +
      (roA
        ? '<span class="ad-hint" style="margin:0;max-width:16rem">' + esc(ht('الدور ده للقراءة بس، مش بيكتب.', 'This role reads only; it does not save.')) + '</span>'
        : '<button class="ad-btn" type="button" data-do="admin-save" data-id="' + esc(id) + '">' + esc(t('save')) + '</button>'));
  }

  function viewSettings() {
    var tab = ST.f.stab || 'team';
    var seg = '<div class="ad-seg" style="margin-bottom:12px">' +
      '<button type="button" data-f="stab" data-v="team" class="' + (tab === 'team' ? 'on' : '') + '">' + esc(t('tab_team')) + '</button>' +
      '<button type="button" data-f="stab" data-v="perms" class="' + (tab === 'perms' ? 'on' : '') + '">' + esc(t('tab_perms')) + '</button>' +
      '</div>';
    /* every part of this screen lives in the Admins tab now: the roles, the three per-account
       switches (on each account's own panel) and the permission matrix. One place writes those
       rows, so this screen only points there and keeps no second copy that could disagree. */
    var line = tab === 'team'
      ? ht('الفريق والأدوار والمفاتيح الشخصية بقت في تاب الإدارة، على حساب كل واحد. مفيش نسخة تانية هنا.',
           'The team, the roles and the per-account switches live in the Admins tab now, on each account. There is no second copy here.')
      : ht('الصلاحيات بقت في تاب الإدارة، ومعاها إضافة الأدمن. مفيش نسخة تانية هنا.',
           'Permissions live in the Admins tab now, together with adding an admin. There is no second copy here.');
    var chipNow = (document.documentElement.getAttribute('data-chip') === 'purple') ? 'purple' : 'blue';
    var chipCard = '<div class="ad-card" style="margin-bottom:12px">' +
      '<div class="ad-flex" style="align-items:center;gap:8px;margin-bottom:6px"><b>' + esc(ht('لون الشرايب', 'Filter chip colour')) + '</b></div>' +
      '<p class="ad-hint" style="margin:0 0 12px">' + esc(ht('بيتطبق على صفوف الفلترة في بوابات الطالب والمدرس والإدارة. الحفظ بيسري على طول من غير نشر، وأي جهاز بيفتح البوابة بعد كده بياخد اللون ده.', 'Applies to every filter row in the student, teacher and admin portals. Saving takes effect without a deploy, and every device that opens a portal afterwards follows it.')) + '</p>' +
      '<div class="ad-flex" style="gap:8px;flex-wrap:wrap">' +
      '<button class="ad-btn' + (chipNow === 'blue' ? '' : ' sec') + '" type="button" data-do="chip-blue">' + esc(ht('أزرق STEPSY', 'STEPSY blue')) + '</button>' +
      '<button class="ad-btn' + (chipNow === 'purple' ? '' : ' sec') + '" type="button" data-do="chip-purple">' + esc(ht('بنفسجي', 'Purple')) + '</button>' +
      '</div></div>';
    var gd = cfgGroupDefaults(), cj = cfgJoin();
    /* the first real settings block: three numbers the portal itself reads. The copy under each
       one says where it shows up, so nobody has to guess what changing it does. */
    var cfgCard = '<div class="ad-card" style="margin-bottom:12px">' +
      '<div class="ad-flex" style="align-items:center;gap:8px;margin-bottom:6px"><b>' + esc(ht('الحصص', 'Sessions')) + '</b></div>' +
      '<p class="ad-hint" style="margin:0 0 12px">' + esc(ht('القيم دي بتتقرأ في البوابة نفسها: المجموعة الجديدة بتاخد المدة الافتراضية، والأزرار السريعة بتظهر في نموذج المجموعة، وزرار «انضم للحصة» بيفتح قبل الحصة بالمدة المكتوبة هنا.', 'The portal reads these values itself: a new group starts with the default length, the quick buttons appear in the group form, and the join button opens this many minutes before a session.')) + '</p>' +
      '<p class="ad-hint" style="margin:0 0 12px"><b>' + esc(ht('الحفظ بيسري على طول من غير نشر', 'Saving takes effect without a deploy')) + '</b> — ' + esc(ht('الصفحات بتقرأ القيمة عند فتحها، فأول ما حد يفتح البوابة بعد الحفظ بيشوف الرقم الجديد.', 'Pages read the value when they open, so the next person to open the portal sees the new number.')) + '</p>' +
      '<div class="ad-grid2">' +
        field(ht('مدة الحصة الافتراضية', 'Default session length'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgDur" type="number" min="15" max="240" step="5" dir="ltr" style="width:6rem" value="' + gd.duration + '"><span class="ad-m">' + esc(ht('دقيقة', 'min')) + '</span></div>',
          ht('بتتحط في نموذج المجموعة الجديدة، وتقدر تغيّرها لكل مجموعة على حدة من كارت المجموعة.', 'Used as the starting value for a new group; each group can still be changed on its own card.')) +
        field(ht('الأزرار السريعة', 'Quick buttons'),
          '<input id="cfgQuick" dir="ltr" value="' + esc(gd.quick.join(', ')) + '" placeholder="60, 90, 120">',
          ht('أرقام بالدقايق مفصولة بفاصلة، من ١٥ لـ٢٤٠.', 'Minutes separated by commas, 15 to 240.')) +
        field(ht('الانضمام يفتح قبل الحصة بـ', 'Join opens before the session'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgJoin" type="number" min="1" max="120" step="1" dir="ltr" style="width:5rem" value="' + cj.before + '"><span class="ad-m">' + esc(ht('دقيقة', 'min')) + '</span></div>',
          ht('الطالب بيشوف العدّاد والنص بالرقم ده في «الحصة الجاية» و«جدولي».', 'The student sees the countdown and the note with this number on the next-session card and the schedule.')) +
        field(ht('جهة اتصال الطلبة في الشات', 'The person students message in chat'),
          '<select id="cfgChatContact"><option value="">' + esc(ht('مفيش حد', 'Nobody')) + '</option>' +
          (ST.admins || []).filter(function (u) { return u.active; }).map(function (u) {
            return '<option value="' + esc(u.id) + '"' + (cfgChat().contact === u.id ? ' selected' : '') + '>' +
              esc(dn(u)) + (u.admin_role ? ' · ' + esc((t('roles') || {})[u.admin_role] || u.admin_role) : '') + '</option>';
          }).join('') + '</select>',
          ht('الشخص ده هو اللي بيظهر للطلاب والمدرسين في «محادثة جديدة». تقدر تغيّره من هنا في أي وقت، والتغيير بيسري على طول.', 'This is the person students and teachers see under New conversation. Change it here any time; it applies immediately.')) +
        field(ht('عدد الحصص لكل مستوى', 'Sessions per level'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgSess" type="number" min="1" max="40" step="1" dir="ltr" style="width:5rem" value="' + cfgSessionsPerLevel() + '"><span class="ad-m">' + esc(ht('حصة', 'sessions')) + '</span></div>',
          ht('ده الرقم اللي زرار «ولّد حصص المستوى» بيولّد على أساسه، وشرط إن المستوى خلص.', 'The generator uses this number, and it is the point where a level counts as finished.')) +
      '</div>' +
      '</div>';
    var fw = cfgFree();
    var freeCard = '<div class="ad-card" style="margin-bottom:12px">' +
      '<div class="ad-flex" style="align-items:center;gap:8px;margin-bottom:6px"><b>' + esc(ht('اختبار تحديد المستوى', 'The placement test')) + '</b></div>' +
      '<p class="ad-hint" style="margin:0 0 12px">' + esc(ht('الاختبار مجاني للزائر دايمًا: بيعمله من غير حساب. الرقم هنا بيتحكم في الزائر المسجّل، اللي بيسجّل ويشوف نتيجته على طول. بعد المدة المكتوبة، النتيجة مش بتتحفظ تاني والسيرفر بيرفضها كمان، مش الصفحة بس.', 'The test stays free for a visitor: they take it with no account. The number here applies to a registered student, who signs up and sees the result at once. Once that many days pass the result can no longer be saved, and the server refuses it, not just the page.')) + '</p>' +
      '<div class="ad-grid2">' +
        field(ht('النتيجة بتتقفل بعد', 'The result closes after'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgFreeDays" type="number" min="0" max="365" step="1" dir="ltr" style="width:5rem" value="' + fw.days + '"><span class="ad-m">' + esc(ht('يوم من فتح الحساب', 'days from signup')) + '</span></div>',
          ht('٠ يعني مفتوح للكل من غير حد. أي رقم أكبر بيتحسب من يوم ما الحساب اتفتح.', '0 means open to everyone with no limit. A larger number counts from the day the account was created.')) +
        field(ht('المفتاح', 'The switch'),
          '<div class="ad-seg" id="cfgFree" role="group" data-v="' + (fw.enforced ? '1' : '0') + '">' +
          '<button type="button" class="' + (fw.enforced ? 'on' : '') + '" data-do="cfg-free" data-v="1" aria-pressed="' + (fw.enforced ? 'true' : 'false') + '">' + esc(ht('مفعّل', 'On')) + '</button>' +
          '<button type="button" class="' + (fw.enforced ? '' : 'on') + '" data-do="cfg-free" data-v="0" aria-pressed="' + (fw.enforced ? 'false' : 'true') + '">' + esc(ht('مقفول', 'Off')) + '</button>' +
          '</div>',
          ht('لما يكون مقفول، الرقم بيتجاهل والاختبار بيفضل مفتوح. الحفظ بيسري على طول من غير نشر.', 'With the switch off the number is ignored and the test stays open. Saving applies at once, with no deploy.')) +
      '</div></div>';
    var rt = cfgRate();
    var rateCard = '<div class="ad-card" style="margin-bottom:12px">' +
      '<div class="ad-flex" style="align-items:center;gap:8px;margin-bottom:6px"><b>' + esc(ht('حدود الأمان', 'Rate limits')) + '</b></div>' +
      '<p class="ad-hint" style="margin:0 0 12px">' + esc(ht('العدّاد على السيرفر ومشترك بين كل النسخ، مش في ذاكرة نسخة واحدة. في الدخول بيتحسب المحاولات الفاشلة بس — الدخول الناجح مش بيتحسب. وفي التسجيل كل محاولة بتتحسب. أي تجاوز بيتسجل في سجل المراجعة وبيوصلك تنبيه هنا.', 'The counter runs at the edge and is shared by every instance, not kept in one copy. For sign-in only failed attempts count: a sign-in that works is never a strike. For signups every attempt counts. An exceed goes to the review log and rings your bell here.')) + '</p>' +
      '<div class="ad-grid2">' +
        field(ht('محاولات فاشلة', 'Failed attempts'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgRateLogin" type="number" min="1" max="600" step="1" dir="ltr" style="width:5rem" value="' + rt.loginFail + '"><span class="ad-m">' + esc(ht('في الدقيقة لكل IP', 'per minute per IP')) + '</span></div>',
          ht('بعد الرقم ده، المحاولات الفاشلة من نفس الـIP بترجع «حاول تاني بعد شوية» لحد ما الدقيقة تخلص. الدخول الصح بيعدّي دايماً.', 'Past this number, failed attempts from the same IP get a try-again message until the minute ends. A correct sign-in always goes through.')) +
        field(ht('محاولات فاشلة للحساب الواحد', 'Failed attempts per account'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgRateAcct" type="number" min="1" max="100" step="1" dir="ltr" style="width:5rem" value="' + rt.acct + '"><span class="ad-m">' + esc(ht('في ١٥ دقيقة', 'per 15 minutes')) + '</span></div>',
          ht('ده الحد اللي بيحمي الحساب نفسه من التخمين. الدخول الناجح بيصفّر العدّاد.', 'This is the ceiling that protects one account from guessing. A successful sign-in clears the count.')) +
        field(ht('إنشاء حسابات', 'Account creation'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgRateCreate" type="number" min="1" max="1000" step="1" dir="ltr" style="width:5rem" value="' + rt.create + '"><span class="ad-m">' + esc(ht('في الساعة لكل أدمن', 'per hour per admin')) + '</span></div>',
          ht('حماية لو حساب أدمن اتسرق: حد أقصى للحسابات اللي يقدر يفتحها في الساعة.', 'Protects against a stolen admin account: the most accounts one admin can open in an hour.')) +
        field(ht('طلبات تسجيل جديدة', 'New signup requests'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgRateSignup" type="number" min="1" max="1000" step="1" dir="ltr" style="width:5rem" value="' + rt.signup + '"><span class="ad-m">' + esc(ht('في الساعة لكل IP', 'per hour per IP')) + '</span></div>',
          ht('كل محاولة تسجيل بتتحسب (مش الفاشلة بس). الحد ده عالي عن الاستخدام الطبيعي — بيوقف السبام بس.', 'Every signup attempt counts, not just failed ones. This sits well above normal use: it stops scripts, not people.')) +
        field(ht('نفس الإيميل', 'Same email'),
          '<div class="ad-flex" style="gap:6px;align-items:center"><input id="cfgRateSignupMail" type="number" min="1" max="20" step="1" dir="ltr" style="width:5rem" value="' + rt.signupEmail + '"><span class="ad-m">' + esc(ht('في الساعة', 'per hour')) + '</span></div>',
          ht('أقصى عدد طلبات تسجيل لنفس الإيميل في الساعة. الضغطة المزدوجة بتتعامل معاها الفورم قبل كده.', 'The most signup requests one email can make in an hour. A double tap is already handled by the form itself.')) +
      '</div></div>';
    var saveRow = '<div class="ad-card" style="margin-bottom:12px"><button class="ad-btn" type="button" data-do="cfg-save">' + esc(ht('حفظ الإعدادات', 'Save settings')) + '</button></div>';
    return {
      h: t('nav_settings'), sub: ht('الحصص والفريق والصلاحيات', 'Sessions, team and permissions'), acts: '',
      html: chipCard + cfgCard + freeCard + rateCard + saveRow + chatCfgCard() + '<div class="ad-card">' + seg + '<p class="ad-hint">' + esc(line) + '</p>' +
        '<button class="ad-btn" type="button" data-go="admins">' + esc(ht('افتح تاب الإدارة', 'Open the Admins tab')) + '</button></div>'
    };
  }

  /* The owner's own screen. Two blocks: the switches only he decides (they are settings rows,
     so changing one never needs a database edit), and the full list of what he can do - read
     only, because the owner always holds every permission and the matrix is the one place that
     decides the others. */
  function viewOwner() {
    var ar = lang() === 'ar';
    /* the same tab serves the manager and the supervisor, with only the switches their own
       permissions cover: the owner sees everything, settings.manage sees the chat contact,
       grades.purge sees the purge switch */
    var isOwner = !!(ST.me && ST.me.admin_role === 'owner');
    var showChat = isOwner || canP('settings.manage');
    var showPurge = isOwner || canP('grades.purge');
    var cats = (ST.permsMatrix && ST.permsMatrix.cat) || [];
    var groups = {}, order = [];
    cats.forEach(function (c) {
      var g = c.group_key || 'other';
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push(c);
    });
    var GNAME = ar
      ? { accounts: 'الحسابات', roles: 'الأدوار', students: 'الطلبة', groups: 'المجموعات', teachers: 'المدرسين', payments: 'الفلوس', content: 'المحتوى', reports: 'التقارير', requests: 'الطلبات', chat: 'الشات' }
      : { accounts: 'Accounts', roles: 'Roles', students: 'Students', groups: 'Groups', teachers: 'Teachers', payments: 'Money', content: 'Content', reports: 'Reports', requests: 'Requests', chat: 'Chat' };
    var onSet = {};
    ((ST.permsMatrix && ST.permsMatrix.on) || []).forEach(function (x) { onSet[x.role + '|' + x.permission] = true; });
    /* one permission, drawn as a row of role switches: the same write the grid uses, so a tick
       here and a tick there are the same change to role_permissions */
    function permRoleToggles(perm) {
      var ROLES = ['owner', 'manager', 'supervisor', 'operations', 'finance', 'marketing', 'support'];
      return '<div style="display:flex;flex-wrap:wrap;gap:6px">' + ROLES.map(function (r) {
        var on = r === 'owner' ? true : !!onSet[r + '|' + perm];
        var dis = r === 'owner';
        return '<label style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid var(--line,rgba(17,24,39,.14));border-radius:10px">' +
          '<input type="checkbox" data-do="perm-toggle" data-role="' + r + '" data-perm="' + perm + '"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '>' +
          '<span style="font-size:13px">' + esc(roleName(r)) + '</span></label>';
      }).join('') + '</div>';
    }
    var switches = '<div class="ad-card" style="margin-bottom:12px">' +
      '<div class="ad-flex" style="align-items:center;gap:8px;margin-bottom:6px"><b>' + esc(ar ? 'المفاتيح' : 'Switches') + '</b></div>' +
      '<p class="ad-hint" style="margin:0 0 12px">' + esc(ar
        ? (isOwner ? 'القيم دي متخزنة في الإعدادات، والحفظ بيسري على طول من غير نشر. أي مفتاح جديد يتحط هنا، مش في الداتابيز.' : 'المفاتيح اللي مسموح لك تغيّرها، والحفظ بيسري على طول من غير نشر.')
        : (isOwner ? 'These values live in the settings table; saving applies immediately with no deploy. A new switch belongs here, not in the database.' : 'The switches you are allowed to change; saving applies immediately with no deploy.')) + '</p>' +
      (showChat ? field(ar ? 'جهة اتصال الطلبة في الشات' : 'The person students message in chat',
        '<select id="cfgChatContact"><option value="">' + esc(ar ? 'مفيش حد' : 'Nobody') + '</option>' +
        (ST.admins || []).filter(function (u) { return u.active; }).map(function (u) {
          return '<option value="' + esc(u.id) + '"' + (cfgChat().contact === u.id ? ' selected' : '') + '>' +
            esc(dn(u)) + (u.admin_role ? ' · ' + esc((t('roles') || {})[u.admin_role] || u.admin_role) : '') + '</option>';
        }).join('') + '</select>',
        ar ? 'الشخص اللي بيظهر للطلاب والمدرسين في «محادثة جديدة».' : 'The person students and teachers see under New conversation.') : '') +
      (showPurge ? field(ar ? 'مسح درجات الطلبة' : 'Purging student grades',
        /* two buttons, not a native select: a select painted a stale value on this screen once,
           and a safety switch must show what it is actually set to */
        '<div class="ad-seg" id="cfgPurge" role="group" data-v="' + (cfgPurge().allowed ? '1' : '0') + '">' +
        '<button type="button" class="' + (cfgPurge().allowed ? 'on' : '') + '" data-do="owner-purge" data-v="1" aria-pressed="' + (cfgPurge().allowed ? 'true' : 'false') + '">' + esc(ar ? 'مفعّل' : 'On') + '</button>' +
        '<button type="button" class="' + (cfgPurge().allowed ? '' : 'on') + '" data-do="owner-purge" data-v="0" aria-pressed="' + (cfgPurge().allowed ? 'false' : 'true') + '">' + esc(ar ? 'مقفول' : 'Off') + '</button>' +
        '</div>',
        ar ? 'لما يتقفل، مسح الدرجات بيتقفل من السيرفر كمان، وأي محاولة مسح بتتسجل في سجل التعديلات. وكل عملية مسح بتتسجل دائمًا.' : 'With it off, purging is refused by the server as well, and an attempt is written to the audit log. Every purge is recorded either way.') : '') +
      (isOwner ? field(ar ? 'محادثة طالب-لطالب' : 'Student-to-student chat',
        '<label class="ad-kv" style="gap:8px;align-items:center;justify-content:flex-start"><input type="checkbox" data-do="perm-toggle" data-role="owner" data-perm="chat.student"' + (onSet['owner|chat.student'] ? ' checked' : '') + '><span>' + esc(ar ? 'مسموحة' : 'Allowed') + '</span></label>',
        ar ? 'مقفولة افتراضيًا. لما تتفتح، الطالب يقدر يبدأ محادثة مع طالب تاني، والسيرفر هو اللي بيسمح أو يرفض.' : 'Off by default. When on, a student can start a conversation with another student; the server allows or refuses it.') : '') +
      (isOwner ? field(ar ? 'إجمالي الفلوس' : 'Money totals',
        permRoleToggles('finance.view_totals'),
        ar ? 'المالك شايف الإجماليات دايمًا. علّم جنب أي دور عشان تديه صلاحية شوفان إجماليات الفلوس، وشيل العلامة عشان تسحبها. لو عايز تديهالها لشخص واحد بس، افتح حسابه من تاب الإدارة. الافتراضي عند الإطلاق: المالك بس.'
           : 'The owner always sees the totals. Tick a role to give it the money-totals permission, untick to take it back. For one person only, open their account on the Admins tab. Default at launch: the owner only.') : '') +
      '<button class="ad-btn" type="button" data-do="owner-save">' + esc(ar ? 'حفظ' : 'Save') + '</button>' +
      '</div>';

    /* one row per permission: the catalog lists the same permission again for every scope it
       applies to (accounts.reset_password, ...reset_password.admin, ...student ...), which painted
       duplicate rows with no readable name. Fold each scope back onto its base key once. */
    var PERM_SCOPE = { admin: 1, student: 1, teacher: 1, manager: 1, supervisor: 1, owner: 1, support: 1, operations: 1, finance: 1, marketing: 1 };
    function basePerm(key) {
      var p = String(key || '').split('.');
      return (p.length > 2 && PERM_SCOPE[p[p.length - 1]]) ? p.slice(0, -1).join('.') : p.join('.');
    }
    var permCards = [].map(function (g) {
      var M = ar ? PERM_AR : PERM_EN;
      var rows = (groups[g] || []).filter(function (c) {
        var b = basePerm(c.permission);
        if (!b || permSeen[b]) return false;
        permSeen[b] = 1;
        return true;
      }).map(function (c) {
        var base = basePerm(c.permission);
        var lab = M[base] || M[c.permission] || permLabel({ permission: base }) || base;
        return '<div class="ad-kv" style="margin-top:8px"><span><b>' + esc(lab) + '</b>' +
          '<br><span class="ad-m ad-ltr">' + esc(base) + '</span></span>' +
          '<span class="ad-tag info">' + esc(ar ? 'ثابت للمالك' : 'Fixed for the owner') + '</span></div>';
      }).join('');
      return rows ? '<div class="ad-card" style="margin-bottom:10px"><b>' + esc(GNAME[g] || g) + '</b>' + rows + '</div>' : '';
    }).join('');

    return {
      h: isOwner ? t('nav_owner') : t('nav_settings'),
      sub: isOwner ? (ar ? 'المفاتيح اللي بتحكم في البوابة، وكل صلاحيات المالك' : 'The switches that drive the portal, and every permission the owner holds') : (ar ? 'المفاتيح المسموحة لك' : 'The switches you can set'),
      acts: '',
      html: switches + (isOwner ? '<div class="ad-card" style="margin-bottom:12px"><b>' + esc(ar ? 'كل الصلاحيات' : 'Every permission') + '</b>' +
        '<p class="ad-hint" style="margin:8px 0 0">' + esc(ar
          ? 'المالك عنده كل الصلاحيات دايمًا، ومفيش حد يقدر يشيلها منه، فصفّه ثابت. باقي الأدوار بتتفتح وتتقفل من هنا مباشرة، والحفظ بيسري على طول على السيرفر. الاستثناء الوحيد صلاحية «محادثة طالب-لطالب»، اللي بتبدأ مقفولة للمالك كمان.'
          : 'The owner always holds every permission and nobody can take one away, so his row is fixed. The other roles are switched on and off from here directly, and the change applies on the server at once. The one exception is student-to-student chat, which starts off for the owner too.') + '</p></div>' +
        '<div class="ad-card" style="margin-bottom:12px">' + permsPanel() + '</div>' : '')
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

  /* the fee for the student's current level. One amount, theirs, with a note. The database
     refuses the write to anyone without pricing.manage or payments.record, and records the
     old and new amount in the audit log. */
  function savePrice(id) {
    var s = studentById(id); if (!s) return;
    var el = document.getElementById('sfPrice'); if (!el) return;
    var raw = String(el.value || '').trim().replace(/[^\d.]/g, '');
    if (raw === '') { toast(ht('اكتب المبلغ الأول', 'Enter an amount first'), true); return; }
    var amt = Number(raw);
    if (!isFinite(amt) || amt < 0) { toast(ht('مبلغ غير صحيح', 'Invalid amount'), true); return; }
    var note = (document.getElementById('sfPriceNote') || {}).value || '';
    var lvNo = (s.level_no != null ? Number(s.level_no) : (Number(s.level) || 1));
    if (!(lvNo >= 1 && lvNo <= 12)) lvNo = 1;
    sb.rpc('admin_set_student_price', { p_student: id, p_level: lvNo, p_amount: amt, p_note: note }).then(function (r) {
      if (r && r.error) { toast(String(r.error.message || r.error.code || 'error'), true); return; }
      toast(ht('تم حفظ الرسوم', 'Fee saved'));
      refresh();
    }, function (e) { toast(String((e && e.message) || 'network'), true); });
  }

  function lvLabel(n) { n = Number(n) || 1; return n <= 9 ? ('Basic ' + n) : ('Advanced ' + (n - 9)); }

  /* one dialog for both results. Passing offers the next group and the new level's fee, both
     optional; failing asks only for a note, because the level does not move. */
  function outcomeModal(id, outcome) {
    var s = studentById(id); if (!s) return;
    var isPass = outcome === 'pass';
    var lvNow = (s.level_no != null ? Number(s.level_no) : (Number(s.level) || 1));
    if (!(lvNow >= 1 && lvNow <= 12)) lvNow = 1;
    var myPrice = (ST.prices || []).filter(function (x) { return x.student_id === id && Number(x.level_no) === lvNow; })[0] || null;
    var body = '';
    if (isPass) {
      body += '<div class="ad-hint" style="margin:0 0 10px">' + esc(ht('من ' + lvLabel(lvNow) + ' إلى ' + lvLabel(lvNow + 1) + '.', 'From ' + lvLabel(lvNow) + ' to ' + lvLabel(lvNow + 1) + '.')) + '</div>';
      body += field(ht('المجموعة اللي بعدها', 'Next group') + ' · ' + ht('اختياري', 'optional'),
        '<select id="ofGroup"><option value="">' + esc(ht('يسيب مجموعته زي ما هي', 'Keep the current group')) + '</option>' + ST.groups.map(function (g) {
          return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>';
        }).join('') + '</select>');
      body += field(ht('رسوم المستوى الجديد', 'Fee for the new level') + ' · ' + ht('اختياري', 'optional'),
        '<input id="ofPrice" dir="ltr" inputmode="decimal" placeholder="' + esc(myPrice ? String(myPrice.amount) : ht('من غير تغيير', 'leave unchanged')) + '">',
        ht('بتتسجل كمبلغ الطالب في المستوى الجديد.', 'Saved as this student\u2019s amount at the new level.'));
    }
    body += field(ht('ملاحظة', 'Note') + ' · ' + ht('اختياري', 'optional'), '<input id="ofNote">');
    openModal(ht('تسجيل النتيجة', 'Record the result'),
      isPass ? ht('النجاح بيرفع المستوى وبيعمل طلب تجديد.', 'Passing raises the level and files a renewal request.')
             : ht('الرسوب مش بيغيّر المستوى.', 'Failing does not change the level.'),
      body,
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn ' + (isPass ? '' : 'danger') + '" type="button" data-do="outcome-save" data-id="' + esc(id) + '" data-outcome="' + esc(outcome) + '">' + esc(isPass ? ht('نجح', 'Passed') : ht('راسب', 'Failed')) + '</button>');
  }

  function saveOutcome(id, outcome) {
    var gEl = document.getElementById('ofGroup');
    var pEl = document.getElementById('ofPrice');
    var nEl = document.getElementById('ofNote');
    var gid = (gEl && gEl.value) ? gEl.value : null;
    var raw = pEl ? String(pEl.value || '').replace(/[^\d.]/g, '') : '';
    var price = raw === '' ? null : Number(raw);
    if (price !== null && (!isFinite(price) || price < 0)) { toast(ht('مبلغ غير صحيح', 'Invalid amount'), true); return; }
    var note = nEl ? (nEl.value || '') : null;
    sb.rpc('admin_promote_student', { p_student: id, p_outcome: outcome, p_new_group: gid, p_new_price: price, p_note: note }).then(function (r) {
      if (r && r.error) { toast(String(r.error.message || r.error.code || 'error'), true); return; }
      closeModal();
      toast(outcome === 'pass' ? ht('اتسجل النجاح وارتفع المستوى', 'Passed: level raised') : ht('اتسجل الرسوب', 'Failed: recorded'));
      closePanel(); refresh();
    }, function (e) { toast(String((e && e.message) || 'network'), true); });
  }

  function saveStudent(id) {
    var s = studentById(id); if (!s) return;
    var name = (document.getElementById('sfName') || {}).value || '';
    var nameEnEl = document.getElementById('sfNameEn');
    var nameEn = nameEnEl ? (nameEnEl.value || '').trim() : null;
    if (!phOk('sfPhone')) return;
    var phone = phVal('sfPhone');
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
    /* only real groups here: a private group is one student's own room and must never be a
       destination on this form. An empty kind counts as group - old rows predate the column. */
    var groups = ST.groups.filter(function (g) { return !g.deleted_at && (!g.kind || g.kind === 'group'); }).map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>'; }).join('');
    openModal(t('add_student'), lang() === 'ar' ? 'هيتعمل له حساب بالباسورد اللي تحت. مفيش إيميل بيتبعت للطالب — سلّمه الباسورد بنفسك.' : 'The account is created with the password below. No email is sent to the student - give it to them yourself.',
      field(t('name'), '<input id="nsName" required>') +
      field(t('name_en'), '<input id="nsNameEn" dir="ltr"><div class="ad-hint" style="margin:6px 0 0">' + esc(t('name_en_hint')) + '</div>') +
      field(t('email'), '<input id="nsEmail" type="email" dir="ltr" required>') +
      field(t('phone'), '<select id="nsCC" dir="ltr" hidden>' + ccOptionsHtml() + '</select><input id="nsPhone" type="tel" dir="ltr" placeholder="10xxxxxxxx"><div id="nsMatch" style="display:none;margin-top:6px;font-size:.85em"></div>') +
      field(ht('الباسورد', 'Password'), '<div style="display:flex;gap:6px;align-items:center"><input id="nsPass" type="password" dir="ltr" style="flex:1;min-width:8rem" value="' + esc(randPass()) + '"><button class="ad-btn sec sm" type="button" onclick="__adEye(\'nsPass\',this)">' + ht('إظهار', 'Show') + '</button></div>', ht('الباسورد مخفي — اضغط «إظهار» لو محتاج تشوفه. مفيش إيميل بيتبعت للطالب.', 'The password is hidden - press Show to read it. No email is sent to the student.')) +
      field(ht('نوع الحضور', 'Attendance'), '<select id="nsType" onchange="__adNsType()"><option value="">—</option><option value="group">' + esc(t('g_kind_group')) + '</option><option value="private">' + esc(t('g_kind_private')) + '</option></select>', ht('لازم تختار: مجموعة أو خاصة.', 'Required: group or private.')) +
      '<div id="nsGroupWrap" style="display:none">' + field(t('group'), '<select id="nsGroup"><option value="">' + esc(t('none')) + '</option>' + groups + '</select>') + '</div>' +
      '<div id="nsPrivateNote" class="ad-hint" style="display:none;margin:0 0 10px">' + esc(ht('هيتعمل للطالب مجموعة خاصة باسمه لوحده، ومحدش بيشوف رسومه.', 'A private group named after the student is created with them.')) + '</div>' +
      '<div id="nsPrivWrap" style="display:none">' +
        field(t('teacher'), '<select id="nsTeacher"><option value="">' + esc(t('none')) + '</option>' + ST.teachers.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(dn(x)) + '</option>'; }).join('') + '</select>', ht('لازم تختار مدرس المجموعة الخاصة.', 'Required for a private group.')) +
        dayPick('ns', []) + timeField('ns', '18:00') + durField('ns', 90) +
      '</div>' +
      '<div class="ad-field-row">' +
        field(t('course'), '<select id="nsCourse" onchange="__adCourseNS(this.value)"><option value="basic">' + courseName('basic') + '</option><option value="advanced">' + courseName('advanced') + '</option></select>') +
        field(t('level'), '<select id="nsLevel" dir="ltr" style="text-align:right">' + levelOpts(1, 9, 1) + '</select>') +
      '</div>' +
      field(ht('رسوم المستوى', 'Level fee'), '<input id="nsPrice" dir="ltr" inputmode="decimal" placeholder="0"><div class="ad-hint" style="margin:6px 0 0">' + esc(ht('مبلغ الطالب نفسه في المستوى المختار فوق. مطلوب — الفورم مش هيحفظ من غيره.', "This student's own amount at the level chosen above. Required - the form will not save without it.")) + '</div>') +
      '',
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-student">' + esc(t('add')) + '</button>');
    gateAddBtn('nsPhone', 'create-student');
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
      field(t('phone'), '<input id="ntPhone" type="tel" dir="ltr">') +
      '<div class="ad-field-row">' +
        field(ht('الباسورد', 'Password'), '<div style="display:flex;gap:6px;align-items:center"><input id="ntPass" type="password" dir="ltr" style="flex:1;min-width:8rem" value="' + esc(randPass()) + '"><button class="ad-btn sec sm" type="button" onclick="__adEye(\'ntPass\',this)">' + ht('إظهار', 'Show') + '</button></div>', ht('مفيش إيميل بيتبعت للمدرس — سلّمه الباسورد بنفسك.', 'No email is sent to the teacher - give them the password yourself.')) +
      '</div>' +
      '<div class="ad-field-row">' +
        field(t('th_rate'), '<input id="ntRate" type="number" min="0" step="10" dir="ltr" value="150">') +
        field(t('hourly_rate'), '<input id="ntHourly" type="number" min="0" step="10" dir="ltr" placeholder="' + esc(t('optional')) + '">') +
      '</div>' +
      field(t('pay_mode'), '<select id="ntMode">' +
        [['per_session', t('pay_per_session')], ['hourly', t('pay_hourly')], ['salaried', t('pay_salaried')]].map(function (o) {
          return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>';
        }).join('') + '</select>', t('pay_note')),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-teacher">' + esc(t('add')) + '</button>');
    gateAddBtn('ntPhone', 'create-teacher');
  }
  function addGroupModal() {
    if (!LVL) { levelsLoad(function () { addGroupModal(); }); return; }
    openModal(t('add_group'), lang() === 'ar' ? 'اسم المجموعة زي اللي في الجدول، مثلاً A2 · G3.' : 'Name it the way it appears in your schedule, e.g. A2 · G3.',
      field(t('name'), '<input id="ngName" dir="ltr" placeholder="A2 · G3" required>') +
      field(t('g_kind'), '<select id="ngKind"><option value="">—</option><option value="group">' + esc(t('g_kind_group')) + '</option><option value="private">' + esc(t('g_kind_private')) + '</option></select>') +
      '<div class="ad-field-row">' +
        field(t('level'), '<select id="ngLevel">' + levelOptions('') + '</select>') +
        field(t('teacher'), '<select id="ngTeacher"><option value="">' + esc(t('none')) + '</option>' + ST.teachers.map(function (x) {
          return '<option value="' + esc(x.id) + '">' + esc(dn(x)) + '</option>';
        }).join('') + '</select>') +
      '</div>' +
      dayPick('ng', []) +
      timeField('ng', '18:00') +
      durField('ng', 90),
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
        field(t('th_method'), '<select id="npMethod">' + ['cash', 'instapay', 'vodafone', 'bank'].map(function (c) { return '<option value="' + c + '">' + esc(methodLabel(c)) + '</option>'; }).join('') + '</select>') +
        field(t('status'), '<select id="npStatus"><option value="paid">' + esc(t('paid')) + '</option><option value="partial">' + esc(t('partial')) + '</option><option value="due">' + esc(t('pay_unpaid')) + '</option></select>') +
      '</div>' + field(t('th_paid_on'), '<input id="npPaidOn" type="text" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="dd/mm/yyyy" data-dp value="' + esc(DMY.toText(todayISO())) + '">'),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="create-pay">' + esc(t('record_pay')) + '</button>');
  }
  /* show/hide for a generated password field: it is masked by default, one click reveals it.
     Used by the add-student and add-teacher modals. */
  window.__adEye = function (id, btn) {
    var i = document.getElementById(id);
    if (!i) return;
    var show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    if (btn) btn.textContent = show ? ht('إخفاء', 'Hide') : ht('إظهار', 'Show');
  };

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
      if (e.target.id === 'adFltSheet') e.target.classList.remove('on');
      return;
    }
    var d = b.getAttribute('data-do'), id = b.getAttribute('data-id') || '';
    /* selects and inputs are the filter controls, so a click on them is not an action. The bulk
       checkboxes are the exception: they carry their own data-do and must reach the switch. */
    if ((b.tagName === 'SELECT' || b.tagName === 'INPUT') && d !== 'stu-sel' && d !== 'stu-sel-all' && d !== 'del-sel' && d !== 'del-sel-all') return;
    if (d && d.indexOf('hw-') === 0) { hwDo(d, id, b); return; }
    switch (d) {
      /* the attention buttons and the home stat cards all render data-do="go"; without this
         case every one of them was inert */
      case 'go': go(id); break;
      case 'more': document.getElementById('adSheet').classList.add('on'); break;
      case 'sheet-close': closeSheet(); break;
      case 'req-chip': ST.f.sst = b.getAttribute('data-v') || ''; render(); break;
      case 'stu-chip': ST.f.stuDeleted = false; ST.f.squick = b.getAttribute('data-v') || ''; render(); break;
      case 'pay-chip': ST.f.pstat = b.getAttribute('data-v') || ''; render(); break;
      case 'pay-flt-clear': ST.f.pmethod = ''; ST.f.pstat = ''; ST.f.pq = ''; ST.f.period = ''; render(); break;
      case 'grp-chip': ST.f.gquick = b.getAttribute('data-v') || ''; render(); break;
      case 'grp-flt-clear': ST.f.gteacher = ''; ST.f.glevel = ''; ST.f.gq = ''; ST.f.gquick = ''; render(); break;
      case 'flt-open': { var fsS = document.getElementById('adFltSheet'); if (fsS) fsS.classList.add('on'); break; }
      case 'flt-close': { var fsT = document.getElementById('adFltSheet'); if (fsT) fsT.classList.remove('on'); break; }
      case 'stu-flt-clear': ST.f.stuDeleted = false; ST.f.q = ''; ST.f.squick = ''; ST.f.course = ''; ST.f.level = ''; ST.f.group = ''; ST.f.pay = ''; ST.f.showInactive = false; saveStudentFilters(); render(); break;
      case 'req-flt-open': { var fsO = document.getElementById('adFltSheet'); if (fsO) fsO.classList.add('on'); break; }
      case 'req-flt-close': { var fsC = document.getElementById('adFltSheet'); if (fsC) fsC.classList.remove('on'); break; }
      case 'req-flt-clear': ST.f.sq = ''; ST.f.sst = ''; rfSet('signups', 'from', ''); rfSet('signups', 'to', ''); render(); break;
      case 'panel-close': closePanel(); break;
      case 'modal-close': closeModal(); break;
      case 'student-open': openStudent(id); break;
      case 'price-save': savePrice(id); break;
      case 'student-pass': outcomeModal(id, 'pass'); break;
      case 'student-fail': outcomeModal(id, 'fail'); break;
      case 'outcome-save': saveOutcome(id, b.getAttribute('data-outcome') || 'pass'); break;
      case 'add-admin': addAdminModal(); break;
      case 'create-admin': createAdmin(); break;
      case 'admin-open': adminPanel(id); break;
      case 'admin-save': {
        var arow = (ST.admins || []).filter(function (x) { return x.id === id; })[0] || {};
        var nm2 = (document.getElementById('apName') || {}).value || '';
        var rBoxes = [].filter.call(document.querySelectorAll('.apRoleBox'), function (b) { return b.checked; });
        var rl2 = primaryRole(rBoxes.map(function (b) { return b.value; }));
        var extraRoles = rBoxes.map(function (b) { return b.value; }).filter(function (r) { return r !== rl2; });
        var salEl = document.getElementById('apSalary');
        var sal = salEl && String(salEl.value || '').trim() !== '' ? Number(salEl.value) : null;
        sb.from('profiles').update({ full_name: nm2 }).eq('id', id).then(function () {
          sb.from('user_roles').delete().eq('user_id', id).then(function () {
            var allRoles = [rl2].concat(extraRoles);
            sb.from('user_roles').insert(allRoles.map(function (r) { return { user_id: id, role: r }; })).then(function () {
              sb.from('profiles').update({ admin_role: rl2 }).eq('id', id).then(function () {
                if (sal == null) { toast(t('saved')); closePanel(); refresh(); return; }
                sb.rpc('admin_set_admin_pay', { p_user: id, p_salary: sal }).then(function (r) {
                  if (r && r.error) { toast(String(r.error.message || 'error'), true); return; }
                  toast(t('saved')); closePanel(); refresh();
                }, function () { toast(t('error'), true); });
              });
            });
          });
        });
        break;
      }
      case 'sess-count': {
        var s0 = (ST.sessions || []).filter(function (x) { return x.id === id; })[0] || {};
        var want = !(s0.counts_toward_hours === true);
        var gid0 = s0.group_id;
        sb.rpc('admin_set_session_counted', { p_session: id, p_counted: want }).then(function (r) {
          if (r && r.error) { toast(String(r.error.message || r.error.code || 'error'), true); return; }
          toast(ht('اتحدثت الحصة', 'Session updated'));
          refresh();
          setTimeout(function () { if (gid0) openGroup(gid0); }, 900);
        }, function () { toast(ht('تعذر التحديث', 'Could not update'), true); });
        break;
      }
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
      case 'stu-del-view': ST.f.stuDeleted = !ST.f.stuDeleted; if (ST.f.stuDeleted) loadDeletedStudents(); render(); break;
      case 'student-delete': deleteStudentModal(id); break;
      case 'student-del-go': deleteStudentGo(id); break;
      case 'student-restore': restoreStudent(id); break;
      case 'student-active': {
        var s = studentById(id) || {};
        var on = s.active === false;
        ask(t(on ? 'confirm_activate' : 'confirm_suspend', { n: dn(s) }), t(on ? 'activate' : 'suspend'), function () { setActive(id, on, false); }, !on);
        break;
      }
      case 'student-setpw': {
        var pwEl = document.getElementById('sfNewPw');
        var newPw = pwEl ? String(pwEl.value || '') : '';
        if (newPw.length < 8) { toast(ht('الباسورد لازم 8 حروف على الأقل', 'Password must be at least 8 characters'), true); break; }
        ask(ht('تعيين باسورد جديد للحساب ده؟', 'Set a new password for this account?'), ht('تعيين', 'Set'), function () {
          sb.rpc('admin_set_password', { p_uid: id, p_password: newPw }).then(function (r) {
            if (r.error) { toast(ht('مقدرتش أغير الباسورد', 'Could not set the password'), true); return; }
            if (pwEl) pwEl.value = '';
            toast(ht('الباسورد اتغير. ابعته للطالب في رسالة خاصة.', 'Password changed. Send it to the student privately.'));
          });
        });
        break;
      }

      case 'student-reset': sendReset((studentById(id) || {}).email); break;
      case 'teacher-open': openTeacher(id); break;
      case 'teacher-save': {
        var tt = ST.teachers.filter(function (y) { return y.id === id; })[0] || {};
        var nm = (document.getElementById('tfName') || {}).value || '';
        if (!phOk('tfPhone')) break;
        var ph = phVal('tfPhone');
        var rt = Number((document.getElementById('tfRate') || {}).value || 0);
        if (MOCK) { tt.full_name = nm; tt.phone = ph; tt.rate = rt; toast(t('saved')); closePanel(); render(); break; }
        var modeEl = document.getElementById('tfMode');
        var hourlyEl = document.getElementById('tfHourly');
        var mode = modeEl ? (modeEl.value || 'per_session') : 'per_session';
        var hourly = hourlyEl && String(hourlyEl.value || '').trim() !== '' ? Number(hourlyEl.value) : null;
        var monthlyEl = document.getElementById('tfMonthly');
        var monthly = monthlyEl && String(monthlyEl.value || '').trim() !== '' ? Number(monthlyEl.value) : null;
        if (monthly != null && (!isFinite(monthly) || monthly < 0)) { toast(ht('الراتب غير صحيح', 'Invalid salary'), true); break; }
        /* the payroll window decides the prorated days, so it is read strictly: day first, never guessed */
        var fromTxt = ((document.getElementById('tfPayFrom') || {}).value || '').trim();
        var toTxt = ((document.getElementById('tfPayTo') || {}).value || '').trim();
        var fromISO = null, toISO = null;
        if (fromTxt) { var fp = DMY.parse(fromTxt); if (!fp.ok) { toast(ht('تاريخ البداية مش مظبوط', 'The start date is not right'), true); break; } fromISO = fp.iso; }
        if (toTxt) { var tp = DMY.parse(toTxt); if (!tp.ok) { toast(ht('تاريخ النهاية مش مظبوط', 'The end date is not right'), true); break; } toISO = tp.iso; }
        if (fromISO && toISO && toISO < fromISO) { toast(ht('النهاية قبل البداية', 'The end date is before the start'), true); break; }
        sb.from('profiles').update({ full_name: nm, phone: ph }).eq('id', id).then(function () {
          sb.rpc('admin_set_teacher_rate', { p_teacher_id: id, p_rate: rt }).then(function (r) {
            if (r.error) { toast(t('error'), true); return; }
            sb.rpc('admin_set_teacher_pay', { p_teacher_id: id, p_mode: mode, p_hourly: hourly, p_monthly: monthly, p_start: fromISO, p_end: toISO }).then(function (r2) {
              if (r2 && r2.error) { toast(t('error'), true); return; }
              toast(t('saved')); closePanel(); refresh();
            }, function () { toast(t('error'), true); });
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
      case 'day-toggle': {
        var pre = b.getAttribute('data-prefix'), dv = Number(b.getAttribute('data-v'));
        window.__daySel = window.__daySel || {};
        var arr = window.__daySel[pre] || [];
        var ix = arr.indexOf(dv);
        if (ix >= 0) arr.splice(ix, 1); else arr.push(dv);
        window.__daySel[pre] = arr;
        var nm2 = b.getAttribute('data-name') || '';
        b.classList.toggle('on');
        b.textContent = (ix >= 0 ? nm2 : '✓ ' + nm2);
        break;
      }
      case 'dur-quick': {
        var tid = b.getAttribute('data-target');
        var tin = document.getElementById(tid);
        if (tin) { tin.value = b.getAttribute('data-v'); if (window.__durText) window.__durText(tid); }
        break;
      }
      case 'group-tab': GDEL_TAB = id || 'live'; render(); break;
      case 'group-kind': GKIND = id || 'all'; render(); break;
      case 'group-del': deleteGroupModal(id); break;
      case 'sales-quick': {
        var monthsBack = Number(b.getAttribute('data-v')) || 0;
        var nw = new Date(), f = '', tt = '';
        if (monthsBack > 0) {
          var st = new Date(nw.getFullYear(), nw.getMonth() - (monthsBack - 1), 1);
          f = ((st.getMonth() + 1) < 10 ? '0' : '') + (st.getMonth() + 1) + '/' + st.getFullYear();
        }
        tt = ((nw.getMonth() + 1) < 10 ? '0' : '') + (nw.getMonth() + 1) + '/' + nw.getFullYear();
        rfSet('sales', 'from', f);
        rfSet('sales', 'to', tt);
        render();
        break;
      }
      case 'pay-period': {
        PPOPEN = false;
        ST.f.period = b.getAttribute('data-v') || '';
        render();
        break;
      }
      case 'pay-period-open': {
        PPOPEN = !PPOPEN;
        PPYEAR = Number(String(ST.f.period || '').slice(0, 4)) || new Date().getFullYear();
        render();
        break;
      }
      case 'pay-period-year': {
        PPYEAR = (PPYEAR || new Date().getFullYear()) + Number(b.getAttribute('data-v') || 0);
        render();
        break;
      }
      case 'chatcfg-save': {
        var ccArgs = {}, ccBad = null;
        CHAT_CFG_F.forEach(function (f) {
          var inp = document.getElementById('ccfg_' + f[0]);
          var n = Number(inp && inp.value);
          if (!inp || inp.value === '' || !isFinite(n) || n < f[5] || n > f[6]) { ccBad = ccBad || f; return; }
          ccArgs['p_' + f[0]] = f[0] === 'attachment_max_bytes' ? Math.round(n * CHAT_CFG_MB) : Math.round(n);
        });
        if (ccBad) { toast(ht('راجع «' + ccBad[1] + '»: لازم رقم من ' + ccBad[5] + ' لـ' + ccBad[6], 'Check ' + ccBad[2] + ': it must be a number from ' + ccBad[5] + ' to ' + ccBad[6]), true); break; }
        sb.rpc('chat_set_settings', ccArgs).then(function (res) {
          var ok = res === 'ok' || res === true || (res && (res.ok || res.data === 'ok'));
          if (!ok) { toast(ht('مش عندك صلاحية تغيير إعدادات الشات', 'You cannot change the chat settings'), true); return; }
          toast(ht('اتحفظ واتسجل في سجل المراجعة', 'Saved and written to the review log'));
          chatCfgLoad(function () { try { render(); } catch (e) {} });
        }, function (e) {
          toast(ht('مش قادرين نحفظ دلوقتي: ' + String((e && e.message) || e).slice(0, 120), 'Could not save: ' + String((e && e.message) || e).slice(0, 120)), true);
        });
        break;
      }
      case 'cfg-free': {
        var fwWrap = document.getElementById('cfgFree');
        if (fwWrap) {
          var fwWant = b.getAttribute('data-v') === '0' ? '0' : '1';
          fwWrap.setAttribute('data-v', fwWant);
          Array.prototype.forEach.call(fwWrap.querySelectorAll('button'), function (x) {
            var fwOn = x.getAttribute('data-v') === fwWant;
            x.classList.toggle('on', fwOn);
            x.setAttribute('aria-pressed', fwOn ? 'true' : 'false');
          });
        }
        break;
      }
      case 'owner-purge': {
        var pgWrap = document.getElementById('cfgPurge');
        if (pgWrap) {
          var want = b.getAttribute('data-v') === '0' ? '0' : '1';
          pgWrap.setAttribute('data-v', want);
          Array.prototype.forEach.call(pgWrap.querySelectorAll('button'), function (x) {
            var on = x.getAttribute('data-v') === want;
            x.classList.toggle('on', on);
            x.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        }
        break;
      }
      case 'owner-save': {
        var jobs2 = [];
        var chatEl2 = document.getElementById('cfgChatContact');
        if (chatEl2) {
          var chOld2 = (ST.cfg && ST.cfg.chat) || {}, chNew2 = {}, kk2;
          for (kk2 in chOld2) { if (Object.prototype.hasOwnProperty.call(chOld2, kk2)) chNew2[kk2] = chOld2[kk2]; }
          chNew2.contact_user_id = String(chatEl2.value || '') || null;
          ST.cfg = ST.cfg || {};
          ST.cfg.chat = chNew2;
          jobs2.push(sb.from('settings').upsert([{ key: 'chat', value: chNew2 }]));
        }
        var pgEl2 = document.getElementById('cfgPurge');
        if (pgEl2) {
          var pgNew = { allowed: String(pgEl2.getAttribute('data-v') || '1') !== '0' };
          ST.cfg = ST.cfg || {};
          ST.cfg.gradesPurge = pgNew;
          /* the settings table only takes writes from settings.manage, so the purge switch has its
             own call: the manager and the supervisor flip it with grades.purge alone */
          jobs2.push(sb.rpc('grades_purge_set', { p_allowed: pgNew.allowed }));
        }
        if (!jobs2.length) break;
        W(Promise.all(jobs2), ht('اتحفظ', 'Saved'), function () { render(); });
        break;
      }
      case 'group-extra': extraSessionModal(id); break;
      case 'group-extra-go': addExtraGo(id); break;
      case 'group-del-go': deleteGroupGo(id); break;
      case 'group-restore': restoreGroup(id); break;
      case 'group-purge': purgeGroupAsk(id); break;
      case 'group-open': openGroup(id); break;
      case 'cfg-save': {
        /* writes only these two keys, and merges into the row it read so any other field already
           stored in the same JSON survives the save */
        var cDur = Math.round(Number((document.getElementById('cfgDur') || {}).value));
        if (!(cDur >= 15 && cDur <= 240)) { toast(ht('المدة لازم تكون رقم من ١٥ لـ٢٤٠ دقيقة', 'The length must be a number from 15 to 240 minutes'), true); break; }
        var cq = String((document.getElementById('cfgQuick') || {}).value || '').split(',').map(function (x) { return Math.round(Number(String(x).trim())); }).filter(function (n) { return n >= 15 && n <= 240; });
        if (!cq.length) { toast(ht('اكتب أرقام دقايق صحيحة في الأزرار السريعة', 'Enter valid minutes for the quick buttons'), true); break; }
        var cjv = Math.round(Number((document.getElementById('cfgJoin') || {}).value));
        if (!(cjv >= 1 && cjv <= 120)) { toast(ht('نافذة الانضمام من دقيقة لـ١٢٠ دقيقة', 'The join window must be 1 to 120 minutes'), true); break; }
        var csv = Math.round(Number((document.getElementById('cfgSess') || {}).value));
        if (!(csv >= 1 && csv <= 40)) { toast(ht('عدد الحصص لازم يكون من ١ لـ٤٠', 'Sessions per level must be 1 to 40'), true); break; }
        var cfd = Math.round(Number((document.getElementById('cfgFreeDays') || {}).value));
        if (!(cfd >= 0 && cfd <= 365)) { toast(ht('أيام نافذة الاختبار من ٠ لـ٣٦٥', 'The placement window must be 0 to 365 days'), true); break; }
        var crl = Math.round(Number((document.getElementById('cfgRateLogin') || {}).value));
        if (!(crl >= 1 && crl <= 600)) { toast(ht('حد المحاولات الفاشلة لازم يكون من ١ لـ٦٠٠ في الدقيقة', 'Failed-attempt limit must be 1 to 600 a minute'), true); break; }
        var cra = Math.round(Number((document.getElementById('cfgRateAcct') || {}).value));
        if (!(cra >= 1 && cra <= 100)) { toast(ht('حد الحساب الواحد لازم يكون من ١ لـ١٠٠ في ١٥ دقيقة', 'Per-account limit must be 1 to 100 per 15 minutes'), true); break; }
        var crc = Math.round(Number((document.getElementById('cfgRateCreate') || {}).value));
        if (!(crc >= 1 && crc <= 1000)) { toast(ht('حد إنشاء الحسابات لازم يكون من ١ لـ١٠٠٠ في الساعة', 'Account limit must be 1 to 1000 an hour'), true); break; }
        var crs = Math.round(Number((document.getElementById('cfgRateSignup') || {}).value));
        if (!(crs >= 1 && crs <= 1000)) { toast(ht('حد طلبات التسجيل لازم يكون من ١ لـ١٠٠٠ في الساعة', 'Signup limit must be 1 to 1000 an hour'), true); break; }
        var crse = Math.round(Number((document.getElementById('cfgRateSignupMail') || {}).value));
        if (!(crse >= 1 && crse <= 20)) { toast(ht('حد الإيميل الواحد لازم يكون من ١ لـ٢٠ في الساعة', 'Per-email limit must be 1 to 20 an hour'), true); break; }
        var fwEl = document.getElementById('cfgFree');
        var fwEnf = fwEl ? fwEl.getAttribute('data-v') !== '0' : cfgFree().enforced;
        var gdOld = (ST.cfg && ST.cfg.groupDefaults) || {}, cjOld = (ST.cfg && ST.cfg.sessionJoin) || {}, spOld = (ST.cfg && ST.cfg.sessionsPerLevel) || {};
        var gdNew = {}, cjNew = {}, spNew = {}, kk;
        for (kk in gdOld) { if (Object.prototype.hasOwnProperty.call(gdOld, kk)) gdNew[kk] = gdOld[kk]; }
        for (kk in cjOld) { if (Object.prototype.hasOwnProperty.call(cjOld, kk)) cjNew[kk] = cjOld[kk]; }
        for (kk in spOld) { if (Object.prototype.hasOwnProperty.call(spOld, kk)) spNew[kk] = spOld[kk]; }
        gdNew.duration_min = cDur; gdNew.quick_durations = cq;
        cjNew.opens_before_min = cjv;
        /* always write the close window too: a partial row would drop the value the portal reads */
        cjNew.close_after_min = cfgJoin().after;
        spNew.count = csv;
        var chOld = (ST.cfg && ST.cfg.chat) || {}, chNew = {}, k2;
        for (k2 in chOld) { if (Object.prototype.hasOwnProperty.call(chOld, k2)) chNew[k2] = chOld[k2]; }
        chNew.contact_user_id = String((document.getElementById('cfgChatContact') || {}).value || '') || null;
        ST.cfg = ST.cfg || {};
        ST.cfg.groupDefaults = gdNew;
        ST.cfg.sessionJoin = cjNew;
        ST.cfg.sessionsPerLevel = spNew;
        ST.cfg.chat = chNew;
        var fwOld = (ST.cfg && ST.cfg.freeWindow) || {}, fwNew = {}, k3;
        for (k3 in fwOld) { if (Object.prototype.hasOwnProperty.call(fwOld, k3)) fwNew[k3] = fwOld[k3]; }
        fwNew.days = cfd; fwNew.enforced = !!fwEnf;
        ST.cfg.freeWindow = fwNew;
        var rlOld = (ST.cfg && ST.cfg.rateLimits) || {}, rlNew = {}, k4;
        for (k4 in rlOld) { if (Object.prototype.hasOwnProperty.call(rlOld, k4)) rlNew[k4] = rlOld[k4]; }
        rlNew.login_fail_per_min = crl; rlNew.account_per_15min = cra; rlNew.create_per_hour = crc;
        rlNew.signup_per_hour = crs; rlNew.signup_per_email_hour = crse;
        ST.cfg.rateLimits = rlNew;
        W(sb.from('settings').upsert([{ key: 'group_defaults', value: gdNew }, { key: 'session_join', value: cjNew }, { key: 'sessions_per_level', value: spNew }, { key: 'chat', value: chNew }, { key: 'free_test_window_days', value: fwNew }, { key: 'rate_limits', value: rlNew }]), ht('اتحفظ', 'Saved'), function () { render(); });
        break;
      }
      case 'group-save': {
        /* the student page renders this value as the join button on every upcoming session, so a
           typo here is a broken button for the whole group: take only an https address, or none. */
        var rawLink = String((document.getElementById('gfLink') || {}).value || '').trim();
        var dur = durRead('gf');
        if (dur == null) { toast(ht('المدة لازم تكون رقم من ١٥ لـ٢٤٠ دقيقة', 'Session length must be a number from 15 to 240 minutes'), true); break; }
        if (rawLink && !/^https:\/\/\S+$/i.test(rawLink)) { toast(t('zoom_bad'), true); break; }
        var lvl = levelRead('gf');
        var gk = document.getElementById('gfKind');
        var patch = {
          kind: (gk && gk.value) ? gk.value : null,
          name: (document.getElementById('gfName') || {}).value || '',
          level: lvl.level,
          level_no: lvl.level_no,
          teacher_id: (document.getElementById('gfTeacher') || {}).value || null,
          join_url: rawLink || null,
          duration_min: dur,
          days: dayRead('gf'),
          start_time: timeRead('gf')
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
        ask(t('gen_level_q', { n: n0(cfgSessionsPerLevel()) }), t('gen_level', { n: n0(cfgSessionsPerLevel()) }), function () {
          if (MOCK) { toast(t('gen_mock')); return; }
          sb.rpc('admin_generate_sessions', { p_group_id: id, p_from: from }).then(function (r) {
            if (r && r.error) { toast(r.error.message || t('error'), true); return; }
            toast(ht('اتولدت ', 'Generated ') + cnt(r.data == null ? 0 : r.data, 'sessions'));
          }, function (e) { console.error(e); toast(t('error'), true); });
        });
        break;
      }
      case 'signup-open': {
        var sg0 = (ST.signups || []).filter(function (y) { return y.id === id; })[0];
        if (sg0 && sg0.converted_user_id) { toast(ht('الطلب ده اتحوّل لحساب خلاص.', 'This request is already a student account.')); break; }
        if (!can('signups.convert')) { toast(ht('مالكش صلاحية تحويل طلب لحساب.', 'You cannot convert a request to an account.'), true); break; }
        addStudentModal(); setTimeout(function () { nsFill(id); }, 80); break;
      }
      case 'req-open': openReq(id); break;
      case 'signup-convert': if (!can('signups.convert')) { toast(ht('مالكش صلاحية تحويل طلب لحساب.', 'You cannot convert a request to an account.'), true); break; } addStudentModal(); setTimeout(function () { nsFill(id); }, 80); break;
      case 'leave-set': setLeaveStatus(id, b.getAttribute('data-v')); break;
      case 'signup-restore': restoreSignup(id); break;
      case 'signup-delete': deleteSignupModal(id); break;
      case 'leave-del': deleteLeaveModal(id); break;
      case 'del-sel': {
        var dk = b.getAttribute('data-kind') || 'signup';
        ST.delSel = ST.delSel || {};
        var key = dk + ':' + id;
        if (ST.delSel[key]) delete ST.delSel[key]; else ST.delSel[key] = 1;
        render();
        break;
      }
      case 'del-sel-all': {
        var ak = b.getAttribute('data-kind') || 'signup';
        ST.delSel = ST.delSel || {};
        var alist = (ak === 'leave' ? (ST.leavesDeleted || []) : (ST.signupsDeleted || []));
        var aon = alist.length > 0 && alist.every(function (x) { return ST.delSel[ak + ':' + x.id]; });
        alist.forEach(function (x) { if (aon) delete ST.delSel[ak + ':' + x.id]; else ST.delSel[ak + ':' + x.id] = 1; });
        render();
        break;
      }
      case 'del-purge': purgeDeleted(); break;
      case 'signup-copy-mail': copySignupEmail(id); break;
      case 'signup-resync': resyncSheet(); break;
      case 'chip-blue': setChipAccent('blue'); break;
      case 'chip-purple': setChipAccent('purple'); break;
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
        /* support exports names only: no email, no phone, no payment state */
        if (readOnly()) {
          csv('stepsy-students', [t('name'), t('code'), t('group'), t('level'), t('progress')], list.map(function (s) {
            return [s.full_name, s.person_code, groupName(s.group_id), s.level, (s.progress || 0) + '%'];
          }));
          break;
        }
        csv('stepsy-students', [t('name'), t('code'), t('email'), t('phone'), t('group'), t('course'), t('level_in_course'), t('level'), t('progress'), t('payment')], list.map(function (s) {
          return [s.full_name, s.person_code, s.email, s.phone, groupName(s.group_id), courseName(courseOf(s.level)), (Number(s.level) || 0) + '/12', s.level, (s.progress || 0) + '%', payLabel(s.id)];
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
      if (ST.view === 'students' && ['course', 'level', 'group', 'pay', 'showInactive'].indexOf(key) >= 0) {
        if (key === 'course' && ST.f.course && ST.f.level && courseOf(ST.f.level) !== ST.f.course) ST.f.level = '';
        saveStudentFilters();
      }
      render();
      return;
    }
    var sel = e.target.closest('[data-do]');
    if (!sel) return;
    var d = sel.getAttribute('data-do'), id = sel.getAttribute('data-id') || '';
    if (d === 'signup-status') {
      if (MOCK) { var s = ST.signups.filter(function (y) { return y.id === id; })[0]; if (s) s.status = sel.value; toast(t('saved')); render(); return; }
      W(sb.from('signup_requests').update({ status: sel.value }).eq('id', id), t('saved'));
    } else if (d === 'uperm-toggle') {
      /* these three read `sel`, the element the event came from. They read `el`, which in this
         scope is the DOM helper function, so every one of them threw before it could save. */
      var puid = sel.getAttribute('data-id') || '';
      var pon = !!sel.checked;
      if (readOnly() && puid === ((ST.me && ST.me.id) || '')) { sel.checked = !pon; toast(t('no_perm'), true); return; }
      setPersonal(puid, pon);
    } else if (d === 'fperm-toggle') {
      var fuid = sel.getAttribute('data-id') || '';
      var fon = !!sel.checked;
      if (readOnly() && fuid === ((ST.me && ST.me.id) || '')) { sel.checked = !fon; toast(t('no_perm'), true); return; }
      setFinance(fuid, fon);
    } else if (d === 'lperm-toggle') {
      var luid = sel.getAttribute('data-id') || '';
      var lon = !!sel.checked;
      if (readOnly() && luid === ((ST.me && ST.me.id) || '')) { sel.checked = !lon; toast(t('no_perm'), true); return; }
      setLeave(luid, lon);
    } else if (d === 'team-set-role') {
      if (!sel.value) return;
      setAccountRole(id, sel.value);
    } else if (d === 'team-add-role') {
      if (!sel.value) return;
      addRole(id, sel.value);
    } else if (d === 'perm-toggle') {
      setPerm(sel.getAttribute('data-role'), sel.getAttribute('data-perm'), sel.checked);
    } else if (d === 'acct-perm') {
      setUserPerm(sel.getAttribute('data-id') || '', sel.getAttribute('data-perm') || '', !!sel.checked);
    }
  }

  /* ---------------- actions ---------------- */
  /* restoring a deleted sign-up: clear the delete stamp so the row is live again, then move it
     between the two lists from the write's own answer rather than from a guess */
  /* deleting a leave request: same shape as a sign-up. The server checks leave.approve and the
     reason, the row leaves the list and waits in the Deleted basket with why, who and when. */
  function deleteLeaveModal(id) {
    var lv = (ST.leaves || []).filter(function (y) { return y.id === id; })[0];
    if (!lv) return;
    var tch = (ST.teachers || []).filter(function (y) { return y.id === lv.teacher_id; })[0] || {};
    openModal(t('del_leave_t'), t('del_leave_q'),
      '<p class="ad-hint" style="margin:0 0 10px">' + esc(t('del_leave_hint', { n: dn(tch) || '' })) + '</p>' +
      field(t('del_reason'), '<textarea id="delReason" rows="3" maxlength="300" dir="auto"></textarea>', t('del_reason_hint')),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn danger" type="button" id="delLeaveGo">' + esc(t('del_leave_t')) + '</button>');
    var go = document.getElementById('delLeaveGo');
    if (go) go.addEventListener('click', function () { deleteLeave(id, go); });
  }
  function deleteLeave(id, btn) {
    var box = document.getElementById('delReason');
    var reason = String((box && box.value) || '').trim();
    if (reason.length < 3) {
      toast(t('del_reason_short'), true);
      if (box) { try { box.focus(); } catch (e) {} }
      return;
    }
    if (btn) btn.disabled = true;
    sb.rpc('admin_delete_leave', { p_id: id, p_reason: reason, p_hard: false }).then(function (r) {
      if (r.error || r.data !== 1) {
        if (btn) btn.disabled = false;
        toast(t('del_leave_fail') + (r.error && r.error.message ? ' — ' + r.error.message : ''), true);
        return;
      }
      var row = (ST.leaves || []).filter(function (y) { return y.id === id; })[0] || {};
      row.deleted_at = new Date().toISOString();
      row.deleted_by = (ST.me && ST.me.id) || null;
      row.deleted_reason = reason;
      ST.leaves = (ST.leaves || []).filter(function (y) { return y.id !== id; });
      ST.leavesDeleted = [row].concat(ST.leavesDeleted || []);
      /* the basket state is authoritative from here: mark both halves loaded so opening
         المحذوفة straight after a delete renders the rows instead of the loading placeholder
         while the count in the tab label is already populated */
      ST.lvDelLoaded = true;
      ST.delLoaded = true;
      if (btn) btn.disabled = false;
      closeModal();
      toast(t('del_leave_done'));
      render();
    });
  }
  /* removing requests for good. Nothing here is recoverable, so the confirmation says so and
     the count it is about to remove is on the button. */
  function purgeDeleted() {
    var sel = ST.delSel || {};
    var keys = Object.keys(sel);
    if (!keys.length) return;
    var signIds = [], leaveIds = [];
    keys.forEach(function (k) {
      var parts = k.split(':');
      if (parts[0] === 'leave') leaveIds.push(parts.slice(1).join(':'));
      else signIds.push(parts.slice(1).join(':'));
    });
    var n = signIds.length + leaveIds.length;
    openModal(t('purge_t'), t('purge_q'),
      '<p class="ad-hint" style="margin:0">' + esc(t('purge_warn', { c: cnt(n, 'reqs') })) + '</p>',
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn danger" type="button" id="purgeGo">' + esc(t('purge_go')) + '</button>');
    var go = document.getElementById('purgeGo');
    if (!go) return;
    go.addEventListener('click', function () {
      go.disabled = true;
      var jobs = [];
      signIds.forEach(function (id) { jobs.push({ kind: 'signup', id: id, p: sb.rpc('admin_delete_signup', { p_id: id, p_reason: 'حذف نهائي من سلة المحذوفات', p_hard: true }) }); });
      leaveIds.forEach(function (id) { jobs.push({ kind: 'leave', id: id, p: sb.rpc('admin_delete_leave', { p_id: id, p_reason: 'حذف نهائي من سلة المحذوفات', p_hard: true }) }); });
      Promise.all(jobs.map(function (j) { return j.p; })).then(function (rs) {
        /* only a row the server says it removed leaves the basket. A refusal (the owner-only
           rule, for instance) keeps the row where it is and says why. */
        var done = [], why = '';
        rs.forEach(function (r, i) {
          if (r && !r.error && r.data === 1) done.push(jobs[i]);
          else if (!why && r && r.error && r.error.message) why = r.error.message;
        });
        done.forEach(function (j) {
          if (j.kind === 'signup') ST.signupsDeleted = (ST.signupsDeleted || []).filter(function (x) { return x.id !== j.id; });
          else ST.leavesDeleted = (ST.leavesDeleted || []).filter(function (x) { return x.id !== j.id; });
          delete ST.delSel[j.kind + ':' + j.id];
        });
        closeModal();
        if (done.length === jobs.length) toast(t('purge_done', { n: done.length }));
        else toast(t('purge_part', { ok: done.length, n: jobs.length }) + (why ? ' — ' + why : ''), true);
        render();
      });
    });
  }
  function restoreSignup(id) {
    if (!id) return;
    /* the table refuses direct writes ("use admin_delete_signup to delete a sign-up"), so the
       restore goes through the server function that clears the stamp and logs signup_restored */
    sb.rpc('admin_signup_restore', { p_id: id }).then(function (r) {
      if (r && r.error) { toast(t('restore_fail'), true); return; }
      var got = { deleted_at: null };
      var row = (ST.signupsDeleted || []).filter(function (x) { return x.id === id; })[0];
      ST.signupsDeleted = (ST.signupsDeleted || []).filter(function (x) { return x.id !== id; });
      if (row) { row.deleted_at = null; row.deleted_by = null; row.deleted_reason = null; ST.signups = [row].concat(ST.signups || []); }
      toast(t('restored'));
      render();
    });
  }

  /* teacher leave: the decision goes to the row the teacher can see, then the table repaints
     from the write's own answer so the words on screen are never a guess */
  function setLeaveStatus(id, v) {
    if (!id || (v !== 'done' && v !== 'rejected')) return;
    sb.from('teacher_leave').update({ status: v }).eq('id', id).select('id,status').then(function (r) {
      if (r && r.error) { toast(t('leave_fail'), true); return; }
      var got = (r && r.data && r.data[0]) || null;
      if (!got) { toast(t('leave_fail'), true); return; }
      (ST.leaves || []).forEach(function (x) { if (x.id === got.id) x.status = got.status; });
      toast(t('leave_set'));
      render();
    });
  }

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
  /* deleting a sign-up: the server decides, the page only reports what came back.
     admin_delete_signup checks the permission and the reason, returns how many rows it hit,
     and the audit trigger writes who deleted what and why. */
  function deleteSignupModal(id) {
    var s = (ST.signups || []).filter(function (y) { return y.id === id; })[0];
    if (!s) return;
    openModal(t('del_signup_t'), t('del_signup_q'),
      '<p class="ad-hint" style="margin:0 0 10px">' + esc(t('del_signup_hint', { n: s.name || '' })) + '</p>' +
      field(t('del_reason'), '<textarea id="delReason" rows="3" maxlength="300" dir="auto"></textarea>', t('del_reason_hint')),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn danger" type="button" id="delSignupGo">' + esc(t('del_signup_t')) + '</button>');
    var go = document.getElementById('delSignupGo');
    if (go) go.addEventListener('click', function () { deleteSignup(id, go); });
  }
  function deleteSignup(id, btn) {
    var box = document.getElementById('delReason');
    var reason = String((box && box.value) || '').trim();
    if (reason.length < 3) {
      toast(t('del_reason_short'), true);
      if (box) { try { box.focus(); } catch (e) {} }
      return;
    }
    if (MOCK) {
      var mk = (ST.signups || []).filter(function (y) { return y.id === id; })[0] || {};
      mk.deleted_at = new Date().toISOString(); mk.deleted_reason = reason;
      ST.signups = (ST.signups || []).filter(function (y) { return y.id !== id; });
      ST.signupsDeleted = [mk].concat(ST.signupsDeleted || []);
      closeModal(); toast(t('del_signup_done')); render(); return;
    }
    if (btn) btn.disabled = true;
    /* soft delete: the row leaves the list and the counters, and stays saved with the reason,
       the actor and the time in the audit log. The hard path exists in the function for the
       owner only and is never called from here. */
    sb.rpc('admin_delete_signup', { p_id: id, p_reason: reason, p_hard: false }).then(function (r) {
      /* one row back means it really happened; anything else is a failure, not a success */
      if (r.error || r.data !== 1) {
        if (btn) btn.disabled = false;
        toast(t('del_signup_fail') + (r.error && r.error.message ? ' — ' + r.error.message : ''), true);
        return;
      }
      /* a soft delete keeps the row: what proves it worked is the delete stamp coming back,
         not the row disappearing. Then the row moves to the Deleted tab with who/when/why. */
      sb.from('signup_requests').select('id,deleted_at').eq('id', id).then(function (chk) {
        var got = (!chk.error && chk.data && chk.data[0]) || null;
        var ok = !!got && !!got.deleted_at;
        if (btn) btn.disabled = false;
        if (!ok) { toast(t('del_signup_fail'), true); return; }
        var row = (ST.signups || []).filter(function (y) { return y.id === id; })[0] || {};
        row.deleted_at = got.deleted_at;
        row.deleted_by = (ST.me && ST.me.id) || null;
        row.deleted_reason = reason;
        ST.signups = (ST.signups || []).filter(function (y) { return y.id !== id; });
        ST.signupsDeleted = [row].concat(ST.signupsDeleted || []);
        /* same as the leave half: the basket is up to date, so it must not fall back to the
           loading placeholder when it is opened immediately after this delete */
        ST.delLoaded = true;
        ST.lvDelLoaded = true;
        closeModal();
        toast(t('del_signup_done'));
        render();
      }, function () {
        if (btn) btn.disabled = false;
        toast(t('del_signup_fail'), true);
      });
    }, function () {
      if (btn) btn.disabled = false;
      toast(t('del_signup_fail'), true);
    });
  }
  /* replay the sheet copy for the signups the sheet never received (see /api/signup-resync):
     the row is already the record, so this only retries the copy and reports what happened */
  /* the owner's chip colour: one settings row, applied at once on this page and read by every
     portal on its next load (see chip-accent.v1.js) */
  function setChipAccent(v) {
    if (v !== 'blue' && v !== 'purple') return;
    sb.from('settings').upsert({ key: 'chip_accent', value: v }).then(function (r) {
      if (r && r.error) { toast(ht('مش قادر أحفظ اللون دلوقتي', 'Could not save the colour right now')); return; }
      if (window.__chipAccent) window.__chipAccent(v);
      toast(t('saved'));
      render();
    });
  }

  function resyncSheet() {
    sb.auth.getSession().then(function (r) {
      var s2 = r && r.data && r.data.session;
      var tok = s2 ? s2.access_token : null;
      if (!tok) { toast(ht('الجلسة انتهت، سجّل دخول تاني', 'Session expired, sign in again')); return; }
      fetch('/api/signup-resync', { method: 'POST', headers: { Authorization: 'Bearer ' + tok } })
        .then(function (res) { return res.json(); })
        .then(function (j) {
          if (!j || !j.ok) { toast(ht('المزامنة مش متاحة دلوقتي', 'Re-sync is not available right now')); return; }
          toast(ht('اتزامن ' + j.synced + ' من ' + j.tried, 'Synced ' + j.synced + ' of ' + j.tried));
          if (window.__adReload) window.__adReload();
        })
        .catch(function () { toast(ht('المزامنة فشلت، جرّب تاني', 'Re-sync failed, try again')); });
    });
  }

  function copySignupEmail(id) {
    var s = (ST.signups || []).filter(function (y) { return y.id === id; })[0];
    var mail = s && s.email ? String(s.email) : '';
    if (!mail) return;
    var done = function () { toast(t('email_copied')); };
    var fallback = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = mail; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.top = '-100px'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var okc = document.execCommand('copy');
        document.body.removeChild(ta);
        if (okc) done(); else toast(t('error'), true);
      } catch (e) { toast(t('error'), true); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(mail).then(done, fallback);
    } else fallback();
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
    var ids = groupIds(id);
    if (MOCK) {
      ST.requests.forEach(function (y) { if (ids.indexOf(y.id) >= 0) y.status = status; });
      toast(t('saved')); render(); return;
    }
    var at = new Date().toISOString();
    var me = (ST.me && ST.me.id) || null;
    /* one write for the whole merged row: every identical open request behind it goes together,
       and the row is taken back from the write itself (a second read can still return the old status) */
    return sb.from('requests').update({ status: status, handled_by: me, handled_at: at })
      .in('id', ids).select('id,status,handled_at').then(function (res) {
        if (res && res.error) { console.error(res.error); toast(t('error'), true); return; }
        var fresh = {};
        ((res && res.data) || []).forEach(function (f) { fresh[f.id] = f; });
        ids.forEach(function (rid) {
          var row = ST.requests.filter(function (y) { return y.id === rid; })[0];
          if (!row) return;
          var f = fresh[rid] || {};
          row.status = f.status || status;
          row.handled_at = f.handled_at || at;
          if (status === 'done' && row.type === 'name_change') applyNameChange(row);
        });
        toast(t('saved')); closePanel(); render();
      }, function (e) { console.error(e); toast(t('error'), true); });
  }
  /* A zero-amount row (a trial lesson, a waived fee) has nothing to mark as paid.
     Show the button locked instead of letting a click write a paid status onto 0. */
  function noAmount(v) { return !(Number(v || 0) > 0); }
  function confirmPay(id) {
    if (MOCK) { var p = ST.payments.filter(function (y) { return y.id === id; })[0]; if (p) p.status = 'paid'; toast(t('saved')); render(); return; }
    sb.rpc('admin_confirm_payment', { p_payment_id: id }).then(function (r) {
      if (r.error) { toast(t('error'), true); return; }
      toast(t('saved')); refresh();
    });
  }
  /* The local calendar day, not the UTC one. toISOString() moves the date back a day in
     Cairo between midnight and 02:00, which stamped a confirmed payment with yesterday. */
  function ymdLocal(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function markPaid(id) {
    var p0 = ST.payments.filter(function (y) { return y.id === id; })[0];
    if (p0 && noAmount(p0.amount)) { toast(t('mark_paid_zero'), true); return; }
    var today = ymdLocal();
    if (MOCK) { var p = ST.payments.filter(function (y) { return y.id === id; })[0]; if (p) { p.status = 'paid'; p.paid_on = today; } toast(t('saved')); render(); return; }
    W(sb.from('payments').update({ status: 'paid', paid_on: today }).eq('id', id), t('saved'), function () { refresh(); });
  }
  /* the same one-tap from the owes list: every unpaid row that student has this month */
  function markPaidStudent(sid) {
    var today = ymdLocal();
    var curM = today.slice(0, 7);
    var ids = ST.payments.filter(function (p) {
      return p.student_id === sid && (p.status === 'due' || p.status === 'partial') && String(p.period || '').indexOf(curM) === 0 && !noAmount(p.amount);
    }).map(function (p) { return p.id; });
    if (!ids.length) { toast(t('mark_paid_zero'), true); return; }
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
  /* payment methods are stored as codes; the screens show what people call them */
  function methodLabel(m) {
    var k = String(m || '');
    var M = {
      cash: ['كاش', 'Cash'],
      instapay: ['InstaPay', 'InstaPay'],
      vodafone: ['فودافون كاش', 'Vodafone Cash'],
      vodafone_cash: ['فودافون كاش', 'Vodafone Cash'],
      bank: ['تحويل بنكي', 'Bank transfer']
    }[k];
    if (M) return lang() === 'ar' ? M[0] : M[1];
    return k ? k.replace(/_/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); }) : '';
  }
  /* the month a payment belongs to is stored as YYYY-MM; the screen shows a month, not that key */
  function payWhenDate(p) { return p.paid_on ? fmtDate(p.paid_on) : (p.due_on ? fmtDate(p.due_on) : ''); }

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
    /* one door for receipts: the file gateway writes to R2 and decides permission from the caller's
       own token. The old path wrote straight into the Supabase bucket, which is now closed to
       everything but images and PDF and no longer where new receipts belong. */
    sb.auth.getSession().then(function (se) {
      var tok = se && se.data && se.data.session && se.data.session.access_token;
      if (!tok) { toast(t('error'), true); return; }
      var fd = new FormData();
      fd.append('bucket', 'receipts');
      fd.append('path', path);
      fd.append('file', file, file.name || ('receipt.' + ext));
      fetch('/api/files', { method: 'POST', headers: { Authorization: 'Bearer ' + tok }, body: fd })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j || {} }; }, function () { return { ok: r.ok, j: {} }; }); })
        .then(function (x) {
          if (!x.ok) { console.error(x.j); toast(t('error'), true); return; }
          sb.from('payments').update({ receipt_path: path, storage: 'r2' }).eq('id', p.id).select('id,receipt_path').then(function (r) {
            if (r.error) { console.error(r.error); toast(t('error'), true); return; }
            p.receipt_path = (r.data && r.data[0] && r.data[0].receipt_path) || path;
            toast(t('receipt_saved')); render();
          });
        }, function (e) { console.error(e); toast(t('error'), true); });
    });
  }

  function openReceipt(id) {
    var p = ST.payments.filter(function (y) { return y.id === id; })[0];
    if (!p || !p.receipt_path) { toast(t('no_data'), true); return; }
    if (MOCK) { toast(lang() === 'ar' ? 'هيفتح صورة الإيصال من التخزين' : 'Opens the receipt from storage'); return; }
    /* the gateway answers for R2 objects and for the few receipts still sitting in the old bucket,
       and it checks permission with this session's own token */
    sb.auth.getSession().then(function (se) {
      var tok = se && se.data && se.data.session && se.data.session.access_token;
      if (!tok) { toast(t('error'), true); return; }
      fetch('/api/files?b=receipts&p=' + encodeURIComponent(p.receipt_path), { headers: { Authorization: 'Bearer ' + tok } })
        .then(function (r) {
          if (!r.ok) { toast(t('error'), true); return null; }
          return r.blob();
        })
        .then(function (blob) {
          if (!blob) return;
          var url = URL.createObjectURL(blob);
          window.open(url, '_blank', 'noopener');
          setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
        }, function (e) { console.error(e); toast(t('error'), true); });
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
      paid_on: null
    };
    /* the field reads day/month/year; what goes to the server is still the ISO date */
    var paidTxt = ((document.getElementById('npPaidOn') || {}).value || '').trim();
    if (paidTxt) {
      var pISO = DMY.parse(paidTxt);
      if (!pISO.ok) { toast(t('err'), true); return; }
      payload.paid_on = pISO.iso;
    }
    if (!payload.student_id) { toast(t('error'), true); return; }
    if (MOCK) {
      ST.payments.unshift({ id: 'mock-' + Date.now(), student_id: payload.student_id, period: payload.period, status: payload.status, amount: payload.amount, method: payload.method, paid_on: payload.paid_on, created_at: new Date().toISOString() });
      toast(t('pay_recorded')); closeModal(); render(); return;
    }
    var pbtn = document.querySelector('[data-do="create-pay"]');
    if (!submitOnce('pay', pbtn)) return;
    sb.rpc('admin_record_payment', {
      p_student: payload.student_id, p_period: payload.period, p_amount: payload.amount,
      p_method: payload.method, p_status: payload.status, p_paid_on: payload.paid_on
    }).then(function (r) {
      submitDone('pay', pbtn);
      if (r.error) { console.error(r.error); toast(t('error'), true); return; }
      toast(t('pay_recorded')); closeModal(); refresh();
    }, function (e) { submitDone('pay', pbtn); console.error(e); toast(t('error'), true); });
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
    var abtn = document.querySelector('[data-do="create-ann"]');
    if (!submitOnce('ann', abtn)) return;
    sb.from('announcements').insert(row).then(function (r) {
      submitDone('ann', abtn);
      if (r && r.error) { console.error(r.error); toast(t('error'), true); return; }
      toast(t('ann_published')); closeModal(); refresh();
    }, function (e) { submitDone('ann', abtn); console.error(e); toast(t('error'), true); });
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
    /* the add button is locked while the phone does not fit the chosen country, but the save
       refuses the same number on its own too, so a forced or stale button cannot create an account */
    if (!phOk(isT ? 'ntPhone' : 'nsPhone')) { window.__creatingUser = false; return; }
    var payload = {
      role: role,
      full_name: (document.getElementById(isT ? 'ntName' : 'nsName') || {}).value || '',
      name_en: isT ? null : (((document.getElementById('nsNameEn') || {}).value || '').trim() || null),
      email: (document.getElementById(isT ? 'ntEmail' : 'nsEmail') || {}).value || '',
      phone: isT ? phVal('ntPhone') : nsPhoneValue(),
      password: (document.getElementById(isT ? 'ntPass' : 'nsPass') || {}).value || '',
      group_id: isT ? null : ((document.getElementById('nsGroup') || {}).value || null),
      admin_role: null
    };
    if (!payload.full_name || !payload.email || !payload.password) { toast(t('error'), true); window.__creatingUser = false; return; }
    /* a teacher is created with the way they are paid and the rate that way uses. Only the rate
       for the chosen mode is required: a per-session teacher has no hourly rate yet, and the
       other way round. */
    var tMode = 'per_session', tRate = 0, tHourly = null;
    if (isT) {
      tMode = (document.getElementById('ntMode') || {}).value || 'per_session';
      var rateRaw = String((document.getElementById('ntRate') || {}).value || '').trim();
      var hourlyRaw = String((document.getElementById('ntHourly') || {}).value || '').trim();
      if (tMode === 'per_session') {
        if (rateRaw === '' || !isFinite(Number(rateRaw)) || Number(rateRaw) <= 0) { toast(ht('اكتب سعر الحصة', 'Enter the rate per session'), true); window.__creatingUser = false; return; }
        tRate = Number(rateRaw);
      } else if (tMode === 'hourly') {
        if (hourlyRaw === '' || !isFinite(Number(hourlyRaw)) || Number(hourlyRaw) <= 0) { toast(ht('اكتب سعر الساعة', 'Enter the hourly rate'), true); window.__creatingUser = false; return; }
        tHourly = Number(hourlyRaw);
        tRate = rateRaw === '' ? 0 : Number(rateRaw);
      } else {
        tRate = rateRaw === '' ? 0 : Number(rateRaw);
        tHourly = hourlyRaw === '' ? null : Number(hourlyRaw);
      }
    }
    /* a student is added with their attendance type and their own fee, and neither is optional:
       the save refuses an empty fee instead of writing a zero nobody chose */
    var nsType = '', nsLevelNum = 1, nsPriceNum = 0, nsTeacher = null, nsDays = [], nsStart = null, nsDur = null;
    if (!isT) {
      nsType = (document.getElementById('nsType') || {}).value || '';
      nsLevelNum = Number((document.getElementById('nsLevel') || {}).value || 1) || 1;
      var priceRaw = String((document.getElementById('nsPrice') || {}).value || '').trim().replace(/[^\d.]/g, '');
      if (!nsType) { toast(ht('اختار نوع الحضور: مجموعة أو خاصة', 'Pick the attendance type: group or private'), true); window.__creatingUser = false; return; }
      if (nsType === 'group' && !payload.group_id) { toast(ht('اختار المجموعة', 'Pick the group'), true); window.__creatingUser = false; return; }
      if (priceRaw === '') { toast(ht('اكتب رسوم المستوى الأول', 'Enter the level fee first'), true); window.__creatingUser = false; return; }
      nsPriceNum = Number(priceRaw);
      if (!isFinite(nsPriceNum) || nsPriceNum <= 0) { toast(ht('رسوم غير صحيحة', 'Invalid fee'), true); window.__creatingUser = false; return; }
      if (nsType === 'private') {
        payload.group_id = null;
        /* a private group is created whole: teacher and schedule are asked for here and go into
           the one call that makes the group, so nothing is left to finish later */
        nsTeacher = (document.getElementById('nsTeacher') || {}).value || null;
        nsDays = dayRead('ns');
        nsStart = timeRead('ns');
        nsDur = durRead('ns');
        if (!nsTeacher) { toast(ht('اختار مدرس المجموعة الخاصة', 'Pick the private group teacher'), true); window.__creatingUser = false; return; }
        if (!nsDays.length) { toast(ht('اختار أيام الحضور', 'Pick the attendance days'), true); window.__creatingUser = false; return; }
        if (!nsStart) { toast(ht('حدد وقت بداية الحصة', 'Set the session start time'), true); window.__creatingUser = false; return; }
        if (nsDur == null) { toast(ht('المدة لازم تكون رقم من ١٥ لـ٢٤٠ دقيقة', 'Session length must be a number from 15 to 240 minutes'), true); window.__creatingUser = false; return; }
      }
    }

    /* after the account exists: the group side first, then the fee. A private student gets their
       own group created with them in one server call, so a half-failure cannot leave an orphan. */
    function afterStudentCreated(uid, done) {
      var step1 = (nsType === 'private')
        ? sb.rpc('admin_create_private_group', { p_student: uid, p_name: payload.full_name, p_level: nsLevelNum, p_level_no: nsLevelNum, p_teacher: nsTeacher, p_days: nsDays, p_start: nsStart, p_dur: nsDur })
        : sb.rpc('admin_update_student', { uid: uid, p_level: nsLevelNum, p_group: payload.group_id });
      step1.then(function (r1) {
        if (r1 && r1.error) {
          var m1 = String(r1.error.message || r1.error.code || '');
          var why = m1 === 'name_taken' ? ht('فيه مجموعة خاصة بالاسم ده ومعاها طالب بالفعل', 'a private group with that name already holds a student') : m1;
          toast(ht('اتعمل الحساب بس المجموعة ما اتظبطتش', 'Account created, but the group step failed') + (why ? ': ' + why : ''), true);
          done(); return;
        }
        sb.rpc('admin_create_student_price', { p_student: uid, p_level: nsLevelNum, p_amount: nsPriceNum, p_note: '' }).then(function (r2) {
          if (r2 && r2.error) {
            toast(ht('اتعمل الحساب بس الرسوم ما اتسجلتش', 'Account created, but the fee was not saved') + ': ' + String(r2.error.message || r2.error.code || ''), true);
          } else if (r2 && r2.data && r2.data.written === false) {
            toast(ht('فيه رسوم مسجلة للمستوى ده بالفعل، سيبتها زي ما هي', 'A fee already exists for this level, so it was left as it is'), true);
          } else { toast(t('saved')); }
          done();
        }, function () { toast(ht('اتعمل الحساب بس الرسوم ما اتسجلتش', 'Account created, but the fee was not saved'), true); done(); });
      }, function () { toast(ht('اتعمل الحساب بس المجموعة ما اتظبطتش', 'Account created, but the group step failed'), true); done(); });
    }
    function uidByEmail(email, cb) {
      sb.from('profiles').select('id').eq('email', email).limit(1).then(function (r) {
        var row = (r && r.data && r.data[0]) || null;
        cb(row ? row.id : null);
      }, function () { cb(null); });
    }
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
        afterStudentCreated(uid, function () {
          sb.from('profiles').update({ full_name: payload.full_name, phone: payload.phone, name_en: payload.name_en }).eq('id', uid).then(function () {
            closeModal(); refresh();
          }, function () { closeModal(); refresh(); });
        });
      });
      return;
    }
    createAccount(payload).then(function (res) {
      if (!res.ok) { console.error(res.body); toast(t('error'), true); return; }
      var body = res.body || {};
      if (isT) {
        var tfinish = function () { closeModal(); refresh(); };
        var setPay = function (tid) {
          sb.rpc('admin_set_teacher_rate', { p_teacher_id: tid, p_rate: tRate }).then(function (r1) {
            if (r1 && r1.error) { toast(ht('اتعمل الحساب بس السعر ما اتسجلش', 'Account created, but the rate was not saved') + ': ' + String(r1.error.message || ''), true); tfinish(); return; }
            sb.rpc('admin_set_teacher_pay', { p_teacher_id: tid, p_mode: tMode, p_hourly: tHourly }).then(function (r2) {
              if (r2 && r2.error) { toast(ht('اتسجل السعر بس طريقة الحساب ما اتسجلتش', 'The rate saved, but the pay mode did not') + ': ' + String(r2.error.message || ''), true); tfinish(); return; }
              toast(t('saved')); tfinish();
            }, function () { toast(ht('اتسجل السعر بس طريقة الحساب ما اتسجلتش', 'The rate saved, but the pay mode did not'), true); tfinish(); });
          }, function () { toast(ht('اتعمل الحساب بس السعر ما اتسجلش', 'Account created, but the rate was not saved'), true); tfinish(); });
        };
        var tid = body.user_id || body.id || body.uid || null;
        if (tid) { setPay(tid); return; }
        uidByEmail(payload.email, function (u) { if (u) setPay(u); else { toast(ht('اتعمل الحساب بس السعر ما اتسجلش', 'Account created, but the rate was not saved'), true); tfinish(); } });
        return;
      }
      var uid = body.user_id || body.id || body.uid || null;
      if (uid) { afterStudentCreated(uid, function () { closeModal(); refresh(); }); return; }
      uidByEmail(payload.email, function (u) {
        if (u) { afterStudentCreated(u, function () { closeModal(); refresh(); }); return; }
        toast(t('saved')); closeModal(); refresh();
      });
    });
  }
  /* one add makes one row: a double tap, a re-bound handler or a slow reply used to be able to
     send the same insert more than once. The button is disabled and a flag is held until the
     server answers, whatever the answer is. */
  var SUBMITTING = {};
  function submitOnce(key, btn) {
    if (SUBMITTING[key]) return false;
    SUBMITTING[key] = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    return true;
  }
  function submitDone(key, btn) {
    SUBMITTING[key] = false;
    if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
  }
  /* deleting a group is a soft delete with a reason: the row keeps who, when and why, the
     students are detached and stay in the register, and the screen says so before it happens */
  /* an extra session is deliberately outside the level's 8: it is stamped is_extra, the
     generator ignores it when it counts the level, and it is allowed even after the 8 */
  function extraSessionModal(id) {
    var g = (ST.groups || []).filter(function (x) { return x.id === id; })[0] || {};
    openModal(t('g_extra'), '',
      '<p class="ad-hint" style="margin:0 0 10px">' + esc(t('g_extra_hint')) + '</p>' +
      field(t('g_extra_date'), '<input id="gxDate" type="text" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="dd/mm/yyyy" data-dp>') +
      field(t('g_extra_time'), '<input id="gxTime" type="time" dir="ltr" value="18:00">') +
      /* only an extra session can carry its own length; a normal one keeps the group's */
      durField('gx', g.duration_min),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn" type="button" data-do="group-extra-go" data-id="' + esc(id) + '">' + esc(t('g_extra')) + '</button>');
  }
  function addExtraGo(id) {
    var dtxt = ((document.getElementById('gxDate') || {}).value || '').trim();
    var tval = ((document.getElementById('gxTime') || {}).value || '').trim();
    var p = dtxt ? DMY.parse(dtxt) : { ok: false };
    if (!p.ok || !tval) { toast(t('err'), true); return; }
    var gxDur = durRead('gx');
    if (gxDur == null) { toast(ht('المدة لازم تكون رقم من ١٥ لـ٢٤٠ دقيقة', 'The length must be a number from 15 to 240 minutes'), true); return; }
    var btn = document.querySelector('[data-do="group-extra-go"]');
    if (!submitOnce('groupx', btn)) return;
    sb.rpc('admin_add_extra_session', { p_group_id: id, p_date: p.iso, p_time: tval, p_duration_min: gxDur }).then(function (r) {
      submitDone('groupx', btn);
      if (r && r.error) { toast(r.error.message || t('error'), true); return; }
      closeModal(); toast(t('g_extra_ok')); refresh();
    }, function (e) { submitDone('groupx', btn); console.error(e); toast(t('error'), true); });
  }
  /* the bootstrap leaves soft-deleted students out on purpose, so the «المحذوفة» tab asks for
     them itself, on demand, and only when it is opened */
  function loadDeletedStudents() {
    sb.from('profiles').select('id,full_name,name_en,person_code,email,deleted_at,deleted_reason,deleted_by')
      .eq('role', 'student').not('deleted_at', 'is', null)
      .then(function (r) {
        ST.studentsDeleted = (r && r.data) || [];
        try { render(); } catch (e) {}
      }, function () { ST.studentsDeleted = ST.studentsDeleted || []; });
  }
  function deleteStudentModal(id) {
    var s = studentById(id);
    if (!s) return;
    openModal(ht('حذف الطالب', 'Delete student'), '',
      '<p class="ad-hint" style="margin:0 0 10px">' + esc(ht('الطالب هيختفي من كل القوايم والعدّادات ومش هيقدر يدخل البوابة. البيانات بتفضل محفوظة وممكن ترجّعه من تاب «المحذوفة».', 'The student leaves every list and counter and cannot sign in. The row is kept and can be restored from the «Deleted» tab.')) + '</p>' +
      field(ht('سبب الحذف', 'Reason'), '<input id="sdReason" maxlength="200">'),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn danger" type="button" data-do="student-del-go" data-id="' + esc(id) + '">' + esc(ht('حذف الطالب', 'Delete student')) + '</button>');
  }
  function deleteStudentGo(id) {
    var rs = ((document.getElementById('sdReason') || {}).value || '').trim();
    if (rs.length < 3) { toast(ht('اكتب سبب الحذف (٣ حروف على الأقل)', 'Write a reason (3+ characters)'), true); return; }
    var btn = document.querySelector('[data-do="student-del-go"]');
    if (!submitOnce('studentdel', btn)) return;
    sb.rpc('admin_delete_student', { p_id: id, p_reason: rs }).then(function (r) {
      submitDone('studentdel', btn);
      if (r && r.error) { console.error(r.error); toast(r.error.message || t('error'), true); return; }
      closeModal(); closePanel(); toast(ht('الطالب اتحذف', 'Student deleted')); refresh();
    }, function (e) { submitDone('studentdel', btn); console.error(e); toast(t('error'), true); });
  }
  function restoreStudent(id) {
    var btn = document.querySelector('[data-do="student-restore"][data-id="' + id + '"]');
    if (!submitOnce('studentrestore', btn)) return;
    sb.rpc('admin_restore_student', { p_id: id }).then(function (r) {
      submitDone('studentrestore', btn);
      if (r && r.error) { console.error(r.error); toast(t('error'), true); return; }
      if (r && r.data && r.data !== null) { toast(String(r.data), true); return; }
      toast(ht('الطالب رجع', 'Student restored')); loadDeletedStudents(); refresh();
    }, function (e) { submitDone('studentrestore', btn); console.error(e); toast(t('error'), true); });
  }
  function deleteGroupModal(id) {
    var g = ST.groups.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    var n = ST.students.filter(function (s) { return s.group_id === id && s.active !== false; }).length;
    openModal(t('g_delete'), '',
      '<p class="ad-hint" style="margin:0 0 10px">' + esc(t('g_delete_warn', { c: gDelWho(n) })) + '</p>' +
      field(t('g_reason'), '<input id="gdReason" maxlength="200">'),
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('cancel')) + '</button>' +
      '<button class="ad-btn danger" type="button" data-do="group-del-go" data-id="' + esc(id) + '">' + esc(t('g_delete')) + '</button>');
  }
  function deleteGroupGo(id) {
    var rs = ((document.getElementById('gdReason') || {}).value || '').trim();
    if (rs.length < 3) { toast(t('g_reason_short'), true); return; }
    var btn = document.querySelector('[data-do="group-del-go"]');
    if (!submitOnce('groupdel', btn)) return;
    sb.rpc('admin_delete_group', { p_id: id, p_reason: rs }).then(function (r) {
      submitDone('groupdel', btn);
      if (r && r.error) { console.error(r.error); toast(t('error'), true); return; }
      closeModal(); closePanel(); toast(t('g_deleted_ok')); GDEL_TAB = 'live'; refresh();
    }, function (e) { submitDone('groupdel', btn); console.error(e); toast(t('error'), true); });
  }
  function restoreGroup(id) {
    var btn = document.querySelector('[data-do="group-restore"][data-id="' + id + '"]');
    if (!submitOnce('grouprestore', btn)) return;
    sb.rpc('admin_group_restore', { p_id: id }).then(function (r) {
      submitDone('grouprestore', btn);
      if (r && r.error) { console.error(r.error); toast(t('error'), true); return; }
      toast(t('g_restored')); refresh();
    }, function (e) { submitDone('grouprestore', btn); console.error(e); toast(t('error'), true); });
  }
  function purgeGroupAsk(id) {
    ask(t('g_purge_q'), t('g_purge'), function () {
      sb.rpc('admin_delete_group', { p_id: id, p_reason: 'حذف نهائي من قائمة المحذوفة', p_hard: true }).then(function (r) {
        if (r && r.error) { console.error(r.error); toast(t('error'), true); return; }
        toast(t('saved')); refresh();
      });
    }, true);
  }
  function createGroup() {
    var dur = durRead('ng');
    if (dur == null) { toast(ht('المدة لازم تكون رقم من ١٥ لـ٢٤٠ دقيقة', 'Session length must be a number from 15 to 240 minutes'), true); return; }
    var lvl = levelRead('ng');
    var kindEl = document.getElementById('ngKind');
    var kind = kindEl ? (kindEl.value || '') : '';
    if (!kind) { toast(t('g_kind_req'), true); return; }
    var row = {
      name: (document.getElementById('ngName') || {}).value || '',
      kind: kind,
      level: lvl.level,
      level_no: lvl.level_no,
      teacher_id: (document.getElementById('ngTeacher') || {}).value || null,
      duration_min: dur,
      days: dayRead('ng'),
      start_time: timeRead('ng')
    };
    if (!row.name) { toast(t('error'), true); return; }
    var gbtn = document.querySelector('[data-do="create-group"]');
    if (!submitOnce('group', gbtn)) return;
    if (MOCK) { ST.groups.push({ id: 'mock-g' + Date.now(), name: row.name, level: row.level, teacher_id: row.teacher_id, schedule: row.schedule }); toast(t('saved')); submitDone('group', gbtn); closeModal(); render(); return; }
    sb.from('groups').insert(row).then(function (r) {
      submitDone('group', gbtn);
      if (r && r.error) { console.error(r.error); toast(t('error'), true); return; }
      toast(t('saved')); closeModal(); refresh();
    }, function (e) { submitDone('group', gbtn); console.error(e); toast(t('error'), true); });
  }
  /* the portal caches API responses in sessionStorage for the length of the page session, so a
     refresh after a role change would read the old rows back. Drop those entries first. */
  function dropCache() {
    try {
      for (var i = sessionStorage.length - 1; i >= 0; i--) {
        var k = sessionStorage.key(i);
        if (k && k.indexOf('stepsy-cache:') === 0) sessionStorage.removeItem(k);
      }
    } catch (e) {}
  }

  /* one role per account and one source of truth: the profile's admin_role says what the account
     is (is_admin/is_support), user_roles says what it may do. A role change moves both, and any
     failed step puts the old role and the old rows back so nothing is left half-changed. */
  function setAccountRole(userId, role) {
    var u = ST.admins.filter(function (x) { return x.id === userId; })[0];
    if (!u || !role || role === u.admin_role) return;
    var oldRole = u.admin_role || null;
    var oldRoles = (u.roles || []).slice();
    if (MOCK) { u.admin_role = role; u.roles = [role]; toast(t('role_saved')); render(); return; }
    function undo() {
      sb.from('profiles').update({ admin_role: oldRole }).eq('id', userId).then(function () {
        sb.from('user_roles').delete().eq('user_id', userId).then(function () {
          var left = oldRoles.slice();
          (function next() {
            if (!left.length) { toast(t('error'), true); dropCache(); refresh(); return; }
            sb.from('user_roles').insert({ user_id: userId, role: left.shift() }).then(next, next);
          })();
        }, function () { toast(t('error'), true); dropCache(); refresh(); });
      }, function () { toast(t('error'), true); dropCache(); refresh(); });
    }
    sb.from('user_roles').delete().eq('user_id', userId).neq('role', role).then(function (r1) {
      if (r1 && r1.error) { undo(); return; }
      sb.from('profiles').update({ admin_role: role }).eq('id', userId).then(function (r2) {
        if (r2 && r2.error) { undo(); return; }
        sb.from('user_roles').insert({ user_id: userId, role: role }).then(finish, finish);
      }, undo);
    }, undo);
    function finish() {
      toast(t('role_saved'));
      dropCache();
      if (ST.me && ST.me.id === userId) { ST.me.admin_role = role; setTimeout(function () { location.reload(); }, 600); return; }
      refresh();
    }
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
  /* v3: last line of defence. If the shell cannot be built at all, the person still gets
     a real page with a way forward instead of an empty body behind a failure card. */
  function admSoftShell() {
    var ar = lang() === 'ar';
    var host = document.querySelector('.pt-main') || document.body;
    if (!host) return;
    var old = document.getElementById('admSoftFail');
    if (old) old.remove();
    var box = document.createElement('div');
    box.id = 'admSoftFail';
    box.setAttribute('role', 'alert');
    box.style.cssText = 'max-width:620px;margin:28px auto;padding:18px 20px;border-radius:14px;border:1px solid rgba(143,162,255,.45);background:rgba(143,162,255,.10);font:14px/1.9 system-ui;text-align:center';
    box.innerHTML = '<b>' + (ar ? 'الصفحة اتحملت جزئياً' : 'The page loaded partially') + '</b><br>' +
      '<span style="opacity:.8">' + (ar ? 'حصل خطأ في بناء الواجهة، وباقي الصفحة شغالة. اضغط إعادة المحاولة.' : 'Something failed while building the interface. The rest still works. Press retry.') + '</span><br>' +
      '<button type="button" class="ad-btn sec sm" id="admSoftRetry" style="margin-top:12px">' + (ar ? 'إعادة المحاولة' : 'Retry') + '</button>';
    host.appendChild(box);
    var rb = box.querySelector('#admSoftRetry');
    if (rb) rb.addEventListener('click', function () { if (typeof window.__adReload === 'function') window.__adReload(); else location.reload(); });
  }


  /* v20: never leave the page on the preloader. If there is no session, no profile, a
     non-admin account, or any failure while booting, hide #lfPre and tell the person to
     sign in again (the login form is already on this page). */
  function admStop(kind) {
    try { var pre = document.getElementById('lfPre'); if (pre) pre.style.display = 'none'; } catch (e) {}
    var ar = lang() === 'ar';
    var M = {
      nosession: [ar ? 'محتاج تسجيل دخول' : 'Sign-in needed', ar ? 'مفيش جلسة دخول صالحة في المتصفح. سجّل دخول من الفورم تحت.' : 'There is no valid session in this browser. Sign in with the form below.'],
      noprofile: [ar ? 'محتاج تسجيل دخول' : 'Sign-in needed', ar ? 'مفيش بيانات حساب مرتبطة بالجلسة دي. سجّل دخول تاني.' : 'No profile is linked to this session. Sign in again.'],
      notadmin:  [ar ? 'الحساب مش حساب إدارة' : 'Not an admin account', ar ? 'الحساب اللي داخل بيه مش من حسابات الإدارة. لو المفروض يكون إداري، كلّم صاحب الصلاحية.' : 'This account is not an admin account. If it should be, ask the owner to fix its role.'],
      error:     [ar ? 'حصل خطأ' : 'Something failed', ar ? 'مقدرناش نقرأ بيانات حسابك. جرّب تسجيل الدخول تاني.' : 'We could not read your account. Sign in again.'],
      loadfail:  [ar ? 'تعذر تحميل البيانات' : 'Could not load data', ar ? 'السيرفر ما رجعش بيانات الصفحة. جرّب تسجيل الدخول تاني.' : 'The server did not return the page data. Sign in again.'],
      timeout:   [ar ? 'التحميل واقف' : 'Loading stalled', ar ? 'الصفحة استنت أكتر من ٢٠ ثانية من غير نتيجة. جرّب تسجيل الدخول تاني.' : 'The page took more than 20 seconds. Sign in again.']
    };
    var m = M[kind] || M.error;
    var old = document.getElementById('admStopCard'); if (old) old.remove();
    var host = document.querySelector('.pt-main .wrap') || document.querySelector('.pt-main') || document.body;
    if (!host) return;
    var box = document.createElement('div');
    box.id = 'admStopCard'; box.setAttribute('role', 'alert');
    box.style.cssText = 'max-width:620px;margin:18px auto;padding:16px 18px;border-radius:14px;border:1px solid rgba(255,196,120,.55);background:rgba(255,196,120,.10);font:14px/1.9 system-ui;text-align:center';
    box.innerHTML = '<b>' + m[0] + '</b><br><span style="opacity:.85">' + m[1] + '</span><br>' +
      '<button type="button" class="btn sm" id="admStopLogin" style="margin-top:12px">' + (ar ? 'تسجيل الدخول' : 'Sign in') + '</button>';
    host.insertBefore(box, host.firstChild);
    var b = box.querySelector('#admStopLogin');
    if (b) b.addEventListener('click', function () {
      try { if (sb && sb.auth && sb.auth.signOut) { sb.auth.signOut(); } } catch (e) {}
      setTimeout(function () { location.href = '/login'; }, 120);
    });
  }

  function boot() {
    /* v2: one boot at a time. A retry while the first boot is still in flight used to
       start a second one, and the two could paint over each other (blank page). */
    if (window.__admBooting) { window.__admBootSkipped = (window.__admBootSkipped || 0) + 1; window.__admStep = 'boot already running'; return; }
    window.__admBooting = 1; window.__admBoots = (window.__admBoots || 0) + 1; window.__admBootAt = Date.now();
    clearTimeout(window.__admBootLock);
    window.__admBootLock = setTimeout(function () { window.__admBooting = 0; }, 25000);
    clearTimeout(window.__admStopLock);
    window.__admStopLock = setTimeout(function () { if (window.__admBooting) { window.__admStep = 'boot watchdog fired'; try { admStop('timeout'); } catch (e) {} } }, 20000);
    if (MOCK) {
      applyMock();
      loadStudentFilters();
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
          if (!sess) { window.__admStep = 'no session in this browser for this address'; admStop('nosession'); return; }
          window.__admStep = 'session found, reading profile';
          sb.from('profiles').select('id,role,admin_role,full_name,name_en,email,phone,active,terms_accepted_at,lang,person_code').eq('id', sess.user.id).maybeSingle().then(function (pr) {
            var p = pr && pr.data;
            if (!p) { window.__admStep = 'profile row not found for this account'; admStop('noprofile'); return; }
            if (p.role !== 'admin') { window.__admStep = 'this account is not an admin (role=' + p.role + ')'; admStop('notadmin'); return; }
            window.__admStep = 'profile ok, loading data';
            ST.me = p;
            loadStudentFilters();
            loadAll().then(function () { window.__admStep = 'building shell'; try { buildShell(); } catch (e) { window.__admErr = window.__admErr || ('buildShell: ' + String((e && e.message) || e)); try { admSoftShell(); } catch (e2) {} } window.__admBooting = 0; clearTimeout(window.__admBootLock); }, function () { window.__admStep = 'data load failed'; window.__admBooting = 0; clearTimeout(window.__admBootLock); admStop('loadfail'); });
          }, function () { admStop('error'); });
        }, function () { admStop('error'); });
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


  /* ---------------- homework: submissions, download, level cleanup ----------------
     Everything here stays inside the existing file gateway (/api/files): the browser sends the
     Supabase access token and the gateway talks to R2. No new endpoint, no new permission.
     Files are only ever deleted on an explicit, reviewed action; grades, comments and the
     student's written answer stay in the database, and receipts/certificates live in other
     buckets so they are never touched. */
  function ht(ar, en) { return lang() === 'en' ? en : ar; }

  var HW = { loaded: false, busy: false, assignments: [], subs: [], certs: [], levels: [], pend: null, flt: {} };

  function hwLoad(force) {
    if (HW.busy) return HW.pend || Promise.resolve();
    if (HW.loaded && !force) return Promise.resolve();
    HW.busy = true;
    HW.pend = Promise.all([
      q(sb.from('assignments').select('id,group_id,title,due_at,created_at,file_path,storage').limit(3000)),
      q(sb.from('submissions').select('id,assignment_id,student_id,file_path,storage,submitted_at,grade,graded_at,graded_by,feedback').limit(8000)),
      q(sb.from('certificates').select('student_id,level_no,code,issued_at').limit(3000)),
      q(sb.from('levels').select('no,code').limit(60))
    ]).then(function (r) {
      HW.assignments = rows(r[0]); HW.subs = rows(r[1]); HW.certs = rows(r[2]); HW.levels = rows(r[3]);
      HW.loaded = true; HW.busy = false;
      try { render(); } catch (e) {}
    }, function () { HW.busy = false; });
    return HW.pend;
  }

  function hwGroupOf(aid) { return ST.groups.filter(function (g) { return g.id === aid; })[0] || null; }
  function hwAsg(gid) { return HW.assignments.filter(function (a) { return a.group_id === gid; }); }
  function hwSubsOf(aids) { var m = {}; aids.forEach(function (x) { m[x] = 1; }); return HW.subs.filter(function (s) { return m[s.assignment_id]; }); }
  function hwWithFile(list) { return list.filter(function (s) { return s.file_path; }); }
  /* the group's level number: the row carries it when the loader selected it, and the level code
     (A1, B2, AC1…) maps to it otherwise, so the closed-level check never depends on a cached row */
  function hwLevelNo(g) {
    if (!g) return 0;
    if (g.level_no) return Number(g.level_no);
    var code = String(g.level || '').trim();
    if (!code) return 0;
    var hit = (HW.levels || []).filter(function (l) { return String(l.code).toUpperCase() === code.toUpperCase(); })[0];
    return hit ? Number(hit.no) : 0;
  }
  function hwLevel(g) { var n = hwLevelNo(g); return String(n || (g && g.level) || ''); }
  function hwLevelTxt(g) { var lv = hwLevel(g); var code = (g && g.level) ? String(g.level) : ''; return lv + (code && code !== lv ? ' · ' + code : ''); }

  /* a level counts as closed for a group once its students carry a certificate for that level */
  function hwClosed(g) {
    var lv = hwLevelNo(g);
    var studs = ST.students.filter(function (s) { return s.group_id === g.id; });
    var total = studs.length;
    var n = 0;
    if (lv) studs.forEach(function (s) {
      if (HW.certs.some(function (c) { return c.student_id === s.id && Number(c.level_no) === lv; })) n++;
    });
    return { n: n, total: total, closed: !!(n && total && n >= total), lv: lv };
  }

  function hwStat(g) {
    var asgs = hwAsg(g.id);
    var ids = asgs.map(function (a) { return a.id; });
    var subs = hwSubsOf(ids);
    var files = hwWithFile(subs);
    var cl = hwClosed(g);
    return { asgs: asgs, subs: subs, files: files, cl: cl, pend: !!(cl.n && files.length) };
  }

  function hwPending() {
    return ST.groups.filter(function (g) { return hwStat(g).pend; });
  }

  /* the group panel's filter row: a submission counts as late when it landed after the
     assignment's due date; «waiting to grade» is every submission with no grade yet */
  function hwLateOf(s) {
    var a = HW.assignments.filter(function (x) { return x.id === s.assignment_id; })[0];
    return !!(a && a.due_at && s.submitted_at && new Date(s.submitted_at).getTime() > new Date(a.due_at).getTime());
  }
  function hwMatch(s, f) {
    if (f === 'pending') return s.grade == null;
    if (f === 'late') return hwLateOf(s);
    return true;
  }
  function hwChip(gid, v, lbl, cur) {
    return '<button class="ad-chip' + (cur === v ? ' on' : '') + '" type="button" data-do="hw-flt" data-id="' + esc(gid) +
      '" data-v="' + v + '">' + esc(lbl) + '</button>';
  }

  function hwName(s) {
    var st = studentById(s.student_id);
    return st ? (dn(st) || st.email || '') : '';
  }
  function hwCode(s) {
    var st = studentById(s.student_id);
    return st ? (st.person_code || '') : '';
  }
  function hwFileName(p) {
    var parts = String(p || '').split('/');
    return parts[parts.length - 1] || 'file';
  }

  /* ---------------- file gateway ---------------- */
  function hwTok(cb) {
    sb.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session;
      cb(s ? s.access_token : null);
    }, function () { cb(null); });
  }
  function hwFile(path) {
    return new Promise(function (res, rej) {
      hwTok(function (tok) {
        if (!tok) { rej(new Error('no session')); return; }
        fetch('/api/files?b=submissions&p=' + encodeURIComponent(path), { headers: { Authorization: 'Bearer ' + tok }, redirect: 'follow' })
          .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.blob(); })
          .then(res, rej);
      });
    });
  }
  function hwDel(path) {
    return new Promise(function (res, rej) {
      hwTok(function (tok) {
        if (!tok) { rej(new Error('no session')); return; }
        fetch('/api/files?b=submissions&p=' + encodeURIComponent(path), { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } })
          .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); res(true); }, rej);
      });
    });
  }
  function hwSave(blob, name) {
    var ou = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = ou; a.download = name; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(ou); }, 180000);
  }
  function hwSafe(s) { return String(s == null ? '' : s).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 70) || 'file'; }

  /* single file */
  function hwOne(sid) {
    var s = HW.subs.filter(function (x) { return x.id === sid; })[0];
    if (!s || !s.file_path) { toast(ht('الملف مش موجود', 'File not found'), true); return; }
    var nm = hwSafe(hwName(s) || 'submission') + ' - ' + hwSafe(hwFileName(s.file_path));
    toast(ht('بننزّل الملف...', 'Downloading...'));
    hwFile(s.file_path).then(function (b) { hwSave(b, nm); }, function () { toast(t('error'), true); });
  }

  /* store-only zip: no dependency, no server round trip beyond the files themselves */
  var HW_CRC = null;
  function hwCrc(u8) {
    if (!HW_CRC) {
      HW_CRC = [];
      for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); HW_CRC[n] = c >>> 0; }
    }
    var cr = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) cr = HW_CRC[(cr ^ u8[i]) & 0xFF] ^ (cr >>> 8);
    return (cr ^ 0xFFFFFFFF) >>> 0;
  }
  function hwZipBlob(items) {
    var enc = new TextEncoder();
    var d = new Date();
    var tm = ((d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2)) & 0xFFFF;
    var dt = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
    var parts = [], cen = [], off = 0;
    items.forEach(function (it) {
      var nameB = enc.encode(it.name), data = it.data, crc = hwCrc(data), size = data.length;
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
      lh.setUint16(8, 0, true); lh.setUint16(10, tm, true); lh.setUint16(12, dt, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true);
      lh.setUint16(26, nameB.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), nameB, data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true);
      ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true); ch.setUint16(12, tm, true); ch.setUint16(14, dt, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true);
      ch.setUint16(28, nameB.length, true); ch.setUint16(30, 0, true); ch.setUint16(32, 0, true);
      ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true); ch.setUint32(42, off, true);
      cen.push(new Uint8Array(ch.buffer), nameB);
      off += 30 + nameB.length + size;
    });
    var cdSize = cen.reduce(function (a, x) { return a + x.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, items.length, true); end.setUint16(10, items.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, off, true);
    return new Blob(parts.concat(cen, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  }

  /* a set of submissions as one zip, one folder per student */
  function hwZip(list, zipName, title) {
    var items = hwWithFile(list);
    if (!items.length) { toast(ht('مفيش ملفات هنا', 'No files here'), true); return; }
    toast(ht('بنجهز الملف... ({n})', 'Preparing {n} files...').replace('{n}', items.length));
    var out = [], miss = [], i = 0;
    function step() {
      if (i >= items.length) return finish();
      var s = items[i++];
      hwFile(s.file_path).then(function (b) { return b.arrayBuffer(); }).then(function (buf) {
        out.push({ name: hwSafe(title || '') + '/' + hwSafe(hwName(s) || 'student') + ' - ' + hwSafe(hwFileName(s.file_path)), data: new Uint8Array(buf) });
        step();
      }, function () { miss.push(hwName(s) || s.id); step(); });
    }
    function finish() {
      if (!out.length) { toast(ht('مفيش ملف نزل', 'Nothing could be downloaded'), true); return; }
      var blob = hwZipBlob(out);
      hwSave(blob, hwSafe(zipName) + '.zip');
      toast(miss.length
        ? ht('نزّلنا ' + cnt(out.length, 'files') + '، و' + cnt(miss.length, 'files') + ' مش موجود', 'Downloaded ' + cnt(out.length, 'files') + ', ' + cnt(miss.length, 'files') + ' missing')
        : ht('نزّلنا ' + cnt(out.length, 'files'), 'Downloaded ' + cnt(out.length, 'files')));
    }
    step();
  }

  /* ---------------- the section ---------------- */
  function viewHw() {
    if (!HW.loaded) { hwLoad(); }
    if (!HW.loaded) {
      return { h: t('nav_hw'), sub: ht('تسليمات الطلبة وتنزيلها وتنضيف ملفات المستوى', 'Student submissions, downloads and level cleanup'), acts: '', html: '<div class="ad-card">' + skel() + '</div>' };
    }
    var groups = ST.groups.slice();
    var allFiles = hwWithFile(HW.subs).length;
    var pend = hwPending();
    var pendFiles = pend.reduce(function (a, g) { return a + hwStat(g).files.length; }, 0);

    var stats = '<div class="ad-stats">' +
      '<div class="ad-stat"><span class="ad-k">' + ic('inbox') + ht('تسليمات', 'Submissions') + '</span><span class="ad-v ad-num">' + n0(HW.subs.length) + '</span><span class="ad-note">' + ht('من كل المجموعات', 'across all groups') + '</span></div>' +
      '<div class="ad-stat"><span class="ad-k">' + ic('grid') + ht('ملفات محفوظة', 'Files stored') + '</span><span class="ad-v ad-num">' + n0(allFiles) + '</span><span class="ad-note">' + ht('ملفات الواجبات', 'homework files') + '</span></div>' +
      '<div class="ad-stat"><span class="ad-k">' + ic('warn') + ht('مستنية تنضيف', 'Ready to clean') + '</span><span class="ad-v ad-num">' + n0(pendFiles) + '</span><span class="ad-note">' + ht('في ' + pend.length + ' مجموعة', 'in ' + pend.length + ' groups') + '</span></div>' +
      '</div>';

    var banner = pend.length ? '<div class="ad-card" style="padding:12px 14px;margin-bottom:12px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap">' +
      '<span style="display:flex;gap:10px;align-items:center"><span class="ad-ic">' + ic('warn') + '</span>' +
      '<span><b>' + esc(ht('فيه ' + pend.length + ' مستوى مقفول ولسه فيه ملفات واجبات', pend.length + ' closed levels still hold homework files')) + '</b>' +
      '<span class="ad-m" style="display:block">' + esc(ht('راجع الملفات الأول وبعدين امسحها. الدرجات والشهادات بتفضل.', 'Review the files, then delete them. Grades and certificates stay.')) + '</span></span></span>' +
      '<button class="ad-btn sm" type="button" data-do="hw-open" data-id="' + esc(pend[0].id) + '">' + esc(ht('راجع', 'Review')) + '</button></div>' : '';

    /* the same shell as the other admin screens: a search line, then the quick states as chips.
       Homework has only two states worth a filter, so there is no sheet behind a «فلترة» button. */
    var hwq = String(ST.f.hwq || '').toLowerCase();
    var hwQuick = String(ST.f.hwquick || '');
    var shownGroups = groups.filter(function (g) {
      var st = hwStat(g);
      if (hwq) {
        var hay = String(g.name || '').toLowerCase() + ' ' + String(teacherName(g.teacher_id) || '').toLowerCase();
        if (hay.indexOf(hwq) < 0) return false;
      }
      if (hwQuick === 'grade' && !st.subs.some(function (x) { return x.grade == null; })) return false;
      if (hwQuick === 'clean' && !st.pend) return false;
      return true;
    });
    var hwFilters = '<div class="ad-filters">' +
      '<input id="adHwQ" type="search" data-f="hwq" autocomplete="off" placeholder="' + esc(ht('بحث باسم المجموعة أو المدرس', 'Search by group or teacher')) + '" value="' + esc(ST.f.hwq || '') + '">' +
      '</div>' +
      '<div class="ad-chiprow">' +
        '<button class="ad-chip' + (hwQuick === '' ? ' on' : '') + '" type="button" data-f="hwquick" data-v="">' + esc(t('all')) + ' · ' + arNum(groups.length) + '</button>' +
        '<button class="ad-chip' + (hwQuick === 'grade' ? ' on' : '') + '" type="button" data-f="hwquick" data-v="grade">' + esc(ht('مستني تصحيح', 'Waiting to grade')) + '</button>' +
        '<button class="ad-chip' + (hwQuick === 'clean' ? ' on' : '') + '" type="button" data-f="hwquick" data-v="clean">' + esc(ht('مستني تنضيف', 'To clean')) + '</button>' +
      '</div>';
    var rowsH = shownGroups.map(function (g) {
      var st = hwStat(g);
      var state = st.cl.n
        ? (st.cl.closed ? tag(ht('المستوى مقفول', 'Level closed'), 'ok') : tag(ht('قفل جزئي', 'Partly closed'), 'warn'))
        : tag(ht('مفتوح', 'Open'), 'mute');
      return '<div class="ad-card" style="padding:12px 14px;margin-bottom:8px;cursor:pointer" data-do="hw-open" data-id="' + esc(g.id) + '">' +
        '<div class="ad-flex" style="align-items:center;gap:6px;flex-wrap:wrap">' +
        '<b>' + esc(g.name || '') + '</b>' + state +
        (st.pend ? tag(ht('مستني تنضيف', 'To clean'), 'bad') : '') + '</div>' +
        '<div class="ad-m" style="margin-top:4px">' + esc(ht('مستوى ', 'Level ') + hwLevelTxt(g) + (teacherName(g.teacher_id) ? ' · ' + teacherName(g.teacher_id) : '')) + '</div>' +
        '<div class="ad-m">' + esc(cnt(st.asgs.length, 'asgs') + '، ' + cnt(st.subs.length, 'subs') + '، ' + cnt(st.files.length, 'files')) + '</div>' +
        '</div>';
    }).join('');

    var card = '<div class="ad-card">' + hwFilters +
      '<div class="ad-sec-title">' + esc(ht('المجموعات', 'Groups')) + '</div>' +
      (groups.length ? (shownGroups.length ? rowsH : empty(ht('مفيش مجموعة مطابقة للفلتر', 'No group matches the filter'), ht('جرّب تمسح البحث أو تختار «الكل».', 'Clear the search or pick “All”.'), 'grid')) : empty(ht('مفيش مجموعات', 'No groups yet'), '', 'grid')) +
      '</div>';

    return {
      h: t('nav_hw'),
      sub: ht('تسليمات الطلبة، تنزيلها، وتنضيف ملفات المستوى بعد ما يقفل', 'Student submissions, downloads, and cleanup after a level closes'),
      acts: '',
      html: stats + banner + card
    };
  }

  /* ---------------- one group ---------------- */
  function hwOpen(gid) {
    var g = hwGroupOf(gid);
    if (!g) return;
    if (!HW.loaded) { hwLoad().then(function () { hwOpen(gid); }); return; }
    var st = hwStat(g);
    var flt = HW.flt[gid] || 'all';
    var chipRow = st.subs.length ? '<div class="ad-chiprow">' +
      hwChip(gid, 'all', ht('اتسلم', 'Submitted') + ' · ' + st.subs.length, flt) +
      hwChip(gid, 'pending', ht('مستني تصحيح', 'Waiting to grade') + ' · ' + st.subs.filter(function (s) { return s.grade == null; }).length, flt) +
      hwChip(gid, 'late', ht('متأخر', 'Late') + ' · ' + st.subs.filter(hwLateOf).length, flt) +
      '</div>' : '';
    var shownCards = 0;
    var body = chipRow + (st.asgs.length ? st.asgs.map(function (a) {
      var subs = HW.subs.filter(function (s) { return s.assignment_id === a.id; });
      var files = hwWithFile(subs);
      var rows = subs.filter(function (s) { return hwMatch(s, flt); });
      if (flt !== 'all' && !rows.length) return '';
      shownCards++;
      var list = rows.length ? rows.map(function (s) {
        return '<div class="ad-row">' +
          '<span class="ad-grow"><b>' + esc(hwName(s) || ht('طالب', 'Student')) + '</b>' +
          '<span class="ad-sub"> · ' + esc([hwCode(s), fmtDate(s.submitted_at)].filter(Boolean).join(' · ')) + '</span></span>' +
          '<span>' + (s.grade == null ? tag(ht('مش متصحح', 'Not graded'), 'mute') : tag(s.grade + '/10', 'ok')) + '</span>' +
          (s.grade == null ? '' : '<span class="ad-flex" style="gap:6px;align-items:center;flex-wrap:wrap">' +
            '<input type="text" data-why="' + esc(s.id) + '" placeholder="' + esc(ht('سبب الإرجاع (اختياري)', 'Reason (optional)')) + '" style="min-width:130px;padding:7px 10px;border-radius:10px;border:1px solid rgba(223,231,255,.18);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:13px">' +
            '<button class="ad-btn sec sm" type="button" data-do="hw-unset" data-id="' + esc(s.id) + '">' + esc(ht('مسح الدرجة', 'Remove grade')) + '</button></span>') +
          '<span>' + (s.file_path
            ? '<button class="ad-btn sec sm" type="button" data-do="hw-one" data-id="' + esc(s.id) + '">' + esc(ht('تنزيل', 'Download')) + '</button>'
            : tag(ht('مفيش ملف', 'No file'), 'mute')) + '</span>' +
          '</div>';
      }).join('') : '<p class="ad-hint">' + esc(ht('مفيش تسليمات لسه.', 'No submissions yet.')) + '</p>';
      return '<div class="ad-card" style="padding:12px 14px;margin-bottom:10px">' +
        '<div class="ad-flex" style="align-items:center;gap:10px;flex-wrap:wrap">' +
        '<b>' + esc(a.title || '') + '</b>' +
        '<span class="ad-m">' + esc(fmtDate(a.due_at || a.created_at)) + '</span>' +
        '<span class="ad-spacer"></span>' +
        '<span class="ad-m">' + esc(ht(files.length + ' ملف من ' + subs.length + ' تسليم', files.length + ' files of ' + subs.length)) + '</span>' +
        (files.length ? '<button class="ad-btn sec sm" type="button" data-do="hw-zip-a" data-id="' + esc(a.id) + '">' + esc(ht('تنزيل الكل', 'Download all')) + '</button>' : '') +
        '</div>' + list + '</div>';
    }).join('') : empty(ht('مفيش واجبات في المجموعة دي', 'No homework in this group'), '', 'inbox'));
    if (flt !== 'all' && !shownCards) body = chipRow + empty(ht('مفيش تسليمات في الفلتر ده', 'Nothing matches this filter'), '', 'inbox');

    var foot = '<button class="ad-btn sec" type="button" data-do="panel-close">' + esc(t('close')) + '</button>' +
      (st.files.length ? '<button class="ad-btn sec" type="button" data-do="hw-zip-g" data-id="' + esc(gid) + '">' + esc(ht('تنزيل المجموعة (ZIP)', 'Download group (ZIP)')) + '</button>' : '') +
      (st.files.length ? '<button class="ad-btn danger" type="button" data-do="hw-clean" data-id="' + esc(gid) + '">' + esc(ht('تنضيف الملفات', 'Clean up files')) + '</button>' : '');

    openPanel(g.name || '', ht('مستوى ', 'Level ') + hwLevelTxt(g) + (teacherName(g.teacher_id) ? ' · ' + teacherName(g.teacher_id) : ''), body, foot);
  }

  /* ---------------- cleanup ---------------- */
  function hwClean(gid) {
    var g = hwGroupOf(gid);
    if (!g) return;
    var st = hwStat(g);
    var files = st.files;
    if (!files.length) { toast(ht('مفيش ملفات تتمسح', 'Nothing to clean'), true); return; }
    var by = {};
    files.forEach(function (s) { var k = s.student_id; by[k] = (by[k] || 0) + 1; });
    var studs = Object.keys(by).map(function (k) {
      var s = studentById(k) || {};
      return '<div class="ad-row"><span class="ad-grow"><b>' + esc(dn(s) || s.email || '') + '</b>' +
        (s.person_code ? '<span class="ad-sub"> · ' + esc(s.person_code) + '</span>' : '') + '</span>' +
        '<span class="ad-m">' + esc(cnt(by[k], 'files')) + '</span></div>';
    }).join('');
    var warn = st.cl.closed
      ? ''
      : '<div class="ad-card" style="padding:10px 12px;margin-bottom:10px;border:1px solid var(--warn,#e0a800)"><b>' + esc(ht('المستوى لسه مفتوح', 'This level is still open')) + '</b>' +
        '<p class="ad-m" style="margin:4px 0 0">' + esc(ht('العادة إن التنضيف بعد قفل المستوى. لو مسحت دلوقتي، الطالب هيبقى ملفه مش موجود وهو لسه في المستوى.', 'Cleanup usually runs after the level closes. Deleting now removes files the student may still need.')) + '</p></div>';
    var body = '<div class="ad-card" style="padding:8px 14px;margin-bottom:10px">' +
      '<div class="ad-row"><span class="ad-grow">' + esc(ht('ملفات هتتمسح', 'Files to delete')) + '</span><b class="ad-num">' + n0(files.length) + '</b></div>' +
      '<div class="ad-row"><span class="ad-grow">' + esc(ht('طلبة', 'Students')) + '</span><b class="ad-num">' + n0(Object.keys(by).length) + '</b></div>' +
      '<div class="ad-row"><span class="ad-grow">' + esc(ht('تسليمات من غير ملف — هتفضل', 'Submissions with no file — kept')) + '</span><b class="ad-num">' + n0(st.subs.length - files.length) + '</b></div>' +
      '</div>' + warn +
      '<div class="ad-card" style="padding:10px 12px;margin-bottom:10px">' + studs + '</div>' +
      '<p class="ad-hint">' + esc(ht('بيمسح ملفات الواجبات بس. الدرجات والتعليقات ونصوص الحلول بتفضل في النظام، والإيصالات والشهادات مش بتتمسح.', 'Only homework files are deleted. Grades, comments and written answers stay in the system, and receipts and certificates are never touched.')) + '</p>' +
      field(ht('اكتب «امسح» للتأكيد', 'Type "delete" to confirm'), '<input id="hwConfirm" autocomplete="off" placeholder="' + esc(ht('امسح', 'delete')) + '">');
    openModal(ht('تنضيف ملفات الواجبات', 'Clean up homework files'),
      ht('المجموعة: ', 'Group: ') + (g.name || '') + ' · ' + ht('مستوى ', 'Level ') + hwLevelTxt(g),
      body,
      '<button class="ad-btn sec" type="button" data-do="modal-close">' + esc(t('no')) + '</button>' +
      '<button class="ad-btn danger" type="button" id="hwGo" disabled>' + esc(ht('امسح ' + cnt(files.length, 'files'), 'Delete ' + cnt(files.length, 'files'))) + '</button>');
    var inp = document.getElementById('hwConfirm'), go = document.getElementById('hwGo');
    if (inp && go) inp.addEventListener('input', function () {
      var want = ht('امسح', 'delete');
      go.disabled = inp.value.trim() !== want;
    });
    if (go) go.addEventListener('click', function () { closeModal(); hwPurge(g, files); });
  }

  function hwPurge(g, files) {
    var done = 0, failed = 0, ids = [], i = 0;
    toast(ht('بنمسح الملفات...', 'Deleting files...'));
    function step() {
      if (i >= files.length) return finish();
      var s = files[i++];
      hwDel(s.file_path).then(function () { done++; ids.push(s.id); step(); },
        function () { failed++; step(); });
    }
    function finish() {
      if (!ids.length) { toast(ht('مفيش ملف اتمسح — جرّب تاني', 'Nothing was deleted, try again'), true); return; }
      sb.from('submissions').update({ file_path: null, storage: 'purged' }).in('id', ids).then(function (r) {
        if (r && r.error) { toast(t('error'), true); }
        HW.loaded = false;
        hwLoad(true).then(function () { try { render(); } catch (e) {} });
        toast(failed
          ? ht('اتمسح ' + cnt(done, 'files') + '، و' + cnt(failed, 'files') + ' فشلوا', cnt(done, 'files') + ' deleted, ' + cnt(failed, 'files') + ' failed')
          : ht('اتمسح ' + cnt(done, 'files') + ' — الدرجات والشهادات زي ما هي', cnt(done, 'files') + ' deleted — grades and certificates untouched'));
      });
    }
    step();
  }

  /* click routing for the section */
  function hwDo(d, id, btn) {
    if (d === 'hw-unset') {
      if (!btn) return;
      if (btn.getAttribute('data-arm') !== '1') {
        btn.setAttribute('data-arm', '1');
        btn.textContent = ht('متأكد؟ امسح', 'Sure? Remove');
        setTimeout(function () { if (btn.isConnected) { btn.removeAttribute('data-arm'); btn.textContent = ht('مسح الدرجة', 'Remove grade'); } }, 6000);
        return;
      }
      var s0 = HW.subs.filter(function (x) { return x.id === id; })[0];
      if (!s0) return;
      var whyEl = document.querySelector('[data-why="' + id + '"]');
      var why = whyEl ? String(whyEl.value || '').trim().slice(0, 500) : '';
      var me = (ST.me && ST.me.id) || null;
      btn.disabled = true;
      q(sb.from('submissions').update({ grade: null, feedback: why || null, graded_by: me, graded_at: null }).eq('id', id).select('id')).then(function (rows) {
        btn.disabled = false;
        if (!rows || !rows.length) { toast(ht('مقدرتش أمسح الدرجة', 'Could not remove the grade'), true); return; }
        s0.grade = null; s0.feedback = why || null; s0.graded_by = me; s0.graded_at = null;
        var a0 = HW.assignments.filter(function (x) { return x.id === s0.assignment_id; })[0];
        toast(ht('الدرجة اتشالت، والواجب رجع للطالب', 'Grade removed, the homework went back to the student'));
        if (a0) hwOpen(a0.group_id);
      }, function () { btn.disabled = false; toast(ht('حصل خطأ، جرب تاني', 'Something went wrong, try again'), true); });
      return;
    }
    if (d === 'hw-open') { hwOpen(id); return; }
    if (d === 'hw-flt') {
      HW.flt[id] = (btn && btn.getAttribute('data-v')) || 'all';
      hwOpen(id);
      return;
    }
    if (d === 'hw-one') { hwOne(id); return; }
    if (d === 'hw-clean') { hwClean(id); return; }
    if (d === 'hw-zip-g') {
      var g = hwGroupOf(id);
      if (!g) return;
      var st = hwStat(g);
      hwZip(st.files, (g.name || 'group') + ' - ' + ht('مستوى ', 'level ') + hwLevelTxt(g), g.name || 'group');
      return;
    }
    if (d === 'hw-zip-a') {
      var a = HW.assignments.filter(function (x) { return x.id === id; })[0];
      if (!a) return;
      var g2 = hwGroupOf(a.group_id);
      hwZip(HW.subs.filter(function (s) { return s.assignment_id === a.id; }), (a.title || 'homework'), (a.title || 'homework'));
      return;
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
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
        if(!isAuthed()||document.querySelector('.pt-login'))home.setAttribute('href','/');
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
        location.href='/';
      },true);
    }
    if(!card)return;
    var form=card.querySelector('.pt-form');
    var isRolePage=!!card.querySelector('.pt-roles');
    var back=document.createElement('a');
    back.className='pt-backlink';
    back.href=isRolePage?'/':'/login';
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

