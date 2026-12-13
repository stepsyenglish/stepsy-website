/* title-lang v1 - the browser tab title on the sign-in pages follows the chosen language.
   The page's own <title> is Arabic; the EN button only flips <html lang>, so the tab stayed
   Arabic in English. This swaps between the two known titles and nothing else: once the portal
   is open its own title («صفحة الطالب» / «Student page» …) never matches these pairs, so it is
   left alone. */
(function () {
  var PAIRS = [
    ['دخول الطلاب', 'Student login'],
    ['دخول المدرس', 'Teacher login'],
    ['دخول', 'Sign in']
  ];
  function isEn() { return document.documentElement.lang === 'en'; }
  function apply() {
    var cur = document.title, i, ar, en;
    for (i = 0; i < PAIRS.length; i++) {
      ar = 'STEPSY | ' + PAIRS[i][0];
      en = 'STEPSY | ' + PAIRS[i][1];
      if (cur === ar && isEn()) { document.title = en; return; }
      if (cur === en && !isEn()) { document.title = ar; return; }
    }
  }
  function ready(f) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f();
  }
  ready(function () {
    apply();
    setTimeout(apply, 300);
    setTimeout(apply, 1200);
    try {
      new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    } catch (e) {}
    var lb = document.getElementById('lang');
    if (lb) lb.addEventListener('click', function () { setTimeout(apply, 80); setTimeout(apply, 500); });
  });
})();
