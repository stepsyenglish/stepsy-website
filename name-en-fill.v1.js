/* name-en-fill v1 - the English name follows the Arabic name.
   The student edit screen has الاسم and its English counterpart, but nothing connected them, so the
   English field stayed empty and the English name was never stored. This fills it as a suggestion:
   the moment the person edits the English field themselves, it is left alone. */
(function () {
  var PAIRS = [['#sfName', '#sfNameEn'], ['#nsName', '#nsNameEn']];
  function lat(s) { return window.STEPSY_LAT ? window.STEPSY_LAT(s) : ''; }
  function wire(ar, en) {
    if (!ar || !en || ar.getAttribute('data-namefill') === '1') return;
    ar.setAttribute('data-namefill', '1');
    var lastAuto = en.value || '';
    function apply() {
      var typed = (en.value || '').trim();
      if (typed && typed !== lastAuto) return;
      var s = lat((ar.value || '').trim());
      if (!s) return;
      en.value = s;
      lastAuto = s;
      en.dispatchEvent(new Event('input', { bubbles: true }));
      en.dispatchEvent(new Event('change', { bubbles: true }));
    }
    ar.addEventListener('input', apply);
    ar.addEventListener('change', apply);
    ar.addEventListener('blur', apply);
    en.addEventListener('input', function () { if (!(en.value || '').trim()) apply(); });
  }
  function run() {
    for (var i = 0; i < PAIRS.length; i++) {
      var ar = document.querySelector(PAIRS[i][0]);
      var en = document.querySelector(PAIRS[i][1]);
      if (ar && en) wire(ar, en);
    }
    var ars = document.querySelectorAll('[data-name-ar]');
    for (var j = 0; j < ars.length; j++) {
      wire(ars[j], document.querySelector(ars[j].getAttribute('data-name-ar')));
    }
  }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    run(); setTimeout(run, 500); setTimeout(run, 1500);
    if (window.MutationObserver) new MutationObserver(function () { setTimeout(run, 120); }).observe(document.body, { childList: true, subtree: true });
  });
})();
