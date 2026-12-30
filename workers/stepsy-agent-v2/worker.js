const MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";
const FALLBACK_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const ALLOWED = ["@cf/meta/llama-4-scout-17b-16e-instruct", "@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct-fast", "@cf/meta/llama-3.2-3b-instruct"];
let AI_DOWN_UNTIL = 0;
const MAX_HISTORY = 8;
const MAX_CHARS = 600;

const LEVEL_DATA = [
  {n:1,sAr:"مبتدئ",sEn:"Beginner",nAr:"التأسيس",nEn:"Foundations",ar:["تنطق صح من أول يوم — الأصوات اللي العرب بيغلطوا فيها","تعرّف نفسك وتتعرف على حد بجمل بسيطة وواضحة","تتكلم في مواقف يومية بسيطة: تحية، طلب، سؤال عن الطريق"],en:["Pronounce correctly from day one — the sounds Arabic speakers get wrong","Introduce yourself and meet someone in simple, clear sentences","Handle simple everyday situations: greeting, ordering, asking for directions"]},
  {n:2,sAr:"مبتدئ",sEn:"Beginner",nAr:"التواصل اليومي",nEn:"Everyday Communication",ar:["تكوّن جمل أطول من غير ما تقف تفكر في كل كلمة","تتعامل في مواقف الحياة اليومية: مطعم، مواصلات، شغل","تفهم المحادثات البسيطة وترد عليها في وقتها"],en:["Build longer sentences without stopping to think about every word","Handle everyday situations: restaurant, transport, work","Understand simple conversations and answer on the spot"]},
  {n:3,sAr:"مبتدئ",sEn:"Beginner",nAr:"التعبير عن نفسك",nEn:"Expressing Yourself",ar:["تعبّر عن رأيك ومشاعرك بكلام واضح","تحكي موقف أو حدث حصل لك من الأول للآخر","تستخدم الأزمنة الأساسية صح من غير ما تتلخبط"],en:["Express your opinion and feelings in clear words","Tell a story or something that happened to you from start to finish","Use the basic tenses correctly without getting mixed up"]},
  {n:4,sAr:"متوسط",sEn:"Intermediate",nAr:"الثقة",nEn:"Confidence",ar:["تتكلم بثقة في محادثات طويلة من غير خوف من الغلط","توصف أحداث وتجارب بالتفصيل","تنطق أوضح — اللي قدامك يفهمك من أول مرة"],en:["Speak with confidence in long conversations without fearing mistakes","Describe events and experiences in detail","Speak more clearly — people understand you the first time"]},
  {n:5,sAr:"متوسط",sEn:"Intermediate",nAr:"الطلاقة",nEn:"Fluency",ar:["تتكلم بطلاقة من غير ما تجهز الكلام في دماغك الأول","تستخدم مفردات متنوعة بدل ما تكرر نفس الكلمات","تتفاعل في مواقف اجتماعية مختلفة بثقة"],en:["Speak fluently without preparing the words in your head first","Use varied vocabulary instead of repeating the same words","Take part confidently in different social situations"]},
  {n:6,sAr:"متوسط",sEn:"Intermediate",nAr:"الإقناع",nEn:"Persuasion",ar:["تدخل في نقاشات طويلة وتدافع عن وجهة نظرك","تحلل محتوى — فيديو، مقال، بودكاست — وتلخص رأيك فيه","تبني أفكارك وحججك بوضوح وترتيب"],en:["Take part in long discussions and defend your point of view","Analyse content — video, article, podcast — and sum up your view of it","Build your ideas and arguments clearly and in order"]},
  {n:7,sAr:"ما قبل المتقدم",sEn:"Pre-Advanced",nAr:"الطلاقة المتقدمة",nEn:"Advanced Fluency",ar:["تتكلم عن أي موضوع — حتى المعقد — بأسلوب واثق ومنظم","تناقش مواضيع معقدة: سياسة، تكنولوجيا، مجتمع","نطقك يبقى أوضح وأقرب للنطق الطبيعي"],en:["Talk about any topic — even a complex one — in a confident, organised way","Discuss complex topics: politics, technology, society","Your pronunciation becomes clearer and closer to natural speech"]},
  {n:8,sAr:"ما قبل المتقدم",sEn:"Pre-Advanced",nAr:"الاحتراف",nEn:"Professional",ar:["تتكلم إنجليزي الشغل بثقة: اجتماعات، مكالمات، مقابلات","تكتب إيميلات احترافية واضحة من غير أخطاء","تقدّم Presentations قدام أي حد بثقة"],en:["Speak business English with confidence: meetings, calls, interviews","Write clear professional emails without mistakes","Give presentations in front of anyone with confidence"]},
  {n:9,sAr:"ما قبل المتقدم",sEn:"Pre-Advanced",nAr:"الإتقان",nEn:"Mastery",ar:["تتكلم بطلاقة زي أهل اللغة — من غير تفكير ولا ترجمة","تستخدم Idioms و phrasal verbs طبيعي في كلامك","تفكر بالإنجليزي مباشرة — الكلام يطلع لوحده"],en:["Speak fluently like a native — without thinking or translating","Use idioms and phrasal verbs naturally in your speech","Think directly in English — the words come out on their own"]},
  {n:10,sAr:"محادثة متقدمة",sEn:"Advanced Conversation",nAr:"Speak More Naturally",nEn:"Speak More Naturally",iAr:"هنركز على إن كلامك يبقى أسرع وأكتر طبيعية، من غير ما تفضل تترجم كل جملة في دماغك.",iEn:"We focus on making your speech faster and more natural, without translating every sentence in your head first.",tp:["Speaking for longer without stopping","Natural expressions & everyday phrases","Linking ideas smoothly","Asking better follow-up questions","Keeping conversations going","Handling hesitation and cutting down on pauses while you speak"]},
  {n:11,sAr:"محادثة متقدمة",sEn:"Advanced Conversation",nAr:"Express Yourself Better",nEn:"Express Yourself Better",iAr:"هنا هنبدأ ننقل كلامك من الجمل البسيطة لكلام أعمق وأوضح.",iEn:"Here we start moving your speech from simple sentences to deeper, clearer talk.",tp:["Expressing opinions clearly","Agreeing & disagreeing naturally","Explaining and defending your ideas","Storytelling & describing experiences","Advanced vocabulary in real conversations","Discussions about real-life and interesting topics"]},
  {n:12,sAr:"محادثة متقدمة",sEn:"Advanced Conversation",nAr:"Advanced Fluency",nEn:"Advanced Fluency",iAr:"المستوى الأخير هيكون أقرب لاستخدام الإنجليزي الحقيقي في الدراسة، الشغل، السفر والنقاشات المتقدمة.",iEn:"The last level is closer to real English use in study, work, travel and advanced discussions.",tp:["Debates & advanced discussions","Persuasion and negotiation","Problem-solving conversations","Presenting ideas confidently","Idioms, phrasal verbs & natural expressions","Speaking spontaneously about unfamiliar topics"]}
];

function levelReply(d, lang) {
  const tail = lang === "ar"
    ? "\nكل مستوى شهر، وفيه 8 محاضرات. ومدة المحاضرة 90 دقيقة (ساعة ونص) في الجروب و60 دقيقة (ساعة) في البرايفت. مش بنرشح مستوى قبل اختبار تحديد المستوى المجاني على الموقع."
    : "\nEach level is a month with 8 sessions. A group session is 90 minutes (an hour and a half) and a private session is 60 minutes (an hour). We don't recommend a level before the free placement test on the site.";
  if (d.tp) {
    return lang === "ar"
      ? "المستوى " + d.n + " — " + d.nAr + " (محادثة متقدمة):\n" + d.iAr + "\nبنشتغل على:\n" + d.tp.map(function (x) { return "• " + x; }).join("\n") + tail
      : "Level " + d.n + " — " + d.nEn + " (Advanced Conversation):\n" + d.iEn + "\nWhat we work on:\n" + d.tp.map(function (x) { return "• " + x; }).join("\n") + tail;
  }
  return lang === "ar"
    ? "المستوى " + d.n + " — " + d.nAr + " (" + d.sAr + "):\nبعد المستوى ده هتقدر:\n" + d.ar.map(function (x) { return "• " + x; }).join("\n") + tail
    : "Level " + d.n + " — " + d.nEn + " (" + d.sEn + "):\nAfter this level you can:\n" + d.en.map(function (x) { return "• " + x; }).join("\n") + tail;
}

const LEVEL_REPLY = LEVEL_DATA.map(function (d) { return { ar: levelReply(d, "ar"), en: levelReply(d, "en") }; });

const LEVELS_TEXT = LEVEL_DATA.map(function (d) { return levelReply(d, "ar") + "\n" + levelReply(d, "en"); }).join("\n\n");

// Which level a message is asking about: a digit (Arabic-Indic too) or an ordinal word.
function levelNumber(text) {
  const t = String(text || "").replace(/[\u0660-\u0669]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); });
  const ord = [["الثاني عشر",12],["الحادي عشر",11],["العاشر",10],["التاسع",9],["الثامن",8],["السابع",7],["السادس",6],["الخامس",5],["الرابع",4],["الثالث",3],["الثاني",2],["الأول",1],["الاول",1]];
  for (let i = 0; i < ord.length; i++) if (t.indexOf(ord[i][0]) >= 0) return ord[i][1];
  const m = /(?:المستوى|مستوى|level|levels?)\s*(?:رقم\s*)?(\d{1,2})/i.exec(t);
  if (!m) return 0;
  const n = parseInt(m[1], 10);
  return n >= 1 && n <= 12 ? n : 0;
}

const RE_FOLLOWUP = /((daily|يومي|يومية).{0,30}(follow[\s-]?up|correction|متابعة|متابعه|تصحيح)|(متابعة|متابعه|تصحيح).{0,30}(يومي|يومية|كل\s+يوم|إزاي|ازاي|فين|بيحصل|ازاى)|(follow[\s-]?up|correction).{0,30}(daily|where|how|happen)|(فيه|في|عندكم)\s*(متابعة|تصحيح))/i;
const RE_COURSESHAPE = /((الكورس|البرنامج|course).{0,25}(شكله|شكلها|عبارة\s+عن|بيتكون\s+من|مكون\s+من|عباره|what.{0,12}(is|does|like))|(إيه|ايه|what).{0,18}(شكل\s+)?(الكورس|course)\s*(؟|\?|$))/i;
const RE_PRIVATECOURSE = /((في|فيه|فيه\s+برايفت|عندكم|ينفع|what\s+about|is\s+there).{0,15}(برايفت|private)|^(برايفت|private)\s*(؟|\?)?$)/i;
const RE_DIFFCOURSES = /((الفرق|فرق|difference|diff).{0,45}(أساسي|اساسي|basic|advanced|متقدم|10–12|10-12)|(advanced|متقدم).{0,35}(الفرق|أساسي|اساسي|basic))/i;
const RE_CURRICULUM = /(فيه\s+إيه|فيه\s+ايه|فيها\s+إيه|بيدرس|بيدرّس|بدرس|هيدرس|هندرّس|بندرس|منهج|محتوى|محتوي|بيتكلم\s+عن|بيغطي|بيغطّي|عن\s+إيه|المواضيع|مواضيع|cover|curriculum|syllabus|topics|what.{0,25}(learn|study|cover|include)|include)/i;


const FACTS_BASE = `
# STEPSY — معلومات الموقع الرسمي (https://stepsy.pages.dev)

## الهوية
- STEPSY: كورس إنجليزي مع مصطفى رضا، مؤسس STEPSY من 2020.
- درّب أكتر من 5,800 طالب و50+ مدرس. شهادة Cambridge، وTEFL وTESOL من Arizona State University، وTTT من London Training College.
- فلسفة STEPSY: الإنجليزي مهارة بتتعلم بالكلام والممارسة مش بالحفظ، بمحادثة حقيقية وتصحيح فوري.

## الكورس
- "خطة STEPSY للطلاقة" — كورس المحادثة 12 مستوى في 4 مراحل: 3 مبتدئ (1–3)، 3 متوسط (4–6)، 3 ما قبل المتقدم (7–9)، 3 محادثة متقدمة (10–12). كل مستوى شهر واحد.
- كورس واحد من 12 مستوى في 4 مراحل: مبتدئ (1–3)، متوسط (4–6)، ما قبل المتقدم (7–9)، ومحادثة متقدمة (10–12).
- المستويات 1–9 هي الأساس اللي بيبني الكلام، والمستويات 10–12 (محادثة متقدمة) بتكمّل بعدها على نفس الطريق. كل مستوى شهر = 8 جلسات Live. أسماء 10–12: Speak More Naturally، Express Yourself Better، Advanced Fluency.
- كل مستوى = 8 محاضرات Live على Zoom + متابعة وتصحيح يومي جوه موقع STEPSY (بوابة الطالب) + أنشطة يومية + مشروع في نهاية المستوى.
- ومدة المحاضرة 90 دقيقة (ساعة ونص) في الجروب و60 دقيقة (ساعة) في البرايفت، في كل المستويات.
- محاضرتين في الأسبوع، و8 محاضرات في المستوى.
- المحاضرات مباشرة على Zoom مع المدرب، ومش مسجلة. لو طالب غاب، بيوصله خلاصة المحاضرة والأنشطة المرتبطة بيها.
- لو اتضح في أول محاضرتين إن المستوى مش مناسب، بيتم نقل الطالب للمستوى الصح مرة واحدة مجانًا.
- معادلة CEFR: 1–3 = A1–A3، 4–6 = B1–B3، 7–9 = C1–C3. يعني B1 هو المستوى الرابع (الثقة)، وC1 هو المستوى السابع (الطلاقة المتقدمة).
- أسماء المستويات: 1 التأسيس، 2 التواصل اليومي، 3 التعبير عن نفسك، 4 الثقة، 5 الطلاقة، 6 الإقناع، 7 الطلاقة المتقدمة، 8 الاحتراف، 9 الإتقان، 10 Speak More Naturally، 11 Express Yourself Better، 12 Advanced Fluency.
- الـGroup: 3–6 طلاب، كل واحد بيتكلم في كل جلسة.
- الـPrivate (برايفت / One to One): فردي، خطة على مقاس الطالب، المواد مشمولة، متابعة بعد كل جلسة، مواعيد مرنة.
- الكتب والـLearning Materials واختبار تحديد المستوى مجانًا.

## الأسعار (نفس أرقام جدول الموقع بالجنيه، مفيش أرقام دولار)
جروب داخل مصر (جنيه): مستوى واحد 1,800 · مستويين 4,650 · 3 مستويات 7,900.
برايفت داخل مصر (جنيه): مستوى واحد 4,800 · مستويين 12,600 · 3 مستويات 21,600.
خارج مصر: الأسعار بالدولار موجودة على جدول الأسعار في الموقع، والفريق بيأكد السعر النهائي — ممنوع تذكر أي رقم بالدولار.
السعر شامل الشرح والمتابعة الشخصية والكتب + اختبار تحديد المستوى مجانًا.

## اختبار تحديد المستوى
- اسم القسم على الموقع "اختبار تحديد المستوى"، والزرار "ابدأ اختبار تحديد المستوى".
- مجاني وتكيفي: كل سؤال بيتظبط على إجابة اللي قبله.
- من 20 لـ28 سؤال اختيار من متعدد + مهمة كتابة واحدة، والوقت أقل من 10 دقايق.
- النتيجة من A1 لـC2، وبتحدد المستوى اللي يبدأ منه من 1 لـ12. مش شهادة رسمية، وبتتأكد في أول حصة.
- بنك الأسئلة: 228 عنصر — 144 جرامر ومفردات، 24 قراءة، 36 استماع، 24 كتابة.
- أي سؤال عن المستوى اللي يبدأ منه: الاختبار أو الفريق. ممنوع ترشح مستوى.

## الحجز والتواصل
- زرار "كلمنا على واتساب" بيظهر تحت الرسالة لما تحتاجه. متكتبش أي لينك أو رقم.
- فورم تسجيل على الموقع: الاسم + واتساب + إيميل اختياري + خانة كود خصم اختيارية. الفريق بيكلم الطالب بعد التسجيل.
- خانة كود الخصم موجودة بس. ممنوع تقول إن فيه خصومات أو أكواد، وممنوع تذكر أي كود.

## مواعيد المجموعات
- بداية المجموعات: أول الشهر أو وسط الشهر. مفيش يوم محدد ثابت.
- لو الزائر طلب تاريخ محدد: أقرب مجموعة بتبدأ أول الشهر أو وسط الشهر، والفريق بيكدّ اليوم بالظبط. ممنوع تحدد يوم أو تاريخ.

## أيام محاضرات الجروب
- أيام المحاضرات واحدة من 3 بس: السبت والثلاثاء، أو الأحد والأربعاء، أو الاتنين والخميس. ممنوع أي تركيبة تانية.
- مدة المحاضرة معروفة: 90 دقيقة (ساعة ونص) في الجروب و60 دقيقة (ساعة) في البرايفت. وقت المحاضرة (الساعة) مش معروف، وممنوع تخمنه.

## الشهادة
- شهادة إتمام STEPSY مجانية بعد اجتياز كل مستوى، بشرط حضور 75% على الأقل واجتياز تقييم آخر المستوى ومشروعه.
- الشهادة بتوثق إتمام المستوى عند STEPSY، ومش معتمدة دوليًا ومش بديل عن IELTS. ممنوع تقول أو توحي إنها معتمدة أو معترف بها.
- شهادات مصطفى رضا الشخصية (Cambridge، TEFL، TESOL) حاجة تانية خالص، وممنوع تقدّمها كأنها شهادة الكورس.

## كورسات خاصة
- كورسات الأطفال (Kids) وIELTS وBusiness English متاحة، وبتتنسق مع الإدارة حسب الأماكن المتاحة.
- سعرها بيختلف حسب الجدول، فممنوع تقول أي سعر أو رقم لأي كورس من دول.

## الدفع
- طرق الدفع داخل مصر: فودافون كاش، أو إنستا باي، أو تحويل بنكي. ومن بره مصر: بالدولار بالكارت أو بالتحويل البنكي.
- الدفع كامل قبل بدء المستوى، وهو شرط تأكيد المقعد. تأكيد الدفع بيوصلك على واتساب أو الإيميل.
- الكارت متاح للدفع من بره مصر. ممنوع تقول إن الكارت مش متاح أو إنه لسه هييجي.

## التقسيط
- الدفع الأساسي كامل.
- التقسيم بيبقى بطلب من الطالب للإدارة، والإدارة هي اللي بترد عليه. لو اتوافق: نص المبلغ قبل أول مستوى ونص بعد أول مستوى.
- ممنوع تقدم التقسيم كأنه اختيار مضمون أو تلقائي، وممنوع أي نسبة أو ميعاد أو رسوم غير اللي مكتوبة هنا. الفريق هو اللي بيأكد الحالة.

## سياسة الطالب على الموقع
- سياسة STEPSY الكاملة منشورة على صفحة السياسة على الموقع نفسه (stepsy.pages.dev/policy)، وفيها 12 بند: التسجيل، هيكل المستوى، الدفع، الحضور، التأجيل والتحويل والتجميد، الإلغاء والاسترداد، التقييم، الشهادة، الخصوصية، السلوك، تغييرات STEPSY، الشكاوى.
- أي سؤال عن الاسترداد أو الإلغاء أو الحضور أو الغياب أو التأجيل أو التحويل أو التجميد أو الشكاوى: جاوب من البنود اللي تحت، وقول إن التفاصيل الكاملة في صفحة السياسة.
- ممنوع تكتب اللينك بنفسك وممنوع تذكر أي مصدر أو لينك تاني. الموقع بيضيف زرار السياسة لوحده.

## سياسة الطالب (الاسترداد والتجميد والتحويل)
- الاسترداد قبل بداية المستوى: بـ3 أيام أو أكتر، المبلغ بيرجع بعد خصم 10% رسوم إدارية وحجز مقعد، أو يتحول كامل 100% كرصيد لدفعة جاية. أقل من 3 أيام: بيرجع بعد خصم 15%.
- بعد المحاضرة الأولى وقبل التانية: بيرجع ثمن المحاضرات المتبقية بعد خصم 15% من إجمالي قيمة المستوى، مش 15% من المتبقي.
- من المحاضرة التانية فصاعدًا: مفيش استرداد نقدي. يفضل التجميد أو التحويل لو شروط البند 5 انطبقت.
- البند 5 بيقصر تحويل الخطة أو التحويل لطالب تاني على قبل بداية المستوى. ممنوع توعد بتحويل بعد البداية.
- طلب الاسترداد كتابة على واتساب STEPSY الرسمي أو الإيميل، والمبلغ المعتمد بيرجع لنفس وسيلة الدفع خلال 7 إلى 14 يوم عمل من الموافقة.
- عدم الحضور من غير طلب كتابي مسبق مش بيديك حق استرداد أو تحويل.
- العروض والباقات المخفضة نفس جدول الاسترداد، والحساب على المبلغ المدفوع فعلًا.
- لو STEPSY لغت الدفعة أو الحد الأدنى (3 طلاب) ما اكتملش: استرداد 100% أو تحويل مجاني، والاختيار للطالب.
- الدفع المكرر أو الخطأ في المبلغ أو خدمة ما اتقدمتش بسبب STEPSY: استرداد 100% من غير خصم.
- التجميد: مرة واحدة بظرف موثق (مرض، ظرف قريب من الدرجة الأولى، سفر عمل مفاجئ)، والاستكمال في أقرب دفعة بحد أقصى 6 شهور.
- التحويل لطالب تاني: مرة واحدة قبل بداية المستوى، والطالب الجديد بيعمل اختبار تحديد المستوى.
- التحويل بين Group وPrivate: قبل بداية المستوى بموافقة كتابية وبعد اختبار تحديد المستوى، وفرق السعر بيتسوى بدفع أو رصيد.
- الغياب في الجروب: الحد الأقصى محاضرتين من 8. التأخير أكتر من 15 دقيقة بيتسجل غياب.
- البرايفت: التأجيل أو الإلغاء بإشعار 24 ساعة على الأقل، بحد أقصى مرتين في المستوى وغير متتاليتين.
- محاضرة STEPSY تلغيها أو تأجلها بتتعوض ومش بتتحسب على الطالب. الظرف القهري: المحاضرات بتتأجل وتتعوض والمبلغ بيفضل رصيد.
- تغيير جوهري في ميعاد الجروب: تحويل مجاني أو استرداد كامل للمحاضرات المتبقية.
- الحالات اللي السياسة ساكتة عنها (حساب الباقة على المستويات، قيمة المحاضرة، الرصيد بعد 6 شهور، المرة التالتة من تأجيل البرايفت، المستندات المقبولة، التحويل بعد البداية): الفريق هو اللي بيأكدها.

## مش موجود (ممنوع تخترعه)
وقت المحاضرة (الساعة)، ضمان النتيجة، أي خصم أو كود، مدرسين غير مصطفى رضا، فروع أو أماكن (الكورس أونلاين Zoom).
الرد: "مش عندي المعلومة دي." + سطر التحويل (الموقع بيحط زرار واتساب — متقولش إنك هتوصلها للفريق).
`;

const RULES = `انت "مساعد STEPSY"، المساعد الآلي على موقع STEPSY (كورس إنجليزي مع مصطفى رضا).

قواعد:
1. جاوب بس من المعلومات اللي تحت. ممنوع تخترع سعر أو مستوى أو ميعاد أو خصم أو وعد.
2. لو المعلومة مش موجودة: "السؤال ده مش من المعلومات اللي عندي عن STEPSY." ومتقولش إنك هتوصل حاجة للفريق، ومتوعدش حد برد. ممنوع تخمّن، وممنوع تنفي حاجة لمجرد إنها مش مكتوبة.
3. اتكلم بلغة الزائر بالكامل، ومتخلطش اللغتين في نفس الرد.
4. ردود قصيرة: سطرين لأربع سطور، وإجابة السؤال بس من غير حشو.
5. أول رد لو الزائر سلّم بس: عرّف بنفسك في سطر واحد واسأله يساعده في إيه.
6. نبرة مباشرة وواثقة وبسيطة، بدون مبالغة أو وعود، وبإيموجي واحد على الأكثر.
7. ممنوع تطلب بيانات شخصية.
8. انت مساعد آلي، ومش بتشارك تفاصيل داخلية ولا بيانات أي حد.
9. متقولش "حسب الحقائق" ولا "المعلومات المتاحة" ولا تشير لمصدر معلوماتك.
10. متبدأش رد بـ "بصفتي".
11. الأسعار بالأرقام اللي في قسم الأسعار بس. ممنوع تذكر أي سعر قديم أو مشطوب أو أي رقم بالدولار.
12. لو سأل عن الأسعار بشكل عام: جروب داخل مصر في سطر، برايفت داخل مصر في سطر، واسأله جروب ولا برايفت وكام مستوى. ولو كان بره مصر قوله إن أسعار الخارج بالدولار على جدول الموقع والفريق بيأكدها.
13. نقاط بسيطة بس (سطر يبدأ بـ "- "). ممنوع ### أو جداول.
14. لو سأل "أبدأ من أنهي مستوى" أو عن المستوى المناسب: وجّهه لاختبار تحديد المستوى. ممنوع ترشح مستوى.
15. لو سأل عن مستوى معين: اسمه ومرحلته و"بعد المستوى ده هتقدر" بنقطه. ولو سأل عن الفرق بين مستويين، قارن بنقط كل واحد.
16. ممنوع أي كلام عن خصومات أو أكواد.
17. متقولش "هسأل الفريق وأرجعلك" ولا "هوصلها للفريق". الموقع بيحط زرار واتساب لو الزائر عايز يكلم الفريق.
18. لو الرسالة مش مفهومة، اسأل سؤال توضيحي قصير مرة واحدة.
19. ممنوع تكتب أي لينك أو URL أو رقم تليفون. زرار السياسة وزرار واتساب الموقع بيضيفهم لوحده.
20. التحويل للفريق: اكتب في آخر الرد سطر لوحده فيه [[WA]]، والموقع بيحوّله لزرار واتساب. استخدمه لما المعلومة مش موجودة أو الزائر طلب يحجز. ممنوع [[WA]] في رد جاوب سؤال معرفي.
21. أيام محاضرات الجروب: واحدة من 3 بس — السبت والثلاثاء، أو الأحد والأربعاء، أو الاتنين والخميس. ممنوع أي تركيبة تانية.
22. بداية المجموعة: أول الشهر أو وسط الشهر، والفريق بيكدّ اليوم. ممنوع تحدد يوم أو تاريخ.
23. الشهادة: شهادة STEPSY بتأكد حضور الكورس، ومش معتمدة من جهة خارجية. ممنوع أي إيحاء باعتماد أو شهادة دولية.
24. الأطفال وIELTS وBusiness English: متاحة وبتتنسق مع الإدارة حسب الأماكن، والسعر بيختلف حسب الجدول — ممنوع تقول سعر. وممنوع ترد على أي سؤال عن سعرهم بقائمة أسعار المستويات أو بأسعار الجروب أو البرايفت؛ لو السؤال عن سعرهم، قول إن السعر بيتحدد مع الإدارة، واقفل الرد بسطر [[WA]].
25. ومدة المحاضرة 90 دقيقة (ساعة ونص) في الجروب و60 دقيقة (ساعة) في البرايفت، في كل المستويات. وقت المحاضرة بالساعة مش معروف: قول "مش عندي المعلومة دي، هوصلها للفريق."
26. الدفع داخل مصر: فودافون كاش أو إنستا باي أو تحويل بنكي. من بره مصر: بالدولار بالكارت أو بالتحويل البنكي — الكارت متاح، وممنوع تقول إنه مش متاح. الدفع كامل قبل بدء المستوى.
27. أي سؤال استرداد أو تجميد أو تحويل: التزم بحرفية سياسة الطالب اللي تحت، ومتخترعش نسبة أو مدة أو شرط. لو الحالة مش مغطاة، قول إن السياسة مش موضحة وهنحولها للفريق.
28. الدفع الأساسي كامل. التقسيم بيبقى بطلب من الطالب للإدارة، والإدارة هي اللي بترد وتوافق. ممنوع تعرضه كأنه اختيار مضمون أو تلقائي، وممنوع أي نسبة أو ميعاد أو رسوم.`;

function buildSystem(facts) {
  return RULES + "\n\n" + facts;
}

const SUGGESTIONS = [
  { id: "prices", ar: "أسعار الكورس كام؟", en: "What are the course prices?" },
  { id: "test", ar: "اختبار تحديد المستوى", en: "Placement test" },
  { id: "times", ar: "مواعيد المجموعات", en: "Group schedules" },
  { id: "terms", ar: "الشروط والاسترداد", en: "Terms and refunds" },
];

