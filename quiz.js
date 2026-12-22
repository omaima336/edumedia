const questions = {
  1: [
    ['ما هو الإنترنت؟', ['شبكة تربط الأجهزة', 'برنامج متصفح', 'ملف صور', 'كلمة سر'], 0, 'الإنترنت شبكة ضخمة تربط الأجهزة في العالم.'],
    ['ما هي LAN؟', ['شبكة محلية صغيرة', 'نوع فيديو', 'عنوان موقع', 'بروتوكول أمان'], 0, 'LAN تربط أجهزة مكان صغير مثل البيت أو المدرسة.'],
    ['ما هي WAN؟', ['شبكة واسعة تربط مناطق بعيدة', 'نوع كلمة سر', 'منفذ ويب', 'بطاقة شاشة'], 0, 'WAN تربط شبكات في مدن أو دول مختلفة.'],
    ['من يوصل البيت بالعالم؟', ['مزوّد خدمة الإنترنت', 'المتصفح فقط', 'الطابعة', 'الكاميرا'], 0, 'مزوّد خدمة الإنترنت يوفر الاتصال بالعالم.'],
    ['أي وسط ينقل البيانات؟', ['الألياف الضوئية', 'الورق فقط', 'الصور فقط', 'الطاولة'], 0, 'تنتقل البيانات عبر أسلاك وألياف وموجات لاسلكية.'],
    ['هل الويب هو الإنترنت؟', ['لا، الويب خدمة فوق الإنترنت', 'نعم، هما الشيء نفسه', 'الويب نوع كابل', 'الويب عنوان IP'], 0, 'الويب خدمة تعمل فوق البنية الأساسية للإنترنت.'],
    ['ما مثال على خدمة فوق الإنترنت؟', ['البريد الإلكتروني', 'الكابل النحاسي', 'عنوان MAC', 'المبدّل'], 0, 'البريد الإلكتروني وخدمات المحادثة تعمل فوق الإنترنت.'],
    ['ما الذي يربط شبكات صغيرة؟', ['شبكة الشبكات', 'الطابعة', 'المسجل', 'المكبر'], 0, 'الإنترنت هو شبكة الشبكات.'],
    ['أي اتصال لاسلكي؟', ['Wi-Fi', 'Ethernet', 'USB', 'HDMI'], 0, 'Wi-Fi ينقل البيانات عبر موجات لاسلكية.'],
    ['من يملك الإنترنت؟', ['لا يملكه طرف واحد', 'شركة واحدة فقط', 'حاسوب واحد', 'المتصفح'], 0, 'الإنترنت شبكة مشتركة ولا يملكها طرف واحد.']
  ],
  2: [
    ['لماذا تُقسّم الرسالة؟', ['لتسهيل النقل', 'لتصبح أكبر', 'لتغير لونها', 'لإيقافها'], 0, 'تقسيم الرسالة يساعد على مشاركة الخط وإعادة إرسال الجزء الضائع فقط.'],
    ['ماذا تسمى أجزاء الرسالة؟', ['حزم', 'ألوان', 'منافذ', 'روابط'], 0, 'الأجزاء الصغيرة تسمى حزمًا.'],
    ['ماذا تحتوي الحزمة؟', ['ترويسة وحمولة', 'صورة فقط', 'كلمة سر فقط', 'اسم الموقع فقط'], 0, 'الحزمة تحتوي ترويسة ومعلومات توصيل وحمولة.'],
    ['ماذا هي الحمولة؟', ['جزء من البيانات الأصلية', 'عنوان الموقع', 'اسم المتصفح', 'نوع الشاشة'], 0, 'الحمولة هي جزء البيانات الذي تنقل الحزمة.'],
    ['هل الحزم تسلك نفس الطريق؟', ['قد تسلك طرقًا مختلفة', 'دائمًا نفس الطريق', 'لا تتحرك', 'تسلك الطريق العشوائي فقط'], 0, 'قد تسلك الحزم طرقًا مختلفة حسب حالة الشبكة.'],
    ['ماذا يحدث إذا ضاع جزء؟', ['يُعاد إرسال الجزء الضائع', 'تُعاد الرسالة كلها', 'تُحذف الشبكة', 'تتوقف الصفحة للأبد'], 0, 'يمكن إعادة إرسال الجزء الضائع وحده.'],
    ['من يرتب الحزم؟', ['المستقبِل', 'المتصفح فقط', 'المودم فقط', 'الشاشة'], 0, 'يعيد المستقبِل ترتيب الحزم وتجميعها.'],
    ['ما فائدة رقم التسلسل؟', ['معرفة ترتيب الحزم', 'تغيير اللغة', 'تشفير الشاشة', 'حفظ كلمة السر'], 0, 'رقم التسلسل يساعد المستقبِل على ترتيب الحزم.'],
    ['ما هو MTU؟', ['الحد الأقصى لحجم الحزمة', 'اسم متصفح', 'نوع كابل', 'رقم منفذ'], 0, 'MTU هو الحد الأقصى لحجم الحزمة في الشبكة.'],
    ['ما الذي يساعد على اكتشاف الأخطاء؟', ['معلومات الفحص', 'اللون', 'الخط', 'الصوت'], 0, 'تحتوي الحزمة معلومات تساعد على اكتشاف بعض الأخطاء.']
  ],
  3: [
    ['ما دور عنوان IP؟', ['تحديد الجهاز في الشبكة', 'تحديد لون الشاشة', 'حفظ الصورة', 'تغيير الخط'], 0, 'عنوان IP يحدد الجهاز في الشبكة.'],
    ['ما دور عنوان MAC؟', ['تحديد بطاقة الشبكة محليًا', 'تحديد اسم الموقع', 'تحديد المنفذ', 'تحديد كلمة السر'], 0, 'عنوان MAC معرّف بطاقة الشبكة داخل الشبكة المحلية.'],
    ['ما دور رقم المنفذ؟', ['تحديد التطبيق المقصود', 'تحديد الجهاز الفيزيائي', 'تحديد الكابل', 'تحديد البلد'], 0, 'رقم المنفذ يحدد التطبيق الذي يستقبل البيانات.'],
    ['ما منفذ HTTPS؟', ['443', '80 فقط', '22 فقط', '1'], 0, 'منفذ HTTPS المعتاد هو 443.'],
    ['كم بتًا في IPv4؟', ['32 بت', '128 بت', '8 بت', '256 بت'], 0, 'IPv4 يتكون من 32 بت.'],
    ['كم بتًا في IPv6؟', ['128 بت', '32 بت', '64 بت', '16 بت'], 0, 'IPv6 يتكون من 128 بت.'],
    ['لماذا نحتاج IPv6؟', ['لأن عناوين IPv4 لم تعد تكفي', 'لأن الشبكة بلا ألوان', 'لزيادة الخط', 'لإيقاف DNS'], 0, 'IPv6 يوفر عددا أكبر من العناوين للأجهزة المتزايدة.'],
    ['ما الذي يتغير غالبًا في الشبكة المحلية؟', ['عنوان IP', 'عنوان MAC', 'اسم الجهاز', 'المنفذ دائمًا'], 0, 'عنوان IP المحلي قد يتغير، بينما MAC ثابت تقريبًا.'],
    ['ما تقنية NAT؟', ['مشاركة عنوان IP عام بين أجهزة البيت', 'نوع متصفح', 'بروتوكول فيديو', 'اسم كلمة سر'], 0, 'NAT يسمح لأجهزة البيت بمشاركة عنوان IP عام واحد.'],
    ['ما تشبيه IP؟', ['عنوان مدينة أو جهاز', 'اسم شخص داخل المنزل', 'رقم باب', 'لون شبكة'], 0, 'IP يشبه عنوان الجهاز في الشبكة.']
  ],
  4: [
    ['ما دور المودم؟', ['تحويل الإشارة بين مزوّد الخدمة والبيت', 'حفظ الصور', 'تغيير لغة النص', 'كتابة كلمة السر'], 0, 'المودم يحوّل الإشارة بين مزوّد الخدمة وشبكة البيت.'],
    ['ما دور المبدّل؟', ['ربط الأجهزة داخل الشبكة المحلية', 'إرسال بريد عالمي', 'ترجمة DNS', 'تشفير الشاشة'], 0, 'المبدّل يوصل الأجهزة داخل الشبكة المحلية.'],
    ['ما دور الراوتر؟', ['اختيار طريق الحزمة', 'طباعة الصور', 'تشغيل الكاميرا', 'حفظ الفيديو'], 0, 'الراوتر يختار طريق الحزمة بحسب عنوان الوجهة.'],
    ['ما دور DHCP؟', ['إعطاء عناوين IP تلقائيًا', 'حذف الشبكة', 'إيقاف الإنترنت', 'تغيير اللغة'], 0, 'DHCP يعطي الأجهزة عناوين IP وإعدادات الشبكة تلقائيًا.'],
    ['ما الذي يستخدمه المبدّل؟', ['عنوان MAC', 'اسم الموقع', 'كلمة السر', 'اللون'], 0, 'المبدّل يستخدم عنوان MAC للتوصيل داخل الشبكة المحلية.'],
    ['ما الذي يستخدمه الراوتر؟', ['عنوان IP', 'عنوان MAC فقط', 'اسم التطبيق', 'الخط'], 0, 'الراوتر يقرأ عنوان IP الوجهة.'],
    ['ماذا يقدّم DHCP؟', ['IP وقناع الشبكة والبوابة وDNS', 'فقط صورة', 'فقط كلمة سر', 'فقط صوت'], 0, 'DHCP يقدّم إعدادات الشبكة الأساسية للجهاز.'],
    ['هل جهاز البيت يجمع الوظائف؟', ['نعم غالبًا', 'لا إطلاقًا', 'فقط للموقع', 'فقط للصور'], 0, 'جهاز المنزل غالبًا يجمع المودم والراوتر والمبدّل وWi-Fi.'],
    ['إلى أين ترسل الحزمة خارج البيت؟', ['المودم ثم مزوّد الخدمة', 'الشاشة', 'الطابعة', 'الكاميرا'], 0, 'الحزمة تذهب إلى المودم ثم مزوّد الخدمة.'],
    ['ما جدول التوجيه؟', ['معلومات تساعد الراوتر في اختيار الطريق', 'قائمة كلمات سر', 'قائمة صور', 'جدول ألوان'], 0, 'الراوتر يستخدم جدول توجيه لاختيار الخطوة التالية.']
  ],
  5: [
    ['ما وظيفة DNS؟', ['تحويل الاسم إلى IP', 'تحويل IP إلى صورة', 'حذف الحزم', 'تشغيل الشاشة'], 0, 'DNS يحوّل اسم الموقع إلى عنوان IP.'],
    ['لماذا نحتاج DNS؟', ['لتذكر أسماء بدل الأرقام', 'لزيادة حجم الصورة', 'لإيقاف الشبكة', 'لتغيير الخط'], 0, 'الأسماء أسهل تذكرًا من العناوين الرقمية.'],
    ['أين يفحص الجهاز أولًا؟', ['ذاكرة DNS المحلية', 'الشاشة', 'الطابعة', 'الكاميرا'], 0, 'يفحص الجهاز ذاكرة DNS لمعرفة إن كان الاسم محفوظًا.'],
    ['من يسأل الجهاز إن لم يجد؟', ['خادم DNS المحلّل', 'المبدّل', 'الشاشة', 'الطابعة'], 0, 'يسأل الجهاز خادم DNS المحلّل.'],
    ['ما خوادم الجذر؟', ['جزء من نظام البحث في DNS', 'نوع متصفح', 'منفذ اتصال', 'بطاقة شبكة'], 0, 'خوادم الجذر جزء من سلسلة البحث عن الاسم.'],
    ['ما مثال على نطاق؟', ['.com', '192.168', '443', 'Wi-Fi'], 0, '.com مثال على نطاق علوي.'],
    ['ماذا يعود إلى الجهاز؟', ['عنوان IP', 'كلمة سر', 'صورة', 'رابط فيديو'], 0, 'يعود عنوان IP ليستخدمه المتصفح.'],
    ['لماذا يُحفظ DNS مؤقتًا؟', ['لتسريع الطلبات القادمة', 'لتغيير الألوان', 'لإيقاف الإنترنت', 'لحذف الملفات'], 0, 'الحفظ المؤقت يسرع البحث في المرة القادمة.'],
    ['هل حزم الرسالة تمر عبر DNS؟', ['لا، DNS يجيب عن عنوان الاسم فقط', 'نعم، دائمًا', 'فقط في الليل', 'فقط للصور'], 0, 'DNS يجيب عن العنوان فقط، ثم تستخدم الحزم عنوان IP الناتج.'],
    ['ما مثال على اسم موقع؟', ['example.com', '192.168.1.1', '443', 'TCP'], 0, 'example.com اسم نطاق يمكن لـDNS تحويله إلى IP.']
  ],
  6: [
    ['ما الذي يميز TCP؟', ['موثوق ويعيد الضائع', 'لا يؤكد شيئًا', 'لا يرقّم البيانات', 'لا يستخدم المنفذ'], 0, 'TCP موثوق ويرقّم البيانات ويعيد إرسال الضائع.'],
    ['ما المصافحة الثلاثية؟', ['SYN ثم SYN-ACK ثم ACK', 'GET ثم POST ثم DELETE', 'IP ثم MAC ثم DNS', 'HTTP ثم HTML ثم CSS'], 0, 'TCP يبدأ بمصافحة ثلاثية لتأكيد الاتصال.'],
    ['ما الذي يميز UDP؟', ['سريع وخفيف', 'يؤكد كل حزمة', 'يعيد كل ضائع', 'يستخدم كلمة سر'], 0, 'UDP سريع ولا ينتظر تأكيدًا لكل حزمة.'],
    ['متى يُستعمل TCP؟', ['للملفات والصفحات', 'للمكالمات فقط', 'للألوان', 'للكاميرا فقط'], 0, 'TCP مناسب للصفحات والملفات التي يجب أن تصل كاملة.'],
    ['متى يُستعمل UDP؟', ['للمكالمات والألعاب', 'لتنزيل ملف كامل', 'لكلمة السر', 'لعنوان MAC'], 0, 'UDP مناسب للاتصالات المباشرة والألعاب التي تفضّل السرعة.'],
    ['هل UDP يضمن الترتيب؟', ['لا', 'نعم دائمًا', 'فقط للصور', 'فقط للكلام'], 0, 'UDP لا يضمن وصول الحزم أو ترتيبها.'],
    ['ما دور IP؟', ['يوصل الحزمة إلى الجهاز', 'يرتب التطبيق', 'يفتح المتصفح', 'يكتب كلمة السر'], 0, 'IP يوصل الحزمة إلى الجهاز الصحيح.'],
    ['ما دور المنفذ؟', ['تحديد التطبيق', 'تحديد البلد', 'تحديد الكابل', 'تحديد الشاشة'], 0, 'رقم المنفذ يحدد التطبيق الذي يستقبل البيانات.'],
    ['ما طبقة النقل؟', ['TCP أو UDP', 'HTML', 'CSS', 'الضوء'], 0, 'TCP وUDP يعملان في طبقة النقل.'],
    ['ما فائدة ترقيم البيانات؟', ['معرفة ترتيبها', 'تغيير لونها', 'حذفها', 'تشفير الشاشة'], 0, 'ترقيم البيانات يسمح للمستقبِل بإعادة ترتيبها.']
  ],
  7: [
    ['ما دور السيرفر؟', ['استقبال الطلب وإرجاع الرد', 'إرسال كلمة السر', 'تغيير العنوان', 'طباعة الشاشة'], 0, 'السيرفر يستقبل طلب العميل ويرسل الرد.'],
    ['ما طلب HTTP الشائع؟', ['GET', 'MAC', 'IP', 'DNS'], 0, 'GET يطلب جلب صفحة أو مورد.'],
    ['ماذا يعني 200؟', ['نجاح الطلب', 'صفحة غير موجودة', 'خطأ سيرفر', 'إعادة توجيه'], 0, '200 يعني أن الطلب نجح.'],
    ['ماذا يعني 404؟', ['المورد غير موجود', 'نجاح الطلب', 'إعادة توجيه', 'تشفير'], 0, '404 يعني أن المورد غير موجود.'],
    ['ماذا يعني 500؟', ['خطأ داخل السيرفر', 'نجاح', 'غير موجود', 'توجيه'], 0, '500 يعني حدث خطأ داخل السيرفر.'],
    ['ماذا يحتوي الرد؟', ['HTML وCSS وJavaScript وصور', 'كلمات سر فقط', 'عنوان MAC فقط', 'كابل فقط'], 0, 'الرد قد يحتوي ملفات الصفحة والبيانات والصور.'],
    ['ما الذي يعرض الصفحة؟', ['المتصفح', 'المودم', 'المبدّل', 'الراوتر'], 0, 'المتصفح يقرأ الملفات ويعرض الصفحة.'],
    ['ما فائدة CDN؟', ['تقريب المحتوى من المستخدم', 'حذف البيانات', 'تغيير IP', 'إيقاف DNS'], 0, 'CDN يوزع المحتوى في مناطق قريبة من المستخدم.'],
    ['ما الذي يحول الاسم إلى IP؟', ['DNS', 'HTTP', 'HTML', 'CSS'], 0, 'DNS يحوّل اسم الموقع إلى عنوان IP.'],
    ['ما HTTP/3؟', ['نسخة تعمل فوق QUIC', 'نوع كابل', 'عنوان MAC', 'كلمة سر'], 0, 'HTTP/3 يعمل فوق QUIC المبني على UDP.']
  ],
  8: [
    ['ما الذي يحميه HTTPS؟', ['البيانات أثناء النقل', 'جميع المواقع من الاحتيال', 'كلمة السر فقط', 'الشاشة فقط'], 0, 'HTTPS يشفر البيانات أثناء انتقالها.'],
    ['هل HTTPS يثبت أن الموقع صادق؟', ['لا، يجب التحقق من الاسم', 'نعم دائمًا', 'فقط للصور', 'فقط للكلام'], 0, 'HTTPS لا يثبت صادق الموقع، لذا يجب فحص الاسم والمحتوى.'],
    ['كيف تكون كلمة السر؟', ['طويلة وفريدة', 'قصيرة ومتكررة', 'اسمك فقط', '123456'], 0, 'كلمة السر القوية طويلة وفريدة لكل حساب.'],
    ['ما التحقق بخطوتين؟', ['خطوة إضافية تثبت الهوية', 'حذف الحساب', 'تغيير الاسم', 'إيقاف الإنترنت'], 0, 'التحقق بخطوتين يطلب إثباتًا إضافيًا لصاحب الحساب.'],
    ['ماذا تفعل عند رابط مجهول؟', ['لا تفتحه وتحقق من المصدر', 'تدخل كلمة السر', 'تشاركه للجميع', 'تضغطه عدة مرات'], 0, 'لا تتعامل مع رابط مجهول قبل التحقق من المصدر.'],
    ['ما التصيّد؟', ['محاولة خداع عبر رسالة أو رابط مقلد', 'نوع إنترنت', 'بروتوكول نقل', 'عنوان IP'], 0, 'التصيّد يقلد جهة موثوقة لخداع المستخدم.'],
    ['ما علامة مشبوهة؟', ['الطلب العاجل والضغط', 'الاسم الواضح', 'العنوان الصحيح', 'الشرح الهادئ'], 0, 'الرسائل التي تطلب السرعة أو الخوف قد تكون تصيّدًا.'],
    ['هل VPN يجعل كل المواقع آمنة؟', ['لا', 'نعم دائمًا', 'فقط للصور', 'فقط للكلام'], 0, 'VPN ينشئ نفقًا مشفرًا لكنه لا يجعل كل المواقع آمنة.'],
    ['ما دور جدار الحماية؟', ['مراقبة الاتصالات ومنع غير المسموح', 'تغيير العنوان', 'حفظ الصور', 'تحويل الاسم'], 0, 'جدار الحماية يراقب الاتصالات ويمنع الحركة غير المسموحة.'],
    ['ماذا تفعل عند شيء غير آمن؟', ['تخبر شخصًا تثق به', 'تدخل البيانات', 'تشارك الرابط', 'تتجاهله'], 0, 'أخبر شخصًا بالغًا أو مسؤولًا تثق به عند الشعور بالخطر.']
  ]
};

