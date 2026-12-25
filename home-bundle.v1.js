/* GENERATED FILE - do not edit. Regenerate with: python3 tools/bundle.py
   Sources, in this order (sha256 of the file each line came from):
     logo.v3.js                 sha256:2b979482f77b5b16
     data.v3.js                 sha256:e0e8d155e93dae6f
     cc.v3.js                   sha256:26cebc0e538c20a7
     scrollback.v4.js           sha256:df0b393cd0c03a8d
     langfix.v2.js              sha256:b7f5ce8093101957
     app.v13.js                 sha256:7b185047cc0690f8
     sx-reviews.v1.js           sha256:15570940c5bb087f
     portal.v6.js               sha256:01304fbe4b144640
     nav-login.v1.js            sha256:388fb283506fb45d
     legal.v3.js                sha256:e1b8951178dda86c
     digits.v1.js               sha256:02b88d8422b34c91
   Built from the files above; tools/bundle.py --check fails if this drifts. */
// STEPSY logo built as live SVG (book, steps and text), not an image.
window.STEPSY_LOGO=(cls)=>`<svg class="lg lg-in-${cls||''}" viewBox="-70 -10 1780 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<g class="lg-book" fill="none" stroke="currentColor" stroke-width="20" stroke-linejoin="miter">
  <path class="lg-p" pathLength="1" d="M206 239 H10 V10 H176 Q206 10 206 40 V239"/>
  <path class="lg-p" pathLength="1" d="M206 239 H402 V10 H236 Q206 10 206 40"/>
  <path class="lg-p" pathLength="1" d="M206 239 V282"/>
</g>
<g fill="currentColor">
  <rect class="lg-l l1" x="56" y="58" width="106" height="21"/><rect class="lg-l l2" x="56" y="111" width="106" height="21"/><rect class="lg-l l3" x="56" y="164" width="106" height="21"/>
  <rect class="lg-l l1" x="251" y="58" width="106" height="21"/><rect class="lg-l l2" x="251" y="111" width="106" height="21"/><rect class="lg-l l3" x="251" y="164" width="106" height="21"/>
  <rect class="lg-s s1" x="160" y="278" width="61" height="22"/>
  <rect class="lg-s s2" x="121" y="300" width="60" height="24"/>
  <rect class="lg-s s3" x="82" y="324" width="60" height="24"/>
  <rect class="lg-s s4" x="43" y="348" width="60" height="24"/>
  <g class="lg-word"><text class="lg-ch c0" x="444" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">S</text><text class="lg-ch c1" x="643" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">T</text><text class="lg-ch c2" x="842" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">E</text><text class="lg-ch c3" x="1041" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">P</text><text class="lg-ch c4" x="1240" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">S</text><text class="lg-ch c5" x="1439" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">Y</text></g>
  <text class="lg-tag" x="444" y="315" font-family="Montserrat,'Segoe UI',Helvetica,Arial,sans-serif" font-weight="500" font-size="74" textLength="1194" lengthAdjust="spacing">TAKE THE NEXT STEP</text>
</g></svg>`;

// fit 6 letters across the wordmark width, measured with the real font
window.STEPSY_LAYOUT=(root)=>{(root||document).querySelectorAll('svg.lg').forEach(sv=>{const ch=[...sv.querySelectorAll('.lg-ch')];if(!ch.length)return;
 ch.forEach(c=>c.setAttribute('font-size',300));const w=ch.map(c=>c.getComputedTextLength());const tot=w.reduce((a,b)=>a+b,0);if(!tot)return;
 const k=Math.min(1,(1194-5*14)/tot),fs=300*k;let x=444;ch.forEach((c,i)=>{c.setAttribute('font-size',fs);c.setAttribute('x',x);x+=w[i]*k+14})})};

