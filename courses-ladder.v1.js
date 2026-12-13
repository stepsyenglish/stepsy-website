/* STEPSY — courses ladder, rendered from the site's own data
   (window.COURSES for levels 1–9, window.ADV.levels for 10–12).
   Language follows document.documentElement.lang, which the site's own
   switcher sets, so no coupling to the bundle's internals. */
(function () {
  var T = {
    ar: {
      sub: 'كورس واحد من ١٢ مستوى: ٣ مبتدئ، ٣ متوسط، ٣ ما قبل المتقدم، و٣ محادثة متقدمة. اختار اللي يناسبك، ومش عارف تبدأ منين؟ اعمل الاختبار تحت.',
      hint: 'دوس على أي درجة تفتح الـ3 مستويات بتوعها.',
      free: 'كتب الشرح واختبار تحديد المستوى مجانا',
      lead: 'بعد المستوى ده هتقدر:',
      pill: function (n, stage) { return 'المستوى ' + n + ' من 12 · ' + stage; },
      basicTag: 'Basic Course',
      stages: { b: 'مبتدئ', i: 'متوسط', a: 'ما قبل المتقدم', adv: 'محادثة متقدمة' },
      advHead: 'Advanced Conversation · المستويات <bdi dir="ltr">10–12</bdi>',
      basicHead: 'المستويات <bdi dir="ltr">1–12</bdi>'
    },
    en: {
      sub: 'One 12-level course: 3 beginner, 3 intermediate, 3 pre-advanced, and 3 advanced conversation. Pick whichever fits you. Not sure where to start? Take the test below.',
      hint: 'Tap any step to open its 3 levels.',
      free: 'Teaching books and the placement test are free',
      lead: 'After this level you can:',
      pill: function (n, stage) { return 'Level ' + n + ' of 12 · ' + stage; },
      basicTag: 'Basic Course',
      stages: { b: 'Beginner', i: 'Intermediate', a: 'Pre-Advanced', adv: 'Advanced Conversation' },
      advHead: 'Advanced Conversation · Levels <bdi dir="ltr">10–12</bdi>',
      basicHead: 'Levels <bdi dir="ltr">1–12</bdi>'
    }
  };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function isAr(s) { return /[\u0600-\u06FF]/.test(s); }

  function collect() {
    var out = [];
    var C = window.COURSES || {};
    var order = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'];
    order.forEach(function (k) {
      var c = C[k];
      if (!c) return;
      out.push({
        n: c.num,
        title: c.title,
        lead: null,
        points: c.points,
        stage: c.num <= 3 ? 'b' : (c.num <= 6 ? 'i' : 'a')
      });
    });
    var A = (window.ADV && window.ADV.levels) || [];
    A.forEach(function (l) {
      out.push({
        n: 9 + l.n,
        title: l.title,
        lead: l.intro,
        points: l.points,
        stage: 'adv'
      });
    });
    return out;
  }

  function card(level, t) {
    var num = level.n;
    var stageName = t.stages[level.stage];
    var lead = level.lead ? level.lead : { ar: t.lead, en: t.lead };
    var pts = (level.points && (level.points[lang()] || level.points.ar)) || [];
    var body = pts.map(function (p) {
      var isAr = /[\u0600-\u06FF]/.test(p);
      return '<li' + (isAr ? '' : ' dir="ltr"') + '><bdi>' + esc(p) + '</bdi></li>';
    }).join('');
    return '<article class="ldr-card" id="level-' + num + '">' +
      '<a class="ldr-hash" href="#level-' + num + '" aria-label="' + esc(t.pill(num, stageName)) + '">' + num + '</a>' +
      '<span class="ldr-pill">' + esc(t.pill(num, stageName)) + '</span>' +
      '<h3>' + esc((level.title && (level.title[lang()] || level.title.ar)) || '') + '</h3>' +
      '<p class="ldr-lead">' + esc(lead[lang()] || lead.ar) + '</p>' +
      '<ul>' + body + '</ul></article>';
  }

  var GROUPS = [
    { range: '1–3', stage: 'b', from: 1, to: 3 },
    { range: '4–6', stage: 'i', from: 4, to: 6 },
    { range: '7–9', stage: 'a', from: 7, to: 9 },
    { range: '10–12', stage: 'adv', from: 10, to: 12 }
  ];
  var curStage = 0;

  function stageOf(level) {
    for (var i = 0; i < GROUPS.length; i++) {
      if (level >= GROUPS[i].from && level <= GROUPS[i].to) return i;
    }
    return 0;
  }

  /* the stairs switch the panel themselves: no anchor navigation, so the page
     never jumps. A direct link (#level-7 …) still opens the right stage. */
  function wire(host) {
    var ladder = host.querySelector('.ldr-ladder');
    if (!ladder) return;
    var stairs = [].slice.call(ladder.querySelectorAll('.ldr-stair'));
    var panels = [].slice.call(ladder.querySelectorAll('.ldr-panel'));

    function apply(i, opts) {
      opts = opts || {};
      if (!(i >= 0 && i < panels.length)) i = 0;
      curStage = i;
      ladder.setAttribute('data-stage', String(i));
      stairs.forEach(function (st, k) { st.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      if (opts.hash !== false) {
        try { history.replaceState(null, '', '#level-' + GROUPS[i].from); } catch (e) { }
      }
      if (opts.scroll) {
        var c = panels[i] && panels[i].querySelector('.ldr-card');
        if (c) {
          var r = c.getBoundingClientRect();
          var vh = window.innerHeight || 800;
          if (r.top < 72 || r.bottom > vh - 8) {
            try { c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
            catch (e) { c.scrollIntoView(); }
          }
        }
      }
    }

    stairs.forEach(function (st, i) {
      st.addEventListener('click', function (e) {
        e.preventDefault();
        apply(i, { scroll: true });
      });
    });

    var m = /^#level-(\d+)$/.exec(location.hash || '');
    if (m) {
      var lv = parseInt(m[1], 10);
      if (lv >= 1 && lv <= 12) {
        apply(stageOf(lv), { hash: false });
        var card = document.getElementById('level-' + lv);
        if (card) { try { card.scrollIntoView({ block: 'center' }); } catch (e) { } }
        return;
      }
    }
    apply(curStage, { hash: false });
  }

  function render() {
    var host = document.getElementById('ldr');
    if (!host) return;
    var t = T[lang()];
    var levels = collect();
    if (!levels.length) return;

    var groups = GROUPS;

    var stairs = groups.map(function (g) {
      // the old course name ("Basic Course") said nothing about the stage and was wrong on 7–9/10–12
      var tag = '';
      return '<a class="ldr-stair" href="#level-' + g.from + '">' + tag +
        '<span class="ldr-stair-b"><span class="ldr-range" dir="ltr">' + g.range + '</span>' +
        '<span class="ldr-stage">' + esc(t.stages[g.stage]) + '</span></span></a>';
    }).join('');

    var panels = groups.map(function (g) {
      var cards = levels.filter(function (l) { return l.n >= g.from && l.n <= g.to; })
        .map(function (l) { return card(l, t); }).join('');
      return '<div class="ldr-panel"><div class="ldr-cards">' + cards + '</div></div>';
    }).join('');

    host.innerHTML =
      '<p class="ldr-sub">' + esc(t.sub) + '</p>' +
      '<p class="ldr-hint">' + esc(t.hint) + '</p>' +
      '<div class="ldr-ladder"><div class="ldr-stairs">' + stairs + '</div><div class="ldr-panels">' + panels + '</div></div>' +
      '<p class="ldr-free">' + esc(t.free) + '</p>';

    wire(host);

    var advHead = document.getElementById('ldrAdvH');
    if (advHead) advHead.innerHTML = t.advHead;
    var basicHead = document.getElementById('ldrBasicH');
    if (basicHead) basicHead.innerHTML = t.basicHead;
  }

  function boot() {
    render();
    var mo = new MutationObserver(function () { render(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