const advancedQuestions = {
  1: [
    ['إذا انقطعت الشبكة المحلية، هل يمكن للإنترنت أن يصل؟', ['لا، يجب أن تصل الشبكة المحلية أولًا', 'نعم مباشرة', 'يصل عبر الشاشة', 'يصل عبر الكاميرا'], 0, 'يجب أن يمر الطلب من شبكة الجهاز المحلية إلى مزوّد الخدمة.'],
    ['لماذا لا يملك طرف واحد الإنترنت؟', ['لأنه مجموعة شبكات متوافقة', 'لأنه ملف واحد', 'لأنه نوع موقع', 'لأنه كلمة سر'], 0, 'الإنترنت شبكة شبكات تديرها جهات مختلفة وتتفق على بروتوكولات مشتركة.']
  ],
  2: [
    ['لماذا قد تصل الحزم بترتيب مختلف؟', ['لأنها قد تسلك طرقًا مختلفة', 'لأنها بلا عنوان', 'لأنها تُحذف', 'لأنها لا تحتوي بيانات'], 0, 'تختار أجهزة التوجيه طرقًا مختلفة حسب حالة الشبكة.'],
    ['ما الفرق بين الحزمة والملف؟', ['الحزمة جزء صغير والملف بيانات كاملة', 'هما نفس الشيء', 'الحزمة كلمة سر', 'الملف عنوان IP'], 0, 'الملف يُقسّم إلى حزم، ثم يعاد تجميعه عند المستقبِل.']
  ],
  3: [
    ['لماذا يحتاج الجهاز إلى IP والمنفذ معًا؟', ['IP يحدد الجهاز والمنفذ يحدد التطبيق', 'كلاهما يحدد اللون', 'المنفذ يحذف IP', 'IP يحدد كلمة السر'], 0, 'IP يوصل إلى الجهاز، والمنفذ يوصل إلى التطبيق داخل الجهاز.'],
    ['لماذا نحتاج IPv6؟', ['لأن مساحة IPv4 أصبحت غير كافية', 'لأن IPv4 أسرع دائمًا', 'لأن IPv6 لون', 'لأن IPv6 كلمة سر'], 0, 'IPv6 يوفر مساحة عناوين أكبر بكثير من IPv4.']
  ],
  4: [
    ['ماذا يحدث إذا كان الجهاز الوجهة داخل البيت؟', ['يفحص الراوتر ويحوّلها داخل الشبكة', 'يرسلها إلى المودم دائمًا', 'يحذفها', 'يحولها إلى صورة'], 0, 'الراوتر يقرر إن كانت الوجهة داخل الشبكة المحلية أو خارجها.'],
    ['لماذا يستخدم المبدّل MAC؟', ['للتوصيل المحلي للجهاز الصحيح', 'لتغيير اسم الموقع', 'لتشفير كلمة السر', 'لتسريع الشاشة'], 0, 'المبدّل يستخدم عنوان MAC لتوجيه البيانات داخل الشبكة المحلية.']
  ],
  5: [
    ['ماذا يحدث إذا كان اسم الموقع محفوظًا في ذاكرة DNS؟', ['يُستخدم عنوان IP المحفوظ سريعًا', 'يُحذف الاسم', 'يُغير المنفذ', 'تُعاد الرسالة'], 0, 'ذاكرة DNS تختصر البحث وتعيد عنوان IP المحفوظ مؤقتًا.'],
    ['لماذا يمر البحث عبر خوادم مختلفة؟', ['لأن DNS موزع على نطاقات متعددة', 'لأن الاسم صورة', 'لأن الحزم بلا عنوان', 'لأن الشبكة واحدة'], 0, 'DNS موزع على خوادم جذر ونطاقات وخوادم مسؤولة عن الأسماء.']
  ],
  6: [
    ['لماذا يستخدم TCP للصفحات؟', ['لأن الصفحة يجب أن تصل كاملة وترتيبها صحيح', 'لأن TCP أسرع دائمًا', 'لأن TCP لا يرقّم', 'لأن UDP يحذف البيانات'], 0, 'TCP يضمن وصول البيانات وترتيبها، وهذا مهم للصفحات والملفات.'],
    ['لماذا قد يُفضل UDP في لعبة؟', ['لأن التأخير أقل رغم فقد جزء بسيط', 'لأنه يضمن كل حزمة', 'لأنه يحذف اللعبة', 'لأنه يغير IP'], 0, 'UDP يعطي الأولوية للسرعة، ويمكن للتطبيق تعويض فقد جزء بسيط.']
  ],
  7: [
    ['لماذا يعيد السيرفر رمز حالة؟', ['ليخبر العميل بنتيجة الطلب', 'ليغير كلمة السر', 'ليعيد عنوان MAC', 'ليوقف DNS'], 0, 'رمز الحالة يوضح إن نجح الطلب أو فشل أو يحتاج إعادة توجيه.'],
    ['لماذا تستخدم CDN؟', ['لتقريب المحتوى من المستخدم وتقليل التأخير', 'لإخفاء IP', 'لتغيير لون الصفحة', 'لإيقاف HTTP'], 0, 'CDN يوزع المحتوى في مناطق مختلفة لتقليل زمن الوصول.']
  ],
  8: [
    ['لماذا HTTPS وحده لا يكفي؟', ['لأن الموقع المشفر قد لا يكون صادقًا', 'لأنه يحذف كلمة السر', 'لأنه يعطل الإنترنت', 'لأنه يغير IP'], 0, 'HTTPS يشفر النقل، لكنه لا يثبت صادق الموقع، لذا يجب التحقق منه.'],
    ['لماذا يكون الرابط المختصر مشبوهًا؟', ['لأنه يخفي الوجهة الحقيقية', 'لأنه دائمًا آمن', 'لأنه نوع IP', 'لأنه يحذف الكلمة'], 0, 'الرابط المختصر قد يخفي الوجهة الحقيقية، لذا يجب التحقق قبل الفتح.']
  ]
};

