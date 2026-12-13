/* pw-eye v1 - the show/hide toggle on the login page.
   The portal pages get this from portal-live, which login.html does not load, so the eye
   was simply missing there. Same markup and classes as the portal one (.pt-pwin / .pt-eye),
   so it looks identical and is styled by login-styles.v1.css. */
(function () {
  function label(show) {
    var en = document.documentElement.lang === 'en';
    if (en) return show ? 'Show' : 'Hide';
    return show ? '\u0625\u0638\u0647\u0627\u0631' : '\u0625\u062e\u0641\u0627\u0621';
  }
  function enhance(inp) {
    if (!inp || inp.getAttribute('data-pweye')) return;
    var holder = document.createElement('div');
    holder.className = 'pt-pwin';
    inp.parentNode.insertBefore(holder, inp);
    holder.appendChild(inp);
    inp.setAttribute('data-pweye', '1');
    var eye = document.createElement('button');
    eye.type = 'button';
    eye.className = 'pt-eye';
    eye.textContent = label(true);
    eye.setAttribute('aria-label', label(true));
    eye.addEventListener('click', function (e) {
      e.preventDefault();
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      eye.textContent = label(!show);
      eye.setAttribute('aria-label', label(!show));
    });
    holder.appendChild(eye);
  }
  function run() {
    var card = document.querySelector('.pt-login');
    if (!card) return;
    var list = card.querySelectorAll('input[type=password]');
    for (var i = 0; i < list.length; i++) enhance(list[i]);
  }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () { run(); setTimeout(run, 400); setTimeout(run, 1200); });
})();
