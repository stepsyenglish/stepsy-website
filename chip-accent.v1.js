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

  /* the owner's saved choice lives in settings.chip_accent; read it with the page's own session
     so every device follows, and keep the local value as the instant first paint */
  try {
    var SB = 'https://gragwxrldlovyncaawye.supabase.co';
    var KEY2 = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
    var rawTok = localStorage.getItem('sb-gragwxrldlovyncaawye-auth-token');
    var ses = rawTok ? (JSON.parse(rawTok) || {}) : {};
    var tok = ses.access_token || '';
    /* a token left behind by an old session is still in localStorage on a public page, and asking with
       it only earns a 401 in the console. Only a token that has not expired is worth a request. */
    var exp = ses.expires_at ? ses.expires_at * 1000 : 0;
    var live = !!tok && (!exp || exp > Date.now() + 60000);
    if (live) {
      fetch(SB + '/rest/v1/settings?select=value&key=eq.chip_accent', {
        headers: { apikey: KEY2, authorization: 'Bearer ' + tok }
      }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
        var v = rows && rows[0] && rows[0].value;
        if (!ok[v]) return;
        document.documentElement.setAttribute('data-chip', v);
        try { localStorage.setItem(KEY, v); } catch (e) { }
      }).catch(function () { });
    }
  } catch (e) { }

  window.__chipAccent = function (v) {
    if (!ok[v]) return;
    try { localStorage.setItem(KEY, v); } catch (e) { }
    document.documentElement.setAttribute('data-chip', v);
  };
})();
