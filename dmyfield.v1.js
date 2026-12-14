/* dmyfield v1 - the date fields people type into read day/month/year, like every other
   date on the site, while the value that gets stored stays the ISO date it always was.
   One parser for every such field so the pages cannot drift apart. */
(function () {
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function realDate(y, mo, d) {
    if (!(y >= 2000 && y <= 2100)) return false;
    if (!(mo >= 1 && mo <= 12)) return false;
    if (!(d >= 1 && d <= 31)) return false;
    var dt = new Date(Date.UTC(y, mo - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
  }
  /* an ISO date shown in a field: 2026-12-05 -> 05/12/2026 */
  function toText(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    return m ? m[3] + '/' + m[2] + '/' + m[1] : '';
  }
  /* what the person typed, read strictly: day first, and never guessed.
     returns {ok:true, iso:'YYYY-MM-DD'} or {ok:false, error:'empty'|'format'|'invalid'} */
  function parse(text) {
    var s = String(text == null ? '' : text).trim();
    if (!s) return { ok: false, error: 'empty' };
    var iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (iso) {
      var y0 = Number(iso[1]), m0 = Number(iso[2]), d0 = Number(iso[3]);
      return realDate(y0, m0, d0) ? { ok: true, iso: iso[1] + '-' + iso[2] + '-' + iso[3] } : { ok: false, error: 'invalid' };
    }
    var m = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/.exec(s);
    if (!m) return { ok: false, error: 'format' };
    var d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]);
    if (!realDate(y, mo, d)) return { ok: false, error: 'invalid' };
    return { ok: true, iso: y + '-' + pad(mo) + '-' + pad(d) };
  }
  window.DMY = { toText: toText, parse: parse };
})();
