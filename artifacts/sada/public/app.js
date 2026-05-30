'use strict';

/* ===== EARLY REGISTRATION: tracking functions must be on window before any runtime error can stop later code ===== */
window.fillTrackDemo = function(ref, phone) {
  document.getElementById('trackRef').value   = ref;
  document.getElementById('trackPhone').value = phone;
  document.getElementById('trackError').textContent = '';
  document.getElementById('trackResult').style.display = 'none';
};

window.lookupTransaction = function() {
  const refVal   = document.getElementById('trackRef').value.trim().toUpperCase();
  const phoneVal = document.getElementById('trackPhone').value.trim();
  const errEl    = document.getElementById('trackError');
  const resultEl = document.getElementById('trackResult');
  errEl.textContent = '';
  resultEl.style.display = 'none';
  if (!refVal)   { errEl.textContent = 'يرجى إدخال رقم المرجع.'; return; }
  if (!phoneVal) { errEl.textContent = 'يرجى إدخال رقم الجوال.'; return; }
  if (!/^(05\d{8}|\+9665\d{8})$/.test(phoneVal)) { errEl.textContent = 'رقم الجوال غير صحيح.'; return; }
  /* TRACKING_DATA is defined later in this file and is always available when user clicks */
  var record = typeof TRACKING_DATA !== 'undefined'
    ? TRACKING_DATA.find(function(r){ return r.ref === refVal && r.phone === phoneVal; })
    : null;
  if (!record) { errEl.textContent = 'لم يتم العثور على معاملة مطابقة.'; return; }
  var typeClass   = { 'شكوى':'complaint', 'طلب':'request', 'اقتراح':'suggestion', 'استفسار':'inquiry' };
  var statusClass = { 'جديد':'req-new', 'قيد المراجعة':'req-reviewing', 'قيد التنفيذ':'req-implementing', 'مكتمل':'req-completed', 'مغلق':'req-closed' };
  document.getElementById('trRef').textContent        = record.ref;
  document.getElementById('trType').innerHTML         = '<span class="type-badge ' + (typeClass[record.type]||'') + '">' + record.type + '</span>';
  document.getElementById('trTitle').textContent      = record.title;
  document.getElementById('trStatus').innerHTML       = '<span class="status-badge ' + (statusClass[record.status]||'') + '">' + record.status + '</span>';
  document.getElementById('trDate').textContent       = record.date;
  document.getElementById('trLastUpdate').textContent = record.lastUpdate;
  document.getElementById('trNotes').textContent      = record.notes;
  resultEl.style.display = 'block';
  setTimeout(function(){ resultEl.scrollIntoView({ behavior:'smooth', block:'nearest' }); }, 50);
};