let currentQuestion = 0;
let score = 0;
let activeQuestions = [];
let answered = [];
let selectedAnswers = [];
let testMode = 'all';
const currentAge = Number(localStorage.getItem('edumedia-current-user-age'));
const ageLevel = currentAge >= 6 && currentAge <= 10
  ? 'simple'
  : currentAge >= 11 && currentAge <= 14
    ? 'medium'
    : currentAge >= 15
      ? 'advanced'
      : 'medium';
const levelNames = { simple: 'بسيط', medium: 'متوسط', advanced: 'متقدم' };

const quizStart = document.getElementById('quiz-start');
const quizSection = document.getElementById('quiz-section');
const lessonPicker = document.getElementById('lesson-picker');
const allMode = document.getElementById('all-mode');
const lessonMode = document.getElementById('lesson-mode');
const lessonSelect = document.getElementById('lesson-select');
const questionCount = document.getElementById('question-count');
const scoreLive = document.getElementById('score-live');
const progressBar = document.getElementById('progress-bar');
const questionTag = document.getElementById('question-tag');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers');
const feedback = document.getElementById('feedback');
const previousButton = document.getElementById('previous-button');
const nextButton = document.getElementById('next-button');
const resultCard = document.getElementById('result-card');
const scoreRing = document.getElementById('score-ring');
const scoreText = document.getElementById('score-text');
const resultMessage = document.getElementById('result-message');
const lessonResultsGrid = document.getElementById('lesson-results-grid');
const overallAverage = document.getElementById('overall-average');
const generalResult = document.getElementById('general-result');
const certificateLink = document.getElementById('certificate-link');
const levelInfo = document.getElementById('level-info');

