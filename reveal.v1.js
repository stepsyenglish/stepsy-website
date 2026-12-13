/* reveal v1 - the one reveal/motion driver for the public pages.
   The homepage used to build its own IntersectionObserver inline; that code now lives here, and
   both the homepage (through home-bundle) and the about page use this file, so the reveal
   threshold, the class it adds and the count-up trigger stay identical on both pages and a change
   here applies to both. The CSS it drives is the same pair the homepage already ships:
     .rv{opacity:0;transform:translateY(46px) scale(.98);transition:...}  .rv.in{opacity:1;transform:none} */
(function () {
  var THRESHOLD = 0.12;

  function io(onEntry) {
    if (!window.IntersectionObserver) {
      return { observe: function (e) { try { onEntry([{ isIntersecting: true, target: e }]); } catch (x) { e.classList.add('in'); } }, unobserve: function () {} };
    }
    return new IntersectionObserver(onEntry, { threshold: THRESHOLD });
  }

  function bind(root, extra) {
    var scope = root || document;
    var nodes = scope.querySelectorAll('.rv,.split');
    Array.prototype.forEach.call(nodes, function (e) {
      if (extra && extra.instant) { e.classList.add('in'); return; }
      var o = io(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add('in');
          try { o.unobserve(en.target); } catch (x) {}
          if (extra && extra.onIn) extra.onIn(en.target);
        });
      });
      o.observe(e);
    });
  }

  window.STEPSY_REVEAL = { io: io, bind: bind, threshold: THRESHOLD };

  /* pages that only need the reveal (the about page) get it without any other bundle */
  if (document.documentElement.hasAttribute('data-reveal-auto')) {
    var go = function () { bind(document, {}); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
})();