/* ===== MOCK DATA ===== */
const COMPLAINTS = [
  { id:"SDA-001", text:"تلاحظت وجود إنارة معطلة في شارع الأمير فهد منذ أكثر من أسبوعين، ولم يتم إصلاحها حتى الآن مما يشكل خطراً على المارة", sentiment:"negative", topic:"إنارة الشوارع", district:"حي الأمير سلطان", date:"2026-05-25", status:"قيد المعالجة", priority:"high", keywords:["إنارة معطلة","شارع","خطر"], suggestedAction:"تكليف فريق صيانة الإنارة للمعاينة والإصلاح خلال 24 ساعة" },
  { id:"SDA-002", text:"أشكركم على إنشاء الحديقة الجديدة في حي الروضة، إنها جميلة جداً وتوفر مكاناً رائعاً للعائلات والأطفال", sentiment:"positive", topic:"الحدائق والمنتزهات", district:"حي الروضة", date:"2026-05-24", status:"مغلقة", priority:"low", keywords:["حديقة جديدة","جميلة","عائلات"], suggestedAction:"شكر المواطن والإشارة إلى الخطط المستقبلية لتطوير المنتزهات" },
  { id:"SDA-003", text:"الطريق الرئيسي في حي النزهة يحتاج إلى إصلاح عاجل، فالحفر الكبيرة تسبب أضراراً للمركبات وتعرض السائقين للخطر", sentiment:"negative", topic:"حالة الطرق", district:"حي النزهة", date:"2026-05-23", status:"مفتوحة", priority:"high", keywords:["طريق","حفر","إصلاح عاجل"], suggestedAction:"إحالة إلى إدارة الطرق لجدولة إصلاح عاجل وتأمين الموقع مؤقتاً" },
  { id:"SDA-004", text:"أستفسر عن موعد تجديد رخصة البناء لمشروعي السكني، هل يمكن تقديم الطلب إلكترونياً؟", sentiment:"neutral", topic:"رخص البناء", district:"حي السلام", date:"2026-05-22", status:"قيد المعالجة", priority:"medium", keywords:["رخصة بناء","تجديد","إلكترونياً"], suggestedAction:"توجيه المواطن إلى البوابة الإلكترونية وإرسال دليل الاستخدام" },
  { id:"SDA-005", text:"النفايات تتراكم في زاوية الشارع منذ ثلاثة أيام ولم يمر عليها المجمعون، الرائحة أصبحت لا تطاق وتؤثر على الأهالي", sentiment:"negative", topic:"إدارة النفايات", district:"حي الأمير محمد", date:"2026-05-21", status:"قيد المعالجة", priority:"high", keywords:["نفايات","تراكم","رائحة"], suggestedAction:"إرسال شاحنة جمع النفايات للموقع وإعادة تقييم جدول المرور في الحي" },
  { id:"SDA-006", text:"البوابة الإلكترونية للإمارة تعمل بشكل ممتاز، استطعت إنهاء جميع خدماتي خلال دقائق", sentiment:"positive", topic:"خدمات إلكترونية", district:"حي الملك فهد، عرعر", date:"2026-05-20", status:"مغلقة", priority:"low", keywords:["بوابة إلكترونية","ممتاز","تطوير"], suggestedAction:"توثيق التقييم الإيجابي ومشاركته مع فريق التطوير الرقمي" },
  { id:"SDA-007", text:"لاحظت أن الحديقة في حي الصفا تحتاج إلى صيانة، الأجهزة الرياضية مكسورة وخطيرة على الأطفال", sentiment:"negative", topic:"الحدائق والمنتزهات", district:"حي الصفا", date:"2026-05-19", status:"مفتوحة", priority:"medium", keywords:["حديقة","صيانة","أجهزة مكسورة"], suggestedAction:"جدولة زيارة ميدانية لفريق صيانة الحدائق وإغلاق المعدات الخطرة مؤقتاً" },
  { id:"SDA-008", text:"هل يمكن الاستفسار عن إجراءات الحصول على رخصة محل تجاري؟ أريد فتح مطعم صغير في الحي", sentiment:"neutral", topic:"رخص البناء", district:"حي العزيزية", date:"2026-05-18", status:"قيد المعالجة", priority:"low", keywords:["رخصة","محل تجاري","إجراءات"], suggestedAction:"إرسال دليل إجراءات ترخيص المحلات التجارية وتحديد موعد استشاري" },
  { id:"SDA-009", text:"النظافة في حي الملك عبدالله تحسنت كثيراً هذا الشهر، فريق النظافة يعمل بجد وإخلاص", sentiment:"positive", topic:"نظافة الأحياء", district:"حي الملك عبدالله، عرعر", date:"2026-05-17", status:"مغلقة", priority:"low", keywords:["نظافة","تحسن","فريق نظافة"], suggestedAction:"مشاركة التقييم الإيجابي مع فريق النظافة وتحفيزهم" },
  { id:"SDA-010", text:"عمود الإنارة أمام منزلنا تعطل منذ عشرة أيام، أرجو التدخل العاجل خصوصاً أن المنطقة أصبحت مظلمة تماماً ليلاً", sentiment:"negative", topic:"إنارة الشوارع", district:"حي الفيصلية", date:"2026-05-16", status:"قيد المعالجة", priority:"high", keywords:["عمود إنارة","معطل","مظلمة"], suggestedAction:"رفع أمر عمل عاجل لفريق صيانة الإنارة مع الإخطار بموعد الإصلاح" },
  { id:"SDA-011", text:"شكراً جزيلاً على الاستجابة السريعة لبلاغ الطريق التالف، تم الإصلاح في أقل من ٤٨ ساعة", sentiment:"positive", topic:"حالة الطرق", district:"حي النسيم", date:"2026-05-15", status:"مغلقة", priority:"low", keywords:["شكراً","استجابة سريعة","إصلاح"], suggestedAction:"توثيق حالة النجاح وإبراز زمن الاستجابة في تقارير الأداء" },
  { id:"SDA-012", text:"المياه تتجمع في تقاطع شارعي الأمير عبدالله والوادي عند كل مطر مما يعطل السير ويسبب حوادث", sentiment:"negative", topic:"حالة الطرق", district:"حي الوادي", date:"2026-05-14", status:"مفتوحة", priority:"high", keywords:["تجمع مياه","تقاطع","حوادث"], suggestedAction:"إحالة إلى إدارة الصرف الصحي لمعالجة مشكلة تصريف الأمطار" },
  { id:"SDA-013", text:"هل يوجد برنامج لزراعة الأشجار في الأحياء السكنية؟ نريد تشجير شارعنا لتلطيف الجو صيفاً", sentiment:"neutral", topic:"الحدائق والمنتزهات", district:"حي الرياض", date:"2026-05-13", status:"قيد المعالجة", priority:"low", keywords:["زراعة أشجار","تشجير","تلطيف"], suggestedAction:"تضمين الطلب في برنامج التشجير السنوي والتواصل مع مقدم الطلب" },
  { id:"SDA-014", text:"تطبيق خدمات الإمارة ممتاز جداً، يوفر الكثير من الوقت، لكن يحتاج إلى تحديث قسم تتبع الطلبات", sentiment:"positive", topic:"خدمات إلكترونية", district:"حي الربيع، عرعر", date:"2026-05-12", status:"مغلقة", priority:"medium", keywords:["تطبيق","ممتاز","تتبع طلبات"], suggestedAction:"رفع الملاحظة إلى فريق تطوير التطبيق لتحسين تجربة المستخدم" },
  { id:"SDA-015", text:"حاويات النفايات في الحي ممتلئة منذ يومين ولم تُفرَّغ بعد، الوضع غير مقبول ويؤثر على صحة السكان", sentiment:"negative", topic:"إدارة النفايات", district:"حي الشفاء", date:"2026-05-11", status:"قيد المعالجة", priority:"medium", keywords:["حاويات","ممتلئة","صحة"], suggestedAction:"إرسال سيارة رفع إضافية للحي وإعادة النظر في تكرار الجمع" },
  { id:"SDA-016", text:"أريد الاستفسار عن اشتراطات البناء للطابق الثالث في المنازل السكنية ضمن نطاق الإمارة", sentiment:"neutral", topic:"رخص البناء", district:"حي الملك فيصل، رفحاء", date:"2026-05-10", status:"قيد المعالجة", priority:"low", keywords:["اشتراطات بناء","طابق ثالث","نطاق الإمارة"], suggestedAction:"إرسال الاشتراطات الفنية للبناء وتحديد موعد مع المهندس المختص" },
  { id:"SDA-017", text:"إنارة الشارع الجانبي خلف المدرسة لا تعمل منذ أسبوع، والأطفال يمشون في الظلام صباحاً", sentiment:"negative", topic:"إنارة الشوارع", district:"حي الحرس الوطني", date:"2026-05-09", status:"مفتوحة", priority:"high", keywords:["إنارة","مدرسة","أطفال"], suggestedAction:"إصلاح عاجل نظراً للطابع الأمني بالقرب من المدرسة — أولوية قصوى" },
  { id:"SDA-018", text:"تم تنظيف الشوارع بشكل رائع هذا الأسبوع، المدينة تبدو نظيفة ومشرفة، شكراً لفريق النظافة المجتهد", sentiment:"positive", topic:"نظافة الأحياء", district:"حي الملك خالد، رفحاء", date:"2026-05-08", status:"مغلقة", priority:"low", keywords:["نظافة رائعة","شوارع نظيفة","شكراً"], suggestedAction:"نقل الشكر الرسمي إلى الفريق الميداني وتوثيقه في سجل الأداء" },
  { id:"SDA-019", text:"منتزه حي الورود يحتاج إلى إضافة مظلات للحماية من الشمس، الحرارة الشديدة تمنع الأهالي من الاستفادة منه", sentiment:"negative", topic:"الحدائق والمنتزهات", district:"حي الورود", date:"2026-05-07", status:"قيد المعالجة", priority:"medium", keywords:["منتزه","مظلات","حرارة"], suggestedAction:"دراسة إضافة مظلات ضمن ميزانية تطوير المنتزهات للفترة القادمة" },
  { id:"SDA-020", text:"واجهت صعوبة في تسجيل الدخول إلى البوابة الإلكترونية، هل هناك صيانة مجدولة؟", sentiment:"neutral", topic:"خدمات إلكترونية", district:"حي الشرق", date:"2026-05-06", status:"مغلقة", priority:"low", keywords:["تسجيل دخول","بوابة إلكترونية","صيانة"], suggestedAction:"التحقق من سجلات الدخول وإرسال تعليمات استعادة كلمة المرور" },
  { id:"SDA-021", text:"رصيف الطريق أمام متجرنا مكسور ويسبب خطراً على المشاة، أرجو الإصلاح في أقرب فرصة", sentiment:"negative", topic:"حالة الطرق", district:"حي الأندلس", date:"2026-05-05", status:"مفتوحة", priority:"medium", keywords:["رصيف مكسور","مشاة","خطر"], suggestedAction:"جدولة إصلاح الرصيف وتأمين مسار بديل للمشاة مؤقتاً" },
  { id:"SDA-022", text:"شكراً للإمارة على إنجاز مشروع رصف الشارع الرئيسي قبل الموعد المحدد، نتمنى الاستمرار", sentiment:"positive", topic:"حالة الطرق", district:"حي اليرموك، رفحاء", date:"2026-05-04", status:"مغلقة", priority:"low", keywords:["رصف","إنجاز","قبل الموعد"], suggestedAction:"توثيق الإنجاز المبكر وإبرازه في تقارير الأداء التشغيلي" },
  { id:"SDA-023", text:"القمامة ملقاة في الحي منذ أيام ولم يأتِ أحد لجمعها، الروائح الكريهة تنتشر في المنطقة بأكملها", sentiment:"negative", topic:"إدارة النفايات", district:"حي الصناعية", date:"2026-05-03", status:"قيد المعالجة", priority:"high", keywords:["قمامة","روائح كريهة","جمع النفايات"], suggestedAction:"إرسال فريق طوارئ فوري وإعادة هيكلة خط جمع النفايات في الحي" },
  { id:"SDA-024", text:"أود الاستفسار عن إجراءات تعديل مخطط المبنى التجاري بعد الحصول على الرخصة الأصلية", sentiment:"neutral", topic:"رخص البناء", district:"حي التجاري", date:"2026-05-02", status:"قيد المعالجة", priority:"low", keywords:["تعديل مخطط","مبنى تجاري","رخصة"], suggestedAction:"إحالة إلى قسم التراخيص لتحديد آلية تعديل المخططات وفق الأنظمة" },
  { id:"SDA-025", text:"الحديقة العامة في حي الملك فيصل اتسخت كثيراً، الزوار يتركون القمامة في كل مكان، نحتاج حملة توعية", sentiment:"negative", topic:"نظافة الأحياء", district:"حي الملك فيصل، رفحاء", date:"2026-05-01", status:"مفتوحة", priority:"medium", keywords:["حديقة","قمامة","توعية"], suggestedAction:"نشر لافتات توعية وتكثيف تواجد عمال النظافة في نهايات الأسبوع" },
  { id:"SDA-026", text:"أنارات الشوارع في حي الواحة تعمل بكفاءة عالية، الحي أصبح أكثر أماناً في الليل", sentiment:"positive", topic:"إنارة الشوارع", district:"حي الواحة", date:"2026-04-30", status:"مغلقة", priority:"low", keywords:["إنارة","كفاءة","أمان"], suggestedAction:"توثيق الحالة المميزة ونشرها كمثال في نشرة الأداء الشهرية" },
  { id:"SDA-027", text:"الخدمة الإلكترونية لتجديد تصاريح البناء سريعة وسهلة الاستخدام، أنهيت الإجراءات في أقل من عشر دقائق", sentiment:"positive", topic:"خدمات إلكترونية", district:"حي البستان", date:"2026-04-29", status:"مغلقة", priority:"low", keywords:["تصاريح بناء","سريعة","سهلة"], suggestedAction:"توثيق التقييم الإيجابي كمؤشر رضا في تقرير الخدمات الرقمية" },
  { id:"SDA-028", text:"مفترق الشوارع في المنطقة الصناعية يشهد ازدحاماً شديداً بسبب إغلاق جزء من الطريق للصيانة دون تنسيق", sentiment:"negative", topic:"حالة الطرق", district:"حي الصناعية", date:"2026-04-28", status:"مفتوحة", priority:"high", keywords:["ازدحام","إغلاق طريق","صيانة"], suggestedAction:"التنسيق مع المرور لتفعيل مسارات بديلة وتحديد جدول إصلاح واضح" },
  { id:"SDA-029", text:"أرغب في الاستفسار عن مواعيد جمع النفايات في منطقتنا، هل تغير الجدول الزمني؟", sentiment:"neutral", topic:"إدارة النفايات", district:"حي الريان", date:"2026-04-27", status:"مغلقة", priority:"low", keywords:["مواعيد جمع النفايات","جدول","استفسار"], suggestedAction:"إرسال جدول مرور سيارات النفايات المحدث للمنطقة" },
  { id:"SDA-030", text:"تشغيل نوافير حديقة الأمير سعود أضفى جمالاً رائعاً على المنطقة، جزاكم الله خيراً", sentiment:"positive", topic:"الحدائق والمنتزهات", district:"حي الأمير سعود", date:"2026-04-26", status:"مغلقة", priority:"low", keywords:["نوافير","حديقة","جمال"], suggestedAction:"توثيق الإيجابي في تقرير تطوير البنية التحتية الترفيهية" },
  { id:"SDA-031", text:"أعمدة الإنارة في الشارع الجديد لم تُشغَّل بعد مرور شهرين على تركيبها، ما السبب؟", sentiment:"negative", topic:"إنارة الشوارع", district:"حي الغروب", date:"2026-04-25", status:"قيد المعالجة", priority:"medium", keywords:["أعمدة إنارة","لم تُشغَّل","تأخير"], suggestedAction:"التحقق من حالة التوصيل الكهربائي ومتابعة المقاول المنفذ" },
  { id:"SDA-032", text:"الطريق الدائري في الجهة الشمالية يحتاج إلى توسعة، الازدحام في ساعات الذروة لا يُحتمل", sentiment:"negative", topic:"حالة الطرق", district:"حي الشمالي", date:"2026-04-24", status:"مفتوحة", priority:"medium", keywords:["طريق دائري","توسعة","ازدحام"], suggestedAction:"رفع الطلب ضمن خطة التوسعة العمرانية للفترة القادمة مع دراسة مرورية" },
  { id:"SDA-033", text:"قسم الشكاوى في الموقع الإلكتروني سهل الاستخدام جداً ويوفر متابعة فورية، تجربة ممتازة", sentiment:"positive", topic:"خدمات إلكترونية", district:"حي الغدير", date:"2026-04-23", status:"مغلقة", priority:"low", keywords:["قسم الشكاوى","متابعة فورية","ممتازة"], suggestedAction:"استخدام هذا التقييم في عرض نجاحات المنصة الرقمية" },
  { id:"SDA-034", text:"العمال يتركون مواد البناء على الرصيف لأيام مما يعيق المشاة ويلوث البيئة المحيطة", sentiment:"negative", topic:"نظافة الأحياء", district:"حي الحمراء، طريف", date:"2026-04-22", status:"قيد المعالجة", priority:"medium", keywords:["مواد بناء","رصيف","عائق"], suggestedAction:"توجيه إنذار للمقاول وإلزامه بإزالة المخلفات خلال 48 ساعة" },
  { id:"SDA-035", text:"أريد معرفة إذا كان يجب الحصول على موافقة مسبقة قبل إضافة مستودع ملحق بالمنزل", sentiment:"neutral", topic:"رخص البناء", district:"حي الخزامى", date:"2026-04-21", status:"قيد المعالجة", priority:"low", keywords:["موافقة مسبقة","مستودع","ملحق"], suggestedAction:"إرسال متطلبات الملاحق السكنية ونماذج الطلب الخاصة بها" },
  { id:"SDA-036", text:"سكان الحي يحيون جهود طاقم النظافة الصباحية، الشوارع نظيفة ومرتبة بشكل لافت هذه الأيام", sentiment:"positive", topic:"نظافة الأحياء", district:"حي القدس، طريف", date:"2026-04-20", status:"مغلقة", priority:"low", keywords:["نظافة صباحية","شوارع نظيفة","جهود"], suggestedAction:"نقل التقدير للفريق الميداني وتوثيقه في نظام تقييم الأداء" },
  { id:"SDA-037", text:"البالوعات مكشوفة في الشارع الجانبي وتشكل خطراً داهماً على الأطفال والمشاة، أرجو التدخل الفوري", sentiment:"negative", topic:"حالة الطرق", district:"حي الزهور", date:"2026-04-19", status:"مفتوحة", priority:"high", keywords:["بالوعات مكشوفة","خطر","أطفال"], suggestedAction:"إرسال فريق طوارئ فوري لتأمين البالوعة وجدولة إصلاح دائم" },
  { id:"SDA-038", text:"هل يمكن تخصيص جزء من الحديقة العامة لإقامة فعاليات اجتماعية للحي؟", sentiment:"neutral", topic:"الحدائق والمنتزهات", district:"حي النور", date:"2026-04-18", status:"قيد المعالجة", priority:"low", keywords:["حديقة عامة","فعاليات","تخصيص"], suggestedAction:"إحالة الطلب لقسم شؤون الأحياء للنظر في إمكانية تخصيص المساحة" },
  { id:"SDA-039", text:"نظام الإبلاغ الإلكتروني ينبغي أن يتيح إرفاق الصور مباشرة عند تقديم البلاغ، ميزة مهمة جداً", sentiment:"neutral", topic:"خدمات إلكترونية", district:"حي الأمل", date:"2026-04-17", status:"مغلقة", priority:"medium", keywords:["نظام إبلاغ","إرفاق صور","مقترح"], suggestedAction:"رفع المقترح لفريق تطوير المنصة الرقمية لدراسة إمكانية التطبيق" },
  { id:"SDA-040", text:"شاحنات جمع القمامة تمر في ساعات الفجر وتحدث ضجيجاً مزعجاً يوقظ السكان", sentiment:"negative", topic:"إدارة النفايات", district:"حي الربوة", date:"2026-04-16", status:"قيد المعالجة", priority:"medium", keywords:["شاحنات القمامة","ضجيج","الفجر"], suggestedAction:"مراجعة جدول مرور شاحنات النفايات وتعديله لمواعيد أقل إزعاجاً" },
  { id:"SDA-041", text:"قطع الأشجار القديمة في الشوارع لتوسيع الطرق قرار مؤسف دون دراسة بدائل للحفاظ عليها", sentiment:"negative", topic:"الحدائق والمنتزهات", district:"حي النزهة", date:"2026-04-15", status:"مفتوحة", priority:"medium", keywords:["أشجار قديمة","قطع","توسيع طرق"], suggestedAction:"إشراك المجتمع في قرارات تطوير البنية التحتية التي تمس البيئة" },
  { id:"SDA-042", text:"أعجبني جداً مشروع إضاءة شارع الملك عبدالعزيز بأعمدة ذكية، يعطي المنطقة مظهراً حضارياً متميزاً", sentiment:"positive", topic:"إنارة الشوارع", district:"حي الملك عبدالعزيز", date:"2026-04-14", status:"مغلقة", priority:"low", keywords:["إضاءة ذكية","مشروع","حضاري"], suggestedAction:"توثيق النجاح وإدراجه في تقرير مشاريع التحول الحضري" },
  { id:"SDA-043", text:"الرصيف المخصص للمشاة تحت الجسر مليء بمياه الصرف وغير صالح للاستخدام منذ أسبوع", sentiment:"negative", topic:"نظافة الأحياء", district:"حي الجسر، طريف", date:"2026-04-13", status:"قيد المعالجة", priority:"high", keywords:["رصيف","مياه مجاري","غير صالح"], suggestedAction:"إحالة عاجلة لقسم الصرف الصحي والصحة البيئية للمعالجة الفورية" },
  { id:"SDA-044", text:"أستفسر عن إمكانية الحصول على رخصة بناء مؤقتة لإقامة مظلة خشبية في الفناء الخلفي", sentiment:"neutral", topic:"رخص البناء", district:"حي الغانم", date:"2026-04-12", status:"مغلقة", priority:"low", keywords:["رخصة مؤقتة","مظلة خشبية","فناء"], suggestedAction:"إرسال اشتراطات الإنشاءات المؤقتة والخطوات اللازمة للحصول على الإذن" },
  { id:"SDA-045", text:"خدمة متابعة طلبات التصاريح عبر الرسائل النصية فكرة رائعة، توفر الوقت وتبقينا على اطلاع", sentiment:"positive", topic:"خدمات إلكترونية", district:"حي السرور", date:"2026-04-11", status:"مغلقة", priority:"low", keywords:["رسائل نصية","متابعة","تصاريح"], suggestedAction:"توثيق الرأي الإيجابي وتعزيز هذه الخدمة في التواصل الرقمي المستقبلي" },
  { id:"SDA-046", text:"صناديق القمامة في الحدائق العامة قليلة جداً، مما يضطر الزوار لإلقاء النفايات على الأرض", sentiment:"negative", topic:"إدارة النفايات", district:"حي الواحة", date:"2026-04-10", status:"قيد المعالجة", priority:"medium", keywords:["صناديق قمامة","حدائق عامة","قليلة"], suggestedAction:"إضافة صناديق قمامة إضافية في الحدائق وتكثيف جولات الجمع في عطل نهاية الأسبوع" },
  { id:"SDA-047", text:"جهود الصيانة الدورية للطرق واضحة ومحسوسة، شكراً على الاهتمام المستمر بالبنية التحتية", sentiment:"positive", topic:"حالة الطرق", district:"حي الضباب", date:"2026-04-09", status:"مغلقة", priority:"low", keywords:["صيانة دورية","طرق","بنية تحتية"], suggestedAction:"تعزيز برنامج الصيانة الوقائية الدورية وإبراز نتائجه في التقارير" },
  { id:"SDA-048", text:"العلامات الإرشادية في الطرق الجديدة غير واضحة أو مفقودة، مما يسبب ارتباكاً للسائقين", sentiment:"negative", topic:"حالة الطرق", district:"حي التوسعة", date:"2026-04-08", status:"مفتوحة", priority:"medium", keywords:["علامات إرشادية","غير واضحة","سائقين"], suggestedAction:"مراجعة اللوحات الإرشادية في الطرق الجديدة وإحالة القصور للمقاول" },
  { id:"SDA-049", text:"حصلت على خدماتي الحكومية عبر التطبيق الذكي في دقيقتين فقط، التحول الرقمي رائع", sentiment:"positive", topic:"خدمات إلكترونية", district:"حي المنتزه، العويقيلة", date:"2026-04-07", status:"مغلقة", priority:"low", keywords:["تطبيق ذكي","تحول رقمي","سريع"], suggestedAction:"توظيف هذا التقييم في حملات التوعية برقمنة الخدمات الحكومية" },
  { id:"SDA-050", text:"أشجار الحي بحاجة ماسة إلى تشذيب، فروعها تعيق الرؤية على اللافتات وتطال الأسلاك الكهربائية", sentiment:"negative", topic:"الحدائق والمنتزهات", district:"حي المحمدية", date:"2026-04-06", status:"قيد المعالجة", priority:"medium", keywords:["أشجار","تشذيب","أسلاك كهربائية"], suggestedAction:"جدولة عملية تشذيب عاجلة مع التنسيق مع شركة الكهرباء" },
  { id:"SDA-051", text:"منطقة تصريف الأمطار في حي السهل تحتاج توسعة، كل موسم أمطار يتحول الشارع إلى بحيرة", sentiment:"negative", topic:"حالة الطرق", district:"حي السهل", date:"2026-04-05", status:"مفتوحة", priority:"high", keywords:["تصريف أمطار","توسعة","فيضان"], suggestedAction:"الطلب من إدارة البنية التحتية إجراء دراسة هيدرولوجية شاملة للمنطقة" },
  { id:"SDA-052", text:"نقدر جهود العاملين في الإمارة ونتمنى استمرار هذا المستوى الرائع من الخدمات", sentiment:"positive", topic:"نظافة الأحياء", district:"حي المروج، العويقيلة", date:"2026-04-04", status:"مغلقة", priority:"low", keywords:["جهود","خدمات رائعة","المنطقة"], suggestedAction:"توثيق التقييم العام الإيجابي وإدراجه في التقرير الشهري للرضا" }
];

