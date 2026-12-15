/* date-inputs v1 - the browser's own date box shows the month first in some locales, prints in a
   format the rest of the site does not use, and cannot be styled to match. Every input[type=date]
   on the page becomes a text field driven by the site's own calendar (data-dp), and its .value
   keeps speaking ISO exactly as before: reading gives 2026-12-05, writing '2026-12-05' shows
   05/12/2026. Every existing read and write therefore keeps working untouched. */
(function () {
  if (!window.DMY) return;
  var DESC = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');

  function upgrade(inp) {
    if (!inp || inp.tagName !== 'INPUT') return;
    if (inp.getAttribute('data-dp-upgraded')) return;
    if (String(inp.type || '').toLowerCase() !== 'date') return;
    inp.setAttribute('data-dp-upgraded', '1');
    var iso = String(DESC.get.call(inp) || '').slice(0, 10);
    inp.type = 'text';
    inp.setAttribute('data-dp', '');
    inp.setAttribute('inputmode', 'numeric');
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('placeholder', 'dd/mm/yyyy');
    if (!inp.getAttribute('dir')) inp.setAttribute('dir', 'ltr');
    /* the field on screen holds the typed text; .value answers with the ISO date */
    Object.defineProperty(inp, 'value', {
      configurable: true,
      enumerable: true,
      get: function () {
        var p = window.DMY.parse(DESC.get.call(this));
        return p.ok ? p.iso : '';
      },
      set: function (v) {
        DESC.set.call(this, window.DMY.toText(v));
        this.dispatchEvent(new Event('input', { bubbles: false }));
      }
    });
    DESC.set.call(inp, window.DMY.toText(iso));
  }


  /* ---- month fields ------------------------------------------------------------------
     A month field keeps the same contract: .value is YYYY-MM. On screen it reads MM/YYYY and
     opens a month grid, so it matches every other date on the site instead of the browser's
     own month control. Only fields marked data-dp-month are touched. */
  var AR_M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var EN_M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function isEn() {
    try { var v = localStorage.getItem('stepsy-lang'); if (v) return v === 'en'; } catch (e) {}
    return document.documentElement.lang === 'en';
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function monthToText(v) {
    var m = /^(\d{4})-(\d{1,2})$/.exec(String(v || '').trim());
    return m ? pad2(Number(m[2])) + '/' + m[1] : '';
  }
  function monthParse(txt) {
    var s = String(txt == null ? '' : txt).trim();
    if (!s) return '';
    var a = /^(\d{1,2})[\/\-.](\d{4})$/.exec(s);
    if (a) { var mo = Number(a[1]); return (mo >= 1 && mo <= 12) ? a[2] + '-' + pad2(mo) : null; }
    var b = /^(\d{4})-(\d{1,2})$/.exec(s);
    if (b) { var m2 = Number(b[2]); return (m2 >= 1 && m2 <= 12) ? b[1] + '-' + pad2(m2) : null; }
    return null;
  }
  var M_CSS = '.dpm-pop{position:fixed;z-index:2147483000;width:min(280px,calc(100vw - 24px));padding:10px;border-radius:14px;background:#fff;color:#101426;border:1px solid rgba(16,20,38,.14);box-shadow:0 18px 44px rgba(8,12,30,.28);font:inherit;box-sizing:border-box}' +
    'html:not(.theme-light) .dpm-pop{background:#151a2c;color:#eef1ff;border-color:rgba(255,255,255,.14)}' +
    '.dpm-h{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px}' +
    '.dpm-h button{width:30px;height:30px;border-radius:9px;border:1px solid rgba(16,20,38,.14);background:transparent;color:inherit;cursor:pointer;font:inherit}' +
    '.dpm-g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}' +
    '.dpm-g button{padding:9px 4px;border-radius:10px;border:1px solid rgba(16,20,38,.1);background:transparent;color:inherit;cursor:pointer;font:inherit;font-size:13px}' +
    '.dpm-g button.on{background:#3b5bfd;color:#fff;border-color:#3b5bfd}' +
    '.dpm-f{display:flex;gap:6px;margin-top:8px}' +
    '.dpm-f button{flex:1;padding:8px;border-radius:10px;border:1px solid rgba(16,20,38,.14);background:transparent;color:inherit;cursor:pointer;font:inherit;font-size:12.5px}';
  function addMCss() {
    if (document.getElementById('dpm-css')) return;
    var st = document.createElement('style'); st.id = 'dpm-css'; st.textContent = M_CSS;
    document.head.appendChild(st);
  }
  var mpop = null, mhost = null;
  function mclose() { if (mpop && mpop.parentNode) mpop.parentNode.removeChild(mpop); mpop = null; mhost = null; }
  function mpaint() {
    if (!mpop) return;
    var cur = monthParse(window.DMY ? DESC.get.call(mhost) : '');
    var y = mpop.getAttribute('data-y') ? Number(mpop.getAttribute('data-y')) : (cur ? Number(cur.slice(0, 4)) : new Date().getFullYear());
    mpop.setAttribute('data-y', String(y));
    var names = isEn() ? EN_M : AR_M;
    var grid = names.map(function (nm, i) {
      var on = cur && Number(cur.slice(0, 4)) === y && Number(cur.slice(5, 7)) === i + 1;
      return '<button type="button" data-m="pick" data-v="' + (i + 1) + '"' + (on ? ' class="on"' : '') + '>' + nm + '</button>';
    }).join('');
    mpop.innerHTML = '<div class="dpm-h"><button type="button" data-m="yprev">\u2039</button><b>' + y + '</b><button type="button" data-m="ynext">\u203a</button></div>' +
      '<div class="dpm-g">' + grid + '</div>' +
      '<div class="dpm-f"><button type="button" data-m="clear">' + (isEn() ? 'Clear' : 'مسح') + '</button>' +
      '<button type="button" data-m="now">' + (isEn() ? 'This month' : 'الشهر الحالي') + '</button></div>';
  }
  function mplace() {
    if (!mpop || !mhost) return;
    var r = mhost.getBoundingClientRect();
    var w = mpop.offsetWidth || 280, h = mpop.offsetHeight || 260;
    var left = Math.min(Math.max(8, r.left), Math.max(8, window.innerWidth - w - 8));
    var top = r.bottom + 6;
    if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 6);
    mpop.style.left = left + 'px'; mpop.style.top = top + 'px';
  }
  function mopen(inp) {
    mclose(); addMCss();
    mpop = document.createElement('div');
    mpop.className = 'dpm-pop';
    document.body.appendChild(mpop);
    mhost = inp;
    mpaint(); mplace();
  }
  function mset(inp, iso) {
    DESC.set.call(inp, monthToText(iso));
    inp.setAttribute('aria-invalid', iso ? 'false' : 'false');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function upgradeMonth(inp) {
    if (!inp || inp.tagName !== 'INPUT') return;
    if (inp.getAttribute('data-dp-month-done')) return;
    if (!inp.hasAttribute('data-dp-month')) return;
    inp.setAttribute('data-dp-month-done', '1');
    var iso = String(DESC.get.call(inp) || '').slice(0, 7);
    inp.type = 'text';
    inp.setAttribute('inputmode', 'numeric');
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('placeholder', 'mm/yyyy');
    if (!inp.getAttribute('dir')) inp.setAttribute('dir', 'ltr');
    Object.defineProperty(inp, 'value', {
      configurable: true,
      enumerable: true,
      get: function () { var v = monthParse(DESC.get.call(this)); return v || ''; },
      set: function (v) { DESC.set.call(this, monthToText(v)); }
    });
    DESC.set.call(inp, monthToText(iso));
    inp.addEventListener('focus', function () { mopen(inp); });
    inp.addEventListener('click', function () { mopen(inp); });
    inp.addEventListener('change', function () {
      var v = monthParse(DESC.get.call(inp));
      if (v === null) { inp.setAttribute('aria-invalid', 'true'); return; }
      inp.setAttribute('aria-invalid', 'false');
      DESC.set.call(inp, monthToText(v));
    });
  }
  document.addEventListener('click', function (e) {
    if (mpop && mpop.contains(e.target)) {
      var b = e.target.closest('[data-m]');
      if (!b) return;
      var act = b.getAttribute('data-m');
      var y = Number(mpop.getAttribute('data-y')) || new Date().getFullYear();
      if (act === 'yprev') { mpop.setAttribute('data-y', String(y - 1)); mpaint(); mplace(); }
      else if (act === 'ynext') { mpop.setAttribute('data-y', String(y + 1)); mpaint(); mplace(); }
      else if (act === 'pick') { mset(mhost, y + '-' + pad2(Number(b.getAttribute('data-v')))); mclose(); }
      else if (act === 'clear') { mset(mhost, ''); mclose(); }
      else if (act === 'now') { var d = new Date(); mset(mhost, d.getFullYear() + '-' + pad2(d.getMonth() + 1)); mclose(); }
      return;
    }
    if (mpop && !mpop.contains(e.target) && e.target !== mhost) mclose();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mpop) mclose(); });

  function scanMonths(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('input[data-dp-month]');
    for (var i = 0; i < list.length; i++) upgradeMonth(list[i]);
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('input[type="date"]');
    for (var i = 0; i < list.length; i++) upgrade(list[i]);
  }

  function run() { scan(document.body); scanMonths(document.body); }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    run();
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; run(); }, 40);
      }).observe(document.body, { childList: true, subtree: true });
    }
  });
  window.StepsyDateInputs = { upgrade: upgrade, scan: scan };
})();
