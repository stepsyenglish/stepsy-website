/* login-native v1 - the portal's own login card signs in with a real form submit.
   student.html, teacher.html and admin.html each carry a login card, and the page bundle used to
   cancel that form's submit and sign in with fetch + location.replace. A browser can only tie a
   saved password to a submitted form: with fetch it shows the save offer and then drops it, which
   is exactly the bug "Chrome offers to save but never keeps it". /login was moved to a native POST
   on Dec 9; these three cards were not.
   The markup now posts to /api/login itself. All this script does is keep the bundle's fetch
   handler out of the way so that submit actually happens, plus the two things the browser needs at
   submit time: a real password field, and the account id kept if it was asked to be remembered. */
(function () {
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  var L = {
    ar: {
      empty: 'اكتب الـID أو الإيميل والباسورد الأول.',
      invalid: 'البيانات غلط، راجع الـID أو الإيميل والباسورد.',
      limited: 'محاولات كتير. حاول بعد شوية.',
      service: 'في مشكلة مؤقتة في الدخول، جرّب تاني بعد شوية.',
      busy: 'بندخّل…'
    },
    en: {
      empty: 'Enter your ID or email and password first.',
      invalid: 'Those details are wrong. Check the ID or email and the password.',
      limited: 'Too many attempts. Try again in a while.',
      service: 'Sign-in is having a moment. Try again shortly.',
      busy: 'Signing in…'
    }
  };

  var card = document.querySelector('.pt-login');
  var form = card && card.querySelector('form');
  if (!form) return;
  var idIn = form.querySelector('input[name=email]');
  var pwIn = form.querySelector('input[name=password]');
  if (!idIn || !pwIn) return;

  var msg = document.createElement('p');
  msg.className = 'pt-msg';
  msg.setAttribute('role', 'alert');
  msg.setAttribute('aria-live', 'polite');
  msg.style.display = 'none';
  if (form.parentNode === card) card.insertBefore(msg, form.nextSibling); else card.appendChild(msg);

  function say(text, ok) {
    msg.textContent = text || '';
    msg.className = 'pt-msg' + (text ? (ok ? ' ok' : ' err') : '');
    msg.style.display = text ? '' : 'none';
    if (card.classList) card.classList.toggle('has-err', !!text && !ok);
  }

  /* the password field has to still be a password field when the form is submitted: the show/hide
     eye turns it into a text input, and a text input is not something a browser offers to save. */
  function restorePasswordType() {
    if (pwIn.type !== 'password') pwIn.type = 'password';
  }

  /* login.v2.js keeps the account id (never the password) when "remember" is ticked; that write
     hangs off the submit event we stop below, so do it here instead. */
  function rememberId(id) {
    try {
      var cb = document.getElementById('rememberEmail');
      if (cb && cb.checked && id) localStorage.setItem('stepsy-email', id);
      else if (cb && !cb.checked) localStorage.removeItem('stepsy-email');
    } catch (e) {}
  }

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || f !== form) return;
    var ident = (idIn.value || '').trim();
    var pass = pwIn.value || '';
    if (!ident || !pass) {
      e.preventDefault();
      e.stopPropagation();
      say(L[lang()].empty);
      if (idIn) { try { (ident ? pwIn : idIn).focus(); } catch (err) {} }
      return;
    }
    restorePasswordType();
    rememberId(ident);
    /* the bundle's handler calls preventDefault and signs in with fetch; stopping the event here
       (capture, on document) keeps that handler from running, and the form submits for real. */
    e.stopPropagation();
    var btn = form.querySelector('button[type=submit]');
    if (btn) { btn.disabled = true; say(L[lang()].busy, true); }
  }, true);

  form.addEventListener('input', function () { if (msg.style.display !== 'none') say(''); });

  /* /api/login sends a wrong sign-in back as /login.html?e=... ; if a card ever lands here with
     that marker, say it in the card instead of leaving a silent form. */
  (function showServerError() {
    var m = /[?&]e=([a-z]+)/.exec(location.search);
    if (!m || !L[lang()][m[1]]) return;
    say(L[lang()][m[1]]);
    try {
      var u = new URL(location.href);
      u.searchParams.delete('e');
      u.searchParams.delete('tab');
      history.replaceState(null, '', u.pathname + (u.search || '') + u.hash);
    } catch (e) {}
  })();

})();