const SENTIMENT_TREND = (() => {
  const labels = [], positive = [], neutral = [], negative = [];
  const today = new Date("2026-05-29");
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    labels.push(`${d.getDate()}/${d.getMonth()+1}`);
    positive.push(Math.floor(30 + Math.random()*20));
    neutral.push(Math.floor(15 + Math.random()*15));
    negative.push(Math.floor(18 + Math.random()*20));
  }
  return { labels, positive, neutral, negative };
})();

const TOPIC_DISTRIBUTION = {
  labels:["نظافة الأحياء","إنارة الشوارع","حالة الطرق","الحدائق والمنتزهات","خدمات إلكترونية","رخص البناء","إدارة النفايات"],
  data:[18,14,22,12,11,9,14]
};

const MONTHLY_COMPARISON = {
  labels:["نوفمبر","ديسمبر","يناير","فبراير","مارس","أبريل","مايو"],
  positive:[320,290,355,310,380,415,420],
  neutral:[180,160,195,175,205,220,218],
  negative:[280,310,265,295,250,240,230]
};

const TRENDING_TOPICS = [
  { name:"حالة الطرق", count:245, pct:82 },
  { name:"إنارة الشوارع", count:198, pct:66 },
  { name:"نظافة الأحياء", count:187, pct:63 },
  { name:"إدارة النفايات", count:162, pct:54 },
  { name:"الحدائق والمنتزهات", count:134, pct:45 },
  { name:"رخص البناء", count:98, pct:33 },
  { name:"خدمات إلكترونية", count:87, pct:29 }
];

const RISING_TOPICS = [
  { name:"إنارة الشوارع", pct:"+45%" },
  { name:"نظافة الأحياء — حي الروضة، عرعر", pct:"+38%" },
  { name:"خدمات إلكترونية", pct:"+27%" }
];


const ALERTS_DATA = [
  {
    severity:"critical",
    title:"ارتفاع شكاوى الإنارة بنسبة 45% خلال أسبوع",
    desc:"تضاعفت شكاوى الإنارة المعطلة في أحياء منطقة الحدود الشمالية خلال الأسبوع الماضي بشكل غير مسبوق، ولا سيما في أحياء عرعر ورفحاء.",
    date:"اليوم — 09:14 ص",
    filters:{ topic:'إنارة الشوارع', priority:'high' }
  },
  {
    severity:"medium",
    title:"تكرار شكاوى النظافة في حي الروضة، عرعر",
    desc:"رصد النظام تركزاً غير عادي لشكاوى نظافة الأحياء في حي الروضة بعرعر خلال الأسبوعين الماضيين مع تكرار لنفس الموقع الجغرافي.",
    date:"أمس — 04:32 م",
    filters:{ topic:'نظافة الأحياء', district:'حي الروضة', city:'عرعر', priority:'medium' }
  },
  {
    severity:"low",
    title:"تصاعد الشكاوى السلبية حول الخدمات الإلكترونية",
    desc:"لوحظ ارتفاع نسبي في الشكاوى المتعلقة بصعوبة الوصول إلى البوابة الإلكترونية للإمارة وخاصة في ساعات الذروة.",
    date:"26/05/2026 — 11:00 ص",
    filters:{ topic:'خدمات إلكترونية', sentiment:'negative', priority:'low' }
  }
];

/* ===== PAGE NAVIGATION ===== */
window.showPage = function(page, e) {
  if (e) e.preventDefault();
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');
  window.scrollTo(0, 0);
};

window.scrollToFeatures = function(e) {
  e.preventDefault();
  document.getElementById('features')?.scrollIntoView({ behavior:'smooth' });
};

/* ===== LOGIN ===== */
window.doLogin = function(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  const err   = document.getElementById('loginError');
  if (email === 'admin@sada.gov.sa' && pass === 'Sada@123') {
    err.textContent = '';
    closeLoginModal();
    showPage('admin');
    setTimeout(() => { initAdmin(); }, 100);
  } else {
    err.textContent = 'بيانات الدخول غير صحيحة. يرجى استخدام البيانات التجريبية المعروضة أعلاه.';
  }
};

/* ===== PUBLIC COMPLAINT ===== */
window.updateFormByType = function() {
  const type = document.getElementById('pubType').value;
  const titleEl = document.getElementById('pubTitle');
  const textEl  = document.getElementById('pubText');
  const ph = {
    'شكوى':    { title:'مثال: تعطل إنارة الشارع، تراكم النفايات، كسر الرصيف', text:'صف الشكوى بالتفصيل: ما المشكلة؟ متى بدأت؟ وما تأثيرها على الحي؟' },
    'طلب':     { title:'مثال: طلب صيانة حديقة، طلب إضافة حاويات، طلب تحسين مرفق', text:'صف الطلب بوضوح: ما الخدمة المطلوبة؟ أين الموقع؟ ما الأسباب الداعية للطلب؟' },
    'اقتراح':  { title:'مثال: اقتراح زيادة التشجير، اقتراح تطوير التطبيق الإلكتروني', text:'صف اقتراحك: ما الفكرة؟ كيف تفيد الحي أو المدينة؟ ما الخطوات التنفيذية المقترحة؟' },
    'استفسار': { title:'مثال: الاستفسار عن حالة معاملة، أو متطلبات رخصة بناء', text:'ما الذي تودّ الاستفسار عنه؟ أدخل تفاصيل استفسارك وسيتم الرد في أقرب وقت.' },
  }[type] || { title:'أدخل عنواناً موجزاً للمعاملة', text:'أدخل التفاصيل الكاملة هنا...' };
  if (titleEl) titleEl.placeholder = ph.title;
  if (textEl)  textEl.placeholder  = ph.text;
};

window.submitComplaint = function(e) {
  e.preventDefault();
  const district = document.getElementById('pubDistrict').value;
  const phone    = document.getElementById('pubPhone').value.trim();
  const type     = document.getElementById('pubType').value;
  const title    = document.getElementById('pubTitle').value.trim();
  const text     = document.getElementById('pubText').value.trim();
  const ack      = document.getElementById('pubAck').checked;
  const err      = document.getElementById('pubError');
  if (!district) { err.textContent = 'يرجى اختيار المدينة أو الحي.'; return; }
  if (!phone)    { err.textContent = 'يرجى إدخال رقم الجوال.'; return; }
  if (!/^(05\d{8}|\+9665\d{8})$/.test(phone)) {
    err.textContent = 'رقم الجوال غير صحيح — يُقبل: 05XXXXXXXX أو +9665XXXXXXXX'; return;
  }
  if (!type)     { err.textContent = 'يرجى اختيار نوع المعاملة.'; return; }
  if (!title)    { err.textContent = 'يرجى إدخال عنوان المعاملة.'; return; }
  if (!text)     { err.textContent = 'يرجى إدخال تفاصيل المعاملة.'; return; }
  if (!ack)      { err.textContent = 'يرجى تأكيد الإقرار بصحة المعلومات.'; return; }
  err.textContent = '';
  const codeMap = { 'شكوى':'C', 'طلب':'R', 'اقتراح':'S', 'استفسار':'I' };
  const code = codeMap[type] || 'X';
  const num  = String(Math.floor(1000 + Math.random() * 9000));
  const ref  = 'SDA-' + code + '-2026-' + num;
  const labels = { 'شكوى':'الشكوى', 'طلب':'الطلب', 'اقتراح':'الاقتراح', 'استفسار':'الاستفسار' };
  document.getElementById('successRef').textContent = 'رقم المرجع: ' + ref;
  const labelEl = document.getElementById('successTypeLabel');
  if (labelEl) labelEl.textContent = 'تم استلام ' + (labels[type] || 'المعاملة') + ' بنجاح';
  const smsEl = document.getElementById('smsPreviewBody');
  if (smsEl) smsEl.textContent =
    'عزيزي المستفيد،\n\nتم استلام طلبكم بنجاح عبر منصة صدى.\n\nرقم المرجع:\n' + ref +
    '\n\nيمكن استخدام الرقم عند المتابعة أو الاستفسار.\n\nشكراً لتواصلكم.\n\nمنصة صدى';
  document.getElementById('complaintFormWrap').style.display = 'none';
  document.getElementById('complaintSuccess').style.display  = 'flex';
};

window.resetComplaint = function() {
  document.getElementById('pubComplaintForm').reset();
  document.getElementById('pubError').textContent = '';
  const titleEl = document.getElementById('pubTitle');
  const textEl  = document.getElementById('pubText');
  if (titleEl) titleEl.placeholder = 'أدخل عنواناً موجزاً للمعاملة';
  if (textEl)  textEl.placeholder  = 'أدخل التفاصيل الكاملة هنا...';
  document.getElementById('complaintFormWrap').style.display = 'block';
  document.getElementById('complaintSuccess').style.display  = 'none';
};

/* ===== ADMIN INIT ===== */
let adminInited = false;
function initAdmin() {
  if (adminInited) return;
  adminInited = true;
  setHeaderDate();
  renderRecentTable();
  renderSentimentChart();
  renderTopicChart();
  populateAnalyzeSelect();
  bindInboxFilters();
}

/* ===== ADMIN NAVIGATION ===== */
const screenTitles = {
  dashboard:'لوحة التحكم', import:'استيراد الشكاوى', analyze:'تحليل المشاعر',
  trends:'الاتجاهات الزمنية', topics:'المواضيع المتكررة', alerts:'التنبيهات',
  report:'تقرير الإدارة', inbox:'سجل الشكاوى', detail:'تفاصيل شكوى',
  requests:'إدارة الطلبات والمعاملات'
};

function navigateTo(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
  const el = document.getElementById('screen-' + screen);
  if (el) el.classList.add('active');
  document.querySelectorAll(`[data-screen="${screen}"]`).forEach(a => a.classList.add('active'));
  const titleEl = document.getElementById('header-title');
  if (titleEl) titleEl.textContent = screenTitles[screen] || '';
  if (screen === 'inbox')       renderInboxScreen();
  if (screen === 'trends')      renderTrendsScreen();
  if (screen === 'topics')      renderTopicsScreen();
  if (screen === 'alerts')      renderAlertsScreen();
  if (screen === 'report')      { initReportScreen(); }
  if (screen === 'requests')    renderRequestsScreen();
  document.getElementById('page-admin')?.querySelector('.main-area')?.scrollTo({ top:0 });
}

document.addEventListener('click', function(e) {
  const link = e.target.closest('[data-screen]');
  if (link && document.getElementById('page-admin').classList.contains('active')) {
    e.preventDefault();
    navigateTo(link.dataset.screen);
  }
});

