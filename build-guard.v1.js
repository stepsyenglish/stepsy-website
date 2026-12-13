/* build-guard v1 - a tab that was opened before a deploy must not keep running the old page.
   On boot it asks the server for the page it would serve now, compares the build id, and
   reloads once when they differ. It never loops (one reload per minute per tab) and never
   fires while someone is typing into a field. If a reload does not settle it, the page's own
   failure card takes over as before. */
(function () {
  var KEY = 'stepsy-build-reload-at';
  function buildOf(html) {
    var m = /<meta[^>]+name=["']stepsy-build["'][^>]+content=["']([^"']+)["']/i.exec(html || '');
    return m ? m[1] : '';
  }
  function typing() {
    var a = document.activeElement;
    if (!a) return false;
    var tag = (a.tagName || '').toLowerCase();
    if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') return false;
    var t = (a.type || '').toLowerCase();
    if (t === 'checkbox' || t === 'radio' || t === 'button' || t === 'submit') return false;
    return String(a.value || '').length > 0;
  }
  function allowed() {
    try {
      var prev = Number(sessionStorage.getItem(KEY) || 0);
      return !prev || (Date.now() - prev) > 60000;
    } catch (e) { return true; }
  }
  function mark() { try { sessionStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
  function check() {
    var mine = buildOf(document.documentElement.outerHTML);
    if (!mine) return;
    fetch(location.pathname + location.search, { cache: 'no-store', credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (html) {
        var theirs = buildOf(html);
        if (!theirs || theirs === mine) return;
        if (typing() || !allowed()) return;
        mark();
        location.reload();
      })
      .catch(function () {});
  }
  function start() { setTimeout(check, 900); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
