/* STEPSY - first sign-in guard.
   A new account is created with a temporary password the office handed over. Until that password
   is replaced, the portal is not the place to be: every portal page sends the person to
   /first-login first. The flag lives on the account's user metadata (must_change_password), so it
   travels with the account and needs no extra table.
   The page itself is /first-login; this file only decides whether to go there. */
(function () {
  var here = location.pathname.replace(/\/+$/, '');
  if (here === '/first-login') return;

  function go() {
    location.replace('/first-login?next=' + encodeURIComponent(location.pathname));
  }

  function check(client) {
    client.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session;
      if (!s || !s.user) return;
      var meta = s.user.user_metadata || {};
      if (meta.must_change_password === true) go();
    }).catch(function () { });
  }

  /* the client is built by the page's own boot; poll briefly for it instead of guessing a delay */
  var tries = 0;
  (function wait() {
    var c = window.__sxClient || window.sb || window.supabaseClient || null;
    if (c && c.auth) { check(c); return; }
    if (++tries > 40) return;
    setTimeout(wait, 100);
  })();
})();
