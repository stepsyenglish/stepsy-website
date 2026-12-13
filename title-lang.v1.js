/* title-lang v2 - the browser tab title on the sign-in page follows both the chosen language
   AND the role tab. v1 only swapped language, so the tab read the generic "دخول" while the H1
   said student, teacher or admin; and its cache key never changed, so a stale copy could keep
   serving the old behaviour. v2 reads the active role tab (or ?tab=) and writes the matching
   title, and it is loaded with a query hash that changes whenever this file changes. */
(function () {
  var TITLES = {
    student: ['STEPSY | دخول الطلاب', 'STEPSY | Student login'],
    teacher: ['STEPSY | دخول المدرسين', 'STEPSY | Teacher login'],
    admin:   ['STEPSY | دخول الإدارة', 'STEPSY | Admin login']
  };
  /* pages that are not the sign-in page keep their own title: only these are ever written */
  var OWNED = ['STEPSY | دخول', 'STEPSY | Sign in',
               'STEPSY | دخول الطلاب', 'STEPSY | Student login',
               'STEPSY | دخول المدرسين', 'STEPSY | Teacher login',
               'STEPSY | دخول الإدارة', 'STEPSY | Admin login'];

  function isEn() { return document.documentElement.lang === 'en'; }

  function role() {
    var on = document.querySelector('.lp-tab.on, .lp-tab[aria-selected="true"]');
    if (on && on.dataset && on.dataset.role) return on.dataset.role;
    var m = /[?&]tab=([a-z]+)/.exec(location.search);
    if (m && TITLES[m[1]]) return m[1];
    return 'student';
  }

  function apply() {
    var cur = document.title;
    if (OWNED.indexOf(cur) === -1) return;      /* not a sign-in title: leave it alone */
    var pair = TITLES[role()] || TITLES.student;
    var want = isEn() ? pair[1] : pair[0];
    if (cur !== want) document.title = want;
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
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('.lp-tab') : null;
      if (t) { setTimeout(apply, 60); setTimeout(apply, 400); }
    }, true);
    var lb = document.getElementById('lang');
    if (lb) lb.addEventListener('click', function () { setTimeout(apply, 80); setTimeout(apply, 500); });
  });
})();
