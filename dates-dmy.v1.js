/* dates-dmy v1 - every date the admin screens show reads day/month/year.
   The tables print whatever the database holds (2026-12-05), so the reader has to decode it.
   This rewrites ISO date cells in place: 2026-12-05 -> 05/12/2026. Inputs are left alone. */
(function () {
  var ISO = /^\s*(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?\s*$/;
  function fixText(node) {
    var m = ISO.exec(node.nodeValue || '');
    if (!m) return;
    var out = m[3] + '/' + m[2] + '/' + m[1];
    if (m[4]) out += ' ' + m[4] + ':' + m[5];
    node.nodeValue = node.nodeValue.replace(ISO, out);
  }
  function walk(root) {
    if (!root || !root.querySelectorAll) return;
    var els = root.querySelectorAll('td,span,div,p,b,strong,em,li');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('input,textarea,select,script,style')) continue;
      for (var j = 0; j < el.childNodes.length; j++) {
        if (el.childNodes[j].nodeType === 3) fixText(el.childNodes[j]);
      }
    }
  }
  function run() { walk(document.body); }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    run();
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; run(); }, 120);
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  });
})();