// المحتوى هنا بس. عدّل الكورسات والأسئلة من الملف ده.
window.LEVELS = [
  {id:"A1", name:{ar:"مبتدئ",en:"Beginner"}, desc:{ar:"بتفهم وبتقول جمل بسيطة جدا عن نفسك.",en:"You understand and say very simple sentences about yourself."}},
  {id:"A2", name:{ar:"أساسي",en:"Elementary"}, desc:{ar:"بتتكلم عن الروتين والحاجات اليومية بجمل قصيرة.",en:"You talk about routine and daily life in short sentences."}},
  {id:"B1", name:{ar:"متوسط",en:"Intermediate"}, desc:{ar:"بتتعامل في أغلب المواقف وبتحكي تجارب وآراء بسيطة.",en:"You handle most situations and share experiences and simple opinions."}},
  {id:"B2", name:{ar:"فوق المتوسط",en:"Upper-intermediate"}, desc:{ar:"بتتكلم بطلاقة نسبية وبتفهم نقاش وكلام معقد.",en:"You speak fairly fluently and follow discussions and complex talk."}},
  {id:"C1", name:{ar:"متقدم",en:"Advanced"}, desc:{ar:"بتعبر عن نفسك بدقة ومرونة في الشغل والدراسة.",en:"You express yourself precisely and flexibly at work and study."}}
];
// بيانات مؤقتة: اسم الكورس والمحتوى والمدة والسعر لسه مستنيين تفاصيلك.
window.PLANS = {
  A:{short:{ar:"مبتدئ",en:"Beginner"},name:{ar:"المبتدئين · المستويات 1 إلى 3",en:"Beginner · levels 1 to 3"}},
  B:{short:{ar:"متوسط",en:"Intermediate"},name:{ar:"المتوسطين · المستويات 4 إلى 6",en:"Intermediate · levels 4 to 6"}},
  C:{short:{ar:"متقدم",en:"Advanced"},name:{ar:"المتقدمين · المستويات 7 إلى 9",en:"Advanced · levels 7 to 9"}}
};
// 12 مستوى: 3 مبتدئ، 3 متوسط، 3 ما قبل المتقدم، 3 محادثة متقدمة. كل مستوى = 8 محاضرات Zoom + متابعة يومية على الموقع، ومدته شهر.
window.COURSES = {
  A1:{plan:"A",num:1,title:{ar:"التأسيس",en:"Foundations"},points:{ar:["تنطق صح من أول يوم — الأصوات اللي العرب بيغلطوا فيها","تعرّف نفسك وتتعرف على حد بجمل بسيطة وواضحة","تتكلم في مواقف يومية بسيطة: تحية، طلب، سؤال عن الطريق"],en:["Pronounce correctly from day one — the sounds Arabic speakers get wrong","Introduce yourself and meet someone in simple, clear sentences","Handle simple everyday situations: greeting, ordering, asking for directions"]}},
  A2:{plan:"A",num:2,title:{ar:"التواصل اليومي",en:"Everyday Communication"},points:{ar:["تكوّن جمل أطول من غير ما تقف تفكر في كل كلمة","تتعامل في مواقف الحياة اليومية: مطعم، مواصلات، شغل","تفهم المحادثات البسيطة وترد عليها في وقتها"],en:["Build longer sentences without stopping to think about every word","Handle everyday situations: restaurant, transport, work","Understand simple conversations and answer on the spot"]}},
  A3:{plan:"A",num:3,title:{ar:"التعبير عن نفسك",en:"Expressing Yourself"},points:{ar:["تعبّر عن رأيك ومشاعرك بكلام واضح","تحكي موقف أو حدث حصل لك من الأول للآخر","تستخدم الأزمنة الأساسية صح من غير ما تتلخبط"],en:["Express your opinion and feelings in clear words","Tell a story or something that happened to you from start to finish","Use the basic tenses correctly without getting mixed up"]}},
  B1:{plan:"B",num:4,title:{ar:"الثقة",en:"Confidence"},points:{ar:["تتكلم بثقة في محادثات طويلة من غير خوف من الغلط","توصف أحداث وتجارب بالتفصيل","تنطق أوضح — اللي قدامك يفهمك من أول مرة"],en:["Speak with confidence in long conversations without fearing mistakes","Describe events and experiences in detail","Speak more clearly — people understand you the first time"]}},
  B2:{plan:"B",num:5,title:{ar:"الطلاقة",en:"Fluency"},points:{ar:["تتكلم بطلاقة من غير ما تجهز الكلام في دماغك الأول","تستخدم مفردات متنوعة بدل ما تكرر نفس الكلمات","تتفاعل في مواقف اجتماعية مختلفة بثقة"],en:["Speak fluently without preparing the words in your head first","Use varied vocabulary instead of repeating the same words","Take part confidently in different social situations"]}},
  B3:{plan:"B",num:6,title:{ar:"الإقناع",en:"Persuasion"},points:{ar:["تدخل في نقاشات طويلة وتدافع عن وجهة نظرك","تحلل محتوى — فيديو، مقال، بودكاست — وتلخص رأيك فيه","تبني أفكارك وحججك بوضوح وترتيب"],en:["Take part in long discussions and defend your point of view","Analyse content — video, article, podcast — and sum up your view of it","Build your ideas and arguments clearly and in order"]}},
  C1:{plan:"C",num:7,title:{ar:"الطلاقة المتقدمة",en:"Advanced Fluency"},points:{ar:["تتكلم عن أي موضوع — حتى المعقد — بأسلوب واثق ومنظم","تناقش مواضيع معقدة: سياسة، تكنولوجيا، مجتمع","نطقك يبقى أوضح وأقرب للنطق الطبيعي"],en:["Talk about any topic — even a complex one — in a confident, organised way","Discuss complex topics: politics, technology, society","Your pronunciation becomes clearer and closer to natural speech"]}},
  C2:{plan:"C",num:8,title:{ar:"الاحتراف",en:"Professional"},points:{ar:["تتكلم إنجليزي الشغل بثقة: اجتماعات، مكالمات، مقابلات","تكتب إيميلات احترافية واضحة من غير أخطاء","تقدّم Presentations قدام أي حد بثقة"],en:["Speak business English with confidence: meetings, calls, interviews","Write clear professional emails without mistakes","Give presentations in front of anyone with confidence"]}},
  C3:{plan:"C",num:9,title:{ar:"الإتقان",en:"Mastery"},points:{ar:["تتكلم بطلاقة زي أهل اللغة — من غير تفكير ولا ترجمة","تستخدم Idioms و phrasal verbs طبيعي في كلامك","تفكر بالإنجليزي مباشرة — الكلام يطلع لوحده"],en:["Speak fluently like a native — without thinking or translating","Use idioms and phrasal verbs naturally in your speech","Think directly in English — the words come out on their own"]}}
};
// نتيجة الاختبار (A1..C1) بتتحول لمستوى من التسعة. لو الطالب جاب نص درجات المستوى اللي بعده بيتحط في المستوى الأعلى.
window.MAP = {A1:["A1","A2"],A2:["A2","A3"],B1:["B1","B2"],B2:["B2","B3"],C1:["C1","C2"]};
// آراء الطلبة: placeholders لحد ما تبعت آراء حقيقية. name/text بالشكل ده.
// آراء حقيقية من رسائل واتساب الطلبة (سكرين شوتس بعتها مصطفى). النص بالأصل زي ما اتكتب. بدون أسماء.
window.REVIEWS = [
  {dir:"ltr",name:"Ahmed Hossam",text:"The course is very interactive and engaging. We play games during the sessions that push you to speak and participate, so it's not just about receiving information. His explanation is very simple and easy to understand. I've learned a lot from him, and he always follows up with us step by step, even outside the course. Highly recommend following him ❤️ One of the best instructors I've learned from ❤️"},
  {dir:"rtl",name:"Sara Ahmed",text:"مساء الخير مستر مصطفي .. حابه اشكر حضرتك جدا علي الكورس. طريقة حضرتك في الشرح كانت واضحه وبسيطه جدا .. الانجليزي كان بنسبالي صعب وكده بس بقي دراسته أسهل وممتعه اكتر .. وحاسه ان مستوايا بدأ يتحسن جدا .. وبدأت اثق في نفسي وانا بتكلم ... شكرا جدا علي مجهود حضرتك ."},
  {dir:"rtl",name:"Karem El-Sayed",text:"بجد بشكر حضرتك علي السلاسة في الشرح و أنا أصلا من الناس إللي بتزهق بسرعة مبحسش فعلا بالوقت معاك ❤️❤️❤️"},
  {dir:"rtl",name:"Mohamed Taha",text:"مساء الخير يامستر انا علطول كان عندي مشكله ف الانجلش مكنتش بعرف اجمع حتي جمل بس لما بدأت مع مستر مصطفي السيشن بدأت اطور بشكل ملحوظ حتي مستر مخلي محاضره كلها بانجلش عشان نتفاعل ونبدأ نفكر بانجلش علطول وانشالله مستمرين مع حضرتك ❤️"}
];
window.T = {
 ar:{nav_about:"عن STEPSY",nav_verify:"التحقق من شهادة",nav_ielts:"IELTS",nav_courses:"الكورسات",nav_test:"اعرف مستواك",kicker:"STEPSY | مع مصطفى رضا",meta_title:"STEPSY (ستيبسي) | كورس إنجليزي 12 مستوى مع مصطفى رضا",meta_desc:"STEPSY (ستيبسي إنجلش): كورس إنجليزي 12 مستوى مع مصطفى رضا ومدرسين معتمدين من كامبريدج. اعرف مستواك حسب CEFR مجانا.",
  h1:"اتعلم إنجليزي مع ستيبسي<br>خطوة بخطوة، من الصفر للطلاقة",lead:"خطة 12 شهر تغيّر مستواك: تتكلم بثقة وتفهم أسرع وتستخدم الإنجليزي في الدراسة والشغل والسفر.",
  cta1:"ابدأ اختبار تحديد المستوى",cta2:"شوف الكورسات",st1:"طالب اتعلموا معانا",st2:"مدرب معتمد",st3:"في 3 خطط",st3u:"مستوى",st_camb:"مدرسين معتمدين من Cambridge",
  about_h:"أنا مصطفى رضا",about_p1:"مدرب لغة إنجليزية ومؤسس STEPSY. من 2020 وأنا بساعد آلاف الطلاب يتكلموا إنجليزي بثقة — درّبت أكتر من 5,800 طالب و50+ مدرس، وحاصل على شهادة Cambridge، وTEFL وTESOL من جامعة Arizona State وTTT من London Training College.",about_p2:"فلسفتي بسيطة: الإنجليزي مهارة بتتعلّم بالكلام والممارسة، مش بالحفظ. عشان كده كل جلسة مبنية على محادثة حقيقية ومواقف من حياتك وشغلك، مع تصحيح فوري — فتطلع من كل جلسة قادر تستخدم اللي اتعلمته على طول.",about_p3:"STEPSY معمول عشان يوصّلك لهدفك خطوة بخطوة، من أول محادثة لحد الطلاقة.",
  courses_h:"الكورسات",courses_sub:"3 مبتدئ، 3 متوسط، 3 ما قبل المتقدم، 3 محادثة متقدمة في كورس الـ12 مستوى، وكورس <bdi dir=\"ltr\" style=\"white-space:nowrap\">Advanced Conversation</bdi> منفصل بـ<bdi dir=\"ltr\" style=\"white-space:nowrap\">3 Levels</bdi>. اختار اللي يناسبك. مش عارف تبدأ منين؟ اعمل الاختبار تحت.",level:"المستوى",of9:"من 12",lv_lead:"بعد المستوى ده هتقدر:",
  meta:"8 محاضرات Zoom + متابعة يومية على الموقع + أنشطة يومية + مشروع في نهاية كل مستوى · مدة المستوى شهر",pre_sub:"بنجهز مسارك التعليمي...",eyebrow:"CHAPTER 00 — STEPSY",ch1:"CHAPTER 01 — عن STEPSY",ch2:"CHAPTER 02 — الكورسات",ch3:"CHAPTER 04 — اختبار المستوى",ch4:"CHAPTER 05 — آراء الطلبة",f1:"مع مصطفى رضا مباشرة",f2:"جوه بوابة الطالب، كل يوم",f3t:"أنشطة ومشروع",f3:"مشروع في نهاية كل مستوى",f4t:"مجاني",f4:"كتب الشرح واختبار المستوى",how_h:"12 شهر، 4 مراحل، خطوة بخطوة",how1:"محاضرات مباشرة على Zoom",how2:"متابعة وتصحيح يومية على الموقع",how3:"تطوير تدريجي واضح في كل مستوى لحد الطلاقة",how_p:"كل مستوى = 8 محاضرات Zoom + متابعة يومية على الموقع + أنشطة يومية + مشروع في نهايته. الكورس بالكامل 12 شهر.",free:"كتب الشرح واختبار تحديد المستوى مجانا",ielts_link:"محتاج آيلتس؟ شوف كورس الآيلتس",
  test_h:"اختبار تحديد المستوى من STEPSY",test_sub:"أول اختبار تحديد مستوى تكيفي في مصر والوطن العربي. بيفهم مستواك سؤال بسؤال، وكل سؤال بيتظبط على إجابتك، وبيوصلك لأدق نتيجة في أقل من ١٠ دقايق.",test_cta_btn:"ابدأ اختبار تحديد المستوى",
  q_of:(a,b)=>`سؤال ${a} من ${b}`,prev:"السابق",next:"التالي",finish:"شوف النتيجة",score:"النتيجة",your_level:"مستواك التقريبي حسب معايير CEFR",your_course:"ابدأ من",
  note:"ده اختبار تحديد مستوى من STEPSY بيرشحلك مستوى في الكورس، مش شهادة CEFR رسمية. النتيجة تقدير سريع وبتتأكد في أول حصة.",again:"أعد الاختبار",see:"شوف تفاصيل المستوى",
  contact:"تواصل معنا",book:"احجز الآن",pv_intro:"خطة STEPSY للطلاقة – برايفت",pv_line:"لو محتاج تتعلم إنجليزي بطريقة أسرع، وأعمق، ومفصلة لاحتياجاتك... فالـ Private plan مع STEPSY هي أنسب اختيار ليك",pv_why:"ليه تختار البرايفت؟",pv1:"جلسة فردية تفاعلية بالكامل — كل دقيقة في الجلسة ليك أنت بس",pv2:"خطة مبنية على مستواك وهدفك — مش منهج جاهز بيتطبق على الكل",pv3:"Material مصممة مخصوص ليك — مشمولة في السعر من غير أي تكلفة زيادة",pv4:"متابعة فردية بعد كل جلسة — تعرف اتقدمت في إيه وإيه اللي جاي",pv5:"مواعيد مرنة — تختار الوقت اللي يناسب يومك",pr_line:"لو عايز تتعلم إنجليزي وسط مجموعة صغيرة من 3 لـ 6 طلاب زيك، تتدرب على الكلام الحقيقي، وتفضل متحمس تكمل... فالـ Group plan مع STEPSY هو أنسب اختيار ليك",pr_why:"ليه تختار الـ Group؟",pv_eg:"للحجز من داخل مصر",geo_eg:"داخل مصر",geo_us:"خارج مصر",pv_us:"للحجز من خارج مصر",usd:"دولار",pi1:"شرح ومتابعة فردية",pi_live:"جلسات Live على Zoom",pi2:"الكتب والـ Learning Materials",pi3:"متابعة مستوى الطالب وتطوره",pi4:"Placement Test مجانًا لتحديد المستوى المناسب",pr_eye:"CHAPTER 03 — الأسعار",best:"أفضل عرض",pr_h:"باقات STEPSY",pr_gh:"خطة STEPSY للطلاقة – جروب",pr_tg:"جروب",pr_tp:"برايفت",pr1:"مجموعة صغيرة من 3 لـ 6 طلاب بس — كل واحد بيتكلم في كل جلسة، والمدرب عارف مستواك بالاسم، مش مجرد رقم في مجموعة كبيرة زي باقي الأماكن",pr2:"جلسات Live على Zoom — تفاعل مباشر مع المدرب وزمايلك",pr3:"Placement Test مجاني — تبدأ من المستوى الصح بالظبط، مش من الأول",pr4:"كتب و Learning Materials مع كل مستوى — تذاكر وتطبق بين الجلسات",pr5:"متابعة لمستواك وتطورك — تعرف تقدمك أول بأول",pr_l1:"مستوى واحد",pr_l2:"مستويين",pr_l3:"3 مستويات",egp:"جنيه",pr_note:"شامل الشرح والمتابعة الشخصية والكتب + اختبار تحديد المستوى مجانًا.",rev_h:"آراء الطلبة",who:"طالب في STEPSY · رسالة واتساب",rev_sub:"طلبة اتعلموا مع STEPSY بيحكوا تجربتهم.",end_h:"جاهز تبدأ؟",end_sub:"كلمنا على واتساب وابعتلنا مستواك، وهنرشحلك الكورس المناسب."},
 en:{nav_about:"About STEPSY",nav_verify:"Verify a certificate",nav_ielts:"IELTS",nav_courses:"Courses",nav_test:"Find your level",kicker:"STEPSY | with Mostafa Reda",meta_title:"STEPSY English | 12-Level English Course with Mostafa Reda",meta_desc:"STEPSY English: a 12-level English course with Mostafa Reda and Cambridge-certified teachers. Take the free CEFR placement test.",
  h1:"Learn English with STEPSY<br>step by step, from zero to fluency",lead:"A 12-month plan to change your level: speak with confidence, understand faster and use English in study, work and travel.",
  cta1:"Take the level test",cta2:"See the courses",st1:"students learned with us",st2:"certified trainer",st3:"across 3 plans",st3u:"levels",st_camb:"Cambridge-certified teachers",
  about_h:"I'm Mostafa Reda",about_p1:"An English trainer and the founder of STEPSY. Since 2020 I have helped thousands of students speak English with confidence — I have trained more than 5,800 students and 50+ teachers, and I hold a Cambridge certificate, plus TEFL and TESOL from Arizona State University and TTT from London Training College.",about_p2:"My philosophy is simple: English is a skill you learn by speaking and practising, not by memorising. That is why every session is built on real conversation and situations from your life and work, with instant correction — so you leave each session able to use what you learned straight away.",about_p3:"STEPSY is built to get you to your goal step by step, from your first conversation to fluency.",
  courses_h:"The courses",courses_sub:"One 12-level course: 3 beginner, 3 intermediate, 3 pre-advanced and 3 advanced conversation. Pick whichever fits you. Not sure where to start? Take the test below.",level:"Level",of9:"of 12",lv_lead:"After this level you can:",
  meta:"8 live Zoom lectures + daily follow-up on the site + daily activities + a project at the end of each level · one month per level",pre_sub:"Preparing your learning path...",eyebrow:"CHAPTER 00 — STEPSY",ch1:"CHAPTER 01 — About STEPSY",ch2:"CHAPTER 02 — Courses",ch3:"CHAPTER 04 — Placement test",ch4:"CHAPTER 05 — Student reviews",f1:"Live with Mostafa Reda",f2:"Inside the student portal, every day",f3t:"Activities and a project",f3:"A project at the end of every level",f4t:"Free",f4:"Teaching books and the placement test",how_h:"12 months, 4 stages, step by step",how1:"Live lectures on Zoom",how2:"Daily follow-up and correction on the site",how3:"Clear gradual progress in every level until fluency",how_p:"Every level = 8 Zoom lectures + daily follow-up on the site + daily activities + an end-of-level project. The full course is 12 months.",free:"Teaching books and the placement test are free",ielts_link:"Need IELTS? See the IELTS course",
  test_h:"STEPSY placement test",test_sub:"The first adaptive English placement test in Egypt and the Arab world. It reads your level question by question, adapts each one to your answer, and gives you the sharpest result in under 10 minutes.",test_cta_btn:"Start the placement test",
  q_of:(a,b)=>`Question ${a} of ${b}`,prev:"Back",next:"Next",finish:"See my result",score:"Score",your_level:"Your estimated level by CEFR",your_course:"Start from",
  note:"This is a STEPSY placement test that recommends a course level. It is not an official CEFR certificate. The result is a quick estimate, confirmed in the first session.",again:"Retake the test",see:"See level details",
  contact:"Contact us",book:"Book now",pv_intro:"STEPSY Fluency plan – Private",pv_line:"If you need to learn English faster, deeper, and tailored to your needs... then the Private plan with STEPSY is the right choice for you",pv_why:"Why choose Private?",pv1:"A fully interactive one-to-one session — every minute of the session is for you alone",pv2:"A plan built on your level and your goal — not a ready-made curriculum applied to everyone",pv3:"Materials designed just for you — included in the price at no extra cost",pv4:"Individual follow-up after every session — you know what you improved and what comes next",pv5:"Flexible scheduling — you pick the time that fits your day",pr_line:"If you want to learn English in a small group of 3 to 6 students like you, practise real speaking, and stay motivated to keep going... then the Group plan with STEPSY is the right choice for you",pr_why:"Why choose Group?",pv_eg:"Booking from inside Egypt",geo_eg:"Inside Egypt",geo_us:"Outside Egypt",pv_us:"Booking from outside Egypt",usd:"USD",pi1:"One-to-one teaching and follow-up",pi_live:"Live Zoom sessions",pi2:"Books and learning materials",pi3:"Tracking the student's level and progress",pi4:"A free placement test to find the right level",pr_eye:"CHAPTER 03 — Pricing",best:"Best deal",pr_h:"STEPSY plans",pr_gh:"STEPSY Fluency plan – Group",pr_tg:"Group",pr_tp:"Private",pr1:"A small group of just 3 to 6 students — everyone speaks in every session, and the trainer knows your level by name, not just a number in a big group like other places",pr2:"Live sessions on Zoom — direct interaction with the trainer and your classmates",pr3:"A free placement test — you start at exactly the right level, not from the beginning",pr4:"Books and learning materials with every level — you study and practise between sessions",pr5:"Tracking your level and progress — you see your progress as it happens",pr_l1:"One level",pr_l2:"Two levels",pr_l3:"3 levels",egp:"EGP",pr_note:"Includes teaching, personal follow-up, books and a free placement test.",rev_h:"Student reviews",who:"A STEPSY student · WhatsApp message",rev_sub:"Students who learned with STEPSY share their experience.",end_h:"Ready to start?",end_sub:"Message us on WhatsApp with your level and we will recommend the right course."}
};
// كل سؤال: q = السؤال، o = الاختيارات، a = رقم الإجابة الصح (يبدأ من 0)
window.QUESTIONS = [
 {l:"A1",q:"She ___ a teacher.",o:["is","am","are","be"],a:0},
 {l:"A1",q:"I ___ from Egypt.",o:["is","am","are","do"],a:1},
 {l:"A1",q:"___ is your name?",o:["Who","Where","What","When"],a:2},
 {l:"A1",q:"There ___ two books on the table.",o:["is","am","be","are"],a:3},
 {l:"A1",q:"This is my sister. ___ name is Sara.",o:["Her","His","She","Hers"],a:0},
 {l:"A1",q:"I have ___ apple in my bag.",o:["a","an","the","some"],a:1},
 {l:"A2",q:"Yesterday I ___ to the cinema.",o:["go","goes","went","going"],a:2},
 {l:"A2",q:"He ___ football every Friday.",o:["play","playing","played","plays"],a:3},
 {l:"A2",q:"I'm ___ than my brother.",o:["taller","tall","tallest","more tall"],a:0},
 {l:"A2",q:"We ___ watching TV when you called.",o:["was","were","are","did"],a:1},
 {l:"A2",q:"How ___ money do you need?",o:["many","some","much","any"],a:2},
 {l:"A2",q:"She has lived here ___ three years.",o:["since","during","from","for"],a:3},
 {l:"B1",q:"If it rains tomorrow, we ___ at home.",o:["stay","will stay","stayed","would stay"],a:1},
 {l:"B1",q:"I have lived here ___ 2015.",o:["for","from","since","during"],a:2},
 {l:"B1",q:"The book ___ by a famous author.",o:["wrote","is writing","has wrote","was written"],a:3},
 {l:"B1",q:"You ___ smoke here. It's not allowed.",o:["mustn't","don't have to","needn't","may"],a:0},
 {l:"B1",q:"She's the woman ___ car was stolen.",o:["who","whose","which","that"],a:1},
 {l:"B1",q:"I'd rather ___ at home tonight.",o:["to stay","staying","stay","stayed"],a:2},
 {l:"B2",q:"If I ___ more time, I would learn another language.",o:["have","will have","would have","had"],a:3},
 {l:"B2",q:"By the time we arrived, the film ___.",o:["had already started","already started","has already started","was already starting"],a:0},
 {l:"B2",q:"She suggested ___ a taxi.",o:["to take","taking","take","took"],a:1},
 {l:"B2",q:"I'm not used to ___ up so early.",o:["get","got","getting","be getting"],a:2},
 {l:"B2",q:"We had the report ___ by a professional.",o:["write","writing","wrote","written"],a:3},
 {l:"B2",q:"I wish I ___ more attention in class.",o:["had paid","paid","have paid","would pay"],a:0},
 {l:"C1",q:"Hardly ___ the office when it started to rain.",o:["had I left","I had left","I left","did I leave"],a:0},
 {l:"C1",q:"He denied ___ anything about the missing money.",o:["to know","knowing","know","having known to"],a:1},
 {l:"C1",q:"The project was delayed, ___ the team's best efforts.",o:["although","however","despite","in spite"],a:2},
 {l:"C1",q:"Had she known the truth, she ___ differently.",o:["would act","will act","had acted","would have acted"],a:3},
 {l:"C1",q:"The committee insisted that he ___ present at every meeting.",o:["is","be","was","being"],a:1},
 {l:"C1",q:"___ the evidence, the jury reached a verdict quickly.",o:["Weighing","To weigh","Having weighed","Weighed"],a:2}
];
window.STEPSY_ENDPOINT="https://script.google.com/macros/s/AKfycbySb9zK1Y6CBbx0V4gpBxZTs115dUcpaS89cYS2CDhLBa-v5vpk5E-izet0ybVQ2nyB/exec";
window.STEPSY_WA_TEXT="أهلاً، عايز أحجز مكان في كورس STEPSY. ممكن تفاصيل المواعيد والأسعار؟";

// المستويات بتتسمى «المستوى N» بس: الأكواد A1..C3 بتاعتنا ومش معايير CEFR، فبنشيلها عشان الطالب ميتلخبطش
Object.values(window.COURSES).forEach(c=>{c.title.ar=c.title.ar.replace(/^\w\d · /,`المستوى ${c.num} · `);c.title.en=c.title.en.replace(/^\w\d · /,`Level ${c.num} · `)});

/* ===== الكورس المتقدم للمحادثة (Advanced Conversation Course) =====
   نص توفي زي ما هو (ديسمبر 2026). منتج منفصل عن الـ12 مستوى: الموقع بيعرضه في قسم لوحده،
   والـ12 مستوى ونصوصها (3 خطط، 4 مراحل، 12 شهر، من 1) مابتتغيرش. */