/* ===== HEADER DATE ===== */
function setHeaderDate() {
  const now = new Date();
  const el  = document.getElementById('header-date');
  if (el) el.textContent = now.toLocaleDateString('ar-SA', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

/* ===== HELPERS ===== */
function sentimentLabel(s) { return s==='positive'?'إيجابية':s==='negative'?'سلبية':'محايدة'; }
function sentimentBadge(s) { return `<span class="badge ${s}">${sentimentLabel(s)}</span>`; }
function statusBadge(s) {
  const cls = s==='مفتوحة'?'open':s==='قيد المعالجة'?'processing':'closed';
  return `<span class="status-badge ${cls}">${s}</span>`;
}
function priorityBadge(p) {
  const cls   = p==='high'?'high':p==='medium'?'medium':'low';
  const label = p==='high'?'عالية':p==='medium'?'متوسطة':'منخفضة';
  return `<span class="priority-badge ${cls}">${label}</span>`;
}
function formatDate(d) { const p=d.split('-'); return `${p[2]}/${p[1]}/${p[0]}`; }

/* ===== DASHBOARD RECENT TABLE ===== */
function renderRecentTable() {
  const tbody = document.getElementById('recentTableBody');
  if (!tbody) return;
  tbody.innerHTML = COMPLAINTS.slice(0,6).map(c => `
    <tr onclick="openDetail('${c.id}')" style="cursor:pointer">
      <td><span class="row-id">${c.id}</span></td>
      <td><span class="complaint-excerpt">${c.text}</span></td>
      <td>${sentimentBadge(c.sentiment)}</td>
      <td>${c.topic}</td>
      <td>${formatDate(c.date)}</td>
      <td>${statusBadge(c.status)}</td>
    </tr>`).join('');
}

/* ===== CHARTS ===== */
let sentimentChartInst=null, topicChartInst=null, trendsLineInst=null, trendsBarInst=null, topicsDonutInst=null;

function renderSentimentChart() {
  if (sentimentChartInst) return;
  const ctx = document.getElementById('sentimentChart')?.getContext('2d');
  if (!ctx) return;
  sentimentChartInst = new Chart(ctx, {
    type:'line',
    data:{ labels:SENTIMENT_TREND.labels, datasets:[
      { label:'إيجابية', data:SENTIMENT_TREND.positive, borderColor:'#38A169', backgroundColor:'rgba(56,161,105,.08)', borderWidth:2.5, tension:0.4, fill:true, pointRadius:0 },
      { label:'محايدة',  data:SENTIMENT_TREND.neutral,  borderColor:'#A0AEC0', backgroundColor:'rgba(160,174,192,.04)', borderWidth:2, tension:0.4, fill:false, pointRadius:0 },
      { label:'سلبية',   data:SENTIMENT_TREND.negative,  borderColor:'#E53E3E', backgroundColor:'rgba(229,62,62,.07)', borderWidth:2, tension:0.4, fill:false, pointRadius:0 }
    ]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{display:false}, tooltip:{mode:'index',intersect:false,rtl:true,titleFont:{family:'Tajawal'},bodyFont:{family:'Tajawal'}} },
      scales:{ x:{ grid:{display:false}, ticks:{font:{family:'Tajawal',size:10},color:'#A0AEC0',maxTicksLimit:10}, border:{display:false} },
               y:{ grid:{color:'#EDF2F7'}, ticks:{font:{family:'Tajawal',size:10},color:'#A0AEC0'}, border:{display:false} } } }
  });
  ctx.canvas.parentNode.style.height='250px';
}

function renderTopicChart() {
  if (topicChartInst) return;
  const ctx = document.getElementById('topicChart')?.getContext('2d');
  if (!ctx) return;
  topicChartInst = new Chart(ctx, {
    type:'doughnut',
    data:{ labels:TOPIC_DISTRIBUTION.labels, datasets:[{ data:TOPIC_DISTRIBUTION.data, backgroundColor:['#004D40','#00695C','#00897B','#26A69A','#4DB6AC','#80CBC4','#B2DFDB'], borderWidth:2, borderColor:'#fff', hoverOffset:6 }] },
    options:{ responsive:true, maintainAspectRatio:false, cutout:'62%', plugins:{ legend:{ position:'bottom', rtl:true, labels:{ font:{family:'Tajawal',size:10}, color:'#4A5568', padding:8, boxWidth:11, boxHeight:11 } }, tooltip:{rtl:true,titleFont:{family:'Tajawal'},bodyFont:{family:'Tajawal'}} } }
  });
}

/* ===== IMPORT SCREEN ===== */

/* Column aliases map */
const COL_MAP = {
  text:     ['نص الشكوى','الشكوى','complaint','text','نص','المحتوى','content'],
  topic:    ['الموضوع','topic','category','التصنيف','نوع الشكوى'],
  district: ['الحي','district','المنطقة','المدينة','الموقع','location','city','neighborhood'],
  date:     ['التاريخ','date','تاريخ','تاريخ الشكوى','complaint_date'],
  priority: ['الأولوية','priority','الخطورة','severity'],
  status:   ['الحالة','status','حالة الشكوى'],
  sentiment:['المشاعر','sentiment','feeling','emotion'],
  id:       ['رقم الشكوى','id','complaint_id','رقم','كود','code','رقم_الشكوى']
};

function findColKey(headers, aliases) {
  for (const h of headers) {
    const norm = h.trim().toLowerCase();
    for (const alias of aliases) {
      if (norm === alias.toLowerCase()) return h;
    }
  }
  return null;
}

function importDragOver(e) {
  e.preventDefault();
  document.getElementById('importDropZone')?.classList.add('drag-over');
}
window.importDragOver = importDragOver;

function importDragLeave(e) {
  document.getElementById('importDropZone')?.classList.remove('drag-over');
}
window.importDragLeave = importDragLeave;

window.importDrop = function(e) {
  e.preventDefault();
  document.getElementById('importDropZone')?.classList.remove('drag-over');
  const file = e.dataTransfer?.files?.[0];
  if (file) processImportFile(file);
};

window.handleImportFileInput = function(input) {
  const file = input.files?.[0];
  if (file) processImportFile(file);
  input.value = '';
};

function showImportValidation(type, msg) {
  const el = document.getElementById('importValidationMsg');
  if (!el) return;
  el.innerHTML = `<div class="import-val-msg ${type}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15">
      ${type==='error'
        ? '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'
        : '<circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/>'}
    </svg>
    ${msg}
  </div>`;
}

function processImportFile(file) {
  const validTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel','text/csv','application/csv'];
  const ext = file.name.split('.').pop().toLowerCase();
  if (!['xlsx','xls','csv'].includes(ext)) {
    showImportValidation('error', `نوع الملف غير مدعوم: <strong>.${ext}</strong> — يُرجى رفع ملف XLSX أو XLS أو CSV`);
    return;
  }
  if (typeof XLSX === 'undefined') {
    showImportValidation('error', 'مكتبة قراءة Excel غير محملة. يُرجى التحقق من الاتصال بالإنترنت وإعادة تحميل الصفحة.');
    return;
  }
  showImportValidation('success', `جارٍ قراءة الملف: <strong>${file.name}</strong>…`);

  const reader = new FileReader();
  reader.onload = function(ev) {
    try {
      const data = new Uint8Array(ev.target.result);
      const wb = XLSX.read(data, { type:'array', cellDates:true });
      const wsName = wb.SheetNames[0];
      const ws = wb.Sheets[wsName];
      const rows = XLSX.utils.sheet_to_json(ws, { defval:'' });

      if (!rows.length) {
        showImportValidation('error', 'الملف فارغ أو لا يحتوي على بيانات في الورقة الأولى.');
        return;
      }

      const headers = Object.keys(rows[0]);

      /* Resolve column keys */
      const resolved = {};
      for (const [key, aliases] of Object.entries(COL_MAP)) {
        resolved[key] = findColKey(headers, aliases);
      }

      /* Require at least text column */
      if (!resolved.text) {
        showImportValidation('error',
          `لم يُعثر على عمود <strong>نص الشكوى</strong> في الملف.<br>
           الأعمدة الموجودة: <em>${headers.join(' — ')}</em><br>
           يُرجى تسمية العمود: <strong>نص الشكوى</strong> أو <strong>complaint</strong> أو <strong>text</strong>`);
        return;
      }

      /* Parse rows */
      let valid = 0, skipped = 0;
      const parsed = [];
      let counter = 1;
      for (const row of rows) {
        const text = String(row[resolved.text] || '').trim();
        if (!text) { skipped++; continue; }
        valid++;
        const id = resolved.id && row[resolved.id]
          ? String(row[resolved.id]).trim()
          : `IMP-${String(counter).padStart(4,'0')}`;
        const topic    = resolved.topic    ? String(row[resolved.topic]||'').trim()    || 'غير محدد' : 'غير محدد';
        const district = resolved.district ? String(row[resolved.district]||'').trim() || 'غير محدد' : 'غير محدد';
        const date     = resolved.date     ? String(row[resolved.date]||'').trim()     || '—'        : '—';
        const status   = resolved.status   ? String(row[resolved.status]||'').trim()   || 'مفتوحة'   : 'مفتوحة';
        parsed.push({ id, text, topic, district, date, status });
        counter++;
      }

      /* Detected columns list */
      const detectedCols = Object.entries(resolved)
        .filter(([,v])=>v)
        .map(([k,v])=>`<span class="import-detected-chip">${v}</span>`)
        .join('');
      const missingCols = Object.entries(resolved)
        .filter(([k,v])=>!v && k!=='id')
        .map(([k])=>COL_MAP[k][0])
        .join(' — ');

      document.getElementById('importTotal').textContent   = rows.length;
      document.getElementById('importValid').textContent   = valid;
      document.getElementById('importSkipped').textContent = skipped;
      document.getElementById('importColsDetected').innerHTML =
        `<div class="import-detected-row"><strong>أعمدة تم رصدها:</strong> ${detectedCols || '—'}</div>` +
        (missingCols ? `<div class="import-missing-cols">أعمدة غير موجودة (ستُترك فارغة): ${missingCols}</div>` : '');

      const tbody = document.getElementById('importTableBody');
      tbody.innerHTML = parsed.slice(0,15).map(c=>`
        <tr>
          <td><span class="row-id">${c.id}</span></td>
          <td><span class="complaint-excerpt">${c.text.slice(0,70)}${c.text.length>70?'…':''}</span></td>
          <td>${c.topic}</td>
          <td>${c.district}</td>
          <td>${c.date}</td>
          <td>${statusBadge(c.status)}</td>
        </tr>`).join('');

      const result = document.getElementById('importResult');
      result.style.display = 'block';
      document.getElementById('importResultBadge').textContent = skipped===0 ? 'مكتمل' : 'مكتمل مع تحذيرات';
      document.getElementById('importResultBadge').className = `badge ${skipped===0?'positive':'neutral'}`;
      result.scrollIntoView({ behavior:'smooth', block:'nearest' });

      showImportValidation('success',
        `تم قراءة الملف بنجاح — <strong>${file.name}</strong> — ${valid} سجل صالح${skipped?` (${skipped} مستبعد لكون الحقل فارغاً)`:''}`);

    } catch(err) {
      showImportValidation('error', `فشل قراءة الملف: ${err.message || 'خطأ غير متوقع'}`);
    }
  };
  reader.readAsArrayBuffer(file);
}

window.simulateImport = function() {
  const tbody = document.getElementById('importTableBody');
  tbody.innerHTML = COMPLAINTS.slice(0,10).map(c=>`
    <tr>
      <td><span class="row-id">${c.id}</span></td>
      <td><span class="complaint-excerpt">${c.text.slice(0,70)}…</span></td>
      <td>${c.topic}</td>
      <td>${c.district||'—'}</td>
      <td>${formatDate(c.date)}</td>
      <td>${statusBadge(c.status)}</td>
    </tr>`).join('');
  document.getElementById('importTotal').textContent   = '52';
  document.getElementById('importValid').textContent   = '49';
  document.getElementById('importSkipped').textContent = '3';
  document.getElementById('importColsDetected').innerHTML =
    `<div class="import-detected-row"><strong>أعمدة تم رصدها:</strong>
      <span class="import-detected-chip">نص الشكوى</span>
      <span class="import-detected-chip">الموضوع</span>
      <span class="import-detected-chip">الحي</span>
      <span class="import-detected-chip">التاريخ</span>
      <span class="import-detected-chip">الأولوية</span>
      <span class="import-detected-chip">الحالة</span>
    </div>`;
  document.getElementById('importResultBadge').textContent = 'مكتمل';
  document.getElementById('importResultBadge').className = 'badge positive';
  const result = document.getElementById('importResult');
  result.style.display = 'block';
  result.scrollIntoView({ behavior:'smooth', block:'nearest' });
  showImportValidation('success', 'تم تحميل البيانات التجريبية بنجاح (52 سجل)');
};

/* ===== ANALYZE SCREEN ===== */
function populateAnalyzeSelect() {
  const sel = document.getElementById('analyzeSelect');
  if (!sel) return;
  COMPLAINTS.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.id} — ${c.text.slice(0,50)}...`;
    sel.appendChild(opt);
  });
}

window.fillFromSelect = function() {
  const id = document.getElementById('analyzeSelect').value;
  if (!id) return;
  const c = COMPLAINTS.find(x => x.id === id);
  if (c) document.getElementById('complaintTextarea').value = c.text;
};

const KEYWORD_TOPICS = {
  'إنارة':'إنارة الشوارع','كهرباء':'إنارة الشوارع','عمود':'إنارة الشوارع',
  'طريق':'حالة الطرق','شارع':'حالة الطرق','رصيف':'حالة الطرق','حفرة':'حالة الطرق',
  'نظافة':'نظافة الأحياء','نظيف':'نظافة الأحياء',
  'قمامة':'إدارة النفايات','نفايات':'إدارة النفايات','حاوية':'إدارة النفايات',
  'حديقة':'الحدائق والمنتزهات','منتزه':'الحدائق والمنتزهات','أشجار':'الحدائق والمنتزهات',
  'رخصة':'رخص البناء','بناء':'رخص البناء','تصريح':'رخص البناء',
  'تطبيق':'خدمات إلكترونية','موقع':'خدمات إلكترونية','إلكتروني':'خدمات إلكترونية'
};
const NEG_WORDS=['معطل','مكسور','تالف','خطر','رائحة','مشكلة','سيء','ضعيف','لا يعمل','ازدحام','ممتلئ','خراب','إهمال','تأخير'];
const POS_WORDS=['شكراً','ممتاز','رائع','جميل','تحسن','جيد','مبادرة','استجابة سريعة','سريع','سهل'];

function analyzeText(text) {
  let pos=0,neg=0;
  POS_WORDS.forEach(w=>{ if(text.includes(w)) pos+=2; });
  NEG_WORDS.forEach(w=>{ if(text.includes(w)) neg+=2; });
  if(text.includes('لا')||text.includes('غير')||text.includes('لم')) neg++;
  const sentiment = pos>neg+1?'positive':neg>pos+1?'negative':'neutral';
  const confidence = Math.min(95,55+Math.abs(pos-neg)*8);
  let topic='عام';
  for(const [kw,t] of Object.entries(KEYWORD_TOPICS)) { if(text.includes(kw)){topic=t;break;} }
  const priority = neg>4?'high':neg>2?'medium':'low';
  const keywords=[];
  [...Object.keys(KEYWORD_TOPICS),...NEG_WORDS,...POS_WORDS].forEach(w=>{ if(text.includes(w)&&keywords.length<5&&!keywords.includes(w)) keywords.push(w); });
  const templates = {
    positive:`السيد/السيدة المواطن الكريم،\n\nشكراً جزيلاً على تقييمكم الإيجابي وثقتكم بخدماتنا. يسعدنا سماع آرائكم ونؤكد لكم استمرار العمل بهذا المستوى.\n\nمع خالص التقدير،\nفريق خدمة المواطنين`,
    negative:`السيد/السيدة المواطن الكريم،\n\nتلقينا شكواكم وتم تسجيلها برقم مرجعي خاص. نعتذر عن هذا الإزعاج ونؤكد أن الجهة المعنية ستتولى المعالجة في أقرب وقت. سيتم التواصل معكم خلال 48 ساعة.\n\nمع خالص التقدير،\nإدارة الشكاوى`,
    neutral:`السيد/السيدة المواطن الكريم،\n\nشكراً لتواصلكم مع منصة صدى. تم استلام استفساركم وسيتم الرد من الجهة المختصة خلال 24 ساعة عمل.\n\nمع خالص التقدير،\nفريق الدعم`
  };
  return { sentiment, confidence:Math.round(confidence), topic, priority, keywords, template:templates[sentiment] };
}

/* Generate next complaint ID based on current dataset length */
function generateComplaintId() {
  const next = COMPLAINTS.length + 1;
  return `SDA-${String(next).padStart(3,'0')}`;
}

document.addEventListener('click', function(e) {
  if (e.target.id==='analyzeBtn' || e.target.closest('#analyzeBtn')) {
    const text = document.getElementById('complaintTextarea')?.value.trim();
    if (!text) { showToast('الرجاء إدخال نص الشكوى أولاً'); return; }
    const r = analyzeText(text);
    const autoId = generateComplaintId();
    /* Show generated ID in header */
    const idEl = document.getElementById('resultAutoId');
    if (idEl) idEl.innerHTML = `<span class="row-id">${autoId}</span><span style="font-size:.73rem;color:var(--text-muted);margin-right:6px;">رقم مُولَّد تلقائياً</span>`;
    document.getElementById('resultConfidence').textContent = `دقة التحليل: ${r.confidence}%`;
    document.getElementById('resultSentiment').innerHTML = sentimentBadge(r.sentiment);
    document.getElementById('resultTopic').textContent = r.topic;
    document.getElementById('resultPriority').innerHTML = priorityBadge(r.priority);
    document.getElementById('resultKeywords').innerHTML = r.keywords.length
      ? r.keywords.map(k=>`<span class="keyword-chip">${k}</span>`).join('')
      : '<span style="color:var(--text-muted);font-size:.82rem">لم تُكتشف كلمات مفتاحية واضحة</span>';
    document.getElementById('resultTemplate').textContent = r.template;
    const card = document.getElementById('analyzeResult');
    card.style.display='block';
    card.scrollIntoView({ behavior:'smooth', block:'nearest' });
  }
  if (e.target.id==='clearBtn' || e.target.closest('#clearBtn')) {
    const ta = document.getElementById('complaintTextarea');
    if (ta) ta.value='';
    document.getElementById('analyzeResult').style.display='none';
    const sel = document.getElementById('analyzeSelect');
    if (sel) sel.value='';
  }
});

/* ===== TRENDS SCREEN ===== */
function renderTrendsScreen() {
  setTimeout(() => {
    renderTrendsLine();
    renderTrendsBar();
  }, 50);
}

function renderTrendsLine() {
  if (trendsLineInst) return;
  const ctx = document.getElementById('trendsLineChart')?.getContext('2d');
  if (!ctx) return;
  trendsLineInst = new Chart(ctx, {
    type:'line',
    data:{ labels:MONTHLY_COMPARISON.labels, datasets:[
      { label:'إيجابية', data:MONTHLY_COMPARISON.positive, borderColor:'#38A169', backgroundColor:'rgba(56,161,105,.08)', fill:true, tension:.4, borderWidth:2.5, pointRadius:4, pointBackgroundColor:'#38A169' },
      { label:'سلبية',   data:MONTHLY_COMPARISON.negative, borderColor:'#E53E3E', backgroundColor:'rgba(229,62,62,.06)', fill:false, tension:.4, borderWidth:2, pointRadius:4, pointBackgroundColor:'#E53E3E' },
      { label:'محايدة',  data:MONTHLY_COMPARISON.neutral,  borderColor:'#A0AEC0', fill:false, tension:.4, borderWidth:1.5, pointRadius:3, pointBackgroundColor:'#A0AEC0' }
    ]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'top', rtl:true, labels:{font:{family:'Tajawal',size:11},color:'#4A5568'} }, tooltip:{rtl:true,titleFont:{family:'Tajawal'},bodyFont:{family:'Tajawal'}} },
      scales:{ x:{grid:{display:false},ticks:{font:{family:'Tajawal',size:12},color:'#718096'},border:{display:false}}, y:{grid:{color:'#EDF2F7'},ticks:{font:{family:'Tajawal',size:11},color:'#A0AEC0'},border:{display:false}} } }
  });
  ctx.canvas.parentNode.style.height='280px';
}

function renderTrendsBar() {
  if (trendsBarInst) return;
  const ctx = document.getElementById('trendsBarChart')?.getContext('2d');
  if (!ctx) return;
  const weekLabels = ['الأسبوع 1','الأسبوع 2','الأسبوع 3','الأسبوع 4','الأسبوع 5','الأسبوع 6','الأسبوع 7','الأسبوع 8'];
  trendsBarInst = new Chart(ctx, {
    type:'bar',
    data:{ labels:weekLabels, datasets:[
      { label:'إجمالي الشكاوى', data:[289,312,278,355,341,388,402,310], backgroundColor:'rgba(0,77,64,.7)', borderRadius:5, barPercentage:.6 }
    ]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{display:false}, tooltip:{rtl:true,titleFont:{family:'Tajawal'},bodyFont:{family:'Tajawal'}} },
      scales:{ x:{grid:{display:false},ticks:{font:{family:'Tajawal',size:11},color:'#718096'},border:{display:false}}, y:{grid:{color:'#EDF2F7'},ticks:{font:{family:'Tajawal',size:11},color:'#A0AEC0'},border:{display:false}} } }
  });
  ctx.canvas.parentNode.style.height='260px';
}

window.setTrendFilter = function(btn, period) {
  document.querySelectorAll('.filter-chip').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  showToast(`عرض بيانات آخر ${period} يوماً`);
};

/* ===== TOPICS SCREEN ===== */
function renderTopicsScreen() {
  const EMPTY = msg => `<div class="topics-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="32" height="32"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><p>${msg}</p></div>`;

  /* ── حساب عدد الشكاوى لكل موضوع ── */
  const cmpMap = {};
  COMPLAINTS.forEach(c => { if (c.topic) cmpMap[c.topic] = (cmpMap[c.topic] || 0) + 1; });
  const sortedCmp = Object.entries(cmpMap).sort((a, b) => b[1] - a[1]).slice(0, 7);
  const maxCmp = sortedCmp[0]?.[1] || 1;

  /* ── حساب عدد الطلبات لكل موضوع ── */
  const reqMap = {};
  REQUESTS_DATA.filter(r => r.type === 'طلب' && r.topic)
    .forEach(r => { reqMap[r.topic] = (reqMap[r.topic] || 0) + 1; });
  const sortedReq = Object.entries(reqMap).sort((a, b) => b[1] - a[1]).slice(0, 7);
  const maxReq = sortedReq[0]?.[1] || 1;

  /* ── الشكاوى الأكثر تكراراً ── */
  const main = document.getElementById('topicsMainList');
  if (main) {
    main.innerHTML = sortedCmp.length
      ? sortedCmp.map(([name, count]) => `
          <div class="topic-row">
            <div class="topic-row-header"><span class="topic-name">${name}</span><span class="topic-count">${count} شكوى</span></div>
            <div class="topic-bar-wrap"><div class="topic-bar-fill" style="width:${Math.round(count/maxCmp*100)}%"></div></div>
          </div>`).join('')
      : EMPTY('لا توجد بيانات شكاوى حتى الآن');
  }

  /* ── الطلبات الأكثر تكراراً ── */
  const reqs = document.getElementById('topicsRequestsList');
  if (reqs) {
    reqs.innerHTML = sortedReq.length
      ? sortedReq.map(([name, count]) => `
          <div class="topic-row">
            <div class="topic-row-header"><span class="topic-name">${name}</span><span class="topic-count" style="color:var(--green)">${count} طلب</span></div>
            <div class="topic-bar-wrap"><div class="topic-bar-fill" style="width:${Math.round(count/maxReq*100)}%;background:var(--green)"></div></div>
          </div>`).join('')
      : EMPTY('لا توجد بيانات طلبات حتى الآن');
  }

  /* ── مقارنة الشكاوى والطلبات ── */
  const cmpEl = document.getElementById('topicsCompareList');
  if (cmpEl) {
    const allTopics = [...new Set([...Object.keys(cmpMap), ...Object.keys(reqMap)])]
      .sort((a, b) => ((cmpMap[b]||0) + (reqMap[b]||0)) - ((cmpMap[a]||0) + (reqMap[a]||0)))
      .slice(0, 6);
    if (!allTopics.length) {
      cmpEl.innerHTML = EMPTY('لا توجد بيانات مقارنة حتى الآن');
    } else {
      const maxAll = Math.max(...allTopics.map(t => Math.max(cmpMap[t]||0, reqMap[t]||0)));
      cmpEl.innerHTML =
        `<div class="cmp-legend"><span class="cmp-dot complaints"></span>شكاوى<span class="cmp-dot requests" style="margin-right:16px"></span>طلبات</div>` +
        allTopics.map(t => {
          const cc = cmpMap[t] || 0;
          const rc = reqMap[t] || 0;
          return `<div class="cmp-row">
            <div class="cmp-row-name">${t}</div>
            <div class="cmp-bars">
              <div class="cmp-bar-line">
                <div class="cmp-bar-wrap"><div class="cmp-bar-fill complaints" style="width:${Math.round(cc/maxAll*100)}%"></div></div>
                <span class="cmp-count complaints">${cc} شكوى</span>
              </div>
              <div class="cmp-bar-line">
                <div class="cmp-bar-wrap"><div class="cmp-bar-fill requests" style="width:${Math.round(rc/maxAll*100)}%"></div></div>
                <span class="cmp-count requests">${rc} طلب</span>
              </div>
            </div>
          </div>`;
        }).join('');
    }
  }

  /* ── المواضيع الأكثر تصاعداً في الشكاوى ── */
  const rising = document.getElementById('topicsRisingList');
  if (rising) {
    rising.innerHTML = RISING_TOPICS.length
      ? RISING_TOPICS.map(t => `
          <div class="rising-item"><span class="rising-name">${t.name}</span><span class="rising-pct">${t.pct}</span></div>`).join('')
      : EMPTY('لا توجد مواضيع متصاعدة');
  }

  setTimeout(() => renderTopicsDonut(), 50);
}

