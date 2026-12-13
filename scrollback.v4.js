/* scrollback v4
   - restores the scroll position only when you come back from another page of the site
   - any internal link back to this page (side menu "الرئيسية", the logo, #top) goes to the top */
(function () {
  var KEY = 'stepsy-return-scroll';
  function norm(p) {
    p = (p || '/').replace(/\/index\.html$/, '/');
    return p === '' ? '/' : p;
  }
  function parse(href) {
    try { return new URL(href, location.href); } catch (e) { return null; }
  }
  function sameOrigin(u) { return !!u && u.origin === location.origin; }
  function isPageLink(u) {
    if (!sameOrigin(u)) return false;
    if (/^(mailto:|tel:|javascript:|data:)/i.test(u.href)) return false;
    return true;
  }
  function isThisPage(u) {
    return isPageLink(u) && norm(u.pathname) === norm(location.pathname);
  }
  function save() {
    try { sessionStorage.setItem(KEY, String(Math.round(window.scrollY || 0))); } catch (e) {}
  }
  function clear() { try { sessionStorage.removeItem(KEY); } catch (e) {} }
  function toTop(smooth) {
    try { window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' }); }
    catch (e) { window.scrollTo(0, 0); }
    if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  }

  document.addEventListener('click', function (e) {
    var t = e.target, a = t && t.closest ? t.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var u = parse(a.href || href);
    if (!u || !isPageLink(u)) return;

    if (isThisPage(u)) {
      /* staying on this page: a bare link to it means "go to the top", a #section keeps its anchor */
      if (!u.hash || u.hash === '#' || u.hash === '#top') {
        e.preventDefault();
        clear();
        toTop(false);
      }
      return;
    }
    /* leaving for another page of the site: remember where we were */
    save();
  }, true);

  function cameFromAnotherPage() {
    var ref = document.referrer;
    if (!ref) return false;
    var u = parse(ref);
    if (!sameOrigin(u)) return false;
    return norm(u.pathname) !== norm(location.pathname);
  }

  function restore() {
    var v = null;
    try { v = sessionStorage.getItem(KEY); } catch (e) {}
    if (v === null) return;
    if (!cameFromAnotherPage()) { clear(); return; }
    clear();
    var y = parseInt(v, 10) || 0;
    if (y < 10) return;
    var tries = 0;
    (function go() {
      window.scrollTo(0, y);
      if (Math.abs(window.scrollY - y) > 4 && tries++ < 10) setTimeout(go, 120);
    })();
  }

  if (location.hash === '#top') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  function boot() { setTimeout(restore, 80); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(restore, 0);
  window.addEventListener('pageshow', function (e) { if (e.persisted) restore(); });
})();
