/* digits v1 - show latin digits everywhere in the interface (text and placeholders).
   Skips script/style/inputs and any element marked data-nodigits. Idempotent. */
(function () {
  var RE = /[\u0660-\u0669\u06F0-\u06F9]/;
  var REG = /[\u0660-\u0669\u06F0-\u06F9]/g;
  function conv(s) {
    return s.replace(REG, function (c) {
      var n = c.charCodeAt(0);
      if (n >= 0x0660 && n <= 0x0669) return String(n - 0x0660);
      return String(n - 0x06F0);
    });
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function doAttrs(el) {
    if (!el.getAttribute) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (v && RE.test(v)) el.setAttribute(a, conv(v));
    }
  }
  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (t && RE.test(t)) { var n = conv(t); if (n !== t) node.nodeValue = n; }
      return;
    }
    if (node.nodeType !== 1) return;
    if (SKIP[node.tagName] === 1) { doAttrs(node); return; }
    if (node.hasAttribute && node.hasAttribute('data-nodigits')) return;
    doAttrs(node);
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }
  function run() {
    try { walk(document.body || document.documentElement); } catch (e) {}
  }
  function ready(f) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f);
    else f();
  }
  ready(function () {
    run();
    setTimeout(run, 300);
    setTimeout(run, 1200);
    setTimeout(run, 3000);
    try {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'characterData') walk(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  });
})();
