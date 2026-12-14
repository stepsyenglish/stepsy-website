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

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('input[type="date"]');
    for (var i = 0; i < list.length; i++) upgrade(list[i]);
  }

  function run() { scan(document.body); }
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