window.ADV = {
  meta:{ar:"3 شهور · 3 Levels · كل Level شهر = 8 Live Sessions",en:"3 months · 3 levels · one month per level = 8 live sessions"},
  levels:[
    {n:1,code:"Level 1",title:{ar:"Speak More Naturally",en:"Speak More Naturally"},
     intro:{ar:"هنركز على إن كلامك يبقى أسرع وأكتر طبيعية، من غير ما تفضل تترجم كل جملة في دماغك.",
            en:"We focus on making your speech faster and more natural, without translating every sentence in your head first."},
     points:{ar:["Speaking for longer without stopping","Natural expressions & everyday phrases","Linking ideas smoothly","Asking better follow-up questions","Keeping conversations going","التعامل مع الـ hesitation وتقليل التوقف أثناء الكلام"],
             en:["Speaking for longer without stopping","Natural expressions & everyday phrases","Linking ideas smoothly","Asking better follow-up questions","Keeping conversations going","Handling hesitation and cutting down on pauses while you speak"]},
     goal:{ar:"تتكلم براحة أكتر وتحافظ على Conversation كاملة من غير ما تحس إنك بتدور على كل كلمة.",
           en:"You speak more comfortably and hold a whole conversation without feeling like you are hunting for every word."},
     who:{ar:"لمن عنده أساسيات إنجليزي ويعرف يكوّن جمل، بس بيتكسف أو بيتلخبط لما يبدأ يتكلم، وبيلاقي نفسه بيترجم كل جملة في دماغه قبل ما ينطقها.",
          en:"For learners who know the basics and can build sentences, but freeze or get stuck when they start speaking, and find themselves translating every sentence before saying it."}},
    {n:2,code:"Level 2",title:{ar:"Express Yourself Better",en:"Express Yourself Better"},
     intro:{ar:"هنا هنبدأ ننقل كلامك من الجمل البسيطة لكلام أعمق وأوضح.",
            en:"Here we start moving your speech from simple sentences to deeper, clearer talk."},
     points:{ar:["Expressing opinions clearly","Agreeing & disagreeing naturally","Explaining and defending your ideas","Storytelling & describing experiences","Advanced vocabulary in real conversations","Discussions about real-life and interesting topics"],
             en:["Expressing opinions clearly","Agreeing & disagreeing naturally","Explaining and defending your ideas","Storytelling & describing experiences","Advanced vocabulary in real conversations","Discussions about real-life and interesting topics"]},
     goal:{ar:"تعرف تقول بالظبط اللي في دماغك بدل ما تكون عارف الفكرة لكن مش عارف تعبر عنها بالإنجليزي.",
           en:"You can say exactly what is on your mind, instead of knowing the idea but not being able to express it in English."},
     who:{ar:"لمن بيتكلم بجمل بسيطة وبيحس إن كلامه سطحي، وعايز يعبّر عن رأيه ويفسّر أفكاره ويحكي مواقف بشكل أوضح وأعمق.",
          en:"For learners who speak in simple sentences and feel their English sounds flat, and want to express opinions, explain ideas and tell stories more clearly and deeply."}},
    {n:3,code:"Level 3",title:{ar:"Advanced Fluency",en:"Advanced Fluency"},
     intro:{ar:"المستوى الأخير هيكون أقرب لاستخدام الإنجليزي الحقيقي في الدراسة، الشغل، السفر والنقاشات المتقدمة.",
            en:"The last level is closer to real English use in study, work, travel and advanced discussions."},
     points:{ar:["Debates & advanced discussions","Persuasion and negotiation","Problem-solving conversations","Presenting ideas confidently","Idioms, phrasal verbs & natural expressions","Speaking spontaneously about unfamiliar topics"],
             en:["Debates & advanced discussions","Persuasion and negotiation","Problem-solving conversations","Presenting ideas confidently","Idioms, phrasal verbs & natural expressions","Speaking spontaneously about unfamiliar topics"]},
     goal:{ar:"توصل لمرحلة إنك تقدر تدخل أي Conversation تقريبًا بثقة، وتتعامل مع المواقف المختلفة بشكل تلقائي وطبيعي.",
           en:"You reach the point where you can enter almost any conversation with confidence and handle different situations automatically and naturally."},
     who:{ar:"لمن كلامه ماشي بالفعل وعايز يوصل لاستخدام الإنجليزي الحقيقي في الشغل والدراسة والسفر والنقاشات، ويتكلم بثقة في مواضيع جديدة عليه.",
          en:"For learners who can already hold a conversation and want real-world English for work, study, travel and discussion, and to speak confidently about unfamiliar topics."}}
  ]
};

Object.assign(window.T.ar, {
  nav_adv:"الكورس المتقدم",
  adv_eyebrow:"ADVANCED CONVERSATION",
  adv_h:"Advanced Conversation Course",
  adv_sub1:"بعد ما تخلص المستويات الأساسية، رحلتك مع الإنجليزي مش بتقف هنا",
  adv_sub2:"الـ Advanced Conversation Course معمول للطلبة اللي عندهم أساس قوي بالفعل، وعايزين ينقلوا كلامهم لمستوى أعلى من حيث <bdi dir=\"ltr\">Fluency, Confidence, Vocabulary & Natural Communication</bdi>.",
  adv_meta:"<span style=\"display:inline-block;white-space:nowrap;unicode-bidi:isolate\">3 شهور<span style=\"opacity:.55;padding:0 7px\">·</span></span><span style=\"display:inline-block;white-space:nowrap;unicode-bidi:isolate\"><bdi dir=\"ltr\">3 Levels</bdi><span style=\"opacity:.55;padding:0 7px\">·</span></span><span style=\"display:inline-block;white-space:nowrap;unicode-bidi:isolate\">كل <bdi dir=\"ltr\">Level</bdi> شهر = <bdi dir=\"ltr\">8 Live Sessions</bdi></span>",
  adv_plan_label:"3 Levels",
  adv_goal_label:"الهدف:",
  adv_learn_h:"بيعلم إيه",
  adv_who_h:"لمين",
  adv_goal_h:"بيوصلك لفين",
  adv_diff_h:"إيه الفرق بين الـ <bdi dir=\"ltr\" style=\"white-space:nowrap\">Advanced Conversation</bdi> (المستويات ١٠–١٢) والمستويات الأساسية؟",
  adv_diff_p1:"في المستويات الأساسية بنبني مع بعض اللغة خطوة بخطوة: <bdi dir=\"ltr\">Grammar + Vocabulary + Pronunciation + Listening + Speaking</bdi>.",
  adv_diff_p2:"لكن في الـ Advanced Conversation التركيز الأكبر بيكون على: <b><bdi>Using English, not studying English.</bdi></b> مهارات بس، مش جرامر.",
  adv_diff_p3:"يعني بدل ما تتعلم Rule جديدة وتطبق عليها، هتستخدم كل اللي اتعلمته بالفعل في مناقشات، مواقف حقيقية، Activities وConversations تخليك تتكلم بشكل أسرع، أريح وأقرب للطبيعي.",
  adv_end1:"بعد الـ3 شهور، الهدف مش إنك تعرف إنجليزي أكتر بس… الهدف إنك تعرف تستخدم الإنجليزي اللي عندك باحتراف وثقة أكبر.",
  adv_tag:"STEPSY – Speak More. Think Less. Communicate Better.",
  adv_price:"السعر: قريبًا",acc_basic_t:"Basic Course",acc_basic_s:"الـ12 Levels · 4 مراحل · 12 شهر",acc_adv_t:"Advanced Conversation",acc_adv_s:"<bdi dir=\"ltr\">3 Levels</bdi> · 3 شهور · كورس منفصل",pr_toggle:"الأسعار",
});

Object.assign(window.T.en, {
  nav_adv:"Advanced course",
  adv_eyebrow:"ADVANCED CONVERSATION",
  adv_h:"Advanced Conversation Course",
  adv_sub1:"Once you finish the core levels, your English journey does not stop here",
  adv_sub2:"The Advanced Conversation Course is for students who already have a strong base and want to take their speaking to a higher level of fluency, confidence, vocabulary and natural communication.",
  adv_meta:"3 months · 3 levels · one month per level = 8 live sessions",
  adv_plan_label:"3 Levels",
  adv_goal_label:"Goal:",
  adv_learn_h:"What it teaches",
  adv_who_h:"Who it is for",
  adv_goal_h:"Where it takes you",
  adv_diff_h:"What is the difference between Advanced Conversation (levels 10-12) and the core levels?",
  adv_diff_p1:"In the core levels we build the language together, step by step: grammar + vocabulary + pronunciation + listening + speaking.",
  adv_diff_p2:"In the Advanced Conversation course the focus is on: <b dir=\"ltr\">Using English, not studying English.</b> Skills only, not grammar.",
  adv_diff_p3:"Instead of learning a new rule and applying it, you use everything you have already learned in discussions, real situations, activities and conversations that make you speak faster, more comfortably and closer to natural.",
  adv_end1:"After the 3 months, the goal is not just to know more English… it is to use the English you have with more skill and confidence.",
  adv_tag:"STEPSY – Speak More. Think Less. Communicate Better.",
  adv_price:"Price: coming soon",acc_basic_t:"Basic Course",acc_basic_s:"The 12 levels · 3 plans · 12 months",acc_adv_t:"Advanced Conversation",acc_adv_s:"3 levels · 3 months · a separate course",pr_toggle:"Prices",
});

// FAQ section (added Dec 9, 2026)
Object.assign(window.T.ar,{"faq_eye": "CHAPTER 06 — أسئلة شائعة", "faq_h": "أسئلة بتتكرر قبل الاشتراك", "faq_sub": "كل إجابة هنا مأخوذة من سياسة STEPSY المكتوبة على الموقع. التفاصيل الكاملة والاستثناءات في صفحة سياسة الطالب.", "faq_q1": "الكورس شكله إيه؟ والمستوى بياخد قد إيه؟", "faq_a1": "كل مستوى شهر واحد: 8 محاضرات مباشرة على Zoom، محاضرتين في الأسبوع، ومدة المحاضرة 90 دقيقة (ساعة ونص) في الجروب و60 دقيقة (ساعة) في البرايفت. ومعه متابعة يومية على الموقع، وأنشطة يومية، ومشروع في نهاية المستوى. الكورس كله 12 مستوى في 4 مراحل.", "faq_q2": "المحاضرات مباشرة ولا مسجلة؟ وكام طالب في المجموعة؟", "faq_a2": "مباشرة على Zoom مع المدرب، والمجموعة من 3 لـ6 طلاب بس. المحاضرة الجماعية مش بتتأجل لو طالب غاب، لكن الغايب بيوصله خلاصة المحاضرة والأنشطة المرتبطة بيها.", "faq_q3": "أبدأ من أنهي مستوى؟", "faq_a3": "باختبار تحديد المستوى المجاني: نتيجته بتحدد مستواك من 1 لـ12، والمواد الرقمية جوه سعر المستوى. ولو اتضح في أول محاضرتين إن المستوى مش مناسب، بننقلك للمستوى الصح مرة واحدة مجانًا.", "faq_q4": "الشهادة معتمدة؟", "faq_a4": "بعد اجتياز كل مستوى بتاخد شهادة إتمام رقمية من STEPSY مجانًا، بشرطين: حضور 75% على الأقل، واجتياز تقييم نهاية المستوى ومشروعه. الشهادة بتوثّق إتمامك المستوى عندنا، وهي مش شهادة معتمدة دوليًا، ومش بديل لنتيجة IELTS.", "faq_q5": "الدفع إزاي؟", "faq_a5": "داخل مصر: فودافون كاش، أو إنستا باي، أو تحويل بنكي. من بره مصر: بالدولار بالكارت أو بالتحويل البنكي. الدفع كامل قبل بدء المستوى، وتأكيد الدفع بيوصلك على واتساب أو الإيميل.", "faq_q6": "ينفع أقسّط؟", "faq_a6": "الدفع كامل هو الأساس. التقسيط مش حق تلقائي: بيتقدم طلب للإدارة، وهي اللي بترد بالموافقة أو الرفض، ولو اتوافق يبقى نص المبلغ قبل أول مستوى ونص المبلغ بعده.", "faq_q7": "لو غيّرت رأيي، الاسترداد بيمشي إزاي؟", "faq_a7": "لو ألغيت قبل بدء مستواك بـ3 أيام أو أكتر: يُسترد المبلغ بعد خصم 10% رسوم إدارية وحجز مقعد، أو يُحوَّل كاملًا (100%) رصيدًا لدفعة قادمة. أقل من 3 أيام: يُسترد المبلغ بعد خصم 15%. بعد المحاضرة الأولى وقبل التانية: يُسترد ثمن المحاضرات المتبقية بعد خصم 15% من إجمالي قيمة المستوى. من المحاضرة التانية فصاعدًا: لا يوجد استرداد نقدي، ويبقى لك حق التجميد أو التحويل. ولو إحنا اللي لغينا الدفعة أو لم يكتمل الحد الأدنى للمجموعة: استرداد 100% أو تحويل مجاني، وده اختيارك. الاسترداد المعتمد بينفذ لنفس وسيلة الدفع خلال 7 إلى 14 يوم عمل من الموافقة على الطلب.", "faq_q8": "لو حصل ظرف ومقدرتش أكمل؟", "faq_a8": "تأجيل بدء المستوى مرة واحدة مجانًا لو طلبته قبل بدء دفعتك بـ3 أيام على الأقل. وأثناء المستوى، لو حصل ظرف مفاجئ موثّق، تقدر تجمّد المحاضرات المتبقية مرة واحدة وتستكملها في أقرب دفعة، بحد أقصى 6 شهور من تاريخ التجميد. الغياب المسموح محاضرتين من 8، والتأخير أكتر من 15 دقيقة بيتسجل غياب.", "faq_q9": "في برايفت؟", "faq_a9": "أيوة: خطة ومادة مخصصة لك، محاضرة 60 دقيقة، ومتابعة فردية بعد كل محاضرة، ومواعيد مرنة بتتفق عليها وتتثبت كتابة قبل البدء. وفي برايفت تقدر تأجل المحاضرة لو بلّغت قبلها بـ24 ساعة على الأقل، بحد أقصى مرتين في المستوى.", "faq_q10": "في كورس للأطفال أو IELTS أو Business English؟", "faq_a10": "أيوة، بتتظبط مع الإدارة حسب المواعيد المتاحة والتكلفة. وBusiness English موجود جوه المستوى الثامن من الكورس الأساسي.", "faq_more": "التفاصيل الكاملة والاستثناءات في", "faq_more_link": "سياسة الطالب."});
Object.assign(window.T.en,{"faq_eye": "CHAPTER 06 — FAQ", "faq_h": "Questions people ask before joining", "faq_sub": "Every answer here comes from STEPSY's written policy on the site. Full details and exceptions are on the student policy page.", "faq_q1": "How is the course built? How long is a level?", "faq_a1": "Each level is one month: 8 live sessions on Zoom, two a week, 90 minutes in a group and 60 in Private, plus daily follow-up on the site, daily activities, and an end-of-level project. The whole course is 12 levels across 4 stages.", "faq_q2": "Are the sessions live or recorded? How many students in a group?", "faq_a2": "Live on Zoom with the trainer, in groups of 3 to 6 students. A group session is not postponed if one student misses it, and that student gets the session summary and its activities.", "faq_q3": "Which level do I start from?", "faq_a3": "With the free placement test: its result sets your level from 1 to 12, and the digital materials are included in the level price. If the first two sessions show the level is not right for you, we move you to the right one once, free.", "faq_q4": "Is the certificate accredited?", "faq_a4": "After passing each level you get a digital completion certificate from STEPSY, free, on two conditions: at least 75% attendance, and passing the end-of-level assessment and project. It documents that you completed the level with us. It is not an internationally accredited certificate, and not a substitute for an IELTS score.", "faq_q5": "How do I pay?", "faq_a5": "Inside Egypt: Vodafone Cash, InstaPay, or a bank transfer. From outside Egypt: by card in USD or by bank transfer. Payment is in full before the level starts, and your payment confirmation arrives on WhatsApp or email.", "faq_q6": "Can I pay in instalments?", "faq_a6": "Full payment is the default. Instalments are not an automatic right: you send a request to the administration and they approve or decline it. If approved, half is paid before the first level and half after it.", "faq_q7": "If I change my mind, how does a refund work?", "faq_a7": "Cancel 3 days or more before your level starts: the amount is refunded after a 10% admin and seat fee, or 100% converted to credit for a coming batch. Less than 3 days: refunded after a 15% deduction. After the first session and before the second: the remaining sessions are refunded after a 15% deduction from the level price. From the second session on: no cash refund, and your right to freeze or transfer stays. If we cancel the batch or the group does not reach its minimum, you get a 100% refund or a free transfer, your choice. An approved refund is paid to the same payment method within 7 to 14 working days of approval.", "faq_q8": "What if something comes up and I can't continue?", "faq_a8": "Postponing the start of your level once is free if you ask at least 3 days before your batch starts. During the level, for a documented sudden circumstance you can freeze the remaining sessions once and continue them in the nearest batch, within 6 months of the freeze date. Allowed absence is two sessions out of 8, and arriving more than 15 minutes late counts as absent.", "faq_q9": "Is there a private option?", "faq_a9": "Yes: a plan and material built for you, a 60-minute session, individual follow-up after each session, and flexible times agreed and confirmed in writing before you start. In Private you can postpone a session if you give at least 24 hours' notice, up to twice per level.", "faq_q10": "Do you have courses for kids, IELTS, or Business English?", "faq_a10": "Yes, arranged with the administration depending on available times and cost. Business English is inside level 8 of the main course.", "faq_more": "Full details and exceptions are in", "faq_more_link": "the student policy."});

