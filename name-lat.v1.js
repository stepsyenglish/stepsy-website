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
