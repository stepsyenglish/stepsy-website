/* STEPSY drawer icons (v1). Some builds draw the drawer rows with an empty .mn-ic box,
   so the row shows a blank square. Fill any empty icon box from the row's own label. */
(function () {
  var P = {
    home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    pen: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    cal: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    chart: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
    user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
    out: '<path d="M15 12H4"/><path d="M8 8l-4 4 4 4"/><path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'
  };
  function svg(k) {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + '</svg>';
  }
  var MAP = [
    ['الرئيسية', 'home'], ['واجباتي', 'pen'], ['جدولي', 'cal'], ['تقدمي', 'chart'],
    ['حسابي', 'user'], ['خروج', 'out'], ['الاشعارات', 'bell'], ['الإشعارات', 'bell'],
    ['home', 'home'], ['homework', 'pen'], ['schedule', 'cal'], ['progress', 'chart'],
    ['account', 'user'], ['log out', 'out'], ['logout', 'out'], ['sign out', 'out'], ['notifications', 'bell']
  ];
  function pick(txt) {
    var s = (txt || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!s) return null;
    for (var i = 0; i < MAP.length; i++) { if (s === MAP[i][0].toLowerCase()) return MAP[i][1]; }
    for (var j = 0; j < MAP.length; j++) { if (s.indexOf(MAP[j][0].toLowerCase()) > -1) return MAP[j][1]; }
    return null;
  }
  function fix() {
    var links = document.querySelectorAll('.mn-links a, .mn-links button');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], ic = a.querySelector('.mn-ic');
      if (!ic) continue;
      if (ic.querySelector('svg')) continue;
      if ((ic.textContent || '').trim()) continue;
      var k = pick(a.textContent);
      if (k) ic.innerHTML = svg(k);
    }
  }
  function start() {
    fix();
    try {
      new MutationObserver(function () { fix(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) { }
    [80, 300, 800, 1600, 3000, 6000].forEach(function (ms) { setTimeout(fix, ms); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
