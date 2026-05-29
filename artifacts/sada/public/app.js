'use strict';

/* ===== MOCK DATA ===== */
const COMPLAINTS = [
  { id: "SDA-001", text: "تلاحظت وجود إنارة معطلة في شارع الأمير فهد منذ أكثر من أسبوعين، ولم يتم إصلاحها حتى الآن مما يشكل خطراً على المارة", sentiment: "negative", topic: "إنارة الشوارع", district: "حي الأمير سلطان", date: "2026-05-25", status: "قيد المعالجة", priority: "high", keywords: ["إنارة معطلة", "شارع", "خطر"] },
  { id: "SDA-002", text: "أشكركم على إنشاء الحديقة الجديدة في حي الروضة، إنها جميلة جداً وتوفر مكاناً رائعاً للعائلات والأطفال", sentiment: "positive", topic: "الحدائق والمنتزهات", district: "حي الروضة", date: "2026-05-24", status: "مغلقة", priority: "low", keywords: ["حديقة جديدة", "جميلة", "عائلات"] },
  { id: "SDA-003", text: "الطريق الرئيسي في حي النزهة يحتاج إلى إصلاح عاجل، فالحفر الكبيرة تسبب أضراراً للمركبات وتعرض السائقين للخطر", sentiment: "negative", topic: "حالة الطرق", district: "حي النزهة", date: "2026-05-23", status: "مفتوحة", priority: "high", keywords: ["طريق", "حفر", "إصلاح عاجل"] },
  { id: "SDA-004", text: "أستفسر عن موعد تجديد رخصة البناء لمشروعي السكني، هل يمكن تقديم الطلب إلكترونياً؟", sentiment: "neutral", topic: "رخص البناء", district: "حي السلام", date: "2026-05-22", status: "قيد المعالجة", priority: "medium", keywords: ["رخصة بناء", "تجديد", "إلكترونياً"] },
  { id: "SDA-005", text: "النفايات تتراكم في زاوية الشارع منذ ثلاثة أيام ولم يمر عليها المجمعون، الرائحة أصبحت لا تطاق وتؤثر على الأهالي", sentiment: "negative", topic: "إدارة النفايات", district: "حي الأمير محمد", date: "2026-05-21", status: "قيد المعالجة", priority: "high", keywords: ["نفايات", "تراكم", "رائحة"] },
  { id: "SDA-006", text: "الموقع الإلكتروني للبلدية يعمل بشكل ممتاز، استطعت تجديد جميع خدماتي خلال دقائق، شكراً على هذا التطوير الرائع", sentiment: "positive", topic: "خدمات إلكترونية", district: "حي الملك فهد", date: "2026-05-20", status: "مغلقة", priority: "low", keywords: ["موقع إلكتروني", "ممتاز", "تطوير"] },
  { id: "SDA-007", text: "لاحظت أن الحديقة في حي الصفا تحتاج إلى صيانة، الأجهزة الرياضية مكسورة وخطيرة على الأطفال", sentiment: "negative", topic: "الحدائق والمنتزهات", district: "حي الصفا", date: "2026-05-19", status: "مفتوحة", priority: "medium", keywords: ["حديقة", "صيانة", "أجهزة مكسورة"] },
  { id: "SDA-008", text: "هل يمكن الاستفسار عن إجراءات الحصول على رخصة محل تجاري؟ أريد فتح مطعم صغير في الحي", sentiment: "neutral", topic: "رخص البناء", district: "حي العزيزية", date: "2026-05-18", status: "قيد المعالجة", priority: "low", keywords: ["رخصة", "محل تجاري", "إجراءات"] },
  { id: "SDA-009", text: "النظافة في حي الملك عبدالله تحسنت كثيراً هذا الشهر، فريق النظافة يعمل بجد وإخلاص، نتمنى الاستمرار", sentiment: "positive", topic: "نظافة بلدية", district: "حي الملك عبدالله", date: "2026-05-17", status: "مغلقة", priority: "low", keywords: ["نظافة", "تحسن", "فريق نظافة"] },
  { id: "SDA-010", text: "عمود الإنارة أمام منزلنا تعطل منذ عشرة أيام، أرجو التدخل العاجل خصوصاً أن المنطقة أصبحت مظلمة تماماً ليلاً", sentiment: "negative", topic: "إنارة الشوارع", district: "حي الفيصلية", date: "2026-05-16", status: "قيد المعالجة", priority: "high", keywords: ["عمود إنارة", "معطل", "مظلمة"] },
  { id: "SDA-011", text: "شكراً جزيلاً على الاستجابة السريعة لبلاغ الطريق التالف، تم الإصلاح في أقل من ٤٨ ساعة. خدمة رائعة!", sentiment: "positive", topic: "حالة الطرق", district: "حي النسيم", date: "2026-05-15", status: "مغلقة", priority: "low", keywords: ["شكراً", "استجابة سريعة", "إصلاح"] },
  { id: "SDA-012", text: "المياه تتجمع في تقاطع شارعي الأمير عبدالله وشارع الوادي عند كل مطر، مما يعطل السير ويسبب حوادث", sentiment: "negative", topic: "حالة الطرق", district: "حي الوادي", date: "2026-05-14", status: "مفتوحة", priority: "high", keywords: ["تجمع مياه", "تقاطع", "حوادث"] },
  { id: "SDA-013", text: "هل يوجد برنامج لزراعة الأشجار في الأحياء السكنية؟ نريد تشجير شارعنا لتلطيف الجو صيفاً", sentiment: "neutral", topic: "الحدائق والمنتزهات", district: "حي الرياض", date: "2026-05-13", status: "قيد المعالجة", priority: "low", keywords: ["زراعة أشجار", "تشجير", "تلطيف"] },
  { id: "SDA-014", text: "تطبيق الخدمات البلدية ممتاز جداً، يوفر الكثير من الوقت والجهد، لكن يحتاج إلى تحديث قسم تتبع الطلبات", sentiment: "positive", topic: "خدمات إلكترونية", district: "حي الربيع", date: "2026-05-12", status: "مغلقة", priority: "medium", keywords: ["تطبيق", "ممتاز", "تتبع طلبات"] },
  { id: "SDA-015", text: "حاويات النفايات في الحي ممتلئة منذ يومين ولم تُفرَّغ بعد، الوضع غير مقبول ويؤثر على صحة السكان", sentiment: "negative", topic: "إدارة النفايات", district: "حي الشفاء", date: "2026-05-11", status: "قيد المعالجة", priority: "medium", keywords: ["حاويات", "ممتلئة", "صحة"] },
  { id: "SDA-016", text: "أريد الاستفسار عن اشتراطات البناء للطابق الثالث في المنازل السكنية ضمن النطاق البلدي", sentiment: "neutral", topic: "رخص البناء", district: "حي الملك فيصل", date: "2026-05-10", status: "قيد المعالجة", priority: "low", keywords: ["اشتراطات بناء", "طابق ثالث", "نطاق بلدي"] },
  { id: "SDA-017", text: "إنارة الشارع الجانبي خلف المدرسة لا تعمل منذ أسبوع، والأطفال يمشون في الظلام صباحاً، أرجو الإصلاح العاجل", sentiment: "negative", topic: "إنارة الشوارع", district: "حي الحرس الوطني", date: "2026-05-09", status: "مفتوحة", priority: "high", keywords: ["إنارة", "مدرسة", "أطفال"] },
  { id: "SDA-018", text: "تم تنظيف الشوارع بشكل رائع هذا الأسبوع، المدينة تبدو نظيفة ومشرفة، شكراً لفريق النظافة المجتهد", sentiment: "positive", topic: "نظافة بلدية", district: "حي الملك خالد", date: "2026-05-08", status: "مغلقة", priority: "low", keywords: ["نظافة رائعة", "شوارع نظيفة", "شكراً"] },
  { id: "SDA-019", text: "منتزه حي الورود يحتاج إلى إضافة مظلات للحماية من الشمس، الحرارة الشديدة تمنع الأهالي من الاستفادة منه", sentiment: "negative", topic: "الحدائق والمنتزهات", district: "حي الورود", date: "2026-05-07", status: "قيد المعالجة", priority: "medium", keywords: ["منتزه", "مظلات", "حرارة"] },
  { id: "SDA-020", text: "واجهت صعوبة في تسجيل الدخول إلى البوابة الإلكترونية، هل هناك صيانة مجدولة أم أن المشكلة لديّ فقط؟", sentiment: "neutral", topic: "خدمات إلكترونية", district: "حي الشرق", date: "2026-05-06", status: "مغلقة", priority: "low", keywords: ["تسجيل دخول", "بوابة إلكترونية", "صيانة"] },
  { id: "SDA-021", text: "رصيف الطريق أمام متجرنا مكسور ويسبب خطراً على المشاة، أرجو الإصلاح في أقرب فرصة ممكنة", sentiment: "negative", topic: "حالة الطرق", district: "حي الأندلس", date: "2026-05-05", status: "مفتوحة", priority: "medium", keywords: ["رصيف مكسور", "مشاة", "خطر"] },
  { id: "SDA-022", text: "شكراً للبلدية على إنجاز مشروع رصف الشارع الرئيسي قبل الموعد المحدد، نتمنى الاستمرار في هذا المستوى", sentiment: "positive", topic: "حالة الطرق", district: "حي اليرموك", date: "2026-05-04", status: "مغلقة", priority: "low", keywords: ["رصف", "إنجاز", "قبل الموعد"] },
  { id: "SDA-023", text: "القمامة ملقاة في الحي منذ أيام ولم يأتِ أحد لجمعها، الروائح الكريهة تنتشر في المنطقة بأكملها", sentiment: "negative", topic: "إدارة النفايات", district: "حي الصناعية", date: "2026-05-03", status: "قيد المعالجة", priority: "high", keywords: ["قمامة", "روائح كريهة", "جمع النفايات"] },
  { id: "SDA-024", text: "أود الاستفسار عن إجراءات تعديل مخطط المبنى التجاري بعد الحصول على الرخصة الأصلية", sentiment: "neutral", topic: "رخص البناء", district: "حي التجاري", date: "2026-05-02", status: "قيد المعالجة", priority: "low", keywords: ["تعديل مخطط", "مبنى تجاري", "رخصة"] },
  { id: "SDA-025", text: "الحديقة العامة في حي الملك فيصل اتسخت كثيراً، الزوار يتركون القمامة في كل مكان، نحتاج إلى حملة توعية", sentiment: "negative", topic: "نظافة بلدية", district: "حي الملك فيصل", date: "2026-05-01", status: "مفتوحة", priority: "medium", keywords: ["حديقة", "قمامة", "توعية"] },
  { id: "SDA-026", text: "أنارات الشوارع في حي الواحة تعمل بكفاءة عالية، الحي أصبح أكثر أماناً في الليل. شكراً على الاهتمام", sentiment: "positive", topic: "إنارة الشوارع", district: "حي الواحة", date: "2026-04-30", status: "مغلقة", priority: "low", keywords: ["إنارة", "كفاءة", "أمان"] },
  { id: "SDA-027", text: "الخدمة الإلكترونية لتجديد تصاريح البناء سريعة وسهلة الاستخدام، أنهيت الإجراءات في أقل من عشر دقائق", sentiment: "positive", topic: "خدمات إلكترونية", district: "حي البستان", date: "2026-04-29", status: "مغلقة", priority: "low", keywords: ["تصاريح بناء", "سريعة", "سهلة"] },
  { id: "SDA-028", text: "مفترق الشوارع في المنطقة الصناعية يشهد ازدحاماً شديداً بسبب إغلاق جزء من الطريق للصيانة دون تنسيق", sentiment: "negative", topic: "حالة الطرق", district: "حي الصناعية", date: "2026-04-28", status: "مفتوحة", priority: "high", keywords: ["ازدحام", "إغلاق طريق", "صيانة"] },
  { id: "SDA-029", text: "أرغب في الاستفسار عن مواعيد جمع النفايات في منطقتنا، هل تغير الجدول الزمني؟", sentiment: "neutral", topic: "إدارة النفايات", district: "حي الريان", date: "2026-04-27", status: "مغلقة", priority: "low", keywords: ["مواعيد جمع النفايات", "جدول", "استفسار"] },
  { id: "SDA-030", text: "تشغيل نوافير حديقة الأمير سعود أضفى جمالاً رائعاً على المنطقة، جزاكم الله خيراً على هذه المبادرة", sentiment: "positive", topic: "الحدائق والمنتزهات", district: "حي الأمير سعود", date: "2026-04-26", status: "مغلقة", priority: "low", keywords: ["نوافير", "حديقة", "جمال"] },
  { id: "SDA-031", text: "أعمدة الإنارة في الشارع الجديد لم تُشغَّل بعد مرور شهرين على الانتهاء من تركيبها، ما السبب؟", sentiment: "negative", topic: "إنارة الشوارع", district: "حي الغروب", date: "2026-04-25", status: "قيد المعالجة", priority: "medium", keywords: ["أعمدة إنارة", "لم تُشغَّل", "تأخير"] },
  { id: "SDA-032", text: "الطريق الدائري في الجهة الشمالية يحتاج إلى توسعة، الازدحام في ساعات الذروة أصبح لا يُحتمل", sentiment: "negative", topic: "حالة الطرق", district: "حي الشمالي", date: "2026-04-24", status: "مفتوحة", priority: "medium", keywords: ["طريق دائري", "توسعة", "ازدحام"] },
  { id: "SDA-033", text: "قسم الشكاوى في الموقع الإلكتروني سهل الاستخدام جداً ويوفر متابعة فورية للطلبات، تجربة ممتازة", sentiment: "positive", topic: "خدمات إلكترونية", district: "حي الغدير", date: "2026-04-23", status: "مغلقة", priority: "low", keywords: ["قسم الشكاوى", "متابعة فورية", "ممتازة"] },
  { id: "SDA-034", text: "العمال يتركون مواد البناء على الرصيف لأيام طويلة مما يعيق حركة المشاة ويلوث البيئة المحيطة", sentiment: "negative", topic: "نظافة بلدية", district: "حي الحمراء", date: "2026-04-22", status: "قيد المعالجة", priority: "medium", keywords: ["مواد بناء", "رصيف", "عائق"] },
  { id: "SDA-035", text: "أريد معرفة ما إذا كان يجب الحصول على موافقة مسبقة قبل إضافة مستودع ملحق بالمنزل", sentiment: "neutral", topic: "رخص البناء", district: "حي الخزامى", date: "2026-04-21", status: "قيد المعالجة", priority: "low", keywords: ["موافقة مسبقة", "مستودع", "ملحق"] },
  { id: "SDA-036", text: "تحيي سكان الحي على جهود طاقم النظافة الصباحية، الشوارع نظيفة ومرتبة بشكل لافت هذه الأيام", sentiment: "positive", topic: "نظافة بلدية", district: "حي القدس", date: "2026-04-20", status: "مغلقة", priority: "low", keywords: ["نظافة صباحية", "شوارع نظيفة", "جهود"] },
  { id: "SDA-037", text: "البالوعات مكشوفة في الشارع الجانبي وتشكل خطراً داهماً على الأطفال والمشاة، أرجو التدخل الفوري", sentiment: "negative", topic: "حالة الطرق", district: "حي الزهور", date: "2026-04-19", status: "مفتوحة", priority: "high", keywords: ["بالوعات مكشوفة", "خطر", "أطفال"] },
  { id: "SDA-038", text: "هل يمكن الاستفسار عن إمكانية تخصيص جزء من الحديقة العامة لإقامة فعاليات اجتماعية للحي؟", sentiment: "neutral", topic: "الحدائق والمنتزهات", district: "حي النور", date: "2026-04-18", status: "قيد المعالجة", priority: "low", keywords: ["حديقة عامة", "فعاليات", "تخصيص"] },
  { id: "SDA-039", text: "نظام الإبلاغ الإلكتروني ينبغي أن يتيح إرفاق الصور مباشرة عند تقديم البلاغ، هذه ميزة مهمة جداً", sentiment: "neutral", topic: "خدمات إلكترونية", district: "حي الأمل", date: "2026-04-17", status: "مغلقة", priority: "medium", keywords: ["نظام إبلاغ", "إرفاق صور", "مقترح"] },
  { id: "SDA-040", text: "شاحنات جمع القمامة تمر في ساعات الفجر وتحدث ضجيجاً مزعجاً يوقظ السكان، هل يمكن تعديل المواعيد؟", sentiment: "negative", topic: "إدارة النفايات", district: "حي الربوة", date: "2026-04-16", status: "قيد المعالجة", priority: "medium", keywords: ["شاحنات القمامة", "ضجيج", "الفجر"] },
  { id: "SDA-041", text: "الحفاظ على الأشجار القديمة في الشوارع ضروري جداً، من المؤسف قطعها لتوسيع الطرق دون دراسة بدائل", sentiment: "negative", topic: "الحدائق والمنتزهات", district: "حي النزهة", date: "2026-04-15", status: "مفتوحة", priority: "medium", keywords: ["أشجار قديمة", "قطع", "توسيع طرق"] },
  { id: "SDA-042", text: "أعجبني جداً مشروع إضاءة شارع الملك عبدالعزيز بأعمدة ذكية، يعطي المنطقة مظهراً حضارياً متميزاً", sentiment: "positive", topic: "إنارة الشوارع", district: "حي الملك عبدالعزيز", date: "2026-04-14", status: "مغلقة", priority: "low", keywords: ["إضاءة ذكية", "مشروع", "حضاري"] },
  { id: "SDA-043", text: "الرصيف المخصص للمشاة تحت الجسر مليء بمياه المجاري وغير صالح للاستخدام منذ أسبوع", sentiment: "negative", topic: "نظافة بلدية", district: "حي الجسر", date: "2026-04-13", status: "قيد المعالجة", priority: "high", keywords: ["رصيف", "مياه مجاري", "غير صالح"] },
  { id: "SDA-044", text: "أستفسر عن إمكانية الحصول على رخصة بناء مؤقتة لإقامة مظلة خشبية في الفناء الخلفي للمنزل", sentiment: "neutral", topic: "رخص البناء", district: "حي الغانم", date: "2026-04-12", status: "مغلقة", priority: "low", keywords: ["رخصة مؤقتة", "مظلة خشبية", "فناء"] },
  { id: "SDA-045", text: "الخدمة الجديدة لمتابعة طلبات التصاريح عبر الرسائل النصية فكرة رائعة، توفر الوقت وتبقينا على اطلاع دائم", sentiment: "positive", topic: "خدمات إلكترونية", district: "حي السرور", date: "2026-04-11", status: "مغلقة", priority: "low", keywords: ["رسائل نصية", "متابعة", "تصاريح"] },
  { id: "SDA-046", text: "صناديق القمامة في الحدائق العامة قليلة جداً، مما يضطر الزوار لإلقاء النفايات على الأرض في بعض الأحيان", sentiment: "negative", topic: "إدارة النفايات", district: "حي الواحة", date: "2026-04-10", status: "قيد المعالجة", priority: "medium", keywords: ["صناديق قمامة", "حدائق عامة", "قليلة"] },
  { id: "SDA-047", text: "جهود الصيانة الدورية للطرق واضحة ومحسوسة، شكراً على الاهتمام المستمر بالبنية التحتية للمدينة", sentiment: "positive", topic: "حالة الطرق", district: "حي الضباب", date: "2026-04-09", status: "مغلقة", priority: "low", keywords: ["صيانة دورية", "طرق", "بنية تحتية"] },
  { id: "SDA-048", text: "العلامات الإرشادية في الطرق الجديدة غير واضحة أو مفقودة كلياً، مما يسبب ارتباكاً للسائقين الجدد في المنطقة", sentiment: "negative", topic: "حالة الطرق", district: "حي التوسعة", date: "2026-04-08", status: "مفتوحة", priority: "medium", keywords: ["علامات إرشادية", "غير واضحة", "سائقين"] },
  { id: "SDA-049", text: "حصلت على خدماتي البلدية عبر التطبيق الذكي في دقيقتين فقط، التحول الرقمي حقق قفزة نوعية رائعة", sentiment: "positive", topic: "خدمات إلكترونية", district: "حي المنتزه", date: "2026-04-07", status: "مغلقة", priority: "low", keywords: ["تطبيق ذكي", "تحول رقمي", "سريع"] },
  { id: "SDA-050", text: "أشجار الحي بحاجة ماسة إلى تشذيب، فروعها أصبحت تعيق الرؤية على اللافتات وتطال الأسلاك الكهربائية", sentiment: "negative", topic: "الحدائق والمنتزهات", district: "حي المحمدية", date: "2026-04-06", status: "قيد المعالجة", priority: "medium", keywords: ["أشجار", "تشذيب", "أسلاك كهربائية"] },
  { id: "SDA-051", text: "منطقة تصريف الأمطار في حي السهل تحتاج إلى توسعة، كل موسم الأمطار يتحول الشارع إلى بحيرة", sentiment: "negative", topic: "حالة الطرق", district: "حي السهل", date: "2026-04-05", status: "مفتوحة", priority: "high", keywords: ["تصريف أمطار", "توسعة", "فيضان"] },
  { id: "SDA-052", text: "نقدر جهود العاملين في البلدية ونتمنى استمرار هذا المستوى الرائع من الخدمات المقدمة لأبناء المنطقة", sentiment: "positive", topic: "نظافة بلدية", district: "حي المروج", date: "2026-04-04", status: "مغلقة", priority: "low", keywords: ["جهود", "خدمات رائعة", "المنطقة"] }
];

