/* STEPSY theme switch in the top bar (v1).
   Puts a sun/moon button next to the language pill on every page and drives the same
   theme state as theme.v1.js, so the saved choice and the drawer button keep working. */
(function () {
  var KEY = 'stepsy-theme', root = document.documentElement;
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  function light() { return root.classList.contains('theme-light'); }
  function isEn() { return (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0; }
  function paint() {
    var b = document.getElementById('themeBtn'); if (!b) return;
    var l = light(), e = isEn();
    /* the same sun/moon the /ielts bar shows: one glyph, so every page looks the same */
    b.textContent = l ? '🌙' : '☀';               /* shows the mode it switches to */
    b.setAttribute('aria-pressed', l ? 'true' : 'false');
    b.title = e ? (l ? 'Switch to dark mode' : 'Switch to light mode')
                : (l ? 'التبديل للوضع الغامق' : 'التبديل للوضع الفاتح');
    b.setAttribute('aria-label', b.title);
  }
  function apply(t) {
    if (t === 'light') root.classList.add('theme-light'); else root.classList.remove('theme-light');
    try { localStorage.setItem(KEY, t); } catch (e) { }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'light' ? '#F4F6FC' : '#1B2340');
    paint();
  }
  function build() {
    if (document.getElementById('themeBtn')) { paint(); return; }
    var nav = document.querySelector('.nav-in'); if (!nav) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'themeBtn'; b.className = 'btn sm ghost';
    b.addEventListener('click', function () {
      var legacy = document.getElementById('themeToggle');
      if (legacy && legacy !== b) { legacy.click(); paint(); return; }
      apply(light() ? 'dark' : 'light');
    });
    var lang = document.getElementById('lang');
    var end = nav.querySelector('.nav-end');
    var host = (lang && lang.parentNode && lang.parentNode.classList && lang.parentNode.classList.contains('nav-end')) ? lang.parentNode : (end || nav);
    if (lang && lang.parentNode === host && lang.nextSibling) host.insertBefore(b, lang.nextSibling);
    else host.appendChild(b);
    paint();
  }
  var saved = 'dark'; try { saved = localStorage.getItem(KEY) || 'dark'; } catch (e) { }
  if (saved === 'light') root.classList.add('theme-light');
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
  setTimeout(build, 400); setTimeout(paint, 1400);
  try { new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] }); } catch (e) { }
  var lb = document.getElementById('lang');
  if (lb) lb.addEventListener('click', function () { setTimeout(paint, 0); });
})();