window.CC_ARAB=[{"i":"EG","d":"20","min":10,"max":10,"ar":"مصر","en":"Egypt","p":"1[0125]"},{"i":"SA","d":"966","min":9,"max":9,"ar":"السعودية","en":"Saudi Arabia","p":"5|1[1-9]"},{"i":"AE","d":"971","min":9,"max":9,"ar":"الإمارات","en":"United Arab Emirates","p":"5|[2-9]"},{"i":"KW","d":"965","min":8,"max":8,"ar":"الكويت","en":"Kuwait","p":"[569]"},{"i":"QA","d":"974","min":8,"max":8,"ar":"قطر","en":"Qatar","p":"[3-7]"},{"i":"BH","d":"973","min":8,"max":8,"ar":"البحرين","en":"Bahrain","p":"[136]"},{"i":"OM","d":"968","min":8,"max":8,"ar":"عُمان","en":"Oman","p":"[279]"},{"i":"JO","d":"962","min":8,"max":9,"ar":"الأردن","en":"Jordan","p":""},{"i":"LB","d":"961","min":7,"max":8,"ar":"لبنان","en":"Lebanon","p":""},{"i":"LY","d":"218","min":9,"max":9,"ar":"ليبيا","en":"Libya","p":"9"},{"i":"MA","d":"212","min":9,"max":9,"ar":"المغرب","en":"Morocco","p":"[5-7]"},{"i":"DZ","d":"213","min":9,"max":9,"ar":"الجزائر","en":"Algeria","p":"[5-7]"},{"i":"TN","d":"216","min":8,"max":8,"ar":"تونس","en":"Tunisia","p":"[2-9]"},{"i":"IQ","d":"964","min":10,"max":10,"ar":"العراق","en":"Iraq","p":"7"},{"i":"SY","d":"963","min":8,"max":9,"ar":"سوريا","en":"Syria","p":""},{"i":"YE","d":"967","min":9,"max":9,"ar":"اليمن","en":"Yemen","p":"7"},{"i":"PS","d":"970","min":9,"max":9,"ar":"فلسطين","en":"Palestine","p":"5"},{"i":"SD","d":"249","min":9,"max":9,"ar":"السودان","en":"Sudan","p":"[19]"},{"i":"MR","d":"222","min":8,"max":8,"ar":"موريتانيا","en":"Mauritania","p":""},{"i":"SO","d":"252","min":7,"max":9,"ar":"الصومال","en":"Somalia","p":""},{"i":"DJ","d":"253","min":8,"max":8,"ar":"جيبوتي","en":"Djibouti","p":""},{"i":"KM","d":"269","min":7,"max":7,"ar":"جزر القمر","en":"Comoros","p":""}];
window.CC_REST=[{"i":"US","d":"1","min":10,"max":10,"ar":"الولايات المتحدة","en":"United States","p":"[2-9]"},{"i":"CA","d":"1","min":10,"max":10,"ar":"كندا","en":"Canada","p":"[2-9]"},{"i":"GB","d":"44","min":10,"max":10,"ar":"المملكة المتحدة","en":"United Kingdom","p":"[1-9]"},{"i":"DE","d":"49","min":10,"max":11,"ar":"ألمانيا","en":"Germany","p":""},{"i":"FR","d":"33","min":9,"max":9,"ar":"فرنسا","en":"France","p":"[1-9]"},{"i":"IT","d":"39","min":9,"max":11,"ar":"إيطاليا","en":"Italy","p":""},{"i":"ES","d":"34","min":9,"max":9,"ar":"إسبانيا","en":"Spain","p":"[5-9]"},{"i":"NL","d":"31","min":9,"max":9,"ar":"هولندا","en":"Netherlands","p":""},{"i":"BE","d":"32","min":8,"max":9,"ar":"بلجيكا","en":"Belgium","p":""},{"i":"CH","d":"41","min":9,"max":9,"ar":"سويسرا","en":"Switzerland","p":""},{"i":"AT","d":"43","min":10,"max":13,"ar":"النمسا","en":"Austria","p":""},{"i":"SE","d":"46","min":7,"max":10,"ar":"السويد","en":"Sweden","p":""},{"i":"NO","d":"47","min":8,"max":8,"ar":"النرويج","en":"Norway","p":""},{"i":"DK","d":"45","min":8,"max":8,"ar":"الدنمارك","en":"Denmark","p":""},{"i":"FI","d":"358","min":8,"max":10,"ar":"فنلندا","en":"Finland","p":""},{"i":"IE","d":"353","min":8,"max":9,"ar":"أيرلندا","en":"Ireland","p":""},{"i":"PT","d":"351","min":9,"max":9,"ar":"البرتغال","en":"Portugal","p":"[29]"},{"i":"GR","d":"30","min":10,"max":10,"ar":"اليونان","en":"Greece","p":""},{"i":"TR","d":"90","min":10,"max":10,"ar":"تركيا","en":"Turkey","p":"5"},{"i":"CY","d":"357","min":8,"max":8,"ar":"قبرص","en":"Cyprus","p":""},{"i":"RU","d":"7","min":10,"max":10,"ar":"روسيا","en":"Russia","p":""},{"i":"UA","d":"380","min":9,"max":9,"ar":"أوكرانيا","en":"Ukraine","p":""},{"i":"PL","d":"48","min":9,"max":9,"ar":"بولندا","en":"Poland","p":""},{"i":"RO","d":"40","min":9,"max":9,"ar":"رومانيا","en":"Romania","p":""},{"i":"CZ","d":"420","min":9,"max":9,"ar":"التشيك","en":"Czechia","p":""},{"i":"HU","d":"36","min":8,"max":9,"ar":"المجر","en":"Hungary","p":""},{"i":"BG","d":"359","min":8,"max":9,"ar":"بلغاريا","en":"Bulgaria","p":""},{"i":"RS","d":"381","min":8,"max":9,"ar":"صربيا","en":"Serbia","p":""},{"i":"HR","d":"385","min":8,"max":9,"ar":"كرواتيا","en":"Croatia","p":""},{"i":"AL","d":"355","min":8,"max":9,"ar":"ألبانيا","en":"Albania","p":""},{"i":"BA","d":"387","min":8,"max":8,"ar":"البوسنة والهرسك","en":"Bosnia and Herzegovina","p":""},{"i":"IR","d":"98","min":10,"max":10,"ar":"إيران","en":"Iran","p":"9"},{"i":"AF","d":"93","min":9,"max":9,"ar":"أفغانستان","en":"Afghanistan","p":"7"},{"i":"PK","d":"92","min":10,"max":10,"ar":"باكستان","en":"Pakistan","p":"3"},{"i":"IN","d":"91","min":10,"max":10,"ar":"الهند","en":"India","p":"[6-9]"},{"i":"BD","d":"880","min":10,"max":10,"ar":"بنغلاديش","en":"Bangladesh","p":"1"},{"i":"LK","d":"94","min":9,"max":9,"ar":"سريلانكا","en":"Sri Lanka","p":""},{"i":"NP","d":"977","min":10,"max":10,"ar":"نيبال","en":"Nepal","p":""},{"i":"CN","d":"86","min":11,"max":11,"ar":"الصين","en":"China","p":"1"},{"i":"HK","d":"852","min":8,"max":8,"ar":"هونغ كونغ","en":"Hong Kong","p":""},{"i":"TW","d":"886","min":9,"max":9,"ar":"تايوان","en":"Taiwan","p":""},{"i":"JP","d":"81","min":10,"max":10,"ar":"اليابان","en":"Japan","p":""},{"i":"KR","d":"82","min":9,"max":10,"ar":"كوريا الجنوبية","en":"South Korea","p":""},{"i":"SG","d":"65","min":8,"max":8,"ar":"سنغافورة","en":"Singapore","p":"[3689]"},{"i":"MY","d":"60","min":9,"max":10,"ar":"ماليزيا","en":"Malaysia","p":""},{"i":"ID","d":"62","min":9,"max":12,"ar":"إندونيسيا","en":"Indonesia","p":""},{"i":"TH","d":"66","min":9,"max":9,"ar":"تايلاند","en":"Thailand","p":""},{"i":"VN","d":"84","min":9,"max":10,"ar":"فيتنام","en":"Vietnam","p":""},{"i":"PH","d":"63","min":10,"max":10,"ar":"الفلبين","en":"Philippines","p":"9"},{"i":"KZ","d":"7","min":10,"max":10,"ar":"كازاخستان","en":"Kazakhstan","p":""},{"i":"AU","d":"61","min":9,"max":9,"ar":"أستراليا","en":"Australia","p":"4"},{"i":"NZ","d":"64","min":8,"max":10,"ar":"نيوزيلندا","en":"New Zealand","p":""},{"i":"ZA","d":"27","min":9,"max":9,"ar":"جنوب أفريقيا","en":"South Africa","p":""},{"i":"NG","d":"234","min":10,"max":10,"ar":"نيجيريا","en":"Nigeria","p":""},{"i":"KE","d":"254","min":9,"max":9,"ar":"كينيا","en":"Kenya","p":""},{"i":"ET","d":"251","min":9,"max":9,"ar":"إثيوبيا","en":"Ethiopia","p":""},{"i":"GH","d":"233","min":9,"max":9,"ar":"غانا","en":"Ghana","p":""},{"i":"TZ","d":"255","min":9,"max":9,"ar":"تنزانيا","en":"Tanzania","p":""},{"i":"UG","d":"256","min":9,"max":9,"ar":"أوغندا","en":"Uganda","p":""},{"i":"SN","d":"221","min":9,"max":9,"ar":"السنغال","en":"Senegal","p":""},{"i":"CI","d":"225","min":10,"max":10,"ar":"ساحل العاج","en":"Cote d'Ivoire","p":""},{"i":"CM","d":"237","min":9,"max":9,"ar":"الكاميرون","en":"Cameroon","p":""},{"i":"ER","d":"291","min":7,"max":7,"ar":"إريتريا","en":"Eritrea","p":""},{"i":"SS","d":"211","min":9,"max":9,"ar":"جنوب السودان","en":"South Sudan","p":""},{"i":"TD","d":"235","min":8,"max":8,"ar":"تشاد","en":"Chad","p":""},{"i":"NE","d":"227","min":8,"max":8,"ar":"النيجر","en":"Niger","p":""},{"i":"ML","d":"223","min":8,"max":8,"ar":"مالي","en":"Mali","p":""},{"i":"BR","d":"55","min":10,"max":11,"ar":"البرازيل","en":"Brazil","p":""},{"i":"AR","d":"54","min":10,"max":11,"ar":"الأرجنتين","en":"Argentina","p":""},{"i":"MX","d":"52","min":10,"max":10,"ar":"المكسيك","en":"Mexico","p":""},{"i":"CO","d":"57","min":10,"max":10,"ar":"كولومبيا","en":"Colombia","p":""},{"i":"CL","d":"56","min":9,"max":9,"ar":"تشيلي","en":"Chile","p":""},{"i":"PE","d":"51","min":9,"max":9,"ar":"بيرو","en":"Peru","p":""},{"i":"VE","d":"58","min":10,"max":10,"ar":"فنزويلا","en":"Venezuela","p":""}];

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

/* langfix v2 - footer links follow the chosen language, including the target page
   (English UI -> policy-en.html, Arabic UI -> policy.html) */