levelInfo.textContent = `أسلوب الأسئلة حسب عمرك: ${levelNames[ageLevel]} — ${currentAge ? `${currentAge} سنة` : 'تسجيل دخول غير موجود، يُستعمل الأسلوب المتوسط افتراضيًا'}`;

function setMode(mode) {
  testMode = mode;
  allMode.classList.toggle('active', mode === 'all');
  lessonMode.classList.toggle('active', mode === 'lesson');
  lessonPicker.classList.toggle('show', mode === 'lesson');
}

const requestedLesson = new URLSearchParams(window.location.search).get('lesson');
if (requestedLesson && questions[requestedLesson]) {
  lessonSelect.value = requestedLesson;
  setMode('lesson');
}

function startQuiz() {
  const buildLesson = lesson => {
    const items = questions[lesson];
    const selected = ageLevel === 'simple'
      ? items.slice(0, 5)
      : ageLevel === 'medium'
        ? items
        : items.concat(advancedQuestions[lesson]);
    return selected.map(item => Object.assign([...item], { lesson }));
  };
  activeQuestions = testMode === 'all'
    ? Object.keys(questions).flatMap(buildLesson)
    : buildLesson(lessonSelect.value);
  currentQuestion = 0;
  score = 0;
  answered = new Array(activeQuestions.length).fill(false);
  selectedAnswers = new Array(activeQuestions.length).fill(null);
  quizStart.hidden = true;
  quizSection.hidden = false;
  resultCard.classList.remove('show');
  renderQuestion();
}

