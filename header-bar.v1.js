/* header-bar v2 - the portal's top bar, one shape on every page.
   Right to left: the menu button, the page's action (logout / home / log in), the logo in the
   middle, the theme switch, then the language switch at the far left.
   The menu button carries two stacked icons and cross-fades between them, and the drawer slides
   in from the right edge at full width with its links settling one after another, the way
   speakeroo's menu does. The bar button is the only close control. */
(function () {
  var MENU = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
  var X = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  /* the light/dark switch is drawn, not a text glyph: a glyph depends on the device having an emoji
     font, and without one the moon showed as an empty box. Same size and weight on every page. */
  var SUN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';

  /* bar.v1.css carries the same rules as a normal stylesheet, linked from the page's head, so the
     bar is laid out on the first painted frame instead of snapping into place after DOMContentLoaded.
     The injected copy below stays as the fallback for a page that does not link the file. */
  function hasBarSheet() {
    return !!document.querySelector('link[rel="stylesheet"][href*="bar.v1.css"]');
  }

  function css() {
    if (document.getElementById('hb-css') || hasBarSheet()) return;
    var s = document.createElement('style');
    s.id = 'hb-css';
    s.textContent = [
      /* the bar is three parts: a left group, the logo, a right group. The two side columns are
         equal, so the logo sits on the bar's centre line on every page. */
      'header.nav .nav-in{display:grid!important;grid-template-columns:1fr auto 1fr!important;align-items:center!important;direction:ltr!important;column-gap:8px!important}',
      'header.nav .nav-in>.hb-left{position:relative!important;z-index:2!important;grid-column:1!important;grid-row:1!important;justify-self:start!important;display:flex!important;align-items:center!important;gap:8px!important;direction:ltr!important;min-width:0}',
      'header.nav .nav-in>.hb-right{position:relative!important;z-index:2!important;grid-column:3!important;grid-row:1!important;justify-self:end!important;display:flex!important;align-items:center!important;gap:8px!important;direction:ltr!important;min-width:0}',
      'header.nav .nav-in>.hb-left>*,header.nav .nav-in>.hb-right>*{margin:0!important;flex:0 0 auto}',
      /* some pages pull the menu button to the start on LTR; the bar's order is the same in both
         directions: the action first, the menu button outermost */
      'header.nav .nav-in>.hb-right>#mnBtn{order:9!important}',
      'header.nav .nav-in>.hb-right>*:not(#mnBtn){order:1!important}',
      'header.nav .nav-in>.hb-left>#lang{order:1!important}',
      'header.nav .nav-in>.hb-left>*:not(#lang){order:2!important}',
      'header.nav .nav-in>.nav-end:empty{display:none!important}',
      /* the logo keeps the theme colour and stays visible; its entrance animation is not wanted here */
      'header.nav .nav-in>.brand{grid-column:2!important;grid-row:1!important;justify-self:center!important;position:relative!important;left:auto!important;right:auto!important;top:auto!important;margin:0!important;translate:none!important;transform:none!important;width:auto!important;max-width:44vw!important;color:#0b1020!important}',
      'html:not(.theme-light) header.nav .nav-in>.brand{color:#ffffff!important}',
      'header.nav .nav-in>.brand,header.nav .nav-in>.brand *{opacity:1!important}',
      'header.nav .nav-in>.brand *{animation:none!important}',
      'header.nav .nav-in>.brand svg,header.nav .nav-in>.brand img{height:22px!important;width:auto!important;max-width:44vw!important;display:block}',
      '.mn-btn .hb-ico{position:relative;display:grid;place-items:center;width:20px;height:20px}',
      '.mn-btn .hb-ico svg{grid-area:1/1;transition:opacity .2s cubic-bezier(0,0,.2,1),transform .24s cubic-bezier(.2,.8,.2,1)}',
      /* a close that happens while the icons are still cross-fading can leave them blended into a
         shape that is neither three lines nor an X; the snap class ends the transition at once */
      'html.hb-icon-snap .mn-btn .hb-ico svg{transition:none!important}',
      '.mn-btn .hb-ico .hb-x{opacity:0;transform:rotate(-45deg) scale(.65)}',
      'body.mn-open .mn-btn .hb-ico .hb-menu{opacity:0;transform:rotate(45deg) scale(.65)}',
      'body.mn-open .mn-btn .hb-ico .hb-x{opacity:1;transform:none}',
      /* the panel opens under the bar, the way the reference does, so the bar keeps the button
         that turned into an X and the logo stays visible while the menu is open */
      '.mn-drawer{position:fixed!important;top:var(--hb-bar,71px)!important;bottom:0!important;overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:none;-ms-overflow-style:none;box-sizing:border-box!important;left:auto!important;right:0!important;inset-inline-start:auto!important;inset-inline-end:auto!important;width:100vw!important;min-width:100vw!important;max-width:100vw!important;border-left:1px solid var(--line)!important;border-right:0!important;transform:translateX(100%)!important;opacity:0;visibility:hidden;transition:transform .26s cubic-bezier(.2,.8,.2,1),opacity .2s cubic-bezier(0,0,.2,1),visibility .26s!important}',
      '[dir=rtl] .mn-drawer{transform:translateX(100%)!important}',
      'body.mn-open .mn-drawer{transform:translateX(0)!important;opacity:1;visibility:visible!important}',
      '[dir=rtl] body.mn-open .mn-drawer{transform:translateX(0)!important}',
      /* the bar button is the only close control, no second X inside the drawer */
      '.mn-drawer .mn-x,#mnClose{display:none!important}',
      '.mn-scrim{top:var(--hb-bar,71px)!important}',
      /* Tuffy: the logo sits on the drawer's centre line */
      /* the list keeps its own height: a shrinking flex child clips the last links instead of
         letting the drawer scroll to them */
      '.mn-drawer::-webkit-scrollbar{width:0!important;height:0!important}',
      '.mn-drawer .mn-links{flex:0 0 auto!important;overflow:visible!important}',
      /* The original bar stays visible. The drawer starts just below it and the same button closes it. */
      'body.mn-open header.nav{z-index:1001!important}',
      'body.mn-open{overflow:hidden!important}',
      /* on a desktop the panel keeps the width it always had on the live site, 370px, and it
         slides in from the right edge the menu button now sits on */
      '@media(min-width:641px){:root{--hb-dw:370px}}',
      '@media(max-width:640px),(pointer:coarse){html.hb-drawer-open{overflow:hidden!important;overscroll-behavior-y:none}#mnDrawer{height:calc(100dvh - var(--hb-bar,71px))!important;padding-bottom:calc(88px + env(safe-area-inset-bottom, 0px))!important}}',
      '#mnDrawer .mn-head{display:none!important}',
      /* Keep keyboard focus visible as an underline, not as a filled or outlined row. */
      '#mnDrawer .mn-links a{-webkit-tap-highlight-color:transparent}',
      '#mnDrawer .mn-links a:not(.mn-login):not(.on):is(:hover,:focus,:active){background:transparent!important;border-color:transparent!important;box-shadow:none!important}',
      '#mnDrawer .mn-links a:is(:focus,:active){outline:none!important}',
      '#mnDrawer .mn-links a:focus-visible{text-decoration:underline!important;text-underline-offset:.2em}',
      '#mnDrawer .mn-links a.mn-login:is(:hover,:focus,:active){filter:none!important;border-color:rgba(255,255,255,.22)!important;box-shadow:0 14px 28px -14px rgba(47,79,216,.85),0 0 0 1px rgba(255,255,255,.08) inset!important}',
      'html.theme-light #mnDrawer .mn-links a.mn-login:is(:hover,:focus,:active){border-color:rgba(47,79,216,.42)!important;box-shadow:0 14px 26px -14px rgba(47,79,216,.75),0 0 0 1px rgba(255,255,255,.10) inset!important}',
      '.mn-drawer .mn-links a{transition:opacity .22s cubic-bezier(0,0,.2,1),transform .22s cubic-bezier(.2,.8,.2,1)}',
      'body:not(.mn-open) .mn-drawer .mn-links a{opacity:0;transform:translateY(8px)}',
      'body.mn-open .mn-drawer .mn-links a{opacity:1;transform:none}',
      '.mn-drawer .mn-links a:nth-child(1){transition-delay:20ms}',
      '.mn-drawer .mn-links a:nth-child(2){transition-delay:40ms}',
      '.mn-drawer .mn-links a:nth-child(3){transition-delay:60ms}',
      '.mn-drawer .mn-links a:nth-child(4){transition-delay:80ms}',
      '.mn-drawer .mn-links a:nth-child(5){transition-delay:100ms}',
      '.mn-drawer .mn-links a:nth-child(6){transition-delay:120ms}',
      '.mn-drawer .mn-links a:nth-child(7){transition-delay:140ms}',
      '.mn-drawer .mn-links a:nth-child(8){transition-delay:160ms}',
      /* narrow bars: the logo shrinks so it never runs into the menu button */
      'header.nav .nav-in #mnBtn{min-width:44px!important;min-height:44px!important}',
      '@media (max-width:520px){header.nav .nav-in>.brand svg,header.nav .nav-in>.brand img{height:16px!important}header.nav .nav-in>.hb-right{gap:4px!important}header.nav #navLogout{padding-inline:9px!important}}',
      '@media(max-width:359px){header.nav .nav-in>.brand svg{height:20px!important;width:auto!important}}',
      /* The home hero owns the original scroll fade. Other pages always show their wordmark. */
      'body.hb-home header.nav .nav-in{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)!important}',
      'body.hb-home header.nav .nav-in>.brand{opacity:var(--navlogo,0)!important;visibility:hidden;transition:opacity .25s ease!important}',
      'html.nav-logo-visible body.hb-home header.nav .nav-in>.brand{visibility:visible}',
      'body.hb-home header.nav .nav-in>.brand svg{height:26px!important;max-width:26vw!important}',
      '@media(max-width:520px){body.hb-home header.nav .nav-in>.brand svg{height:21px!important}}',

      '@media(prefers-reduced-motion:reduce){.mn-btn .hb-ico svg,.mn-drawer,.mn-drawer .mn-links a{transition:none!important}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* the logo is a live SVG the pages render from [data-logo]; fill it if the page did not */
  function fillBrand() {
    if (!window.STEPSY_LOGO) return;
    var all = document.querySelectorAll('[data-logo]');
    for (var i = 0; i < all.length; i++) {
      if (!all[i].children.length) {
        try { all[i].innerHTML = window.STEPSY_LOGO(all[i].getAttribute('data-logo') || 'nav'); } catch (e) {}
      }
    }
  }

  function group(navIn, cls, before) {
    var g = navIn.querySelector(':scope>.' + cls);
    if (!g) {
      g = document.createElement('div');
      g.className = cls;
      navIn.insertBefore(g, before || null);
    }
    return g;
  }


  /* ---------- pages that never had the portal bar ----------
     about, ielts, legal, policy, learn-english-online, level-test, join, placement, 404 and
     offline carry their own small header or none at all, so the bar is built here instead of
     being restyled. It keeps the same shape as the home bar: language and theme on the left,
     the wordmark in the middle, log in then the menu button on the right, and the same drawer
     under the bar. Nothing is built on a page that already has header.nav. */
  function hbAutoCss() {
    if (document.getElementById('hb-auto-css') || hasBarSheet()) return;
    var s = document.createElement('style');
    s.id = 'hb-auto-css';
    s.textContent = [
      'body.hb-auto{padding-top:92px!important}',
      'body.hb-auto header.nav{position:fixed!important;top:12px!important;left:0!important;right:0!important;z-index:1000!important;display:flex!important;justify-content:center!important;padding:0 12px!important;margin:0!important;background:none!important}',
      'body.hb-auto header.nav .nav-in{display:grid!important;grid-template-columns:1fr auto 1fr!important;align-items:center!important;gap:8px!important;width:100%!important;max-width:1060px!important;box-sizing:border-box!important;padding:7px 8px 7px 14px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.14)!important;background:rgba(11,16,32,.9)!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);direction:ltr!important;margin:0!important}',
      'html.theme-light body.hb-auto header.nav .nav-in{background:rgba(255,255,255,.92)!important;border-color:rgba(17,24,39,.12)!important}',
      'body.hb-auto .hb-left,body.hb-auto .hb-right{display:flex!important;align-items:center!important;gap:8px!important;min-width:0;direction:ltr!important}',
      'body.hb-auto .hb-left{grid-column:1!important;justify-self:start!important}',
      'body.hb-auto .hb-right{grid-column:3!important;justify-self:end!important}',
      'body.hb-auto header.nav .brand{grid-column:2!important;justify-self:center!important;display:flex!important;align-items:center!important;color:#fff!important;text-decoration:none}',
      'html.theme-light body.hb-auto header.nav .brand{color:#0b1020!important}',
      'body.hb-auto header.nav .brand svg{height:22px!important;width:auto!important;display:block}',
      'body.hb-auto .hb-btn{appearance:none;-webkit-appearance:none;border:1px solid rgba(255,255,255,.24);background:transparent;color:#e9ecf5!important;border-radius:999px;height:38px;min-width:44px;padding:0 12px;font:inherit;font-size:13px;font-weight:700;display:grid;place-items:center;cursor:pointer;line-height:1}',
      'html.theme-light body.hb-auto .hb-btn{color:#0b1020!important;border-color:rgba(17,24,39,.18)}',
      'body.hb-auto .hb-login{display:grid;place-items:center;height:38px;padding:0 16px;border-radius:999px;font-weight:800;font-size:13px;text-decoration:none;color:#fff!important;background:linear-gradient(135deg,#2f4fd8,#6b46f0);border:1px solid transparent}',
      'body.hb-auto #mnBtn{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;display:grid;place-items:center;border-radius:999px;border:1px solid rgba(255,255,255,.24);background:transparent;color:#e9ecf5!important;cursor:pointer;padding:0}',
      'html.theme-light body.hb-auto #mnBtn{color:#0b1020!important;border-color:rgba(17,24,39,.18)}',
      'body.hb-auto #mnBtn svg{display:block}',
      'body.hb-auto .mn-drawer,.mn-drawer.hb-built{background:#0b1020!important}',
      'html.theme-light body.hb-auto .mn-drawer,html.theme-light .mn-drawer.hb-built{background:#fff!important}',
      '.mn-drawer.hb-built .mn-links,body.hb-auto .mn-links{display:flex!important;flex-direction:column!important;gap:6px!important;padding:10px 14px 26px!important;margin:0!important;list-style:none}',
      '.mn-drawer.hb-built .mn-links a,body.hb-auto .mn-links a{display:flex!important;align-items:center!important;gap:10px!important;padding:14px 16px!important;border-radius:16px!important;text-decoration:none!important;font-weight:700!important;font-size:15px!important;color:#e9ecf5!important;border:1px solid rgba(255,255,255,.09)!important;background:rgba(255,255,255,.03)!important}',
      'html.theme-light .mn-drawer.hb-built .mn-links a,html.theme-light body.hb-auto .mn-links a{color:#0b1020!important;border-color:rgba(17,24,39,.1)!important;background:rgba(17,24,39,.03)!important}',
      '.mn-drawer.hb-built .mn-links a.hb-primary,body.hb-auto .mn-links a.hb-primary{background:linear-gradient(135deg,#2f4fd8,#6b46f0)!important;border-color:transparent!important;color:#fff!important}',
      '.mn-drawer.hb-built .mn-links a.hb-primary svg,body.hb-auto .mn-links a.hb-primary svg{color:#fff}',
      '@media(max-width:520px){body.hb-auto{padding-top:84px!important}body.hb-auto header.nav{padding:0 10px!important}body.hb-auto .hb-login{padding:0 12px!important}body.hb-auto header.nav .brand svg{height:19px!important}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function hbLang() {
    /* a page that declares itself English in <html lang> gets English chrome, whatever the
       visitor picked before; every other page keeps the stored choice (2026-12-25) */
    try { if (String(document.documentElement.lang || '').toLowerCase().indexOf('en') === 0) return 'en'; } catch (e) {}
    try { return (localStorage.getItem('stepsy-lang') === 'en') ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  }

  function makeMenuButton(T) {
    var mn = document.createElement('button');
    mn.type = 'button'; mn.id = 'mnBtn'; mn.className = 'mn-btn';
    mn.setAttribute('aria-label', T('القائمة', 'Menu'));
    mn.setAttribute('aria-expanded', 'false');
    mn.setAttribute('aria-controls', 'mnDrawer');
    return mn;
  }

  function makeDrawer(T) {
    var LINKS = [
      ['/login', T('دخول', 'Log in'), true],
      ['/', T('الرئيسية', 'Home'), false],
      ['/about', T('عن STEPSY', 'About STEPSY'), false],
      ['/ielts', 'IELTS', false],
      ['/#courses', T('الكورسات', 'Courses'), false],
      ['/#reviews', T('آراء الطلبة', 'Student reviews'), false],
      ['/#test', T('اعرف مستواك', 'Find your level'), false],
      ['/#contact', T('تواصل معنا', 'Contact us'), false]
    ];
    var aside = document.createElement('aside');
    aside.className = 'mn-drawer hb-built'; aside.id = 'mnDrawer';
    aside.setAttribute('aria-hidden', 'true'); aside.setAttribute('inert', '');
    var nav = document.createElement('nav');
    nav.className = 'mn-links';
    LINKS.forEach(function (l) {
      var a = document.createElement('a');
      a.href = l[0]; a.textContent = l[1];
      if (l[2]) a.className = 'hb-primary';
      nav.appendChild(a);
    });
    aside.appendChild(nav);
    document.body.appendChild(aside);
    return aside;
  }

  function ensureChrome() {
    var lang = hbLang(), ar = lang !== 'en';
    var T = function (a, e) { return ar ? a : e; };
    var existing = document.querySelector('header.nav .nav-in');
    if (existing) {
      /* legal and reset already carry the bar's own markup, they only lack the menu button */
      if (!document.getElementById('mnBtn')) {
        var host = existing.querySelector('.nav-end') || existing;
        host.appendChild(makeMenuButton(T));
      }
      if (!document.getElementById('mnDrawer')) makeDrawer(T);
      return;
    }
    hbAutoCss();
    var header = document.createElement('header');
    header.className = 'nav';
    var login = document.createElement('a');
    login.className = 'hb-login';
    login.href = '/login';
    login.textContent = T('دخول', 'Log in');
    var langBtn = document.createElement('button');
    langBtn.type = 'button'; langBtn.className = 'hb-btn'; langBtn.id = 'hbLang';
    langBtn.textContent = ar ? 'EN' : 'عربي';
    var themeBtn = document.createElement('button');
    themeBtn.type = 'button'; themeBtn.className = 'hb-btn'; themeBtn.id = 'themeToggle';
    themeBtn.setAttribute('aria-label', 'theme');
    themeBtn.innerHTML = document.documentElement.classList.contains('theme-light') ? '🌙' : '☀';
    var navIn = document.createElement('div');
    navIn.className = 'wrap nav-in';
    var left = document.createElement('div'); left.className = 'hb-left';
    /* a page with no second language hides the switch instead of offering a dead button */
    if (!document.documentElement.hasAttribute('data-no-lang')) left.appendChild(langBtn);
    left.appendChild(themeBtn);
    var right = document.createElement('div'); right.className = 'hb-right';
    right.appendChild(login);
    right.appendChild(makeMenuButton(T));
    var brand = document.createElement('a');
    brand.className = 'brand'; brand.href = '/'; brand.setAttribute('aria-label', 'STEPSY');
    brand.setAttribute('data-logo', 'nav');
    navIn.appendChild(left); navIn.appendChild(brand); navIn.appendChild(right);
    header.appendChild(navIn);
    document.body.insertBefore(header, document.body.firstChild);
    document.body.classList.add('hb-auto');
    /* these pages carry a small header of their own (.navr on about and ielts, .top on the
       level test and its siblings). The bar replaces it, so it is hidden rather than stacked. */
    var olds = document.querySelectorAll('.navr, .top');
    for (var i = 0; i < olds.length; i++) {
      if (olds[i].querySelector('a[href="/"]')) olds[i].style.setProperty('display', 'none', 'important');
    }

    makeDrawer(T);

    wireTheme(themeBtn);
    if (langBtn.parentNode) wireLang(langBtn);
  }

  /* The light/dark switch: one shape and one icon on every page, the way /ielts has it. The button
     is in the markup now, so this only wires the click and paints the current mode. */
  function paintTheme(btn) {
    if (!btn) return;
    var light = document.documentElement.classList.contains('theme-light');
    var en = (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0;
    btn.innerHTML = light ? MOON : SUN;
    btn.setAttribute('aria-pressed', light ? 'true' : 'false');
    var t = en ? (light ? 'Switch to dark mode' : 'Switch to light mode')
               : (light ? 'التبديل للوضع الغامق' : 'التبديل للوضع الفاتح');
    btn.title = t; btn.setAttribute('aria-label', t);
  }

  function wireTheme(btn) {
    if (!btn || btn.getAttribute('data-hb-wired')) { paintTheme(btn); return; }
    btn.setAttribute('data-hb-wired', '1');
    btn.addEventListener('click', function () {
      var root = document.documentElement, light = root.classList.contains('theme-light');
      if (light) root.classList.remove('theme-light'); else root.classList.add('theme-light');
      try { localStorage.setItem('stepsy-theme', light ? 'dark' : 'light'); } catch (e) {}
      var m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute('content', light ? '#1B2340' : '#F4F6FC');
      paintTheme(btn);
    });
    paintTheme(btn);
  }

  function wireLang(btn) {
    if (!btn || btn.getAttribute('data-hb-wired')) return;
    btn.setAttribute('data-hb-wired', '1');
    btn.addEventListener('click', function () {
      var next = hbLang() !== 'en' ? 'en' : 'ar';
      try { localStorage.setItem('stepsy-lang', next); } catch (e) {}
      /* a page that can switch in place does it here: one tap, same scroll position, no reload */
      if (typeof window.__sySetLang === 'function') { try { window.__sySetLang(next); } catch (e) {} return; }
      /* otherwise reload, but come back to where the reader was */
      try { sessionStorage.setItem('sy-keep-scroll', String(Math.round(window.scrollY || 0))); } catch (e) {}
      location.reload();
    });
  }

  /* put the page back where it was after a language reload, once */
  function keepScroll() {
    var v = null;
    try { v = sessionStorage.getItem('sy-keep-scroll'); } catch (e) {}
    if (v === null) return;
    try { sessionStorage.removeItem('sy-keep-scroll'); } catch (e) {}
    var y = parseInt(v, 10) || 0;
    if (y < 10) return;
    var tries = 0;
    (function go() {
      window.scrollTo(0, y);
      if (Math.abs(window.scrollY - y) > 4 && tries++ < 12) setTimeout(go, 100);
    })();
  }

  /* the bar is in the markup, so its words are written here rather than at creation time */
  function relabel() {
    if (!document.body.classList.contains('hb-auto')) return;
    var ar = hbLang() !== 'en';
    var l = document.getElementById('hbLang'); if (l) l.textContent = ar ? 'EN' : 'عربي';
    var g = document.querySelector('header.nav .hb-login'); if (g) g.textContent = ar ? 'دخول' : 'Log in';
    var b = document.getElementById('mnBtn'); if (b) b.setAttribute('aria-label', ar ? 'القائمة' : 'Menu');
  }

  /* the wordmark is inline in the markup; the script only fetches it for a page that left it empty */
  function needsLogo() {
    var all = document.querySelectorAll('[data-logo]');
    for (var i = 0; i < all.length; i++) if (!all[i].children.length) return true;
    return false;
  }

  function loadLogoThenFill() {
    if (window.STEPSY_LOGO) { fillBrand(); return; }
    if (!needsLogo()) return;
    var sc = document.createElement('script');
    sc.src = '/logo.v3.js?v=2b979482';
    sc.onload = function () { fillBrand(); barHeight(); };
    document.head.appendChild(sc);
  }

  function build() {
    ensureChrome();
    var navIn = document.querySelector('header.nav .nav-in');
    if (!navIn) return;
    var btn = document.getElementById('mnBtn');
    if (!btn) return;
    css();
    /* the switch sits in the page markup; a page with no second language drops it */
    if (document.documentElement.hasAttribute('data-no-lang')) {
      var lb = document.getElementById('hbLang');
      if (lb && lb.parentNode) lb.parentNode.removeChild(lb);
    }
    fillBrand();
    if (document.body.classList.contains('hb-auto')) loadLogoThenFill();
    /* the switches and the menu button are in the markup on every page now */
    wireTheme(navIn.querySelector('#themeBtn') || navIn.querySelector('#themeToggle') || navIn.querySelector('.theme-btn'));
    wireLang(navIn.querySelector('#hbLang'));
    relabel();
    keepScroll();
    /* the icons live on top of each other and cross-fade, so the button never jumps size */
    if (!btn.querySelector('.hb-ico')) {
      btn.innerHTML = '<span class="hb-ico">' + MENU.replace('<svg ', '<svg class="hb-menu" ') + X.replace('<svg ', '<svg class="hb-x" ') + '</span>';
    }

    var brand = navIn.querySelector('.brand');
    var left = group(navIn, 'hb-left');
    var right = group(navIn, 'hb-right');

    /* the page's own action on the right: logout when signed in, otherwise home or log in */
    var action = navIn.querySelector('#navLogout') || navIn.querySelector('.nav-home') || navIn.querySelector('#navLogin');
    if (action && action.parentNode !== right) right.appendChild(action);
    /* the menu button is the outermost control on the right, so it goes last */
    if (right.lastElementChild !== btn) right.appendChild(btn);

    /* the switches stay on the far left, language outermost */
    var lang = document.getElementById('lang') || navIn.querySelector('.lang-btn');
    var theme = navIn.querySelector('#themeBtn') || navIn.querySelector('.theme-btn');
    if (theme && theme.parentNode !== left) left.appendChild(theme);
    if (lang && left.firstElementChild !== lang) left.insertBefore(lang, left.firstChild);

    if (brand && brand.parentNode !== navIn) navIn.appendChild(brand);
    sync();
    barHeight();
    styleDrawer(document.body.classList.contains('mn-open'));
    setTimeout(function () { styleDrawer(document.body.classList.contains('mn-open')); }, 60);
  }

  function barHeight() {
    var navIn = document.querySelector('header.nav .nav-in');
    if (!navIn) return;
    var b = navIn.getBoundingClientRect();
    document.documentElement.style.setProperty('--hb-bar', Math.round(b.bottom) + 'px');
  }

  function sync() {
    var btn = document.getElementById('mnBtn');
    if (!btn) return;
    btn.setAttribute('aria-expanded', document.body.classList.contains('mn-open') ? 'true' : 'false');
  }

  function drawerEl() { return document.getElementById('mnDrawer'); }

  /* the drawer's box is written on the element itself with important priority: a page rule that
     also uses !important can no longer shrink it, drop it off the right edge or leave it
     unscrollable, and the touch stays inside it instead of scrolling the page behind */
  function styleDrawer(on) {
    var d = drawerEl();
    if (!d) return;
    barHeight();
    var S = function (k, v) { d.style.setProperty(k, v, 'important'); };
    S('position', 'fixed'); S('top', 'var(--hb-bar,71px)'); S('bottom', '0'); S('left', 'auto'); S('right', '0');
    S('padding-top', '12px');
    S('width', 'var(--hb-dw,100vw)'); S('min-width', 'var(--hb-dw,100vw)'); S('max-width', 'var(--hb-dw,100vw)');
    S('box-sizing', 'border-box'); S('z-index', '1000');
    S('overflow-y', 'auto'); S('overflow-x', 'hidden');
    S('overscroll-behavior', 'contain'); S('touch-action', 'pan-y');
    S('-webkit-overflow-scrolling', 'touch');
    S('border-left', '1px solid var(--line)'); S('border-right', '0');
    S('transition', 'transform .26s cubic-bezier(.2,.8,.2,1),opacity .2s cubic-bezier(0,0,.2,1)');
    S('opacity', on ? '1' : '0');
    S('visibility', on ? 'visible' : 'hidden');
    S('transform', on ? 'translateX(0)' : 'translateX(100%)');
    document.documentElement.classList.toggle('hb-drawer-open', on);
    if (on) document.addEventListener('touchmove', guardDrawerTouch, { capture: true, passive: false });
    else document.removeEventListener('touchmove', guardDrawerTouch, true);
  }

  var snapTimer = null;
  function setOpen(on) {
    if (on) document.body.classList.add('mn-open');
    else {
      document.body.classList.remove('mn-open');
      /* land the icon on the three-line state immediately, then let transitions back in */
      var root = document.documentElement;
      root.classList.add('hb-icon-snap');
      clearTimeout(snapTimer);
      snapTimer = setTimeout(function () { root.classList.remove('hb-icon-snap'); }, 260);
    }
    var d = drawerEl();
    if (d) {
      if (on) { d.scrollTop = 0; d.setAttribute('aria-hidden', 'false'); d.removeAttribute('inert'); }
      else { d.setAttribute('aria-hidden', 'true'); d.setAttribute('inert', ''); }
    }
    styleDrawer(on);
    sync();
    barHeight();
  }

  /* Older mobile WebKit can hand a drag at the drawer's edge to the viewport even with
     overscroll-behavior. Cancel only outside/boundary drags, leaving native drawer scrolling. */
  var lastTouchY = null;
  function guardDrawerTouch(e) {
    if (!document.body.classList.contains('mn-open') || e.touches.length !== 1) return;
    var y = e.touches[0].clientY;
    var delta = lastTouchY === null ? 0 : lastTouchY - y;
    lastTouchY = y;
    var d = drawerEl();
    if (!d || !d.contains(e.target) || d.scrollHeight <= d.clientHeight ||
        (delta < 0 && d.scrollTop <= 0) ||
        (delta > 0 && d.scrollTop + d.clientHeight >= d.scrollHeight - 1)) {
      if (e.cancelable) e.preventDefault();
    }
  }

  function toggle() { setOpen(!document.body.classList.contains('mn-open')); }

  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    build();
    /* the admin app rebuilds parts of the page after its first paint, so re-run when it does */
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; if (!document.querySelector('header.nav .hb-right #mnBtn')) build(); }, 60);
      }).observe(document.body, { childList: true, subtree: true });
      /* Legacy page code can remove mn-open (e.g. while navigating). Release the root lock too. */
      new MutationObserver(function () {
        var on = document.body.classList.contains('mn-open');
        if (on !== document.documentElement.classList.contains('hb-drawer-open')) {
          styleDrawer(on);
          sync();
        }
      }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
    /* One handler, delegated from the document in the capture phase. It survives the bar being
       rebuilt (the admin app does that), and it is the only thing that toggles: two handlers that
       each toggled made one tap either flip twice or do nothing, and iOS Safari does not send the
       same pointer/click sequence as Chrome. The pointerdown and touchstart listeners below only
       keep the gesture away from the page's own "tapped outside the drawer" handlers. */
    function onBtn(e) {
      var t = e.target;
      return t && t.closest ? t.closest('#mnBtn') : null;
    }
    document.addEventListener('pointerdown', function (e) {
      if (onBtn(e)) e.stopPropagation();
    }, true);
    document.addEventListener('touchstart', function (e) {
      if (onBtn(e)) e.stopPropagation();
      lastTouchY = e.touches.length === 1 ? e.touches[0].clientY : null;
    }, { capture: true, passive: true });
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null;
      if (!t) return;
      if (t.closest('#mnBtn')) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
        return;
      }
      if (t.closest('#mnScrim, #mnClose')) {
        e.stopPropagation();
        setOpen(false);
      } else if (t.closest('#mnDrawer a') && document.body.classList.contains('mn-open')) {
        setOpen(false);
      }
    }, true);
    document.addEventListener('keydown', function (e) {
      /* another bundle can strip body.mn-open before this runs (the page's own Escape handler),
         which used to leave the drawer box and its lock behind; the bar's own class is enough
         to know it still has a drawer to close */
      if (e.key === 'Escape' && (document.body.classList.contains('mn-open') ||
          document.documentElement.classList.contains('hb-drawer-open'))) setOpen(false);
    });
    window.addEventListener('resize', function () { barHeight(); });
    window.addEventListener('scroll', function () { barHeight(); }, { passive: true });
  });
  window.StepsyHeaderBar = {
    build: build,
    /* the page's own drawer code calls this so the bar's box and lock close with the class */
    close: function () { setOpen(false); },
    open: function () { setOpen(true); },
    isOpen: function () { return document.body.classList.contains('mn-open'); }
  };
})();