const SENTIMENT_TREND = (() => {
  const labels = [], positive = [], neutral = [], negative = [];
  const today = new Date("2026-05-29");
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    labels.push(`${d.getDate()}/${d.getMonth() + 1}`);
    positive.push(Math.floor(30 + Math.random() * 20));
    neutral.push(Math.floor(15 + Math.random() * 15));
    negative.push(Math.floor(18 + Math.random() * 20));
  }
  return { labels, positive, neutral, negative };
})();

const TOPIC_DISTRIBUTION = {
  labels: ["نظافة بلدية","إنارة الشوارع","حالة الطرق","الحدائق والمنتزهات","خدمات إلكترونية","رخص البناء","إدارة النفايات"],
  data: [18, 14, 22, 12, 11, 9, 14]
};

const MONTHLY_COMPARISON = {
  labels: ["نوفمبر","ديسمبر","يناير","فبراير","مارس","أبريل","مايو"],
  positive: [320,290,355,310,380,415,420],
  neutral:  [180,160,195,175,205,220,218],
  negative: [280,310,265,295,250,240,230]
};

const TRENDING_TOPICS = [
  { name: "حالة الطرق",          count: 245, pct: 82 },
  { name: "إنارة الشوارع",       count: 198, pct: 66 },
  { name: "نظافة بلدية",         count: 187, pct: 63 },
  { name: "إدارة النفايات",      count: 162, pct: 54 },
  { name: "الحدائق والمنتزهات",  count: 134, pct: 45 }
];

