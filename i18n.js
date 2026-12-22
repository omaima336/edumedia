(function () {
  const supportedLanguages = ['ar', 'fr', 'en'];
  const languageNames = { ar: 'العربية', fr: 'Français', en: 'English' };
  const translations = {
    fr: {
      'الرئيسية': 'Accueil',
      'تعلّم': 'Apprendre',
      'المختبر': 'Laboratoire',
      'وسائط': 'Médias',
      'اختبار': 'Quiz',
      'تسجيل الدخول': 'Connexion',
      'حسابي': 'Mon compte',
      'كيف تسافر رسالتك عبر الإنترنت؟': 'Comment votre message voyage-t-il sur Internet ?',
      'كل رسالة تتحول إلى حزم صغيرة تمر عبر أجهزة كثيرة قبل أن تصل. تعال نتبع رحلتها خطوة بخطوة.': 'Chaque message devient de petits paquets qui traversent plusieurs appareils avant d’arriver. Suivons son trajet.',
      'ابدأ الرحلة': 'Commencer',
      'شرح مبسط لكل جهاز في الرحلة.': 'Une explication simple de chaque appareil du trajet.',
      'اضغط على الأجهزة واكتشف دورها.': 'Cliquez sur les appareils pour découvrir leur rôle.',
      'اختبر فهمك واجمع الشارات.': 'Testez vos connaissances et gagnez des badges.',
      'تواصل معنا': 'Contactez-nous',
      'تابعنا أو تواصل معنا عبر المنصات التالية.': 'Suivez-nous ou contactez-nous via les plateformes suivantes.',
      'تواصل معنا مباشرة عبر المنصات التالية.': 'Contactez-nous directement via les plateformes suivantes.',
      'أضف رابط الحساب': 'Ajouter le lien du compte',
      'أضف رابط الصفحة': 'Ajouter le lien de la page',
      'أضف رقم واتساب': 'Ajouter le numéro WhatsApp',
      'أضف رابط القناة': 'Ajouter le lien de la chaîne',
      'أضف رقم الهاتف': 'Ajouter le numéro de téléphone',
      'إنستغرام': 'Instagram',
      'فيسبوك': 'Facebook',
      'واتساب': 'WhatsApp',
      'تيليغرام': 'Telegram',
      'الهاتف': 'Téléphone',
      'الإيميل': 'E-mail',
      'تواصل معنا': 'Contactez-nous',
      'أضف رابط الحساب': 'Ajouter le lien du compte',
      'أضف رابط الصفحة': 'Ajouter le lien de la page',
      'أضف رقم واتساب': 'Ajouter le numéro WhatsApp',
      'أضف رابط القناة': 'Ajouter le lien de la chaîne',
      'أضف رقم الهاتف': 'Ajouter le numéro de téléphone',
      'دروس رحلة البيانات': 'Cours sur le trajet des données',
      'اختر الدرس الذي تريد قراءته. كل درس يفتح في صفحة مستقلة.': 'Choisissez un cours. Chaque cours s’ouvre dans une page séparée.',
      'الدرس 1: ما هو الإنترنت؟': 'Cours 1 : Qu’est-ce qu’Internet ?',
      'الدرس 2: الحزم': 'Cours 2 : Les paquets',
      'الدرس 3: العناوين': 'Cours 3 : Les adresses',
      'الدرس 4: أجهزة الشبكة': 'Cours 4 : Les appareils réseau',
      'الدرس 5: DNS': 'Cours 5 : DNS',
      'الدرس 6: TCP وUDP': 'Cours 6 : TCP et UDP',
      'الدرس 7: السيرفر وHTTP': 'Cours 7 : Serveur et HTTP',
      'الدرس 8: الأمان': 'Cours 8 : La sécurité',
      '1. ما هو الإنترنت؟': '1. Qu’est-ce qu’Internet ?',
      'ما هو الإنترنت؟': 'Qu’est-ce qu’Internet ?',
      'الحزم: كيف تتقسّم الرسالة؟': 'Les paquets : comment le message est-il divisé ?',
      'العناوين: IP وMAC والمنافذ': 'Adresses : IP, MAC et ports',
      'المودم والراوتر والمبدّل': 'Modem, routeur et commutateur',
      'DNS: دليل الإنترنت': 'DNS : l’annuaire d’Internet',
      'TCP وUDP': 'TCP et UDP',
      'السيرفر وHTTP': 'Serveur et HTTP',
      '2. الحزم: كيف تتقسّم رسالتك؟': '2. Les paquets : comment votre message est-il divisé ?',
      '3. العناوين: IP و MAC و المنافذ': '3. Adresses : IP, MAC et ports',
      '4. المودم والراوتر والمبدّل': '4. Modem, routeur et commutateur',
      '5. DNS: دليل الإنترنت': '5. DNS : l’annuaire d’Internet',
      '6. TCP و UDP: قواعد النقل': '6. TCP et UDP : les règles de transport',
      '7. السيرفر و HTTP': '7. Serveur et HTTP',
      '8. الأمان على الإنترنت': '8. Sécurité sur Internet',
      'ببساطة:': 'En bref :',
      'كيف تتكون الشبكة؟': 'Comment le réseau est-il créé ?',
      'الإنترنت ليس الويب': 'Internet n’est pas le Web',
      'مثال تطبيقي': 'Exemple pratique',
      'ماذا تحتوي الحزمة؟': 'Que contient un paquet ?',
      'لماذا تُقسّم البيانات؟': 'Pourquoi diviser les données ?',
      'الفرق بين IP و MAC والمنفذ': 'Différence entre IP, MAC et port',
      'IPv4 و IPv6': 'IPv4 et IPv6',
      'تشبيه مبسط': 'Comparaison simple',
      'دور كل جهاز': 'Rôle de chaque appareil',
      'كيف تسير الحزمة داخل البيت؟': 'Comment le paquet traverse-t-il la maison ?',
      'لماذا نحتاج DNS؟': 'Pourquoi avons-nous besoin du DNS ?',
      'خطوات البحث عن الاسم': 'Étapes de recherche du nom',
      'مثال': 'Exemple',
      'TCP: نقل موثوق ومنظّم': 'TCP : transport fiable et organisé',
      'UDP: سريع وخفيف': 'UDP : rapide et léger',
      'كيف يعملان مع IP؟': 'Comment fonctionnent-ils avec IP ?',
      'كيف يطلب المتصفح الصفحة؟': 'Comment le navigateur demande-t-il la page ?',
      'أمثلة على رموز الحالة': 'Exemples de codes d’état',
      'لماذا توجد مراكز بيانات وشبكات CDN؟': 'Pourquoi existe-t-il des centres de données et des CDN ?',
      'ما الذي يحميه HTTPS؟': 'Que protège HTTPS ?',
      'قواعد أمان عملية': 'Règles de sécurité pratiques',
      'كيف تتعرف على محاولة التصيّد؟': 'Comment reconnaître une tentative d’hameçonnage ?',
      'الرحلة كاملة: تفتح موقعًا': 'Le trajet complet : ouvrir un site',
      'مختبر رحلة البيانات': 'Laboratoire du trajet des données',
      'جرّب كل مفهوم من الدروس بنفسك. اختر الإجابة أو أدخل بيانات، ثم اضغط على زر التجربة.': 'Essayez chaque notion. Choisissez une réponse ou entrez des données, puis lancez l’expérience.',
      'تسجيلات وفيديوهات الدروس': 'Enregistrements et vidéos des cours',
      'تشغيل التسجيل الصوتي': 'Lire l’enregistrement',
      'تشغيل الفيديو المولد': 'Lire la vidéo générée',
      'إيقاف': 'Arrêter',
      'اختبار رحلة البيانات': 'Quiz sur le trajet des données',
      'اختر نوع الاختبار': 'Choisissez le type de quiz',
      'اختبار شامل — كل الدروس': 'Quiz complet — tous les cours',
      'اختبار درس واحد': 'Quiz d’un cours',
      'اختر الدرس:': 'Choisissez le cours :',
      'ابدأ الاختبار': 'Commencer le quiz',
      'السؤال السابق': 'Question précédente',
      'السؤال التالي': 'Question suivante',
      'عرض النتيجة': 'Voir le résultat',
      'نتيجتك': 'Votre résultat',
      'أعد الاختبار': 'Recommencer',
      'راجع الدروس': 'Revoir les cours',
      'حساب EduMedia': 'Compte EduMedia',
      'إنشاء حساب': 'Créer un compte',
      'تسجيل الدخول': 'Connexion',
      'الاسم': 'Prénom',
      'اللقب': 'Nom',
      'العمر': 'Âge',
      'كلمة المرور': 'Mot de passe',
      'إنشاء الحساب': 'Créer le compte',
      'تسجيل الخروج': 'Déconnexion',
      'ابدأ الدروس': 'Commencer les cours',
      'الشهادة': 'Certificat',
      'الشهادة غير متاحة بعد': 'Certificat non disponible',
      'العودة إلى الاختبارات': 'Retour aux quiz',
      'إنشاء الشهادة': 'Créer le certificat',
      'اسم المتعلّم:': 'Nom de l’apprenant :',
      'طباعة / حفظ PDF': 'Imprimer / enregistrer en PDF',
      'شهادة إتمام': 'Certificat d’achèvement',
      'تشهد منصة EduMedia بأن المتعلّم': 'La plateforme EduMedia certifie que l’apprenant',
      'أتم بنجاح دروس رحلة البيانات والاختبارات المرتبطة بها.': 'a terminé avec succès les cours sur le trajet des données et les quiz associés.',
      'تاريخ الإصدار:': 'Date de délivrance :',
      'اسم المتعلّم': 'Nom de l’apprenant',
      'كل الدروس': 'Tous les cours',
      'الدرس التالي': 'Cours suivant',
      'الدرس السابق': 'Cours précédent',
      'جرّب في المختبر': 'Essayer au laboratoire',
      'شاهد واستمع للدرس': 'Voir et écouter le cours',
      'اختبر هذا الدرس': 'Tester ce cours',
      'أكملت القراءة': 'Lecture terminée',
      'تمت القراءة ✓': 'Lecture terminée ✓',
      'مكتمل ✓': 'Terminé ✓',
      'مقفل — أكمل الدرس السابق': 'Verrouillé — terminez le cours précédent',
      'تشغيل/إيقاف الصوت': 'Activer/désactiver le son',
      'مشروع EduMedia - تطوير الوسائط المتعددة 2026/2027 - [أسماء الفريق هنا]': 'Projet EduMedia - Développement multimédia 2026/2027 - [Noms de l’équipe]',
      'EduMedia - جميع الحقوق محفوظة': 'EduMedia - Tous droits réservés',
      'للمتعمّقين': 'Pour aller plus loin',
      'نتائج الدروس والمعدل العام': 'Résultats des cours et moyenne générale',
      'المعدل العام': 'Moyenne générale',
      'الاختبار الشامل': 'Quiz complet',
      'لم يُختبر بعد': 'Pas encore testé',
      'ممتاز! فهمك قوي': 'Excellent ! Vous maîtrisez bien',
      'عمل جيد!': 'Bon travail !',
      'تحتاج إلى مراجعة بسيطة': 'Une petite révision est nécessaire',
      'نتيجة كل درس': 'Résultat de chaque cours',
      'تجربة 1: ابنِ شبكة': 'Expérience 1 : Construire un réseau',
      'تجربة 2: قسّم الرسالة إلى حزم': 'Expérience 2 : Diviser le message en paquets',
      'تجربة 3: اختر نوع العنوان': 'Expérience 3 : Choisir le type d’adresse',
      'تجربة 4: ما دور الجهاز؟': 'Expérience 4 : Quel est le rôle de l’appareil ?',
      'تجربة 5: حلّل اسم الموقع': 'Expérience 5 : Résoudre le nom du site',
      'تجربة 6: TCP أم UDP؟': 'Expérience 6 : TCP ou UDP ?',
      'تجربة 7: أرسل طلب HTTP': 'Expérience 7 : Envoyer une requête HTTP',
      'تجربة 8: هل الرابط آمن؟': 'Expérience 8 : Le lien est-il sûr ?',
      'العربية': 'Arabe',
      'Français': 'Français',
      'English': 'Anglais'
    },
    en: {
      'الرئيسية': 'Home',
      'تعلّم': 'Learn',
      'المختبر': 'Lab',
      'وسائط': 'Media',
      'اختبار': 'Quiz',
      'تسجيل الدخول': 'Sign in',
      'حسابي': 'My account',
      'كيف تسافر رسالتك عبر الإنترنت؟': 'How does your message travel across the Internet?',
      'كل رسالة تتحول إلى حزم صغيرة تمر عبر أجهزة كثيرة قبل أن تصل. تعال نتبع رحلتها خطوة بخطوة.': 'Every message becomes small packets that pass through many devices. Let’s follow its journey step by step.',
      'ابدأ الرحلة': 'Start the journey',
      'شرح مبسط لكل جهاز في الرحلة.': 'A simple explanation of every device in the journey.',
      'اضغط على الأجهزة واكتشف دورها.': 'Click the devices to discover their roles.',
      'اختبر فهمك واجمع الشارات.': 'Test your knowledge and earn badges.',
      'تواصل معنا': 'Contact us',
      'تابعنا أو تواصل معنا عبر المنصات التالية.': 'Follow us or contact us through the platforms below.',
      'تواصل معنا مباشرة عبر المنصات التالية.': 'Contact us directly through the platforms below.',
      'أضف رابط الحساب': 'Add account link',
      'أضف رابط الصفحة': 'Add page link',
      'أضف رقم واتساب': 'Add WhatsApp number',
      'أضف رابط القناة': 'Add channel link',
      'أضف رقم الهاتف': 'Add phone number',
      'إنستغرام': 'Instagram',
      'فيسبوك': 'Facebook',
      'واتساب': 'WhatsApp',
      'تيليغرام': 'Telegram',
      'الهاتف': 'Phone',
      'الإيميل': 'Email',
      'تواصل معنا': 'Contact us',
      'أضف رابط الحساب': 'Add account link',
      'أضف رابط الصفحة': 'Add page link',
      'أضف رقم واتساب': 'Add WhatsApp number',
      'أضف رابط القناة': 'Add channel link',
      'أضف رقم الهاتف': 'Add phone number',
      'دروس رحلة البيانات': 'Data Journey Lessons',
      'اختر الدرس الذي تريد قراءته. كل درس يفتح في صفحة مستقلة.': 'Choose a lesson. Each lesson opens in its own page.',
      'الدرس 1: ما هو الإنترنت؟': 'Lesson 1: What is the Internet?',
      'الدرس 2: الحزم': 'Lesson 2: Packets',
      'الدرس 3: العناوين': 'Lesson 3: Addresses',
      'الدرس 4: أجهزة الشبكة': 'Lesson 4: Network devices',
      'الدرس 5: DNS': 'Lesson 5: DNS',
      'الدرس 6: TCP وUDP': 'Lesson 6: TCP and UDP',
      'الدرس 7: السيرفر وHTTP': 'Lesson 7: Server and HTTP',
      'الدرس 8: الأمان': 'Lesson 8: Security',
      '1. ما هو الإنترنت؟': '1. What is the Internet?',
      'ما هو الإنترنت؟': 'What is the Internet?',
      'الحزم: كيف تتقسّم الرسالة؟': 'Packets: how is the message divided?',
      'العناوين: IP وMAC والمنافذ': 'Addresses: IP, MAC and ports',
      'المودم والراوتر والمبدّل': 'Modem, router and switch',
      'DNS: دليل الإنترنت': 'DNS: the Internet directory',
      'TCP وUDP': 'TCP and UDP',
      'السيرفر وHTTP': 'Server and HTTP',
      '2. الحزم: كيف تتقسّم رسالتك؟': '2. Packets: how is your message divided?',
      '3. العناوين: IP و MAC و المنافذ': '3. Addresses: IP, MAC and ports',
      '4. المودم والراوتر والمبدّل': '4. Modem, router and switch',
      '5. DNS: دليل الإنترنت': '5. DNS: the Internet directory',
      '6. TCP و UDP: قواعد النقل': '6. TCP and UDP: transport rules',
      '7. السيرفر و HTTP': '7. Server and HTTP',
      '8. الأمان على الإنترنت': '8. Internet security',
      'ببساطة:': 'In brief:',
      'كيف تتكون الشبكة؟': 'How is the network created?',
      'الإنترنت ليس الويب': 'The Internet is not the Web',
      'مثال تطبيقي': 'Practical example',
      'ماذا تحتوي الحزمة؟': 'What does a packet contain?',
      'لماذا تُقسّم البيانات؟': 'Why divide the data?',
      'الفرق بين IP و MAC والمنفذ': 'Difference between IP, MAC and port',
      'IPv4 و IPv6': 'IPv4 and IPv6',
      'تشبيه مبسط': 'Simple comparison',
      'دور كل جهاز': 'Role of each device',
      'كيف تسير الحزمة داخل البيت؟': 'How does the packet move inside the home?',
      'لماذا نحتاج DNS؟': 'Why do we need DNS?',
      'خطوات البحث عن الاسم': 'Steps to find a name',
      'مثال': 'Example',
      'TCP: نقل موثوق ومنظّم': 'TCP: reliable, ordered transport',
      'UDP: سريع وخفيف': 'UDP: fast and lightweight',
      'كيف يعملان مع IP؟': 'How do they work with IP?',
      'كيف يطلب المتصفح الصفحة؟': 'How does the browser request the page?',
      'أمثلة على رموز الحالة': 'Examples of status codes',
      'لماذا توجد مراكز بيانات وشبكات CDN؟': 'Why do data centers and CDNs exist?',
      'ما الذي يحميه HTTPS؟': 'What does HTTPS protect?',
      'قواعد أمان عملية': 'Practical security rules',
      'كيف تتعرف على محاولة التصيّد؟': 'How to recognize a phishing attempt?',
      'الرحلة كاملة: تفتح موقعًا': 'The complete journey: opening a website',
      'مختبر رحلة البيانات': 'Data Journey Lab',
      'جرّب كل مفهوم من الدروس بنفسك. اختر الإجابة أو أدخل بيانات، ثم اضغط على زر التجربة.': 'Try each lesson concept. Choose an answer or enter data, then run the experiment.',
      'تسجيلات وفيديوهات الدروس': 'Lesson recordings and videos',
      'تشغيل التسجيل الصوتي': 'Play audio recording',
      'تشغيل الفيديو المولد': 'Play generated video',
      'إيقاف': 'Stop',
      'اختبار رحلة البيانات': 'Data Journey Quiz',
      'اختر نوع الاختبار': 'Choose quiz type',
      'اختبار شامل — كل الدروس': 'Complete quiz — all lessons',
      'اختبار درس واحد': 'One lesson quiz',
      'اختر الدرس:': 'Choose a lesson:',
      'ابدأ الاختبار': 'Start quiz',
      'السؤال السابق': 'Previous question',
      'السؤال التالي': 'Next question',
      'عرض النتيجة': 'Show result',
      'نتيجتك': 'Your result',
      'أعد الاختبار': 'Restart quiz',
      'راجع الدروس': 'Review lessons',
      'حساب EduMedia': 'EduMedia account',
      'إنشاء حساب': 'Create account',
      'تسجيل الدخول': 'Sign in',
      'الاسم': 'First name',
      'اللقب': 'Last name',
      'العمر': 'Age',
      'كلمة المرور': 'Password',
      'إنشاء الحساب': 'Create account',
      'تسجيل الخروج': 'Sign out',
      'ابدأ الدروس': 'Start lessons',
      'الشهادة': 'Certificate',
      'الشهادة غير متاحة بعد': 'Certificate unavailable',
      'العودة إلى الاختبارات': 'Back to quizzes',
      'إنشاء الشهادة': 'Create certificate',
      'اسم المتعلّم:': 'Learner name:',
      'طباعة / حفظ PDF': 'Print / save PDF',
      'شهادة إتمام': 'Certificate of completion',
      'تشهد منصة EduMedia بأن المتعلّم': 'EduMedia certifies that the learner',
      'أتم بنجاح دروس رحلة البيانات والاختبارات المرتبطة بها.': 'successfully completed the data journey lessons and related quizzes.',
      'تاريخ الإصدار:': 'Issue date:',
      'اسم المتعلّم': 'Learner name',
      'كل الدروس': 'All lessons',
      'الدرس التالي': 'Next lesson',
      'الدرس السابق': 'Previous lesson',
      'جرّب في المختبر': 'Try in the lab',
      'شاهد واستمع للدرس': 'Watch and listen',
      'اختبر هذا الدرس': 'Test this lesson',
      'أكملت القراءة': 'Reading complete',
      'تمت القراءة ✓': 'Reading complete ✓',
      'مكتمل ✓': 'Complete ✓',
      'مقفل — أكمل الدرس السابق': 'Locked — complete the previous lesson',
      'تشغيل/إيقاف الصوت': 'Toggle sound',
      'مشروع EduMedia - تطوير الوسائط المتعددة 2026/2027 - [أسماء الفريق هنا]': 'EduMedia Project - Multimedia Development 2026/2027 - [Team names]',
      'EduMedia - جميع الحقوق محفوظة': 'EduMedia - All rights reserved',
      'للمتعمّقين': 'For deeper learning',
      'نتائج الدروس والمعدل العام': 'Lesson results and overall average',
      'المعدل العام': 'Overall average',
      'الاختبار الشامل': 'Complete quiz',
      'لم يُختبر بعد': 'Not tested yet',
      'ممتاز! فهمك قوي': 'Excellent! Your understanding is strong',
      'عمل جيد!': 'Good work!',
      'تحتاج إلى مراجعة بسيطة': 'A short review is needed',
      'نتيجة كل درس': 'Result for each lesson',
      'تجربة 1: ابنِ شبكة': 'Experiment 1: Build a network',
      'تجربة 2: قسّم الرسالة إلى حزم': 'Experiment 2: Split the message into packets',
      'تجربة 3: اختر نوع العنوان': 'Experiment 3: Choose the address type',
      'تجربة 4: ما دور الجهاز؟': 'Experiment 4: What does the device do?',
      'تجربة 5: حلّل اسم الموقع': 'Experiment 5: Resolve the website name',
      'تجربة 6: TCP أم UDP؟': 'Experiment 6: TCP or UDP?',
      'تجربة 7: أرسل طلب HTTP': 'Experiment 7: Send an HTTP request',
      'تجربة 8: هل الرابط آمن؟': 'Experiment 8: Is the link safe?',
      'العربية': 'Arabic',
      'Français': 'French',
      'English': 'English'
    }
  };

  const pageTitles = {
    ar: {
      'index.html': 'EduMedia - رحلة حزمة بيانات',
      'learn.html': 'EduMedia - الدروس',
      'lab.html': 'EduMedia - المختبر',
      'media.html': 'EduMedia - الوسائط المولدة',
      'quiz.html': 'EduMedia - الاختبار',
      'login.html': 'EduMedia - تسجيل الدخول',
      'certificate.html': 'EduMedia - الشهادة'
    },
    fr: {
      'index.html': 'EduMedia - Voyage des données',
      'learn.html': 'EduMedia - Cours',
      'lab.html': 'EduMedia - Laboratoire',
      'media.html': 'EduMedia - Médias',
      'quiz.html': 'EduMedia - Quiz',
      'login.html': 'EduMedia - Connexion',
      'certificate.html': 'EduMedia - Certificat'
    },
    en: {
      'index.html': 'EduMedia - Data Journey',
      'learn.html': 'EduMedia - Lessons',
      'lab.html': 'EduMedia - Lab',
      'media.html': 'EduMedia - Media',
      'quiz.html': 'EduMedia - Quiz',
      'login.html': 'EduMedia - Sign in',
      'certificate.html': 'EduMedia - Certificate'
    }
  };

  const lessonPageTitles = {
    ar: [
      'الدرس 1 - ما هو الإنترنت؟',
      'الدرس 2 - الحزم',
      'الدرس 3 - العناوين',
      'الدرس 4 - أجهزة الشبكة',
      'الدرس 5 - DNS',
      'الدرس 6 - TCP و UDP',
      'الدرس 7 - السيرفر و HTTP',
      'الدرس 8 - الأمان'
    ],
    fr: [
      'Cours 1 - Qu’est-ce qu’Internet ?',
      'Cours 2 - Les paquets',
      'Cours 3 - Les adresses',
      'Cours 4 - Appareils réseau',
      'Cours 5 - DNS',
      'Cours 6 - TCP et UDP',
      'Cours 7 - Serveur et HTTP',
      'Cours 8 - Sécurité'
    ],
    en: [
      'Lesson 1 - What is the Internet?',
      'Lesson 2 - Packets',
      'Lesson 3 - Addresses',
      'Lesson 4 - Network devices',
      'Lesson 5 - DNS',
      'Lesson 6 - TCP and UDP',
      'Lesson 7 - Server and HTTP',
      'Lesson 8 - Security'
    ]
  };

  let currentLanguage = 'ar';
  try {
    currentLanguage = localStorage.getItem('edumedia-language') || 'ar';
  } catch (error) {
    console.error('تعذر قراءة اللغة المحفوظة', error);
  }
  if (!supportedLanguages.includes(currentLanguage)) currentLanguage = 'ar';
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();

  function translateText(text) {
    if (currentLanguage === 'ar') return text;
    const normalized = text.trim();
    return translations[currentLanguage]?.[normalized] || text;
  }

  function translateNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const original = originalTextNodes.get(node) || node.nodeValue;
    originalTextNodes.set(node, original);
    const translated = translateText(original);
    if (translated !== original) node.nodeValue = translated;
  }

  function translateRoot(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement?.closest('script,style,noscript') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    root.querySelectorAll?.('[aria-label]').forEach(element => {
      const label = element.getAttribute('aria-label');
      const stored = originalAttributes.get(element) || {};
      const original = stored.ariaLabel || label;
      stored.ariaLabel = original;
      originalAttributes.set(element, stored);
      element.setAttribute('aria-label', translateText(original));
    });
  }

  function applyLanguage(language, persist = true) {
    currentLanguage = supportedLanguages.includes(language) ? language : 'ar';
    if (persist) {
      try {
        localStorage.setItem('edumedia-language', currentLanguage);
      } catch (error) {
        console.error('تعذر حفظ اللغة المختارة', error);
      }
    }
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-language-button]').forEach(button => {
      button.classList.toggle('active', button.dataset.languageButton === currentLanguage);
      button.setAttribute('aria-pressed', String(button.dataset.languageButton === currentLanguage));
    });
    translateRoot(document.body);
    const page = location.pathname.split('/').pop() || 'index.html';
    const lessonMatch = page.match(/^lesson-(\d)\.html$/);
    document.title = lessonMatch
      ? lessonPageTitles[currentLanguage][Number(lessonMatch[1]) - 1]
      : pageTitles[currentLanguage]?.[page] || document.title;
    document.dispatchEvent(new CustomEvent('edumedia-language-change', { detail: { language: currentLanguage } }));
  }

  function createLanguageSwitch() {
    const header = document.querySelector('header');
    const nav = header?.querySelector('nav');
    if (!header || !nav) return;
    const existing = header.querySelector('.language-switch');
    if (existing) existing.remove();
    const switcher = document.createElement('div');
    switcher.className = 'language-switch';
    switcher.setAttribute('aria-label', 'Language');
    supportedLanguages.forEach(language => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.languageButton = language;
      button.textContent = languageNames[language];
      button.onclick = () => applyLanguage(language);
      switcher.appendChild(button);
    });
    header.insertBefore(switcher, header.querySelector('#soundBtn'));
  }

  const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
      if (mutation.type === 'characterData') {
        translateNode(mutation.target);
        return;
      }
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateNode(node);
        if (node.nodeType === Node.ELEMENT_NODE) translateRoot(node);
      });
    });
  });

  window.edumediaI18n = {
    applyLanguage,
    translateText,
    currentLanguage: () => currentLanguage,
    supportedLanguages
  };

  createLanguageSwitch();
  applyLanguage(currentLanguage, false);
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
})();