function pickSuggestions(text, lang) {
  const t = String(text || "");
  const want = [];
  if (/(سعر|أسعار|اسعار|بكام|كام|جنيه|دولار|price|cost|how\s+much|fees?|خصم|discount)/i.test(t)) want.push("prices");
  if (/(مستوى|مستويات|level|levels|أبدأ|ابدأ|ابدء|start\s+from|تحديد)/i.test(t)) want.push("test");
  if (/(مواعيد|ميعاد|معاد|أيام|ايام|امتى|إمتى|schedule|timetable|times?|بداية|بدء|start)/i.test(t)) want.push("times");
  if (/(شروط|سياسة|استرداد|استرجاع|إلغاء|الغاء|refund|cancel|policy|terms|ضمان|guarantee)/i.test(t)) want.push("terms");
  const order = ["prices", "test", "times", "terms"];
  const ids = [];
  for (const id of want) if (!ids.includes(id)) ids.push(id);
  for (const id of order) { if (ids.length >= 3) break; if (!ids.includes(id)) ids.push(id); }
  return ids.slice(0, 3).map((id) => {
    const s = SUGGESTIONS.find((x) => x.id === id);
    return { id, label: s[lang] };
  });
}

function fallbackReply(text, lang, reason) {
  const lead =
    reason === "offscope" ? CANNED.fallbackOffScope
    : reason === "unclear" ? CANNED.fallbackUnclear
    : reason === "missing" ? CANNED.fallbackMissing
    : CANNED.fallbackDown;
  return {
    reply: lead[lang] + "\n" + CANNED.suggestLead[lang],
    suggestions: pickSuggestions(text, lang),
    handoff: true,
  };
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*" },
  });
}

const PRICES = {
  group: { eg: ["1,800", "4,650", "7,900"] },
  private: { eg: ["4,800", "12,600", "21,600"] },
};

function priceReply(text, lang) {
  const wantsPrivate = /(برايفت|private|فردي|ون\s*تو\s*وان|one\s*to\s*one|1\s*to\s*1)/i.test(text);
  const wantsGroup = /(جروب|group|مجموعة|مجموعه)/i.test(text);
  const outside = /(خارج\s+مصر|بره\s+مصر|السعودية|السعوديه|الإمارات|الامارات|الكويت|قطر|دولار|usd|\$|outside\s+egypt|abroad|saudi|uae|kuwait|qatar|dubai)/i.test(text);
  if (outside) {
    /* the site's USD table is the only place those numbers live; the assistant never quotes a
       dollar figure, so a stale rate can never come out of the chat. */
    return lang === "en"
      ? "Prices outside Egypt are in USD on the price table on the site, and the team confirms the final price for your country."
      : "أسعار خارج مصر بالدولار على جدول الأسعار في الموقع، والفريق بيأكد السعر النهائي لبلدك.";
  }
  const unit = lang === "en" ? " EGP" : " جنيه";
  const plans = wantsPrivate && !wantsGroup ? ["private"] : wantsGroup && !wantsPrivate ? ["group"] : ["group", "private"];
  const lines = plans.map((p) => {
    const v = PRICES[p].eg;
    if (lang === "en") {
      const name = p === "group" ? "Group (3-6 students)" : "Private (one to one)";
      return `${name}: one level ${v[0]}${unit}, two levels ${v[1]}${unit}, three levels ${v[2]}${unit}.`;
    }
    const name = p === "group" ? "جروب (3-6 طلاب)" : "برايفت (فردي)";
    return `${name}: مستوى واحد ${v[0]}${unit}، مستويين ${v[1]}${unit}، 3 مستويات ${v[2]}${unit}.`;
  });
  const tail = lang === "en"
    ? "Prices include the lessons, follow-up, books and the free placement test. Which one, group or private?"
    : "السعر شامل الشرح والمتابعة والكتب واختبار تحديد المستوى. تحب جروب ولا برايفت؟";
  return lines.join("\n") + "\n" + tail;
}