const DISTRICT_HEATMAP = [
  { name: "حي الأمير سلطان",  count: 87, level: 5 },
  { name: "حي الروضة",        count: 62, level: 3 },
  { name: "حي النزهة",        count: 95, level: 5 },
  { name: "حي السلام",        count: 48, level: 2 },
  { name: "حي الأمير محمد",   count: 73, level: 4 },
  { name: "حي الملك فهد",     count: 56, level: 3 },
  { name: "حي الصفا",         count: 41, level: 2 },
  { name: "حي العزيزية",      count: 68, level: 4 },
  { name: "حي الملك عبدالله", count: 34, level: 1 },
  { name: "حي الفيصلية",      count: 79, level: 4 },
  { name: "حي النسيم",        count: 52, level: 3 },
  { name: "حي الوادي",        count: 91, level: 5 }
];

/* ===== HELPERS ===== */
function sentimentLabel(s) {
  return s === 'positive' ? 'إيجابية' : s === 'negative' ? 'سلبية' : 'محايدة';
}
function sentimentBadge(s) {
  return `<span class="badge ${s}">${sentimentLabel(s)}</span>`;
}
function statusBadge(s) {
  const cls = s === 'مفتوحة' ? 'open' : s === 'قيد المعالجة' ? 'processing' : 'closed';
  return `<span class="status-badge ${cls}">${s}</span>`;
}
function priorityBadge(p) {
  const cls = p === 'high' ? 'high' : p === 'medium' ? 'medium' : 'low';
  const label = p === 'high' ? 'عالية' : p === 'medium' ? 'متوسطة' : 'منخفضة';
  return `<span class="priority-badge ${cls}">${label}</span>`;
}
function formatDate(d) {
  const parts = d.split('-');
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

/* ===== NAVIGATION ===== */
const screenTitles = {
  dashboard: 'لوحة التحكم',
  analyze: 'تحليل شكوى',
  inbox: 'سجل الشكاوى',
  reports: 'التقارير'
};

function navigateTo(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
  const el = document.getElementById('screen-' + screen);
  if (el) el.classList.add('active');
  document.querySelectorAll(`[data-screen="${screen}"]`).forEach(a => a.classList.add('active'));
  document.getElementById('header-title').textContent = screenTitles[screen] || '';
  if (screen === 'reports') renderReportsScreen();
  if (screen === 'inbox') renderInboxScreen();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', function(e) {
  const link = e.target.closest('[data-screen]');
  if (link) {
    e.preventDefault();
    navigateTo(link.dataset.screen);
  }
});