function renderTopicsDonut() {
  if (topicsDonutInst) return;
  const ctx = document.getElementById('topicsDonutChart')?.getContext('2d');
  if (!ctx) return;
  topicsDonutInst = new Chart(ctx, {
    type:'doughnut',
    data:{ labels:TOPIC_DISTRIBUTION.labels, datasets:[{ data:TOPIC_DISTRIBUTION.data, backgroundColor:['#004D40','#00695C','#00897B','#26A69A','#4DB6AC','#80CBC4','#B2DFDB'], borderWidth:2, borderColor:'#fff', hoverOffset:6 }] },
    options:{ responsive:true, maintainAspectRatio:false, cutout:'55%', plugins:{ legend:{ position:'bottom', rtl:true, labels:{font:{family:'Tajawal',size:11},color:'#4A5568',padding:10,boxWidth:12} }, tooltip:{rtl:true,titleFont:{family:'Tajawal'},bodyFont:{family:'Tajawal'}} } }
  });
}

/* ===== ALERTS SCREEN ===== */
function renderAlertsScreen() {
  const list = document.getElementById('alertsList');
  if (!list) return;
  const icons = {
    critical:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    medium:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    low:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
  };
  const sevLabel = { critical:'حرج', medium:'متوسط', low:'منخفض' };
  list.innerHTML = ALERTS_DATA.map(a=>`
    <div class="alert-card sev-${a.severity}">
      <div class="alert-icon ${a.severity}">${icons[a.severity]}</div>
      <div class="alert-body">
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
        <div class="alert-date">${a.date}</div>
      </div>
      <span class="alert-sev ${a.severity}">${sevLabel[a.severity]}</span>
    </div>`).join('');
}

