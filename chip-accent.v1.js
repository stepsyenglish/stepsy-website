/* Picks the filter-chip accent: blue (default) or purple.
   Order: ?chip= in the URL (preview), then the stored choice, then the default.
   The owner-facing control lands with the owner settings screen; until then the choice is kept in
   localStorage, and the same key can be read from the settings table once that screen writes it. */
(function () {
  var KEY = 'stepsy-chip-accent';
  var ok = { blue: 1, purple: 1 };
  var pick = '';
  try {
    var q = new URLSearchParams(location.search).get('chip');
    if (q && ok[q]) pick = q;
  } catch (e) { }
  if (!pick) { try { pick = localStorage.getItem(KEY) || ''; } catch (e) { } }
  if (!ok[pick]) pick = 'blue';
  document.documentElement.setAttribute('data-chip', pick);
  window.__chipAccent = function (v) {
    if (!ok[v]) return;
    try { localStorage.setItem(KEY, v); } catch (e) { }
    document.documentElement.setAttribute('data-chip', v);
  };
})();