function renderQuestion() {
  const item = activeQuestions[currentQuestion];
  questionCount.textContent = `السؤال ${currentQuestion + 1} من ${activeQuestions.length}`;
  scoreLive.textContent = `النقاط: ${score}`;
  progressBar.style.width = `${((currentQuestion + 1) / activeQuestions.length) * 100}%`;
  questionTag.textContent = `الدرس ${item.lesson}`;
  questionText.textContent = item[0];
  answersContainer.replaceChildren();
  feedback.className = 'feedback';
  feedback.textContent = '';

  item[1].forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = answer;
    button.onclick = () => selectAnswer(index);
    answersContainer.appendChild(button);
  });
  previousButton.disabled = currentQuestion === 0;
  nextButton.disabled = !answered[currentQuestion];
  nextButton.textContent = currentQuestion === activeQuestions.length - 1 ? 'عرض النتيجة' : 'السؤال التالي';
  if (answered[currentQuestion]) showAnswerState(selectedAnswers[currentQuestion]);
}

function selectAnswer(index) {
  if (answered[currentQuestion]) return;
  answered[currentQuestion] = true;
  selectedAnswers[currentQuestion] = index;
  if (index === activeQuestions[currentQuestion][2]) score += 1;
  showAnswerState(index);
  nextButton.disabled = false;
  scoreLive.textContent = `النقاط: ${score}`;
}