(function(){
  var AR={policy:'\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u0637\u0627\u0644\u0628',legal:'\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629',login:'\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',signup:'\u0633\u062c\u0651\u0644 \u0645\u0639\u0627\u0646\u0627',about:'\u0639\u0646 STEPSY',ielts:'\u0643\u0648\u0631\u0633 \u0627\u0644\u0622\u064a\u0644\u062a\u0633',online:'\u0643\u0648\u0631\u0633 \u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0623\u0648\u0646\u0644\u0627\u064a\u0646',placement:'\u0627\u062e\u062a\u0628\u0627\u0631 \u0645\u0633\u062a\u0648\u0649 \u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0645\u062c\u0627\u0646\u064a',href:'/policy'};
  var EN={policy:'Student policy',legal:'Terms & Privacy',login:'Log in',signup:'Sign up',about:'About STEPSY',ielts:'IELTS Course',online:'Online English Course',placement:'Free English Level Test',href:'/policy'};
  function isEn(){return document.documentElement.lang==='en'}
  function apply(){
    var box=document.getElementById('foot-policy');
    if(!box)return;
    var t=isEn()?EN:AR;
    var p=box.querySelector('a[href="/policy"]')||box.querySelector('a[href="policy.html"]')||box.querySelector('a[href="/policy-en"]')||box.querySelector('a[href="policy-en.html"]');
    var l=box.querySelector('a[data-foot-legal]')||box.querySelector('a[href="legal.html"]');
    if(p){ if(p.textContent!==t.policy)p.textContent=t.policy; if(p.getAttribute('href')!==t.href)p.setAttribute('href',t.href); }
    if(l&&l.textContent!==t.legal)l.textContent=t.legal;
    var sg=document.querySelector('a[data-foot-signup]');
    if(sg&&t.signup&&sg.textContent!==t.signup)sg.textContent=t.signup;
    var learn=document.getElementById('foot-learn');
    if(learn){
      var map=[['a[href="/about"]','about'],['a[href="/ielts"]','ielts'],['a[href="learn-english-online"],a[href="/learn-english-online"]','online'],['a[href="/placement"]','placement']];
      for(var i=0;i<map.length;i++){var a=learn.querySelector(map[i][0]); if(a&&t[map[i][1]]&&a.textContent!==t[map[i][1]])a.textContent=t[map[i][1]];}
    }
    var g=box.querySelector('a[data-foot-login]');
    if(g&&t.login&&g.textContent!==t.login)g.textContent=t.login;
  }
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
  ready(function(){
    apply();
    setTimeout(apply,400);setTimeout(apply,1500);
    try{new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
    var lb=document.getElementById('lang');
    if(lb)lb.addEventListener('click',function(){setTimeout(apply,120);setTimeout(apply,700)});
  });
})();

(function(){
try{(function(){var pre0=document.getElementById('pre');if(pre0)setTimeout(function(){pre0.classList.add('done')},3200)})()}catch(e){}
try{document.querySelectorAll('[data-logo]').forEach(e=>{e.innerHTML=window.STEPSY_LOGO(e.dataset.logo)})}catch(e){}
try{window.STEPSY_LAYOUT()}catch(e){}const SL=()=>{try{window.STEPSY_LAYOUT()}catch(e){}};addEventListener('load',SL);setTimeout(SL,600);setTimeout(SL,2500);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(SL);
const WA='https://wa.me/message/Z7FOYX2NVGAII1?text='+encodeURIComponent(window.STEPSY_WA_TEXT||'');
const L=window.LEVELS,C=window.COURSES,P=window.PLANS,MAP=window.MAP,T=window.T,R=window.REVIEWS,ADV=window.ADV;
const STATIC=location.search.includes('static');if(STATIC)document.documentElement.classList.add('static');
let lang='ar';try{lang=localStorage.getItem('stepsy-lang')||'ar'}catch(e){}
let cur='A1',curAdv=0;
const t=k=>T[lang][k];
const tabs=document.getElementById('tabs'),box=document.getElementById('course-box'),rev=document.getElementById('rev-list');
const seen=new WeakSet();
let featReady=false;const revealFeats=()=>{featReady=true;document.querySelectorAll('.feat.rv').forEach(e=>{try{io.unobserve(e)}catch(x){}io.observe(e)})};
const io=window.STEPSY_REVEAL?window.STEPSY_REVEAL.io(es=>es.forEach(e=>{if(e.isIntersecting){const isFeat=e.target.classList.contains('feat');if(isFeat&&!featReady)return;e.target.classList.add('in');if(isFeat||e.target.matches('.stats li')){try{io.unobserve(e.target)}catch(x){}}const c=e.target.querySelector('.count');if(c&&!seen.has(c)){seen.add(c);setTimeout(function(){countUp(c)},520)}}})):(window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const isFeat=e.target.classList.contains('feat');if(isFeat&&!featReady)return;e.target.classList.add('in');if(isFeat||e.target.matches('.stats li')){try{io.unobserve(e.target)}catch(x){}}const c=e.target.querySelector('.count');if(c&&!seen.has(c)){seen.add(c);setTimeout(function(){countUp(c)},520)}}}),{threshold:.12}):{observe:function(e){e.classList.add('in')}});
function observe(){document.querySelectorAll('.rv,.split').forEach(e=>{if(STATIC)e.classList.add('in');else io.observe(e)})}
function splitAll(instant){
  document.querySelectorAll('.split').forEach(el=>{
    const html=el.innerHTML.replace(/<span class="w">|<\/span>/g,'');
    el.innerHTML=html.split(/(<br\s*\/?>)/).map(part=>/^<br/.test(part)?part:part.trim().split(/\s+/).filter(Boolean).map((w,k)=>`<span class="w"><span style="transition-delay:${k*70}ms">${w}</span></span>`).join(' ')).join('');
    el.classList.remove('in');
    if(instant){el.querySelectorAll('.w>span').forEach(function(sp){sp.style.transition='none';sp.style.transitionDelay='0ms'});el.classList.add('in')}
  });
  observe();
}
function renderStatic(instant){
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  try{document.title=t('meta_title');[['name','description','meta_desc'],['property','og:title','meta_title'],['property','og:description','meta_desc'],['name','twitter:title','meta_title'],['name','twitter:description','meta_desc']].forEach(function(m){var el=document.querySelector('meta['+m[0]+'="'+m[1]+'"]');if(el&&t(m[2]))el.setAttribute('content',t(m[2]))});var es=document.querySelector('[data-i="end_sub"]');if(es)es.dir=lang==='ar'?'rtl':'ltr'}catch(e){}
  document.querySelectorAll('[data-i]').forEach(e=>{var v=t(e.dataset.i);if(v===undefined||v===null||v==='undefined'||v==='null'||v===''){try{console.warn('missing copy key:',e.dataset.i)}catch(_){}return}e.innerHTML=v});
  document.querySelectorAll('a[href^="https://wa.me/message/"]').forEach(el=>{el.href=WA});
  document.getElementById('lang').textContent=lang==='ar'?'EN':'عربي';
  tabs.innerHTML='';
  ['A','B','C'].forEach(p=>{const g=document.createElement('div');g.className='plan plan-'+p;g.innerHTML=`<span class="plan-name">${P[p].short[lang]} <span dir="ltr">${{A:"1-3",B:"4-6",C:"7-9"}[p]}</span></span>`;
    Object.keys(C).filter(k=>C[k].plan===p).forEach(k=>{const b=document.createElement('button');b.className='tab';b.type='button';b.dataset.id=k;b.setAttribute('role','tab');b.innerHTML=C[k].num;b.setAttribute('aria-label',t('level')+' '+C[k].num);b.onclick=()=>{cur=k;renderCourse()};g.appendChild(b)});
    tabs.appendChild(g)});
  renderCourse();
  renderAdv();initCourses();
  rev.innerHTML=R.map((r,k)=>`<figure class="glass review rv d${k%2}"><blockquote dir="${r.dir}" style="text-align:${r.dir==='ltr'?'left':'right'}">${r.text}</blockquote><figcaption><span>${r.name ? r.name + (r.dir==='ltr' ? ' - A STEPSY student' : ' - طالب في STEPSY') : t('who')}</span></figcaption></figure>`).join('');
  renderSignup();
  splitAll(instant);tilt();
}
function renderCourse(){
  const c=C[cur];
  tabs.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===cur));
  box.innerHTML=`<span class="lvl">${t('level')} ${c.num} ${t('of9')} · ${P[c.plan].short[lang]}</span><h3>${c.title[lang]}</h3><p class="lv-lead">${t('lv_lead')}</p><ul>${c.points[lang].map(p=>`<li dir="${/[\u0600-\u06FF]/.test(p)?'rtl':'ltr'}">${p}</li>`).join('')}</ul><p class="meta">${t('meta')}</p><p class="course-cta"><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${t('book')}</a></p>`;
}
function slideTo(el,open){
  if(!el)return;
  clearTimeout(el._st);
  if(open){
    el.style.maxHeight=el.scrollHeight+'px';
    el._st=setTimeout(()=>{if(el.style.maxHeight!=='0px')el.style.maxHeight='none'},320);
  }else{
    if(!el.style.maxHeight||el.style.maxHeight==='none'){el.style.maxHeight=el.scrollHeight+'px';void el.offsetHeight}
    el.style.maxHeight='0px';
  }
}
function initCourses(){
  document.querySelectorAll('#courses .acc').forEach(a=>{
    const h=a.querySelector('.acc-h'),b=a.querySelector('.acc-b');
    if(!h||!b)return;
    h.onclick=()=>{const open=a.dataset.open==='1';a.dataset.open=open?'0':'1';
      h.setAttribute('aria-expanded',String(!open));slideTo(b,!open)};
  });
  document.querySelectorAll('#courses .pr-toggle').forEach(t=>{
    const p=document.getElementById(t.getAttribute('aria-controls'));
    if(!p)return;
    t.onclick=()=>{const open=p.dataset.open==='1';p.dataset.open=open?'0':'1';
      t.setAttribute('aria-expanded',String(!open));slideTo(p,!open)};
  });
}
function initAdvPrice(){
  const ap=document.getElementById('adv-price');if(!ap)return;
  const sec=ap;
  const bs=[].slice.call(ap.querySelectorAll('.geo-b'));
  const set=g=>{sec.dataset.geo=g;bs.forEach(b=>b.setAttribute('aria-selected',String(b.dataset.g===g)))};
  bs.forEach(b=>{b.onclick=()=>{ap.dataset.touched='1';set(b.dataset.g)}});
  set(sec.dataset.geo||'eg');
  if(!ap.dataset.gi){ap.dataset.gi='1';fetch('/api/country',{cache:'no-store'}).then(r=>r.json()).then(j=>{const m=/\(([A-Z]{2})\)/.exec(j.country||'');if(m&&m[1]!=='EG'&&!ap.dataset.touched)set('us')}).catch(()=>{})}
}
function renderAdv(){
  const at=document.getElementById('adv-tabs'),ab=document.getElementById('adv-box');
  if(!ADV||!at||!ab)return;
  at.innerHTML='';
  const g=document.createElement('div');
  g.className='adv-lvs';
  ADV.levels.forEach((l,k)=>{
    const b=document.createElement('button');b.type='button';b.className='adv-lv';
    b.setAttribute('role','tab');b.textContent=l.n;
    b.setAttribute('aria-label',l.code+' · '+l.title[lang]);
    b.setAttribute('aria-selected',String(k===curAdv));
    b.onclick=()=>{if(curAdv!==k){curAdv=k;renderAdv();}};
    g.appendChild(b);
  });
  at.appendChild(g);
  try{ab.classList.add('in');ab.style.opacity='1';ab.style.transform='none';}catch(e){}
  const l=ADV.levels[curAdv]||ADV.levels[0];
  const who=l.who?l.who[lang]:'';
  ab.innerHTML=`<span class="lvl">${l.code}</span><h3>${l.title[lang]}</h3><p class="lv-lead">${l.intro[lang]}</p>`
   +`<h4 class="lv-h">${t('adv_learn_h')}</h4><ul>${l.points[lang].map(p=>`<li dir="${/[\u0600-\u06FF]/.test(p)?'rtl':'ltr'}">${p}</li>`).join('')}</ul>`
   +(who?`<h4 class="lv-h">${t('adv_who_h')}</h4><p class="lv-who">${who}</p>`:'')
   +`<h4 class="lv-h">${t('adv_goal_h')}</h4><p class="meta lv-goal">${l.goal[lang]}</p>`
   +`<p class="course-cta"><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${t('book')}</a></p>`;
  initAdvPrice();
}
let placement=null;
const F={ar:{h:'سجّل واتعلم معانا',sub:'سيب بياناتك وهنكلمك على واتساب.',n:'الاسم',w:'رقم الواتساب',e:'الإيميل',pl:'الخطة',plg:'جروب',plp:'برايفت',pc:'كود الخصم (اختياري)',go:'سجّلني',sending:'جاري الإرسال...',badpromo:'الكود ده مش صحيح أو انتهت صلاحيته. راجعه واكتبه تاني، أو سيب الخانة فاضية.',congrats:(c,p)=>`مبروك! الكود <b dir="ltr">${c}</b> اتفعّل، ودلوقتي معاك خصم ${p}%. هنأكد معاك الخصم على واتساب.`,
okh:'تم تسجيلك بنجاح',ok:'هنتواصل معاك قريبًا على واتساب لتحديد موعد بداية مستواك.',okwa:'كمل على واتساب',promo:'كود الخصم اللي كتبته:',
priv:'بياناتك بتتبعت لتيم STEPSY بس عشان نتواصل معاك بخصوص الكورس، ومبنشاركهاش مع حد. بنسجل كمان بلدك ومدينتك التقريبية من الشبكة، مش عنوانك.',
badname:'اكتب اسمك (حرفين على الأقل).',badwa:'رقم الواتساب مش مظبوط. اكتبه من غير المفتاح، أو غيّر الدولة من القايمة.',ccs:'ابحث بالدولة أو المفتاح',ccn:'مفيش نتيجة',ccl:'مفتاح الدولة',bademail:'الإيميل مش مظبوط. اكتبه زي كده: name@example.com',
agree1:'موافق على ',agreeT:'الشروط والأحكام وسياسة الخصوصية',badagree:'لازم توافق على الشروط وسياسة الخصوصية الأول.',
err:'مقدرناش نسجل بياناتك. جرب تاني، أو كلمنا على واتساب.',prev:'تعذر إرسال التسجيل، جرب تاني أو كلمنا على واتساب.',limited:'محاولات كتير من نفس الجهاز. استنى دقيقة وجرب تاني.',res:'نتيجة تحديد المستوى'},
en:{h:'Sign up and learn with us',sub:'Leave your details and we will message you on WhatsApp.',n:'Name',w:'WhatsApp number',e:'Email',pl:'Plan',plg:'Group',plp:'Private',pc:'Promo code (optional)',go:'Sign me up',sending:'Sending...',badpromo:'This code is not valid or has expired. Check it and try again, or leave the field empty.',congrats:(c,p)=>`Congratulations! Code <b dir="ltr">${c}</b> is active, and you now get ${p}% off. We will confirm the discount with you on WhatsApp.`,
okh:"You're registered!",ok:"We'll contact you soon on WhatsApp to set the start date of your level.",okwa:'Continue on WhatsApp',promo:'Promo code recorded:',
priv:'Your details go to the STEPSY team only, to contact you about the course. We do not share them with anyone. We also record your approximate country and city from the network, not your address.',
badname:'Enter your name (at least two letters).',badwa:'That WhatsApp number does not look right. Write it without the country code, or change the country from the list.',ccs:'Search country or code',ccn:'No results',ccl:'Country code',bademail:'That email does not look right. Write it like name@example.com',
agree1:'I agree to the ',agreeT:'terms and privacy policy',badagree:'Please accept the terms and the privacy policy first.',
err:'We could not save your details. Try again, or message us on WhatsApp.',prev:'We could not send your sign-up. Please try again, or message us on WhatsApp.',limited:'Too many tries from this device. Wait a minute and try again.',res:'Placement result'}};
function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function plcHTML(){if(!placement)return '';const f=F[lang],p=placement;
  return `<p class="plc"><span class="plc-l">${f.res}</span><span class="plc-v"><b dir="ltr">CEFR ${p.cefr}</b><i>·</i><b>${t('level')} ${p.num} ${t('of9')}</b><i>·</i><b dir="ltr">${p.total}/${p.count}</b></span></p>`}

const CCS=(window.CC_ARAB||[]).map(c=>Object.assign({arab:1},c)).concat(window.CC_REST||[]);
let ccIso=null,detIso=null;
const ccBy=i=>CCS.find(c=>c.i===i);
const curCC=()=>ccBy(ccIso||detIso||'EG')||CCS[0];
const flagOf=i=>String.fromCodePoint(...[...i].map(ch=>0x1F1E6+ch.charCodeAt(0)-65));
const ccName=c=>lang==='ar'?c.ar:c.en;
const normS=v=>String(v).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u065F]/g,'').trim();
function parsePhone(raw,cc){
  const s=String(raw).trim();let dg=s.replace(/\D/g,'');if(!dg)return null;
  if(s[0]==='+'||dg.slice(0,2)==='00'){
    if(dg.slice(0,2)==='00'&&s[0]!=='+')dg=dg.slice(2);
    let m=null;[3,2,1].forEach(n=>{if(m)return;const p=dg.slice(0,n);const cands=CCS.filter(c=>c.d===p);if(cands.length)m=cands.find(c=>c.i===cc.i)||cands[0]});
    if(!m)return null;cc=m;dg=dg.slice(m.d.length);
  }else if(dg.length>cc.max&&dg.indexOf(cc.d)===0&&dg.length-cc.d.length>=cc.min&&dg.length-cc.d.length<=cc.max+1){dg=dg.slice(cc.d.length)}
  /* a leading zero is how a local number is written: dropped here so the saved value is
     always +<dial><national> */
  if(dg[0]==='0')dg=dg.replace(/^0+/,'');
  if(dg.length<cc.min||dg.length>cc.max)return null;
  if(cc.p&&!new RegExp('^(?:'+cc.p+')').test(dg))return null;
  return {cc:cc,national:dg,full:'+'+cc.d+dg};
}
function ccButtonHTML(){const c=curCC();return `<span class="ccf" aria-hidden="true">${flagOf(c.i)}</span><span class="ccd" dir="ltr">+${c.d}</span><svg class="ccv" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>`}
function ccListHTML(q){const f=F[lang];q=normS(q).replace(/^\+/,'');
  const L=CCS.filter(c=>!q||normS(c.ar).includes(q)||normS(c.en).includes(q)||c.d.indexOf(q)===0||c.i.toLowerCase()===q);
  if(!L.length)return `<li class="ccn">${f.ccn}</li>`;
  const cur=curCC().i;
  return L.map(c=>`<li role="option" tabindex="-1" data-i="${c.i}" aria-selected="${c.i===cur}"><span class="ccf" aria-hidden="true">${flagOf(c.i)}</span><span class="ccnm">${esc(ccName(c))}</span><span class="ccd" dir="ltr">+${c.d}</span></li>`).join('')}
function detectCountry(){
  if(detectCountry.p)return detectCountry.p;
  detectCountry.p=(async()=>{try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),2500);const r=await fetch('/api/country',{signal:ac.signal,cache:'no-store'});clearTimeout(tm);if(r.ok&&(r.headers.get('content-type')||'').includes('json')){const j=await r.json();const m=/\(([A-Z]{2})\)\s*$/.exec(String(j.country||''));if(m&&ccBy(m[1]))detIso=m[1]}}catch(e){}
    document.querySelectorAll('form.signup .ccb').forEach(b=>{if(!ccIso)b.innerHTML=ccButtonHTML()})})();
  return detectCountry.p}
function formHTML(id){const f=F[lang];return `<form class="signup" data-f="${id}" novalidate><h3>${f.h}</h3><p class="sub">${f.sub}</p>
<div class="fld"><span class="pl-lbl">${f.pl}</span><div class="geo pl-pick" role="radiogroup" aria-label="${f.pl}"><button type="button" class="geo-b" role="radio" aria-checked="true" data-p="group">${f.plg}</button><button type="button" class="geo-b" role="radio" aria-checked="false" data-p="private">${f.plp}</button></div><input type="hidden" name="plan" value="group"></div>
<div class="fld"><input name="name" required autocomplete="name" placeholder="${f.n}" aria-label="${f.n}"><small class="fe" data-e="name"></small></div>
<div class="fld fld-wa"><div class="ph" dir="ltr"><button type="button" class="ccb" aria-haspopup="listbox" aria-expanded="false" aria-label="${f.ccl}">${ccButtonHTML()}</button><input name="wa" required inputmode="tel" autocomplete="tel" dir="ltr" placeholder="${f.w}" aria-label="${f.w}"></div><div class="ccp" hidden dir="${lang==='ar'?'rtl':'ltr'}"><input type="search" class="ccq" autocomplete="off" placeholder="${f.ccs}" aria-label="${f.ccs}"><ul role="listbox" class="ccl"></ul></div><small class="fe" data-e="wa"></small></div>
<div class="fld"><label class="pcw"><svg class="pci" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></svg><input name="promo" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="${f.pc}" aria-label="${f.pc}"></label><small class="fe" data-e="promo"></small></div>
<div class="fld"><input name="email" type="email" required autocomplete="email" dir="ltr" placeholder="${f.e}" aria-label="${f.e}"><small class="fe" data-e="email"></small></div>
<input name="company" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
${plcHTML()}<label class="agree"><input type="checkbox" name="agree" required aria-required="true"><span>${f.agree1}<a href="legal.html">${f.agreeT}</a></span></label><small class="fe" data-e="agree"></small><button class="btn" type="submit">${f.go}</button><p class="priv"><svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M17 9V7a5 5 0 0 0-10 0v2H5v12h14V9h-2zM9 7a3 3 0 0 1 6 0v2H9V7z"/></svg> ${f.priv}</p><p class="msg" role="status" aria-live="polite"></p></form>`}

