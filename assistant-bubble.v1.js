/* STEPSY - the assistant bubble leaves the screen while the page is moving.
   A fixed bubble sits on top of whatever line is under it, so on a phone it hides during scroll
   and comes back 220ms after the page stops. The host page owns this because the widget itself is
   served from the stepsy-agent-v2 worker; the class lands on <html> so plain CSS does the work. */
(function () {
  var d = document.documentElement, timer = 0, hidden = false;
  function hide() {
    if (hidden) return;
    hidden = true;
    d.classList.add('is-scrolling');
  }
  function show() {
    if (!hidden) return;
    hidden = false;
    d.classList.remove('is-scrolling');
  }
  function tick() {
    hide();
    clearTimeout(timer);
    timer = setTimeout(show, 220);
  }
  addEventListener('scroll', tick, { passive: true });
  addEventListener('touchmove', tick, { passive: true });
  addEventListener('wheel', tick, { passive: true });
})();