function showAnswerState(selected) {
  const item = activeQuestions[currentQuestion];
  answersContainer.querySelectorAll('.answer').forEach((button, index) => {
    button.disabled = true;
    if (index === item[2]) button.classList.add('correct');
    if (index === selected && index !== item[2]) button.classList.add('wrong');
  });
  const correct = selected === item[2];
  feedback.textContent = `${correct ? 'إجابة صحيحة! ' : 'إجابة غير صحيحة. '}${item[3]}`;
  feedback.className = `feedback show ${correct ? 'correct-feedback' : 'wrong-feedback'}`;
}

function showResult() {
  const percent = Math.round((score / activeQuestions.length) * 100);
  if (testMode === 'lesson') {
    window.edumedia?.saveQuizResult(lessonSelect.value, score, activeQuestions.length);
  } else {
    for (let lessonNumber = 1; lessonNumber <= 8; lessonNumber += 1) {
      const lessonItems = activeQuestions.filter(item => item.lesson === String(lessonNumber));
      const lessonScore = lessonItems.reduce((sum, item) => {
        const index = activeQuestions.indexOf(item);
        return sum + (selectedAnswers[index] === item[2] ? 1 : 0);
      }, 0);
      window.edumedia?.saveQuizResult(lessonNumber, lessonScore, lessonItems.length);
    }
    window.edumedia?.saveGeneralResult(score, activeQuestions.length);
  }
  renderQuizResults();
  quizSection.hidden = true;
  resultCard.classList.add('show');
  scoreText.textContent = `${percent}%`;
  scoreRing.style.background = `conic-gradient(var(--accent) ${percent * 3.6}deg,#07152f 0deg)`;
  const title = document.getElementById('result-title');
  if (percent >= 75) title.textContent = 'ممتاز! فهمك قوي';
  else if (percent >= 50) title.textContent = 'عمل جيد!';
  else title.textContent = 'تحتاج إلى مراجعة بسيطة';
  resultMessage.textContent = `أجبت على ${score} من ${activeQuestions.length} أسئلة بشكل صحيح.`;
}