/* ===== INBOX ===== */
let inboxPage=1;
const PAGE_SIZE=10;

/* Active alert filters (set when navigating from bell dropdown) */
let activeAlertFilters = null;

function getFilteredComplaints() {
  const search   = (document.getElementById('searchInput')?.value||'').trim().toLowerCase();
  const sentiment= document.getElementById('filterSentiment')?.value||'';
  const topic    = document.getElementById('filterTopic')?.value||'';
  const priority = document.getElementById('filterPriority')?.value||'';
  const status   = document.getElementById('filterStatus')?.value||'';
  return COMPLAINTS.filter(c=>{
    if(sentiment&&c.sentiment!==sentiment) return false;
    if(topic&&!c.topic.includes(topic)) return false;
    if(priority&&c.priority!==priority) return false;
    if(status&&c.status!==status) return false;
    if(search&&!c.text.toLowerCase().includes(search)&&!c.id.toLowerCase().includes(search)) return false;
    if(activeAlertFilters?.district&&!(c.district||'').includes(activeAlertFilters.district)) return false;
    if(activeAlertFilters?.city&&!(c.district||'').includes(activeAlertFilters.city)) return false;
    return true;
  });
}

function bindInboxFilters() {
  ['searchInput','filterSentiment','filterTopic','filterPriority','filterStatus'].forEach(id=>{
    const el=document.getElementById(id);
    if(el&&!el.dataset.bound){
      el.addEventListener('input',()=>{ inboxPage=1; renderInboxTable(); });
      el.addEventListener('change',()=>{ inboxPage=1; renderInboxTable(); });
      el.dataset.bound='1';
    }
  });
}

function renderInboxScreen() {
  renderInboxTable();
  bindInboxFilters();
}

/* ===== BELL DROPDOWN ===== */
window.toggleBellDropdown = function() {
  document.getElementById('bellDropdown')?.classList.toggle('open');
};
function closeBellDropdown() {
  document.getElementById('bellDropdown')?.classList.remove('open');
}
document.addEventListener('click', function(e) {
  if (!e.target.closest('#bellWrap')) closeBellDropdown();
}, true);

/* ===== OPEN INBOX FROM ALERT ===== */
window.openAlertInbox = function(idx) {
  const alert = ALERTS_DATA[idx];
  if (!alert) return;
  activeAlertFilters = alert.filters;
  // Reset all visible filters
  ['searchInput','filterSentiment','filterTopic','filterPriority','filterStatus'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  // Set matching selects
  if (alert.filters.sentiment) { const el=document.getElementById('filterSentiment'); if(el) el.value=alert.filters.sentiment; }
  if (alert.filters.topic)     { const el=document.getElementById('filterTopic');     if(el) el.value=alert.filters.topic; }
  if (alert.filters.priority)  { const el=document.getElementById('filterPriority');  if(el) el.value=alert.filters.priority; }
  closeBellDropdown();
  inboxPage = 1;
  navigateTo('inbox');
  // Banner + chips (DOM ready after navigateTo)
  const count = getFilteredComplaints().length;
  const banner = document.getElementById('inboxAlertBanner');
  const countEl = document.getElementById('inboxAlertCount');
  if (banner) banner.style.display = 'flex';
  if (countEl) countEl.textContent = `تم عرض ${count} شكوى مرتبطة بالتنبيه المحدد`;
  renderActiveFilterChips(alert.filters);
};

function renderActiveFilterChips(filters) {
  const container = document.getElementById('inboxFilterChips');
  if (!container) return;
  const chips = [];
  if (filters.topic)     chips.push(filters.topic);
  if (filters.district)  chips.push(filters.district);
  if (filters.city)      chips.push(filters.city);
  if (filters.priority) {
    const lbl = filters.priority==='high'?'أولوية عالية':filters.priority==='medium'?'أولوية متوسطة':'أولوية منخفضة';
    chips.push(lbl);
  }
  if (filters.sentiment) {
    const lbl = filters.sentiment==='positive'?'إيجابية':filters.sentiment==='negative'?'سلبية':'محايدة';
    chips.push(lbl);
  }
  container.innerHTML = chips.map(c=>`<span class="filter-chip">${c}</span>`).join('') +
    `<button class="clear-filters-btn" onclick="clearInboxFilters()">مسح الفلاتر</button>`;
}

window.clearInboxFilters = function() {
  activeAlertFilters = null;
  ['searchInput','filterSentiment','filterTopic','filterPriority','filterStatus'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const banner = document.getElementById('inboxAlertBanner');
  if (banner) banner.style.display = 'none';
  const chips = document.getElementById('inboxFilterChips');
  if (chips) chips.innerHTML = '';
  inboxPage = 1;
  renderInboxTable();
};

function renderInboxTable() {
  const filtered=getFilteredComplaints();
  const total=filtered.length;
  const totalPages=Math.max(1,Math.ceil(total/PAGE_SIZE));
  const slice=filtered.slice((inboxPage-1)*PAGE_SIZE, inboxPage*PAGE_SIZE);
  const tbody=document.getElementById('inboxTableBody');
  if(!tbody) return;

  if(total===0){
    tbody.innerHTML=`<tr><td colspan="9" style="text-align:center;padding:40px 20px;">
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text-muted);">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40" style="opacity:.35"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <strong style="font-size:.88rem;color:var(--text-mid);">لا توجد شكاوى مطابقة للفلاتر الحالية</strong>
        <button onclick="clearInboxFilters()" style="margin-top:4px;font-size:.8rem;color:var(--green);background:none;border:1px solid var(--green);border-radius:20px;padding:4px 14px;cursor:pointer;font-family:inherit;font-weight:600;">مسح جميع الفلاتر</button>
      </div>
    </td></tr>`;
    renderPagination(0,1);
    return;
  }

  tbody.innerHTML=slice.map(c=>`
    <tr onclick="openDetail('${c.id}')">
      <td><span class="row-id">${c.id}</span></td>
      <td><span class="complaint-excerpt">${c.text}</span></td>
      <td>${sentimentBadge(c.sentiment)}</td>
      <td>${c.topic}</td>
      <td>${c.district||'—'}</td>
      <td style="color:var(--text-mid);font-size:.78rem;white-space:nowrap;direction:ltr;text-align:right">${c.phone||mockPhone(c.id)}</td>
      <td>${priorityBadge(c.priority)}</td>
      <td>${formatDate(c.date)}</td>
      <td>${statusBadge(c.status)}</td>
    </tr>`).join('');
  renderPagination(total, totalPages);
}

function renderPagination(total, totalPages) {
  const bar=document.getElementById('pagination');
  if(!bar) return;
  const range=2; let btns='';
  for(let i=1;i<=totalPages;i++){
    if(i===1||i===totalPages||(i>=inboxPage-range&&i<=inboxPage+range))
      btns+=`<button class="page-btn${i===inboxPage?' active':''}" onclick="goPage(${i})">${i}</button>`;
    else if(i===inboxPage-range-1||i===inboxPage+range+1)
      btns+=`<button class="page-btn" disabled>…</button>`;
  }
  const start=(inboxPage-1)*PAGE_SIZE+1, end=Math.min(inboxPage*PAGE_SIZE,total);
  bar.innerHTML=`
    <div class="pagination-info">عرض ${start}–${end} من ${total} شكوى</div>
    <div class="pagination-btns">
      <button class="page-btn" onclick="goPage(${inboxPage-1})" ${inboxPage===1?'disabled':''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      ${btns}
      <button class="page-btn" onclick="goPage(${inboxPage+1})" ${inboxPage===totalPages?'disabled':''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
    </div>`;
}

window.goPage=function(p){
  const totalPages=Math.ceil(getFilteredComplaints().length/PAGE_SIZE);
  if(p<1||p>totalPages) return;
  inboxPage=p; renderInboxTable();
};

/* ===== COMPLAINT DETAIL ===== */
window.openDetail = function(id) {
  const c = COMPLAINTS.find(x=>x.id===id);
  if(!c) return;
  const container = document.getElementById('detailContent');
  if(!container) return;
  container.innerHTML = `
    <button class="detail-back-btn" onclick="navigateTo('inbox')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="15 18 9 12 15 6"/></svg>
      العودة لسجل الشكاوى
    </button>
    <div class="detail-header-card">
      <div class="detail-id">رقم الشكوى: ${c.id}</div>
      <div class="detail-text">${c.text}</div>
    </div>
    <div class="detail-meta-grid">
      <div class="detail-meta-card"><div class="dmc-label">المشاعر</div>${sentimentBadge(c.sentiment)}</div>
      <div class="detail-meta-card"><div class="dmc-label">الموضوع</div><div class="result-value">${c.topic}</div></div>
      <div class="detail-meta-card"><div class="dmc-label">الأولوية</div>${priorityBadge(c.priority)}</div>
      <div class="detail-meta-card"><div class="dmc-label">الحي</div><div class="result-value">${c.district}</div></div>
      <div class="detail-meta-card"><div class="dmc-label">التاريخ</div><div class="result-value">${formatDate(c.date)}</div></div>
      <div class="detail-meta-card"><div class="dmc-label">الحالة</div>${statusBadge(c.status)}</div>
    </div>
    <div class="detail-meta-card" style="padding:16px"><div class="dmc-label">الكلمات المفتاحية</div><div class="keywords-list" style="margin-top:8px">${c.keywords.map(k=>`<span class="keyword-chip">${k}</span>`).join('')}</div></div>
    <div class="detail-response"><div class="dmc-label" style="margin-bottom:10px">التوصية المقترحة</div><div class="response-template">${c.suggestedAction}</div></div>`;
  const navDetail = document.getElementById('navDetail');
  if(navDetail) navDetail.style.display='flex';
  navigateTo('detail');
};

/* ===== MODAL ===== */
window.openModal = function(id) {
  const c=COMPLAINTS.find(x=>x.id===id);
  if(!c) return;
  document.getElementById('modalTitle').textContent=`تفاصيل — ${c.id}`;
  document.getElementById('modalBody').innerHTML=`
    <div class="modal-section"><div class="modal-section-label">نص الشكوى</div><div class="modal-section-value">${c.text}</div></div>
    <div class="modal-meta">
      <div class="modal-section"><div class="modal-section-label">المشاعر</div>${sentimentBadge(c.sentiment)}</div>
      <div class="modal-section"><div class="modal-section-label">الموضوع</div><div class="modal-section-value">${c.topic}</div></div>
      <div class="modal-section"><div class="modal-section-label">الحي</div><div class="modal-section-value">${c.district}</div></div>
      <div class="modal-section"><div class="modal-section-label">التاريخ</div><div class="modal-section-value">${formatDate(c.date)}</div></div>
      <div class="modal-section"><div class="modal-section-label">الحالة</div>${statusBadge(c.status)}</div>
      <div class="modal-section"><div class="modal-section-label">الأولوية</div>${priorityBadge(c.priority)}</div>
    </div>
    <div class="modal-section"><div class="modal-section-label">الكلمات المفتاحية</div><div class="keywords-list" style="margin-top:6px">${c.keywords.map(k=>`<span class="keyword-chip">${k}</span>`).join('')}</div></div>`;
  document.getElementById('modalOverlay').classList.add('open');
};
window.closeModal=function(e){ if(e.target===document.getElementById('modalOverlay')) document.getElementById('modalOverlay').classList.remove('open'); };
window.closeModalDirect=function(){ document.getElementById('modalOverlay').classList.remove('open'); };

/* ===== PERMISSIONS CHIPS ===== */
function renderPermissionsChips() {
  document.querySelectorAll('.pf-chip').forEach(chip=>{
    if(!chip.dataset.bound){
      chip.dataset.bound='1';
      chip.addEventListener('click',function(){
        const group=this.closest('.pf-chips');
        group.querySelectorAll('.pf-chip').forEach(c=>c.classList.remove('active'));
        this.classList.add('active');
      });
    }
  });
}

/* ===== TOAST ===== */
let toastTimer=null;
window.showToast=function(msg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  if(toastTimer) clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),3000);
};

/* ===== MANAGEMENT REPORT ===== */
let rptChartsInit=false;
let rptBarInst=null, rptDonutInst=null, rptLineInst=null;

function setRptDate(){
  const el=document.getElementById('rptDate');
  if(!el) return;
  const d=new Date();
  const opts={year:'numeric',month:'long',day:'numeric'};
  el.textContent=d.toLocaleDateString('ar-SA',opts);
}