/* ===== HEADER DATE ===== */
function setHeaderDate() {
  const now = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('header-date').textContent = now.toLocaleDateString('ar-SA', opts);
}

/* ===== DASHBOARD — RECENT TABLE ===== */
function renderRecentTable() {
  const tbody = document.getElementById('recentTableBody');
  const recent = COMPLAINTS.slice(0, 6);
  tbody.innerHTML = recent.map(c => `
    <tr>
      <td><span class="row-id">${c.id}</span></td>
      <td><span class="complaint-excerpt">${c.text}</span></td>
      <td>${sentimentBadge(c.sentiment)}</td>
      <td>${c.topic}</td>
      <td>${formatDate(c.date)}</td>
      <td>${statusBadge(c.status)}</td>
    </tr>
  `).join('');
}

/* ===== SENTIMENT CHART ===== */
let sentimentChartInst = null;
function renderSentimentChart() {
  if (sentimentChartInst) return;
  const ctx = document.getElementById('sentimentChart').getContext('2d');
  sentimentChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels: SENTIMENT_TREND.labels,
      datasets: [
        {
          label: 'إيجابية',
          data: SENTIMENT_TREND.positive,
          borderColor: '#38A169',
          backgroundColor: 'rgba(56,161,105,.08)',
          borderWidth: 2.5,
          tension: 0.4,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 4
        },
        {
          label: 'محايدة',
          data: SENTIMENT_TREND.neutral,
          borderColor: '#A0AEC0',
          backgroundColor: 'rgba(160,174,192,.05)',
          borderWidth: 2,
          tension: 0.4,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 4
        },
        {
          label: 'سلبية',
          data: SENTIMENT_TREND.negative,
          borderColor: '#E53E3E',
          backgroundColor: 'rgba(229,62,62,.08)',
          borderWidth: 2,
          tension: 0.4,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: 'index',
          intersect: false,
          rtl: true,
          titleFont: { family: 'Tajawal' },
          bodyFont: { family: 'Tajawal' }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { family: 'Tajawal', size: 11 },
            color: '#A0AEC0',
            maxTicksLimit: 10
          },
          border: { display: false }
        },
        y: {
          grid: { color: '#EDF2F7', drawBorder: false },
          ticks: {
            font: { family: 'Tajawal', size: 11 },
            color: '#A0AEC0'
          },
          border: { display: false }
        }
      },
      interaction: { mode: 'index', intersect: false }
    }
  });
  sentimentChartInst.canvas.parentNode.style.height = '260px';
}