function renderQuizResults() {
  const results = window.edumedia?.getQuizResults() || { lessons: {}, general: null };
  lessonResultsGrid.replaceChildren();
  let sum = 0;
  let completed = 0;

  for (let lessonNumber = 1; lessonNumber <= 8; lessonNumber += 1) {
    const result = results.lessons[String(lessonNumber)];
    const card = document.createElement('div');
    card.className = 'lesson-result';
    const title = document.createElement('strong');
    title.textContent = `الدرس ${lessonNumber}`;
    const value = document.createElement('span');
    if (result) {
      value.textContent = `${result.percent}% — ${result.score}/${result.total}`;
      sum += result.percent;
      completed += 1;
    } else {
      value.textContent = 'لم يُختبر بعد';
    }
    card.append(title, value);
    lessonResultsGrid.appendChild(card);
  }

  const average = completed ? Math.round(sum / completed) : null;
  overallAverage.textContent = average === null ? '—' : `${average}% (${completed}/8 دروس)`;
  generalResult.textContent = results.general
    ? `${results.general.percent}% — ${results.general.score}/${results.general.total}`
    : 'لم يُختبر بعد';

  const eligible = completed === 8 && average >= 50;
  certificateLink.classList.toggle('locked', !eligible);
  certificateLink.setAttribute('aria-disabled', String(!eligible));
  certificateLink.textContent = eligible
    ? 'عرض الشهادة'
    : 'الشهادة تتطلب إكمال 8 اختبارات بمعدل 50%';
  certificateLink.href = eligible ? 'certificate.html' : '#';
}

  certificateLink.onclick = event => {
    if (certificateLink.getAttribute('aria-disabled') === 'true') event.preventDefault();
  };

allMode.onclick = () => setMode('all');
lessonMode.onclick = () => setMode('lesson');
document.getElementById('start-button').onclick = startQuiz;
previousButton.onclick = () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
};
nextButton.onclick = () => {
  if (!answered[currentQuestion]) return;
  if (currentQuestion < activeQuestions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else showResult();
};
document.getElementById('restart-button').onclick = () => {
  resultCard.classList.remove('show');
  quizStart.hidden = false;
  quizSection.hidden = true;
};

renderQuizResults();