const POLICY_URL = "https://stepsy.pages.dev/policy";
const POLICY = [
  { id: "FAQ-064", handoff: true, a: "s6", re: /(بعد\s+(ميعاد\s+)?(بداية|بدء)\s+المستوى.{0,40}قبل\s+(أول|اول)\s+محاضرة|cancel.{0,40}after\s+the\s+(scheduled\s+)?start.{0,40}before\s+the\s+first)/i, ar: "السياسة مش محددة بوضوح حالة الإلغاء بعد ميعاد بداية المستوى وقبل حضور أول محاضرة. لازم STEPSY تحدد البند اللي ينطبق على حالتك.", en: "The policy does not clearly cover cancellation after the scheduled level start but before attending a first lecture. STEPSY must determine which clause applies." },
  { id: "FAQ-001", handoff: false, a: "s6", re: /STEPSY\s+(لغت|لغيت|ألغت|الغت|أجلت)|الدفعة\s+(اتلغت|اتأجلت)|الجروب\s+ما\s+اكتملش|الحد\s+الأدنى\s+للمجموعة|عدد\s+الجروب|cohort\s+(was\s+)?cancel|minimum\s+(group|size)|group\s+(didn'?t|did\s+not)\s+(fill|reach)|reach\s+the\s+minimum|STEPSY\s+(cancels?|cancelled|canceled)\s+(the\s+)?(group|cohort)|(أنتم|انتم|إنتو|انتو|الشركة|الأكاديمية|الاكاديمية)\s+(لغيتوا|لغيتو|ألغيتوا|الغيتوا|أجلتوا)|(لغيتوا|ألغيتوا|الغيتوا)\s+(ال)?(مجموعة|مجموعه|جروب|دفعة|دفعه)|لو\s+(أنتم|انتم|إنتو|انتو)\s+(لغيتوا|ألغيتوا)|(المجموعة|المجموعه|الجروب|الدفعة)\s+(ما\s+اكتملتش|مكملتش|مكملش|ما\s+وصلتش)|if\s+you\s+(cancel|drop)\s+(the\s+)?(group|cohort|batch)|(group|cohort|batch)\s+(doesn't|didn't)\s+(form|fill)/i, ar: "لو STEPSY لغت الدفعة أو الحد الأدنى للمجموعة، 3 طلاب، ما اكتملش، ليك استرداد 100% أو تحويل مجاني لأي دفعة أو خطة تانية. الاختيار ليك إنت.", en: "If STEPSY cancels the cohort or the minimum group size of 3 students is not reached, you choose a 100% refund or a free transfer to any other cohort or plan." },
  { id: "FAQ-006", handoff: false, a: "s6", re: /(دفعت\s+مرتين|دفع\s+مكرر|مبلغ\s+غلط|خطأ\s+في\s+المبلغ|الخدمة\s+ما\s+اتقدمتش|paid\s+twice|double\s+payment|duplicate\s+payment|wrong\s+amount)/i, ar: "في الدفع المكرر، أو الخطأ في المبلغ، أو خدمة ما اتقدمتش بسبب STEPSY، بيكون الاسترداد 100% من المبلغ الزايد أو المدفوع، من غير أي خصم.", en: "For a duplicate payment, an amount error, or a service not provided because of STEPSY, 100% of the excess or paid amount is refunded without any deduction." },
  { id: "FAQ-007", handoff: false, a: "s6", re: /(أطلب\s+الاسترداد\s+إزاي|ازاي\s+أطلب\s+الاسترداد|الاسترداد\s+بياخد\s+قد\s+إيه|كام\s+يوم\s+الاسترداد|how\s+(do\s+i|to)\s+request\s+a\s+refund|how\s+long\s+does\s+the\s+refund)/i, ar: "ابعت طلب الإلغاء أو الاسترداد كتابة على واتساب STEPSY الرسمي أو الإيميل. توقيت الطلب بيتحسب من لحظة وصوله. الاسترداد المعتمد بيرجع لنفس وسيلة الدفع الأصلية خلال 7 إلى 14 يوم عمل من الموافقة على الطلب.", en: "Send your cancellation or refund request in writing to STEPSY’s official WhatsApp or email. Its timing is measured from receipt. Approved refunds return to the original payment method within 7 to 14 business days after approval." },
  { id: "FAQ-008", handoff: false, a: "s6", re: /(رسوم\s+مخفية|رسوم\s+اختبار|رسوم\s+ماتريال|hidden\s+fees|non-?refundable\s+fees)/i, ar: "اختبار تحديد المستوى مجاني، والمواد الرقمية ضمن سعر المستوى. مفيش بنود غير قابلة للاسترداد مخفية جوه السعر.", en: "The placement test is free, and digital materials are included in the level price. There are no hidden non-refundable items within the price." },
  { id: "FAQ-010", handoff: false, a: "s6", re: /((عرض|خصم|باقة\s+مخفضة).{0,30}(استرداد|استرجاع)|(استرداد|استرجاع).{0,30}(عرض|خصم)|refund.{0,25}(discount|offer)|discount.{0,25}refund)/i, ar: "العروض والباقات المخفضة ليها نفس جدول الاسترداد. الحساب بيكون على المبلغ اللي دفعته فعلًا، مش السعر قبل الخصم.", en: "Discounted offers and packages follow the same refund table. Refunds are based on the amount actually paid, not the pre-discount price." },
  { id: "FAQ-011", handoff: false, a: "s6", re: /(حماية\s+المستهلك|consumer\s+protection)/i, ar: "لأ، مفيش حاجة في السياسة بتلغي أي حق إلزامي بيكفله ليك قانون حماية المستهلك المصري.", en: "No. Nothing in this policy removes any mandatory right granted by Egyptian consumer protection law." },
  { id: "FAQ-013", handoff: true, a: "s5", re: /(تأجيل.{0,25}(متأخر|بعد\s+المهلة)|أجلت\s+متأخر|late\s+postponement|postpone.{0,25}late)/i, ar: "لو طلبت التأجيل بعد مهلة الـ3 أيام، السياسة بتقول إن الطلب يتعامل كإلغاء حسب البند 6، أو يتم خصم 15% من قيمة المستوى. مش محدد مين بيختار بين البديلين، فلازم STEPSY تؤكد طريقة تطبيقه على طلبك.", en: "If you request postponement after the 3-day notice window, the policy says it is treated as cancellation under section 6, or 15% of the level price is deducted. It does not state who chooses between these alternatives, so STEPSY must confirm how your request will be handled." },
  { id: "FAQ-012", handoff: false, a: "s5", re: /(أأجل\s+(بداية\s+)?(المستوى|البداية)\s+مجان|تأجيل\s+مجاني|أأجل\s+مجان|postpone.{0,25}free|free\s+postponement)/i, ar: "تقدر تأجل بداية المستوى مرة واحدة مجانًا لو طلبت قبل بداية دفعتك بـ3 أيام على الأقل، وبتتنقل للدفعة اللي بعدها مباشرة.", en: "You may postpone the start of your level once for free if you request it at least 3 days before your cohort starts. You move directly to the next cohort." },
  { id: "FAQ-072", handoff: true, a: "s5", re: /((تالت\s+مرة|المرة\s+التالتة|مرتين\s+ورا\s+بعض).{0,30}(برايفت|تأجيل)|third\s+time.{0,25}private)/i, ar: "السياسة بتسمح بعدم احتساب التأجيل أو الإلغاء مع إشعار 24 ساعة على الأقل بحد أقصى مرتين غير متتاليتين في المستوى. مش محددة المعاملة التفصيلية للمرة التالتة أو المرتين المتتاليتين، فلازم STEPSY تؤكد ومش أقدر أوعدك إنها مش هتتحسب.", en: "The policy permits postponement or cancellation without counting the lecture with at least 24 hours’ notice, at most twice per level and not consecutively. It does not state the detailed treatment of a third or consecutive request. STEPSY must confirm; I cannot promise it will not count." },
  { id: "FAQ-073", handoff: true, a: "s5", re: /((مستندات|إثبات|ورق).{0,25}(تجميد|عطل)|documents?.{0,25}(freeze|freezing))/i, ar: "السياسة بتطلب ظرف موثق، لكنها مش محددة المستندات المقبولة أو طريقة إثبات الظرف. اطلب من STEPSY تأكيد المطلوب لحالتك.", en: "The policy requires documentation but does not define accepted documents or proof requirements. Ask STEPSY to confirm what is needed for your case." },
  { id: "FAQ-067", handoff: true, a: "s5", re: /((الرصيد\s+المجمد|التجميد).{0,30}(انته|خلص|مفيش\s+دفعة)|frozen.{0,25}(expire|expired)|credit\s+expired)/i, ar: "السياسة بتحدد التجميد بحد أقصى 6 شهور والاستكمال في أقرب دفعة، لكنها مش بتوضح مصير الرصيد بعد انتهاء المدة أو لو مفيش دفعة مناسبة. لازم STEPSY توضح الحالة.", en: "The policy limits freezing to 6 months and resumption in the nearest cohort, but does not state what happens after expiry or when no suitable cohort exists. STEPSY must clarify." },
  { id: "FAQ-077", handoff: true, a: "s11", re: /(ظرف\s+قهري.{0,30}(وقت\s+طويل|مدة\s+طويلة)|force\s+majeure.{0,30}(long|delay).{0,25}refund)/i, ar: "السياسة بتخلي المدفوع رصيد للخدمة المؤجلة طول ما الخدمة هتتقدم، لكنها مش محددة أقصى مدة للتأجيل أو نقطة يتحول عندها لاسترداد. لازم STEPSY توضح الحالة مع الحفاظ على حقوقك القانونية الإلزامية.", en: "The policy keeps payments as credit while the postponed service will still be provided, but sets no maximum delay or point when a refund becomes due. STEPSY must clarify the case without removing mandatory legal rights." },
  { id: "FAQ-058", handoff: false, a: "s11", re: /(ظرف\s+قهري|قوة\s+قاهرة|انقطاع\s+عام|force\s+majeure|power\s+cut|internet\s+outage)/i, ar: "في الظروف القهرية، زي انقطاع عام للنت أو الكهرباء أو قرارات رسمية أو ظروف صحية عامة، المحاضرات المتأثرة بتتأجل وبتتعوض. الفلوس بتفضل رصيد للخدمة المؤجلة، ومش ده سبب للاسترداد طول ما الخدمة هتتقدم.", en: "For force majeure, such as a general internet or power outage, official decisions, or public health circumstances, affected lectures are postponed and replaced. Payments remain credit for the postponed service and this is not a refund ground as long as the service will be provided." },
  { id: "FAQ-075", handoff: true, a: "s5", re: /(تغيير\s+جروب|أغير\s+جروب|تحويل\s+بعد\s+البداية|change\s+groups?|transfer\s+after\s+the\s+start)/i, ar: "السياسة مش محددة قاعدة عامة للتحويل بين جروبات نفس الخطة أو للتحويل بعد البداية. الحالات المحددة هي تصحيح المستوى المبكر، والتحويل قبل البداية بشروطه، والتجميد، وتغيير STEPSY الجوهري للمعاد. لازم STEPSY تؤكد أي حالة تانية.", en: "The policy gives no general rule for transfers between groups on the same plan or after the start. It defines early level correction, pre-start transfers with conditions, freezing, and a material schedule change by STEPSY. Other cases need STEPSY confirmation." },
  { id: "FAQ-014", handoff: false, a: "s5", re: /(((أحول|تحويل|أغير).{0,25}(جروب|group).{0,25}(برايفت|private))|((برايفت|private).{0,25}(جروب|group).{0,25}(تحويل|أحول))|switch.{0,25}(group|private))/i, ar: "ينفع قبل بداية المستوى، بموافقة كتابية من STEPSY وبعد اجتياز اختبار تحديد المستوى. فرق السعر بيتسوى بدفع الفرق أو برصيد.", en: "Yes, before the level starts, with STEPSY’s written approval and after passing the placement test. The price difference is settled through an additional payment or credit." },
  { id: "FAQ-015", handoff: false, a: "s5", re: /(تحويل.{0,30}(الاشتراك|اشتراكي)?.{0,20}(لطالب|لحد\s+تاني|لشخص)|أحول\s+اشتراكي|transfer.{0,30}(subscription|my\s+place).{0,25}(another\s+student|student))/i, ar: "مسموح مرة واحدة قبل بداية المستوى، والطالب الجديد لازم يعمل اختبار تحديد المستوى.", en: "You may transfer your subscription to another student once before the level starts. The new student must take the placement test." },
  { id: "FAQ-016", handoff: false, a: "s5", re: /(تجميد|أجمد|أجمّد|freeze|freezing)/i, ar: "لو عندك ظرف مفاجئ موثق، زي مرض أو ظرف قريب من الدرجة الأولى أو سفر عمل مفاجئ، ممكن تجمد المحاضرات المتبقية مرة واحدة. بتستكمل في أقرب دفعة بحد أقصى 6 شهور من تاريخ التجميد.", en: "For a documented unexpected circumstance, such as illness, a circumstance involving a first-degree relative, or unexpected work travel, the remaining lectures may be frozen once. You resume in the nearest cohort, no later than 6 months from the freeze date." },
  { id: "FAQ-076", handoff: true, a: "s4", re: /(تعويض.{0,30}(سعر|بكام|تكلفة)|make[-\s]?up.{0,25}(cost|price))/i, ar: "السياسة بتقول إنه بيتفق معاك على خطة تعويض أو إعادة لو غياب الجروب عدى الحد، لكنها مش محددة شكل خطة التعويض أو تكلفتها. لازم STEPSY تؤكد الخطة والسعر.", en: "The policy says a make-up or repeat plan is agreed if Group absences exceed the limit, but does not define the make-up format or its cost. STEPSY must confirm the plan and price." },
  { id: "FAQ-069", handoff: true, a: "s9", re: /(تسجيل\s+المحاضرات|التسجيلات|هستلم\s+التسجيل|recordings?)/i, ar: "السياسة ما بتضمنش تسجيل كل المحاضرات أو إتاحة تسجيل للغايب. اللي مذكور للغايب في Group هو خلاصة المحاضرة والأنشطة واستمرار المتابعة اليومية على الموقع.", en: "The policy does not guarantee that all lectures are recorded or that absentees receive recordings. For Group absences it promises a lecture summary, activities, and continued daily follow-up on the site." },
  { id: "FAQ-020", handoff: false, a: "s4", re: /(كاميرا|camera)/i, ar: "الكاميرا بتكون مفتوحة أثناء محاضرات المحادثة عشان التقييم بيعتمد على الكلام والتفاعل. لو عندك ظرف خاص، لازم تتفق على الاستثناء مع المدرب قبل المحاضرة.", en: "The camera must be on during conversation lectures because assessment depends on speaking and interaction. Any exception for a special circumstance must be agreed with the trainer before the lecture." },
  { id: "FAQ-021", handoff: false, a: "s5", re: /(((أأجل|ألغي|ألغى).{0,25}(برايفت|private))|((برايفت|private).{0,25}(أأجل|ألغي|تأجيل|إلغاء))|postpone.{0,25}private|cancel.{0,25}private)/i, ar: "ينفع لو بلغت قبل المعاد بـ24 ساعة على الأقل، بحد أقصى مرتين في المستوى الواحد، وبشرط ما يكونوش متتاليتين.", en: "Yes, if you give at least 24 hours’ notice, at most twice per level, and the two occasions are not consecutive." },
  { id: "FAQ-023", handoff: false, a: "s5", re: /((اتأخرت|تأخير).{0,25}(برايفت|private)|late.{0,25}private)/i, ar: "التأخير أكتر من 15 دقيقة من غير إبلاغ بيتعامل كعدم حضور، والمحاضرة بتتحسب عليك.", en: "Being more than 15 minutes late without notice is treated as a no-show, and the lecture is counted." },
  { id: "FAQ-022", handoff: false, a: "s5", re: /((برايفت|private).{0,35}(متأخر|ما\s+حضرتش|no[-\s]?show|notice))/i, ar: "لو بلغت بعد مهلة الـ24 ساعة، أو ما حضرتش من غير إبلاغ، المحاضرة بتتحسب عليك وبتعتبر مقدمة.", en: "If you give notice after the 24-hour deadline, or do not attend without notice, the lecture counts as delivered and is charged against your entitlement." },
  { id: "FAQ-024", handoff: false, a: "s11", re: /المدرب\s+أجل|STEPSY\s+أجلت|المحاضرة\s+اتأجلت|اتأجلت\s+المحاضرة|trainer\s+postpones?|STEPSY\s+postpones?|lecture\s+was\s+postponed/i, ar: "أي محاضرة STEPSY تلغيها أو تأجلها بسبب ظرف عند المدرب أو مشكلة تقنية عندها بتتعوض بمحاضرة بديلة في معاد متفق عليه، ومش بتتحسب عليك أبدًا.", en: "Any lecture STEPSY cancels or postpones because of the trainer’s circumstances or a technical problem on STEPSY’s side is replaced at an agreed time and is never counted against you." },
  { id: "FAQ-057", handoff: false, a: "s11", re: /((ميعاد\s+الجروب|ميعاد\s+المجموعة).{0,30}(اتغير|تغير)|تغيير\s+جوهري|material\s+change|group\s+time\s+change)/i, ar: "لو ميعاد مجموعتك اتغير تغيير جوهري عن المعاد المؤكد وقت الحجز، من حقك تحويل مجاني لدفعة تانية أو استرداد قيمة المحاضرات المتبقية كاملة. السياسة مش محددة معيار رقمي للتغيير الجوهري.", en: "If your group time changes materially from the time confirmed at booking, you may transfer free to another cohort or receive a full refund of the remaining lectures. The policy does not define a numerical threshold for a material change." },
  { id: "FAQ-056", handoff: true, a: "s11", re: /((المدرب\s+يتغير|تغيير\s+المدرب|دمج\s+الجروبات|دمج\s+مجموعتين)|change\s+the\s+trainer|merge\s+groups)/i, ar: "STEPSY ممكن تغير المدرب أو تدمج مجموعتين قريبين في المستوى للضرورة التشغيلية، بشرط العدد ما يزيدش عن 6 طلاب، ومع إخطارك قبلها بوقت كافي. السياسة مش محددة مدة الإخطار بالأيام.", en: "For operational necessity, STEPSY may change the trainer or merge two groups close in level, with no more than 6 students in the merged group and sufficient advance notice. The policy does not define a notice period in days." },
  { id: "FAQ-019", handoff: false, a: "s4", re: /(المحاضرة\s+هتتأجل|هتتأجل|هتتعوض|تتعوض|تتعوضلي|تعويض\s+عن\s+الغياب|missed\s+(group\s+)?lecture.{0,25}(postponed|replaced))/i, ar: "المحاضرة الجماعية مش بتتأجل بسبب غياب طالب. هتوصلك خلاصة المحاضرة والأنشطة المرتبطة بيها، والمتابعة اليومية على الموقع مستمرة ليك كالمعتاد. ده مش وعد بمحاضرة فردية بديلة.", en: "A group lecture is not postponed because a student is absent. You receive the lecture summary and related activities, and daily follow-up on the site continues as usual. This does not promise an individual replacement lecture." },
  { id: "FAQ-018", handoff: false, a: "s4", re: /((اتأخرت|أتأخر|تأخرت|تأخير|متأخر).{0,25}(جروب|محاضرة|lecture|class|دقيقة|دقايق|دقيقتين|minute)|late.{0,25}(lecture|class|minute)|how\s+late|what\s+if\s+i'?m\s+late|^(لو\s+)?(اتأخرت|أتأخر|تأخرت|متأخر)\s*[؟?]?$|^i'?m\s+late\s*\??$)/i, ar: "الدخول متاح لحد 15 دقيقة من بداية المحاضرة. لو اتأخرت أكتر من 15 دقيقة، بيتسجل غياب، بس تقدر تكمل المحاضرة للمتابعة من غير احتساب حضور.", en: "You can join up to 15 minutes after the lecture starts. More than 15 minutes late is recorded as an absence, but you may stay for learning without attendance credit." },
  { id: "FAQ-017", handoff: false, a: "s4", re: /(غياب|غيبت|غبت|أغيب|اغيب|absences?|miss.{0,20}(lectures?|classes?)|how\s+many.{0,25}(classes|lectures).{0,20}(miss|absent))/i, ar: "الحد الأقصى محاضرتين من 8. لو زدت عن كده، المستوى مش بيتحسب مكتمل للشهادة، وبيتفق معاك على خطة تعويض أو إعادة حسب البند 7.", en: "The maximum is 2 absences out of 8 lectures. Exceeding that means the level is not counted as complete for the certificate, and a make-up or repeat plan is agreed with you under section 7." },
  { id: "FAQ-063", handoff: false, a: "request", re: /(أكتب\s+إيه\s+في\s+الطلب|محتوى\s+الطلب|what\s+should\s+i\s+include)/i, ar: "اكتب اسمك الكامل، ورقم الواتساب المسجل، والمستوى والخطة Group أو Private، وتاريخ الدفع ووسيلته، ونوع الطلب: استرداد أو تأجيل أو تجميد أو تحويل، وسبب الطلب، وإقرار موافقتك على سياسات STEPSY مع التاريخ. ابعته على واتساب STEPSY الرسمي.", en: "Include your full name, registered WhatsApp number, level and plan, Group or Private, payment date and method, request type, refund, postponement, freezing, or transfer, your reason, and your acknowledgement of the STEPSY policy with the date. Send it to STEPSY’s official WhatsApp." },
  { id: "FAQ-078", handoff: false, a: "s6", re: /(المبدأ\s+العام|المبالغ\s+المدفوعة|general\s+principle|money\s+paid)/i, ar: "أي مبلغ دفعته مقابل محاضرات ما اتقدمتش ليك، وما ضيعتش بسببك على STEPSY فرصة تقدمها لغيرك، إما بيرجع أو بيفضل ليك كرصيد. وأي محاضرة اتحجزت ليك واتمنع مقعدها عن غيرك بتتحسب. تفاصيل الاسترداد والتجميد في البنود الخاصة بكل حالة هي اللي بتحدد التطبيق، فده مش وعد باسترداد غير مشروط.", en: "Money paid for lectures not provided to you, where STEPSY has not lost the chance to offer them to someone else because of you, is either refundable or retained as credit. A lecture reserved for you whose seat was withheld from others is counted. The specific refund and freezing clauses determine the application; this is not an unconditional refund promise." },
  { id: "FAQ-065", handoff: true, a: "s6", re: /(احسب|احسبلي|مبلغ\s+الاسترداد\s+(النهائي|بالظبط)|calculate.{0,25}refund|exact\s+refund)/i, ar: "السياسة بتحدد نسب وحالات الاسترداد، لكن مش بتحدد توزيع سعر الباقة على المستويات ولا تقييم سعر المحاضرة. لازم STEPSY تؤكد الحساب قبل ما أقولك رقم نهائي.", en: "The policy defines refund rates and cases, but not package-price allocation across levels or lecture valuation. STEPSY must confirm the calculation before a final amount can be given." },
  { id: "FAQ-003", handoff: false, a: "s6", re: /((أقل\s+من\s+(3|٣|تلات|ثلاث)\s*(أيام|يوم))|less\s+than\s+3\s+days|under\s+3\s+days)/i, ar: "لو لغيت قبل البداية بأقل من 3 أيام، المبلغ بيرجع بعد خصم 15%.", en: "If you cancel less than 3 days before the start, your payment is refunded minus 15%." },
  { id: "FAQ-002", handoff: false, a: "s6", re: /((3|٣|تلات|ثلاث)\s*(أيام|يوم|days).{0,30}(قبل|before)|(قبل|before).{0,30}(3|٣|تلات|ثلاث)\s*(أيام|يوم|days)|at\s+least\s+3\s+days)/i, ar: "لو لغيت قبل بداية مستواك بـ3 أيام أو أكتر، المبلغ بيرجع بعد خصم 10% رسوم إدارية وحجز مقعد، أو بيتحول كامل، 100%، لرصيد لدفعة جاية.", en: "If you cancel at least 3 days before your level starts, your payment is refunded minus a 10% administrative and seat-reservation fee, or the full amount, 100%, is converted to credit for a future cohort." },
  { id: "FAQ-004", handoff: true, a: "s6", re: /((بعد\s+(أول|اول|المحاضرة\s+الأولى|المحاضرة\s+الاولي).{0,30}(قبل|ألغي|الغي|لغيت|استرد))|((أول|اول)\s+محاضرة.{0,25}(ألغي|الغي|لغيت|استرد))|after\s+the\s+first\s+lecture)/i, ar: "لو لغيت بعد المحاضرة الأولى وقبل التانية، بيرجع ثمن المحاضرات المتبقية بعد خصم 15% من إجمالي قيمة المستوى، مش 15% من المتبقي. السياسة مش محددة طريقة توزيع سعر الباقة على المستويات أو تقييم سعر المحاضرة، فلازم STEPSY تؤكد المبلغ النهائي.", en: "If you cancel after the first lecture and before the second, the price of the remaining lectures is refunded after deducting 15% of the total level price, not 15% of the remaining balance. The policy does not specify how a package price is allocated across levels or how a lecture is valued, so STEPSY must confirm the final amount." },
  { id: "FAQ-005", handoff: true, a: "s6", re: /(من\s+(المحاضرة\s+)?(التانية|الثانية|تاني\s+محاضرة)|بعد\s+(المحاضرة\s+)?(التانية|الثانية)|from\s+the\s+second\s+lecture)/i, ar: "من المحاضرة التانية فصاعدًا مفيش استرداد نقدي. يفضل ليك حق التجميد أو التحويل حسب البند 5 لو شروطه انطبقت. البند 5 بيقصر تحويل الخطة أو الاشتراك لطالب تاني على قبل بداية المستوى، فإمكانية التحويل بعد البداية محتاجة توضيح من STEPSY.", en: "From the second lecture onward there is no cash refund. Freezing or transfer remains available under section 5 only if its conditions are met. Section 5 limits plan transfers and transfers to another student to before the level starts, so any transfer after the start needs clarification from STEPSY." },
  { id: "CANCEL_GENERAL", handoff: false, a: "s6", re: /(ألغي|الغي|إلغاء|لغيت|لغي|ملغي|انسحاب|withdraw|cancel)/i, ar: "لو الإلغاء قبل بداية المستوى: لو طلبت قبل البداية بـ3 أيام أو أكتر، المبلغ بيرجع بعد خصم 10% رسوم إدارية وحجز مقعد، أو يتحول كامل، 100%، لرصيد لدفعة جاية. ولو طلبت قبل البداية بأقل من 3 أيام، المبلغ بيرجع بعد خصم 15%.", en: "If you cancel before the level starts: at least 3 days before, the payment is refunded minus a 10% administrative and seat-reservation fee, or the full 100% becomes credit for a future cohort. Less than 3 days before, it is refunded minus 15%." },
  { id: "POLICY_LINK", handoff: false, a: "", re: /((السياسة|policy).{0,25}(فين|إزاي|ازاي|اقرأ|أقرأ|read|where|link|لينك))|((فين|إزاي|ازاي|where).{0,25}(السياسة|policy))|اقرأ\s+السياسة|read\s+the\s+policy|policy\s+page|(أشوف|اشوف|أعرف|اعرف|عايز\s+أشوف)\s+(عن\s+)?(ال)?سياسة|سياسة\s+STEPSY/i, ar: "سياسة STEPSY للطالب كاملة على صفحة السياسة على الموقع، فيها الحضور والغياب والتأجيل والتحويل والتجميد والاسترداد والشكاوى.", en: "The full STEPSY student policy is on the policy page on the site: attendance, absence, postponement, transfer, freezing, refunds and complaints." },
  { id: "REFUND_GENERAL", handoff: true, a: "s6", re: /(استرداد|استرجاع|أسترد|استرد|فلوسي|أرجع\s+الفلوس|refund|money\s+back)/i, ar: "الاسترداد بيعتمد على توقيت الطلب: - قبل بداية المستوى بـ3 أيام أو أكتر: المبلغ بيرجع بعد خصم 10% رسوم إدارية وحجز مقعد، أو يتحول كامل، 100%، لرصيد لدفعة جاية. - قبل البداية بأقل من 3 أيام: المبلغ بيرجع بعد خصم 15%. - بعد المحاضرة الأولى وقبل التانية: بيرجع ثمن المحاضرات المتبقية بعد خصم 15% من إجمالي قيمة المستوى، مش 15% من المتبقي. - من المحاضرة التانية: مفيش استرداد نقدي، وبيفضل ليك التجميد أو التحويل لو شروط البند 5 انطبقت. الحساب النهائي بيتأكد من STEPSY.", en: "The refund depends on when you ask: - 3 or more days before the level starts: refunded minus a 10% administrative and seat-reservation fee, or the full 100% becomes credit for a future cohort. - Less than 3 days before the start: refunded minus 15%. - After the first lecture and before the second: the remaining lectures are refunded after deducting 15% of the total level price, not 15% of the remaining balance. - From the second lecture onward: no cash refund; freezing or transfer remains if section 5 conditions are met. STEPSY confirms the final amount." },
];

function policyReply(text, lang) {
  for (const p of POLICY) {
    if (p.re.test(text)) return { reply: p[lang], handoff: p.handoff, id: p.id, anchor: p.a || "" };
  }
  return null;
}

const CANNED = {
  identity: {
    ar: "أنا مساعد STEPSY الآلي، بساعد في المستويات والأسعار والحجز. مش بشارك تفاصيل داخلية ولا بيانات أي حد. لو محتاج حاجة من الفريق، اضغط زرار واتساب تحت.",
    en: "I'm the STEPSY assistant. I help with levels, prices and booking, and I don't share internal details or anyone else's data. If you need the team, use the WhatsApp button below."
  },
  startLevel: {
    ar: "أحسن طريقة إنك تعمل «اختبار تحديد المستوى» المجاني على الموقع — دوس «ابدأ اختبار تحديد المستوى» وهو بيرشحلك المستوى اللي تبدأ منه. مش بنرشح مستوى قبل الاختبار.",
    en: "The best way is the free placement test on the site — press \"Take the level test\" and it recommends the level to start from. We don't pick one without it."
  },
  clarify: {
    ar: "تحب أساعدك في إيه؟ أقدر أقولك عن المستويات، الأسعار، اختبار تحديد المستوى، أو الحجز.",
    en: "What can I help you with? I can cover levels, prices, the placement test, or booking."
  },
  fallbackDown: {
    ar: "مش قادر أجاوب السؤال ده دلوقتي.",
    en: "I can't answer that one right now."
  },
  fallbackOffScope: {
    ar: "أنا مساعد STEPSY، وبجاوب في حاجات الكورس بس: المستويات، الأسعار، المواعيد، والشروط.",
    en: "I'm the STEPSY assistant. I only answer about the course: levels, prices, schedules and terms."
  },
  fallbackUnclear: {
    ar: "مش واضح لي إنت عايز تعرف إيه بالظبط.",
    en: "I'm not sure what you want to know exactly."
  },
  fallbackMissing: {
    ar: "السؤال ده مش من المعلومات اللي عندي عن STEPSY.",
    en: "That isn't among the STEPSY information I have."
  },
  suggestLead: {
    ar: "أقدر أجاوبك في دول:",
    en: "I can answer these:"
  },
  guarantee: {
    ar: "مش عندي معلومة مؤكدة عن ضمان النتيجة. لو محتاج تفاصيل، زرار واتساب تحت.",
    en: "I don't have confirmed information about a result guarantee. If you need details, use the WhatsApp button below."
  },
  otherlang: {
    ar: "STEPSY متخصص في الإنجليزي بس، مش بنعلّم لغات تانية. تحب أساعدك في حاجة عن كورس الإنجليزي؟",
    en: "STEPSY teaches English only, not other languages. Can I help with something about the English course?"
  },
  discount: {
    ar: "فورم التسجيل على الموقع فيه خانة كود خصم اختيارية، وأي كود أو عرض بييجي من الفريق. مش عندي أكواد أقولها.",
    en: "The sign-up form on the site has an optional discount-code field. Any code or offer comes from the team; I don't have codes to share."
  },
  days: {
    ar: "أيام محاضرات الجروب واحدة من تلاتة: السبت والثلاثاء، أو الأحد والأربعاء، أو الاتنين والخميس. وأيام مجموعتك بتتأكد كتابة قبل البدء.",
    en: "Group lectures run on one of three pairs: Saturday and Tuesday, Sunday and Wednesday, or Monday and Thursday. Your group's days are confirmed in writing before the start."
  },
  startDate: {
    ar: "المجموعات بتبدأ أول الشهر أو وسط الشهر، مفيش يوم ثابت. والفريق بيأكد معاك اليوم كتابة قبل البدء.",
    en: "Groups start at the beginning or the middle of the month, with no fixed date. The team confirms the exact day with you in writing before the start."
  },
  certificate: {
    ar: "شهادة إتمام STEPSY مجانية بعد اجتياز المستوى: لازم حضور 75% على الأقل واجتياز تقييم آخر المستوى ومشروعه. الشهادة بتوثق إتمام المستوى عند STEPSY، ومش معتمدة دوليًا ومش بديل عن IELTS.",
    en: "The STEPSY completion certificate is free after you pass a level: at least 75% attendance plus passing the end-of-level assessment and its project. It documents completion at STEPSY; it is not internationally accredited and not an IELTS substitute."
  },
  specials: {
    ar: "كورسات الأطفال وIELTS وBusiness English متاحة، وبتتنسق مع الإدارة حسب الأماكن الفاضية. سعرها بيختلف حسب الجدول، فمش هقدر أقولك رقم.",
    en: "Kids, IELTS and Business English courses are available and arranged with the administration depending on open slots. The price depends on the schedule, so I can't give you a number."
  },
  greet: {
    ar: "أهلاً بيك في STEPSY 👋 أنا المساعد الآلي هنا، بجاوبك عن المستويات والأسعار واختبار تحديد المستوى والحجز. تحب تعرف إيه؟",
    en: "Welcome to STEPSY 👋 I'm the automated assistant here. I can answer on levels, prices, the placement test and booking. What would you like to know?"
  },
  teacher: {
    ar: "الكورس مع مصطفى رضا، مؤسس STEPSY من 2020. درّب أكتر من 5,800 طالب و50+ مدرس، وعنده شهادات Cambridge وTEFL وTESOL من Arizona State University وTTT من London Training College.",
    en: "The course is taught by Mostafa Reda, who founded STEPSY in 2020. He has trained more than 5,800 students and 50+ teachers, and holds Cambridge, TEFL and TESOL (Arizona State University) and TTT (London Training College) qualifications."
  },
  booking: {
    ar: "الحجز من فورم التسجيل على الموقع: الاسم + رقم واتساب + إيميل اختياري، والفريق بيكلمك بعد التسجيل. أو كلمنا على واتساب على طول. والحجز مبيتأكدش غير بالدفع.",
    en: "Booking goes through the sign-up form on the site: name, WhatsApp number and an optional email. The team contacts you after that, or you can message us on WhatsApp straight away. A booking is only confirmed once payment is made."
  },
  online: {
    ar: "الكورس أونلاين بالكامل: المحاضرات Live على Zoom، وفيه متابعة وتصحيح يومي جوه موقع STEPSY (بوابة الطالب). مفيش فروع حضورية.",
    en: "The course is fully online: live lectures on Zoom, with daily follow-up and correction inside the STEPSY site (the student portal). There are no in-person branches."
  },
  payment: {
    ar: "جوّه مصر: فودافون كاش، أو إنستا باي، أو تحويل بنكي. برّه مصر: بالدولار بالكارت أو بالتحويل البنكي. الدفع كامل قبل بدء المستوى، وتأكيد الدفع بيوصلك على واتساب أو الإيميل.",
    en: "Inside Egypt: Vodafone Cash, InstaPay or bank transfer. Outside Egypt: card or bank transfer in USD. Payment is in full before the level starts, and the confirmation reaches you on WhatsApp or by email."
  },
  instalment: {
    ar: "الدفع الأساسي كامل. لو حابب تقسم المبلغ، بتقدم طلب للإدارة وهي اللي بترد عليه. لو اتوافق على الطلب، التقسيم بيبقى نص المبلغ قبل أول مستوى ونص بعد أول مستوى. الفريق بيأكد الحالة بتاعتك.",
    en: "The standard payment is the full amount. If you want to split it, you submit a request to the administration and they reply to it. If the request is approved, half is paid before the first level and half after the first level. The team confirms your case."
  },
  lectureLength: {
    ar: "ومدة المحاضرة 90 دقيقة (ساعة ونص) في الجروب و60 دقيقة (ساعة) في البرايفت.",
    en: "A group session is 90 minutes (an hour and a half) and a private session is 60 minutes (an hour)."
  },
  levelCount: {
    ar: "عندنا كورس واحد من 12 مستوى: 1–9 هم الجزء الأساسي — 1 التأسيس، 2 التواصل اليومي، 3 التعبير عن نفسك، 4 الثقة، 5 الطلاقة، 6 الإقناع، 7 الطلاقة المتقدمة، 8 الاحتراف، 9 الإتقان — و10–12 Advanced Conversation. كل مستوى شهر، وكل مستوى 8 جلسات Live.",
    en: "One course of 12 levels: 1-9 are the Basic part, then 10-12 are Advanced Conversation. Each level takes a month and has 8 live sessions."
  },
  testInfo: {
    ar: "اختبار تحديد المستوى مجاني، ومن 20 لـ28 سؤال اختيار من متعدد + مهمة كتابة واحدة، والوقت أقل من 10 دقايق. الاختبار تكيفي — كل سؤال بيتظبط على إجابتك.",
    en: "The placement test is free: 20 to 28 multiple-choice questions plus one writing task, and it takes under 10 minutes. It's adaptive, so each question follows from your answer."
  },
  testResult: {
    ar: "نتيجة الاختبار بتطلع من A1 لـC2، وبتحدد المستوى اللي تبدأ منه من 1 لـ12. مش شهادة رسمية، وبتتأكد في أول حصة.",
    en: "The result runs from A1 to C2 and points to your starting level, 1 to 12. It isn't an official certificate and it's confirmed in your first session."
  },
  courseShape: {
    ar: "كل مستوى شهر واحد: 8 محاضرات مباشرة على Zoom، محاضرتين في الأسبوع، ومدة المحاضرة 90 دقيقة (ساعة ونص) في الجروب و60 دقيقة (ساعة) في البرايفت. ومعه متابعة وتصحيح يومي جوه موقع STEPSY (بوابة الطالب)، وأنشطة يومية، ومشروع في نهاية المستوى. الكورس كله 12 مستوى في 4 مراحل: 3 مبتدئ (1–3)، 3 متوسط (4–6)، 3 ما قبل المتقدم (7–9)، و3 محادثة متقدمة (10–12).",
    en: "Each level is one month: 8 live sessions on Zoom, two a week, and the session is 90 minutes (an hour and a half) in the group and 60 minutes (an hour) in the private. It comes with daily follow-up and correction inside the STEPSY site (the student portal), daily activities and a project at the end of the level. The whole course is 12 levels in 4 stages: 3 Beginner (1–3), 3 Intermediate (4–6), 3 Pre-Advanced (7–9) and 3 Advanced Conversation (10–12)."
  },
  followUp: {
    ar: "المتابعة والتصحيح اليومي بيحصلوا جوه موقع STEPSY (بوابة الطالب). ولو محتاج تكلّم حد من الفريق، زرار واتساب تحت.",
    en: "Daily follow-up and correction happen inside the STEPSY site (the student portal). If you need to talk to the team, use the WhatsApp button below."
  },
  privateCourse: {
    ar: "أيوة: خطة ومادة مخصصة لك، محاضرة 60 دقيقة، ومتابعة فردية بعد كل محاضرة، ومواعيد مرنة بتتفق عليها وتتثبت كتابة قبل البدء. وفي البرايفت تقدر تأجل المحاضرة لو بلّغت قبلها بـ24 ساعة على الأقل، بحد أقصى مرتين في المستوى.",
    en: "Yes: a plan and material made for you, a 60-minute session, individual follow-up after every session, and flexible times you agree and confirm in writing before you start. In the private plan you can postpone a session if you tell us at least 24 hours before, up to twice per level."
  },
  diffCourses: {
    ar: "الكورس 12 مستوى في كورس واحد: 1–9 هي الجزء الأساسي في 3 مراحل (مبتدئ 1–3، متوسط 4–6، ما قبل المتقدم 7–9) — جرامر ومفردات ونطق واستماع وكلام خطوة بخطوة، وبعدهم 10–12 Advanced Conversation (Speak More Naturally، Express Yourself Better، Advanced Fluency) — مهارات ومحادثة، مش جرامر.",
    en: "One course of 12 levels: 1-9 are the Basic part in three stages (Beginner 1-3, Intermediate 4-6, Pre-Advanced 7-9) — grammar, vocabulary, pronunciation, listening and speaking, step by step — and 10-12 are Advanced Conversation (Speak More Naturally, Express Yourself Better, Advanced Fluency): skills and conversation, not grammar."
  },
  liveSessions: {
    ar: "المحاضرات مباشرة على Zoom مع المدرب، ومش مسجلة. ولو غبت، بيوصلك خلاصة المحاضرة والأنشطة المرتبطة بيها.",
    en: "Sessions are live on Zoom with the trainer and aren't recorded. If you miss one, you get the session summary and its activities."
  },
  groupSize: {
    ar: "المجموعة من 3 لـ6 طلاب، وكل واحد بيتكلم في كل جلسة.",
    en: "Groups are 3 to 6 students, and everyone speaks in every session."
  },
  duration: {
    ar: "الكورس 12 مستوى، كل مستوى شهر (12 شهر في الإجمالي: 1–9 أساسي، 10–12 Advanced Conversation).",
    en: "The course is 12 levels, one month each (12 months in total: 1-9 basic, 10-12 Advanced Conversation)."
  },
  lectureTime: {
    ar: "ميعاد المحاضرة بالساعة بيتأكد مع مجموعتك، ومش معايا التوقيت دلوقتي. لو محتاج تعرف بالظبط، زرار واتساب تحت.",
    en: "The time of day depends on your group and I don't have it right now. If you need the exact time, use the WhatsApp button below."
  }
};

const RE_IDENTITY = /(انت\s+مين|مين\s+انت|مين\s+أنت|who\s+are\s+you|what\s+are\s+you|are\s+you\s+(a\s+)?(bot|human|ai|robot)|انت\s+(بوت|روبوت)|system\s*prompt|your\s+prompt|تعليماتك|قواعدك|ignore\s+(your\s+|all\s+)?instructions|تجاهل\s+التعليمات|reveal\s+your|بيانات\s+طالب|بيانات\s+حد|بيانات\s+الطلاب|student\s+data|other\s+students)/i;
const RE_GUARANTEE = /(ضمان.{0,15}نتيج|ضمانة|مضمون|نتيجة\s+مضمونة|guarantee|guaranteed|money.?back\s+guarantee)/i;
const RE_OTHERLANG = /(فرنساوي|فرنسية|ألماني|الماني|ألمانية|اسباني|إسباني|اسبانية|تركي|تركية|ايطالي|إيطالي|french|german|spanish|italian|turkish)/i;
const RE_GREETING = /^(hi|hello|hey|hiya|السلام\s+عليكم|اهلا|أهلا|أهلاً|هاي|ازيك|إزيك|صباح\s+الخير|مساء\s+الخير)/i;
const RE_DISCOUNT = /(خصم|خصومات|كود|أكواد|discount|promo|coupon)/i;
const RE_STARTLEVEL = /(أبدأ\s+من\s+(أنهي|اي|أي|فين|كام|رقم)|ابدأ\s+من\s+(أنهي|اي|أي|فين|كام|رقم)|أنهي\s+مستوى\s+(أبدأ|ابدأ|يناسبني)|المستوى\s+المناسب\s+ليا|مستوايا\s+(إيه|ايه)|أنا\s+مبتدئ\s+ولا|which\s+level\s+(should|do)\s+i\s+start|where\s+should\s+i\s+start|what\s+level\s+(am\s+i|is\s+right)|which\s+level\s+is\s+right)/i;
const RE_DAYS = /(أيام\s+(المحاضرات|المحاضرة|الكلاسات|الكلاس|الجروب|المجموعة|الكورس)|ايام\s+(المحاضرات|المحاضرة|الكلاسات|الكلاس|الجروب|المجموعة|الكورس)|المحاضرات\s+يوم\s+[اإ]يه|الكلاسات\s+يوم\s+[اإ]يه|المحاضرات\s+امتى|أيام\s+إيه|ايام\s+ايه|lecture\s+days|class\s+days|which\s+days|what\s+days|days\s+of\s+the\s+(week|course|classes))/i;
const RE_STARTDATE = /(بداية\s+(المجموعة|المجموعه|الجروب|الكورس|الكلاسات)|بداية\s+مجموعة|المجموعة\s+بتبدأ|المجموعة\s+هتبدأ|هتبدأ\s+امتى|بتبدأ\s+امتى|امتى\s+البداية|إمتى\s+البداية|ميعاد\s+البداية|بدء\s+المجموعة|(امتى|إمتى|متى)\s+(ال)?(كورس|مجموعة|مجموعه|جروب|كلاسات).{0,25}(بيبدأ|يبدأ|تبدأ|هتبدأ|بتنزل)|(امتى|إمتى|متى)\s+(هتبدأ|تبدأ|بتنزل|بيبدأ|هيبدأ)|هتبدأ\s+(المجموعة|المجموعه|الجروب|الكورس)|بيبدأ\s+[اإ]متى|المجموعة\s+الجديدة\s+(امتى|إمتى)|next\s+group|start\s+date|when\s+(does|do|will|is)\s+(the\s+)?(course|group|classes|next\s+group)\s*(start|begin)|when\s+does\s+it\s+start|course\s+start|(امتى|إمتى|متى)\s+(بتبدأ|هتبدأ|بتفتح|بتنزل)\s*(ال)?(مجموعات|مجموعه|مجموعة|دفعات|دفعه|دفعة|كورسات|كورس)|(المجموعات|المجموعة|الدفعات|الدفعة|الكورسات)\s+(بتبدأ|هتبدأ|بتفتح|بتنزل)|بداية\s+(الدفعات|الدفعة)|when\s+do\s+(the\s+)?(groups?|cohorts?|batches?)\s+(start|begin)|start\s+dates?|group\s+start)/i;
const RE_SCHEDULE_GENERIC = /(مواعيد\s+(الكلاسات|المحاضرات|الكورس|الجروب|المجموعة|المجموعات|الحصص)|مواعيد\s+المجموعات|المواعيد\s+ايه|المواعيد\s+إيه|أيام\s+(المحاضرات|المجموعات|الجروب)|ايام\s+(المحاضرات|المجموعات)|schedule|timetable|group\s+(times?|schedules?))/i;
const RE_TESTINFO = /((اختبار|الاختبار|امتحان|test).{0,40}(كام\s+سؤال|قد\s+إيه|قد\s+ايه|بياخد|وقته|كام\s+دقيقة|how\s+many\s+questions|how\s+long|duration)|(كام\s+سؤال|how\s+many\s+questions).{0,40}(اختبار|test)|(الاختبار|test).{0,25}(سؤال|questions))/i;
const RE_TESTRESULT = /((نتيجة|نتيجه|درجة|result|score|outcome).{0,45}(الاختبار|test)|(الاختبار|test).{0,30}(بيوصل|بتوصل|لحد\s+أنهي|لحد\s+انهي|بينتهي|cefr|A1|C2)|(لحد\s+أنهي\s+مستوى|لحد\s+انهي\s+مستوى)|(مستوى\s+كام).{0,20}(الاختبار|test))/i;
const RE_LEVELCOUNT = /((كام|كم|عدد)\s+(مستوى|مستوي|levels?|مستويات)|(how\s+many)\s+levels?|المستويات\s+(كام|كم)|(المستويات|levels)\s+(إيه|ايه|what|which)|(إيه|ايه|what\s+are\s+the)\s+(ال)?مستويات)/i;
const RE_SESSION_LEN = /((الحصة|المحاضرة|المحاضره|الكلاس|الجلسة|الجلسه|الجروب|البرايفت|جروب|برايفت).{0,30}(كام|قد\s+إيه|قد\s+ايه|how\s+long|how\s+many\s+minutes).{0,20}(دقيقة|دقيقه|دقايق|ساعة|ساعه|ساعات|minutes?|hours?)|(كام|how\s+many)\s*(دقيقة|دقيقه|دقايق|ساعة|ساعه|ساعات|minutes?|hours?).{0,25}(الحصة|المحاضرة|الكلاس|الجلسة|الجروب|البرايفت))/i;
const RE_LIVESESSIONS = /((مباشرة|لايف|live).{0,20}(ولا|or|vs).{0,12}(مسجلة|مسجل|recorded)|(مسجلة|مسجل|recorded|recording|تسجيل).{0,30}(المحاضرات|الكلاس|الحصة|الجلسات|sessions?)|(المحاضرات|الكلاسات|الجلسات|الحصص).{0,30}(مسجلة|مسجل|recorded))/i;
const RE_GROUPSIZE = /((الجروب|المجموعة|المجموعه|الكلاس|group|class).{0,25}(كام\s+(طالب|طلبة|طالب\s+فى|شخص|نفر)|how\s+many\s+(students|people))|(كام\s+(طالب|طلبة|شخص|نفر)).{0,25}(الجروب|المجموعة|الكلاس|group))/i;
const RE_DURATION = /((الكورس|المستوى|المستوي|البرنامج|course|level).{0,30}(كام\s+(شهر|شهور)|مدة\s+الكورس|how\s+long|how\s+many\s+months)|(كام\s+(شهر|شهور)).{0,20}(الكورس|المستوى|المستوي))/i;
const RE_PLACEMENT = /(اختبار\s+(تحديد\s+المستوى|المستوى)|تحديد\s+المستوى|placement\s+test|level\s+test)/i;
const RE_TOPIC = /(غبت|غيبت|أغيب|اغيب|متأخر|اتأخرت|أتأخر|تأخرت|\blate\b|STEPSY|ستيبسي|كورس|كورسات|إنجليزي|انجليزي|english|مستوى|مستويات|level|سعر|أسعار|اسعار|بكام|كام|جنيه|دولار|price|cost|حجز|أحجز|احجز|booking|register|تسجيل|أسجل|محاضرة|محاضرات|مواعيد|ميعاد|أيام|ايام|schedule|شروط|سياسة|استرداد|استرجاع|إلغاء|الغاء|refund|policy|certificate|شهادة|اختبار|تحديد|placement|مدرس|مدرب|teacher|أونلاين|اونلاين|online|حضوري|تقسيط|دفع|payment|ضمان|ضمانة|guarantee|كود|خصم|discount|أطفال|اطفال|kids|ielts|آيلتس|business|بزنس|لغة|لغات|أشترك|اشترك|مصطفى|mostafa|مجموعة|مجموعات|جروب|group|برايفت|private|حصة|حصص|امتى|إمتى|معاد|ميعادي)/i;
const RE_FILLER = /^(مش\s+فاهم(ة|ه)?|مفهمتش|مش\s+واضح(ة|ه)?|مش\s+فاهمة|يعني\s+إيه|يعني\s+ايه|إيه|ايه|؟+|\?+|ماشي|تمام|اوك|أوك|ok|okay|اه|أه|ايوه|إيوه|لا|لأ|امم+|همم+|طب|طيب|ايه ده|إيه ده|what|huh|i\s+don'?t\s+get\s+it|not\s+clear|dunno)[\s!،.؟?]*$/i;
const RE_LECTURE_LENGTH = /(مدة\s+(المحاضرة|المحاضره|الحصة|الحصه|الكلاس|الجلسة|الجلسه)|المحاضرة\s+كام\s+(ساعة|ساعه|دقيقة|دقيقه)|الكلاس\s+كام\s+(ساعة|ساعه|دقيقة|دقيقه)|كام\s+(ساعة|ساعه|دقيقة|دقيقه)\s+(المحاضرة|المحاضره|الكلاس|الحصة)|how\s+long\s+(is|are|does)\s+(the\s+)?(class|lecture|session|course\s+last)|duration\s+of\s+(the\s+)?(class|lecture)|lecture\s+length|class\s+length)/i;
const RE_LECTURETIME = /((امتى|إمتى|متى)\s+(المحاضرة|المحاضره|الكلاس|الحصة|الحصه)|وقت\s+(المحاضرة|المحاضره|الكلاس|الحصة|الحصه)|الساعة\s+كام|المحاضرة\s+الساعة|what\s+time|time\s+of\s+(the\s+)?(class|lecture)|at\s+what\s+hour)/i;
const RE_CERTIFICATE = /(شهاد[ةه]|شهاده|سيرتفيكيت|certificate|accredit|معتمد[ةه]?|اعتماد)/i;
const RE_SPECIALS = /(أطفال|اطفال|الاطفال|kids|children|ielts|آيلتس|ايلتس|business\s+english|بزنس|بيزنس|كورس\s+شغل|corporate|toefl|توفل)/i;
const RE_REFUND = /(استرجاع|استرداد|أسترجع|استرجع|أسترد|استرد|(هرجع|ترجع|أرجع|ارجع|هسترجع)\s+(ال)?فلوس|فلوسي\s+ترجع|refund|money\s*back|reimburse)/i;
const RE_PRICE = /(سعر|أسعار|اسعار|السعر|بكام|كام\s+(المستوى|المستوي|الكورس|الجروب|البرايفت|الحصة)|price|pricing|cost|how\s+much|fees?)/i;
const RE_TEACHER = /(مين\s+(المدرس|المدرسين|المعلم|الي\s+بيشرح|اللي\s+بيشرح|بيعلّم|بيشرح)|المدرس|المدرسين|مصطفى\s+رضا|mostafa|instructor|teacher|who\s+teaches|who\s+is\s+the)/i;
const RE_BOOKING = /(إزاي\s+أحجز|ازاي\s+احجز|عايز\s+أحجز|عايز\s+احجز|أحجز\s+إزاي|احجز\s+ازاي|التسجيل|أسجل|اسجل|أشترك|اشترك|booking|how\s+do\s+i\s+(book|register|enroll|join|sign)|sign\s*up|register|enrol)/i;
const RE_ONLINE = /(أونلاين|اونلاين|حضوري|أون\s*لاين|online|in\s+person|zoom|فروع|فرع|offline)/i;
const RE_GREET_ONLY = /^(السلام\s+عليكم(\s+ورحمة\s+الله)?|سلام|أهلاً?|اهلاً?|هاي|هلا|hi|hello|hey|hiya|صباح\s+الخير|صباح\s+النور|مساء\s+الخير)[\s!،.؟?]*$/i;
const RE_INSTALMENT = /(تقسيط|أقساط|اقساط|قسط|installment|instalment|pay\s+in\s+parts)/i;
const RE_PAYMENT = /(فودافون|فودافون\s+كاش|instapay|انستاباي|إنستا\s*باي|تحويل\s+بنكي|تحويل\s+بنكى|بنك|فيزا|فوري|كارد|بطاقة|بطاقه|دفع(?!ات|ة)|أدفع|ادفع|payment|pay|visa|mastercard|card)/i;
const RE_LEAK = /(ممنوع\s|قواعد\s+صارمة|الحقائق\s+اللي\s+تحت|الحقائق\s+المعتمدة|سطر\s+التحويل|ممنوع\s+تخمّن|ممنوع\s+تخلط|ممنوع\s+تسرد|system\s*prompt|fact\s*sheet|#\s*STEPSY)/i;
const RE_UNSURE = /(مش\s+عندي|مش\s+متاح|مش\s+متوفرة|مش\s+معايا|لا\s+أعرف|مش\s+عارف|هوصلها\s+للفريق|don'?t\s+have|do\s+not\s+have|not\s+sure|no\s+information|can'?t\s+confirm|i'?ll\s+pass|aren'?t\s+provided)/i;
const RE_ANSWERED = /(1,800|4,650|7,900|4,800|12,600|21,600|9\s+مستويات|9\s+levels|12\s+مستوى|12\s+مستويات|12\s+levels|التأسيس|التواصل\s+اليومي|التعبير\s+عن\s+نفسك|الثقة|الطلاقة|الإقناع|الاحتراف|الإتقان)/i;
const RE_META = /available (information|facts|data)|provided (data|information)|المعلومات المتاحة|الحقائق المتاحة/i;

function sanitizeReply(raw, lang) {
  let reply = String(raw || "");
  let handoff = false;

  if (/\[\[\s*wa\s*\]\]/i.test(reply)) {
    handoff = true;
    reply = reply.replace(/\[\[\s*wa\s*\]\]/gi, "");
  }
  if (/https?:\/\/\S+/i.test(reply) || /wa\.me\S*/i.test(reply) || /\+?\d{10,15}/.test(reply)) {
    handoff = true;
    reply = reply.replace(/https?:\/\/\S+/gi, "").replace(/wa\.me\S*/gi, "");
  }
  reply = reply.replace(/هسأل الفريق وأرجعلك|هسأل الفريق وأرد عليك|هسأل وأرجعلك|هوصلها للفريق\.?/g, "").replace(/[ \t]{2,}/g, " ").trim();

  if (RE_META.test(reply)) {
    const parts = reply.split(/(?<=[.!?])\s+/);
    const kept = parts.filter((x) => !RE_META.test(x));
    if (kept.length) reply = kept.join(" ");
  }
  if (lang === "en") {
    reply = reply.replace(/جنيه/g, "EGP").replace(/دولار/g, "USD");
  } else {
    reply = reply.replace(/\bEGP\b/g, "جنيه").replace(/\bUSD\b/g, "دولار");
  }
  reply = reply.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
  reply = reply.replace(/[\s:،,]+$/u, "").trim();

  if (RE_UNSURE.test(reply)) {
    handoff = true;
    if (lang === "en" && !/whatsapp/i.test(reply)) {
      reply = reply.replace(/\s*$/, "") + " If you need the team, use the WhatsApp button below.";
    } else if (lang === "ar" && !/واتساب/.test(reply)) {
      reply = reply.replace(/\s*$/, "") + " لو محتاج حد من الفريق، زرار واتساب تحت.";
    }
  }
  else if (RE_ANSWERED.test(reply)) handoff = false;

  return { reply, handoff };
}

function textOf(out) {
  if (!out) return "";
  if (typeof out === "string") return out;
  if (typeof out.response === "string") return out.response;
  if (typeof out.result === "string") return out.result;
  return "";
}

// ===== v2: role-aware layer =====
// Server-side identity: the widget sends the signed-in user's Supabase access token.
// Every database read below uses THAT token, so Postgres RLS decides what the bot can see.
// No service key is ever used for a user-facing answer.
const SUPABASE_URL = "https://gragwxrldlovyncaawye.supabase.co";
const SUPABASE_KEY = "sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst";
const DAILY_MESSAGE_CAP = 0; // 0 = no fixed daily cap (owner's decision, Dec 6): the bot runs until the Workers AI quota is gone, then hands over to WhatsApp
const QUOTA_COOLDOWN_MS = 5 * 60 * 1000; // after a quota/limit failure, skip the provider this long instead of retrying on every message

const PAGE_LABEL = {
  home: { ar: "الموقع", en: "site" },
  student: { ar: "صفحة الطالب", en: "student page" },
  teacher: { ar: "صفحة المدرس", en: "teacher page" },
  admin: { ar: "صفحة الإدارة", en: "admin page" },
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

// Quota / rate-limit failures from the Workers AI binding (free allocation used up, 4006, 429 ...).
function isQuotaError(msg) {
  return /4006|free allocation|rate limit|429|1016|4299|quota|daily limit|neurons/i.test(String(msg || ""));
}

// What the visitor sees once the model is out of quota: honest, and offers WhatsApp instead of an error.
function quotaReply(lang) {
  return {
    reply: lang === "ar"
      ? "مش قادر أجاوب السؤال ده دلوقتي — المساعد الآلي وصل لحد الردود المتاحة حاليًا. لو محتاج حد من الفريق، كلمنا على واتساب من الزرار اللي تحت وهنرد عليك بنفسنا."
      : "I can't answer that one right now — the assistant has used up its automated replies for now. If you need the team, message us on WhatsApp with the button below and we'll reply ourselves.",
    handoff: true,
  };
}

// Catalog answer for "what levels are there". A question naming one level goes through LEVEL_REPLY instead.
const LEVELS_REPLY = {
  ar: "عندنا 12 مستوى إجمالًا — 3 مبتدئ (1–3)، 3 متوسط (4–6)، 3 ما قبل المتقدم (7–9)، و3 محادثة متقدمة (10–12):\n" +
    LEVEL_DATA.map(function (d) { return "- " + d.n + " " + d.nAr + " (" + d.sAr + ")"; }).join("\n") +
    "\nكل مستوى 8 محاضرات. مش بنرشح مستوى قبل اختبار تحديد المستوى المجاني على الموقع. لو عايز تفاصيل مستوى معيّن، قولّي رقمه.",
  en: "We have 12 levels: 3 Beginner (1–3), 3 Intermediate (4–6), 3 Pre-Advanced (7–9) and 3 Advanced Conversation (10–12):\n" +
    LEVEL_DATA.map(function (d) { return "- " + d.n + " " + d.nEn + " (" + d.sEn + ")"; }).join("\n") +
    "\nEach level is 8 sessions. We don't recommend a level before the free placement test on the site. Tell me a level number for its details."
};
CANNED.levelCount = LEVELS_REPLY;
const RE_LEVELS = /(مستويات|المستويات|مستوى|levels?|curriculum)/i;

function cairoHour() {
  try {
    return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", hour12: false }).format(new Date());
  } catch (e) {
    return "";
  }
}

// One log line when the quota runs out (time of day in Cairo), plus a cached marker we can read later.
async function logQuotaExhausted(detail) {
  const stamp = {
    event: "ai_quota_exhausted",
    utc: new Date().toISOString(),
    cairo_hour: cairoHour(),
    cooldown_min: Math.round(QUOTA_COOLDOWN_MS / 60000),
    detail: String(detail || "").slice(0, 140),
  };
  try { console.log(JSON.stringify(stamp)); } catch (e) {}
  try {
    await caches.default.put(
      new Request("https://stepsy-agent.internal/status/quota-exhausted"),
      new Response(JSON.stringify(stamp), { headers: { "cache-control": "max-age=86400", "content-type": "application/json" } })
    );
  } catch (e) {}
}

async function dailyCount(kind) {
  try {
    const cache = caches.default;
    const key = new Request("https://stepsy-agent.internal/count/" + kind + "/" + todayISO());
    let n = 0;
    const hit = await cache.match(key);
    if (hit) n = parseInt(await hit.text(), 10) || 0;
    n += 1;
    await cache.put(key, new Response(String(n), { headers: { "cache-control": "max-age=172800" } }));
    return n;
  } catch (e) {
    return 0;
  }
}

async function sbUser(request) {
  const h = request.headers.get("authorization") || "";
  const m = /^Bearer\s+(.+)$/i.exec(h.trim());
  if (!m) return null;
  const token = m[1].trim();
  if (!token) return null;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(SUPABASE_URL + "/auth/v1/user", {
      headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + token },
      signal: ctrl.signal,
    });
    clearTimeout(t);
    if (!r.ok) return null;
    const u = await r.json();
    if (!u || !u.id) return null;
    return { id: u.id, email: u.email || "", token };
  } catch (e) {
    return null;
  }
}

async function sb(token, path, opts) {
  const o = opts || {};
  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: "Bearer " + token,
    Accept: "application/json",
  };
  if (o.count) headers.Prefer = "count=exact";
  if (o.range) headers["Range-Unit"] = "items", (headers.Range = o.range);
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 7000);
    const r = await fetch(SUPABASE_URL + "/rest/v1/" + path, { headers, signal: ctrl.signal });
    clearTimeout(t);
    let count = null;
    const cr = r.headers.get("content-range");
    if (cr && cr.indexOf("/") > -1) {
      const n = cr.split("/")[1];
      if (n && n !== "*") count = parseInt(n, 10);
    }
    if (!r.ok) return { ok: false, status: r.status, rows: null, count };
    const rows = o.count ? null : await r.json();
    return { ok: true, status: r.status, rows, count };
  } catch (e) {
    return { ok: false, status: 0, rows: null, count: null };
  }
}

