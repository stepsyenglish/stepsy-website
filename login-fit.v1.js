/* STEPSY login pages — view gate + loading screen (v5).
   Two jobs, both small:
   1) The compact login layout is CSS-only and scoped to html.lf-login. This script decides when
      that class is on: only while the login card is the visible view and the portal dashboard is
      not mounted. It never measures the page and never scales anything, so it cannot fight the
      dashboard (v1/v2 zoomed .pt-main, which the student dashboard lives inside — that was the
      bug that made the portal resize on every refresh and tab change).
   2) While the page is still working out whether a stored session is real, the site's own loading
      screen (the "preparing your learning path" panel with the logo animation) covers the page,
      so the login card is never drawn for someone who is already signed in. The hold is released
      as soon as the answer is known, on every role page: student mounts .sx / body.sx-ready,
      teacher and admin mount their dashboard into #live. While #live still leads with the portal's
      own skeleton (.pt-skel as its first child) the answer is not in yet, so the panel keeps covering. A safety net
      releases the hold after 12s even if none of those signals appears, so it can never stick. */
(function () {
  var d = document.documentElement;
  var iv = null, n = 0, done = false;
  var T0 = (window.performance && performance.now) ? performance.now() : Date.now();

  function elapsed() {
    return ((window.performance && performance.now) ? performance.now() : Date.now()) - T0;
  }

  function cardEl() { return document.querySelector('.pt-login'); }

  function cardVisible() {
    var c = cardEl();
    if (!c) return false;
    var cs = getComputedStyle(c);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0' && c.offsetParent !== null;
  }

  function dashUp() {
    /* only the real dashboard counts: its greeting card (.pt-hello) or the student shell (.sx).
       The portal's own skeleton (#live .pt-skel) is still "loading", so the panel keeps covering
       instead of handing over to a skeleton two seconds before the data is there. */
    return !!(document.body.classList.contains('sx-ready') ||
              document.body.classList.contains('ad-ready') ||
              document.body.classList.contains('th-ready') ||
              document.querySelector('.sx') ||
              document.querySelector('#live .pt-hello'));
  }

  function hasToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (k.indexOf('sb-') === 0 && k.indexOf('auth-token') > -1) {
          var v = localStorage.getItem(k);
          if (v && v.length > 20) return true;
        }
      }
    } catch (e) {}
    return false;
  }

  function lang() {
    try { return localStorage.getItem('stepsy-lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  }

  /* The login card carries an inline notice (a login error, the "you were signed out" message).
     Inside the card it grows the card, and on a 657px window that is exactly the overflow the
     compact layout exists to prevent. While the compact login view is on, the notice is moved to
     sit above the card as its own line; when the dashboard takes over it is put back where the
     portal created it, so nothing outside the login view changes. */
  var hoisted = [];
  function syncNotices(on) {
    var card = document.querySelector('.pt-login');
    if (!card || !card.parentNode) return;
    var wrap = card.parentNode;
    if (on) {
      var msgs = card.querySelectorAll('.pt-msg');
      for (var i = 0; i < msgs.length; i++) {
        var m = msgs[i];
        if (m.parentNode === card) { wrap.insertBefore(m, card); hoisted.push(m); }
      }
    } else if (hoisted.length) {
      for (var j = 0; j < hoisted.length; j++) {
        var h = hoisted[j];
        if (h.parentNode === wrap) card.appendChild(h);
      }
      hoisted = [];
    }
  }

  function paintSub() {
    var el = document.getElementById('lfPreSub');
    if (el && !el.textContent) el.textContent = lang() === 'en' ? 'Preparing your learning path...' : 'بنجهز مسارك التعليمي...';
  }

  function count() {
    if (window.__lfCounted) return;
    var bar = document.getElementById('lfPreNum');
    iv = setInterval(function () {
      n = Math.min(92, n + Math.ceil(Math.random() * 11));
      if (bar) bar.textContent = n;
    }, 70);
  }

  function stopCount() { if (iv) { clearInterval(iv); iv = null; } }

  function releaseHold() {
    done = true;
    if (!d.classList.contains('lf-hold')) return;
    stopCount();
    d.classList.remove('lf-hold');
    d.classList.add('lf-pre-out');
    setTimeout(function () { d.classList.remove('lf-pre-out'); }, 520);
  }

  function sync() {
    var dash = dashUp();
    var on = !dash;
    d.classList.toggle('lf-login', on);
    syncNotices(on);
    /* the gap under the top bar is measured from the bar's own bottom edge, not from a guessed
       constant: the card then sits exactly --lf-gap below the bar in every language and width */
    if (on) {
      try {
        var nv = document.querySelector('.nav');
        if (nv) {
          var nb = Math.round(nv.getBoundingClientRect().bottom);
          if (nb > 0) d.style.setProperty('--lf-hdr', nb + 'px');
        }
      } catch (e) {}
    }
    d.setAttribute('data-login-fit', on ? 'on' : 'off');
    /* a stored session means the card is not the answer: keep covering until the dashboard is
       really up (or the portal has clearly given up on the card after 5s, or the 12s net). */
    if (d.classList.contains('lf-hold') && (dash || !hasToken() || (on && elapsed() > 5000) || elapsed() > 12000)) releaseHold();
  }

  var t = null;
  function soon(ms) { clearTimeout(t); t = setTimeout(sync, ms); }

  function start() {
    paintSub();
    if (d.classList.contains('lf-hold')) count();
    sync();
    var tick = setInterval(sync, 250);
    setTimeout(function () { clearInterval(tick); sync(); }, 12000);
    try {
      if (window.MutationObserver) {
        var mo = new MutationObserver(function () { soon(60); });
        var c = cardEl();
        if (c) mo.observe(c, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
        mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'], childList: true, subtree: true });
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
