/* header-bar v2 - the portal's top bar, one shape on every page.
   Right to left: the menu button, the page's action (logout / home / log in), the logo in the
   middle, the theme switch, then the language switch at the far left.
   The menu button carries two stacked icons and cross-fades between them, and the drawer slides
   in from the right edge at full width with its links settling one after another, the way
   speakeroo's menu does. The bar button is the only close control. */
(function () {
  var MENU = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
  var X = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  function css() {
    if (document.getElementById('hb-css')) return;
    var s = document.createElement('style');
    s.id = 'hb-css';
    s.textContent = [
      /* the bar is three parts: a left group, the logo, a right group. The two side columns are
         equal, so the logo sits on the bar's centre line on every page. */
      'header.nav .nav-in{display:grid!important;grid-template-columns:1fr auto 1fr!important;align-items:center!important;direction:ltr!important;column-gap:8px!important}',
      'header.nav .nav-in>.hb-left{grid-column:1!important;grid-row:1!important;justify-self:start!important;display:flex!important;align-items:center!important;gap:8px!important;direction:ltr!important;min-width:0}',
      'header.nav .nav-in>.hb-right{grid-column:3!important;grid-row:1!important;justify-self:end!important;display:flex!important;align-items:center!important;gap:8px!important;direction:ltr!important;min-width:0}',
      'header.nav .nav-in>.hb-left>*,header.nav .nav-in>.hb-right>*{margin:0!important;flex:0 0 auto}',
      /* some pages pull the menu button to the start on LTR; the bar's order is the same in both
         directions: the action first, the menu button outermost */
      'header.nav .nav-in>.hb-right>#mnBtn{order:9!important}',
      'header.nav .nav-in>.hb-right>*:not(#mnBtn){order:1!important}',
      'header.nav .nav-in>.hb-left>#lang{order:1!important}',
      'header.nav .nav-in>.hb-left>*:not(#lang){order:2!important}',
      'header.nav .nav-in>.nav-end:empty{display:none!important}',
      /* the logo keeps the theme colour and stays visible; its entrance animation is not wanted here */
      'header.nav .nav-in>.brand{grid-column:2!important;grid-row:1!important;justify-self:center!important;position:static!important;left:auto!important;right:auto!important;top:auto!important;margin:0!important;translate:none!important;transform:none!important;width:auto!important;max-width:44vw!important;color:#0b1020!important}',
      'html:not(.theme-light) header.nav .nav-in>.brand{color:#ffffff!important}',
      'header.nav .nav-in>.brand,header.nav .nav-in>.brand *{opacity:1!important}',
      'header.nav .nav-in>.brand *{animation:none!important}',
      'header.nav .nav-in>.brand svg,header.nav .nav-in>.brand img{height:22px!important;width:auto!important;max-width:44vw!important;display:block}',
      '.mn-btn .hb-ico{position:relative;display:grid;place-items:center;width:20px;height:20px}',
      '.mn-btn .hb-ico svg{grid-area:1/1;transition:opacity .2s cubic-bezier(0,0,.2,1),transform .24s cubic-bezier(.2,.8,.2,1)}',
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
      '@media(min-width:641px) and (pointer:fine){:root{--hb-dw:370px}}',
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

  function build() {
    var navIn = document.querySelector('header.nav .nav-in');
    if (!navIn) return;
    var btn = document.getElementById('mnBtn');
    if (!btn) return;
    css();
    fillBrand();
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

  function setOpen(on) {
    if (on) document.body.classList.add('mn-open');
    else document.body.classList.remove('mn-open');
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
    /* a phone fires pointerdown, pointerup and then a click, and anything can swallow the click
       (a widget's touch handler, a layout shift under the finger). The button therefore acts on
       pointerdown and the click that follows is cancelled outright, so one touch is one toggle. */
    function onBtn(e) {
      var t = e.target;
      return t && t.closest ? t.closest('#mnBtn') : null;
    }
    document.addEventListener('pointerdown', function (e) {
      if (!onBtn(e)) return;
      /* the page's own "tapped outside the drawer" handler must not see this touch: it closed the
         menu inside the same gesture, which read as "the button sometimes does nothing" */
      e.stopPropagation();
      toggle();
    }, true);
    if (!window.PointerEvent) {
      document.addEventListener('touchstart', function (e) {
        if (!onBtn(e)) return;
        toggle();
      }, { capture: true, passive: true });
    }
    document.addEventListener('touchstart', function (e) {
      lastTouchY = e.touches.length === 1 ? e.touches[0].clientY : null;
    }, { capture: true, passive: true });
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null;
      if (!t) return;
      if (t.closest('#mnBtn')) {
        /* the button already acted on pointerdown: swallow the click completely */
        e.preventDefault();
        e.stopImmediatePropagation();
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
      if (e.key === 'Escape' && document.body.classList.contains('mn-open')) setOpen(false);
    });
    window.addEventListener('resize', function () { barHeight(); });
    window.addEventListener('scroll', function () { barHeight(); }, { passive: true });
  });
  window.StepsyHeaderBar = { build: build };
})();