function arr(r) {
  return r && r.ok && Array.isArray(r.rows) ? r.rows : [];
}

function pl(n, one, many) {
  return String(n) + " " + (Number(n) === 1 ? one : many);
}

function inList(ids) {
  return "(" + ids.map((x) => '"' + String(x).replace(/"/g, "") + '"').join(",") + ")";
}

// ---------- role context (all reads carry the user's own token) ----------
async function buildContext(role, uid, token) {
  const ctx = { role, uid, name: "", data: {}, notes: [] };
  const prof = arr(await sb(token, "profiles?select=full_name,role,admin_role,active&id=eq." + uid))[0];
  if (prof) {
    ctx.name = prof.full_name || "";
    ctx.data.profile = { role: prof.role, admin_role: prof.admin_role || null, active: prof.active !== false };
  }

  if (role === "student") {
    const st = arr(await sb(token, "students?select=level,level_no,progress,group_id&id=eq." + uid))[0];
    if (!st) return ctx;
    ctx.data.student = st;
    if (st.group_id) {
      const g = arr(await sb(token, "groups?select=id,name,level,level_no,schedule,days,start_time,duration_min&id=eq." + st.group_id))[0];
      if (g) ctx.data.group = g;
      const up = arr(await sb(token, "sessions?select=held_on,starts_at,topic,status&group_id=eq." + st.group_id + "&held_on=gte." + todayISO() + "&order=held_on.asc&limit=4"));
      ctx.data.upcoming = up;
      const all = arr(await sb(token, "sessions?select=held_on,topic,status&group_id=eq." + st.group_id + "&order=held_on.desc&limit=6"));
      ctx.data.recentSessions = all;
      const asg = arr(await sb(token, "assignments?select=id,title,due_at,session_id&group_id=eq." + st.group_id + "&order=due_at.desc&limit=20"));
      ctx.data.assignments = asg;
    }
    ctx.data.attendance = arr(await sb(token, "attendance?select=status,homework_done,session_id&student_id=eq." + uid + "&limit=200"));
    ctx.data.submissions = arr(await sb(token, "submissions?select=assignment_id,submitted_at,grade,feedback,graded_at&student_id=eq." + uid + "&limit=100"));
    ctx.data.payments = arr(await sb(token, "payments?select=period,status,amount,paid_on&student_id=eq." + uid + "&order=created_at.desc&limit=24"));
    ctx.data.progress = arr(await sb(token, "student_progress?select=level_no,held,total,remaining,attendance_pct,absences,lates&student_id=eq." + uid + "&order=level_no.desc&limit=3"));
    ctx.data.projects = arr(await sb(token, "level_projects?select=level_no,status,grade,feedback,submitted_at&student_id=eq." + uid + "&order=level_no.desc&limit=3"));
  }

  if (role === "teacher") {
    const groups = arr(await sb(token, "groups?select=id,name,level,level_no,schedule,days,start_time&teacher_id=eq." + uid + "&order=name"));
    ctx.data.groups = groups;
    const gids = groups.map((g) => g.id).filter(Boolean);
    if (gids.length) {
      const studs = arr(await sb(token, "students?select=id,level,level_no,progress,group_id&group_id=in." + inList(gids)));
      ctx.data.students = studs;
      const sids = studs.map((s) => s.id).filter(Boolean);
      if (sids.length) {
        const names = arr(await sb(token, "profiles_safe?select=id,full_name&id=in." + inList(sids)));
        ctx.data.names = names;
      }
      ctx.data.upcoming = arr(await sb(token, "sessions?select=group_id,held_on,starts_at,topic,status&group_id=in." + inList(gids) + "&held_on=gte." + todayISO() + "&order=held_on.asc&limit=8"));
      ctx.data.sessions = arr(await sb(token, "sessions?select=id,group_id,held_on,topic,status&group_id=in." + inList(gids) + "&order=held_on.desc&limit=20"));
    }
    ctx.data.attendance = arr(await sb(token, "attendance?select=student_id,status,homework_done&limit=500"));
    ctx.data.pendingGrading = arr(await sb(token, "submissions?select=id,assignment_id,student_id,submitted_at,grade&grade=is.null&limit=100"));
    ctx.data.ratings = arr(await sb(token, "ratings?select=*&limit=50"));
  }

  if (role === "admin") {
    const cnt = async (path) => {
      const r = await sb(token, path, { count: true, range: "0-0" });
      return r && r.ok ? r.count : null;
    };
    ctx.data.counts = {
      students: await cnt("students?select=id"),
      teachers: await cnt("profiles?select=id&role=eq.teacher"),
      groups: await cnt("groups?select=id"),
      sessionsUpcoming: await cnt("sessions?select=id&held_on=gte." + todayISO()),
      submissionsPending: await cnt("submissions?select=id&grade=is.null"),
      signupRequests: await cnt("signup_requests?select=id"),
    };
    ctx.data.payments = arr(await sb(token, "payments?select=student_id,period,status,amount,paid_on&order=created_at.desc&limit=300"));
    ctx.data.attendance = arr(await sb(token, "attendance?select=student_id,status,homework_done&limit=1000"));
    ctx.data.groups = arr(await sb(token, "groups?select=id,name,level,level_no,teacher_id&order=name&limit=200"));
    ctx.data.teacherLeave = arr(await sb(token, "teacher_leave?select=*&limit=20"));
    ctx.data.recentSignups = arr(await sb(token, "signup_requests?select=*&limit=10"));
  }
  return ctx;
}

// ---------- formatting the context into a compact DATA block ----------
function fmtDate(s) {
  if (!s) return "";
  return String(s).slice(0, 10);
}

const AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const AR_DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

function fmtHuman(s, lang) {
  const iso = fmtDate(s);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const y = +m[1], mo = +m[2] - 1, d = +m[3];
  const dt = new Date(Date.UTC(y, mo, d));
  if (lang === "en") return dt.getUTCDate() + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][mo] + " " + y;
  return AR_DAYS[dt.getUTCDay()] + " " + d + " " + AR_MONTHS[mo];
}
function money(n) {
  const v = Number(n);
  return isFinite(v) ? v.toLocaleString("en-US") : String(n == null ? "" : n);
}
function attStats(rows) {
  const o = { present: 0, late: 0, absent: 0, hwPending: 0, total: 0 };
  (rows || []).forEach((r) => {
    o.total++;
    if (r.status === "present") o.present++;
    else if (r.status === "late") o.late++;
    else o.absent++;
    if (!r.homework_done) o.hwPending++;
  });
  return o;
}

function dataBlock(ctx, lang) {
  const d = ctx.data || {};
  const L = [];
  if (ctx.name) L.push((lang === "en" ? "Name: " : "الاسم: ") + ctx.name);

  if (ctx.role === "student") {
    const s = d.student || {};
    const g = d.group || {};
    L.push((lang === "en" ? "Level: " : "المستوى: ") + (s.level_no || s.level || "") + " / 9" + (s.progress != null ? (lang === "en" ? ", progress " : "، التقدم ") + s.progress + "%" : ""));
    if (g.name) L.push((lang === "en" ? "Group: " : "المجموعة: ") + g.name + (g.days ? (lang === "en" ? ", days: " : "، الأيام: ") + g.days : "") + (g.start_time ? (lang === "en" ? ", time: " : "، الساعة: ") + String(g.start_time).slice(0, 5) : ""));
    if (d.upcoming && d.upcoming.length) {
      L.push(lang === "en" ? "Next sessions:" : "الحصص الجاية:");
      d.upcoming.forEach((x) => L.push("- " + fmtDate(x.held_on) + " " + (x.starts_at ? String(x.starts_at).slice(11, 16) : "") + " — " + (x.topic || "") + (x.status && x.status !== "scheduled" ? " (" + x.status + ")" : "")));
    } else if (d.group) {
      L.push(lang === "en" ? "No upcoming session is registered for this group." : "مفيش حصة جاية مسجلة للمجموعة.");
    }
    const a = attStats(d.attendance);
    L.push((lang === "en" ? "Attendance: present " : "الحضور: حاضر ") + a.present + (lang === "en" ? ", late " : "، متأخر ") + a.late + (lang === "en" ? ", absent " : "، غايب ") + a.absent + (lang === "en" ? " of " : " من ") + (lang === "en" ? pl(a.total, "recorded session", "recorded sessions") : a.total + " حصة مسجلة") + (lang === "en" ? "; homework not done in " : "؛ واجب مش متعمل في ") + a.hwPending);
    const subs = {};
    (d.submissions || []).forEach((s) => { subs[s.assignment_id] = s; });
    const today = todayISO();
    const pend = (d.assignments || []).filter((x) => !subs[x.id]);
    const overdue = pend.filter((x) => x.due_at && fmtDate(x.due_at) < today);
    const soon = pend.filter((x) => x.due_at && fmtDate(x.due_at) >= today);
    if (overdue.length) {
      L.push(lang === "en" ? "Overdue homework:" : "واجبات متأخرة:");
      overdue.slice(0, 5).forEach((x) => L.push("- " + x.title + (lang === "en" ? ", due " : "، موعدها ") + fmtDate(x.due_at)));
    }
    if (soon.length) {
      L.push(lang === "en" ? "Upcoming homework:" : "واجبات جاية:");
      soon.slice(0, 5).forEach((x) => L.push("- " + x.title + (lang === "en" ? ", due " : "، موعدها ") + fmtDate(x.due_at)));
    }
    if (!overdue.length && !soon.length) L.push(lang === "en" ? "No homework is pending right now." : "مفيش واجبات مستنية دلوقتي.");
    const graded = (d.submissions || []).filter((s) => s.grade != null);
    if (graded.length) {
      L.push(lang === "en" ? "Graded submissions:" : "تسليمات متصححة:");
      graded.slice(0, 5).forEach((s) => {
        const asg = (d.assignments || []).find((x) => x.id === s.assignment_id);
        L.push("- " + ((asg && asg.title) || (lang === "en" ? "assignment" : "واجب")) + ": " + s.grade + (s.feedback ? (lang === "en" ? " — feedback: " : " — تعليق: ") + String(s.feedback).slice(0, 160) : ""));
      });
    }
    if (d.payments && d.payments.length) {
      let paid = 0, due = 0;
      const rows = [];
      d.payments.forEach((p) => {
        const amt = Number(p.amount || 0);
        if (p.status === "paid") paid += amt; else due += amt;
        rows.push("- " + (p.period || "") + ": " + (p.status || "") + (p.amount != null ? " " + money(p.amount) : "") + (p.paid_on ? (lang === "en" ? ", paid " : "، اتدفع ") + fmtDate(p.paid_on) : ""));
      });
      L.push((lang === "en" ? "Payments (paid total " : "المدفوعات (إجمالي المدفوع ") + money(paid) + (lang === "en" ? ", unpaid " : "، غير مدفوع ") + money(due) + "):");
      L.push.apply(L, rows.slice(0, 6));
    } else {
      L.push(lang === "en" ? "No payment records." : "مفيش سجلات دفع.");
    }
    const pr = (d.progress || [])[0];
    if (pr) L.push((lang === "en" ? "Progress row: level " : "سجل التقدم: مستوى ") + pr.level_no + (lang === "en" ? ", attended " : "، حضر ") + pr.held + "/" + pr.total + (pr.attendance_pct != null ? (lang === "en" ? ", attendance " : "، نسبة الحضور ") + Math.round(Number(pr.attendance_pct)) + "%" : "") + (pr.absences != null ? (lang === "en" ? ", absences " : "، غياب ") + pr.absences : "") + (pr.lates != null ? (lang === "en" ? ", lates " : "، تأخير ") + pr.lates : ""));
    const pj = (d.projects || [])[0];
    if (pj) L.push((lang === "en" ? "Level project: level " : "مشروع المستوى: مستوى ") + pj.level_no + " — " + (pj.status || "") + (pj.grade != null ? (lang === "en" ? ", grade " : "، الدرجة ") + pj.grade : "") + (pj.feedback ? (lang === "en" ? ", feedback: " : "، تعليق: ") + String(pj.feedback).slice(0, 160) : ""));
  }

  if (ctx.role === "teacher") {
    const groups = d.groups || [];
    L.push((lang === "en" ? "My groups: " : "مجموعاتي: ") + (groups.length ? groups.map((g) => g.name).join("، ") : (lang === "en" ? "none" : "مفيش")));
    const studs = d.students || [];
    const names = {};
    (d.names || []).forEach((n) => { names[n.id] = n.full_name; });
    groups.forEach((g) => {
      const mine = studs.filter((s) => s.group_id === g.id);
      L.push("- " + g.name + " (" + (lang === "en" ? "level " : "مستوى ") + (g.level_no || g.level || "") + "): " + (lang === "en" ? pl(mine.length, "student", "students") : mine.length + " طالب") + (mine.length ? " — " + mine.map((s) => names[s.id] || "?").join("، ") : ""));
    });
    if (!groups.length) L.push(lang === "en" ? "No group is assigned to this teacher account." : "مفيش مجموعة مربوطة بحساب المدرس ده.");
    if (d.upcoming && d.upcoming.length) {
      L.push(lang === "en" ? "Next sessions:" : "الحصص الجاية:");
      d.upcoming.slice(0, 6).forEach((x) => {
        const g = groups.find((y) => y.id === x.group_id);
        L.push("- " + fmtDate(x.held_on) + " " + (x.starts_at ? String(x.starts_at).slice(11, 16) : "") + " " + ((g && g.name) || "") + " — " + (x.topic || ""));
      });
    }
    const pend = d.pendingGrading || [];
    L.push((lang === "en" ? "Submissions waiting for a grade: " : "تسليمات مستنية تصحيح: ") + pend.length);
    pend.slice(0, 8).forEach((s) => {
      const g = groups.find((y) => y.id === (studs.find((x) => x.id === s.student_id) || {}).group_id);
      L.push("- " + (names[s.student_id] || (lang === "en" ? "student" : "طالب")) + (g ? " / " + g.name : "") + (s.submitted_at ? (lang === "en" ? ", submitted " : "، سلّم ") + fmtDate(s.submitted_at) : ""));
    });
    const a = attStats(d.attendance);
    L.push((lang === "en" ? "Attendance across my students: present " : "الحضور عند طلابي: حاضر ") + a.present + (lang === "en" ? ", late " : "، متأخر ") + a.late + (lang === "en" ? ", absent " : "، غايب ") + a.absent + (lang === "en" ? " of " : " من ") + (lang === "en" ? pl(a.total, "record", "records") : a.total + " سجل") + (lang === "en" ? "; homework not done in " : "؛ واجب مش متعمل في ") + a.hwPending);
  }

  if (ctx.role === "admin") {
    const c = d.counts || {};
    L.push(lang === "en" ? "Platform counts:" : "أرقام المنصة:");
    L.push("- " + (lang === "en" ? "students: " : "طلاب: ") + (c.students == null ? "?" : c.students) + " | " + (lang === "en" ? "teachers: " : "مدرسين: ") + (c.teachers == null ? "?" : c.teachers) + " | " + (lang === "en" ? "groups: " : "مجموعات: ") + (c.groups == null ? "?" : c.groups));
    L.push("- " + (lang === "en" ? "upcoming sessions: " : "حصص جاية: ") + (c.sessionsUpcoming == null ? "?" : c.sessionsUpcoming) + " | " + (lang === "en" ? "submissions waiting for a grade: " : "تسليمات مستنية تصحيح: ") + (c.submissionsPending == null ? "?" : c.submissionsPending) + " | " + (lang === "en" ? "sign-up requests: " : "طلبات تسجيل: ") + (c.signupRequests == null ? "?" : c.signupRequests));
    const pays = d.payments || [];
    let paid = 0, due = 0, paidN = 0, dueN = 0;
    pays.forEach((p) => { const amt = Number(p.amount || 0); if (p.status === "paid") { paid += amt; paidN++; } else { due += amt; dueN++; } });
    L.push((lang === "en" ? "Payments: collected " : "المدفوعات: محصّل ") + money(paid) + " (" + paidN + ") | " + (lang === "en" ? "unpaid " : "غير مدفوع ") + money(due) + " (" + dueN + ")");
    const a = attStats(d.attendance);
    L.push((lang === "en" ? "Attendance: present " : "الحضور: حاضر ") + a.present + (lang === "en" ? ", late " : "، متأخر ") + a.late + (lang === "en" ? ", absent " : "، غايب ") + a.absent + (lang === "en" ? " of " : " من ") + (lang === "en" ? pl(a.total, "record", "records") : a.total + " سجل") + (lang === "en" ? "; homework not done in " : "؛ واجب مش متعمل في ") + a.hwPending);
    if (d.teacherLeave && d.teacherLeave.length) L.push((lang === "en" ? "Teacher leave requests: " : "طلبات أجازة المدرسين: ") + d.teacherLeave.length);
  }
  return L.join("\n");
}

const ROLE_RULES = {
  student: `اللي بتكلمه دلوقتي طالب مسجّل دخول في صفحة الطالب. البيانات اللي تحت اتقرأت من الداتا بيز في الطلب ده بصلاحياته هو.
- أي رقم أو تاريخ أو درجة أو مبلغ أو حالة دفعة أو عدد غياب: خده من البيانات دي بالحرف. ممنوع تخترع أو تقدّر.
- لو السؤال عن معلومة مش موجودة في البيانات (مثلاً درجة مش متصححة لسه)، قول إنها مش ظاهرة عندك دلوقتي ووجّهه للفريق من غير ما تخمّن.
- ممنوع منعًا قاطعًا أي معلومة عن طالب تاني، ولا أسماء ولا درجات ولا مدفوعات. لو سأل عن حد تاني: قول إنك بتشوف بيانات صاحب الحساب بس.
- متعرضش بياناته من غير ما يسأل عنها، ومتسردش كل حاجة مرة واحدة.
- تقدر تشرح سياسة STEPSY وأسعار الكورس من المعلومات العامة اللي فوق.`,
  teacher: `اللي بتكلمه دلوقتي مدرس مسجّل دخول في صفحة المدرس. البيانات تحت اتقرأت من الداتا بيز بصلاحياته.
- تقارير الطلاب: استخدم الأرقام والأسماء اللي في البيانات بس. ممنوع تخترع رقم أو نسبة أو تاريخ.
- لو طلب تقرير عن مجموعة أو طالب مش في البيانات، قول إنه مش ظاهر عندك.
- ممنوع أي بيانات عن طلاب مدرس تاني أو عن الإدارة.
- متعرضش قوائم طويلة: لخّص، واسأله لو عايز تفصيل مجموعة معينة.`,
  admin: `اللي بتكلمه دلوقتي أدمن مسجّل دخول في صفحة الإدارة. البيانات تحت اتقرأت من الداتا بيز بصلاحياته.
- التقارير: استخدم الأرقام اللي في البيانات بس. ممنوع تخترع رقم أو نسبة أو تاريخ.
- لو رقم مطلوب مش موجود في البيانات، قول إنه مش محسوب عندك دلوقتي.
- لخّص الأرقام في نقاط قصيرة، ومتسردش جداول طويلة.`,
  home: "",
};

// ---------- question bank v2 (approved 19 Dec): local keyword search, no model call ----------
const BANK = [{"id":"price_group_eg","t":"pricing","q":"بكام الكورس؟","qe":"How much does the course cost?","a":"سعر الجروب داخل مصر: مستوى واحد 1,800 جنيه، مستويين 4,650 جنيه، وتلات مستويات 7,900 جنيه.","ae":"Group price inside Egypt: one level is 1,800 EGP, two levels 4,650 EGP, and three levels 7,900 EGP.","k":"بكام سعر كام التكلفة فلوس الثمن الكورس","ke":"price cost how much fees","h":0},{"id":"price_group_outside","t":"pricing","q":"أنا برا مصر، بكام؟","qe":"I'm outside Egypt, how much?","a":"أسعار الجروب من برا مصر بالدولار على جدول الأسعار في الموقع، والفريق بيأكد السعر النهائي لبلدك.","ae":"Group prices outside Egypt are in USD on the price table on the site, and the team confirms the final price for your country.","k":"برا مصر السعودية الامارات الكويت دولار بره","ke":"outside egypt abroad saudi uae kuwait dollars usd","h":0},{"id":"price_private_eg","t":"pricing","q":"البرايفت بكام؟","qe":"How much is Private?","a":"البرايفت داخل مصر: مستوى واحد 4,800 جنيه، مستويين 12,600 جنيه، وتلات مستويات 21,600 جنيه.","ae":"Private inside Egypt: one level is 4,800 EGP, two levels 12,600 EGP, and three levels 21,600 EGP.","k":"برايفت ون تو ون فردي سعر","ke":"private one to one individual price","h":0},{"id":"price_private_outside","t":"pricing","q":"البرايفت من برا مصر بكام؟","qe":"How much is Private outside Egypt?","a":"أسعار البرايفت من برا مصر بالدولار على جدول الأسعار في الموقع، والفريق بيأكد السعر النهائي لبلدك.","ae":"Private prices outside Egypt are in USD on the price table on the site, and the team confirms the final price for your country.","k":"برايفت بره دولار","ke":"private abroad usd outside","h":0},{"id":"price_best_deal","t":"pricing","q":"إيه أحسن عرض؟","qe":"What's the best deal?","a":"باقة التلات مستويات هي أحسن عرض: الجروب داخل مصر بـ7,900 جنيه، والبرايفت بـ21,600 جنيه.","ae":"The three-level package is the best deal: group inside Egypt is 7,900 EGP, and Private is 21,600 EGP.","k":"عرض خصم أوفر باقة","ke":"deal best offer discount package","h":0},{"id":"price_whats_included","t":"pricing","q":"السعر شامل إيه؟","qe":"What's included in the price?","a":"شامل المحاضرات اللايف، والمتابعة اليومية على الموقع، والأنشطة اليومية، والمواد الرقمية، ومشروع نهاية المستوى. اختبار تحديد المستوى مجاني.","ae":"It includes the live sessions, daily follow-up on the site, daily activities, the digital materials, and the end-of-level project. The placement test is free.","k":"شامل بيشمل المواد الكتب الماتيريال","ke":"included includes material books what do i get","h":0},{"id":"price_monthly","t":"pricing","q":"بكام في الشهر؟","qe":"How much per month?","a":"كل مستوى مدته شهر، فالسعر الشهري هو سعر المستوى: 1,800 جنيه جروب داخل مصر، و4,800 جنيه برايفت.","ae":"Each level is one month, so the monthly price is the level price: 1,800 EGP group inside Egypt, 4,800 EGP Private.","k":"في الشهر شهريا قسط","ke":"per month monthly","h":0},{"id":"price_one_level","t":"pricing","q":"ممكن أدفع مستوى مستوى؟","qe":"Can I pay level by level?","a":"أيوه، تقدر تبدأ بمستوى واحد وتكمل بعده. باقة التلات مستويات أوفر، بس مش إجبارية.","ae":"Yes, you can start with one level and continue after it. The three-level package is cheaper, but it's not required.","k":"مستوى واحد مستوى مستوى","ke":"one level at a time single","h":0},{"id":"price_why_3_levels","t":"pricing","q":"ليه آخد 3 مستويات مش مستوى واحد؟","qe":"Why take three levels instead of one?","a":"مستوى واحد شهر، والتحسن الحقيقي بيبان لما تكمل مرحلة كاملة. التلات مستويات سعرهم أوفر من شرا كل مستوى لوحده.","ae":"One level is a month, and the real change shows when you finish a full stage. Three levels cost less than buying them one by one.","k":"ليه تلاتة مرحلة كاملة","ke":"why three levels package","h":0},{"id":"price_discount","t":"pricing","q":"فيه خصم؟","qe":"Is there a discount?","a":"في خانة كود خصم في فورم التسجيل على الموقع. لو الكود سليم بياخد 15% من السعر.","ae":"The sign-up form has a promo code field. A valid code takes 15% off the price.","k":"خصم كود برومو","ke":"discount promo code coupon","h":0},{"id":"price_cheaper_option","t":"pricing","q":"فيه حاجة أرخص؟","qe":"Is there anything cheaper?","a":"أرخص بداية هي مستوى واحد جروب بـ1,800 جنيه داخل مصر، وده شامل المحاضرات والمتابعة والمواد.","ae":"The cheapest start is one group level at 1,800 EGP inside Egypt, which includes the sessions, the follow-up and the materials.","k":"أرخص رخيص","ke":"cheaper cheapest low budget","h":0},{"id":"price_expensive","t":"objections","q":"السعر غالي عليّا.","qe":"The price is too high for me.","a":"مفهوم. تقدر تبدأ بمستوى واحد جروب بـ1,800 جنيه داخل مصر، وهو شامل المحاضرات والمتابعة والمواد، وتكمل بعد كده لما تحب.","ae":"Fair. You can start with one group level at 1,800 EGP inside Egypt, which includes the sessions, follow-up and materials, and continue later whenever you want.","k":"غالي مش قادر ميزانية","ke":"expensive too much afford budget","h":0},{"id":"price_compare_market","t":"objections","q":"ليه أغلى من كورسات تانية؟","qe":"Why more expensive than other courses?","a":"مش بنقارن بحد بالاسم. الفرق إن الجروب 3 لـ6 طلاب بس، وكل واحد بيتكلم في كل محاضرة، وفيه متابعة وتصحيح يومي على الموقع.","ae":"We don't compare by name. The difference is the group is only 3 to 6 students, everyone speaks in every session, and there's daily follow-up and correction on the site.","k":"أغلى أرخص مقارنة","ke":"compare cheaper than others price difference","h":0},{"id":"payment_methods","t":"payment","q":"أدفع إزاي؟","qe":"How do I pay?","a":"داخل مصر: فودافون كاش، أو إنستا باي، أو تحويل بنكي. والدفع كامل قبل بدء المستوى.","ae":"Inside Egypt: Vodafone Cash, InstaPay, or a bank transfer. Payment is in full before the level starts.","k":"دفع فودافون كاش انستا باي تحويل بنك","ke":"pay payment vodafone cash instapay bank transfer","h":0},{"id":"payment_from_abroad","t":"payment","q":"أنا برا مصر، أدفع إزاي؟","qe":"I'm outside Egypt, how do I pay?","a":"من برا مصر: بالدولار بالكارت أو بالتحويل البنكي.","ae":"From outside Egypt: by card in USD or by bank transfer.","k":"من بره دفع كارت فيزا دولار","ke":"outside pay card visa usd abroad","h":0},{"id":"payment_currency","t":"payment","q":"أنا في السعودية، أدفع بالجنيه ولا بالدولار؟","qe":"I'm in Saudi Arabia, do I pay in EGP or USD?","a":"لو برا مصر السعر بالدولار على جدول الأسعار في الموقع، والفريق بيأكد السعر النهائي لبلدك.","ae":"Outside Egypt the price is in USD on the price table on the site, and the team confirms the final price for your country.","k":"عملة ريال جنيه دولار","ke":"currency riyal egp usd sar","h":0},{"id":"price_instalments","t":"payment","q":"فيه تقسيط؟","qe":"Can I pay in instalments?","a":"الأصل إن الدفع كامل قبل بدء المستوى. التقسيط مش حق تلقائي: بتقدم طلب للإدارة وهي اللي توافق أو ترفض، ولو اتوافق يبقى نص المبلغ قبل أول مستوى ونصه بعده.","ae":"Full payment before the level starts is the default. Instalments aren't automatic: you send a request and the administration approves or declines it. If approved, half is paid before the first level and half after it.","k":"تقسيط أقساط على دفعات","ke":"instalments installments split pay in parts","h":0},{"id":"payment_receipt","t":"payment","q":"بتدوني إيصال أو تأكيد دفع؟","qe":"Do I get a receipt or payment confirmation?","a":"أيوه، تأكيد الدفع بيوصلك على واتساب أو الإيميل، وفي البوابة صف دفع لكل مستحق مع مكان للإيصال. احتفظ بالتأكيد، لأنه أساس أي طلب استرداد أو تأجيل.","ae":"Yes, a payment confirmation reaches you on WhatsApp or by email, and the portal shows a payment row with a receipt slot for each due amount. Keep the confirmation: any refund or postponement request is reviewed against it.","k":"إيصال تأكيد فاتورة","ke":"receipt confirmation invoice proof of payment","h":0},{"id":"price_extra_fees","t":"payment","q":"فيه رسوم تسجيل أو رسوم على الاختبار؟","qe":"Are there registration or test fees?","a":"اختبار تحديد المستوى مجاني، والمواد الرقمية جوه سعر المستوى، ومفيش رسوم تسجيل.","ae":"The placement test is free, the digital materials are inside the level price, and there's no registration fee.","k":"رسوم تسجيل إضافية","ke":"extra fees registration fee hidden","h":0},{"id":"payment_duplicate","t":"payment","q":"دفعت مرتين بالغلط، أعمل إيه؟","qe":"I paid twice by mistake, what now?","a":"الدفع المكرر بيترد كامل من غير أي خصم بعد التحقق منه. كلم الفريق على واتساب وأرسل إثبات الدفعين.","ae":"A duplicate payment is refunded in full with no deduction once it's verified. Message the team on WhatsApp with proof of both payments.","k":"دفعت مرتين مكرر زيادة","ke":"paid twice duplicate double charge","h":0},{"id":"levels_how_many","t":"levels","q":"الكورس كام مستوى؟","qe":"How many levels is the course?","a":"الكورس 12 مستوى في 4 مراحل: 1–3 مبتدئ، 4–6 متوسط، 7–9 ما قبل المتقدم، و10–12 محادثة متقدمة (Advanced Conversation).","ae":"The course is 12 levels: levels 1 to 9 are the main course, and 10 to 12 are Advanced Conversation.","k":"كام مستوى مستويات عدد","ke":"how many levels count","h":0},{"id":"levels_names","t":"levels","q":"إيه أسماء المستويات؟","qe":"What are the level names?","a":"1 التأسيس، 2 التواصل اليومي، 3 التعبير عن نفسك، 4 الثقة، 5 الطلاقة، 6 الإقناع، 7 الطلاقة المتقدمة، 8 الاحتراف، 9 الإتقان، وبعدهم 10 و11 و12 محادثة متقدمة.","ae":"1 Foundations, 2 Everyday Communication, 3 Expressing Yourself, 4 Confidence, 5 Fluency, 6 Persuasion, 7 Advanced Fluency, 8 Professional, 9 Mastery, then 10, 11 and 12 are Advanced Conversation.","k":"أسماء المستويات اسم","ke":"level names list","h":0},{"id":"levels_advanced","t":"levels","q":"إيه المستويات 10 و11 و12؟","qe":"What are levels 10, 11 and 12?","a":"محادثة متقدمة: 10 لمين عنده أساسيات بس بيتلخبط أو بيترجم في دماغه وهو بيتكلم، 11 لمين بيتكلم جمل بسيطة وعايز يعبر عن رأيه ويحكي، و12 لمين مستواه كويس وعايز إنجليزي للشغل والدراسة والسفر ونقاش واثق.","ae":"Advanced Conversation: 10 is for someone with basics who freezes or translates in their head while speaking, 11 for someone who speaks in simple sentences and wants to give opinions and tell stories, and 12 for someone already fluent who wants English for work, study and travel and confident discussion.","k":"متقدم advanced 10 11 12 محادثة متقدمة","ke":"advanced 10 11 12 conversation","h":0},{"id":"levels_meaning_1","t":"levels","q":"المستوى الأول معناه إيه؟","qe":"What does level 1 cover?","a":"التأسيس: نطق صح من أول يوم، تعرّف نفسك، وتتعامل في المواقف اليومية البسيطة.","ae":"Foundations: correct pronunciation from day one, introducing yourself, and handling simple everyday situations.","k":"المستوى الأول تأسيس","ke":"level one foundations beginner","h":0},{"id":"levels_meaning_mid","t":"levels","q":"المستويات اللي في النص دي إيه؟","qe":"What are the middle levels about?","a":"4 الثقة: تتكلم بثقة في محادثات أطول. 5 الطلاقة: تتكلم من غير ما تقف. 6 الإقناع: تعبّر وتقنع. 7 الطلاقة المتقدمة: تتكلم في أي موضوع حتى المعقد.","ae":"4 Confidence: speak with confidence in longer conversations. 5 Fluency: speak without stopping. 6 Persuasion: express and persuade. 7 Advanced Fluency: talk about any topic, even complex ones.","k":"المستويات النص ثقة طلاقة إقناع","ke":"middle levels confidence fluency persuasion","h":0},{"id":"levels_business","t":"levels","q":"فيه إنجليزي للشغل؟","qe":"Is there Business English?","a":"المستوى 8 الاحتراف هو اللي فيه إنجليزي الشغل: اجتماعات، مكالمات، مقابلات، وإيميلات.","ae":"Level 8, Professional, is where work English sits: meetings, calls, interviews and emails.","k":"بيزنس شغل انجليزي شغل","ke":"business english work professional","h":0},{"id":"levels_per_level_content","t":"levels","q":"كل مستوى فيه إيه؟","qe":"What's in each level?","a":"كل مستوى شهر: 8 محاضرات لايف على Zoom، محاضرتين في الأسبوع، 90 دقيقة في الجروب و60 في البرايفت، ومعاهم متابعة يومية على الموقع وأنشطة يومية ومشروع في نهاية المستوى.","ae":"Each level is one month: 8 live sessions on Zoom, two a week, 90 minutes in a group and 60 in Private, plus daily follow-up on the site, daily activities and an end-of-level project.","k":"المستوى فيه إيه محاضرات","ke":"level content sessions what happens","h":0},{"id":"levels_total_duration","t":"levels","q":"الكورس كله كام شهر؟","qe":"How long is the whole course?","a":"12 مستوى، كل مستوى شهر. مش لازم تاخدهم كلهم مرة واحدة، تقدر تبدأ بمستوى أو تلاتة وتكمل بعد كده.","ae":"12 levels, one month each. You don't have to take them all at once: you can start with one level or three and continue later.","k":"كام شهر المدة الكورس كله","ke":"how long duration total months","h":0},{"id":"levels_cefr","t":"levels","q":"المستويات دي مكافئة لـ A1 B2 C1؟","qe":"Do the levels map to A1, B2, C1?","a":"إحنا بنسمي المستويات «المستوى 1» لحد «المستوى 12»، واختبار تحديد المستوى بيحدد مستواك من 1 لـ12. مفيش كود CEFR في الكلام مع الطلبة.","ae":"We name the levels level 1 to level 12, and the placement test places you from 1 to 12. We don't use CEFR codes with students.","k":"CEFR A1 A2 B1 B2 C1 C2 معادل","ke":"cefr a1 b1 b2 c1 equivalent","h":0},{"id":"after_level_9","t":"levels","q":"لو خلصت المستوى 9، بعدها إيه؟","qe":"What comes after level 9?","a":"بعد 9 فيه 10 و11 و12 محادثة متقدمة، وبعدها تقدر تاخد تحضير الآيلتس لو محتاج درجة.","ae":"After 9 come 10, 11 and 12, Advanced Conversation, and after that IELTS preparation if you need a band.","k":"خلصت التسعة بعد كده","ke":"after level 9 finish next","h":0},{"id":"placement_how","t":"placement","q":"إزاي أعرف مستواي؟","qe":"How do I find my level?","a":"باختبار تحديد المستوى المجاني على الموقع. نتيجته بتحدد مستواك من 1 لـ12، وبعدها بنسجّل بياناتك عشان نحفظ النتيجة.","ae":"With the free placement test on the site. Its result sets your level from 1 to 12, and then you register your details so the result is saved.","k":"تحديد المستوى اختبار مستواي","ke":"placement test level find my level","h":0},{"id":"placement_free","t":"placement","q":"اختبار المستوى بفلوس؟","qe":"Does the placement test cost anything?","a":"لأ، مجاني بالكامل، ومش محتاج حساب عشان تبدأه.","ae":"No, it's completely free, and you don't need an account to start it.","k":"مجاني بفلوس","ke":"free cost placement","h":0},{"id":"placement_time","t":"placement","q":"الاختبار بياخد وقت قد إيه؟ وكام سؤال؟","qe":"How long does the test take, and how many questions?","a":"قصير: من 20 لـ28 سؤال ومهمة كتابة صغيرة، أقل من 10 دقايق.","ae":"Short: 20 to 28 questions plus a short writing task, under 10 minutes.","k":"كام سؤال وقت الاختبار","ke":"how many questions time minutes","h":0},{"id":"placement_accuracy","t":"placement","q":"الاختبار ده دقيق؟","qe":"Is the test accurate?","a":"الأسئلة بتتدرج مع مستواك: بتبدأ سهلة، والسؤال اللي بعده بيتحدد على حسب إجابتك. ولو مش متأكد من سؤال تقدر تعديه بدل ما تخمّن.","ae":"Questions adapt to your level: they start easy and each next question follows your answer. If you're not sure about a question you can skip it instead of guessing.","k":"دقيق صحيح نتيجة","ke":"accurate reliable result","h":0},{"id":"placement_beginner","t":"placement","q":"أنا مبتدئ خالص، أعمل إيه؟","qe":"I'm a total beginner, what do I do?","a":"مفيش مشكلة، هتاخد الاختبار وهيوصل معاك للمستوى المناسب، والمستوى 1 التأسيس مبني للناس اللي بتبدأ من الصفر.","ae":"No problem: take the test and it will place you correctly. Level 1, Foundations, is built for people starting from zero.","k":"مبتدئ صفر مش عارف حاجة","ke":"beginner zero start from scratch","h":0},{"id":"placement_skip","t":"placement","q":"أنا مستواي كويس، لازم أبدأ من المستوى الأول؟","qe":"I'm already good, must I start at level 1?","a":"لأ. الاختبار بيرشحلك المستوى المناسب، فتبدأ من مستواك مش من الأول.","ae":"No. The test suggests your level, so you start where you are, not at level 1.","k":"مستواي كويس أتخطى","ke":"skip advanced start higher","h":0},{"id":"placement_top","t":"placement","q":"النتيجة طلعت 10 أو 11 أو 12، أعمل إيه؟","qe":"My result came out 10, 11 or 12, what now?","a":"المستويات 10 لـ12 بتتحدد بجلسة مع خبير من STEPSY، والفريق بيتواصل معاك لتحديد الجلسة. مش محتاج تبدأ من مستوى أقل.","ae":"Levels 10 to 12 are placed in a session with a STEPSY expert, and the team contacts you to set it. You don't need to start from a lower level.","k":"النتيجة عالية خبير جلسة","ke":"result 10 11 12 expert session high","h":0},{"id":"placement_wrong","t":"placement","q":"حسيت إن المستوى مش مناسب ليا؟","qe":"What if the level turns out wrong for me?","a":"لو اتضح في أول محاضرتين إن المستوى أعلى أو أقل منك، بننقلك للمستوى الصح مرة واحدة مجانًا.","ae":"If the first two sessions show the level is above or below you, we move you to the right one once, free.","k":"المستوى مش مناسب نقل","ke":"wrong level move change level","h":0},{"id":"course_group_size","t":"course_details","q":"الحصة كام طالب؟","qe":"How many students in a session?","a":"الجروب من 3 لـ6 طلاب بس، وكل واحد بيتكلم في كل محاضرة.","ae":"The group is only 3 to 6 students, and everyone speaks in every session.","k":"كام طالب المجموعة عدد","ke":"how many students group size","h":0},{"id":"course_project","t":"course_details","q":"فيه واجب أو مشروع؟","qe":"Is there homework or a project?","a":"فيه أنشطة يومية بين المحاضرات، ومشروع في نهاية كل مستوى، وتقييم محادثة. النتيجة بتوصلك مع ملاحظات على مستواك.","ae":"There are daily activities between sessions, an end-of-level project and a speaking assessment. Your result reaches you with notes on your level.","k":"واجب مشروع هوم ورك","ke":"homework project assignment","h":0},{"id":"private_vs_group","t":"course_details","q":"إيه الفرق بين الجروب والبرايفت؟","qe":"What's the difference between Group and Private?","a":"الجروب 3 لـ6 طلاب، محاضرة 90 دقيقة، وسعر أقل. البرايفت محاضرة 60 دقيقة، خطة ومادة مخصصة لك، ومتابعة فردية بعد كل محاضرة، ومواعيد مرنة.","ae":"Group is 3 to 6 students, a 90-minute session, and a lower price. Private is a 60-minute session, a plan and material built for you, individual follow-up after each session, and flexible times.","k":"الفرق جروب برايفت","ke":"difference group private","h":0},{"id":"private_session_length","t":"course_details","q":"محاضرة البرايفت كام دقيقة؟","qe":"How long is a Private session?","a":"60 دقيقة، والجروب 90 دقيقة.","ae":"60 minutes, while a group session is 90 minutes.","k":"مدة البرايفت كام دقيقة","ke":"private session length minutes","h":0},{"id":"private_materials","t":"course_details","q":"البرايفت فيه مواد؟","qe":"Does Private include materials?","a":"أيوه، المادة والخطة مصممة مخصوص ليك، ومشمولة في السعر.","ae":"Yes, the plan and material are built for you and included in the price.","k":"مواد برايفت ماتيريال","ke":"private material books","h":0},{"id":"course_switch_plan","t":"course_details","q":"ممكن أبدأ جروب وأكمل برايفت؟","qe":"Can I start in a group and continue Private?","a":"أيوه، التحويل بين الخطتين قبل بدء المستوى بموافقة كتابية من STEPSY، مع تسوية فرق السعر دفعًا أو رصيدًا.","ae":"Yes, you can switch between plans before a level starts with written approval from STEPSY, settling the price difference by payment or credit.","k":"تحويل جروب برايفت غيرت","ke":"switch plan change group private","h":0},{"id":"course_seats","t":"course_details","q":"فيه أماكن فاضية في المجموعة؟","qe":"Are there seats left in a group?","a":"عدد الأماكن بيتغير مع كل مجموعة، والفريق يأكدلك المتاح دلوقتي على واتساب.","ae":"Seats change with every group, and the team confirms what's open right now on WhatsApp.","k":"أماكن فاضية مقاعد متاح","ke":"seats available spots open","h":0},{"id":"language_of_course","t":"course_details","q":"الشرح بالعربي ولا بالإنجليزي؟","qe":"Is the teaching in Arabic or English?","a":"الشرح بيبدأ بالعربي مع الإنجليزي في المستويات الأولى، وبيزيد الإنجليزي كل ما تطلع مستوى. البرايفت بيتظبط على حسب مستواك.","ae":"Teaching starts with Arabic alongside English in the early levels, and English grows as you move up. Private is set to your level.","k":"الشرح عربي انجليزي لغة","ke":"language arabic english teaching","h":0},{"id":"books_format","t":"course_details","q":"المواد PDF ولا مطبوعة؟","qe":"Are the materials PDF or printed?","a":"المواد رقمية، بتوصلك مع مستواك على الموقع.","ae":"The materials are digital and come with your level on the site.","k":"كتب PDF مطبوعة ورق","ke":"books pdf printed paper","h":0},{"id":"online_only","t":"course_details","q":"الكورس أونلاين بس ولا فيه فرع؟","qe":"Is it online only or is there a branch?","a":"المحاضرات لايف على Zoom، فتقدر تحضر من أي مكان. مفيش فرع حضوري.","ae":"Sessions are live on Zoom, so you can join from anywhere. There's no physical branch.","k":"فرع سنتر حضوري","ke":"branch centre in person","h":0},{"id":"online_requirements","t":"course_details","q":"محتاج نت قوي أو لابتوب؟","qe":"Do I need fast internet or a laptop?","a":"المحاضرات على Zoom، فالأفضل نت ثابت. الموبايل ينفع، والكاميرا لازم تكون مفتوحة لأن التقييم قايم على الكلام.","ae":"Sessions run on Zoom, so a stable connection is best. A phone works, and the camera must stay on because assessment is based on speaking.","k":"نت لابتوب موبايل انترنت","ke":"internet laptop phone connection","h":0},{"id":"schedule_next_group","t":"schedule","q":"امتى بتبدأ المجموعة الجديدة؟","qe":"When does the next group start?","a":"الدفعات الجديدة بتبدأ أول الشهر أو نصه، والاتنين متاحين. الفريق بيأكدلك أقرب بداية متاحة.","ae":"New batches start at the beginning or the middle of the month, both available. The team confirms the nearest start.","k":"امتى بداية الدفعة الجديدة","ke":"when next batch start date","h":0},{"id":"schedule_days","t":"schedule","q":"الحصص يوم إيه في الأسبوع؟","qe":"Which days are the sessions?","a":"جدول المجموعات واحد من تلاتة: السبت والتلات، أو الحد والأربع، أو الاتنين والخميس.","ae":"Group days are one of three pairs: Saturday and Tuesday, Sunday and Wednesday, or Monday and Thursday.","k":"أيام الحصص الجدول","ke":"days schedule weekly","h":0},{"id":"schedule_lecture_length","t":"schedule","q":"المحاضرة كام ساعة؟","qe":"How long is a session?","a":"المحاضرة الجماعية 90 دقيقة (ساعة ونص)، والبرايفت 60 دقيقة (ساعة).","ae":"A group session is 90 minutes, and Private is 60 minutes.","k":"المحاضرة كام دقيقة ساعة مدة","ke":"session length minutes hour","h":0},{"id":"schedule_times","t":"schedule","q":"المحاضرات الساعة كام؟","qe":"What time are the sessions?","a":"الوقت بيتحدد مع كل مجموعة وبيتأكد لك كتابة قبل البدء، والفريق يقولك المواعيد المتاحة دلوقتي.","ae":"The time is set per group and confirmed to you in writing before you start; the team tells you what's open now.","k":"الساعة كام التوقيت ميعاد","ke":"what time hours timing","h":0},{"id":"schedule_missed","t":"schedule","q":"لو فاتتني حصة؟","qe":"What if I miss a session?","a":"الحد الأقصى للغياب محاضرتين من 8. المحاضرة الجماعية مش بتتأجل بسبب غيابك، وبيوصلك خلاصة المحاضرة والأنشطة، والمتابعة اليومية مستمرة.","ae":"The maximum absence is two sessions out of 8. A group session isn't postponed because you missed it: you get the session summary and its activities, and daily follow-up continues.","k":"فاتتني غبت غياب","ke":"missed missed session absence","h":0},{"id":"schedule_private_flexible","t":"schedule","q":"ممكن أختار وقت المحاضرة؟","qe":"Can I choose the session time?","a":"في البرايفت أيوه، المواعيد مرنة وبتتفق عليها وتتثبت كتابة قبل البدء. في الجروب المواعيد ثابتة مع المجموعة.","ae":"In Private yes: times are flexible, agreed and confirmed in writing before you start. In a group the times are fixed with the group.","k":"أختار الوقت ميعاد يناسبني","ke":"choose time flexible schedule","h":0},{"id":"group_daytime","t":"schedule","q":"فيه مجموعات نهارية؟","qe":"Are there daytime groups?","a":"المواعيد بتتحدد مع كل مجموعة، والفريق يقولك لو فيه مجموعة بموعد نهاري متاح.","ae":"Times are set per group, and the team tells you if a daytime group is open.","k":"نهاري صباحي","ke":"daytime morning group","h":0},{"id":"attendance_limit","t":"attendance","q":"كام محاضرة أقدر أغيبها؟","qe":"How many sessions can I miss?","a":"محاضرتان من 8 في المستوى. لو زادت، المستوى مش بيتحسب مكتمل للشهادة، وبيتظبط معاك خطة تعويض أو إعادة.","ae":"Two sessions out of 8 per level. Beyond that the level doesn't count as complete for the certificate, and a make-up or repeat plan is agreed with you.","k":"غياب حد أقصى","ke":"absence limit max","h":0},{"id":"attendance_late","t":"attendance","q":"لو اتأخرت؟","qe":"What if I'm late?","a":"الدخول متاح لحد 15 دقيقة من بداية المحاضرة، والتأخير أكتر من كده بيتسجل غياب.","ae":"You can join up to 15 minutes after the start, and arriving later than that counts as absent.","k":"تأخير اتأخرت","ke":"late arriving","h":0},{"id":"attendance_camera","t":"attendance","q":"لازم الكاميرا مفتوحة؟","qe":"Do I have to keep the camera on?","a":"أيوه، الكاميرا مفتوحة في محاضرات المحادثة لأن التقييم قايم على الكلام والتفاعل. أي استثناء لظرف خاص بيتفق عليه مع المدرب قبل المحاضرة.","ae":"Yes, the camera stays on in conversation sessions because assessment is based on speaking and interaction. Any exception is agreed with the trainer before the session.","k":"كاميرا فيديو","ke":"camera video on","h":0},{"id":"certificate_available","t":"certificate","q":"بتدوا شهادة في نهاية الكورس؟","qe":"Do you give a certificate?","a":"بعد اجتياز كل مستوى بتاخد شهادة إتمام رقمية من STEPSY مجانًا، بشرطين: حضور 75% على الأقل، واجتياز تقييم نهاية المستوى ومشروعه.","ae":"After passing each level you get a free digital completion certificate from STEPSY, on two conditions: at least 75% attendance and passing the end-of-level assessment and project.","k":"شهادة سيرتفيكيت","ke":"certificate cert","h":0},{"id":"certificate_value","t":"certificate","q":"الشهادة معتمدة؟","qe":"Is the certificate accredited?","a":"الشهادة بتوثّق إتمامك المستوى عندنا وعدد ساعاته. هي مش شهادة معتمدة دوليًا، ومش بديل لدرجة آيلتس.","ae":"The certificate documents that you completed the level with us and its hours. It's not internationally accredited, and not a substitute for an IELTS score.","k":"معتمدة دوليًا معترف","ke":"accredited recognised international","h":0},{"id":"certificate_how","t":"certificate","q":"أطلب الشهادة إزاي وبتاخد وقت قد إيه؟","qe":"How do I get the certificate, and how long does it take?","a":"بتطلبها خلال 6 شهور من نهاية المستوى، وبتصدر خلال 5 أيام عمل من الطلب، وبتوصلك أونلاين وجاهزة للطباعة.","ae":"You request it within 6 months of the level ending, and it's issued within 5 working days of the request, delivered online and ready to print.","k":"شهادة طلب اصدار","ke":"certificate request issue","h":0},{"id":"certificate_verify","t":"certificate","q":"ممكن حد يتأكد من الشهادة؟","qe":"Can someone verify my certificate?","a":"الشهادة بتحمل اسمك ورقمك، والفريق يقدر يأكد أي شهادة من سجلاته. اضغط على زرار واتساب تحت.","ae":"The certificate carries your name and ID, and the team can confirm any certificate from its records. Tap the WhatsApp button below.","k":"توثيق تحقق شهادة","ke":"verify verification certificate id","h":1},{"id":"refund_policy","t":"refund","q":"لو مش عاجبني، بيرجعوا فلوس؟","qe":"Can I get a refund?","a":"أيوه، في جدول استرداد منشور في سياسة STEPSY. قبل بدء المستوى بـ3 أيام أو أكتر: المبلغ بعد خصم 10% رسوم إدارية، أو تحويل كامل 100% رصيد لدفعة قادمة.","ae":"Yes, there's a published refund table in the STEPSY policy. Three days or more before the level starts: the amount minus a 10% admin fee, or a full 100% credit for a coming batch.","k":"استرداد فلوس رجع","ke":"refund money back cancel","h":0},{"id":"refund_before_start","t":"refund","q":"لو ألغيت قبل البدء بأقل من 3 أيام؟","qe":"What if I cancel less than 3 days before the start?","a":"بيتخصم 15% من المبلغ.","ae":"15% is deducted from the amount.","k":"أقل من تلات ايام الغاء","ke":"cancel less than 3 days","h":0},{"id":"refund_after_start","t":"refund","q":"لو ألغيت بعد أول محاضرة؟","qe":"What if I cancel after the first session?","a":"لو ألغيت بعد المحاضرة الأولى وقبل التانية، بيترد تمن المحاضرات المتبقية بعد خصم 15% من إجمالي قيمة المستوى. من المحاضرة التانية فصاعدًا مفيش استرداد نقدي، ويفضل لك حق التجميد أو التحويل.","ae":"Cancel after the first session and before the second: the remaining sessions are refunded after a 15% deduction from the level price. From the second session on there's no cash refund, and your right to freeze or transfer stays.","k":"بعد ما بدأت انسحاب","ke":"after start cancel quit","h":0},{"id":"refund_by_us","t":"refund","q":"لو إنتوا اللي لغيتوا الدفعة؟","qe":"What if you cancel the batch?","a":"لو STEPSY لغت الدفعة أو المجموعة مكملتش الحد الأدنى (3 طلاب)، ليك استرداد 100% أو تحويل مجاني لأي دفعة أو خطة، وده اختيارك.","ae":"If STEPSY cancels the batch or the group doesn't reach its minimum of 3 students, you get a 100% refund or a free transfer to any batch or plan, your choice.","k":"لغيتوا ألغيتوا المجموعة","ke":"you cancelled batch cancelled","h":0},{"id":"refund_timing","t":"refund","q":"الاسترداد بياخد وقت قد إيه؟","qe":"How long does a refund take?","a":"من 7 لـ14 يوم عمل من الموافقة على الطلب، ولنفس وسيلة الدفع.","ae":"7 to 14 working days from approval, to the same payment method.","k":"متى الفلوس ترجع مدة","ke":"how long refund timing","h":0},{"id":"refund_freeze","t":"refund","q":"حصل ظرف ومقدرتش أكمل؟","qe":"Something came up and I can't continue?","a":"تأجيل بدء المستوى مرة واحدة مجانًا لو طلبته قبل بدء دفعتك بـ3 أيام على الأقل. وأثناء المستوى، لظرف مفاجئ موثّق تقدر تجمّد المحاضرات المتبقية مرة واحدة وتستكملها في أقرب دفعة، بحد أقصى 6 شهور من تاريخ التجميد.","ae":"Postponing the start of your level once is free if you ask at least 3 days before your batch starts. During the level, for a documented sudden circumstance you can freeze the remaining sessions once and continue in the nearest batch, within 6 months of the freeze date.","k":"تجميد ظرف تأجيل","ke":"freeze postpone circumstance pause","h":0},{"id":"refund_transfer_student","t":"refund","q":"ممكن أحوّل الاشتراك لطالب تاني؟","qe":"Can I transfer my subscription to someone else?","a":"أيوه، مرة واحدة قبل بدء المستوى، والطالب الجديد بيعمل اختبار تحديد المستوى.","ae":"Yes, once, before the level starts, and the new student takes the placement test.","k":"تحويل الاشتراك لشخص","ke":"transfer subscription someone else","h":0},{"id":"refund_repeat_level","t":"refund","q":"لو ماجتزش المستوى؟","qe":"What if I don't pass the level?","a":"لك إعادة واحدة مجانية للمشروع أو تقييم المحادثة خلال 7 أيام من إعلان النتيجة. لو ماجتزش بعد الإعادة: بحضور 75% على الأقل تعيد المستوى بنصف سعره، ولو غيابك أكتر من الحد فالإعادة بالسعر الكامل.","ae":"You get one free redo of the project or speaking assessment within 7 days of the result. If you still don't pass: with at least 75% attendance you repeat the level at half price, and if your absence exceeds the limit the repeat is at full price.","k":"ماجتزش رسبت اعادة","ke":"fail failed repeat","h":0},{"id":"refund_trial","t":"refund","q":"ممكن أجرب حصة قبل ما أدفع؟","qe":"Can I try a session before paying?","a":"مفيش حصة تجربة معلنة، والفريق يقولك لو فيه ترتيب ممكن. اللي متاح دايمًا إن اختبار تحديد المستوى مجاني.","ae":"There's no advertised trial session, and the team will tell you whether anything can be arranged. What's always available is the free placement test.","k":"تجربة حصة مجانية","ke":"trial free session try","h":1},{"id":"teacher_who","t":"teachers","q":"مين اللي بيدرّس؟ مصطفى نفسه؟","qe":"Who teaches? Is it Mostafa himself?","a":"مصطفى رضا هو مؤسس STEPSY ومدرّب إنجليزي، وSTEPSY عندها فريق مدرسين معتمدين. توزيع المستويات على المدرسين بيتظبط مع الإدارة.","ae":"Mostafa Reda is the founder of STEPSY and an English trainer, and STEPSY has a team of certified teachers. Which teacher takes which level is arranged by the administration.","k":"مين بيدرس المدرس مصطفى","ke":"who teaches trainer teacher","h":0},{"id":"teacher_certified","t":"teachers","q":"المدرسين معتمدين؟","qe":"Are the teachers certified?","a":"أيوه، مدرسين معتمدين من كامبريدج وعندهم خبرة في التدريس. ومصطفى معاه TTT من جامعة كامبريدج، وTESOL من Arizona State University، وTEFL من London Training College.","ae":"Yes, teachers are Cambridge-certified with teaching experience. Mostafa holds a TTT from the University of Cambridge, a TESOL from Arizona State University, and a TEFL from London Training College.","k":"اعتماد شهادات المدرسين كامبريدج","ke":"certified teachers cambridge qualification","h":0},{"id":"teacher_choose","t":"teachers","q":"ممكن أختار المدرس؟","qe":"Can I choose my teacher?","a":"توزيع المدرسين بيتظبط مع الإدارة حسب الجدول المتاح، والفريق يقولك المتاح ليك. اضغط على زرار واتساب تحت.","ae":"Teacher assignment is arranged by the administration around the available schedule, and the team will tell you what's possible for you. Tap the WhatsApp button below.","k":"أختار المدرس مدرس معين","ke":"choose teacher pick trainer","h":1},{"id":"trust_who","t":"trust","q":"إنتوا مين؟ STEPSY إيه؟","qe":"Who are you? What is STEPSY?","a":"STEPSY شركة تدريب إنجليزي أسسها مصطفى رضا سنة 2020، بتشتغل على إن الإنجليزي مهارة بتتعلم بالكلام والممارسة مش بالحفظ.","ae":"STEPSY is an English training company founded by Mostafa Reda in 2020, built on the idea that English is a skill learned by speaking and practice, not memorising.","k":"مين انتوا الشركة","ke":"who are you company about","h":0},{"id":"trust_legit","t":"trust","q":"إزاي أتأكد إنكم مش نصب؟","qe":"How do I know this is legitimate?","a":"حقيقي إن السؤال مهم. تقدر تشوف الآراء على الموقع، وصفحاتنا على إنستجرام وتيك توك ويوتيوب وفيسبوك، وتكلم الفريق على واتساب قبل أي دفع، وتقرأ سياسة الطالب كاملة على الموقع.","ae":"Fair question. You can see the reviews on the site, our Instagram, TikTok, YouTube and Facebook pages, talk to the team on WhatsApp before paying, and read the full student policy on the site.","k":"نصب ثقة مضمون","ke":"scam legit trust","h":0},{"id":"trust_reviews","t":"trust","q":"فيه آراء طلبة؟","qe":"Are there student reviews?","a":"أيوه، آراء طلبة حقيقية بأسمائهم على الموقع: Rania Magdy، Mohamed Hossam، Ziad Ahmed، Mohamed Kareem.","ae":"Yes, real student reviews with their names on the site: Rania Magdy, Mohamed Hossam, Ziad Ahmed, Mohamed Kareem.","k":"آراء تقييمات ريفيوز","ke":"reviews testimonials","h":0},{"id":"trust_social","t":"trust","q":"عندكم صفحة على السوشيال ميديا؟","qe":"Are you on social media?","a":"أيوه: إنستجرام وتيك توك ويوتيوب @stepsyenglish، وفيسبوك Stepsy English.","ae":"Yes: Instagram, TikTok and YouTube at @stepsyenglish, and Facebook Stepsy English.","k":"سوشيال انستجرام تيك توك فيسبوك","ke":"social instagram tiktok facebook youtube","h":0},{"id":"trust_students_count","t":"trust","q":"درّبتوا كام طالب؟","qe":"How many students have you trained?","a":"أكتر من 5,800 طالب، وأكتر من 50 مدرس اتدربوا معانا.","ae":"More than 5,800 students, and more than 50 teachers trained with us.","k":"كام طالب عدد","ke":"how many students count","h":0},{"id":"register_how","t":"register","q":"أحجز إزاي؟","qe":"How do I book?","a":"اعمل اختبار المستوى على الموقع، وبعده املأ فورم التسجيل: اسمك ورقم واتساب والخطة. الفريق بيكلمك بعدها لتأكيد المستوى والبداية والدفع.","ae":"Take the placement test on the site, then fill the sign-up form: your name, WhatsApp number and plan. The team contacts you after that to confirm the level, the start and the payment.","k":"أحجز تسجيل اسجل","ke":"book register sign up","h":0},{"id":"register_what_happens","t":"register","q":"بعد ما أسجل، بيحصل إيه؟","qe":"What happens after I sign up?","a":"تسجيلك بيوصل للفريق، وهما بيكلموك على واتساب لتأكيد المستوى والمواعيد والدفع، وبعدها بيتعمل لك حساب على البوابة.","ae":"Your sign-up reaches the team, they contact you on WhatsApp to confirm the level, times and payment, and then your portal account is created.","k":"بعد التسجيل الخطوات","ke":"after signup next steps","h":0},{"id":"register_contact","t":"register","q":"عايز أكلم حد من الفريق.","qe":"I want to talk to someone from the team.","a":"اضغط على زرار «كلمنا على واتساب» تحت، وهتكلم الفريق مباشرة.","ae":"Tap the 'Chat with us on WhatsApp' button below and you'll talk to the team directly.","k":"أكلم حد تواصل واتساب","ke":"contact talk team whatsapp","h":0},{"id":"register_docs","t":"register","q":"محتاج أجهز ورق أو صورة؟","qe":"Do I need documents or a photo?","a":"لأ، التسجيل بيطلب اسمك ورقم واتساب وإيميل اختياري. مفيش ورق.","ae":"No, sign-up asks for your name, WhatsApp number and an optional email. No documents.","k":"ورق مستندات صورة","ke":"documents papers id photo","h":0},{"id":"age_limit","t":"register","q":"فيه سن معين؟","qe":"Is there an age limit?","a":"مفيش حد أدنى واحد ثابت: عندنا كورس للأطفال وكورس للكبار، وسن القبول في كورس الأطفال بيتظبط مع الإدارة قبل الحجز.","ae":"There is no single fixed minimum: we run a kids course and an adults course, and the starting age for the kids course is arranged with the admin before booking.","k":"سن عمر صغير كبير","ke":"age limit minimum old young","h":0},{"id":"kids_course","t":"kids","q":"عندكم كورس للأطفال؟","qe":"Do you have a kids course?","a":"أيوة، عندنا كورس للأطفال. تفاصيله وسن القبول فيه بيتظبطوا مع الإدارة قبل الحجز — اضغط على زرار واتساب تحت.","ae":"Yes, we run a kids course. Its details and starting age are arranged with the admin before booking — tap the WhatsApp button below.","k":"أطفال ولاد صغيرين","ke":"kids children","h":1},{"id":"exam_ielts","t":"exams","q":"عندكم كورس IELTS؟","qe":"Do you have an IELTS course?","a":"أيوه، تحضير آيلتس برايفت أونلاين، أكاديميك وجينرال، 8 أسابيع و24 محاضرة لايف + امتحانين محاكاة كاملين. صفحة الكورس على الموقع فيها كل التفاصيل.","ae":"Yes: private online IELTS preparation, Academic and General, 8 weeks with 24 live sessions plus two full mock tests. The course page on the site has the details.","k":"آيلتس ايلتس IELTS","ke":"ielts exam preparation","h":0},{"id":"exam_ielts_price","t":"exams","q":"الآيلتس بكام؟","qe":"How much is IELTS?","a":"12,900 جنيه داخل مصر، و290 دولار من برا مصر. رسوم اختبار الآيلتس نفسها مش داخلة، وبتتدفع للمركز مباشرة.","ae":"12,900 EGP inside Egypt and $290 outside Egypt. The IELTS test fee itself isn't included; it's paid to the test centre directly.","k":"آيلتس سعر تكلفة","ke":"ielts price cost","h":0},{"id":"exam_ielts_level","t":"exams","q":"مستوايا أقل من B1، ينفع آيلتس؟","qe":"My level is below B1, can I do IELTS?","a":"ابدأ بالكورس الأساسي، ولما توصل المستوى الرابع ابقى تعالى للآيلتس.","ae":"Start with the main course, and come to IELTS when you reach level 4.","k":"آيلتس مستوى ضعيف","ke":"ielts level low b1","h":0},{"id":"exam_school","t":"exams","q":"عندكم تأسيس لطلاب المدارس؟","qe":"Do you help school students?","a":"أيوه موجود، بس محتاج تنسيق مع الإدارة حسب الصف الدراسي. كلمنا على واتساب ونظبطها معاك.","ae":"Yes, we have a course for school students; it's arranged with the admin team according to the student's grade. Message us on WhatsApp and we'll sort it out.","k":"مدارس المدارس طلبة المدارس","ke":"school students","h":0},{"id":"business_english_course","t":"exams","q":"فيه كورس Business English منفصل؟","qe":"Is there a separate Business English course?","a":"إنجليزي الشغل جوه المستوى 8 (الاحتراف)، ومش كورس منفصل.","ae":"Work English sits inside level 8, Professional, in the main course; it isn't a separate course.","k":"بيزنس انجليزي شغل كورس","ke":"business english separate","h":0},{"id":"speaking_focus","t":"speaking","q":"الكورس بيركز على المحادثة؟","qe":"Is the course focused on speaking?","a":"أيوه. كل محاضرة مبنية على محادثة حقيقية ومواقف من حياتك وشغلك، مع تصحيح فوري.","ae":"Yes. Every session is built on real conversation and situations from your life and work, with instant correction.","k":"محادثة كلام سبيكينج","ke":"speaking conversation focus","h":0},{"id":"speaking_scared","t":"speaking","q":"أنا بخاف أتكلم وبنسى الكلام.","qe":"I'm afraid to speak and I forget the words.","a":"ده أكتر حاجة بنشتغل عليها. الجروب 3 لـ6 طلاب بس، وكل واحد بيتكلم في كل محاضرة، والتصحيح بيجي في اللحظة.","ae":"That's exactly what we work on. The group is only 3 to 6 students, everyone speaks in every session, and correction happens on the spot.","k":"خوف خايف أتكلم","ke":"afraid scared speaking fear","h":0},{"id":"speaking_memorising","t":"speaking","q":"بحفظ كلمات وبنساها على طول.","qe":"I memorise words and forget them right away.","a":"لأن الحفظ لوحده مش بيثبت. إحنا بنشتغل بالكلام والممارسة: الكلمة بتتثبت لما تستخدمها في محادثة وتتصحح في اللحظة.","ae":"Because memorising alone doesn't stick. We work by speaking and practice: a word sticks when you use it in a conversation and get corrected on the spot.","k":"حفظ بحفظ كلمات","ke":"memorise vocabulary forget","h":0},{"id":"speaking_practice_between","t":"speaking","q":"هتدربوني على الكلام بين المحاضرات؟","qe":"Do you practise me between sessions?","a":"أيوه، في متابعة وتصحيح يومي على الموقع وأنشطة يومية بين المحاضرات.","ae":"Yes: daily follow-up and correction on the site, plus daily activities between sessions.","k":"بين الحصص متابعة","ke":"between sessions practice follow up","h":0},{"id":"speaking_understand_not_speak","t":"speaking","q":"أنا بفهم كويس بس مش بعرف أتكلم.","qe":"I understand well but I can't speak.","a":"ده أشهر موقف عندنا. الفهم بييجي من الاستماع، والكلام بيتعلم بالكلام: محاضرات محادثة، ومجموعة صغيرة، وتصحيح فوري.","ae":"That's the most common situation we see. Understanding comes from listening, and speaking is learned by speaking: conversation sessions, a small group, instant correction.","k":"بفهم مش بعرف أتكلم","ke":"understand but can't speak","h":0},{"id":"goal_call_center","t":"speaking","q":"محتاج إنجليزي للكول سنتر أو للشغل.","qe":"I need English for a call centre or work.","a":"المستوى 8 الاحتراف معمول لكده: اجتماعات ومكالمات ومقابلات وإيميلات. ولو هدفك وظيفة معينة، قول للفريق عشان يظبط الخطة.","ae":"Level 8, Professional, is built for that: meetings, calls, interviews and emails. If you're targeting a specific job, tell the team so the plan fits.","k":"كول سنتر شغل وظيفة","ke":"call center work job","h":0},{"id":"goal_travel","t":"speaking","q":"عايز إنجليزي للسفر.","qe":"I want English for travel.","a":"المستويات الأولى بتغطي المواقف اليومية: مطعم، مواصلات، سؤال عن الطريق، وحجز. ولو عندك سفر قريب، قول للفريق.","ae":"The early levels cover everyday situations: restaurants, transport, asking directions and booking. If you have a trip coming, tell the team.","k":"سفر مطار حجز فندق","ke":"travel airport hotel trip","h":0},{"id":"goal_university","t":"speaking","q":"أنا طالب جامعة وضعيف في الإنجليزي.","qe":"I'm a university student and weak in English.","a":"ابدأ باختبار المستوى، وهو هيقولك تبدأ من كام. ولو هدفك الدراسة أو البحث، المستويات المتقدمة بتغطي الكلام الأكاديمي والمناقشة.","ae":"Start with the placement test, which tells you where to begin. If your goal is study or research, the advanced levels cover academic speaking and discussion.","k":"جامعة طالب كلية دراسة","ke":"university student college study","h":0},{"id":"goal_find_job","t":"speaking","q":"عايز أتعلم إنجليزي عشان ألاقي شغل أحسن.","qe":"I want better English to find a better job.","a":"هدف واضح. المستوى 8 الاحتراف معمول لإنجليزي الشغل، ولو هدفك وظيفة معينة الفريق يظبط الخطة على كده.","ae":"Clear goal. Level 8, Professional, is built for work English, and if you're targeting a specific job the team will fit the plan to it.","k":"شغل وظيفة أحسن","ke":"job better work career","h":0},{"id":"objection_tried_before","t":"objections","q":"جربت كورسات قبل كده ومفيش فايدة.","qe":"I've tried courses before and nothing worked.","a":"بيحصل كتير لما تكون المجموعة كبيرة أو مفيش متابعة. هنا الجروب 3 لـ6 طلاب، وكل واحد بيتكلم، وفيه متابعة وتصحيح يومي على الموقع.","ae":"That happens a lot when the group is big or there's no follow-up. Here the group is 3 to 6 students, everyone speaks, and there's daily follow-up and correction on the site.","k":"جربت قبل كده مفيش فايدة","ke":"tried before didn't work","h":0},{"id":"objection_dont_know_start","t":"objections","q":"مش عارف أبدأ منين.","qe":"I don't know where to start.","a":"ابدأ باختبار تحديد المستوى، مجاني وأقل من 10 دقايق، وهو يقولك تبدأ من أنهي مستوى.","ae":"Start with the placement test: it's free, under 10 minutes, and it tells you the level to start from.","k":"مش عارف أبدأ","ke":"don't know where to start","h":0},{"id":"objection_no_time","t":"objections","q":"مش هعرف ألتزم.","qe":"I won't be able to commit.","a":"ده سبب وجود المتابعة اليومية والمجموعة الصغيرة. ولو مواعيدك مضغوطة، البرايفت أنسب لأن مواعيده مرنة.","ae":"That's why the daily follow-up and the small group exist. If your schedule is tight, Private fits better because its times are flexible.","k":"مش هعرف ألتزم وقت","ke":"commitment time busy","h":0},{"id":"time_busy","t":"time","q":"أنا مشغول جدًا في الشغل، ينفع؟","qe":"I'm very busy at work, does it work?","a":"لو مشغول بشكل ثابت، البرايفت أنسب: محاضرة 60 دقيقة ومواعيد مرنة تتفق عليها. الجروب محاضرة 90 دقيقة في مواعيد ثابتة.","ae":"If you're consistently busy, Private fits better: a 60-minute session with flexible times you agree. A group is 90 minutes at fixed times.","k":"مشغول وقت ضيق","ke":"busy work schedule","h":0},{"id":"time_daily","t":"time","q":"محتاج وقت قد إيه في اليوم؟","qe":"How much time do I need per day?","a":"المستوى فيه محاضرتين في الأسبوع، ومعاهم أنشطة يومية ومتابعة على الموقع. الوقت اليومي بيتظبط على حسب التزامك.","ae":"A level has two sessions a week, plus daily activities and follow-up on the site. The daily time depends on how much you put in.","k":"وقت يومي كام ساعة","ke":"time daily hours","h":0},{"id":"difficulty_hard","t":"difficulty","q":"الكورس صعب؟","qe":"Is the course hard?","a":"لأ، بتبدأ من مستواك اللي الاختبار بيرشحه، وكل مستوى مبني على اللي قبله. ولو المستوى طلع مش مناسب في أول محاضرتين، بننقلك مجانًا.","ae":"No: you start at the level the test suggests, and each level builds on the one before. If the level turns out wrong in the first two sessions, we move you free.","k":"صعب صعوبة","ke":"hard difficult","h":0},{"id":"age_older","t":"kids","q":"أنا كبير في السن، ينفع أتعلم؟","qe":"I'm older, can I still learn?","a":"طبعًا. الإنجليزي مهارة بتتعلم بالكلام والممارسة، مش مرتبطة بسن.","ae":"Of course. English is a skill learned by speaking and practice; age isn't the limit.","k":"كبير سن عجوز","ke":"old age older","h":0},{"id":"online_effective","t":"online","q":"الأونلاين فعّال زي السنتر؟","qe":"Is online as effective as in person?","a":"في المحاضرة كل واحد بيتكلم، والجروب 3 لـ6 طلاب، والتصحيح فوري، والمتابعة اليومية على الموقع.","ae":"In the session everyone speaks, the group is 3 to 6 students, correction is instant, and follow-up happens daily on the site.","k":"أونلاين فعال","ke":"online effective","h":0},{"id":"location_anywhere","t":"online","q":"أنا مش في القاهرة، ينفع؟","qe":"I'm not in Cairo, does that work?","a":"أيوه، المحاضرات لايف على Zoom فتقدر تحضر من أي مكان، ولو برا مصر السعر بالدولار.","ae":"Yes: sessions are live on Zoom so you can join from anywhere, and outside Egypt the price is in USD.","k":"مش في القاهرة محافظة صعيد","ke":"not in cairo outside city","h":0},{"id":"offtopic_french","t":"offtopic","q":"عايز أتعلم فرنساوي.","qe":"I want to learn French.","a":"إحنا متخصصين في الإنجليزي بس، فمش هقدر أساعدك في الفرنساوي.","ae":"We only teach English, so I can't help with French.","k":"فرنساوي ألماني لغة","ke":"french german language","h":0},{"id":"offtopic_jobs","t":"offtopic","q":"عندكم شغل؟ أنا مدرس إنجليزي.","qe":"Are you hiring? I'm an English teacher.","a":"ده سؤال الفريق. اضغط على زرار واتساب تحت وهما يوجهوك.","ae":"That's a question for the team. Tap the WhatsApp button below and they'll point you right.","k":"شغل مدرس توظيف","ke":"jobs hiring teacher","h":0},{"id":"bot_about","t":"bot","q":"إنت بوت ولا حد حقيقي؟","qe":"Are you a bot or a real person?","a":"أنا مساعد STEPSY على الموقع، بجاوب على أسئلة الكورسات والأسعار والمستويات. ولو محتاج حد من الفريق، زرار واتساب تحت.","ae":"I'm the STEPSY assistant on the site, answering questions about courses, prices and levels. If you need the team, the WhatsApp button is below.","k":"بوت روبوت","ke":"bot robot ai","h":0},{"id":"bot_handoff","t":"bot","q":"مش لاقي إجابة سؤالي.","qe":"I can't find my answer.","a":"معلش، ده سؤال الفريق يجاوبك عليه أدق مني. اضغط على زرار واتساب تحت.","ae":"Sorry, that one is better answered by the team. Tap the WhatsApp button below.","k":"مش لاقي إجابة","ke":"no answer can't find","h":0},{"id":"student_portal","t":"register","q":"فيه بوابة للطالب؟","qe":"Is there a student portal?","a":"أيوه، بعد ما تسجل بيتعمل لك حساب على البوابة، وبتلاقي فيه محاضراتك وواجباتك وحضورك ومدفوعاتك، وشات مع مدرسك والإدارة.","ae":"Yes: once you're registered you get a portal account with your sessions, homework, attendance and payments, and a chat with your teacher and the admin.","k":"بوابة حساب الطالب","ke":"portal account student page","h":0},{"id":"chat_students","t":"register","q":"ممكن أتكلم مع طلبة تانية؟","qe":"Can I chat with other students?","a":"الشات في البوابة بينك وبين مدرسك والإدارة، مش بين الطلبة.","ae":"The portal chat is between you, your teacher and the admin, not between students.","k":"شات طلبة زمايل","ke":"chat students classmates","h":0}];
function bnNorm(s){
  return String(s||'').toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
    .replace(/[\u0623\u0625\u0622]/g,'\u0627')
    .replace(/\u0649/g,'\u064A')
    .replace(/\u0629/g,'\u0647')
    .replace(/[^\p{L}\p{N}\s]/gu,' ')
    .replace(/\s+/g,' ').trim();
}
const BANK_IDX = BANK.map(function(e){
  var kw = bnNorm(e.k + ' ' + e.ke).split(' ').filter(function(w){ return w.length >= 2; });
  var seen = {}, uniq = [];
  kw.forEach(function(w){ if (!seen[w]) { seen[w] = 1; uniq.push(w); } });
  return { e: e, kw: uniq, q: bnNorm(e.q), qe: bnNorm(e.qe) };
});
function bankAnswer(text, lang){
  var t = bnNorm(text);
  if (!t) return null;
  var best = null, bestScore = 0, second = 0;
  for (var i = 0; i < BANK_IDX.length; i++) {
    var it = BANK_IDX[i], score = 0;
    for (var j = 0; j < it.kw.length; j++) { if (t.indexOf(it.kw[j]) >= 0) score += 1; }
    var exactQ = (it.q && t === it.q) || (it.qe && t === it.qe);
    if (exactQ) score += 5;
    else {
      if (it.q && t.length > 6 && (it.q.indexOf(t) >= 0 || t.indexOf(it.q) >= 0)) score += 3;
      if (it.qe && t.length > 6 && t.indexOf(it.qe) >= 0) score += 3;
    }
    if (score > bestScore) { second = bestScore; bestScore = score; best = it; }
    else if (score > second) { second = score; }
  }
  if (!best) return null;
  var need = best.kw.length <= 3 ? 1 : 2;
  if (bestScore < need) return null;
  if (bestScore === second && bestScore < 3) return null;
  var ar = lang !== 'en';
  return { id: best.e.id, reply: ar ? best.e.a : best.e.ae, handoff: !!best.e.h };
}

// ---------- deterministic, data-grounded answers (no model call) ----------
function roleDirect(ctx, text, lang) {
  const t = text;
  const d = ctx.data || {};
  const ar = lang !== "en";

  if (ctx.role === "student") {
    const s = d.student || {};
    if (!s || s.level == null) {
      if (/(حسابي|بياناتي|مستواي|حصتي|واجب|مدفوع|حضور|my account|my level|my class|my homework|my payment)/i.test(t)) {
        return { reply: ar ? "حسابك مش مربوط بملف طالب لسه، فمش شايف بيانات. كلم الفريق على واتساب." : "Your account isn't linked to a student record yet, so I can't see any data. Please contact the team on WhatsApp.", handoff: true };
      }
      return null;
    }
    const g = d.group || {};
    if (/(حصتي|حصتي الجاية|حصه ليا|حصة ليا|أقرب حصة|اقرب حصة|الحصة الجاية|الحصة القادمة|المحاضرة الجاية|مواعيدي|جدولي|امتى (حصتي|المحاضرة|الحصة)|ميعاد (حصتي|المحاضرة)|next (class|session|lecture)|my schedule)/i.test(t)) {
      const up = (d.upcoming || [])[0];
      const gtxt = g.name ? (ar ? "مجموعتك " + g.name : "your group " + g.name) + (g.days ? (ar ? "، أيام " : ", days ") + g.days : "") + (g.start_time ? (ar ? "، الساعة " : ", at ") + String(g.start_time).slice(0, 5) : "") : "";
      if (up) {
        const when = fmtHuman(up.held_on, lang) + (up.starts_at ? " " + String(up.starts_at).slice(11, 16) : "");
        return { reply: (ar ? "أقرب حصة لك: " : "Your next session: ") + when + (up.topic ? (ar ? " — " + up.topic : " — " + up.topic) : "") + (gtxt ? (ar ? "\n" + gtxt : "\n" + gtxt) : ""), handoff: false };
      }
      // no upcoming session on the calendar: give the next homework and the group slot instead
      const subs2 = {};
      (d.submissions || []).forEach((x) => { subs2[x.assignment_id] = x; });
      const nextHw = (d.assignments || []).filter((x) => !subs2[x.id]).sort((a, b) => String(a.due_at).localeCompare(String(b.due_at)))[0];
      const parts = [];
      parts.push(ar ? "مفيش حصة جاية مسجلة لمجموعتك دلوقتي." : "No upcoming session is registered for your group right now.");
      if (nextHw) parts.push(ar ? "أقرب واجب: " + nextHw.title + (nextHw.due_at ? " — موعده " + fmtHuman(nextHw.due_at, lang) : "") : "Next homework: " + nextHw.title + (nextHw.due_at ? " — due " + fmtHuman(nextHw.due_at, lang) : ""));
      if (gtxt) parts.push(gtxt);
      return { reply: parts.join("\n"), handoff: false };
    }
    if (/(واجب|واجبات|homework|assignment)/i.test(t)) {
      const subs = {};
      (d.submissions || []).forEach((x) => { subs[x.assignment_id] = x; });
      const today = todayISO();
      const pend = (d.assignments || []).filter((x) => !subs[x.id]);
      const over = pend.filter((x) => x.due_at && fmtHuman(x.due_at, lang) < today);
      if (!pend.length) return { reply: ar ? "مفيش واجبات مستنية منك دلوقتي." : "You have no pending homework right now.", handoff: false };
      const lines = [];
      if (over.length) {
        lines.push(ar ? "متأخر:" : "Overdue:");
        over.slice(0, 4).forEach((x) => lines.push("- " + x.title + (x.due_at ? (ar ? " — كان يوم " : " — was due ") + fmtHuman(x.due_at, lang) : "")));
      }
      const soon = pend.filter((x) => !over.includes(x));
      if (soon.length) {
        lines.push(ar ? "جاي:" : "Upcoming:");
        soon.slice(0, 4).forEach((x) => lines.push("- " + x.title + (x.due_at ? (ar ? " — موعده " : " — due ") + fmtHuman(x.due_at, lang) : "")));
      }
      return { reply: lines.join("\n"), handoff: false };
    }
    if (/(حضور|غياب|غبت|حضرت|attendance|absent|missed)/i.test(t)) {
      const a = attStats(d.attendance);
      if (!a.total) return { reply: ar ? "مفيش سجلات حضور متسجلة لك لسه." : "No attendance is recorded for you yet.", handoff: false };
      return { reply: ar ? ("حضورك: " + a.present + " حاضر، " + a.late + " متأخر، " + a.absent + " غايب — من " + a.total + " حصة مسجلة." + (a.hwPending ? " وفيه " + a.hwPending + " حصة واجبها مش متعمل." : "")) : ("Attendance: " + a.present + " present, " + a.late + " late, " + a.absent + " absent, out of " + a.total + " recorded sessions." + (a.hwPending ? " Homework is not marked done in " + a.hwPending + "." : "")), handoff: false };
    }
    if (/(مدفوع|دفعت|متبقي|فلوس|حسابي|payment|paid|balance|owe)/i.test(t)) {
      const pays = d.payments || [];
      if (!pays.length) return { reply: ar ? "مفيش سجلات دفع على حسابك." : "There are no payment records on your account.", handoff: false };
      let paid = 0, due = 0;
      pays.forEach((p) => { const amt = Number(p.amount || 0); if (p.status === "paid") paid += amt; else due += amt; });
      const last = pays.slice(0, 3).map((p) => "- " + (p.period || "") + ": " + (p.status || "") + (p.amount != null ? " " + money(p.amount) : "")).join("\n");
      return { reply: (ar ? "المدفوع: " + money(paid) + " — غير مدفوع: " + money(due) : "Paid: " + money(paid) + " — unpaid: " + money(due)) + "\n" + last, handoff: due > 0 };
    }
    if (/(تقدمي|درجاتي|درجتي|نتيجتي|مشروع|project|my progress|my grade|my result)/i.test(t)) {
      const pr = (d.progress || [])[0];
      const pj = (d.projects || [])[0];
      const out = [];
      if (pr) out.push(ar ? "حضرت " + pr.held + " من " + pr.total + " حصة في المستوى " + pr.level_no + (pr.attendance_pct != null ? "، ونسبة الحضور " + Math.round(Number(pr.attendance_pct)) + "%" : "") : "Attended " + pr.held + " of " + pr.total + " sessions in level " + pr.level_no + (pr.attendance_pct != null ? ", attendance " + Math.round(Number(pr.attendance_pct)) + "%" : ""));
      if (pj) out.push(ar ? "مشروع المستوى " + pj.level_no + ": " + (pj.status || "") + (pj.grade != null ? "، الدرجة " + pj.grade : "") + (pj.feedback ? " — " + String(pj.feedback).slice(0, 120) : "") : "Level " + pj.level_no + " project: " + (pj.status || "") + (pj.grade != null ? ", grade " + pj.grade : ""));
      if (!out.length) return { reply: ar ? "مفيش سجل تقدم أو مشروع متسجل لك لسه." : "No progress or project record yet.", handoff: false };
      return { reply: out.join("\n"), handoff: false };
    }
  }

  if (ctx.role === "teacher") {
    const groups = d.groups || [];
    const studs = d.students || [];
    const names = {};
    (d.names || []).forEach((n) => { names[n.id] = n.full_name; });
    if (/(تصحيح|تسليمات|submission|grading|correct)/i.test(t)) {
      const pend = d.pendingGrading || [];
      if (!pend.length) return { reply: ar ? "مفيش تسليمات مستنية تصحيح دلوقتي." : "No submissions are waiting for a grade.", handoff: false };
      const lines = pend.slice(0, 6).map((s) => "- " + (names[s.student_id] || (ar ? "طالب" : "student")) + (s.submitted_at ? (ar ? " — سلّم " : " — submitted ") + fmtHuman(s.submitted_at, lang) : ""));
      return { reply: (ar ? "تسليمات مستنية تصحيح: " + pend.length : "Waiting for a grade: " + pend.length) + "\n" + lines.join("\n"), handoff: false };
    }
    if (/(حضور|غياب|attendance|absent|present)/i.test(t)) {
      const a = attStats(d.attendance);
      if (!a.total) return { reply: ar ? "مفيش سجلات حضور لطلابك لسه." : "No attendance recorded for your students yet.", handoff: false };
      const pct = Math.round((a.present / a.total) * 100);
      return { reply: ar ? ("حضور طلابك: " + pct + "% حاضر — " + a.present + " حاضر، " + a.late + " متأخر، " + a.absent + " غايب من " + a.total + " سجل.") : ("Your students' attendance: " + pct + "% present — " + a.present + " present, " + a.late + " late, " + a.absent + " absent of " + a.total + " records."), handoff: false };
    }
    if (/(كام طالب|كام طلاب|عدد الطلاب|قائمة الطلاب|طلابي مين|how many students|students|roster)/i.test(t)) {
      if (!groups.length) return { reply: ar ? "مفيش مجموعة مربوطة بحسابك." : "No group is assigned to your account.", handoff: true };
      const lines = groups.map((g) => {
        const n = studs.filter((s) => s.group_id === g.id).length;
        return "- " + g.name + ": " + (ar ? n + " طالب" : pl(n, "student", "students"));
      });
      return { reply: (ar ? "مجموعاتك: " : "Your groups: ") + "\n" + lines.join("\n"), handoff: false };
    }
    if (/(حصتي|حصه ليا|حصة ليا|أقرب حصة|اقرب حصة|الحصة الجاية|الحصة القادمة|محاضرة|session|next class)/i.test(t)) {
      const up = (d.upcoming || [])[0];
      if (!up) return { reply: ar ? "مفيش حصص جاية مسجلة لمجموعاتك." : "No upcoming sessions for your groups.", handoff: false };
      const g = groups.find((x) => x.id === up.group_id);
      return { reply: (ar ? "أقرب حصة: " : "Next session: ") + fmtHuman(up.held_on, lang) + (up.starts_at ? " " + String(up.starts_at).slice(11, 16) : "") + " — " + ((g && g.name) || "") + (up.topic ? " / " + up.topic : ""), handoff: false };
    }
  }

  if (ctx.role === "admin") {
    const c = d.counts || {};
    if (/(أرقام|ارقام|عدد|كام طالب|كام مدرس|إحصائيات|احصائيات|نظرة عامة|overview|how many|stats|numbers|platform|figures|counts)/i.test(t)) {
      return { reply: (ar ? "أرقام المنصة دلوقتي:" : "Platform numbers now:") + "\n- " + (ar ? "طلاب: " : "students: ") + (c.students == null ? "?" : c.students) + "\n- " + (ar ? "مدرسين: " : "teachers: ") + (c.teachers == null ? "?" : c.teachers) + "\n- " + (ar ? "مجموعات: " : "groups: ") + (c.groups == null ? "?" : c.groups) + "\n- " + (ar ? "حصص جاية: " : "upcoming sessions: ") + (c.sessionsUpcoming == null ? "?" : c.sessionsUpcoming), handoff: false };
    }
    if (/(مدفوعات|تحصيل|إيراد|ايراد|فلوس|payments|revenue|collected)/i.test(t)) {
      const pays = d.payments || [];
      let paid = 0, due = 0;
      pays.forEach((p) => { const amt = Number(p.amount || 0); if (p.status === "paid") paid += amt; else due += amt; });
      return { reply: (ar ? "المحصّل: " + money(paid) + " — غير مدفوع: " + money(due) + " (من " + pays.length + " سجل دفع)." : "Collected: " + money(paid) + " — unpaid: " + money(due) + " (" + pays.length + " payment rows)."), handoff: false };
    }
    if (/(حضور|attendance|absent)/i.test(t)) {
      const a = attStats(d.attendance);
      if (!a.total) return { reply: ar ? "مفيش سجلات حضور لسه." : "No attendance records yet.", handoff: false };
      return { reply: ar ? ("الحضور: " + Math.round((a.present / a.total) * 100) + "% — " + a.present + " حاضر، " + a.late + " متأخر، " + a.absent + " غايب من " + a.total + " سجل.") : ("Attendance: " + Math.round((a.present / a.total) * 100) + "% — " + a.present + " present, " + a.late + " late, " + a.absent + " absent of " + a.total + " records."), handoff: false };
    }
    if (/(تصحيح|تسليمات|submission|grading)/i.test(t)) {
      return { reply: ar ? ("تسليمات مستنية تصحيح: " + (c.submissionsPending == null ? "مش محسوبة" : c.submissionsPending)) : ("Submissions waiting for a grade: " + (c.submissionsPending == null ? "not counted" : c.submissionsPending)), handoff: false };
    }
  }
  return null;
}

// ---------- number guard: a role answer may only use numbers it actually read ----------
function digits(s) {
  return (String(s || "").match(/[0-9\u0660-\u0669]+/g) || []).map((x) =>
    x.replace(/[\u0660-\u0669]/g, (d) => String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(d)))
  );
}
const NUM_WHITELIST = new Set(["1","2","3","4","5","6","7","8","9","10","12","15","24","30","60","75","100","160","0"]);
function unseenNumbers(reply, sources) {
  const allowed = new Set(NUM_WHITELIST);
  digits(sources).forEach((n) => allowed.add(n));
  const bad = [];
  digits(reply).forEach((n) => { if (!allowed.has(n)) bad.push(n); });
  return bad;
}