/* ===== TOPIC DONUT CHART ===== */
let topicChartInst = null;
function renderTopicChart() {
  if (topicChartInst) return;
  const ctx = document.getElementById('topicChart').getContext('2d');
  topicChartInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: TOPIC_DISTRIBUTION.labels,
      datasets: [{
        data: TOPIC_DISTRIBUTION.data,
        backgroundColor: ['#004D40','#00695C','#00897B','#26A69A','#4DB6AC','#80CBC4','#B2DFDB'],
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          rtl: true,
          labels: {
            font: { family: 'Tajawal', size: 11 },
            color: '#4A5568',
            padding: 10,
            boxWidth: 12,
            boxHeight: 12,
            borderRadius: 3
          }
        },
        tooltip: {
          rtl: true,
          titleFont: { family: 'Tajawal' },
          bodyFont: { family: 'Tajawal' }
        }
      }
    }
  });
}

/* ===== INBOX ===== */
let inboxPage = 1;
const PAGE_SIZE = 10;

function getFilteredComplaints() {
  const search = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const sentiment = document.getElementById('filterSentiment')?.value || '';
  const topic = document.getElementById('filterTopic')?.value || '';
  const status = document.getElementById('filterStatus')?.value || '';

  return COMPLAINTS.filter(c => {
    if (sentiment && c.sentiment !== sentiment) return false;
    if (topic && c.topic !== topic) return false;
    if (status && c.status !== status) return false;
    if (search && !c.text.toLowerCase().includes(search) && !c.id.toLowerCase().includes(search)) return false;
    return true;
  });
}

