/* Terms / privacy reader: opens the legal text in a layer on top of the current page,
   so the sign-up form (or the first-login consent screen) is never left and nothing typed is lost. */
(function () {
  var cache = {}, open = null;
  function isEn() { return document.documentElement.lang === 'en'; }
  function L(ar, en) { return isEn() ? en : ar; }
  function css() {
    if (document.getElementById('lgl-css')) return;
    var s = document.createElement('style'); s.id = 'lgl-css';
    s.textContent =
      '.lgl{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:stretch;justify-content:center;background:rgba(3,5,14,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transition:opacity .22s}' +
      '.lgl.on{opacity:1}' +
      '.lgl-box{position:relative;display:flex;flex-direction:column;width:100%;max-width:760px;max-height:100%;margin:0 auto;background:#0d1330;border:1px solid rgba(223,231,255,.14);color:#EEF1FA;overflow:hidden}' +
      '@media(min-width:700px){.lgl{padding:28px 20px}.lgl-box{border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.6)}}' +
      '.lgl-top{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 12px;border-bottom:1px solid rgba(223,231,255,.12);background:#0d1330}' +
      '.lgl-top h2{margin:0;font-size:18px;line-height:1.4}' +
      '.lgl-x{flex:0 0 auto;min-height:44px;min-width:44px;padding:8px 18px;border-radius:999px;border:1.5px solid rgba(201,211,255,.5);background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
      '.lgl-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:8px 20px 24px;overflow-wrap:anywhere}' +
      '.lgl-body h1{display:none}' +
      '.lgl-body h2{font-size:18px;margin:24px 0 8px}' +
      '.lgl-body p,.lgl-body li{color:#9AA4C4;font-size:15.5px;line-height:1.9}' +
      '.lgl-body ul{padding-inline-start:20px;margin:8px 0}' +
      '.lgl-body .meta{font-size:13px;opacity:.8}' +
      '.lgl-body a{color:#c9d3ff}' +
      '.lgl-body .jump{display:flex;flex-wrap:wrap;gap:8px 18px;margin:10px 0}' +
      '.lgl-body .sec{margin-top:22px}' +
      '.lgl-bot{flex:0 0 auto;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 84px);border-top:1px solid rgba(223,231,255,.12);background:#0d1330}' +
      '@media(min-width:700px){.lgl-bot{padding-bottom:16px}}' +
      '.lgl-bot button{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;padding:12px 18px;border-radius:14px;border:0;background:#fff;color:#1B2340;font:inherit;font-size:16px;font-weight:700;cursor:pointer}';
    document.head.appendChild(s);
  }
  function load(url, cb) {
    if (cache[url]) return cb(cache[url]);
    fetch(url, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html');
      var o = { ar: d.querySelector('.legal [data-ar]'), en: d.querySelector('.legal [data-en]') };
      if (!o.ar && !o.en) throw 0;
      cache[url] = { ar: o.ar ? o.ar.innerHTML : '', en: o.en ? o.en.innerHTML : '' };
      cb(cache[url]);
    }).catch(function () { cb(null); });
  }
  function close(fromPop) {
    if (!open) return;
    var o = open; open = null;
    document.removeEventListener('keydown', o.key, true);
    o.el.classList.remove('on');
    document.documentElement.style.overflow = o.ovH; document.body.style.overflow = o.ovB;
    setTimeout(function () { if (o.el.parentNode) o.el.parentNode.removeChild(o.el); }, 220);
    if (o.opener && o.opener.focus) { try { o.opener.focus({ preventScroll: true }); } catch (e) { } }
    if (!fromPop && history.state && history.state.stepsyLegal) { try { history.back(); } catch (e) { } }
  }

  /* the legal text ships Arabic-Indic digits (٢٠٢٦). The home page has a site-wide converter that
     turns them into latin digits, so the same text read as "2026" there and "٢٠٢٦" anywhere the
     converter is not loaded. The reader does its own conversion, so the text looks the same on
     every page that opens it. */
  var ARD = /[\u0660-\u0669\u06F0-\u06F9]/g;
  function latinDigits(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      if (ARD.test(n.nodeValue)) {
        ARD.lastIndex = 0;
        n.nodeValue = n.nodeValue.replace(ARD, function (c) {
          var k = c.charCodeAt(0);
          return String(k >= 0x0660 && k <= 0x0669 ? k - 0x0660 : k - 0x06F0);
        });
      }
      ARD.lastIndex = 0;
    }
  }
  function show(url, opener, section) {
    load(url, function (c) {
      if (!c) { window.location.href = url; return; }
      css();
      if (open) close(true);
      var en = isEn(), html = en ? (c.en || c.ar) : (c.ar || c.en);
      var title = (html.match(/<h1[^>]*>([^<]*)<\/h1>/) || [0, ''])[1];
      var el = document.createElement('div');
      el.className = 'lgl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      el.dir = en ? 'ltr' : 'rtl'; el.lang = en ? 'en' : 'ar';
      var closeTxt = L('إغلاق', 'Close'), backTxt = L('تمام، رجوع', 'Done, go back');
      el.innerHTML = '<div class="lgl-box"><div class="lgl-top"><h2></h2><button type="button" class="lgl-x" data-lgl-close></button></div>' +
        '<div class="lgl-body"></div><div class="lgl-bot"><button type="button" data-lgl-close></button></div></div>';
      el.querySelector('h2').textContent = title;
      el.querySelector('.lgl-body').innerHTML = html;
      latinDigits(el.querySelector('.lgl-body'));
      var bs = el.querySelectorAll('[data-lgl-close]'); bs[0].textContent = '✕ ' + closeTxt; bs[1].textContent = backTxt;
      el.addEventListener('click', function (e) { var ja = e.target.closest && e.target.closest('a[href^="#"]'); if (ja && el.contains(ja)) { e.preventDefault(); e.stopPropagation(); var jt = el.querySelector(ja.getAttribute('href')); if (jt) jt.scrollIntoView(); return; }
        if (e.target === el || e.target.closest('[data-lgl-close]')) close(false); });
      var key = function (e) { if (e.key === 'Escape') { e.preventDefault(); close(false); } };
      document.addEventListener('keydown', key, true);
      open = { el: el, key: key, opener: opener, ovH: document.documentElement.style.overflow, ovB: document.body.style.overflow };
      document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
      document.body.appendChild(el);
      try { history.pushState({ stepsyLegal: 1 }, '', location.href); } catch (e) { }
      /* the reader inherits the page's typeface. On a page whose webfont has not arrived yet the
         text would paint in the fallback and then reflow, which is what made the same text look
         lighter on one page than another. Wait for the fonts the page declares, then reveal;
         a page with no webfont (or one that never resolves) reveals immediately. */
      var reveal = function () { requestAnimationFrame(function () { el.classList.add('on'); }); };
      var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : null;
      if (ready && ready.then) {
        var done = false, go = function () { if (done) return; done = true; reveal(); };
        ready.then(go);
        setTimeout(go, 700);
      } else { reveal(); }
      el.querySelector('.lgl-x').focus({ preventScroll: true });
      if (section) { var tgt = el.querySelector('#' + section + (en ? '-en' : '-ar')); if (tgt) setTimeout(function () { tgt.scrollIntoView(); }, 60); }
    });
  }
  window.addEventListener('popstate', function () { if (open) close(true); });
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href');
    var m = /^(?:\/)?(legal|terms|privacy)(?:\.html)?(?:#(terms|privacy))?$/.exec(h); if (!m) return;
    e.preventDefault();
    show('legal.html', a, m[1] === 'legal' ? m[2] : m[1]);
  });
})();
