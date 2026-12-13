/* v2: the light/dark button sits in the drawer at every width and never in the
   bar, so the portal bar matches the public bar on a phone and on a desktop.
   v1 did this on phones only.
   The button itself is not re-implemented: theme.v1.js still builds it and owns
   the theme, this only moves that same element, so its label, its aria state
   and the saved choice all keep working. */
(function () {
  var ICON = '<i class="mn-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16">' +
    '<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '<circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></i>';

  function drawer() { return document.getElementById('mnDrawer'); }

  function place() {
    var b = document.getElementById('themeToggle');
    var d = drawer();
    if (!b || !d) return;
    if (b.parentElement === d && b.classList.contains('mn-theme')) return;
    if (!b.querySelector('.mn-ic')) b.insertAdjacentHTML('afterbegin', ICON);
    b.classList.add('mn-theme');
    var links = d.querySelector('.mn-links');
    if (links) d.insertBefore(b, links); else d.appendChild(b);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place);
  else place();
  /* theme.v1.js builds the button on its own schedule; a few retries cover it */
  [60, 250, 700, 1500, 3000].forEach(function (ms) { setTimeout(place, ms); });
})();
