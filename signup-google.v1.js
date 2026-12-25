/* signup-google v1 - "التسجيل بجوجل" under the signup form.

   Google only proves the email and fills the name. It creates nothing here: the person is sent
   to /join-google to finish the request (WhatsApp, plan, goal), and the admin approves it later
   like every other signup request. The manual form above it keeps working untouched.

   The client id lives in google-config.v1.js as window.STEPSY_GOOGLE_CLIENT_ID. With no id the
   block is hidden on the live site and shown on preview hosts with a caption, so the design can
   be reviewed before Google is set up. */
(function () {
  'use strict';
  var CID = String(window.STEPSY_GOOGLE_CLIENT_ID || '').trim();
  var PREVIEW = /(^|\.)pages\.dev$/.test(location.hostname);
  function langOf() {
    try { return localStorage.getItem('stepsy-lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  }
  var lang = langOf();
  var T = {
    ar: { btn: 'التسجيل بجوجل', or: 'أو', note: 'إعداد جوجل لسه مش متظبط', fail: 'مقدرناش نقرا حساب جوجل. جرب تاني أو كمل بالفورم فوق.', loading: 'بنجهّز تسجيل جوجل…', blocked: 'تسجيل جوجل مش راضي يفتح على المتصفح ده. كمّل بالفورم فوق، أو جرب من متصفح تاني.' },
    en: { btn: 'Sign up with Google', or: 'or', note: 'Google is not set up yet', fail: 'We could not read the Google account. Try again, or use the form above.', loading: 'Loading Google sign-up…', blocked: 'Google sign-up will not open in this browser. Use the form above, or try another browser.' }
  };
  var G = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/><path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"/><path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/></svg>';

  function b64url(s) {
    s = String(s).replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    try { return decodeURIComponent(escape(atob(s))); } catch (e) { return ''; }
  }

  /* The button is ours, full width, in the site's own style. A tap navigates the page to Google
     (the OAuth 2.0 id_token flow), so there is no popup to be blocked and nothing to wait for
     before the navigation: Safari on iOS cancels popups opened after any await. */
  function authUrl() {
    var nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { sessionStorage.setItem('stepsy-gnonce', nonce); } catch (e) {}
    return 'https://accounts.google.com/o/oauth2/v2/auth'
      + '?client_id=' + encodeURIComponent(CID)
      + '&redirect_uri=' + encodeURIComponent(location.origin + '/api/google-token')
      + '&response_type=id_token'
      + '&response_mode=fragment'
      + '&scope=' + encodeURIComponent('openid email profile')
      + '&nonce=' + encodeURIComponent(nonce)
      + '&prompt=select_account';
  }

  function slotFor(fm) {
    var wrap = document.createElement('div');
    wrap.className = 'sg-wrap';
    var or = document.createElement('div');
    or.className = 'sg-or';
    or.innerHTML = '<i></i><span>' + T[lang].or + '</span><i></i>';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sg-btn';
    btn.innerHTML = G + '<span>' + T[lang].btn + '</span>';
    wrap.appendChild(or);
    wrap.appendChild(btn);
    if (fm.parentNode) fm.parentNode.insertBefore(wrap, fm.nextSibling);
    /* every tap answers something: the note under the button is created on demand, never part of
       the layout, and says either what is missing or what went wrong */
    function say(text, ms) {
      var n = wrap.querySelector('.sg-note');
      if (!n) { n = document.createElement('p'); n.className = 'sg-note'; wrap.appendChild(n); }
      n.textContent = text;
      clearTimeout(n._t);
      n._t = setTimeout(function () { if (n.parentNode) n.remove(); }, ms || 4000);
    }
    btn.addEventListener('click', function () {
      if (!CID) { say(T[lang].note); return; }
      say(T[lang].loading, 4000);
      location.href = authUrl();
    });
    return { wrap: wrap, btn: btn };
  }

  function ready() {
    var now = langOf();
    if (now !== lang) {
      lang = now;
      [].forEach.call(document.querySelectorAll('.sg-wrap'), function (w) { w.remove(); });
      [].forEach.call(document.querySelectorAll('form.signup'), function (f) { delete f.dataset.sgDone; });
    }
    var forms = [].slice.call(document.querySelectorAll('form.signup')).filter(function (f) { return !f.dataset.sgDone; });
    forms.forEach(function (fm) {
      fm.dataset.sgDone = '1';
      var s = slotFor(fm);
      if (!CID) { if (!PREVIEW) s.wrap.style.display = 'none'; else s.wrap.classList.add('sg-off'); }
    });
  }


  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  var n = 0, iv = setInterval(function () { ready(); if (++n > 40) clearInterval(iv); }, 500);
  /* the form is rebuilt whenever the language is toggled (and by the page's own renders), so
     follow the DOM instead of giving up after twenty seconds; the debounce keeps it cheap */
  if (window.MutationObserver) {
    var t = null;
    var soon = function () { clearTimeout(t); t = setTimeout(ready, 120); };
    var box = document.getElementById('signup-box');
    var mo = new MutationObserver(soon);
    if (box) mo.observe(box, { childList: true, subtree: true });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  }
  window.SXGoogle = { refresh: ready, configured: !!CID };
})();
