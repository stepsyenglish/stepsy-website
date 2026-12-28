/* GENERATED FILE - do not edit. Regenerate with: python3 tools/bundle.py
   Sources, in this order (sha256 of the file each line came from):
     pwa.v1.js                  sha256:a319e659c39cc380
     pwa-fix.v1.js              sha256:4f106770b9fcd7d2
   Built from the files above; tools/bundle.py --check fails if this drifts. */
/* STEPSY PWA: registers the service worker, shows the install bar, and opens a
   bottom sheet with Android / iPhone install steps. Touches no auth, API or page state. */
(function () {
  if (!('serviceWorker' in navigator) || location.protocol !== 'https:') return;

  /* updateViaCache: 'none' - the browser must never serve sw.js from its HTTP cache, so a
     new service worker always installs on the next visit. */
  /* SW_VERSION must be bumped whenever sw.js changes: a new ?v= makes the browser treat the
     registration as a brand-new service worker, and updateViaCache:'none' keeps it out of
     the HTTP cache. Cloudflare Pages caches /sw.js like any other .js, so both matter. */
  var SW_VERSION = 1;
  var swReady = navigator.serviceWorker.register('/sw.js?v=' + SW_VERSION, { scope: '/', updateViaCache: 'none' }).catch(function () {});

  var DISMISS_KEY = 'stepsy_pwa_dismiss_v1';
  var DISMISS_DAYS = 30;
  var deferred = null;
  var bar = null;
  var sheet = null;

  function lang() { return (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0 ? 'en' : 'ar'; }
  function isStandalone() {
    try { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
    catch (e) { return false; }
  }
  function dismissed() {
    try { var t = parseInt(localStorage.getItem(DISMISS_KEY) || '0', 10); return t && (Date.now() - t) < DISMISS_DAYS * 864e5; }
    catch (e) { return false; }
  }
  function remember() { try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (e) {} }
  /* Only offer the install bar to someone who has been here before: on a first visit the
     fixed bar sits over the hero and the first feature cards. */
  var VISIT_KEY = 'stepsy_pwa_visits_v1';
  var VISITS = (function () { try { var n = parseInt(localStorage.getItem(VISIT_KEY) || '0', 10) || 0; localStorage.setItem(VISIT_KEY, String(n + 1)); return n; } catch (e) { return 0; } })();
  function returning() { return VISITS >= 1; }
  function isMobile() {
    return (window.matchMedia && window.matchMedia('(max-width: 900px)').matches) ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  }
  function isIOS() {
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) return true;
    // iPadOS reports itself as a Mac; a real one also has a coarse pointer.
    try {
      return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1 &&
        window.matchMedia('(pointer: coarse)').matches;
    } catch (e) { return false; }
  }

  var COPY = {
    ar: {
      barTitle: 'ثبّت تطبيق STEPSY',
      barSub: 'أيقونة على شاشتك، وبتفتح ملء الشاشة وأسرع.',
      barBtn: 'ثبّت التطبيق',
      barClose: 'مش دلوقتي',
      sheetTitle: 'ثبّت تطبيق STEPSY',
      sheetSub: 'اختار موبايلك وهنمشي خطوة بخطوة.',
      android: 'أندرويد',
      iphone: 'آيفون',
      andBody: 'دوس الزرار تحت، وهيفتح المتصفح نافذة التثبيت. لو مش ظاهرة، من كروم: القائمة ⋮ ← «تثبيت التطبيق».',
      andBtn: 'ثبّت الآن',
      andNone: 'المتصفح ده مش بيسمح بفتح نافذة التثبيت من الزرار. من كروم على أندرويد: القائمة ⋮ ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
      iosIntro: 'التثبيت على الآيفون من سفاري بس، وبالخطوات دي:',
      s1: 'دوس زرار المشاركة في شريط سفاري تحت.',
      s2: 'اختار «إضافة إلى الشاشة الرئيسية» من القائمة.',
      s3: 'دوس «إضافة» فوق على اليمين.',
      note: 'لو فتحت الموقع من كروم على الآيفون، افتحه من سفاري الأول.',
      close: 'إغلاق'
    },
    en: {
      barTitle: 'Install the STEPSY app',
      barSub: 'An icon on your home screen: full screen and faster.',
      barBtn: 'Install app',
      barClose: 'Not now',
      sheetTitle: 'Install the STEPSY app',
      sheetSub: 'Pick your phone and follow the steps.',
      android: 'Android',
      iphone: 'iPhone',
      andBody: 'Tap the button below and the browser will open the install prompt. If you do not see it, in Chrome use the ⋮ menu, then "Install app".',
      andBtn: 'Install now',
      andNone: 'This browser cannot open the install prompt from a button. In Chrome on Android: the ⋮ menu, then "Install app" or "Add to Home screen".',
      iosIntro: 'On iPhone you install from Safari only, in these steps:',
      s1: 'Tap the Share button in the Safari toolbar.',
      s2: 'Choose "Add to Home Screen".',
      s3: 'Tap "Add" at the top right.',
      note: 'If you opened the site in Chrome on iPhone, open it in Safari first.',
      close: 'Close'
    }
  };

  var FONT = 'Cairo,Tahoma,sans-serif';
  var LINE = 'rgba(223,231,255,.18)';

  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- bottom bar ---------- */
  /* The bar's copy is written once, when it is built. The page can change language after that (the
     language switch writes <html lang> and repaints), and a bar built a moment before that kept its
     old language - English copy on an Arabic page at 360px, where the bar appears before the
     language pass has run. Keep the nodes and rewrite them when <html lang> changes. The bar's
     behaviour is unchanged: same trigger, same place, same sizes. */
  var barNodes = null;
  function syncBarLang() {
    if (!bar || !barNodes) return;
    var L = COPY[lang()];
    barNodes.title.textContent = L.barTitle;
    barNodes.sub.textContent = L.barSub;
    barNodes.btn.textContent = L.barBtn;
    barNodes.x.setAttribute('aria-label', L.barClose);
    bar.setAttribute('aria-label', L.barTitle);
  }
  function watchLang() {
    try {
      new MutationObserver(syncBarLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    } catch (e) {}
  }
  function buildBar() {
    if (bar) return bar;
    var L = COPY[lang()];
    bar = el('div', 'position:fixed;z-index:2147483000;left:0;right:0;bottom:0;width:100%;display:flex;gap:12px;align-items:center;justify-content:space-between;padding:12px 16px calc(12px + env(safe-area-inset-bottom));border:0;border-top:1px solid ' + LINE + ';border-radius:0;background:#10162A;box-shadow:0 -12px 34px rgba(0,0,0,.5);color:#EAF0FF;font-family:' + FONT + ';direction:' + (lang() === 'ar' ? 'rtl' : 'ltr') + ';');
    bar.id = 'pwaBar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', L.barTitle);

    var txt = el('div', 'min-width:0;line-height:1.5');
    var titleEl = el('div', 'font-weight:800;font-size:14px', L.barTitle);
    var subEl = el('div', 'font-size:12px;opacity:.8', L.barSub);
    txt.appendChild(titleEl);
    txt.appendChild(subEl);

    var actions = el('div', 'display:flex;align-items:center;gap:8px;flex:0 0 auto');
    var btn = el('button', 'border:0;border-radius:12px;min-height:44px;padding:10px 14px;font-family:inherit;font-weight:700;font-size:13px;color:#fff;background:linear-gradient(135deg,#2F4FD8,#4A6BFF);cursor:pointer;white-space:nowrap', L.barBtn);
    btn.type = 'button';
    btn.addEventListener('click', function () { openSheet(); });
    var x = el('button', 'border:0;background:transparent;color:#EAF0FF;opacity:.6;font-size:16px;cursor:pointer;padding:6px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center', '\u2715');
    x.type = 'button';
    x.setAttribute('aria-label', L.barClose);
    x.addEventListener('click', function () { hideBar(true); });
    actions.appendChild(btn); actions.appendChild(x);
    barNodes = { title: titleEl, sub: subEl, btn: btn, x: x };

    bar.appendChild(txt); bar.appendChild(actions);
    document.body.appendChild(bar);
    document.body.style.paddingBottom = (bar.offsetHeight + 18) + 'px';
    return bar;
  }
  function hideBar(persist) {
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    bar = null;
    document.body.style.paddingBottom = '';
    if (persist) remember();
  }

  /* ---------- iPhone illustration (mock of Safari share sheet) ---------- */
  function iosArt() {
    var wrap = el('div', 'margin:12px 0 4px;border-radius:14px;background:#0B1122;border:1px solid ' + LINE + ';padding:10px');
    wrap.innerHTML =
      '<svg viewBox="0 0 300 168" width="100%" height="auto" role="img" aria-label="Safari share button and Add to Home Screen" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#4A6BFF"/></marker></defs>' +
      // Safari toolbar
      '<rect x="6" y="8" width="288" height="40" rx="12" fill="#1B2340" stroke="rgba(223,231,255,.18)"/>' +
      '<g fill="none" stroke="#9AA7C7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M52 22 v12 M48 26 l4-4 4 4"/><rect x="44" y="34" width="16" height="6" rx="2"/>' +
      '<path d="M140 34 h16 M148 26 v16"/>' +
      '<circle cx="212" cy="28" r="5"/><path d="M224 34 h16"/>' +
      '</g>' +
      // highlight ring on the share button
      '<circle cx="52" cy="30" r="17" fill="none" stroke="#4A6BFF" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="22" cy="30" r="9" fill="#4A6BFF"/><text x="22" y="34" text-anchor="middle" font-family="Cairo,Tahoma,sans-serif" font-size="11" font-weight="700" fill="#fff">1</text>' +
      '<line x1="31" y1="30" x2="44" y2="30" stroke="#4A6BFF" stroke-width="2" marker-end="url(#ar)"/>' +
      // share sheet
      '<rect x="6" y="58" width="288" height="102" rx="14" fill="#161D33" stroke="rgba(223,231,255,.18)"/>' +
      '<rect x="20" y="72" width="120" height="9" rx="4" fill="#2A3350"/>' +
      '<g>' +
      '<rect x="20" y="90" width="260" height="26" rx="8" fill="#1B2340"/>' +
      '<rect x="20" y="120" width="260" height="26" rx="8" fill="#1B2340" stroke="#4A6BFF" stroke-width="2"/>' +
      '<rect x="32" y="97" width="12" height="12" rx="3" fill="none" stroke="#9AA7C7" stroke-width="1.6"/><rect x="34" y="125" width="12" height="12" rx="3" fill="none" stroke="#EAF0FF" stroke-width="1.6"/><path d="M40 128 v6 M37 131 h6" stroke="#EAF0FF" stroke-width="1.6"/>' +
      '<rect x="54" y="99" width="86" height="7" rx="3" fill="#9AA7C7"/>' +
      '<rect x="54" y="128" width="120" height="7" rx="3" fill="#EAF0FF"/>' +
      '</g>' +
      '<circle cx="268" cy="133" r="9" fill="#4A6BFF"/><text x="268" y="137" text-anchor="middle" font-family="Cairo,Tahoma,sans-serif" font-size="11" font-weight="700" fill="#fff">2</text>' +
      '<line x1="256" y1="133" x2="243" y2="133" stroke="#4A6BFF" stroke-width="2" marker-end="url(#ar)"/>' +
      '<circle cx="268" cy="84" r="9" fill="#4A6BFF"/><text x="268" y="88" text-anchor="middle" font-family="Cairo,Tahoma,sans-serif" font-size="11" font-weight="700" fill="#fff">3</text>' +
      '<line x1="256" y1="84" x2="232" y2="84" stroke="#4A6BFF" stroke-width="2" marker-end="url(#ar)"/>' +
      '</svg>';
    return wrap;
  }

  /* ---------- bottom sheet ---------- */
  function openSheet() {
    if (sheet) return;
    var L = COPY[lang()];
    var rtl = lang() === 'ar';

    var overlay = el('div', 'position:fixed;inset:0;z-index:2147483001;background:rgba(4,7,16,.62);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)');
    overlay.id = 'pwaSheet';
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSheet(); });

    var panel = el('div', 'position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:linear-gradient(180deg,#161D33,#0D1324);border-top:1px solid ' + LINE + ';border-radius:20px 20px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));color:#EAF0FF;font-family:' + FONT + ';direction:' + (rtl ? 'rtl' : 'ltr') + ';box-shadow:0 -20px 50px rgba(0,0,0,.5);transform:translateY(12px);transition:transform .18s ease');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', L.sheetTitle);

    var head = el('div', 'display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px');
    var headTxt = el('div', 'min-width:0');
    headTxt.appendChild(el('div', 'font-weight:800;font-size:17px', L.sheetTitle));
    headTxt.appendChild(el('div', 'font-size:12.5px;opacity:.75;margin-top:2px', L.sheetSub));
    var closeBtn = el('button', 'flex:0 0 auto;border:1px solid ' + LINE + ';background:transparent;color:#EAF0FF;opacity:.8;font-size:15px;cursor:pointer;padding:6px 10px;border-radius:10px', '\u2715');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', L.close);
    closeBtn.addEventListener('click', closeSheet);
    head.appendChild(headTxt); head.appendChild(closeBtn);

    var tabs = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px');
    var body = el('div', 'min-height:150px');

    var andTab = el('button', 'display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 8px;border-radius:12px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + LINE + ';background:#141B30;color:#EAF0FF');
    andTab.type = 'button';
    andTab.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#3DDC84" d="M6 9h12v9a2 2 0 0 1-2 2h-1v3h-2v-3h-2v3H9v-3H8a2 2 0 0 1-2-2V9Zm-2 .5A1.5 1.5 0 0 1 5.5 8h.5v9h-.5A1.5 1.5 0 0 1 4 15.5v-6Zm16 0A1.5 1.5 0 0 1 20 11v4.5a1.5 1.5 0 0 1-1.5 1.5H18V8h.5A1.5 1.5 0 0 1 20 9.5ZM8.4 5.2 7.5 3.6l.9-.5.9 1.7a6 6 0 0 1 3.4 0l.9-1.7.9.5-.9 1.6A5.6 5.6 0 0 1 17 7H7a5.6 5.6 0 0 1 1.4-1.8ZM9.5 5.6a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2Zm5 0a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2Z"/></svg><span>' + L.android + '</span>';
    var iosTab = el('button', 'display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 8px;border-radius:12px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + LINE + ';background:#141B30;color:#EAF0FF');
    iosTab.type = 'button';
    iosTab.innerHTML = '<svg width="16" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EAF0FF" d="M16.7 12.9c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.5 2 1-.1 1.4-.7 2.6-.7 1.2 0 1.6.7 2.6.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.8-2.2-2.9ZM14.6 6.6c.6-.7 1-1.7.9-2.6-.9 0-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.3Z"/></svg><span>' + L.iphone + '</span>';

    function paint(which) {
      var active = 'display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 8px;border-radius:12px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid #4A6BFF;background:linear-gradient(135deg,rgba(47,79,216,.35),rgba(74,107,255,.28));color:#fff';
      var idle = 'display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 8px;border-radius:12px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + LINE + ';background:#141B30;color:#EAF0FF';
      andTab.style.cssText = which === 'android' ? active : idle;
      iosTab.style.cssText = which === 'ios' ? active : idle;
      andTab.setAttribute('aria-selected', which === 'android' ? 'true' : 'false');
      iosTab.setAttribute('aria-selected', which === 'ios' ? 'true' : 'false');
      body.innerHTML = '';
      if (which === 'android') {
        body.appendChild(el('p', 'margin:0 0 12px;font-size:13.5px;line-height:1.9;opacity:.85', deferred ? L.andBody : L.andNone));
        if (deferred) {
          var go = el('button', 'width:100%;border:0;border-radius:14px;padding:14px;font-family:inherit;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(135deg,#2F4FD8,#4A6BFF);cursor:pointer', L.andBtn);
          go.type = 'button';
          go.addEventListener('click', async function () {
            if (!deferred) { paint('android'); return; }
            deferred.prompt();
            try { await deferred.userChoice; } catch (e) {}
            deferred = null;
            closeSheet();
            hideBar(true);
          });
          body.appendChild(go);
        }
      } else {
        body.appendChild(el('p', 'margin:0 0 10px;font-size:13.5px;line-height:1.9;opacity:.85', L.iosIntro));
        var ol = el('div', 'display:flex;flex-direction:column;gap:10px');
        [[ '1', L.s1 ], [ '2', L.s2 ], [ '3', L.s3 ]].forEach(function (p) {
          var row = el('div', 'display:flex;gap:10px;align-items:flex-start');
          row.appendChild(el('span', 'flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:#4A6BFF;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center;margin-top:2px', p[0]));
          row.appendChild(el('span', 'font-size:13.5px;line-height:1.8', p[1]));
          ol.appendChild(row);
        });
        body.appendChild(ol);
        body.appendChild(iosArt());
        body.appendChild(el('p', 'margin:6px 0 0;font-size:12px;opacity:.6', L.note));
      }
    }
    andTab.addEventListener('click', function () { paint('android'); });
    iosTab.addEventListener('click', function () { paint('ios'); });

    tabs.appendChild(andTab); tabs.appendChild(iosTab);
    panel.appendChild(head); panel.appendChild(tabs); panel.appendChild(body);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
    sheet = overlay;
    requestAnimationFrame(function () { panel.style.transform = 'translateY(0)'; });
    paint(isIOS() ? 'ios' : 'android');
  }

  function closeSheet() {
    if (!sheet) return;
    var o = sheet;
    sheet = null;
    if (o.parentNode) o.parentNode.removeChild(o);
  }

  function show(which) {
    if (isStandalone() || dismissed() || !isMobile() || !returning()) return;
    buildBar();
  }

  watchLang();

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    show();
  });
  window.addEventListener('appinstalled', function () { deferred = null; closeSheet(); hideBar(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

  if (isIOS() && !isStandalone()) {
    window.addEventListener('load', function () { setTimeout(function () { show(); }, 900); });
  }

  /* The assistant panel opens over the same bottom edge; step out of its way. */
  function watchAssistant() {
    var p = document.getElementById('stPanel');
    if (!p) return false;
    var stepped = false;
    var check = function () {
      var open = false;
      try { open = getComputedStyle(p).display !== 'none'; } catch (e) {}
      if (open && bar) { hideBar(false); stepped = true; }
      else if (!open && stepped) {
        stepped = false;
        if (!isStandalone() && !dismissed() && isMobile() && returning()) buildBar();
      }
    };
    try { new MutationObserver(check).observe(p, { attributes: true, attributeFilter: ['style', 'class'] }); } catch (e) {}
    check();
    return true;
  }
  if (!watchAssistant()) {
    var tries = 0;
    var t = setInterval(function () { if (watchAssistant() || ++tries > 20) clearInterval(t); }, 400);
  }

  swReady.then(function () { return navigator.serviceWorker.ready; }).then(function () {
    document.documentElement.setAttribute('data-pwa', 'ready');
  }).catch(function () {});
})();

/* STEPSY install bar v1 - audit item 17b. Watches for the bar pwa.v1.js builds and gives it
   real layout space: --pwa-bar-h, a body padding, and a class so CSS can lift the chat bubble. */
(function(){
  var html=document.documentElement, obs=null;
  function apply(){
    var body=document.body; if(!body) return;
    var bar=document.getElementById('pwaBar');
    if(bar){
      var h=Math.round(bar.getBoundingClientRect().height)||0;
      if(!h) return;
      html.style.setProperty('--pwa-bar-h',h+'px');
      html.classList.add('pwa-bar-on');
      var want=(h+16)+'px';
      if(body.style.paddingBottom!==want) body.style.paddingBottom=want;
    } else {
      if(html.classList.contains('pwa-bar-on')){
        html.classList.remove('pwa-bar-on');
        html.style.removeProperty('--pwa-bar-h');
        body.style.paddingBottom='';
      }
    }
  }
  function start(){
    if(!obs) obs=new MutationObserver(apply);
    obs.observe(document.body,{childList:true,subtree:false});
    addEventListener('resize',apply);
    addEventListener('orientationchange',apply);
    apply();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