function renderInboxScreen() {
  renderInboxTable();
  const inputs = ['searchInput','filterSentiment','filterTopic','filterStatus'];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el && !el.dataset.bound) {
      el.addEventListener('input', () => { inboxPage = 1; renderInboxTable(); });
      el.addEventListener('change', () => { inboxPage = 1; renderInboxTable(); });
      el.dataset.bound = '1';
    }
  });
}

function renderInboxTable() {
  const filtered = getFilteredComplaints();
  const total = filtered.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const start = (inboxPage - 1) * PAGE_SIZE;
  const slice = filtered.slice(start, start + PAGE_SIZE);

  const tbody = document.getElementById('inboxTableBody');
  if (!tbody) return;
  tbody.innerHTML = slice.map(c => `
    <tr onclick="openModal('${c.id}')">
      <td><span class="row-id">${c.id}</span></td>
      <td><span class="complaint-excerpt">${c.text}</span></td>
      <td>${sentimentBadge(c.sentiment)}</td>
      <td>${c.topic}</td>
      <td>${c.district}</td>
      <td>${formatDate(c.date)}</td>
      <td>${statusBadge(c.status)}</td>
    </tr>
  `).join('');

  renderPagination(total, totalPages);
}

function renderPagination(total, totalPages) {
  const bar = document.getElementById('pagination');
  if (!bar) return;

  let btns = '';
  const range = 2;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= inboxPage - range && i <= inboxPage + range)) {
      btns += `<button class="page-btn${i === inboxPage ? ' active' : ''}" onclick="goPage(${i})">${i}</button>`;
    } else if (i === inboxPage - range - 1 || i === inboxPage + range + 1) {
      btns += `<button class="page-btn" disabled>…</button>`;
    }
  }

  const start = (inboxPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(inboxPage * PAGE_SIZE, total);

  bar.innerHTML = `
    <div class="pagination-info">عرض ${start}–${end} من ${total} شكوى</div>
    <div class="pagination-btns">
      <button class="page-btn" onclick="goPage(${inboxPage - 1})" ${inboxPage === 1 ? 'disabled' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      ${btns}
      <button class="page-btn" onclick="goPage(${inboxPage + 1})" ${inboxPage === totalPages ? 'disabled' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
    </div>
  `;
}