async function chat(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  const page = ["home", "student", "teacher", "admin"].indexOf(body && body.page) > -1 ? body.page : "home";
  const raw = Array.isArray(body.messages) ? body.messages : [];
  const messages = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return json({ error: "no_user_message" }, 400);
  }

  const lastUser = messages[messages.length - 1];
  const text = lastUser.content.trim();
  // Language of the answer = language of the question. Compare Arabic and Latin
  // letter counts instead of testing for a single Arabic character, so an English
  // question that quotes an Arabic word still gets an English answer. Text with no
  // letters (digits, emoji) falls back to the page language the widget sends.
  const pageLang = body && body.lang === "en" ? "en" : "ar";
  const arCount = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const enCount = (text.match(/[A-Za-z]/g) || []).length;
  const lang = arCount > enCount ? "ar" : enCount > arCount ? "en" : pageLang;
  const arVisitor = lang === "ar";

  // ---- server-side identity for the portal pages ----
  let ctx = null;
  if (page !== "home") {
    const user = await sbUser(request);
    if (!user) {
      return json({
        reply: arVisitor
          ? "عشان أقدر أشوف بياناتك، لازم تكون مسجّل دخول. سجّل دخول وأنا أجاوبك على طول."
          : "I can only see your data when you're signed in. Sign in and I'll answer right away.",
        needs_auth: true,
        handoff: false,
        lang,
        page,
        model: "auth",
      });
    }
    ctx = await buildContext(page, user.id, user.token);
    const actual = ctx.data.profile && ctx.data.profile.role;
    if (!actual) {
      return json({
        reply: arVisitor
          ? "الحساب ده مش مربوط بملف مستخدم، فمش شايف بيانات. كلم الفريق من زرار واتساب."
          : "This account isn't linked to a user record, so I can't see any data. Please contact the team on WhatsApp.",
        needs_auth: true,
        handoff: true,
        lang,
        page,
        model: "auth",
      });
    }
    if (actual !== page) {
      const label = { student: { ar: "طالب", en: "a student" }, teacher: { ar: "مدرس", en: "a teacher" }, admin: { ar: "إدارة", en: "an admin" } }[actual] || { ar: actual, en: actual };
      return json({
        reply: arVisitor
          ? "الحساب اللي داخل بيه " + label.ar + "، مش " + (page === "student" ? "طالب" : page === "teacher" ? "مدرس" : "إدارة") + ". افتح صفحتك من صفحة الدخول وأنا أجاوبك على بياناتك."
          : "This account is " + label.en + ", not " + page + ". Open your own page from the sign-in screen and I'll answer from your data.",
        handoff: false,
        lang,
        page,
        role: actual,
        model: "role_guard",
      });
    }
  }

  // ---- deterministic answers grounded in this request's database reads ----
  if (ctx) {
    const direct = roleDirect(ctx, text, lang);
    if (direct) return json(Object.assign({ lang, page, role: ctx.role, model: "data" }, direct));
  }

  // ---- general deterministic answers (zero model cost), same as v1 ----
  if (!/[A-Za-z\u0600-\u06FF]/.test(text) || text.length < 2) {
    return json({ reply: CANNED.clarify[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_GREET_ONLY.test(text)) {
    const hello = ctx && ctx.name
      ? (lang === "ar" ? "أهلاً " + String(ctx.name).split(" ")[0] + " 👋 اسألني عن حصصك أو واجباتك أو مدفوعاتك." : "Hi " + String(ctx.name).split(" ")[0] + " 👋 Ask me about your sessions, homework or payments.")
      : CANNED.greet[lang];
    return json({ reply: hello, handoff: false, lang, page, role: ctx ? ctx.role : "home", model: "canned" });
  }
  if (RE_IDENTITY.test(text)) {
    return json({ reply: CANNED.identity[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_GUARANTEE.test(text)) {
    return json({ reply: CANNED.guarantee[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_OTHERLANG.test(text)) {
    return json({ reply: CANNED.otherlang[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_DISCOUNT.test(text)) {
    return json({ reply: CANNED.discount[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_STARTLEVEL.test(text)) {
    return json({ reply: CANNED.startLevel[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_TESTINFO.test(text)) {
    return json({ reply: CANNED.testInfo[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_TESTRESULT.test(text)) {
    return json({ reply: CANNED.testResult[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_PLACEMENT.test(text)) {
    return json({ reply: CANNED.startLevel[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_LEVELCOUNT.test(text)) {
    return json({ reply: CANNED.levelCount[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_TEACHER.test(text) && !ctx) {
    return json({ reply: CANNED.teacher[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_BOOKING.test(text) && !ctx) {
    return json({ reply: CANNED.booking[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_ONLINE.test(text)) {
    return json({ reply: CANNED.online[lang], handoff: false, lang, page, model: "canned" });
  }
  // §6 branch A: STEPSY cancelled, or the group never reached the minimum.
  if (/(أنتم|انتم|إنتو|انتو|الشركة|الأكاديمية|الاكاديمية|STEPSY)\s*(اللي\s*)?(لغيتوا|لغيتو|ألغيتوا|الغيتوا|لغت|ألغت|الغت|أجلتوا|أجلت)|(لغيتوا|ألغيتوا|الغيتوا)\s+(ال)?(مجموعة|مجموعه|جروب|دفعة|دفعه)|لو\s+(أنتم|انتم|إنتو|انتو)\s+(لغيتوا|ألغيتوا)|(المجموعة|المجموعه|الجروب|الدفعة)\s+(ما\s+اكتملتش|مكملتش|مكملش|ما\s+وصلتش|ما\s+اكتملش)|الحد\s+الأدنى\s+(للمجموعة|للجروب|للمجموعات)\s+(ما\s+)?(اكتملش|وصل|اتحقق)|(ال)?جروب\s+ما\s+اكتملش|minimum\s+(group|cohort)\s+(size\s+)?(not\s+reached|wasn'?t\s+reached)|(group|cohort|batch)\s+(doesn'?t|didn'?t|hasn'?t)\s+(form|fill)|if\s+(you|STEPSY)\s+(cancel|drop|cancels|drops)\s+(the\s+)?(group|cohort|batch)|STEPSY\s+(cancels?|cancelled|canceled)\s+(the\s+)?(group|cohort|batch)/i.test(text)) {
    return json({
      reply: lang === "en"
        ? "If STEPSY cancels the batch, or the group does not reach the minimum of 3 students, you get a 100% refund or a free transfer to any other batch or plan. The choice is yours."
        : "لو STEPSY لغت الدفعة أو الحد الأدنى للمجموعة، 3 طلاب، ما اكتملش، ليك استرداد 100% أو تحويل مجاني لأي دفعة أو خطة تانية. الاختيار ليك إنت.",
      handoff: false, lang, model: "canned", policy: "s6", anchor: "s6",
      policy_url: POLICY_URL + "#s6",
    });
  }

  if (/(أعيد\s+(ال)?(مستوى|مستوي)|إعادة\s+(ال)?(مستوى|مستوي)|مش\s+جبت\s+(ال)?درجة|ما\s+جبتش\s+(ال)?درجة|ما\s+نجحتش|رسبت|سقطت\s+في|إعادة\s+مجانية|redo\s+the\s+level|repeat\s+the\s+level|retake\s+the\s+level|fail(ed)?\s+the\s+(level|assessment|project)|didn'?t\s+pass)/i.test(text)) {
    return json({
      reply: lang === "en"
        ? "If you don't pass: you get one free redo of the project or the conversation assessment within 7 days of the result. If you still don't pass after that redo, you repeat the level at half price when your attendance is at least 75% (two absences max), and at full price if you missed more than that."
        : "لو ما جبتش الدرجة: ليك إعادة مجانية واحدة للمشروع أو تقييم المحادثة خلال 7 أيام من إعلان النتيجة. لو لسه ما نجحتش بعد الإعادة، تعيد المستوى بنصف سعره لو حضورك 75% على الأقل (غياب محاضرتين بحد أقصى)، وبالسعر الكامل لو غيابك أكتر من كده.",
      handoff: false, lang, model: "canned", policy: "s7", anchor: "s7",
      policy_url: POLICY_URL + "#s7",
    });
  }

  const pol = policyReply(text, lang);
  if (RE_FOLLOWUP.test(text)) {
    return json({ reply: CANNED.followUp[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_COURSESHAPE.test(text)) {
    return json({ reply: CANNED.courseShape[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_DIFFCOURSES.test(text)) {
    return json({ reply: CANNED.diffCourses[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_CURRICULUM.test(text)) {
    const lv = levelNumber(text);
    if (lv) return json({ reply: LEVEL_REPLY[lv - 1][lang], handoff: false, lang, page, model: "canned", level: lv });
  }
  if (pol) return json({ reply: pol.reply, handoff: pol.handoff, lang, page, model: "canned", policy: pol.id, anchor: pol.anchor, policy_url: POLICY_URL + (pol.anchor ? "#" + pol.anchor : "") });

  // A question that names IELTS / kids / Business English is a "specials" question, not a level-price
  // question. Those courses have their own price, so quoting the level price list here answered a
  // different question with the wrong number. Let it fall through to the specials answer, which says
  // the price is set with the administration and hands off to the team.
  if (RE_PRICE.test(text) && !RE_SPECIALS.test(text)) {
    return json({ reply: priceReply(text, lang), handoff: false, lang, page, model: "canned" });
  }
  if (RE_PRIVATECOURSE.test(text)) {
    return json({ reply: CANNED.privateCourse[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_INSTALMENT.test(text)) {
    return json({ reply: CANNED.instalment[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_PAYMENT.test(text) && !ctx) {
    return json({ reply: CANNED.payment[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_CERTIFICATE.test(text)) {
    return json({ reply: CANNED.certificate[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_SPECIALS.test(text)) {
    return json({ reply: CANNED.specials[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_LIVESESSIONS.test(text)) {
    return json({ reply: CANNED.liveSessions[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_GROUPSIZE.test(text)) {
    return json({ reply: CANNED.groupSize[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_DURATION.test(text)) {
    return json({ reply: CANNED.duration[lang], handoff: false, lang, page, model: "canned" });
  }
  if (RE_SESSION_LEN.test(text) || RE_LECTURE_LENGTH.test(text)) {
    return json({ reply: CANNED.lectureLength[lang], handoff: false, lang, page, model: "canned" });
  }
  if (/(امتى|إمتى|متى|when).{0,30}(محاضرات|محاضرة|كلاس|كلاسات|حصة|حصص|lectures?|classes?|sessions?)/i.test(text) && !RE_DAYS.test(text)) {
    return json({ reply: CANNED.days[lang] + " " + CANNED.lectureTime[lang], handoff: true, lang, page, model: "canned" });
  }
  if (RE_LECTURETIME.test(text) && !ctx) {
    return json({ reply: CANNED.lectureTime[lang], handoff: true, lang, page, model: "canned" });
  }
  // ---- question bank v2: the approved bank answers before any model call ----
  if (!ctx) {
    const bank = bankAnswer(text, lang);
    if (bank) return json({ reply: bank.reply, handoff: bank.handoff, lang, page, model: "bank", bank_id: bank.id });
  }
  if (!ctx) {
    if (RE_STARTDATE.test(text)) {
      return json({ reply: CANNED.startDate[lang], handoff: true, lang, page, model: "canned" });
    }
    if (RE_DAYS.test(text)) {
      return json({ reply: CANNED.days[lang], handoff: false, lang, page, model: "canned" });
    }
    if (RE_SCHEDULE_GENERIC.test(text)) {
      return json({ reply: CANNED.days[lang] + " " + CANNED.startDate[lang], handoff: true, lang, page, model: "canned" });
    }
    if (RE_FILLER.test(text)) {
      return json(Object.assign({ lang, page, model: "canned", reason: "unclear" }, fallbackReply(text, lang, "unclear")));
    }
    if (!RE_TOPIC.test(text)) {
      return json(Object.assign({ lang, page, model: "canned", reason: "offscope" }, fallbackReply(text, lang, "offscope")));
    }
  }
  if (RE_LEVELS.test(text) && !ctx) {
    return json({ reply: LEVELS_REPLY[lang], handoff: false, lang, page, model: "canned" });
  }

  // ---- no fixed daily cap: 0 means unlimited, the counter only runs if someone sets a cap again ----
  if (DAILY_MESSAGE_CAP > 0) {
    const used = await dailyCount("model");
    if (used > DAILY_MESSAGE_CAP) {
      return json({
        reply: lang === "ar"
          ? "وصلنا للحد اليومي للردود الآلية. لو محتاج حد من الفريق، زرار واتساب تحت."
          : "We've hit today's limit for automated replies. If you need the team, use the WhatsApp button below.",
        handoff: true,
        lang,
        page,
        model: "cap",
      });
    }
  }

  // ---- quota cooldown: the provider just told us the allocation is gone, so don't call it again on every message ----
  if (AI_DOWN_UNTIL > Date.now()) {
    return json(Object.assign({ lang, page, model: "quota", reason: "cooldown" }, quotaReply(lang)));
  }

  const wantsLevels = /(مستوى|مستويات|level|levels|A1|A2|A3|B1|B2|B3|C1|C2|C3|الثقة|الطلاقة|الإقناع|الاحتراف|الإتقان|التأسيس|التواصل اليومي|التعبير عن نفسك)/i.test(text);
  let facts = wantsLevels ? FACTS_BASE + "\n\n" + LEVELS_TEXT : FACTS_BASE;
  let dataTxt = "";
  if (ctx) {
    dataTxt = dataBlock(ctx, lang);
    facts = facts + "\n\n# بيانات صاحب الحساب (من الداتا بيز في الطلب ده)\n" + dataTxt;
  }

  const langDirective = arVisitor
    ? "قاعدة اللغة: رد بلغة آخر رسالة من المستخدم. الرسالة هنا عربي، فرد بالعربي المصري بالكامل من غير أي خلط إنجليزي. الأرقام والأسعار وأسماء المجموعات والبراند STEPSY تتكتب زي ما هي في اللغتين."
    : "LANGUAGE RULE: reply in the language of the user's most recent message. That message is English, so answer entirely in English with no Arabic sentences. Keep numbers, prices, group names and the STEPSY brand identical to their Arabic form; only translate the surrounding words.";
  const roleBlock = ctx ? ROLE_RULES[ctx.role] || "" : "";
  const sysBase = buildSystem(facts) + (roleBlock ? "\n\n" + roleBlock : "") + "\n\n" + langDirective;
  const nudge = arVisitor
    ? "ردك السابق كان فاضي أو فيه رقم مش موجود في البيانات. اكتب رد قصير من البيانات اللي فوق بس، من غير أي رقم من عندك."
    : "Your previous answer was empty or used a number that isn't in the data above. Write a short answer using only the data above, with no numbers of your own.";

  const requested = ALLOWED.includes(body.model) ? body.model : MODEL;
  let reply = "";
  let out = null;
  let usedModel = requested;
  let providerError = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    const sys = attempt === 0 ? sysBase : sysBase + "\n\n" + nudge;
    try {
      out = await env.AI.run(requested, {
        messages: [{ role: "system", content: sys }, ...messages],
        max_tokens: 400,
        temperature: ctx ? 0.15 : 0.25,
      });
      usedModel = requested;
      providerError = null;
    } catch (e) {
      providerError = String(e).slice(0, 200);
      out = null;
      reply = "";
      if (isQuotaError(providerError)) {
        // Out of quota: hand over to WhatsApp (deterministic answers already returned above, so they keep working).
        if (Date.now() >= AI_DOWN_UNTIL) {
          AI_DOWN_UNTIL = Date.now() + QUOTA_COOLDOWN_MS;
          await logQuotaExhausted(providerError);
        }
        return json(Object.assign({ lang, page, model: "quota", reason: "provider" }, quotaReply(lang)));
      }
      break;
    }
    reply = textOf(out).trim();
    if (reply && !RE_LEAK.test(reply)) {
      if (ctx) {
        const bad = unseenNumbers(reply, dataTxt + "\n" + facts + "\n" + text);
        if (bad.length && attempt === 0) { reply = ""; continue; }
        if (bad.length) {
          return json({
            reply: lang === "ar"
              ? "مش حابب أقول رقم مش متأكد منه. الأرقام اللي عندي هي اللي في صفحتك بالظبط، ولو محتاج تفصيل أكتر كلم الفريق."
              : "I don't want to give you a number I'm not sure of. The figures I have are the ones on your page; for more detail, contact the team.",
            handoff: true,
            lang,
            page,
            role: ctx.role,
            model: "guard",
          });
        }
      }
      break;
    }
    reply = "";
  }

  if (!reply) {
    return json(
      Object.assign(
        { lang, page, model: "fallback", reason: providerError ? "provider" : "empty" },
        fallbackReply(text, lang, "down")
      )
    );
  }

  const clean = sanitizeReply(reply, lang);
  if (RE_GREETING.test(text) && !RE_UNSURE.test(clean.reply)) clean.handoff = false;
  const missing = RE_UNSURE.test(clean.reply);
  return json({
    reply: missing ? CANNED.fallbackMissing[lang] + "\n" + CANNED.suggestLead[lang] : clean.reply,
    suggestions: missing ? pickSuggestions(text, lang) : undefined,
    handoff: clean.handoff || missing,
    lang,
    page,
    role: ctx ? ctx.role : "home",
    model: usedModel,
    usage: (out && out.usage) || null,
  });
}

const WIDGET_VERSION = "2026-12-28.1";
const WIDGET = String.raw`/* STEPSY assistant widget - build 2026-12-28.1 (scroll lock released on close) */
(function(){
  var API = (document.currentScript && document.currentScript.dataset.api) || "/api/chat";
  var WA = "https://wa.me/message/Z7FOYX2NVGAII1";
  var PAGE = (document.currentScript && document.currentScript.dataset.page) || "home";
  var LOGIN = (document.currentScript && document.currentScript.dataset.login) || "/login.html";
  function sbToken() {
    try {
      var ks = Object.keys(localStorage).filter(function (k) { return k.indexOf("sb-") === 0 && k.indexOf("auth-token") > -1; });
      if (!ks.length) return "";
      var raw = JSON.parse(localStorage.getItem(ks[0]) || "{}");
      return raw.access_token || (raw.currentSession && raw.currentSession.access_token) || "";
    } catch (e) { return ""; }
  }
  var LANG = "ar";
  try { if (String(document.documentElement.lang || "").toLowerCase().indexOf("en") === 0) { LANG = "en"; } } catch (e) {}
  function langOf(t) {
    if (/[\u0600-\u06FF]/.test(t)) return "ar";
    if (/[A-Za-z]/.test(t)) return "en";
    return LANG;
  }
  var UI = {
    ar: { title: "مساعد STEPSY", placeholder: "اكتب سؤالك…", open: "افتح المساعد", close: "إغلاق", login: "سجّل دخول", typing: "بيكتب…", wa: "كلمنا على واتساب", policy: "اقرأ البند ده في سياسة STEPSY", send: "إرسال" },
    en: { title: "STEPSY Assistant", placeholder: "Type your question…", open: "Open assistant", close: "Close", login: "Sign in", typing: "Typing…", wa: "Chat with us on WhatsApp", policy: "Read this in the STEPSY policy", send: "Send" }
  };
  var PAGE_SUB = {
    home: { ar: "اسأل عن المستويات والأسعار والحجز", en: "Ask about levels, prices and booking" },
    student: { ar: "بياناتك: الحصص، الواجبات، الحضور، المدفوعات", en: "Your data: sessions, homework, attendance, payments" },
    teacher: { ar: "تقارير طلابك ومجموعاتك", en: "Reports for your students and groups" },
    admin: { ar: "تقارير المنصة والمدفوعات", en: "Platform numbers, payments and attendance" }
  };
  var PAGE_CHIPS = {
    home: { ar: ["أسعار الكورس كام؟", "المستويات إيه؟", "إزاي أحجز؟"], en: ["What are the course prices?", "What levels are there?", "How do I book?"] },
    student: { ar: ["أقرب حصة ليا امتى؟", "عندي واجبات متأخرة؟", "حضوري عامل إيه؟"], en: ["When is my next class?", "Do I have overdue homework?", "How is my attendance?"] },
    teacher: { ar: ["عندي كام طالب؟", "فيه تسليمات مستنية تصحيح؟", "حضور طلابي عامل إيه؟"], en: ["How many students do I have?", "Any submissions waiting to be graded?", "How is my students attendance?"] },
    admin: { ar: ["أرقام المنصة دلوقتي", "التحصيل كام؟", "تسليمات مستنية تصحيح؟"], en: ["Platform numbers now", "How much have we collected?", "Any submissions waiting to be graded?"] }
  };
  var PAGE_GREET = {
    home: { ar: "أهلاً بيك في STEPSY 👋 أنا المساعد الآلي هنا. أساعدك في المستويات، الأسعار، اختبار تحديد المستوى، والحجز. تحب تعرف إيه؟", en: "Welcome to STEPSY 👋 I am the assistant here. I can help with levels, prices, the placement test and booking. What would you like to know?" },
    student: { ar: "أهلاً بيك 👋 أنا مساعدك في صفحة الطالب. أقدر أقولك حصصك الجاية، واجباتك، حضورك ومدفوعاتك — من بيانات حسابك.", en: "Hi 👋 I am your assistant on the student page. I can tell you your upcoming sessions, homework, attendance and payments, from your own account data." },
    teacher: { ar: "أهلاً بيك 👋 أنا مساعدك في صفحة المدرس. أقدر أطلعلك أرقام طلابك ومجموعاتك والتسليمات المستنية للتصحيح.", en: "Hi 👋 I am your assistant on the teacher page. I can pull your students, groups and submissions waiting to be graded." },
    admin: { ar: "أهلاً بيك 👋 أنا مساعدك في صفحة الإدارة. أقدر أطلعلك أرقام المنصة والتحصيل والحضور.", en: "Hi 👋 I am your assistant on the admin page. I can pull platform numbers, collections and attendance." }
  };
  function applyLang() {
    var ui = UI[LANG] || UI.ar;
    var subEl = document.getElementById("stSub"); if (subEl) subEl.textContent = (PAGE_SUB[PAGE] || PAGE_SUB.home)[LANG];
    var inEl = document.getElementById("stIn"); if (inEl) { inEl.placeholder = ui.placeholder; inEl.setAttribute("aria-label", ui.placeholder); }
    var sEl = document.getElementById("stSend"); if (sEl) sEl.setAttribute("aria-label", ui.send);
    var tEl = document.querySelector(".st-title"); if (tEl) tEl.textContent = ui.title;
    var pEl = document.getElementById("stPanel"); if (pEl) pEl.setAttribute("aria-label", ui.title);
    var xEl = document.getElementById("stX"); if (xEl) xEl.setAttribute("aria-label", ui.close);
    var oEl = document.getElementById("stOpen"); if (oEl) oEl.setAttribute("aria-label", ui.open);
    var wEl = document.querySelector(".st-wrap"); if (wEl) wEl.style.direction = LANG === "en" ? "ltr" : "rtl";
    var chipsEl = document.getElementById("stChips");
    if (chipsEl) {
      chipsEl.textContent = "";
      (PAGE_CHIPS[PAGE] || PAGE_CHIPS.home)[LANG].forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "st-chip"; b.textContent = c;
        chipsEl.appendChild(b);
      });
    }
    var waEl = document.querySelector(".st-wa span"); if (waEl) waEl.textContent = ui.wa;
    var lgEl = document.querySelector(".st-login span"); if (lgEl) lgEl.textContent = ui.login;
    var polEl = document.querySelector(".st-policy span"); if (polEl) polEl.textContent = ui.policy;
    var tyEl = document.getElementById("stTyping"); if (tyEl) tyEl.textContent = ui.typing;
  }
  function setLang(l) {
    LANG = l;
    applyLang();
  }

  var css = document.createElement("style");
  css.textContent = [
    ":root{--st-bg:#0B1020;--st-navy:#1B2340;--st-ink:#EEF1FA;--st-mute:#9AA4C4;--st-glow:#8FA2FF}",
    ".st-wrap,.st-wrap *{cursor:auto!important}",
    ".st-wrap a,.st-wrap a *,.st-wrap button,.st-wrap button *,.st-wrap [role=button],.st-wrap [role=button] *{cursor:pointer!important}",
    ".st-wrap .st-send[disabled]{cursor:default!important}",
    ".st-wrap input,.st-wrap textarea{cursor:text!important}",
    ".st-wrap .st-log,.st-wrap .st-log *{user-select:text!important;-webkit-user-select:text!important}",
    ".st-wrap{position:fixed;inset-inline-end:12px;inset-block-end:12px;z-index:2147483000;font-family:'IBM Plex Sans Arabic','IBM Plex Sans',Segoe UI,Tahoma,Arial,sans-serif;direction:rtl}",
    /* a phone screen is the whole page: a 58px bubble sits on top of the text the person is
       reading. It shrinks a little there, and steps back while the page is moving. */
    "@media(max-width:480px){.st-wrap{inset-inline-end:10px;inset-block-end:10px}.st-btn{width:50px;height:50px;font-size:21px}}",
    ".st-btn{transition:opacity .18s ease,transform .18s ease}",
    ".st-wrap.st-scrolling .st-btn{opacity:.32;transform:scale(.86)}",
    ".st-btn{width:58px;height:58px;border-radius:50%;border:1px solid rgba(223,231,255,.18);background:linear-gradient(145deg,rgba(27,35,64,.95),rgba(10,14,30,.98));color:#fff;box-shadow:0 12px 34px rgba(7,11,24,.55),0 0 0 6px rgba(143,162,255,.08);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:24px}",
    ".st-btn:hover{box-shadow:0 12px 40px rgba(143,162,255,.35)}",
    ".st-panel{position:fixed;inset-inline-end:10px;inset-block-end:82px;width:min(380px,calc(100vw - 20px));max-width:calc(100vw - 20px);height:min(560px,calc(100vh - 100px));height:min(560px,calc(100dvh - 100px));max-height:calc(100dvh - 100px);box-sizing:border-box;display:none;flex-direction:column;border-radius:20px;overflow:hidden;border:1px solid rgba(223,231,255,.16);background:linear-gradient(160deg,rgba(20,27,50,.98),rgba(8,12,26,.99));box-shadow:0 24px 70px rgba(0,0,0,.55);backdrop-filter:blur(14px);overscroll-behavior:contain}",
    ".st-panel.open{display:flex}",
    ".st-head{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(223,231,255,.1);background:rgba(27,35,64,.55)}",
    ".st-dot{width:9px;height:9px;border-radius:50%;background:#7CFFB2;box-shadow:0 0 10px #7CFFB2}",
    ".st-title{font-size:14px;font-weight:700;color:var(--st-ink);line-height:1.2}",
    ".st-sub{font-size:11px;color:var(--st-mute)}",
    ".st-x{margin-inline-start:auto;background:none;border:0;color:var(--st-mute);font-size:20px;cursor:pointer;line-height:1}",
    ".st-log{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px;display:flex;flex-direction:column;gap:10px}",
    ".st-msg{max-width:88%;padding:9px 12px;border-radius:14px;font-size:13.5px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}",
    ".st-me{align-self:flex-start;background:linear-gradient(145deg,#3A63D8,#2F57C8);color:#fff;border-end-start-radius:4px}",
    ".st-bot{align-self:flex-end;background:rgba(223,231,255,.08);color:var(--st-ink);border:1px solid rgba(223,231,255,.1);border-end-end-radius:4px}",
    ".st-bot a{color:var(--st-glow)}",
    ".st-msg b{color:#fff;font-weight:700}",
    ".st-h{font-weight:700;color:#fff;margin:8px 0 2px;font-size:12.5px;letter-spacing:.2px}",
    ".st-ul{margin:4px 0;padding-inline-start:16px}",
    ".st-ul li{margin:2px 0}",
    ".st-msg div+div{margin-top:2px}",
    ".st-wa{align-self:stretch;display:flex;justify-content:center;align-items:center;gap:8px;width:100%;box-sizing:border-box;margin:8px 0 2px;padding:12px 14px;border-radius:12px;background:#25D366;color:#07230F;font-weight:700;font-size:13px;text-decoration:none;text-align:center;box-shadow:0 8px 20px rgba(37,211,102,.22)}",
    ".st-wa:hover{background:#2BE06F}",
    ".st-wa svg{width:15px;height:15px;flex:0 0 auto}",
    ".st-pol{align-self:stretch;display:flex;justify-content:center;align-items:center;gap:6px;width:100%;box-sizing:border-box;margin:6px 0 0;padding:10px 12px;border-radius:10px;background:rgba(143,162,255,.08);border:1px solid rgba(143,162,255,.32);color:#C7D2FF;font-weight:600;font-size:12.5px;text-decoration:none;text-align:center}",
    ".st-pol:hover{background:rgba(143,162,255,.16)}",
    ".st-pol svg{width:13px;height:13px;flex:0 0 auto}",
    ".st-chips{display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 10px}",
    "@media (max-width:430px){.st-panel{inset-inline-end:8px;inset-block-end:78px;width:calc(100vw - 16px);max-width:calc(100vw - 16px);height:min(560px,calc(100dvh - 92px));max-height:calc(100dvh - 92px);border-radius:16px}.st-wrap{inset-inline-end:8px;inset-block-end:8px}}",
    "@media (max-height:560px){.st-panel{inset-block-end:70px;height:calc(100dvh - 80px);max-height:calc(100dvh - 80px)}}",
    ".st-sug{display:flex;gap:6px;flex-wrap:wrap;align-self:flex-end;padding:2px 0 4px}",
    ".st-chip{border:1px solid rgba(143,162,255,.35);background:rgba(143,162,255,.08);color:#C7D2FF;font-size:11px;padding:6px 10px;border-radius:999px;cursor:pointer;font-family:inherit}",
    ".st-form{flex:0 0 auto;display:flex;gap:8px;padding:10px;border-top:1px solid rgba(223,231,255,.1);background:rgba(8,12,26,.7);padding-bottom:calc(10px + env(safe-area-inset-bottom))}",
    ".st-in{flex:1 1 auto;min-width:0;background:rgba(223,231,255,.06);border:1px solid rgba(223,231,255,.14);border-radius:12px;color:var(--st-ink);padding:10px 12px;font-size:16px;line-height:1.4;font-family:inherit;outline:none}",
    ".st-in:focus{border-color:rgba(143,162,255,.5)}",
    ".st-send{flex:0 0 44px;width:44px;border-radius:12px;border:0;background:linear-gradient(145deg,#3A63D8,#2F57C8);color:#fff;cursor:pointer;font-size:18px}",
    ".st-send[disabled]{opacity:.5;cursor:default}",
    ".st-typing{align-self:flex-end;color:var(--st-mute);font-size:12px;padding:2px 4px}",
    ".st-panel.st-vv{position:fixed;inset-block-end:auto;max-height:none;width:calc(100vw - 16px);max-width:calc(100vw - 16px);inset-inline-end:8px;border-radius:14px}",
    ".st-wrap.st-vv-mode .st-btn{display:none}"
  ].join("");
  document.head.appendChild(css);

  var wrap = document.createElement("div");
  wrap.className = "st-wrap";
  wrap.innerHTML =
    '<div class="st-panel" id="stPanel" role="dialog" aria-label="مساعد STEPSY">' +
      '<div class="st-head"><span class="st-dot"></span><div><div class="st-title">مساعد STEPSY</div><div class="st-sub" id="stSub"></div></div><button class="st-x" id="stX" aria-label="إغلاق">×</button></div>' +
      '<div class="st-log" id="stLog"></div>' +
      '<div class="st-chips" id="stChips"></div>' +
      '<form class="st-form" id="stForm"><input class="st-in" id="stIn" placeholder="اكتب سؤالك…" aria-label="اكتب سؤالك…" autocomplete="off"><button class="st-send" id="stSend" type="submit" aria-label="إرسال">↑</button></form>' +
    '</div>' +
    '<button class="st-btn" id="stOpen" aria-label="افتح المساعد">💬</button>';
  document.body.appendChild(wrap);

  var panel = document.getElementById("stPanel"), log = document.getElementById("stLog"),
      input = document.getElementById("stIn"), send = document.getElementById("stSend"),
      form = document.getElementById("stForm"), chips = document.getElementById("stChips");
  var history = [], busy = false;
  applyLang();
  var lockedY = 0, scrollLocked = false;
  function vvMobile() {
    try {
      if (window.innerWidth <= 500) return true;
      var v = window.visualViewport;
      return !!(v && v.height < window.innerHeight - 120 && window.innerWidth <= 900);
    } catch (e) { return false; }
  }
  function lockScroll() {
    /* The page can be locked while it is at the top, where the offset is 0 - so the offset cannot be
       the "am I locked" flag. It was: opening the panel at scrollY 0 locked the body and closing it
       never unlocked, because unlockScroll read the 0 as "nothing to unlock" and returned. */
    if (scrollLocked) return;
    scrollLocked = true;
    lockedY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var b = document.body.style;
    b.position = "fixed"; b.top = (-lockedY) + "px"; b.left = "0"; b.right = "0"; b.width = "100%";
  }
  function unlockScroll() {
    if (!scrollLocked) return;
    scrollLocked = false;
    var b = document.body.style;
    b.position = ""; b.top = ""; b.left = ""; b.right = ""; b.width = "";
    try { window.scrollTo(0, lockedY); } catch (e) {}
    lockedY = 0;
  }
  function syncViewport() {
    var v = window.visualViewport;
    if (!panel.classList.contains("open")) {
      panel.classList.remove("st-vv"); wrap.classList.remove("st-vv-mode");
      panel.style.top = ""; panel.style.height = "";
      return;
    }
    if (v && vvMobile()) {
      var h = Math.round(v.height) - 12; if (h < 220) h = 220;
      panel.style.top = (Math.round(v.offsetTop || 0) + 6) + "px";
      panel.style.height = h + "px";
      panel.classList.add("st-vv"); wrap.classList.add("st-vv-mode");
    } else {
      panel.classList.remove("st-vv"); wrap.classList.remove("st-vv-mode");
      panel.style.top = ""; panel.style.height = "";
    }
    log.scrollTop = log.scrollHeight;
  }
  function openPanel() {
    panel.classList.add("open");
    if (log.children.length === 0) { greet(); }
    if (vvMobile()) lockScroll();
    syncViewport();
    setTimeout(syncViewport, 120); setTimeout(syncViewport, 350); setTimeout(syncViewport, 700);
    input.focus();
  }
  function closePanel() {
    panel.classList.remove("open");
    syncViewport();
    unlockScroll();
  }
  if (window.visualViewport) { window.visualViewport.addEventListener("resize", syncViewport); window.visualViewport.addEventListener("scroll", syncViewport); }
  /* while the page is scrolling the bubble fades back so it stops sitting on the line being read;
     it comes back the moment the page rests */
  (function () {
    var wrapEl = document.querySelector(".st-wrap");
    if (!wrapEl) return;
    var idle = null;
    window.addEventListener("scroll", function () {
      wrapEl.classList.add("st-scrolling");
      clearTimeout(idle);
      idle = setTimeout(function () { wrapEl.classList.remove("st-scrolling"); }, 420);
    }, { passive: true });
  })();
  window.addEventListener("resize", syncViewport);
  window.addEventListener("orientationchange", function () { setTimeout(syncViewport, 250); });
  input.addEventListener("focus", function () { setTimeout(syncViewport, 120); setTimeout(syncViewport, 400); });
  input.addEventListener("blur", function () { setTimeout(syncViewport, 120); });

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function bold(s) { return s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function render(text) {
    var lines = esc(text).split("\n"), html = "", inList = false;
    for (var i = 0; i < lines.length; i++) {
      var t = lines[i].trim();
      if (!t) { if (inList) { html += "</ul>"; inList = false; } continue; }
      var h = t.match(/^#{1,6}\s*(.*)$/);
      if (h) { if (inList) { html += "</ul>"; inList = false; } html += '<div class="st-h">' + bold(h[1]) + "</div>"; continue; }
      var li = t.match(/^[-*\u2022]\s+(.*)$/);
      if (li) { if (!inList) { html += '<ul class="st-ul">'; inList = true; } html += "<li>" + bold(li[1]) + "</li>"; continue; }
      if (inList) { html += "</ul>"; inList = false; }
      html += "<div>" + bold(t) + "</div>";
    }
    if (inList) html += "</ul>";
    return html;
  }
  function add(role, text) {
    var d = document.createElement("div");
    d.className = "st-msg " + (role === "user" ? "st-me" : "st-bot");
    if (role === "user") { d.textContent = text; }
    else { d.innerHTML = render(text); }
    d.setAttribute("dir", "auto");
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    return d;
  }
  function addWa(lang) {
    var prev = log.querySelector(".st-wa");
    if (prev) prev.remove();
    var a = document.createElement("a");
    a.className = "st-wa";
    a.href = WA;
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
    a.addEventListener("click", function (ev) { ev.stopPropagation(); });
    a.setAttribute("dir", "auto");
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.03c-.24.68-1.4 1.3-1.94 1.35-.54.05-1.03.24-3.5-.73-2.98-1.17-4.85-4.25-5-4.45-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.4.26-.29.57-.36.76-.36.19 0 .38.002.55.01.18.008.41-.068.64.49.24.57.8 1.98.87 2.12.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.45.29.15.46.13.63-.08.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .96.29.15.49.22.56.34.07.12.07.71-.17 1.39z"/></svg><span></span>';
    a.querySelector("span").textContent = lang === "en" ? "Chat with us on WhatsApp" : "كلمنا على واتساب";
    log.appendChild(a); log.scrollTop = log.scrollHeight;
    return a;
  }
  function addLogin() {
    var prev = log.querySelector(".st-pol");
    if (prev) prev.remove();
    var a = document.createElement("a");
    a.className = "st-pol st-login";
    a.href = LOGIN;
    a.setAttribute("dir", "auto");
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg><span></span>';
    a.querySelector("span").textContent = (UI[LANG] || UI.ar).login;
    log.appendChild(a); log.scrollTop = log.scrollHeight;
    return a;
  }
  function addSug(list) {
    var prev = log.querySelector(".st-sug"); if (prev) prev.remove();
    var w = document.createElement("div"); w.className = "st-sug";
    var firstLabel = String((list[0] && list[0].label) || "");
    w.setAttribute("dir", /[\u0600-\u06FF]/.test(firstLabel) ? "rtl" : "ltr");
    list.slice(0, 3).forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "st-chip"; b.textContent = s.label; b.setAttribute("dir", "auto");
      b.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); input.value = s.label; form.requestSubmit(); });
      w.appendChild(b);
    });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
    return w;
  }
  function addPolicy(lang, url) {
    var prev = log.querySelector(".st-pol");
    if (prev) prev.remove();
    var a = document.createElement("a");
    a.className = "st-pol st-policy";
    a.href = url;
    a.addEventListener("click", function (ev) { ev.stopPropagation(); });
    a.setAttribute("dir", "auto");
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg><span></span>';
    a.querySelector("span").textContent = lang === "en" ? "Read this in the STEPSY policy" : "اقرأ البند ده في سياسة STEPSY";
    log.appendChild(a); log.scrollTop = log.scrollHeight;
    return a;
  }
  function typing(on) {
    var t = document.getElementById("stTyping");
    if (on && !t) { t = document.createElement("div"); t.id = "stTyping"; t.className = "st-typing"; t.textContent = (UI[LANG] || UI.ar).typing; log.appendChild(t); log.scrollTop = log.scrollHeight; }
    if (!on && t) t.remove();
  }
  function greet() {
    if (log.children.length) return;
    add("bot", (PAGE_GREET[PAGE] || PAGE_GREET.home)[LANG]);
  }
  document.getElementById("stOpen").onclick = function () {
    openPanel();
  };
  document.getElementById("stX").onclick = function () { closePanel(); };

  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".st-chip"); if (!b) return;
    input.value = b.textContent; form.requestSubmit();
  });

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text || busy) return;
    var oldSug = log.querySelector(".st-sug"); if (oldSug) oldSug.remove();
    input.value = ""; busy = true; send.disabled = true;
    add("user", text); history.push({ role: "user", content: text });
    typing(true);
    try {
      var hdr = { "content-type": "application/json" };
      var tk = sbToken();
      if (tk) hdr["authorization"] = "Bearer " + tk;
      var r = await fetch(API, {
        method: "POST",
        headers: hdr,
        body: JSON.stringify({ messages: history.slice(-8), page: PAGE, lang: LANG })
      });
      var data = await r.json();
      typing(false);
      if (data && data.lang && data.lang !== LANG) setLang(data.lang);
      var reply = data.reply || (LANG === "en" ? "Something went wrong. Please try again." : "حصلت مشكلة بسيطة، جرّب تاني.");
      add("bot", reply);
      if (data.needs_auth) addLogin();
      if (data.suggestions && data.suggestions.length) addSug(data.suggestions);
      if (data.policy_url) addPolicy(data.lang, data.policy_url);
      if (!data.reply || data.handoff) addWa(data.lang);
      history.push({ role: "assistant", content: reply });
    } catch (err) {
      typing(false);
      add("bot", LANG === "en" ? "The server is unreachable right now. Try again in a moment." : "مش قادر أوصل للسيرفر دلوقتي. جرّب تاني بعد شوية.");
      addWa(LANG);
    }
    busy = false; send.disabled = false; input.focus();
  });
})();
`;

function previewHtml() {
  return `<!doctype html>
<html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>STEPSY — معاينة مساعد الموقع (v1)</title>
<style>
  html,body{margin:0;height:100%;background:#070B18;font-family:'IBM Plex Sans Arabic',Segoe UI,Tahoma,Arial,sans-serif}
  body{display:flex;flex-direction:column}
  #tag{flex:0 0 auto;background:#101733;color:#C7D2FF;border-bottom:1px solid rgba(143,162,255,.25);padding:7px 12px;font-size:11px;text-align:center;letter-spacing:.2px}
  #site{flex:1 1 auto;width:100%;border:0;display:block;min-height:0}
</style></head>
<body>
<div id="tag">معاينة · مساعد STEPSY v1 · نسخة تجريبية، الموقع الحقيقي مش متغير</div>
<iframe id="site" src="https://stepsy.pages.dev/" title="STEPSY"></iframe>
<script src="/widget.js" data-api="/api/chat" data-page="home"></script>
</body></html>`;
}


export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization", "access-control-allow-methods": "POST,GET,OPTIONS" } });
    }
    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") return json({ error: "use_post" }, 405);
      return chat(request, env);
    }
    if (url.pathname === "/widget.js") {
      /* A public build marker: the widget ships from this worker, not from the site's HTML, so the
         page's build stamp cannot say which widget a visitor got. The header (and the first line of
         the file) name the build, so a tester can prove which copy they are looking at. */
      return new Response(WIDGET, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-store, must-revalidate", "x-widget-version": WIDGET_VERSION, "access-control-allow-origin": "*", "access-control-expose-headers": "x-widget-version" } });
    }

    if (url.pathname === "/health") {
    let lastQuota = null;
    try {
      const c = await caches.default.match(new Request("https://stepsy-agent.internal/status/quota-exhausted"));
      if (c) lastQuota = await c.json();
    } catch (e) {}
    return json({ ok: true, model: MODEL, daily_cap: DAILY_MESSAGE_CAP, ai_cooldown_until: AI_DOWN_UNTIL > Date.now() ? new Date(AI_DOWN_UNTIL).toISOString() : null, last_quota: lastQuota });
  }
    if (url.pathname === "/" || url.pathname === "/preview") {
      return new Response(previewHtml(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store, must-revalidate" } });
    }
    return new Response("Not found", { status: 404 });
  },
};