function initReportCharts(){
  if(rptChartsInit) return;
  rptChartsInit=true;

  const fontFamily="'IBM Plex Sans Arabic','Tajawal',sans-serif";
  const green='#004D40', greenLight='#00695C', marigold='#ECC94B', red='#C53030';
  const gridColor='rgba(0,0,0,.06)';

  /* Bar Chart — Top Topics */
  const barCtx=document.getElementById('rptBarChart');
  if(barCtx){
    barCtx.parentNode.style.height='220px';
    rptBarInst=new Chart(barCtx,{
      type:'bar',
      data:{
        labels:['حالة الطرق','إنارة الشوارع','نظافة الأحياء','الحدائق','الخدمات الإلكترونية'],
        datasets:[{
          label:'عدد الشكاوى',
          data:[245,198,187,134,87],
          backgroundColor:[green,greenLight,'#26A69A','#4DB6AC','#80CBC4'],
          borderRadius:6,borderSkipped:false
        }]
      },
      options:{
        responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:false},tooltip:{rtl:true,bodyFont:{family:fontFamily},titleFont:{family:fontFamily}}},
        scales:{
          x:{grid:{display:false},ticks:{font:{family:fontFamily,size:11},color:'#718096'}},
          y:{grid:{color:gridColor},ticks:{font:{family:fontFamily,size:11},color:'#718096'},beginAtZero:true}
        }
      }
    });
  }

  /* Donut Chart — Sentiment */
  const donutCtx=document.getElementById('rptDonutChart');
  if(donutCtx){
    donutCtx.parentNode.style.height='220px';
    rptDonutInst=new Chart(donutCtx,{
      type:'doughnut',
      data:{
        labels:['إيجابية','محايدة','سلبية'],
        datasets:[{data:[42,27,31],backgroundColor:[green,marigold,red],borderWidth:0,hoverOffset:6}]
      },
      options:{
        responsive:true,maintainAspectRatio:false,cutout:'68%',
        plugins:{
          legend:{position:'bottom',labels:{font:{family:fontFamily,size:11},color:'#4A5568',padding:14,boxWidth:12}},
          tooltip:{rtl:true,bodyFont:{family:fontFamily},titleFont:{family:fontFamily}}
        }
      }
    });
  }

  /* Line Chart — Monthly Trend */
  const lineCtx=document.getElementById('rptLineChart');
  if(lineCtx){
    lineCtx.parentNode.style.height='220px';
    rptLineInst=new Chart(lineCtx,{
      type:'line',
      data:{
        labels:['نوفمبر','ديسمبر','يناير','فبراير','مارس','أبريل','مايو'],
        datasets:[
          {label:'إيجابية',data:[320,290,355,310,380,415,420],borderColor:green,backgroundColor:'rgba(0,77,64,.07)',fill:true,tension:.4,pointRadius:3,borderWidth:2},
          {label:'سلبية',data:[280,310,265,295,250,240,230],borderColor:red,backgroundColor:'rgba(197,48,48,.06)',fill:true,tension:.4,pointRadius:3,borderWidth:2}
        ]
      },
      options:{
        responsive:true,maintainAspectRatio:false,
        plugins:{legend:{position:'bottom',labels:{font:{family:fontFamily,size:11},color:'#4A5568',padding:12,boxWidth:12}},tooltip:{rtl:true,bodyFont:{family:fontFamily},titleFont:{family:fontFamily}}},
        scales:{
          x:{grid:{display:false},ticks:{font:{family:fontFamily,size:10},color:'#718096'}},
          y:{grid:{color:gridColor},ticks:{font:{family:fontFamily,size:10},color:'#718096'},beginAtZero:false}
        }
      }
    });
  }
}

function initReportScreen(){
  setRptDate();
  initReportCharts();
}

/* ===== PDF EXPORT ===== */
window.exportReportPDF=function(){
  document.body.classList.add('printing-report');
  showToast('جاري تحضير PDF...');
  setTimeout(function(){
    window.print();
  }, 120);
  window.addEventListener('afterprint', function handler(){
    document.body.classList.remove('printing-report');
    window.removeEventListener('afterprint', handler);
  });
};

/* ===== EXCEL EXPORT ===== */
window.exportReportExcel=function(){
  if(typeof XLSX==='undefined'){
    exportReportCSV();
    return;
  }
  showToast('جاري إنشاء ملف Excel...');
  const wb=XLSX.utils.book_new();

  /* Sheet 1 — KPIs */
  const kpiData=[
    ['المؤشر','القيمة','الملاحظة'],
    ['إجمالي الشكاوى','1,247','ارتفاع 8% عن الشهر الماضي'],
    ['المشاعر الإيجابية','42%','تحسن +5%'],
    ['المشاعر السلبية','31%','انخفاض -3%'],
    ['الشكاوى الحرجة','38','ارتفاع +4'],
    ['متوسط وقت الاستجابة','2.3 يوم','تحسن -0.4']
  ];
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(kpiData),'المؤشرات التنفيذية');

  /* Sheet 2 — Top Issues */
  const issueData=[
    ['الترتيب','الموضوع','عدد الشكاوى','التغيير','أعلى منطقة متأثرة'],
    [1,'حالة الطرق والحفريات',245,'+18%','عرعر — حي الأمير سلطان'],
    [2,'إنارة الشوارع',198,'+12%','عرعر — حي الروضة'],
    [3,'نظافة الأحياء',187,'مستقر','عرعر ورفحاء'],
    [4,'الحدائق والمنتزهات',134,'-5%','طريف — حي الفيصلية'],
    [5,'الخدمات الإلكترونية',87,'+7%','العويقيلة — حي النخيل']
  ];
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(issueData),'أبرز الموضوعات');

  /* Sheet 3 — Actions */
  const actionData=[
    ['الأولوية','الموضوع','الإجراء','الأثر المتوقع'],
    ['عاجل','حالة الطرق','تشكيل فريق طوارئ لمواقع الطرق المتكررة','تقليل شكاوى الطرق بنسبة 40%'],
    ['متوسط','إنارة الشوارع','جدولة صيانة شاملة لأعمدة الإنارة','تحسين رضا السكان في الأحياء المتأثرة'],
    ['عادي','نظافة الأحياء','تعزيز جدول مرور شاحنات النظافة','انخفاض تراكم الشكاوى في الأحياء المستهدفة']
  ];
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(actionData),'الإجراءات الموصى بها');

  /* Sheet 4 — District Analysis */
  const districtData=[
    ['المدينة','الحي','عدد الشكاوى','أعلى موضوع','مستوى الخطورة','الإجراء المقترح'],
    ['عرعر','حي الأمير سلطان',87,'إنارة الشوارع','حرج','إصلاح عاجل لأعمدة الإنارة'],
    ['عرعر','حي الروضة',62,'نظافة الأحياء','متوسط','تكثيف جولات النظافة'],
    ['رفحاء','حي الجامعة',54,'حالة الطرق','حرج','رصف الطريق الرئيسي'],
    ['طريف','حي الفيصلية',41,'الحدائق والمنتزهات','عادي','صيانة أجهزة الحدائق'],
    ['العويقيلة','حي النخيل',28,'الخدمات الإلكترونية','عادي','تحسين الوصول للبوابة الإلكترونية']
  ];
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(districtData),'تحليل المناطق');

  XLSX.writeFile(wb,'sada-management-report-may-2026.xlsx');
};