window.goPage = function(p) {
  const total = getFilteredComplaints().length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  if (p < 1 || p > totalPages) return;
  inboxPage = p;
  renderInboxTable();
  document.getElementById('screen-inbox')?.scrollTo({ top: 0 });
};

/* ===== MODAL ===== */
window.openModal = function(id) {
  const c = COMPLAINTS.find(x => x.id === id);
  if (!c) return;
  document.getElementById('modalTitle').textContent = `تفاصيل الشكوى — ${c.id}`;
  document.getElementById('modalBody').innerHTML = `
    <div class="modal-section">
      <div class="modal-section-label">نص الشكوى الكامل</div>
      <div class="modal-section-value">${c.text}</div>
    </div>
    <div class="modal-meta">
      <div class="modal-section">
        <div class="modal-section-label">المشاعر</div>
        <div>${sentimentBadge(c.sentiment)}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الموضوع</div>
        <div class="modal-section-value">${c.topic}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الحي</div>
        <div class="modal-section-value">${c.district}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">التاريخ</div>
        <div class="modal-section-value">${formatDate(c.date)}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الحالة</div>
        <div>${statusBadge(c.status)}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الأولوية</div>
        <div>${priorityBadge(c.priority)}</div>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">الكلمات المفتاحية</div>
      <div class="keywords-list" style="margin-top:6px">${c.keywords.map(k => `<span class="keyword-chip">${k}</span>`).join('')}</div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
};

window.closeModal = function(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay').classList.remove('open');
  }
};
window.closeModalDirect = function() {
  document.getElementById('modalOverlay').classList.remove('open');
};

/* ===== ANALYZE ===== */
const KEYWORD_TOPICS = {
  'إنارة': 'إنارة الشوارع', 'أنارة': 'إنارة الشوارع', 'كهرباء': 'إنارة الشوارع', 'عمود': 'إنارة الشوارع',
  'طريق': 'حالة الطرق', 'شارع': 'حالة الطرق', 'رصيف': 'حالة الطرق', 'حفرة': 'حالة الطرق', 'مطب': 'حالة الطرق',
  'نظافة': 'نظافة بلدية', 'نظيف': 'نظافة بلدية',
  'قمامة': 'إدارة النفايات', 'نفايات': 'إدارة النفايات', 'حاوية': 'إدارة النفايات',
  'حديقة': 'الحدائق والمنتزهات', 'منتزه': 'الحدائق والمنتزهات', 'أشجار': 'الحدائق والمنتزهات',
  'رخصة': 'رخص البناء', 'بناء': 'رخص البناء', 'تصريح': 'رخص البناء',
  'تطبيق': 'خدمات إلكترونية', 'موقع': 'خدمات إلكترونية', 'إلكتروني': 'خدمات إلكترونية'
};
const NEGATIVE_WORDS = ['معطل','مكسور','تالف','خطر','أضرار','رائحة','مشكلة','سيء','ضعيف','قليل','لا يعمل','ازدحام','ممتلئ','متعطل','خراب','إهمال','تأخر','تأخير'];
const POSITIVE_WORDS = ['شكراً','ممتاز','رائع','جميل','تحسن','أحسن','جيد','مبادرة','استجابة سريعة','سريع','سهل'];

function analyzeText(text) {
  let posScore = 0, negScore = 0;
  POSITIVE_WORDS.forEach(w => { if (text.includes(w)) posScore += 2; });
  NEGATIVE_WORDS.forEach(w => { if (text.includes(w)) negScore += 2; });

  if (text.includes('لا') || text.includes('غير') || text.includes('لم')) negScore += 1;
  if (text.includes('أرجو') || text.includes('أطلب') || text.includes('أستفسر')) posScore += 0.5;

  let sentiment;
  if (posScore > negScore + 1) sentiment = 'positive';
  else if (negScore > posScore + 1) sentiment = 'negative';
  else sentiment = 'neutral';

  const confidence = Math.min(95, 55 + Math.abs(posScore - negScore) * 8);

  let topic = 'عام';
  for (const [kw, t] of Object.entries(KEYWORD_TOPICS)) {
    if (text.includes(kw)) { topic = t; break; }
  }

  const priority = negScore > 4 ? 'high' : negScore > 2 ? 'medium' : 'low';

  const keywords = [];
  [...Object.keys(KEYWORD_TOPICS), ...NEGATIVE_WORDS, ...POSITIVE_WORDS].forEach(w => {
    if (text.includes(w) && keywords.length < 5 && !keywords.includes(w)) keywords.push(w);
  });

  const templates = {
    positive: `السيد/السيدة المواطن الكريم،\n\nشكراً جزيلاً على تقييمكم الإيجابي وثقتكم بخدماتنا. يسعدنا سماع آرائكم وملاحظاتكم، ونؤكد لكم استمرار العمل بالمستوى ذاته لتقديم أفضل الخدمات.\n\nمع خالص التقدير،\nفريق خدمة المواطنين`,
    negative: `السيد/السيدة المواطن الكريم،\n\nتلقينا شكواكم وتم تسجيلها في نظامنا برقم مرجعي خاص. نعتذر عن هذا الإزعاج ونؤكد لكم أن الجهة المعنية ستتولى معالجة الأمر في أقرب وقت ممكن. سيتم التواصل معكم خلال 48 ساعة.\n\nمع خالص التقدير،\nإدارة الشكاوى`,
    neutral: `السيد/السيدة المواطن الكريم،\n\nشكراً لتواصلكم مع منصة صدى. تم استلام استفساركم وسيتم الرد عليكم من الجهة المختصة في غضون 24 ساعة عمل.\n\nمع خالص التقدير،\nفريق الدعم`
  };

  return { sentiment, confidence: Math.round(confidence), topic, priority, keywords, template: templates[sentiment] };
}

document.getElementById('analyzeBtn').addEventListener('click', () => {
  const text = document.getElementById('complaintTextarea').value.trim();
  if (!text) { showToast('الرجاء إدخال نص الشكوى أولاً'); return; }

  const result = analyzeText(text);
  const card = document.getElementById('analyzeResult');

  document.getElementById('resultConfidence').textContent = `دقة التحليل: ${result.confidence}%`;
  document.getElementById('resultSentiment').innerHTML = sentimentBadge(result.sentiment);
  document.getElementById('resultTopic').textContent = result.topic;
  document.getElementById('resultPriority').innerHTML = priorityBadge(result.priority);
  document.getElementById('resultKeywords').innerHTML = result.keywords.length
    ? result.keywords.map(k => `<span class="keyword-chip">${k}</span>`).join('')
    : '<span style="color:var(--text-muted);font-size:.83rem">لم يتم اكتشاف كلمات مفتاحية واضحة</span>';
  document.getElementById('resultTemplate').textContent = result.template;

  card.style.display = 'block';
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.getElementById('clearBtn').addEventListener('click', () => {
  document.getElementById('complaintTextarea').value = '';
  document.getElementById('analyzeResult').style.display = 'none';
});

/* ===== REPORTS ===== */
let monthlyChartInst = null;
function renderReportsScreen() {
  renderTopicsList();
  renderHeatmap();
  if (!monthlyChartInst) {
    setTimeout(() => renderMonthlyChart(), 50);
  }
}

function renderMonthlyChart() {
  if (monthlyChartInst) return;
  const ctx = document.getElementById('monthlyChart');
  if (!ctx) return;
  monthlyChartInst = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: MONTHLY_COMPARISON.labels,
      datasets: [
        {
          label: 'إيجابية',
          data: MONTHLY_COMPARISON.positive,
          backgroundColor: 'rgba(56,161,105,.8)',
          borderRadius: 4,
          barPercentage: 0.7
        },
        {
          label: 'محايدة',
          data: MONTHLY_COMPARISON.neutral,
          backgroundColor: 'rgba(160,174,192,.7)',
          borderRadius: 4,
          barPercentage: 0.7
        },
        {
          label: 'سلبية',
          data: MONTHLY_COMPARISON.negative,
          backgroundColor: 'rgba(229,62,62,.75)',
          borderRadius: 4,
          barPercentage: 0.7
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          rtl: true,
          labels: { font: { family: 'Tajawal', size: 12 }, color: '#4A5568' }
        },
        tooltip: {
          rtl: true,
          titleFont: { family: 'Tajawal' },
          bodyFont: { family: 'Tajawal' }
        }
      },
      scales: {
        x: {
          stacked: false,
          grid: { display: false },
          ticks: { font: { family: 'Tajawal', size: 12 }, color: '#718096' },
          border: { display: false }
        },
        y: {
          grid: { color: '#EDF2F7' },
          ticks: { font: { family: 'Tajawal', size: 11 }, color: '#A0AEC0' },
          border: { display: false }
        }
      }
    }
  });
  ctx.parentNode.style.height = '280px';
}

function renderTopicsList() {
  const el = document.getElementById('topicsList');
  if (!el) return;
  el.innerHTML = TRENDING_TOPICS.map(t => `
    <div class="topic-row">
      <div class="topic-row-header">
        <span class="topic-name">${t.name}</span>
        <span class="topic-count">${t.count} شكوى</span>
      </div>
      <div class="topic-bar-wrap">
        <div class="topic-bar-fill" style="width:${t.pct}%"></div>
      </div>
    </div>
  `).join('');
}

function renderHeatmap() {
  const el = document.getElementById('heatmapGrid');
  if (!el) return;
  el.innerHTML = DISTRICT_HEATMAP.map(d => `
    <div class="heatmap-cell lv${d.level}" title="${d.name}: ${d.count} شكوى">
      <div class="hm-district">${d.name}</div>
      <div class="hm-count">${d.count}</div>
    </div>
  `).join('');
}

/* ===== TOAST ===== */
let toastTimer = null;
window.showToast = function(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
};

/* ===== INIT ===== */
function init() {
  setHeaderDate();
  renderRecentTable();
  renderSentimentChart();
  renderTopicChart();
}

init();