function fitPromo(i){const cs=getComputedStyle(i),c=fitPromo.c||(fitPromo.c=document.createElement('canvas').getContext('2d'));c.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;const t=i.value||i.placeholder||'';i.style.width=Math.ceil(c.measureText(t).width)+6+'px'}
function bindForm(root){root.querySelectorAll('.pcw input').forEach(i=>{fitPromo(i);i.addEventListener('input',()=>fitPromo(i));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitPromo(i))});
root.querySelectorAll('form.signup').forEach(fm=>{
 const btn=fm.querySelector('button[type=submit]'),msg=fm.querySelector('.msg');
 const cb=fm.querySelector('.ccb'),pn=fm.querySelector('.ccp'),pq=fm.querySelector('.ccq'),pl=fm.querySelector('.ccl'),wi=fm.querySelector('[name=wa]');
 const setCC=iso=>{ccIso=iso;fm.querySelectorAll('.ccb').forEach(b=>b.innerHTML=ccButtonHTML())};
 const closeP=()=>{pn.hidden=true;cb.setAttribute('aria-expanded','false')};
 const openP=()=>{pq.value='';pl.innerHTML=ccListHTML('');pn.hidden=false;cb.setAttribute('aria-expanded','true');const sel=pl.querySelector('[aria-selected=true]');if(sel)pl.scrollTop=Math.max(0,sel.offsetTop-pl.offsetTop-60);setTimeout(()=>{try{pq.focus({preventScroll:true})}catch(e){pq.focus()}},0)};
 cb.addEventListener('click',()=>{pn.hidden?openP():closeP()});
 pq.addEventListener('input',()=>{pl.innerHTML=ccListHTML(pq.value)});
 pq.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const it=pl.querySelector('li[data-i]');if(it){setCC(it.dataset.i);closeP();wi.focus()}}else if(e.key==='Escape'){closeP();cb.focus()}});
 pl.addEventListener('click',e=>{const it=e.target.closest('li[data-i]');if(it){setCC(it.dataset.i);closeP();wi.focus();setErr('wa','')}});
 document.addEventListener('click',e=>{if(!fm.isConnected)return;if(!pn.hidden&&!fm.querySelector('.fld-wa').contains(e.target))closeP()});
 wi.addEventListener('input',()=>{const v=wi.value.trim();if(v[0]==='+'||v.slice(0,2)==='00'){const p=parsePhone(v,curCC());if(p&&p.cc.i!==curCC().i)setCC(p.cc.i)}});
 fm.querySelectorAll('.pl-pick .geo-b').forEach(b=>b.addEventListener('click',()=>{fm.querySelectorAll('.pl-pick .geo-b').forEach(x=>x.setAttribute('aria-checked',String(x===b)));const pi=fm.querySelector('[name=plan]');if(pi)pi.value=b.dataset.p}));
 detectCountry();

 const setErr=(n,v)=>{const el=fm.querySelector('.fe[data-e="'+n+'"]'),inp=fm.querySelector('[name="'+n+'"]');if(el)el.textContent=v||'';if(inp){inp.classList.toggle('bad',!!v);if(v)inp.setAttribute('aria-invalid','true');else inp.removeAttribute('aria-invalid')}};
 fm.querySelectorAll('input').forEach(inp=>inp.addEventListener('input',()=>{if(inp.classList.contains('bad'))setErr(inp.name,'')}));
 fm.onsubmit=async ev=>{ev.preventDefault();const f=F[lang];
  if(fm.dataset.busy)return;
  const d=Object.fromEntries(new FormData(fm));if(d.company)return;
  const name=(d.name||'').trim(),wa=(d.wa||'').trim(),em=(d.email||'').trim(),promo=(d.promo||'').trim().slice(0,40),plan=(d.plan||'').trim().slice(0,12);
  ['name','wa','email','promo','agree'].forEach(n=>setErr(n,''));
  let ok=true;
  if(!fm.querySelector('[name=agree]').checked){setErr('agree',f.badagree);ok=false}
  if(name.length<2){setErr('name',f.badname);ok=false}
  const ph=parsePhone(wa,curCC());
  if(!ph){setErr('wa',f.badwa);ok=false}else if(ph.cc.i!==curCC().i)ccIso=ph.cc.i;
  if(!em){setErr('email',f.bademail);ok=false}else if(!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(em)){setErr('email',f.bademail);ok=false}
  if(!ok){const first=fm.querySelector('[aria-invalid=true]');if(first)first.focus();return}
  fm.dataset.busy='1';btn.disabled=true;const old=btn.textContent;btn.textContent=f.sending;msg.textContent='';msg.className='msg';
  let country='',region='',city='';try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),2500);const r=await fetch('/api/country',{signal:ac.signal,cache:'no-store'});clearTimeout(tm);if(r.ok&&(r.headers.get('content-type')||'').includes('json')){const j=await r.json();country=String(j.country||'').slice(0,60);region=String(j.region||'').slice(0,60);city=String(j.city||'').slice(0,60)}}catch(e){}
  let res=null;
  try{
    const rq=await fetch('/api/signup',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({name,wa,cc:ph.cc.i,email:em,plan,promo,placement:placement?placement.text:'',lang,page:fm.dataset.f,country,region,city,test_level:(placement?(placement.cefr+' '+placement.num):null),agree:true})});
    res=await rq.json();
  }catch(e){res=null}
  if(res&&res.ok){
    fm.reset();
    fm.innerHTML=`<div class="done" role="status"><div class="tick"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="none" stroke="#0b3b1d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h3>${f.okh}</h3><p>${f.ok}</p>${res.promo?`<p class="okp">${f.congrats(esc(res.promo),+res.pct||15)}</p>`:''}<a class="btn wa" href="${WA}" target="_blank" rel="noopener">${f.okwa}</a></div>`;
    const sb=document.getElementById('signup-box');if(sb&&sb.contains(fm))sb.dataset.done='1';
  }else if(res&&res.error==='promo'){
    delete fm.dataset.busy;btn.disabled=false;btn.textContent=old;setErr('promo',f.badpromo);const pi=fm.querySelector('[name=promo]');if(pi)pi.focus();
  }else{
    delete fm.dataset.busy;btn.disabled=false;btn.textContent=old;
    msg.textContent=((res&&res.error==='rate_limited'&&f.limited)?f.limited:f.err);msg.className='msg bad';
  }
 }});
}

function renderSignup(){const b=document.getElementById('signup-box');if(b&&!b.dataset.done){b.innerHTML=formHTML('b');bindForm(b);
  /* the rebuild drops the Google block that sat under the form: put it back in the same language */
  if(window.SXGoogle&&window.SXGoogle.refresh)try{window.SXGoogle.refresh()}catch(e){}}}
// glass tilt + glare
function tilt(){document.querySelectorAll('.glass').forEach(el=>{if(el.dataset.tilt)return;if(el.closest('#courses'))return;el.dataset.tilt=1;
  const g=document.createElement('div');g.className='glare';el.appendChild(g);
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(el.classList.contains('quizbox')||el.classList.contains('course'))return;
    el.style.transform=`perspective(900px) rotateX(${(.5-y)*6}deg) rotateY(${(x-.5)*8}deg)`;
    g.style.opacity=1;g.style.background=`radial-gradient(circle at ${x*100}% ${y*100}%,rgba(255,255,255,.16),transparent 55%)`});
  el.addEventListener('mouseleave',()=>{el.style.transform='';g.style.opacity=0})})}
function setLang(l){if(l!=='ar'&&l!=='en')return;if(l===lang)return;lang=l;try{localStorage.setItem('stepsy-lang',lang)}catch(e){}var y=window.scrollY||0;renderStatic(true);var keep=function(){window.scrollTo(0,y)};keep();requestAnimationFrame(function(){keep();requestAnimationFrame(keep)})}
window.__sySetLang=setLang;
document.getElementById('lang').onclick=function(){setLang(lang==='ar'?'en':'ar')};
renderStatic();
function countUp(el){const to=+el.dataset.to,t0=performance.now(),d=+(el.dataset.dur||1800);(function f(n){const p=Math.min(1,Math.max(0,(n-t0)/d)),e=1-Math.pow(1-p,4);el.textContent=Math.round(to*e).toLocaleString('en-US');if(p<1)requestAnimationFrame(f)})(t0)}
if(STATIC)document.querySelectorAll('.count').forEach(e=>e.textContent=(+e.dataset.to).toLocaleString('en-US'));
// preloader
const pre=document.getElementById('pre');
if(STATIC||document.documentElement.classList.contains('seen')){pre.classList.add('done');revealFeats()}else{
  try{localStorage.setItem('stepsy-seen','1')}catch(e){}
  const bar=document.getElementById('preBar'),num=document.getElementById('preNum');let n=0,fin=false;
  const finish=()=>{if(fin)return;fin=true;n=100;if(bar)bar.style.width='100%';if(num)num.textContent=100;setTimeout(()=>{pre.classList.add('done');revealFeats()},170)};
  const iv=setInterval(()=>{n=Math.min(92,n+Math.ceil(Math.random()*11));if(bar)bar.style.width=n+'%';if(num)num.textContent=n},70);
  const stop=()=>{clearInterval(iv);finish()};
  if(document.readyState==='complete')setTimeout(stop,450);else addEventListener('load',()=>setTimeout(stop,380));
  setTimeout(stop,2400);
}
setTimeout(revealFeats,3200);
setTimeout(revealFeats,4000);
// scroll effects
const hero=document.getElementById('hero'),heroLogo=document.getElementById('heroLogo'),bbs=[...document.querySelectorAll('.bb,.orb')];
let tick=false,lastP=-1,lastNav=-1,heroBottom=0,lastHeroOp=-1;
/* the hero used to drift down with scroll, which dragged its buttons over the next section; only the fade is left */
const finePtr=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* circles: position, section edge and fade length are measured once, then everything per
   frame is arithmetic on cached numbers - no layout reads, no mask, one opacity + one
   transform write per circle that is actually near the viewport */
const BB_OP=0.55;
let bbGeo=null,geoY=0;
function measureBB(){
  const y=scrollY;geoY=y;
  const prev=bbs.map(b=>b.style.transform);
  bbs.forEach(b=>{b.style.transform='none'});
  bbGeo=bbs.map(b=>{
    const r=b.getBoundingClientRect(),sec=b.closest('section')||b.parentElement,sr=sec.getBoundingClientRect();
    return {b,top:r.top+y,h:r.height,secBottom:sr.bottom+y,secTop:sr.top+y,
      fade:Math.max(90,sr.height*0.18),s:+(b.dataset.s||0),lastOp:-1};
  });
  bbs.forEach((b,i)=>{b.style.transform=prev[i]});
  heroBottom=hero.getBoundingClientRect().bottom+y;
}
function paintBB(y){
  if(!bbGeo)return;
  const vh=innerHeight;
  for(let i=0;i<bbGeo.length;i++){
    const g=bbGeo[i];
    if(g.secBottom<y-300||g.secTop>y+vh+300)continue;
    const ty=y*g.s;
    g.b.style.transform=`translateY(${ty.toFixed(1)}px)`;
    const op=Math.max(0,Math.min(1,(g.secBottom-(g.top+g.h+ty))/g.fade))*BB_OP;
    if(Math.abs(op-g.lastOp)>0.004){g.lastOp=op;g.b.style.opacity=op.toFixed(3)}
  }
}
function onScroll(){const y=scrollY,p=Math.min(1,y/520);
  if(p!==lastP){lastP=p;
    heroLogo.style.setProperty('--p',p.toFixed(3));
    heroLogo.style.transform=`translateY(${-p*30}px) scale(${1-p*0.2})`}
  /* the hero stays at full strength while it is on screen and only fades as it leaves,
     so the white buttons never look washed out in the middle of the page */
  if(finePtr){
    const hb=heroBottom-y,vh=innerHeight,s=vh*0.25,e=vh*0.02;
    const q=Math.min(1,Math.max(0,(s-hb)/(s-e)));
    const op=(1-q).toFixed(3);
    if(op!==lastHeroOp){lastHeroOp=op;hero.style.opacity=op}
  }
  const nav=Math.min(1,Math.max(0,(y-200)/200));
  if(nav!==lastNav){lastNav=nav;document.documentElement.style.setProperty('--navlogo',nav.toFixed(2));document.documentElement.classList.toggle('nav-logo-visible',nav.toFixed(2)!=='0.00')}
  paintBB(y);
  tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
measureBB();onScroll();
addEventListener('resize',()=>{measureBB();onScroll()},{passive:true});
new MutationObserver(()=>{measureBB();onScroll()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measureBB();onScroll()});
// cursor
const dot=document.querySelector('.cur-dot'),ring=document.querySelector('.cur-ring');let mx=0,my=0,rx=0,ry=0;
addEventListener('mousemove',e=>{if(!document.documentElement.classList.contains('ptr'))document.documentElement.classList.add('ptr');mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`});
if(matchMedia('(hover:hover) and (pointer:fine)').matches)(function loop(){
  const dx=mx-rx,dy=my-ry;
  if(Math.abs(dx)<.2&&Math.abs(dy)<.2){requestAnimationFrame(loop);return}
  rx+=dx*.16;ry+=dy*.16;
  ring.style.transform=`translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop)})();
document.addEventListener('mouseover',e=>{ring.classList.toggle('act',!!e.target.closest('a,button,.glass'))});
document.documentElement.className+=' ready';
})();


document.querySelectorAll('.pr-tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.pr-tab').forEach(x=>x.setAttribute('aria-selected',x===b));['group','private'].forEach(k=>{const e=document.getElementById('pr-'+k);if(e)e.hidden=k!==b.dataset.p})});
document.querySelectorAll('.pr-card,.pr-tab').forEach(c=>{c.addEventListener('touchstart',()=>{document.querySelectorAll('.pr-card.touch,.pr-tab.touch').forEach(x=>x!==c&&x.classList.remove('touch'));c.classList.add('touch')},{passive:true})});
document.addEventListener('touchstart',e=>{if(!e.target.closest('.pr-card')&&!e.target.closest('.pr-tab'))document.querySelectorAll('.pr-card.touch,.pr-tab.touch').forEach(x=>x.classList.remove('touch'))},{passive:true});

/* social buttons: one list feeds the end-of-page row and the footer line.
   Fill a url to switch a network on; leave it empty and it stays plain text in the footer only. */
const SI=w=>`<svg class="si" viewBox="0 0 24 24" aria-hidden="true">${w}</svg>`;
const SOCIALS=[
  {name:'Instagram',url:'https://www.instagram.com/stepsyenglish',icon:SI('<rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="#E1306C" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="#E1306C" stroke-width="2"/><circle cx="17.2" cy="6.9" r="1.35" fill="#E1306C"/>')},
  {name:'Facebook',url:'https://www.facebook.com/Stepsyenglish',icon:SI('<circle cx="12" cy="12" r="9.4" fill="#4C8DFF"/><path d="M14.9 21v-6.85h2.3l.35-2.7h-2.65V9.72c0-.78.22-1.32 1.35-1.32h1.42V5.98c-.25-.03-1.1-.1-2.08-.1-2.05 0-3.45 1.25-3.45 3.55v2.02H9.8v2.7h2.3V21z" fill="#0c1124"/>')},
  {name:'TikTok',url:'https://www.tiktok.com/@stepsyenglish',icon:SI('<path d="M16.6 3c.35 2 1.55 3.25 3.4 3.5v2.7c-1.25.08-2.35-.32-3.4-1.02v5.7c0 3.1-2.15 5.35-5.05 5.35-2.75 0-4.75-1.9-4.75-4.6 0-2.9 2.4-4.95 5.4-4.65v2.8c-.4-.12-.8-.18-1.2-.18-1.3 0-2.2.8-2.2 2.05 0 1.2.9 2 2.1 2 1.3 0 2.2-.9 2.2-2.45V3z" fill="#25F4EE"/>')},
  {name:'YouTube',url:'https://youtube.com/@stepsyenglish',icon:SI('<rect x="2.2" y="5.4" width="19.6" height="13.2" rx="4" fill="#FF4D4D"/><path d="M10.2 9.1l5.8 2.9-5.8 2.9z" fill="#0c1124"/>')}
];
(function(){
  const row=document.getElementById('soc-row'),foot=document.getElementById('foot-line');
  const on=SOCIALS.filter(s=>s.url);
  if(row)row.innerHTML=on.map(s=>`<a class="btn ghost soc" href="${s.url}" target="_blank" rel="noopener">${s.icon||''}<span>${s.name}</span></a>`).join('');
  const fsoc=document.getElementById('foot-soc');
  if(foot)foot.textContent='STEPSY | Take the next step';
  if(fsoc)fsoc.innerHTML=SOCIALS.length?SOCIALS.map(s=>s.url?`<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`:`<span>${s.name}</span>`).join(' <span class="fsep">·</span> '):'';
  const cp=document.getElementById('foot-copy');if(cp)cp.textContent='\u00a9 '+new Date().getFullYear()+' stepsyenglish.com. All rights reserved.';
})();

