/* faq-policy v1 - the FAQ's factual lines are generated from one written policy, not typed in
   place: a group session is 90 minutes, a private one is 60, and the course is 12 levels in
   4 stages, the same count the rest of the site shows. The number regressed more than once, so
   the answer is rebuilt from POLICY here and nowhere else. */
(function () {
  var POLICY = { groupMin: 90, privateMin: 60, levels: 12, stages: 4 };

  function ar(T) {
    T.faq_a1 = 'كل مستوى شهر واحد: 8 محاضرات مباشرة على Zoom، محاضرتين في الأسبوع، ومدة المحاضرة ' +
      POLICY.groupMin + ' دقيقة (ساعة ونص) في الجروب و' + POLICY.privateMin + ' دقيقة (ساعة) في البرايفت. ومعه متابعة يومية على الموقع، ' +
      'وأنشطة يومية، ومشروع في نهاية المستوى. الكورس كله ' + POLICY.levels + ' مستوى في ' + POLICY.stages + ' مراحل.';
    T.faq_a3 = 'باختبار تحديد المستوى المجاني: نتيجته بتحدد مستواك من 1 لـ' + POLICY.levels +
      '، والمواد الرقمية جوه سعر المستوى. ولو اتضح في أول محاضرتين إن المستوى مش مناسب، بننقلك للمستوى الصح مرة واحدة مجانًا.';
    T.faq_a9 = 'أيوة: خطة ومادة مخصصة لك، محاضرة ' + POLICY.privateMin + ' دقيقة، ومتابعة فردية بعد كل محاضرة، ' +
      'ومواعيد مرنة بتتفق عليها وتتثبت كتابة قبل البدء. وفي برايفت تقدر تأجل المحاضرة لو بلّغت قبلها بـ24 ساعة على الأقل، بحد أقصى مرتين في المستوى.';
  }

  function en(T) {
    T.faq_a1 = 'Each level is one month: 8 live sessions on Zoom, two a week, ' + POLICY.groupMin +
      ' minutes in a group and ' + POLICY.privateMin + ' minutes in Private, plus daily follow-up on the site, daily activities, ' +
      'and an end-of-level project. The whole course is ' + POLICY.levels + ' levels across ' + POLICY.stages + ' stages.';
    T.faq_a3 = 'With the free placement test: its result sets your level from 1 to ' + POLICY.levels +
      ', and the digital materials are included in the level price. If the first two sessions show the level is not right for you, we move you to the right one once, free.';
    T.faq_a9 = 'Yes: a plan and material built for you, a ' + POLICY.privateMin + '-minute session, individual follow-up after each session, ' +
      'and flexible times agreed and confirmed in writing before you start. In Private you can postpone a session if you give at least 24 hours\' notice, up to twice per level.';
  }

  function run() {
    if (!window.T) return;
    if (window.T.ar) ar(window.T.ar);
    if (window.T.en) en(window.T.en);
    /* pages that already painted keep the old words until something repaints them */
    try { if (typeof window.applyLang === 'function') window.applyLang(); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('stepsy:lang')); } catch (e) {}
  }

  window.__faqPolicy = POLICY;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
