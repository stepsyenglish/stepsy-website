/* datepicker v1 - every date field on the site opens a calendar and reads day/month/year.
   Tapping the field opens a month grid near the field; picking a day fills the field and closes it.
   The value the page stores stays the ISO date: the field shows dd/mm/yyyy and the form parses it
   with DMY.parse, so an impossible date is refused instead of shifted, and an empty field stays empty.
   Month and year jump from the header without stepping twelve times, today is marked, the chosen
   day is filled, and the whole thing follows the page language and direction. */
(function () {
  var AR_M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var EN_M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var AR_D = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  var EN_D = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  /* the page's own language setting decides, the way every other script on the site reads it;
     the html lang attribute can lag behind the chosen language */
  function isEn() {
    try { var v = localStorage.getItem('stepsy-lang'); if (v) return v === 'en'; } catch (e) {}
    return document.documentElement.lang === 'en';
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoOf(y, m, d) { return y + '-' + pad(m + 1) + '-' + pad(d); }
  function parts(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? { y: +m[1], m: +m[2] - 1, d: +m[3] } : null; }
  function textOf(iso) { var o = parts(iso); return o ? pad(o.d) + '/' + pad(o.m + 1) + '/' + o.y : ''; }
  function todayISO() { var d = new Date(); return isoOf(d.getFullYear(), d.getMonth(), d.getDate()); }
  function daysIn(y, m) { return new Date(y, m + 1, 0).getDate(); }

  var CSS = [
    '.sdp-pop{position:fixed;z-index:2147483000;width:min(320px,calc(100vw - 24px));padding:10px;border-radius:14px;',
    'background:#fff;color:#101426;border:1px solid rgba(16,20,38,.14);box-shadow:0 18px 44px rgba(8,12,30,.28);',
    'font:inherit;direction:inherit;box-sizing:border-box}',
    'html:not(.theme-light) .sdp-pop{background:#151a2c;color:#eef1ff;border-color:rgba(255,255,255,.14)}',
    '.sdp-h{display:flex;align-items:center;gap:4px;margin:0 0 8px}',
    '.sdp-h b{flex:1;text-align:center;font-size:14px;font-weight:700;cursor:pointer;border-radius:9px;padding:6px 4px}',
    '.sdp-h b:hover{background:rgba(120,140,255,.16)}',
    '.sdp-nav{width:34px;height:34px;border-radius:10px;border:1px solid rgba(16,20,38,.16);background:transparent;color:inherit;',
    'font:inherit;font-size:15px;line-height:1;cursor:pointer;display:grid;place-items:center;flex:0 0 auto}',
    '.sdp-nav:hover{background:rgba(120,140,255,.16)}',
    'html:not(.theme-light) .sdp-nav{border-color:rgba(255,255,255,.18)}',
    '.sdp-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}',
    '.sdp-dow{font-size:10.5px;opacity:.6;text-align:center;padding:2px 0}',
    '.sdp-d{height:34px;border:0;background:transparent;color:inherit;font:inherit;font-size:13px;border-radius:9px;cursor:pointer}',
    '.sdp-d:hover{background:rgba(120,140,255,.18)}',
    '.sdp-d.today{box-shadow:inset 0 0 0 1px rgba(120,140,255,.75)}',
    '.sdp-d.sel{background:#5468ff;color:#fff;font-weight:700}',
    '.sdp-d.sel:hover{background:#4256e8}',
    '.sdp-m{height:44px;border:0;background:transparent;color:inherit;font:inherit;font-size:13px;border-radius:10px;cursor:pointer}',
    '.sdp-m:hover{background:rgba(120,140,255,.18)}',
    '.sdp-m.on{background:#5468ff;color:#fff;font-weight:700}',
    '.sdp-f{display:flex;gap:6px;margin-top:8px}',
    '.sdp-f button{flex:1;height:34px;border-radius:10px;border:1px solid rgba(16,20,38,.16);background:transparent;color:inherit;',
    'font:inherit;font-size:12.5px;cursor:pointer}',
    'html:not(.theme-light) .sdp-f button{border-color:rgba(255,255,255,.18)}',
    '.sdp-f button:hover{background:rgba(120,140,255,.16)}',
    'input[data-dp][aria-invalid="true"]{box-shadow:inset 0 0 0 1.5px #e0575b}'
  ].join('');

  var pop = null, host = null, view = { y: 0, m: 0 }, mode = 'days';

  function ensureStyle() {
    if (document.getElementById('sdp-style')) return;
    var st = document.createElement('style');
    st.id = 'sdp-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function close() {
    if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
    pop = null; host = null; mode = 'days';
  }

  function monthsLabel() {
    var name = (isEn() ? EN_M : AR_M)[view.m];
    return name + ' ' + view.y;
  }

  function paint() {
    if (!pop) return;
    var chosen = parts(host.getAttribute('data-iso') || '') || parts((window.DMY ? DMY.parse(host.value).iso : '') || '');
    var today = parts(todayISO());
    var h = '';
    if (mode === 'months') {
      h += '<div class="sdp-h"><button class="sdp-nav" type="button" data-sdp="yprev" aria-label="' + (isEn() ? 'Previous year' : 'السنة السابقة') + '">‹</button>' +
        '<b data-sdp="back">' + view.y + '</b>' +
        '<button class="sdp-nav" type="button" data-sdp="ynext" aria-label="' + (isEn() ? 'Next year' : 'السنة التالية') + '">›</button></div>' +
        '<div class="sdp-grid" style="grid-template-columns:repeat(3,1fr);gap:4px">';
      for (var i = 0; i < 12; i++) {
        h += '<button class="sdp-m' + (i === view.m ? ' on' : '') + '" type="button" data-sdp="m" data-v="' + i + '">' + (isEn() ? EN_M[i] : AR_M[i]) + '</button>';
      }
      h += '</div>';
    } else {
      h += '<div class="sdp-h"><button class="sdp-nav" type="button" data-sdp="prev" aria-label="' + (isEn() ? 'Previous month' : 'الشهر السابق') + '">‹</button>' +
        '<b data-sdp="months">' + monthsLabel() + '</b>' +
        '<button class="sdp-nav" type="button" data-sdp="next" aria-label="' + (isEn() ? 'Next month' : 'الشهر التالي') + '">›</button></div>' +
        '<div class="sdp-grid">';
      var dows = isEn() ? EN_D : AR_D;
      for (var w = 0; w < 7; w++) h += '<div class="sdp-dow">' + dows[w] + '</div>';
      var first = new Date(view.y, view.m, 1).getDay();
      for (var b = 0; b < first; b++) h += '<div></div>';
      var n = daysIn(view.y, view.m);
      for (var d = 1; d <= n; d++) {
        var cls = 'sdp-d';
        if (today && today.y === view.y && today.m === view.m && today.d === d) cls += ' today';
        if (chosen && chosen.y === view.y && chosen.m === view.m && chosen.d === d) cls += ' sel';
        h += '<button class="' + cls + '" type="button" data-sdp="d" data-v="' + d + '">' + d + '</button>';
      }
      h += '</div>';
    }
    h += '<div class="sdp-f"><button type="button" data-sdp="today">' + (isEn() ? 'Today' : 'النهاردة') + '</button>' +
      '<button type="button" data-sdp="clear">' + (isEn() ? 'Clear' : 'مسح') + '</button></div>';
    pop.innerHTML = h;
  }

  function place() {
    if (!pop || !host) return;
    var r = host.getBoundingClientRect();
    var pw = pop.offsetWidth || 300, ph = pop.offsetHeight || 320;
    var gap = 6;
    var top = r.bottom + gap;
    if (top + ph > window.innerHeight - 8) top = Math.max(8, r.top - gap - ph);
    var left = r.left;
    if (left + pw > window.innerWidth - 8) left = window.innerWidth - 8 - pw;
    if (left < 8) left = 8;
    pop.style.top = Math.round(top) + 'px';
    pop.style.left = Math.round(left) + 'px';
  }

  function pick(iso) {
    if (!host) return;
    host.value = textOf(iso);
    host.setAttribute('data-iso', iso);
    host.setAttribute('aria-invalid', 'false');
    host.dispatchEvent(new Event('input', { bubbles: true }));
    host.dispatchEvent(new Event('change', { bubbles: true }));
    close();
  }

  function openFor(inp) {
    if (!inp || inp.disabled || inp.readOnly) return;
    ensureStyle();
    if (host === inp && pop) { close(); return; }
    close();
    host = inp;
    var start = parts(inp.getAttribute('data-iso') || '') || parts((window.DMY ? DMY.parse(inp.value).iso : '') || '') || parts(todayISO());
    view = { y: start.y, m: start.m };
    mode = 'days';
    pop = document.createElement('div');
    pop.className = 'sdp-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('dir', isEn() ? 'ltr' : 'rtl');
    document.body.appendChild(pop);
    paint();
    place();
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (pop && pop.contains(t)) {
      var btn = t.closest('[data-sdp]');
      if (!btn) return;
      var act = btn.getAttribute('data-sdp');
      if (act === 'prev') { view.m--; if (view.m < 0) { view.m = 11; view.y--; } paint(); place(); }
      else if (act === 'next') { view.m++; if (view.m > 11) { view.m = 0; view.y++; } paint(); place(); }
      else if (act === 'yprev') { view.y--; paint(); }
      else if (act === 'ynext') { view.y++; paint(); }
      else if (act === 'months') { mode = 'months'; paint(); place(); }
      else if (act === 'back') { mode = 'days'; paint(); place(); }
      else if (act === 'm') { view.m = Number(btn.getAttribute('data-v')); mode = 'days'; paint(); place(); }
      else if (act === 'd') { pick(isoOf(view.y, view.m, Number(btn.getAttribute('data-v')))); }
      else if (act === 'today') { var t2 = parts(todayISO()); view = { y: t2.y, m: t2.m }; pick(todayISO()); }
      else if (act === 'clear') { host.value = ''; host.removeAttribute('data-iso'); host.setAttribute('aria-invalid', 'false'); host.dispatchEvent(new Event('input', { bubbles: true })); host.dispatchEvent(new Event('change', { bubbles: true })); close(); }
      return;
    }
    var field = t.closest && t.closest('input[data-dp]');
    if (field) { openFor(field); return; }
    if (pop) close();
  }, true);

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop) close(); });

  /* a typed value is checked, never shifted: an impossible date is marked and the form refuses it */
  document.addEventListener('change', function (e) {
    var inp = e.target;
    if (!inp || !inp.matches || !inp.matches('input[data-dp]')) return;
    var raw = String(inp.value || '').trim();
    if (!raw) { inp.setAttribute('aria-invalid', 'false'); inp.removeAttribute('data-iso'); return; }
    var p = window.DMY ? DMY.parse(raw) : { ok: false };
    if (p.ok) { inp.value = textOf(p.iso); inp.setAttribute('data-iso', p.iso); inp.setAttribute('aria-invalid', 'false'); }
    else { inp.removeAttribute('data-iso'); inp.setAttribute('aria-invalid', 'true'); }
  });

  window.StepsyDatePicker = { open: openFor, close: close };
})();