(function(){const sec=document.getElementById('pricing');if(!sec)return;const bs=document.querySelectorAll('#pricing .geo-b');const set=g=>{sec.dataset.geo=g;bs.forEach(b=>b.setAttribute('aria-selected',b.dataset.g===g))};bs.forEach(b=>b.addEventListener('click',()=>set(b.dataset.g)));
fetch('/api/country',{cache:'no-store'}).then(r=>r.json()).then(j=>{const m=/\(([A-Z]{2})\)/.exec(j.country||'');if(m&&m[1]!=='EG'&&!sec.dataset.touched)set('us')}).catch(()=>{});bs.forEach(b=>b.addEventListener('click',()=>{sec.dataset.touched=1}))})();

/* v9-v11: keep the signup draft, and make Back return to the form with the typed data */
(function(){
  var K='stepsy-signup-draft';
  function formEl(){ return document.querySelector('form.signup'); }
  function save(){
    var f=formEl(); if(!f) return;
    var d={};
    ['name','wa','email','promo'].forEach(function(n){ var i=f.querySelector('[name='+n+']'); if(i) d[n]=i.value; });
    try{ sessionStorage.setItem(K, JSON.stringify(d)); }catch(e){}
  }
  function ensure(){
    var f=formEl(); if(!f) return false;
    var d={}; try{ d=JSON.parse(sessionStorage.getItem(K)||'{}'); }catch(e){}
    var any=false;
    Object.keys(d).forEach(function(n){ var i=f.querySelector('[name='+n+']'); if(i && d[n]){ i.value=d[n]; any=true; } });
    if(!any) return false;
    if(!location.hash){ try{ history.replaceState(null,'',location.pathname+location.search+'#test'); }catch(e){} }
    return true;
  }
  function scrollToForm(tries){
    tries=tries||0;
    var f=formEl();
    if(f && f.scrollIntoView){ f.scrollIntoView({block:'center'}); return; }
    if(tries<12) setTimeout(function(){ scrollToForm(tries+1); }, 150);
  }
  document.addEventListener('input', function(e){
    if(e.target && e.target.closest && e.target.closest('form.signup')) save();
  }, true);
  function onShow(){ if(ensure()) scrollToForm(0); }
  window.addEventListener('pageshow', function(){ setTimeout(onShow,60); });
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(onShow,120); });
  window.addEventListener('popstate', function(){ setTimeout(onShow,80); });
  window.addEventListener('hashchange', function(){ if(!location.hash) setTimeout(onShow,80); });
  var pushed=false;
  function watchForm(){
    var f=formEl();
    if(f){
      if(!pushed && location.hash==='#test'){ pushed=true; try{ history.pushState({stepsyForm:1},'','#test'); }catch(e){} }
      return;
    }
    setTimeout(watchForm,250);
  }
  setTimeout(watchForm,300);
})();

/* STEPSY — student reviews filmstrip (final build).
   Builds the strip from window.REVIEWS: cards repeat three times so the loop has no seam,
   it drifts on its own, pauses on hover/touch, can be dragged, and has prev/next arrows
   (desktop: at the edges over the fades; mobile: in the row under the strip). */
(function () {
  var host = document.getElementById('sx-reviews');
  if (!host) return;
  var R = window.REVIEWS || [];
  if (!R.length) return;

  var isRTL = function () { return (document.documentElement.dir || 'rtl') === 'rtl'; };
  var lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar'; };
  var who = function () { try { return ((window.T[lang()] || {}).who || '').split('\u00b7')[0].trim(); } catch (e) { return ''; } };
  var whoLabel = function (name) {
    if (!name) return who();
    return name + (lang() === 'en' ? ' - A STEPSY student' : ' - طالب في STEPSY');
  };
  var hintText = function () { return lang() === 'en' ? 'Drag to see more' : 'اسحب لعرض المزيد'; };
  var moreText = function () { return lang() === 'en' ? 'Read more' : 'اقرأ المزيد'; };
  var lessText = function () { return lang() === 'en' ? 'Read less' : 'اقرأ أقل'; };
  var labels = function () {
    return lang() === 'en'
      ? { prev: 'Previous review', next: 'Next review' }
      : { prev: 'الرأي السابق', next: 'الرأي التالي' };
  };

  function card(r) {
    var dir = r.dir || 'rtl';
    var long = (r.text || '').length > 300 ? ' is-long' : '';
    return '<figure class="sx-card glass' + long + '">' +
      '<span class="sx-q" aria-hidden="true">&rdquo;</span>' +
      '<blockquote dir="' + dir + '">' + r.text + '</blockquote>' +
      '<button class="sx-more" type="button" hidden aria-expanded="false"></button>' +
      '<figcaption class="sx-foot"><span class="sx-who"' + (r.name ? ' data-nm="' + String(r.name).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;') + '"' : '') + '>' + whoLabel(r.name) + '</span></figcaption></figure>';
  }

  var chevL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var chevR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var L = labels();

  var one = R.map(card).join('');
  host.innerHTML =
    '<div class="sx-strip"><div class="sx-strip-inner" id="sxStrip">' + one + one + one + '</div>' +
    '<span class="sx-fade l"></span><span class="sx-fade r"></span></div>' +
    '<div class="sx-hint">' +
    '<button class="sx-arrow sx-prev" type="button" aria-label="' + L.prev + '">' + chevL + '</button>' +
    '<svg class="sx-hint-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M9 8l-4 4 4 4M15 8l4 4-4 4"/></svg>' +
    '<span class="sx-hint-t">' + hintText() + '</span>' +
    '<button class="sx-arrow sx-next" type="button" aria-label="' + L.next + '">' + chevR + '</button>' +
    '</div>';

  var inner = host.querySelector('#sxStrip');
  var stripEl = host.querySelector('.sx-strip');
  var prevBtn = host.querySelector('.sx-prev');
  var nextBtn = host.querySelector('.sx-next');
  var cards = [].slice.call(inner.children);

  // Each arrow slides the strip the way its chevron points, in both languages: right arrow, strip
  // moves right; left arrow, strip moves left. What changes in Arabic is the MEANING of those two
  // directions - the first card sits on the right, so sliding left is what brings the next review
  // in - so the pair is swapped here and the labels follow the swap. A button never says "next"
  // while showing the previous review.
  function paintLabels() {
    var lb = labels();
    var rtl = isRTL();
    nextBtn.setAttribute('aria-label', rtl ? lb.prev : lb.next);
    prevBtn.setAttribute('aria-label', rtl ? lb.next : lb.prev);
  }
  if (isRTL()) {
    var hintRow = host.querySelector('.sx-hint');
    hintRow.insertBefore(nextBtn, hintRow.firstChild);
    hintRow.appendChild(prevBtn);
  }
  paintLabels();


  // equal card heights across the whole set
  var h = 0;
  cards.forEach(function (c) { c.style.minHeight = '0px'; h = Math.max(h, c.offsetHeight); });
  cards.forEach(function (c) { c.style.minHeight = h + 'px'; });

  /* "read more" appears only on a card whose text is actually cut, opens the whole review in the
     same card, and turns into "read less". A short review never shows it. */
  function syncMore() {
    cards.forEach(function (c) {
      var bq = c.querySelector('blockquote'), btn = c.querySelector('.sx-more');
      if (!bq || !btn) return;
      var open = c.classList.contains('is-open');
      var cut = bq.scrollHeight > bq.clientHeight + 2 || bq.scrollWidth > bq.clientWidth + 2;
      var show = open || cut;
      btn.hidden = !show;
      btn.textContent = open ? lessText() : moreText();
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  syncMore();
  host.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.sx-more') : null;
    if (!btn) return;
    var c = btn.closest('.sx-card');
    if (!c) return;
    c.classList.toggle('is-open');
    syncMore();
    measure();
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncMore(); });
  addEventListener('resize', syncMore);

  /* A phone gets a native, snapping scroller instead of the drifting filmstrip. The drift cannot
     keep a card whole: the cut depends on the phase of the animation, not on the card's width, so
     any width still ends with two half cards facing each other. Desktop is untouched. */
  var MOBILE = matchMedia('(max-width: 800px)').matches;
  if (MOBILE) { inner.style.transform = 'none'; }

  var half = 0, x = 0, paused = false, drag = null, anim = null, pitch = 0;
  // Drift speed in px per second (time-based, so 60Hz and 120Hz screens move the same).
  // Was 0.32px per frame (~19px/s at 60Hz) - now ~2.4x faster but still a calm drift.
  var PPS = window.innerWidth <= 800 ? 50 : 46;
  var mv = 0;        // momentum after a flick, px per second
  var track = null;  // last pointer sample, for flick velocity
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function measure() {
    var cs = getComputedStyle(inner);
    var gap = parseFloat(cs.columnGap || cs.gap) || 20;
    pitch = cards[0].getBoundingClientRect().width + gap;
    // the strip holds three copies of the set, so shifting by exactly one copy is
    // invisible. scrollWidth/2 was half a gap short of that, which made the whole
    // strip jolt ~10px every time it wrapped (about once every 39s at drift speed).
    half = pitch * cards.length / 3;
    host.style.setProperty('--sx-nav-top', Math.max(6, Math.round((stripEl.offsetHeight - 44) / 2)) + 'px');
  }
  measure();
  addEventListener('resize', measure);

  function render() { inner.style.transform = 'translateX(' + x.toFixed(2) + 'px)'; }

  if (!MOBILE) {
  inner.addEventListener('pointerenter', function () { paused = true; });
  inner.addEventListener('pointerleave', function () { paused = false; });
  inner.addEventListener('pointerdown', function (e) {
    drag = { x: e.clientX, x0: x };
    mv = 0; track = null; anim = null;
    inner.classList.add('is-dragging');
    if (inner.setPointerCapture) inner.setPointerCapture(e.pointerId);
  });
  inner.addEventListener('pointermove', function (e) {
    if (!drag) return;
    x = drag.x0 + (e.clientX - drag.x);
    if (reduced) { wrap(); render(); }
    var now = performance.now();
    if (track) {
      var dt = now - track.t;
      if (dt > 0) mv = (e.clientX - track.x) / (dt / 1000);
    }
    track = { x: e.clientX, t: now };
  });
  function release(e) {
    if (!drag) return;
    var rested = track ? performance.now() - track.t : 999;
    drag = null; track = null;
    inner.classList.remove('is-dragging');
    if (e && e.pointerType !== 'mouse') paused = false;
    // a flick keeps gliding for a moment, then hands back to the drift
    if (rested > 110) mv = 0;
    if (mv > 1600) mv = 1600; else if (mv < -1600) mv = -1600;
    if (Math.abs(mv) < 140) mv = 0;
  }
  inner.addEventListener('pointerup', release);
  inner.addEventListener('pointercancel', release);
  }

  function wrap() {
    if (!half) return;
    while (x >= half) x -= half;
    while (x <= -half) x += half;
  }

  // one card per press, eased in and out. No hold afterwards: the drift picks the
  // strip up the instant the slide lands, so a tap never freezes the filmstrip.
  // A second tap mid-slide retargets from the current position instead of restarting.
  function step(sign) {
    var d = sign;   // the strip slides the way the chevron points, in both languages
    var base = anim ? anim.to : x;   // a second tap stacks on the pending target
    var to = base + d * pitch;
    if (half) {                      // keep the slide short so the lerp never runs across a wrap
      while (to - x >= half) to -= half;
      while (x - to >= half) to += half;
    }
    mv = 0; track = null;
    if (reduced) { x = to; wrap(); render(); return; }
    anim = { from: x, to: to, t0: performance.now(), dur: 460 };
  }
  // Each button moves the strip the way its own chevron points: prev (‹) slides it left,
  // next (›) slides it right, in Arabic and English alike.
  /* on a phone the arrows scroll the native strip by exactly one card and the snap does the rest */
  function scrollOne(sign) {
    // same rule as the desktop strip: the button moves the cards the way its own chevron points.
    // In Arabic the pair is already swapped and labelled, so no extra RTL factor belongs here -
    // with one, the button that says "next" scrolled back to the previous review.
    var d = sign;
    try { stripEl.scrollBy({ left: d * pitch, behavior: 'smooth' }); }
    catch (e) { stripEl.scrollLeft += d * pitch; }
  }
  prevBtn.addEventListener('click', function () { MOBILE ? scrollOne(-1) : step(-1); });
  nextBtn.addEventListener('click', function () { MOBILE ? scrollOne(1) : step(1); });
  [prevBtn, nextBtn].forEach(function (b) {
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
    });
  });

  if (!reduced && !MOBILE) {
    var last = 0;
    (function frame(t) {
      if (!t) t = performance.now();
      var dt = last ? Math.min(t - last, 64) / 1000 : 0;   // clamp after tab switches
      last = t;
      if (anim) {
        var p = Math.min(1, (t - anim.t0) / anim.dur);
        var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;  // ease-in-out cubic
        x = anim.from + (anim.to - anim.from) * e;
        if (p >= 1) anim = null;
      } else if (!drag) {
        if (mv) {
          x += mv * dt;
          mv *= Math.exp(-dt / 0.32);          // glide settles in about a third of a second
          if (Math.abs(mv) < PPS * 1.6) mv = 0;
        } else if (!paused) {
          x += (isRTL() ? 1 : -1) * PPS * dt;
        }
      }
      wrap();
      render();
      requestAnimationFrame(frame);
    })();
  }

  /* A phone keeps its native snapping scroller, but the cards still turn over on their own: every
     5s the strip slides one card forward and the snap settles it. A touch, a swipe, a wheel or an
     arrow press holds that off for 12s so the person stays in control, the strip only advances
     while it is really on screen, and reduced-motion turns the whole thing off. */
  if (MOBILE && !reduced) {
    var AUTO_MS = 5000, HOLD_MS = 12000;
    var holdUntil = 0, at = R.length;   // absolute card index; start in the middle copy
    function showCard(el, smooth) {
      try { el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'nearest', inline: 'center' }); }
      catch (e) { el.scrollIntoView(); }
    }
    function hold() { holdUntil = performance.now() + HOLD_MS; }
    ['pointerdown', 'touchstart', 'wheel'].forEach(function (ev) { stripEl.addEventListener(ev, hold, { passive: true }); });
    prevBtn.addEventListener('click', hold);
    nextBtn.addEventListener('click', hold);
    setTimeout(function () { if (cards[at]) showCard(cards[at], false); }, 80);
    setInterval(function () {
      if (document.hidden || performance.now() < holdUntil) return;
      var r = stripEl.getBoundingClientRect();
      if (r.bottom < 60 || r.top > innerHeight - 60) return;   // only while it is really on screen
      at += 1;
      if (at >= 2 * R.length) {   // walked into the last copy: hop back one copy onto the same card
        at -= R.length;
        if (cards[at]) showCard(cards[at], false);
        return;
      }
      if (cards[at]) showCard(cards[at], true);
    }, AUTO_MS);
  }

  // follow the site's language toggle without rebuilding the strip
  new MutationObserver(function () {
    host.querySelectorAll('.sx-who').forEach(function (s) { s.textContent = whoLabel(s.getAttribute('data-nm') || ''); });
    var t = host.querySelector('.sx-hint-t');
    if (t) t.textContent = hintText();
    syncMore();
    var lb = labels();
    paintLabels();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
})();

