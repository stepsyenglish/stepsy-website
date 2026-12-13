/* pw-eye v2 - the show/hide password toggle, pinned to the RIGHT of the field.
   Owner's rule (13 Dec): the toggle never floats or moves; it sits at the right edge,
   vertically centred, and the field gets padding so the dots never run under it.
   Same in Arabic and English. Applied inline with !important because the page CSS
   loses this fight on some pages, and inline wins everywhere. */
(function () {
  function en() { return (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0; }
  function label(show) {
    if (en()) return show ? 'Show' : 'Hide';
    return show ? '\u0625\u0638\u0647\u0627\u0631' : '\u0625\u062e\u0641\u0627\u0621';
  }
  function pin(inp, eye) {
    inp.style.setProperty('padding-right', '76px', 'important');
    inp.style.setProperty('padding-left', '16px', 'important');
    inp.style.setProperty('box-sizing', 'border-box', 'important');
    eye.style.setProperty('position', 'absolute', 'important');
    eye.style.setProperty('right', '8px', 'important');
    eye.style.setProperty('left', 'auto', 'important');
    eye.style.setProperty('top', '50%', 'important');
    eye.style.setProperty('transform', 'translateY(-50%)', 'important');
    eye.style.setProperty('margin', '0', 'important');
  }
  function holderFor(inp) {
    var h = inp.parentNode;
    if (h && h.classList && h.classList.contains('pt-pwin')) return h;
    h = document.createElement('div');
    h.className = 'pt-pwin';
    h.style.setProperty('position', 'relative', 'important');
    h.style.setProperty('display', 'block', 'important');
    h.style.setProperty('width', '100%', 'important');
    inp.parentNode.insertBefore(h, inp);
    h.appendChild(inp);
    return h;
  }
  function enhance(inp) {
    if (!inp || inp.getAttribute('data-pweye') === '1') return;
    if (inp.offsetParent === null) return; /* hidden panel, handled when it opens */
    /* a form that already ships its own toggle: reuse that button instead of adding a second */
    var existing = null;
    var row = inp.parentElement;
    if (row) {
      var cands = row.querySelectorAll('.pt-eye, button, a');
      for (var k = 0; k < cands.length; k++) {
        var el = cands[k];
        if (el.closest('.pt-pwin')) continue;
        var txt = (el.textContent || '').trim();
        if (/^(إظهار|إخفاء|اظهار|اخفاء|Show|Hide)$/i.test(txt) || el.classList.contains('pt-eye')) { existing = el; break; }
      }
    }
    var holder = holderFor(inp);
    holder.style.setProperty('position', 'relative', 'important');
    var eye = holder.querySelector('.pt-eye') || existing;
    if (eye && existing && eye === existing) holder.appendChild(eye);
    if (!eye) {
      eye = document.createElement('button');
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
        pin(inp, eye);
      });
      holder.appendChild(eye);
    }
    inp.setAttribute('data-pweye', '1');
    pin(inp, eye);
  }
  function run() {
    var list = document.querySelectorAll('input[type=password]');
    for (var i = 0; i < list.length; i++) enhance(list[i]);
  }
  function ready(f) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f();
  }
  ready(function () {
    run();
    setTimeout(run, 300);
    setTimeout(run, 1200);
    /* dialogs (admin add-student, add-teacher) are built after load */
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; run(); }, 150);
      }).observe(document.body, { childList: true, subtree: true });
    }
    document.addEventListener('click', function () { setTimeout(run, 200); }, true);
  });
})();
