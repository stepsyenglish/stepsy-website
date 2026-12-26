/* STEPSY - password reset page. Works with a recovery link from Supabase mail or from the admin panel. */
(function () {
  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var WA = 'https://wa.me/message/Z7FOYX2NVGAII1';
  var body = document.getElementById('rstBody');
  var sb = null;

  var L = {
    ar: {
      reset_h: 'باسورد جديد', reset_sub: 'اختار باسورد جديد لحسابك.', loading: 'بنجهز الصفحة…',
      new_pass: 'الباسورد الجديد', confirm_pass: 'أكد الباسورد', reset_save: 'احفظ الباسورد',
      weak: 'ضعيف', medium: 'متوسط', strong: 'قوي', pass_short: 'الباسورد لازم ٨ حروف على الأقل.',
      pass_mismatch: 'الباسوردين مش زي بعض.', reset_done: 'الباسورد اتغير. تقدر تدخل بيه دلوقتي.',
      reset_invalid: 'الرابط ده مش صالح أو انتهت صلاحيته. اطلب رابط جديد من الإدارة.',
      reset_go: 'الدخول للبوابة', wa_fallback_btn: 'كلّم الإدارة على واتساب', error: 'حصلت مشكلة، جرّب تاني.',
      back_login: 'رجوع للدخول', foot_site: 'الموقع', pass_show: 'إظهار', pass_hide: 'إخفاء', pass_hint: '٨ حروف على الأقل'
    },
    en: {
      reset_h: 'New password', reset_sub: 'Choose a new password for your account.', loading: 'Preparing…',
      new_pass: 'New password', confirm_pass: 'Confirm password', reset_save: 'Save password',
      weak: 'Weak', medium: 'Medium', strong: 'Strong', pass_short: 'Use at least 8 characters.',
      pass_mismatch: 'The passwords do not match.', reset_done: 'Password changed. You can sign in with it now.',
      reset_invalid: 'This link is invalid or expired. Ask the admin for a new one.',
      reset_go: 'Go to the portal', wa_fallback_btn: 'Message the admin on WhatsApp', error: 'Something went wrong, try again.',
      back_login: 'Back to sign in', foot_site: 'Website', pass_show: 'Show', pass_hide: 'Hide', pass_hint: 'At least 8 characters'
    }
  };
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t(k) { return (L[lang()] && L[lang()][k]) || L.ar[k] || k; }

  function applyLang() {
    var en = lang() === 'en';
    document.documentElement.lang = en ? 'en' : 'ar';
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-r]').forEach(function (el) { el.textContent = t(el.dataset.r); });
    var lb = document.getElementById('lang');
    if (lb) lb.textContent = en ? 'ع' : 'EN';
  }

  function score(v) {
    if (!v) return 0;
    var s = 0;
    if (v.length >= 8) s++;
    if (v.length >= 12) s++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
    if (/[0-9]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    return Math.min(3, Math.max(1, s - 1));
  }
  function lab(s) { return s >= 3 ? t('strong') : (s === 2 ? t('medium') : t('weak')); }

  function msg(text, kind) {
    var m = document.getElementById('rstMsg');
    if (!m) return;
    m.textContent = text || '';
    m.className = 'pt-msg ' + (kind || 'err');
    m.style.display = text ? '' : 'none';
  }

  function showForm() {
    body.innerHTML =
      '<form class="pt-form" id="rstForm" onsubmit="return false">' +
      '<label><span>' + t('new_pass') + '</span><span class="pt-pwin"><input id="p1" type="password" dir="ltr" autocomplete="new-password"><button type="button" class="pt-eye" data-eye="p1">' + t('pass_show') + '</button></span></label>' +
      '<div class="pwmeter"><i id="bar"></i></div>' +
      '<div class="pwmeta"><small id="blab" aria-live="polite"></small><small class="pwhint">' + t('pass_hint') + '</small></div>' +
      '<label><span>' + t('confirm_pass') + '</span><span class="pt-pwin"><input id="p2" type="password" dir="ltr" autocomplete="new-password"><button type="button" class="pt-eye" data-eye="p2">' + t('pass_show') + '</button></span></label>' +
      '<button class="btn" type="submit" id="pgo">' + t('reset_save') + '</button>' +
      '</form><p class="pt-msg" id="rstMsg" role="status" aria-live="polite" style="display:none"></p>';
    var p1 = document.getElementById('p1'), p2 = document.getElementById('p2'),
        bar = document.getElementById('bar'), blab = document.getElementById('blab');
    Array.prototype.forEach.call(document.querySelectorAll('[data-eye]'), function (b) {
      b.addEventListener('click', function () {
        var inp = document.getElementById(b.getAttribute('data-eye'));
        if (!inp) return;
        var show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        b.textContent = show ? t('pass_hide') : t('pass_show');
      });
    });
    p1.addEventListener('input', function () {
      var v = p1.value, s = score(v);
      bar.style.width = v ? (s * 33) + '%' : '0';
      bar.className = v ? ('s' + s) : '';
      blab.textContent = v ? lab(s) : '';
      blab.className = v ? ('t' + s) : '';
    });
    document.getElementById('rstForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = document.getElementById('pgo');
      if (p1.value.length < 8) { msg(t('pass_short')); return; }
      if (p1.value !== p2.value) { msg(t('pass_mismatch')); return; }
      btn.disabled = true; btn.textContent = t('loading');
      sb.auth.updateUser({ password: p1.value }).then(function (r) {
        btn.disabled = false; btn.textContent = t('reset_save');
        if (r.error) { msg(t('error')); return; }
        /* a password chosen here is the person's own, not the temporary one an admin handed over,
           so the first-sign-in flag is cleared with it - otherwise the reset would land them on
           the change-your-password screen again. A failure here must not block the reset. */
        sb.auth.updateUser({ data: { must_change_password: false } }).then(done, done);
      });
    });
  }

  function done() {
    body.innerHTML = '<p class="pt-msg ok" style="display:block">' + t('reset_done') + '</p>' +
      '<div class="pt-btn-row"><a class="btn" href="/student">' + t('reset_go') + '</a></div>';
  }

  function invalid() {
    body.innerHTML = '<p class="pt-msg err" style="display:block">' + t('reset_invalid') + '</p>' +
      '<div class="pt-btn-row"><a class="btn sm ghost" href="' + WA + '" target="_blank" rel="noopener">' + t('wa_fallback_btn') + '</a>' +
      '<a class="btn sm ghost" href="/student">' + t('back_login') + '</a></div>';
  }

  function loadSdk(cb) {
    if (window.supabase && window.supabase.createClient) return cb();
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
    s.onload = cb;
    s.onerror = function () { invalid(); };
    document.head.appendChild(s);
  }

  function start() {
    applyLang();
    var lb = document.getElementById('lang');
    if (lb) lb.addEventListener('click', function () {
      try { localStorage.setItem('stepsy-lang', lang() === 'en' ? 'ar' : 'en'); } catch (e) {}
      location.reload();
    });
    loadSdk(function () {
      sb = window.supabase.createClient(SB_URL, SB_KEY);
      var hash = location.hash || '';
      if (/error=/.test(hash)) { invalid(); return; }
      sb.auth.getSession().then(function (r) {
        if (r.data && r.data.session) { showForm(); return; }
        var asked = false;
        sb.auth.onAuthStateChange(function (ev, session) {
          if (session && (ev === 'PASSWORD_RECOVERY' || ev === 'SIGNED_IN')) {
            if (!asked) { asked = true; showForm(); }
          }
        });
        setTimeout(function () { if (!asked) invalid(); }, 4000);
      });
    });
  }

  if (document.readyState !== 'loading') start(); else document.addEventListener('DOMContentLoaded', start);
})();