/* STEPSY portal - menu, language and layout for the portal pages. */
(function () {
  var KEY = 'stepsy-lang';

  var S = {
    ar: {
      menu_home: 'الرئيسية',
      menu_login: 'دخول',
      login_h: 'سجّل دخول',
      login_sub: 'اختار نوع حسابك.',
      role_student: 'طالب',
      role_teacher: 'مدرس',
      role_admin: 'إدارة',
      login_foot: 'الشروط والخصوصية',
      menu_student: 'دخول الطلاب',
      menu_teacher: 'دخول المدرس',
      menu_admin: 'Admin',
      nav_home: 'الرئيسية',
      f_email: 'الـID أو الإيميل',
      f_pass: 'الباسورد',
      f_name: 'الاسم',
      f_wa: 'رقم الواتساب',
      f_group: 'المجموعة',
      f_level: 'المستوى',
      f_teacher: 'المدرس',
      ph_name: 'مثال: أحمد محمد',
      ph_teacher: 'مثال: أ. مصطفى',
      b_add: 'إضافة',
      b_save: 'حفظ',
      b_join: 'انضم للحصة',
      b_hw: 'ارفع الحل',
      b_ann: '+ إعلان لمجموعتي',
      n_ahmed: 'أحمد',
      n_ali: 'علي',
      n_yousef: 'يوسف',
      n_sara: 'سارة',
      t_mostafa: 'أ. مصطفى',
      t_mona: 'أ. منى',

      st_h: 'دخول الطلاب',
      st_sub: 'اكتب الإيميل والباسورد اللي STEPSY بعتتهملك. الحساب بيتعمل من STEPSY، مفيش تسجيل ذاتي.',
      f_login: 'دخول',
      st_hint: 'دخول بالـID (زي STU-1001) أو بالإيميل. الحسابات بتتعمل من STEPSY، وكل حساب بيشوف بياناته وبس. لو نسيت الباسورد، استرجعه من الإيميل.',
      hello: 'أهلاً يا أحمد',
      hello_sub: 'A2 · المستوى ٣ · مع أ. مصطفى',
      k_next: 'الحصة الجاية',
      v_next: 'الأحد ٧ م',
      m_next: 'A2 · المستوى ٣ · أ. مصطفى',
      k_prog: 'تقدمك',
      v_prog: 'خلصت ٣ من ١٢ مستوى',
      m_prog: 'المستوى الجاي: ٤ · B1',
      k_hw: 'واجب مطلوب',
      v_hw: 'تسليم الخميس',
      m_hw: 'مشروع الوحدة ٥',
      k_ann: 'إعلان',
      v_ann: 'إجازة الجمعة',
      m_ann: 'مفيش حصة الجمعة ١٢ ديسمبر',
      k_pay: 'حالة الدفع',
      v_pay: 'مدفوع حتى ١٠ يناير',
      m_pay: 'الدفع بيتسجل يدوي من الإدارة',

      te_h: 'دخول المدرس',
      te_sub: 'زي دخول الطالب: الإيميل والباسورد اللي STEPSY عملتهملك.',
      thello: 'أهلاً يا أ. مصطفى',
      thello_sub: '٣ مجموعات · ١٩ طالب',
      k_groups: 'مجموعتي',
      g1: 'A2 · المستوى ٣ · ٧ طالب',
      g1m: 'الأحد ٧ م',
      g2: 'B1 · المستوى ٥ · ٦ طالب',
      g2m: 'الثلاثاء ٨ م',
      g3: 'Private · سارة',
      g3m: 'الأربعاء ٥ م',
      k_att: 'حصة الأحد · الحضور',
      th_student: 'الطالب',
      th_att: 'الحضور',
      th_hw: 'الواجب',
      st_here: 'حاضر',
      st_absent: 'غايب',
      st_late: 'متأخر',
      hw_yes: 'عمل',
      hw_no: 'ما عملش',
      k_rate: 'تقييم الحصة',
      k_notes: 'ملاحظات',
      notes_ph: 'ملاحظة قصيرة عن الحصة...',

      ad_h: 'دخول الإدارة',
      ad_sub: 'الإيميل والباسورد بتوع حساب الإدارة.',
      ad_note: 'الصفحة دي للإدارة بس، والدخول ليها بحساب الإدارة.',
      k_add_t: 'إضافة مدرس',
      k_add_s: 'إضافة طالب',
      k_students: 'الطلاب',
      th_name: 'الطالب',
      th_level: 'المستوى',
      th_group: 'المجموعة',
      th_teacher: 'المدرس',
      th_pay: 'الدفع',
      th_last: 'آخر حصة',
      pay_paid: 'مدفوع',
      pay_due: 'متأخر',
      foot_site: 'الرجوع للموقع الرئيسي'
    },
    en: {
      menu_home: 'Home',
      menu_login: 'Log in',
      login_h: 'Log in',
      login_sub: 'Choose your account type.',
      role_student: 'Student',
      role_teacher: 'Teacher',
      role_admin: 'Admin',
      login_foot: 'Terms and privacy',
      menu_student: 'Student login',
      menu_teacher: 'Teacher login',
      menu_admin: 'Admin',
      nav_home: 'Home',
      f_email: 'ID or email',
      f_pass: 'Password',
      f_name: 'Name',
      f_wa: 'WhatsApp number',
      f_group: 'Group',
      f_level: 'Level',
      f_teacher: 'Teacher',
      ph_name: 'e.g. Ahmed Mohamed',
      ph_teacher: 'e.g. Mr. Mostafa',
      b_add: 'Add',
      b_save: 'Save',
      b_join: 'Join the session',
      b_hw: 'Upload',
      b_ann: '+ Announce to my group',
      n_ahmed: 'Ahmed',
      n_ali: 'Ali',
      n_yousef: 'Yousef',
      n_sara: 'Sara',
      t_mostafa: 'Mr. Mostafa',
      t_mona: 'Ms. Mona',

      st_h: 'Student login',
      st_sub: 'Use the email and password STEPSY sent you. Accounts are created by STEPSY, there is no self sign-up.',
      f_login: 'Log in',
      st_hint: 'Sign in with your ID (like STU-1001) or your email. Accounts are created by STEPSY, and each account sees only its own data. Forgot your password? Recover it by email.',
      hello: 'Hi Ahmed',
      hello_sub: 'A2 · Level 3 · with Mr. Mostafa',
      k_next: 'Next session',
      v_next: 'Sunday 7 PM',
      m_next: 'A2 · Level 3 · Mr. Mostafa',
      k_prog: 'Your progress',
      v_prog: '3 of 12 levels done',
      m_prog: 'Next level: 4 · B1',
      k_hw: 'Homework due',
      v_hw: 'Due Thursday',
      m_hw: 'Unit 5 project',
      k_ann: 'Announcement',
      v_ann: 'Friday off',
      m_ann: 'No session Friday, Dec 12',
      k_pay: 'Payment status',
      v_pay: 'Paid until Jan 10',
      m_pay: 'Payment is recorded manually by the admin',

      te_h: 'Teacher login',
      te_sub: 'Same as the student login: the email and password STEPSY set up for you.',
      thello: 'Hi Mr. Mostafa',
      thello_sub: '3 groups · 19 students',
      k_groups: 'My groups',
      g1: 'A2 · Level 3 · 7 students',
      g1m: 'Sunday 7 PM',
      g2: 'B1 · Level 5 · 6 students',
      g2m: 'Tuesday 8 PM',
      g3: 'Private · Sara',
      g3m: 'Wednesday 5 PM',
      k_att: 'Sunday session · attendance',
      th_student: 'Student',
      th_att: 'Attendance',
      th_hw: 'Homework',
      st_here: 'Present',
      st_absent: 'Absent',
      st_late: 'Late',
      hw_yes: 'Done',
      hw_no: 'Not done',
      k_rate: 'Session rating',
      k_notes: 'Notes',
      notes_ph: 'A short note about the session...',

      ad_h: 'Admin login',
      ad_sub: 'The email and password for the admin account.',
      ad_note: 'This page is for the admin only, and you get in with the admin account.',
      k_add_t: 'Add a teacher',
      k_add_s: 'Add a student',
      k_students: 'Students',
      th_name: 'Student',
      th_level: 'Level',
      th_group: 'Group',
      th_teacher: 'Teacher',
      th_pay: 'Payment',
      th_last: 'Last session',
      pay_paid: 'Paid',
      pay_due: 'Late',
      foot_site: 'Back to the main site'
    }
  };

  function lang() {
    var l = 'ar';
    try { l = localStorage.getItem(KEY) || 'ar'; } catch (e) {}
    return l === 'en' ? 'en' : 'ar';
  }
  function t(k) {
    var l = lang();
    return (S[l] && S[l][k]) || S.ar[k] || '';
  }

  var busy = false;
  function apply() {
    if (busy) return;
    busy = true;
    var l = lang(), d = l === 'ar' ? 'rtl' : 'ltr';
    if (document.documentElement.lang !== l) document.documentElement.lang = l;
    if (document.documentElement.dir !== d) document.documentElement.dir = d;

    var nodes = document.querySelectorAll('[data-p]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-p');
      if (!k) continue;
      var v = t(k);
      if (v) nodes[i].innerHTML = v;
    }
    var ph = document.querySelectorAll('[data-pp]');
    for (var j = 0; j < ph.length; j++) {
      var v2 = t(ph[j].getAttribute('data-pp'));
      if (v2) ph[j].setAttribute('placeholder', v2);
    }
    var lb = document.getElementById('lang');
    if (lb) lb.textContent = l === 'ar' ? 'EN' : 'عربي';
    var mb = document.getElementById('mnBtn');
    if (mb) mb.setAttribute('aria-label', l === 'ar' ? 'القائمة' : 'Menu');

    function bare(v) { v = (v || '').toLowerCase().replace(/\.html$/, '').replace(/\/$/, ''); return v === '' ? 'index' : v; }
    var path = bare(location.pathname.split('/').pop() || 'index.html');
    var links = document.querySelectorAll('.mn-links a');
    for (var m = 0; m < links.length; m++) {
      var href = bare(links[m].getAttribute('href') || '');
      var on = href === path;
      links[m].classList.toggle('on', on);
      if (on) links[m].setAttribute('aria-current', 'page');
      else links[m].removeAttribute('aria-current');
    }
    busy = false;
  }

  /* drawer */
  var btn = document.getElementById('mnBtn');
  var drawer = document.getElementById('mnDrawer');
  var scrim = document.getElementById('mnScrim');
  var closeBtn = document.getElementById('mnClose');

  function openDrawer() {
    document.body.classList.add('mn-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (drawer) { drawer.setAttribute('aria-hidden', 'false'); drawer.removeAttribute('inert'); }
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeDrawer(back) {
    document.body.classList.remove('mn-open');
    /* the header bar keeps the drawer's box, its lock and the menu icon; hand it the close so
       the icon and the box never end up half-closed */
    if (window.StepsyHeaderBar && window.StepsyHeaderBar.close) { try { window.StepsyHeaderBar.close(); } catch (e) {} }
    if (btn) { btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus({ preventScroll: true }); }
    if (drawer) { drawer.setAttribute('aria-hidden', 'true'); drawer.setAttribute('inert', ''); }
  }
  /* the header bar owns the button when it is in charge: its pointerdown handler already toggles,
     and a second toggle here is what made one tap close the menu straight away */
  var hbOwnsBtn = !!(window.StepsyHeaderBar && btn && btn.closest('header.nav .hb-right'));
  if (btn && !hbOwnsBtn) btn.addEventListener('click', function (e) {
    e.preventDefault();
    if (document.body.classList.contains('mn-open')) closeDrawer(true); else openDrawer();
  });
  if (scrim) scrim.addEventListener('click', function () { closeDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(true); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('mn-open')) closeDrawer(true);
  });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (a) closeDrawer(false);
    });
  }

  /* language button (portal pages own it; on the home page app.js handles the same button) */
  var langBtn = document.getElementById('lang');
  if (langBtn && document.body.classList.contains('pt')) {
    langBtn.addEventListener('click', function () {
      var next = lang() === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply();
      /* portal content is rendered from data, so reload to re-render it in the new language */
      location.reload();
    });
  }

  /* mock progress bars */
  function bars() {
    var b = document.querySelectorAll('.pt-bar i[data-w]');
    for (var i = 0; i < b.length; i++) {
      (function (el) { setTimeout(function () { el.style.width = el.getAttribute('data-w'); }, 120); })(b[i]);
    }
  }

  if (window.MutationObserver) {
    new MutationObserver(function () { apply(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(); bars(); });
  } else { apply(); bars(); }
  window.addEventListener('load', function () { apply(); bars(); });
  apply();
})();

/* STEPSY homepage header login button (v1).
   The public homepage's top-right header button is "دخول / Log in" and points at the
   login page instead of "الرئيسية / Home". If the visitor already has a session, the
   button turns into "صفحتي / My page" and points at their own portal page
   (student / teacher / admin) by asking Supabase for the profile role with the same
   publishable key the login endpoint uses. Any failure falls back to login.html, so the
   button never dead-ends. Homepage only: this file is loaded by index.html alone. */
(function () {
  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
  var PAGE = { student: 'student.html', teacher: 'teacher.html', admin: 'admin.html' };
  var btn = null;
  var state = { authed: false, href: 'login.html', checked: false };

  function isEn() { return document.documentElement.lang === 'en'; }
  function label() {
    if (state.authed) return isEn() ? 'My page' : 'صفحتي';
    return isEn() ? 'Log in' : 'دخول';
  }
  function paint() {
    if (!btn) return;
    btn.textContent = label();
    btn.setAttribute('href', state.href);
    btn.setAttribute('aria-label', label());
  }
  function readToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (!/-auth-token$/.test(k)) continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw === 'null' || raw.length < 10) continue;
        var v = JSON.parse(raw);
        if (Array.isArray(v)) v = JSON.parse(v.join(''));
        if (v && v.access_token) return v;
      }
    } catch (e) {}
    return null;
  }
  function resolve() {
    var tok = readToken();
    if (!tok) return;
    var uid = (tok.user && tok.user.id) || '';
    if (!uid) return;
    fetch(SB_URL + '/rest/v1/profiles?select=role&id=eq.' + encodeURIComponent(uid), {
      headers: { apikey: SB_KEY, authorization: 'Bearer ' + tok.access_token },
      cache: 'no-store'
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
      var role = rows && rows[0] && rows[0].role;
      if (role && PAGE[role]) {
        state.authed = true;
        state.href = PAGE[role];
        paint();
      }
    }).catch(function () {});
  }
  function start() {
    btn = document.getElementById('navLogin') || document.querySelector('header.nav .nav-in a.nav-home');
    if (!btn) return;
    btn.classList.add('nav-login');
    state.href = btn.getAttribute('href') || 'login.html';
    paint();
    resolve();
    try {
      new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    } catch (e) {}
    /* the page script repaints translated labels; keep ours last for a few seconds */
    var n = 0, t = setInterval(function () { paint(); if (++n > 12) clearInterval(t); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* digits v1 - show latin digits everywhere in the interface (text and placeholders).
   Skips script/style/inputs and any element marked data-nodigits. Idempotent. */
(function () {
  var RE = /[\u0660-\u0669\u06F0-\u06F9]/;
  var REG = /[\u0660-\u0669\u06F0-\u06F9]/g;
  function conv(s) {
    return s.replace(REG, function (c) {
      var n = c.charCodeAt(0);
      if (n >= 0x0660 && n <= 0x0669) return String(n - 0x0660);
      return String(n - 0x06F0);
    });
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function doAttrs(el) {
    if (!el.getAttribute) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (v && RE.test(v)) el.setAttribute(a, conv(v));
    }
  }
  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (t && RE.test(t)) { var n = conv(t); if (n !== t) node.nodeValue = n; }
      return;
    }
    if (node.nodeType !== 1) return;
    if (SKIP[node.tagName] === 1) { doAttrs(node); return; }
    if (node.hasAttribute && node.hasAttribute('data-nodigits')) return;
    doAttrs(node);
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }
  function run() {
    try { walk(document.body || document.documentElement); } catch (e) {}
  }
  function ready(f) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f);
    else f();
  }
  ready(function () {
    run();
    setTimeout(run, 300);
    setTimeout(run, 1200);
    setTimeout(run, 3000);
    try {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'characterData') walk(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  });
})();
