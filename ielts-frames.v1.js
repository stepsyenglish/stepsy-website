/* picks the IELTS card frame with ?if=1|2|3 so the three can be compared side by side.
   Shape 1 is the live card, so the attribute is only set for 2 and 3. */
(function () {
  try {
    var m = /[?&]if=([123])(?:&|$)/.exec(location.search);
    if (m && m[1] !== '1') document.documentElement.setAttribute('data-if', m[1]);
  } catch (e) {}
})();
