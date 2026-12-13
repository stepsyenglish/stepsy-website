/* STEPSY login-boot v1
   The login form posts natively and /api/login answers 303 straight to this page with two
   short-lived cookies. This writes the Supabase session into storage synchronously, before the
   page's own guard runs, then deletes the cookies. The point is that the sign-in is ONE
   navigation: a form submit that lands on the real page. Chrome and Safari only offer to save
   the password for that shape, and they drop the offer if the page hops again with JavaScript. */
(function () {
  var REF = 'gragwxrldlovyncaawye';
  function get(n) {
    var m = new RegExp('(?:^|;\\s*)' + n + '=([^;]*)').exec(document.cookie);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function del(n) { document.cookie = n + '=; Path=/; Max-Age=0; SameSite=Lax; Secure'; }

  var at = get('sy_at'), rt = get('sy_rt');
  if (!at || !rt) return;
  del('sy_at'); del('sy_rt');

  function payload(t) {
    try {
      var p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(p));
    } catch (e) { return null; }
  }
  var p = payload(at);
  if (!p || !p.sub) return;

  var now = Math.floor(Date.now() / 1000);
  var exp = p.exp || now + 3600;
  var user = {
    id: p.sub,
    aud: p.aud || 'authenticated',
    role: p.role || 'authenticated',
    email: p.email || '',
    app_metadata: p.app_metadata || {},
    user_metadata: p.user_metadata || {},
    created_at: ''
  };
  var session = {
    access_token: at,
    token_type: 'bearer',
    expires_in: Math.max(0, exp - now),
    expires_at: exp,
    refresh_token: rt,
    user: user
  };
  try { localStorage.setItem('sb-' + REF + '-auth-token', JSON.stringify(session)); } catch (e) {}
})();
