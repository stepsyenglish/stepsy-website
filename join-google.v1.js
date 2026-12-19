/* join-google v1 - the second half of "التسجيل بجوجل".

   Reached only after the Google button on /join proved the email. Google gave us the name and
   the email; this page collects what is still missing (WhatsApp, plan, the goal) and posts the
   signup request. Nothing is created as a student: the row lands in signup_requests with status
   "pending" and no STU id, and the team assigns the id when it activates the account.

   The Google token is verified on the server (/api/signup-google), never trusted from here.
   A preview-only demo (?demo=1&email=&name=) seeds the identity so the layout can be reviewed
   before the client id exists. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search);
  var lang = qs.get('lang') === 'en' ? 'en' : (qs.get('lang') === 'ar' ? 'ar' : null);
  if (!lang) { try { lang = localStorage.getItem('stepsy-lang') === 'en' ? 'en' : 'ar'; } catch (e) { lang = 'ar'; } }
  var PREVIEW = /(^|\.)pages\.dev$/.test(location.hostname);

  var T = {
    ar: { home: 'الرجوع للصفحة الرئيسية', 
      h1: 'كمّل تسجيلك', sub: 'جوجل أثبت إيميلك وملأ اسمك. باقي البيانات بس، وبعدها طلبك يدخل قائمة الانتظار.',
      ln: 'الاسم', lw: 'رقم الواتساب', lp: 'الخطة', lg: 'جروب', lpr: 'برايفت',
      le: 'الإيميل', pc: 'كود الخصم (اختياري)', badpromo: 'الكود ده مش صحيح أو انتهت صلاحيته. راجعه واكتبه تاني، أو سيب الخانة فاضية.',
      congrats: function (c, p) { return 'مبروك! الكود <b dir="ltr">' + c + '</b> اتفعّل، ومعاك خصم ' + p + '%.'; },
      lgoal: 'هدفك من الكورس', pgoal: 'مثال: أتكلم في الشغل بثقة، أو أجهز لامتحان/سفر',
      agreeHtml: 'موافق على <a href="/legal">الشروط والأحكام</a> و<a href="/legal">سياسة الخصوصية</a>.', go: 'أرسل الطلب', sending: 'جاري الإرسال...',
      verified: 'الإيميل متأكد من جوجل:', noId: 'افتح الصفحة من زرار «التسجيل بجوجل» في صفحة التسجيل الأول.',
      back: 'ارجع لصفحة التسجيل', eName: 'اكتب اسمك (حرفين على الأقل).', eWa: 'رقم الواتساب مش مظبوط.',
      eGoal: 'اكتب هدفك من الكورس (٣ حروف على الأقل).', eAgree: 'لازم توافق على الشروط وسياسة الخصوصية الأول.',
      okH: 'تم تسجيلك ✓', okP: 'وفريق ستيبسي هيتواصل معاك على الواتساب لتحديد موعد البدء والمستوى.',
      exH: 'عندك حساب بالفعل', exP: 'الإيميل ده مسجل عندنا قبل كده. ادخل بحسابك بدل ما تعمل حساب جديد.', login: 'تسجيل الدخول',
      err: 'مقدرناش نبعت طلبك. جرب تاني.'
    },
    en: { home: 'Back to the home page', 
      h1: 'Finish your sign-up', sub: 'Google confirmed your email and filled your name. Just the rest, then your request joins the queue.',
      ln: 'Name', lw: 'WhatsApp number', lp: 'Plan', lg: 'Group', lpr: 'Private',
      le: 'Email', pc: 'Promo code (optional)', badpromo: 'That code is not valid or has expired. Check it and try again, or leave the field empty.',
      congrats: function (c, p) { return 'Congratulations! Code <b dir="ltr">' + c + '</b> is active, ' + p + '% off.'; },
      lgoal: 'Your goal for the course', pgoal: 'e.g. speak at work with confidence, or prepare for an exam or travel',
      agreeHtml: 'I agree to the <a href="/legal">terms</a> and the <a href="/legal">privacy policy</a>.', go: 'Send request', sending: 'Sending...',
      verified: 'Email verified by Google:', noId: 'Open this page from the “Sign up with Google” button on the signup page first.',
      back: 'Back to sign-up', eName: 'Enter your name (at least two letters).', eWa: 'That WhatsApp number does not look right.',
      eGoal: 'Write your goal (at least 3 characters).', eAgree: 'Please accept the terms and the privacy policy first.',
      okH: "You're registered ✓", okP: "A member of the STEPSY team will contact you on WhatsApp to set your start date and level.",
      exH: 'You already have an account', exP: 'This email is already registered with us. Sign in instead of creating a new account.', login: 'Sign in',
      err: 'We could not send your request. Try again.'
    }
  };
  var t = T[lang] || T.ar;

  function ident() {
    if (qs.get('demo') === '1' && PREVIEW) return { email: qs.get('email') || 'student@example.com', name: qs.get('name') || 'Mostafa Reda', token: 'demo' };
    try { return JSON.parse(sessionStorage.getItem('stepsy-g') || 'null'); } catch (e) { return null; }
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = (lang === 'en' ? 'Finish your sign-up | STEPSY English' : 'كمّل تسجيلك | STEPSY English');
    [].forEach.call(document.querySelectorAll('[data-j]'), function (el) {
      var k = el.getAttribute('data-j'); if (t[k] != null) el.textContent = t[k];
    });
    [].forEach.call(document.querySelectorAll('[data-j-ph]'), function (el) {
      var k = el.getAttribute('data-j-ph'); if (t[k] != null) el.setAttribute('placeholder', t[k]);
    });
    var at = document.getElementById('jgAgreeTxt');
    if (at && t.agreeHtml) at.innerHTML = t.agreeHtml;
    var lb = document.getElementById('langb'); if (lb) lb.textContent = lang === 'en' ? 'عربي' : 'EN';
  }

  function fillCC() {
    var sel = document.getElementById('jgCC'); if (!sel) return;
    var list = (window.CC_ARAB || []).map(function (c) { return Object.assign({ arab: 1 }, c); }).concat(window.CC_REST || []);
    var pref = 'EG';
    try { var det = (window.__detCC || ''); if (det) pref = det; } catch (e) {}
    sel.innerHTML = list.map(function (c) {
      /* the same shape the signup form uses: the country flag, then the dial code */
      var fl = '';
      try { fl = String.fromCodePoint.apply(null, [].map.call(c.i, function (ch) { return 0x1F1E6 + ch.charCodeAt(0) - 65; })) + ' '; } catch (e) {}
      return '<option value="' + c.i + '" data-d="' + c.d + '" data-min="' + c.min + '" data-max="' + c.max + '"' + (c.i === pref ? ' selected' : '') + '>' + fl + '+' + c.d + '</option>';
    }).join('');
    fetch('/api/country', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      var m = /\(([A-Z]{2})\)\s*$/.exec(String(j.country || ''));
      if (m) { var o = sel.querySelector('option[value="' + m[1] + '"]'); if (o) sel.value = m[1]; }
    }).catch(function () {});
  }

  function setErr(n, v) {
    var e = document.querySelector('.jg-e[data-e="' + n + '"]');
    var i = document.querySelector('[name="' + n + '"]') || document.getElementById(n === 'agree' ? 'jgAgree' : '');
    if (e) e.textContent = v || '';
    if (i) i.classList.toggle('bad', !!v);
  }


  /* leaving for the terms page happens in this tab; keep the half-filled form so Back returns
     to it exactly as it was (the home and /join forms keep theirs under the same idea) */
  var DK = 'stepsy-jg-draft';
  function draftSave(form) {
    var d = {};
    ['name', 'wa', 'goal', 'promo'].forEach(function (n) { var i = form.querySelector('[name=' + n + ']'); if (i) d[n] = i.value; });
    try { sessionStorage.setItem(DK, JSON.stringify(d)); } catch (e) {}
  }
  function draftRestore(form) {
    var d = {}; try { d = JSON.parse(sessionStorage.getItem(DK) || '{}'); } catch (e) {}
    var any = false;
    Object.keys(d).forEach(function (n) { var i = form.querySelector('[name=' + n + ']'); if (i && d[n]) { i.value = d[n]; any = true; } });
    return any;
  }
  function done(kind, extra) {
    var card = document.getElementById('jgCard');
    var tick = '<div class="jg-tick"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="none" stroke="#2e9e63" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>';
    if (kind === 'exists') {
      card.innerHTML = '<div class="jg-done">' + tick + '<h2>' + t.exH + '</h2><p>' + t.exP + '</p>' +
        '<p><a class="jg-link" href="/login">' + t.login + '</a></p></div>';
    } else {
      var pr = extra && extra.promo ? '<p class="jg-okp">' + t.congrats(String(extra.promo).replace(/[<>&]/g, ''), +extra.pct || 15) + '</p>' : '';
      /* the card used to end on the message with a lot of empty space under it, so the page
         had no way out: one clear button back to the site */
      card.innerHTML = '<div class="jg-done">' + tick + '<h2>' + t.okH + '</h2><p>' + t.okP + '</p>' + pr +
        '<p class="jg-home"><a class="jg-btn-home" href="/">' + t.home + '</a></p></div>';
    }
  }

  function boot() {
    applyLang();
    fillCC();
    var id = ident();
    var card = document.getElementById('jgCard');
    var form = document.getElementById('jgForm');
    if (!id || !id.email) {
      card.innerHTML = '<div class="jg-done"><h2>' + t.noId + '</h2><p><a class="jg-link" href="/join">' + t.back + '</a></p></div>';
      return;
    }
    form.addEventListener('input', function () { draftSave(form); });
    form.addEventListener('change', function () { draftSave(form); });
    if (draftRestore(form)) { setTimeout(function () { try { form.scrollIntoView({ block: 'center' }); } catch (e) {} }, 80); }
    var chip = document.getElementById('jgId');
    chip.hidden = false;
    chip.innerHTML = '<svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/><path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"/><path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/></svg><span>' + t.verified + ' <b>' + id.email + '</b></span>';
    var nameI = document.getElementById('jgName');
    if (nameI && id.name && !nameI.value) nameI.value = id.name;
    var mailI = document.getElementById('jgMail');
    if (mailI) mailI.value = id.email;

    var plan = 'group';
    [].forEach.call(document.querySelectorAll('.jg-plan button'), function (b) {
      b.addEventListener('click', function () {
        plan = b.dataset.p;
        [].forEach.call(document.querySelectorAll('.jg-plan button'), function (x) { x.setAttribute('aria-checked', String(x === b)); });
      });
    });

    var lb = document.getElementById('langb');
    if (lb) lb.addEventListener('click', function () {
      var n = lang === 'en' ? 'ar' : 'en';
      try { localStorage.setItem('stepsy-lang', n); } catch (e) {}
      location.search = '?lang=' + n + (PREVIEW && qs.get('demo') === '1' ? '&demo=1&email=' + encodeURIComponent(id.email) + '&name=' + encodeURIComponent(id.name || '') : '');
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (nameI.value || '').trim();
      var sel = document.getElementById('jgCC');
      var opt = sel.options[sel.selectedIndex];
      /* a leading 0 is how a local number is written; drop it here, the way the manual form does */
      var wa = (document.getElementById('jgWa').value || '').replace(/[^\d]/g, '').replace(/^0+/, '');
      var goal = (document.getElementById('jgGoal').value || '').trim();
      var promo = (document.getElementById('jgPromo').value || '').trim().toUpperCase().slice(0, 40);
      var agree = document.getElementById('jgAgree').checked;
      setErr('name', ''); setErr('wa', ''); setErr('goal', ''); setErr('agree', ''); setErr('promo', '');
      var ok = true;
      if (name.length < 2) { setErr('name', t.eName); ok = false; }
      var mn = +opt.getAttribute('data-min'), mx = +opt.getAttribute('data-max');
      if (wa.length < mn || wa.length > mx) { setErr('wa', t.eWa); ok = false; }
      if (goal.length < 3) { setErr('goal', t.eGoal); ok = false; }
      if (!agree) { setErr('agree', t.eAgree); ok = false; }
      if (!ok) return;
      var btn = form.querySelector('.jg-btn'), msg = document.getElementById('jgMsg');
      btn.disabled = true; var old = btn.textContent; btn.textContent = t.sending; msg.textContent = ''; msg.className = 'jg-msg';
      /* the placement result the student already has on this device (placement.v1.js stores it
         as {level,cefr} under 'test_level') travels with the request, exactly like the manual
         form sends it, so a Google signup is not the one request with no level on it */
      var plc = null;
      try { plc = JSON.parse(localStorage.getItem('test_level') || 'null'); } catch (e) { plc = null; }
      var plcLevel = (plc && plc.level) ? (String(plc.cefr || '').trim() + ' ' + plc.level).trim() : '';
      var plcText = (plc && plc.level) ? ('CEFR ' + String(plc.cefr || '').trim() + ' · ' + plc.level + ' من 12') : '';
      var body = {
        name: name, wa: wa, cc: opt.value, ccd: opt.getAttribute('data-d'), plan: plan, goal: goal.slice(0, 600), promo: promo,
        token: id.token, lang: lang, agree: true, placement: plcText, test_level: plcLevel
      };
      fetch('/api/signup-google', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (j) {
          if (j && j.ok) { try { sessionStorage.removeItem('stepsy-g'); } catch (e) {} done('ok', j); return; }
          btn.disabled = false; btn.textContent = old;
          if (j && j.error === 'exists') { done('exists'); return; }
          if (j && j.error === 'promo') { setErr('promo', t.badpromo); var pi = document.getElementById('jgPromo'); if (pi) pi.focus(); return; }
          msg.textContent = t.err; msg.className = 'jg-msg bad';
        })
        .catch(function () { btn.disabled = false; btn.textContent = old; msg.textContent = t.err; msg.className = 'jg-msg bad'; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