function exportReportCSV(){
  showToast('جاري تصدير البيانات...');
  const rows=[
    ['نوع البيانات','المؤشر','القيمة','الملاحظة'],
    ['KPI','إجمالي الشكاوى','1247','ارتفاع 8%'],
    ['KPI','المشاعر الإيجابية','42%','تحسن 5%'],
    ['KPI','المشاعر السلبية','31%','انخفاض 3%'],
    ['KPI','الشكاوى الحرجة','38','ارتفاع 4'],
    ['KPI','متوسط وقت الاستجابة','2.3 يوم','تحسن 0.4'],
    ['موضوع','حالة الطرق والحفريات','245','ارتفاع 18%'],
    ['موضوع','إنارة الشوارع','198','ارتفاع 12%'],
    ['موضوع','نظافة الأحياء','187','مستقر'],
    ['موضوع','الحدائق والمنتزهات','134','انخفاض 5%'],
    ['موضوع','الخدمات الإلكترونية','87','ارتفاع 7%']
  ];
  const csv='\uFEFF'+rows.map(r=>r.join(',')).join('\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download='sada-management-report-may-2026.csv';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ===== TRACKING MODULE ===== */
const TRACKING_DATA = [
  { ref:'SDA-C-2026-1042', type:'شكوى',    title:'تلف في شبكة الصرف الصحي بحي النسيم',              phone:'0512345678', status:'قيد التنفيذ',   date:'2026-05-10', lastUpdate:'2026-05-22', notes:'تم إحالة الشكوى إلى إدارة الصرف الصحي، وجاري التنسيق مع الفريق الفني لتحديد موعد الإصلاح.' },
  { ref:'SDA-C-2026-2387', type:'شكوى',    title:'انقطاع إنارة شارع الملك فهد',                      phone:'0556781234', status:'مكتمل',          date:'2026-05-02', lastUpdate:'2026-05-18', notes:'تم إصلاح العطل وتركيب 4 وحدات إضاءة جديدة في الشارع.' },
  { ref:'SDA-R-2026-3154', type:'طلب',     title:'طلب رخصة بناء لمسكن في حي الروضة',                phone:'0501112233', status:'قيد المراجعة',  date:'2026-05-14', lastUpdate:'2026-05-25', notes:'الطلب قيد المراجعة من قِبل إدارة التراخيص، سيتم التواصل معكم خلال 5 أيام عمل.' },
  { ref:'SDA-R-2026-4291', type:'طلب',     title:'طلب توصيل خدمة الغاز المنزلي',                    phone:'0534455667', status:'جديد',           date:'2026-05-27', lastUpdate:'2026-05-27', notes:'استُلم الطلب وسيتم التواصل معكم خلال 3 أيام عمل.' },
  { ref:'SDA-S-2026-1830', type:'اقتراح',  title:'إنشاء حديقة عامة في حي الشمال',                   phone:'0578889900', status:'قيد المراجعة',  date:'2026-04-30', lastUpdate:'2026-05-20', notes:'الاقتراح قيد الدراسة من قِبل إدارة الشؤون البلدية وسيُرفع للجهات المختصة.' },
  { ref:'SDA-I-2026-2055', type:'استفسار', title:'الاستفسار عن مواعيد استقبال طلبات الإعفاء',       phone:'0512223344', status:'مكتمل',          date:'2026-05-05', lastUpdate:'2026-05-07', notes:'تم الرد: مواعيد الاستقبال من الأحد إلى الخميس 8ص – 2م.' },
  { ref:'SDA-C-2026-5678', type:'شكوى',    title:'انتشار النفايات في مدخل حي الورود',                phone:'0566778899', status:'مغلق',           date:'2026-04-15', lastUpdate:'2026-05-01', notes:'تمت معالجة الشكوى ورُفعت النفايات. تم إغلاق الملف.' },
  { ref:'SDA-R-2026-6020', type:'طلب',     title:'طلب تركيب لوحة إرشادية في التقاطع الرئيسي',       phone:'0543211234', status:'قيد التنفيذ',   date:'2026-05-18', lastUpdate:'2026-05-26', notes:'صدر أمر العمل وسيتم التركيب خلال الأسبوع القادم.' },
  { ref:'SDA-S-2026-3310', type:'اقتراح',  title:'إضافة مواقف سيارات أمام المجمع الصحي',            phone:'0509876543', status:'مكتمل',          date:'2026-04-20', lastUpdate:'2026-05-15', notes:'تم اعتماد الاقتراح وإدراجه في مشاريع الميزانية القادمة.' },
  { ref:'SDA-I-2026-4470', type:'استفسار', title:'الاستفسار عن إجراءات الترخيص التجاري',            phone:'0527654321', status:'مكتمل',          date:'2026-05-08', lastUpdate:'2026-05-10', notes:'تم إرسال دليل الإجراءات الكاملة عبر البريد الإلكتروني المسجل.' },
  { ref:'SDA-C-2026-7714', type:'شكوى',    title:'حفرة خطيرة في طريق الأمير سلطان',                 phone:'0551234567', status:'قيد المراجعة',  date:'2026-05-25', lastUpdate:'2026-05-28', notes:'تم رصد الموقع ميدانياً وإدراج الإصلاح ضمن الأولويات العاجلة.' },
  { ref:'SDA-R-2026-8899', type:'طلب',     title:'طلب تمديد شبكة الإنترنت لحي العزيزية',            phone:'0588765432', status:'جديد',           date:'2026-05-29', lastUpdate:'2026-05-29', notes:'تم استلام الطلب وتحويله للجهة المختصة للدراسة.' },
];

/* ===== PHONE MOCK HELPER ===== */
function mockPhone(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return '05' + String(h % 100000000).padStart(8, '0').slice(0, 8);
}

/* ===== REQUESTS MODULE — MOCK DATA ===== */
const REQUESTS_DATA = [
  // 22 طلبات خدمة (مع topic + district)
  { id:'SDA-R-001', type:'طلب', title:'طلب إصلاح إنارة شارع الملك فهد', topic:'إنارة الشوارع', district:'حي الأمير سلطان', dept:'بلدية عرعر', priority:'high', status:'قيد التنفيذ', date:'2026-05-28', city:'عرعر' },
  { id:'SDA-R-002', type:'طلب', title:'طلب زيادة حاويات النفايات في حي الروضة', topic:'إدارة النفايات', district:'حي الروضة', dept:'بلدية عرعر', priority:'medium', status:'قيد المراجعة', date:'2026-05-27', city:'عرعر' },
  { id:'SDA-R-003', type:'طلب', title:'طلب صيانة الحديقة العامة في حي الصفا', topic:'الحدائق والمنتزهات', district:'حي الصفا', dept:'أمانة الحدود الشمالية', priority:'medium', status:'جديد', date:'2026-05-26', city:'عرعر' },
  { id:'SDA-R-004', type:'طلب', title:'طلب إنشاء ممر مشاة أمام المدرسة الابتدائية', topic:'حالة الطرق', district:'حي المروج', dept:'هيئة الطرق', priority:'high', status:'قيد المراجعة', date:'2026-05-25', city:'رفحاء' },
  { id:'SDA-R-005', type:'طلب', title:'طلب تمديد شبكة الإنارة في الحي الجديد', topic:'إنارة الشوارع', district:'الحي الجديد', dept:'الشركة السعودية للكهرباء', priority:'high', status:'قيد التنفيذ', date:'2026-05-24', city:'طريف' },
  { id:'SDA-R-006', type:'طلب', title:'طلب تحسين مرفق الملعب الشعبي', topic:'الحدائق والمنتزهات', district:'حي الأمير فهد', dept:'أمانة الحدود الشمالية', priority:'low', status:'جديد', date:'2026-05-23', city:'رفحاء' },
  { id:'SDA-R-007', type:'طلب', title:'طلب رصف الطريق الترابي بين حيي النزهة والواحة', topic:'حالة الطرق', district:'حي النزهة', dept:'هيئة الطرق', priority:'high', status:'قيد المراجعة', date:'2026-05-22', city:'عرعر' },
  { id:'SDA-R-008', type:'طلب', title:'طلب تركيب كاميرات مراقبة في الشارع الرئيسي', topic:'خدمات إلكترونية', district:'حي السلام', dept:'إمارة منطقة الحدود الشمالية', priority:'medium', status:'جديد', date:'2026-05-21', city:'العويقيلة' },
  { id:'SDA-R-009', type:'طلب', title:'طلب صيانة شبكة الصرف الصحي في الحي القديم', topic:'إدارة النفايات', district:'الحي القديم', dept:'بلدية رفحاء', priority:'high', status:'مكتمل', date:'2026-05-20', city:'رفحاء' },
  { id:'SDA-R-010', type:'طلب', title:'طلب توفير مواقف سيارات إضافية قرب السوق الشعبي', topic:'حالة الطرق', district:'حي التجاري', dept:'بلدية طريف', priority:'medium', status:'قيد المراجعة', date:'2026-05-19', city:'طريف' },
  { id:'SDA-R-011', type:'طلب', title:'طلب تشجير الشوارع الرئيسية في المدينة', topic:'الحدائق والمنتزهات', district:'وسط المدينة', dept:'أمانة الحدود الشمالية', priority:'low', status:'جديد', date:'2026-05-18', city:'عرعر' },
  { id:'SDA-R-012', type:'طلب', title:'طلب إصلاح الرصيف التالف أمام المستشفى العام', topic:'حالة الطرق', district:'حي المستشفى', dept:'بلدية عرعر', priority:'high', status:'قيد التنفيذ', date:'2026-05-17', city:'عرعر' },
  { id:'SDA-R-013', type:'طلب', title:'طلب تركيب مظلات في موقف الحافلات المدرسية', topic:'حالة الطرق', district:'حي المدارس', dept:'إمارة منطقة الحدود الشمالية', priority:'medium', status:'مغلق', date:'2026-05-16', city:'طريف' },
  { id:'SDA-R-014', type:'طلب', title:'طلب صيانة الملعب الرياضي في حي النخيل', topic:'الحدائق والمنتزهات', district:'حي النخيل', dept:'أمانة الحدود الشمالية', priority:'medium', status:'جديد', date:'2026-05-15', city:'العويقيلة' },
  { id:'SDA-R-015', type:'طلب', title:'طلب نظافة الشارع الجانبي خلف السوق الشعبي', topic:'نظافة الأحياء', district:'حي السوق', dept:'بلدية رفحاء', priority:'low', status:'مكتمل', date:'2026-05-14', city:'رفحاء' },
  { id:'SDA-R-016', type:'طلب', title:'طلب سفلتة شارع الأمير فيصل', topic:'حالة الطرق', district:'حي الأمير فيصل', dept:'هيئة الطرق', priority:'high', status:'قيد المراجعة', date:'2026-05-13', city:'عرعر' },
  { id:'SDA-R-017', type:'طلب', title:'طلب إصلاح إنارة حي النزهة المعطلة', topic:'إنارة الشوارع', district:'حي النزهة', dept:'الشركة السعودية للكهرباء', priority:'high', status:'قيد التنفيذ', date:'2026-05-12', city:'رفحاء' },
  { id:'SDA-R-018', type:'طلب', title:'طلب تنظيف الحي السكني بعد هطول الأمطار', topic:'نظافة الأحياء', district:'حي الأمير محمد', dept:'بلدية عرعر', priority:'medium', status:'مكتمل', date:'2026-05-11', city:'عرعر' },
  { id:'SDA-R-019', type:'طلب', title:'طلب استخراج رخصة بناء للطابق الإضافي', topic:'رخص البناء', district:'حي الروضة', dept:'بلدية عرعر', priority:'medium', status:'قيد المراجعة', date:'2026-05-10', city:'عرعر' },
  { id:'SDA-R-020', type:'طلب', title:'طلب إصلاح إنارة شارع التحلية', topic:'إنارة الشوارع', district:'حي التحلية', dept:'الشركة السعودية للكهرباء', priority:'medium', status:'جديد', date:'2026-05-09', city:'طريف' },
  { id:'SDA-R-021', type:'طلب', title:'طلب زيادة تكرار رحلات جمع النفايات', topic:'إدارة النفايات', district:'حي الملك فهد', dept:'بلدية عرعر', priority:'medium', status:'قيد المراجعة', date:'2026-05-08', city:'عرعر' },
  { id:'SDA-R-022', type:'طلب', title:'طلب نظافة الحي السكني بعد فعاليات المهرجان', topic:'نظافة الأحياء', district:'حي السلام', dept:'بلدية رفحاء', priority:'low', status:'مكتمل', date:'2026-05-07', city:'رفحاء' },
  // 10 اقتراحات
  { id:'SDA-S-001', type:'اقتراح', title:'اقتراح زيادة التشجير في الأحياء السكنية', dept:'أمانة الحدود الشمالية', priority:'low', status:'قيد المراجعة', date:'2026-05-28', city:'عرعر' },
  { id:'SDA-S-002', type:'اقتراح', title:'اقتراح تطوير التطبيق الإلكتروني للخدمات البلدية', dept:'إمارة منطقة الحدود الشمالية', priority:'medium', status:'جديد', date:'2026-05-26', city:'عرعر' },
  { id:'SDA-S-003', type:'اقتراح', title:'اقتراح إنشاء سوق أسبوعي للمنتجات المحلية', dept:'إمارة منطقة الحدود الشمالية', priority:'low', status:'قيد المراجعة', date:'2026-05-24', city:'رفحاء' },
  { id:'SDA-S-004', type:'اقتراح', title:'اقتراح تخصيص مسار دراجات هوائية في الحديقة العامة', dept:'أمانة الحدود الشمالية', priority:'low', status:'جديد', date:'2026-05-22', city:'عرعر' },
  { id:'SDA-S-005', type:'اقتراح', title:'اقتراح تفعيل نظام حجز مواعيد إلكتروني لخدمات الإمارة', dept:'إمارة منطقة الحدود الشمالية', priority:'medium', status:'قيد التنفيذ', date:'2026-05-20', city:'عرعر' },
  { id:'SDA-S-006', type:'اقتراح', title:'اقتراح إضافة نقاط تجميع النفايات القابلة للتدوير', dept:'بلدية عرعر', priority:'medium', status:'جديد', date:'2026-05-18', city:'طريف' },
  { id:'SDA-S-007', type:'اقتراح', title:'اقتراح مبادرة توعية بترشيد استهلاك المياه', dept:'إمارة منطقة الحدود الشمالية', priority:'low', status:'مكتمل', date:'2026-05-16', city:'عرعر' },
  { id:'SDA-S-008', type:'اقتراح', title:'اقتراح تطوير منتزه الملك عبدالله ليشمل منطقة ألعاب', dept:'أمانة الحدود الشمالية', priority:'low', status:'قيد المراجعة', date:'2026-05-14', city:'رفحاء' },
  { id:'SDA-S-009', type:'اقتراح', title:'اقتراح ربط الأحياء بخطوط نقل جماعي منتظمة', dept:'إمارة منطقة الحدود الشمالية', priority:'medium', status:'جديد', date:'2026-05-12', city:'عرعر' },
  { id:'SDA-S-010', type:'اقتراح', title:'اقتراح تنظيم فعاليات ثقافية شهرية في الميدان العام', dept:'إمارة منطقة الحدود الشمالية', priority:'low', status:'قيد المراجعة', date:'2026-05-10', city:'طريف' },
  // 10 استفسارات
  { id:'SDA-I-001', type:'استفسار', title:'الاستفسار عن حالة طلب رخصة البناء رقم ٢٤٥١', dept:'بلدية عرعر', priority:'medium', status:'مكتمل', date:'2026-05-28', city:'عرعر' },
  { id:'SDA-I-002', type:'استفسار', title:'الاستفسار عن متطلبات رخصة البناء للمباني التجارية', dept:'بلدية رفحاء', priority:'low', status:'قيد المراجعة', date:'2026-05-26', city:'رفحاء' },
  { id:'SDA-I-003', type:'استفسار', title:'الاستفسار عن جدول جمع النفايات في حي الروضة', dept:'بلدية عرعر', priority:'low', status:'مكتمل', date:'2026-05-24', city:'عرعر' },
  { id:'SDA-I-004', type:'استفسار', title:'الاستفسار عن إجراءات تحويل استخدام العقار من سكني لتجاري', dept:'إمارة منطقة الحدود الشمالية', priority:'medium', status:'قيد المراجعة', date:'2026-05-22', city:'طريف' },
  { id:'SDA-I-005', type:'استفسار', title:'الاستفسار عن برامج دعم المشاريع الصغيرة في المنطقة', dept:'إمارة منطقة الحدود الشمالية', priority:'low', status:'جديد', date:'2026-05-20', city:'العويقيلة' },
  { id:'SDA-I-006', type:'استفسار', title:'الاستفسار عن موعد إنجاز مشروع رصف شارع الملك سلمان', dept:'هيئة الطرق', priority:'medium', status:'قيد المراجعة', date:'2026-05-18', city:'عرعر' },
  { id:'SDA-I-007', type:'استفسار', title:'الاستفسار عن اشتراطات إضافة طابق لمبنى قائم', dept:'بلدية طريف', priority:'low', status:'مكتمل', date:'2026-05-16', city:'طريف' },
  { id:'SDA-I-008', type:'استفسار', title:'الاستفسار عن خدمات الدعم لذوي الاحتياجات الخاصة', dept:'إمارة منطقة الحدود الشمالية', priority:'medium', status:'جديد', date:'2026-05-14', city:'رفحاء' },
  { id:'SDA-I-009', type:'استفسار', title:'الاستفسار عن آلية تقديم شكاوى ضد مخالفات البناء', dept:'بلدية عرعر', priority:'low', status:'مكتمل', date:'2026-05-12', city:'عرعر' },
  { id:'SDA-I-010', type:'استفسار', title:'الاستفسار عن مواعيد دوام مكتب الخدمات البلدية', dept:'بلدية عرعر', priority:'low', status:'مكتمل', date:'2026-05-10', city:'عرعر' },
];

/* ===== REQUESTS MODULE — RENDER SCREEN ===== */
function renderRequestsScreen() {
  const search  = (document.getElementById('reqSearch')?.value   || '').trim().toLowerCase();
  const typeF   = document.getElementById('reqType')?.value      || '';
  const statusF = document.getElementById('reqStatus')?.value    || '';
  const prioF   = document.getElementById('reqPriority')?.value  || '';

  const filtered = REQUESTS_DATA.filter(r => {
    if (typeF   && r.type      !== typeF)   return false;
    if (statusF && r.status    !== statusF) return false;
    if (prioF   && r.priority  !== prioF)   return false;
    if (search  && !r.id.toLowerCase().includes(search)
                && !r.title.toLowerCase().includes(search)
                && !r.dept.toLowerCase().includes(search)) return false;
    return true;
  });

  const typeClass   = { 'طلب':'request', 'اقتراح':'suggestion', 'استفسار':'inquiry', 'شكوى':'complaint' };
  const prioLabel   = { high:'عالية', medium:'متوسطة', low:'منخفضة' };
  const statusClass = {
    'جديد':'req-new', 'قيد المراجعة':'req-reviewing',
    'قيد التنفيذ':'req-implementing', 'مكتمل':'req-completed', 'مغلق':'req-closed'
  };

  const tbody    = document.getElementById('requestsTableBody');
  const countEl  = document.getElementById('reqCountLabel');
  if (!tbody) return;

  if (countEl) countEl.textContent = filtered.length + ' معاملة';

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-muted)">لا توجد معاملات مطابقة للفلتر المحدد</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(r => `
    <tr>
      <td class="row-id">${r.id}</td>
      <td><span class="type-badge ${typeClass[r.type] || ''}">${r.type}</span></td>
      <td><span class="complaint-excerpt" style="max-width:220px">${r.title}</span></td>
      <td style="color:var(--text-mid);font-size:.79rem">${r.dept}</td>
      <td style="color:var(--text-mid);font-size:.78rem;white-space:nowrap;direction:ltr;text-align:right">${r.phone||mockPhone(r.id)}</td>
      <td><span class="priority-badge ${r.priority}">${prioLabel[r.priority] || r.priority}</span></td>
      <td><span class="status-badge ${statusClass[r.status] || ''}">${r.status}</span></td>
      <td style="color:var(--text-muted);font-size:.78rem;white-space:nowrap">${r.date}</td>
    </tr>
  `).join('');
}
window.renderRequestsScreen = renderRequestsScreen;
