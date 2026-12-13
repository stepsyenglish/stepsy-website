/* STEPSY login page (v1).
   The drawer's «دخول» used to land on a role chooser and then on a second page. Now the form is
   here, with the three roles as tabs. A tab changes the title, the accent colour and the input
   placeholder only: signing in always goes through /api/login (ID or email), and the page you land
   on is decided by the account's real role, so a wrong tab cannot dead-end anyone. */
(function () {
  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var card = document.querySelector('.pt-login');
  if (!card) return;
  var form = card.querySelector('form');
  var btn = form ? form.querySelector('button[type=submit]') : null;
  var idIn = form ? form.querySelector('input[name=email]') : null;
  var pwIn = form ? form.querySelector('input[name=password]') : null;
  var msg = document.getElementById('lpMsg');
  var role = 'student';
  /* v5: an error comes back as /login.html?e=...&tab=<tab> - stay on the tab the person used. */
  (function restoreTab() {
    var m = /[?&]tab=(student|teacher|admin)/.exec(location.search);
    if (!m) return;
    role = m[1];
    var t = document.getElementById('lpTab');
    if (t) t.value = role;
  })();

  var L = {
    ar: {
      student: 'دخول الطلاب', teacher: 'دخول المدرسين', admin: 'دخول الإدارة',
      sub: 'اكتب الـID أو الإيميل والباسورد اللي STEPSY بعتتهملك.',
      empty: 'اكتب الـID أو الإيميل والباسورد الأول.',
      fail: 'البيانات غلط، راجع الـID أو الإيميل والباسورد.',
      limited: 'محاولات كتير. حاول بعد شوية.',
      service: 'في مشكلة مؤقتة في الدخول، جرّب تاني بعد شوية.',
      busy: 'بندخّل…'
    },
    en: {
      student: 'Student login', teacher: 'Teacher login', admin: 'Admin login',
      sub: 'Use the ID or email and the password STEPSY sent you.',
      empty: 'Enter your ID or email and password first.',
      fail: 'Those details are wrong. Check the ID or email and the password.',
      limited: 'Too many attempts. Try again in a while.',
      service: 'Sign-in is having a moment. Try again shortly.',
      busy: 'Signing in…'
    }
  };
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function say(text, ok) {
    if (!msg) return;
    msg.textContent = text || '';
    msg.className = 'pt-msg' + (text ? (ok ? ' ok' : ' err') : '');
    msg.style.display = text ? '' : 'none';
  }
  function paint() {
    var l = L[lang()];
    var h = document.getElementById('lpTitle');
    if (h) { h.removeAttribute('data-p'); h.textContent = l[role]; }
    var s = document.getElementById('lpSub');
    if (s) { s.removeAttribute('data-p'); s.textContent = l.sub; }
    card.setAttribute('data-role', role);
    var tabs = card.querySelectorAll('.lp-tab');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-role') === role;
      tabs[i].classList.toggle('on', on);
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    if (idIn) idIn.placeholder = (role === 'student' ? 'STU-1001' : role === 'teacher' ? 'TCH-1001' : 'ADM-1001') + ' / name@email.com';
  }
  var tabs = card.querySelectorAll('.lp-tab');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function () {
      role = this.getAttribute('data-role') || 'student';
      say('');
      paint();
      var t = document.getElementById('lpTab');
      if (t) t.value = role;
      if (idIn) idIn.focus();
    });
  }

  /* Sign-in is a real form submit now (action=/api/login, method=post) so the browser sees a
     submitted form and navigates: that is what makes it offer to save the password on iPhone.
     JavaScript only validates the empty case and shows the error the server sends back in ?e=. */
  var ERR = { invalid: 'fail', limited: 'limited', service: 'service' };
  (function showServerError() {
    var m = /[?&]e=([a-z]+)/.exec(location.search);
    if (!m || !ERR[m[1]]) return;
    say(L[lang()][ERR[m[1]]]);
    try {
      var u = new URL(location.href);
      u.searchParams.delete('e');
      history.replaceState(null, '', u.pathname + (u.search || ''));
    } catch (e) {}
  })();
  if (form) form.addEventListener('submit', function (e) {
    var ident = (idIn && idIn.value || '').trim();
    var pass = (pwIn && pwIn.value) || '';
    if (!ident || !pass) { e.preventDefault(); say(L[lang()].empty); return; }
    var t = document.getElementById('lpTab');
    if (t) t.value = role;
    if (btn) { btn.disabled = true; say(L[lang()].busy, true); }
  });

  /* the old «الرجوع لاختيار الدور» link belongs to the role-chooser page that no longer exists:
     login.v2.js still injects it, so take it out of the document itself on this page. */
  function dropRoleBack() {
    var card = document.querySelector('.pt-login');
    if (!card) return;
    var a = card.querySelector('a[href^="login.html"]');
    if (a && a.parentNode) a.parentNode.removeChild(a);
  }
  dropRoleBack();
  document.addEventListener('DOMContentLoaded', dropRoleBack);
  (function () {
    var n = 0, t = setInterval(function () { dropRoleBack(); if (++n > 20) clearInterval(t); }, 150);
  })();
  /* ---- forgot password (v5): the reset request lives on this page, one click from the form ---- */
  var F = {
    ar: { link: 'نسيت الباسورد؟', title: 'استرجاع الباسورد', sub: 'اكتب الإيميل المسجل عندنا وهنبعتلك لينك تغيّر الباسورد.', email: 'الإيميل', send: 'ابعتلي لينك', back: 'رجوع للدخول', busy: 'بنبعت…', sent: 'لو الإيميل ده مسجل عندنا، اللينك في السكة. راجع الإنبوكس والسبام.', bad: 'اكتب إيميل صح الأول.', fail: 'مش قادرين نبعت دلوقتي. جرّب تاني بعد شوية.' },
    en: { link: 'Forgot your password?', title: 'Reset your password', sub: 'Enter the email on your account and we will send you a link to set a new password.', email: 'Email', send: 'Send me a link', back: 'Back to sign in', busy: 'Sending…', sent: 'If that email is on an account here, the link is on its way. Check your inbox and spam.', bad: 'Enter a valid email first.', fail: 'We could not send it just now. Try again in a little while.' }
  };
  var fpWrap = document.createElement('p');
  fpWrap.className = 'pt-forgot';
  fpWrap.style.cssText = 'margin:14px 0 0;text-align:center;font-size:13.5px';
  var fpBtn = document.createElement('button');
  fpBtn.type = 'button';
  fpBtn.style.cssText = 'background:none;border:0;padding:6px 4px;color:inherit;opacity:.85;text-decoration:underline;cursor:pointer;font:inherit';
  fpWrap.appendChild(fpBtn);
  var fpPanel = document.createElement('div');
  fpPanel.className = 'pt-form';
  fpPanel.hidden = true;
  fpPanel.style.display = 'none';  /* .pt-form sets display, which beats [hidden] */
  fpPanel.style.marginTop = '10px';
  var fpH = document.createElement('p');
  fpH.style.cssText = 'font-weight:800;font-size:15px;margin:2px 0 2px;text-align:center';
  var fpS = document.createElement('p');
  fpS.className = 'pt-sub';
  fpS.style.cssText = 'text-align:center;margin:0 0 10px';
  var fpL = document.createElement('label');
  var fpLb = document.createElement('span');
  var fpIn = document.createElement('input');
  fpIn.type = 'email';
  fpIn.dir = 'ltr';
  fpIn.autocomplete = 'email';
  fpL.appendChild(fpLb); fpL.appendChild(fpIn);
  var fpSend = document.createElement('button');
  fpSend.type = 'button';
  fpSend.className = 'btn';
  var fpBack = document.createElement('button');
  fpBack.type = 'button';
  fpBack.style.cssText = 'margin-top:10px;background:none;border:0;padding:6px;color:inherit;opacity:.8;text-decoration:underline;cursor:pointer;font:inherit';
  var fpMsg = document.createElement('p');
  fpMsg.className = 'pt-msg';
  fpMsg.setAttribute('role', 'status');
  fpMsg.style.display = 'none';
  fpPanel.appendChild(fpH); fpPanel.appendChild(fpS); fpPanel.appendChild(fpL);
  fpPanel.appendChild(fpSend); fpPanel.appendChild(fpBack); fpPanel.appendChild(fpMsg);
  if (form && form.parentNode) {
    form.parentNode.insertBefore(fpWrap, form.nextSibling);
    form.parentNode.insertBefore(fpPanel, fpWrap.nextSibling);
  }
  function fpSay(text, ok) {
    fpMsg.textContent = text || '';
    fpMsg.className = 'pt-msg' + (text ? (ok ? ' ok' : ' err') : '');
    fpMsg.style.display = text ? '' : 'none';
  }
  function fpPaint() {
    var l = F[lang()];
    fpBtn.textContent = l.link;
    fpH.textContent = l.title;
    fpS.textContent = l.sub;
    fpLb.textContent = l.email;
    fpSend.textContent = l.send;
    fpBack.textContent = l.back;
    fpIn.placeholder = 'name@email.com';
  }
  function tabBar() { return document.querySelector('[role=tablist]'); }
  fpBtn.addEventListener('click', function () {
    var tb = tabBar(); if (tb) { tb.hidden = true; tb.style.display = 'none'; }
    fpPanel.hidden = false; fpPanel.style.display = '';
    fpWrap.hidden = true; fpWrap.style.display = 'none';
    if (form) { form.hidden = true; form.style.display = 'none'; }
    if (!fpIn.value && idIn && idIn.value.indexOf('@') > 0) fpIn.value = idIn.value.trim();
    fpSay('');
    fpIn.focus();
  });
  fpBack.addEventListener('click', function () {
    var tb2 = tabBar(); if (tb2) { tb2.hidden = false; tb2.style.display = ''; }
    fpPanel.hidden = true; fpPanel.style.display = 'none';
    fpWrap.hidden = false; fpWrap.style.display = '';
    if (form) { form.hidden = false; form.style.display = ''; }
    if (idIn) idIn.focus();
  });
  fpSend.addEventListener('click', function () {
    var l = F[lang()];
    var em = (fpIn.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(em)) { fpSay(l.bad, false); return; }
    fpSend.disabled = true;
    fpSay(l.busy, true);
    fetch(SB_URL + '/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + '/reset'), {
      method: 'POST',
      headers: { apikey: SB_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ email: em })
    }).then(function (r) {
      fpSend.disabled = false;
      fpSay(r.ok || r.status === 400 || r.status === 422 ? l.sent : l.fail, r.ok);
    }, function () {
      fpSend.disabled = false;
      fpSay(l.fail, false);
    });
  });
  fpPaint();
  try {
    new MutationObserver(fpPaint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  } catch (e) {}
  var fplb = document.getElementById('lang');
  if (fplb) fplb.addEventListener('click', function () { setTimeout(fpPaint, 120); setTimeout(fpPaint, 700); });

  paint();
})();
