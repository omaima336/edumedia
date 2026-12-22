const lessonMedia = {
  1: {
    title: 'ما هو الإنترنت؟',
    script: 'الإنترنت شبكة ضخمة تربط الأجهزة في العالم. تربط الشبكة المحلية أجهزة البيت أو المدرسة، وتربط الشبكة الواسعة مدنًا ودولًا. مزود خدمة الإنترنت يوصل جهازك بالعالم، وتنتقل البيانات عبر أسلاك وألياف وموجات لاسلكية.',
    summary: 'الإنترنت «شبكة الشبكات»، تربط الأجهزة عبر شبكات صغيرة وكبيرة وتسلك البيانات طرقًا مختلفة.',
    points: [
      { label: 'شبكة محلية', detail: 'تربط أجهزة البيت أو المدرسة عبر Wi-Fi أو كابل.', icon: 'home' },
      { label: 'شبكة واسعة', detail: 'تربط مدنًا ودولًا عبر مزوّدي الخدمة.', icon: 'globe' },
      { label: 'مزوّد خدمة', detail: 'يوصل شبكتك بالعالم ويمنحك وصولًا للإنترنت.', icon: 'provider' },
      { label: 'وسائط النقل', detail: 'أسلاك نحاسية، ألياف ضوئية، وموجات لاسلكية.', icon: 'signal' }
    ]
  },
  2: {
    title: 'الحزم: كيف تتقسّم الرسالة؟',
    script: 'تُقسّم الرسالة إلى أجزاء صغيرة تسمى حزمًا. تحتوي كل حزمة على ترويسة ومعلومات توصيل وحمولة. تسلك الحزم طرقًا مختلفة، ثم يعيد المستقبِل ترتيبها وتجميعها في الرسالة الأصلية.',
    summary: 'الرسالة تُقسّم إلى حزم صغيرة، وتتبع كل حزمة طريقها ثم تُجمع بترتيبها الصحيح.',
    points: [
      { label: 'تقسيم الرسالة', detail: 'تقطع البيانات إلى أجزاء بحجم مناسب للشبكة.', icon: 'packet' },
      { label: 'ترويسة الحزمة', detail: 'تحمل عنوان المصدر والوجهة ورقم التسلسل.', icon: 'header' },
      { label: 'طرق مختلفة', detail: 'قد تسلك الحزم طرقًا متباينة حسب حالة الشبكة.', icon: 'route' },
      { label: 'إعادة الترتيب', detail: 'يعيد المستقبِل ترتيب الحزم وتجميعها في الملف.', icon: 'reorder' }
    ]
  },
  3: {
    title: 'العناوين: IP وMAC والمنافذ',
    script: 'عنوان IP يحدد الجهاز في الشبكة، وعنوان MAC يحدد بطاقة الشبكة داخل الشبكة المحلية، ورقم المنفذ يحدد التطبيق المطلوب. IPv4 وIPv6 هما صياغتان لعناوين الإنترنت.',
    summary: 'يعمل كل عنوان لدور مختلف: IP للجهاز، MAC للبطاقة المحلية، والمنفذ للتطبيق.',
    points: [
      { label: 'عنوان IP', detail: 'يحدد الجهاز في الشبكة، مثل 192.168.1.10.', icon: 'ip' },
      { label: 'عنوان MAC', detail: 'معرّف بطاقة الشبكة داخل الشبكة المحلية.', icon: 'mac' },
      { label: 'رقم المنفذ', detail: 'يحدد التطبيق المقصود، مثل المنفذ 443.', icon: 'port' },
      { label: 'IPv4 وIPv6', detail: 'IPv4 32 بت وIPv6 128 بت لعناوين أكثر.', icon: 'address' }
    ]
  },
  4: {
    title: 'المودم والراوتر والمبدّل',
    script: 'المودم يحوّل الإشارة بين مزود الخدمة وشبكة البيت. المبدّل يوصل الأجهزة داخل الشبكة المحلية. الراوتر يختار طريق الحزمة، وخدمة DHCP تعطي الأجهزة عناوين IP تلقائيًا.',
    summary: 'تعمل أجهزة الشبكة معًا لتوصيل الحزم من جهازك إلى الشبكة ثم إلى وجهتها.',
    points: [
      { label: 'المودم', detail: 'يحول الإشارة بين مزوّد الخدمة وشبكة البيت.', icon: 'modem' },
      { label: 'المبدّل', detail: 'يوصل الأجهزة المحلية ويرسل البيانات للجهاز الصحيح.', icon: 'switch' },
      { label: 'الراوتر', detail: 'يختار أفضل طريق للحزمة بحسب عنوان IP.', icon: 'router' },
      { label: 'DHCP', detail: 'يعطي الأجهزة عناوين IP وإعدادات الشبكة تلقائيًا.', icon: 'dhcp' }
    ]
  },
  5: {
    title: 'DNS: دليل الإنترنت',
    script: 'DNS يحوّل اسم الموقع إلى عنوان IP. يفحص الجهاز ذاكرة DNS، ثم يسأل الخادم المحلّل، الذي يبحث في خوادم النطاق حتى يجد عنوان الموقع ويعيده إلى الجهاز.',
    summary: 'يترجم DNS الاسم الذي نقرأه إلى عنوان رقمي تفهمه الشبكات.',
    points: [
      { label: 'اسم الموقع', detail: 'اسم مثل example.com أسهل تذكرًا من رقم.', icon: 'domain' },
      { label: 'ذاكرة DNS', detail: 'يفحص الجهاز النتائج المحفوظة أولًا.', icon: 'memory' },
      { label: 'الخادم المحلّل', detail: 'يسأل خوادم الجذر والنطاق حتى يجد الإجابة.', icon: 'dns' },
      { label: 'عنوان IP', detail: 'يعود إلى الجهاز ليُرسل الطلب إلى العنوان الصحيح.', icon: 'ip' }
    ]
  },
  6: {
    title: 'TCP وUDP',
    script: 'TCP بروتوكول موثوق يرقّم البيانات ويعيد إرسال الضائع، ولذلك مناسب للصفحات والملفات. UDP أسرع وأخف، ولذلك مناسب للمكالمات والألعاب حيث تكون السرعة أهم.',
    summary: 'TCP يؤكد وصول البيانات، بينما UDP يفضل السرعة ويقبل فقد جزء بسيط.',
    points: [
      { label: 'TCP موثوق', detail: 'يرقّم البيانات ويؤكد وصولها وترتيبها.', icon: 'tcp' },
      { label: 'إعادة الضائع', detail: 'يعيد إرسال الجزء المفقود بدل تركه.', icon: 'retry' },
      { label: 'UDP سريع', detail: 'لا ينتظر تأكيدًا لكل حزمة، فيقل التأخير.', icon: 'udp' },
      { label: 'المكالمات والألعاب', detail: 'تحتاج السرعة، وقد يحتمل التطبيق فقد جزء.', icon: 'game' }
    ]
  },
  7: {
    title: 'السيرفر وHTTP',
    script: 'يرسل المتصفح طلب HTTP إلى السيرفر. يفحص السيرفر الطلب ويرسل ردًا مع رمز حالة ومحتوى. رمز 200 يعني نجاحًا، و404 يعني أن الصفحة غير موجودة، و500 يعني خطأ داخل السيرفر.',
    summary: 'يرسل المتصفح طلبًا، ويعيد السيرفر حالة ومحتوى يمكن للمتصفح عرضه.',
    points: [
      { label: 'طلب HTTP', detail: 'مثل GET /index.html لطلب صفحة.', icon: 'request' },
      { label: 'السيرفر', detail: 'يفحص الطلب ويحدد الملف أو البيانات المطلوبة.', icon: 'server' },
      { label: 'رمز الحالة', detail: '200 نجاح، 404 غير موجود، 500 خطأ سيرفر.', icon: 'status' },
      { label: 'المحتوى', detail: 'HTML وCSS وJavaScript وصور تُعرض في المتصفح.', icon: 'content' }
    ]
  },
  8: {
    title: 'الأمان على الإنترنت',
    script: 'HTTPS يشفّر البيانات أثناء انتقالها. استعمل كلمات سر طويلة وفريدة، وفعّل التحقق بخطوتين. لا تضغط على روابط مجهولة، وتحقق من اسم الموقع قبل إدخال بياناتك.',
    summary: 'الأمان يتطلب حماية البيانات والتحقق من الهوية وعدم الثقة بالروابط المجهولة.',
    points: [
      { label: 'HTTPS', detail: 'يشفر البيانات أثناء انتقالها بين الجهاز والموقع.', icon: 'lock' },
      { label: 'كلمة سر قوية', detail: 'طويلة وفريدة لكل حساب ولا تُعاد في موقع آخر.', icon: 'password' },
      { label: 'التحقق بخطوتين', detail: 'يطلب خطوة إضافية تثبت أنك صاحب الحساب.', icon: 'twofactor' },
      { label: 'التصيّد', detail: 'رسالة أو رابط يقلد جهة موثوقة لخداعك.', icon: 'phishing' }
    ]
  }
};

let animationFrame = null;
let activeUtterance = null;

function stopMedia() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (animationFrame) cancelAnimationFrame(animationFrame);
  animationFrame = null;
  activeUtterance = null;
  document.querySelectorAll('.media-canvas').forEach(canvas => canvas.hidden = true);
  document.querySelectorAll('.media-status').forEach(status => {
    status.textContent = '';
  });
}

function getArabicVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return voices.find(voice => voice.lang.toLowerCase().startsWith('ar')) || null;
}

function speakLesson(lessonNumber) {
  const lesson = lessonMedia[lessonNumber];
  const status = document.querySelector(`[data-status="${lessonNumber}"]`);
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    status.textContent = 'متصفحك لا يدعم النطق الاصطناعي.';
    return;
  }
  window.speechSynthesis.cancel();
  activeUtterance = new SpeechSynthesisUtterance(lesson.script);
  activeUtterance.lang = 'ar-DZ';
  activeUtterance.rate = 0.92;
  activeUtterance.pitch = 1;
  const voice = getArabicVoice();
  if (voice) activeUtterance.voice = voice;
  activeUtterance.onstart = () => status.textContent = 'يتم تشغيل التسجيل الصوتي المولد...';
  activeUtterance.onend = () => {
    status.textContent = 'انتهى التسجيل الصوتي.';
    window.edumedia?.markLessonComplete(lessonNumber, 'audio');
  };
  activeUtterance.onerror = () => status.textContent = 'تعذر تشغيل الصوت في هذا المتصفح.';
  window.speechSynthesis.speak(activeUtterance);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function roundedRectangle(context, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.lineTo(x + width - safeRadius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  context.lineTo(x + width, y + height - safeRadius);
  context.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  context.lineTo(x + safeRadius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  context.lineTo(x, y + safeRadius);
  context.quadraticCurveTo(x, y, x + safeRadius, y);
  context.closePath();
}

function fitText(context, text, maxWidth, startSize, minSize) {
  let size = startSize;
  context.font = `700 ${size}px Cairo, sans-serif`;
  while (context.measureText(text).width > maxWidth && size > minSize) {
    size -= 2;
    context.font = `700 ${size}px Cairo, sans-serif`;
  }
}

function drawWrappedText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  words.forEach(word => {
    const testLine = line ? `${line} ${word}` : word;
    if (context.measureText(testLine).width > maxWidth && line) {
      context.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  });
  context.fillText(line, x, currentY);
}

function drawLessonIcon(context, icon, x, y, size) {
  context.save();
  context.translate(x, y);
  context.strokeStyle = '#22D3EE';
  context.fillStyle = '#22D3EE';
  context.lineWidth = 5;
  context.lineCap = 'round';

  if (['home', 'globe', 'provider', 'signal'].includes(icon)) {
    context.beginPath();
    context.arc(0, 0, size * .45, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.ellipse(0, 0, size * .22, size * .45, 0, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.moveTo(-size * .45, 0);
    context.lineTo(size * .45, 0);
    context.stroke();
  } else if (['packet', 'header', 'route', 'reorder'].includes(icon)) {
    context.fillRect(-size * .42, -size * .32, size * .84, size * .64);
    context.fillStyle = '#0B1B3A';
    context.fillRect(-size * .28, -size * .16, size * .56, size * .08);
    context.fillRect(-size * .28, size * .04, size * .36, size * .08);
  } else if (['ip', 'mac', 'port', 'address'].includes(icon)) {
    context.beginPath();
    context.moveTo(-size * .42, -size * .25);
    context.lineTo(0, -size * .48);
    context.lineTo(size * .42, -size * .25);
    context.lineTo(size * .42, size * .25);
    context.lineTo(0, size * .48);
    context.lineTo(-size * .42, size * .25);
    context.closePath();
    context.stroke();
    context.beginPath();
    context.arc(0, 0, size * .12, 0, Math.PI * 2);
    context.fill();
  } else if (['modem', 'switch', 'router', 'dhcp'].includes(icon)) {
    context.fillRect(-size * .48, -size * .28, size * .96, size * .56);
    context.fillStyle = '#0B1B3A';
    [-.28, 0, .28].forEach(offset => {
      context.beginPath();
      context.arc(size * offset, 0, size * .08, 0, Math.PI * 2);
      context.fill();
    });
  } else if (['domain', 'memory', 'dns'].includes(icon)) {
    context.beginPath();
    context.arc(0, 0, size * .44, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.moveTo(-size * .28, size * .08);
    context.lineTo(size * .28, size * .08);
    context.moveTo(-size * .20, -size * .14);
    context.lineTo(size * .20, -size * .14);
    context.stroke();
  } else if (['tcp', 'retry', 'udp', 'game'].includes(icon)) {
    context.beginPath();
    context.moveTo(-size * .38, -size * .30);
    context.lineTo(size * .38, -size * .30);
    context.lineTo(size * .38, size * .30);
    context.lineTo(-size * .38, size * .30);
    context.closePath();
    context.stroke();
    context.beginPath();
    context.moveTo(-size * .20, 0);
    context.lineTo(size * .20, 0);
    context.moveTo(0, -size * .20);
    context.lineTo(0, size * .20);
    context.stroke();
  } else if (['request', 'server', 'status', 'content'].includes(icon)) {
    context.fillRect(-size * .42, -size * .38, size * .84, size * .76);
    context.fillStyle = '#0B1B3A';
    context.fillRect(-size * .26, -size * .20, size * .52, size * .10);
    context.fillRect(-size * .26, 0, size * .52, size * .10);
  } else {
    context.beginPath();
    context.moveTo(0, -size * .48);
    context.lineTo(size * .42, -size * .12);
    context.lineTo(size * .26, size * .42);
    context.lineTo(-size * .26, size * .42);
    context.lineTo(-size * .42, -size * .12);
    context.closePath();
    context.stroke();
  }
  context.restore();
}

function drawEduMediaLogo(context, x, y, size) {
  context.save();
  context.translate(x, y);
  context.fillStyle = '#2563EB';
  context.beginPath();
  context.arc(0, 0, size * .42, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#34D399';
  context.beginPath();
  context.ellipse(-size * .12, -size * .08, size * .20, size * .32, -.2, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(size * .18, size * .12, size * .16, size * .25, .4, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#22D3EE';
  context.lineWidth = size * .055;
  context.beginPath();
  context.arc(0, 0, size * .42, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = '#fff';
  context.strokeStyle = '#F97316';
  context.lineWidth = size * .035;
  roundedRectangle(context, size * .30, -size * .18, size * .38, size * .28, size * .05);
  context.fill();
  context.stroke();
  context.beginPath();
  context.moveTo(size * .32, -size * .15);
  context.lineTo(size * .49, -size * .02);
  context.lineTo(size * .66, -size * .15);
  context.stroke();
  context.restore();
}

function animateLesson(lessonNumber) {
  const lesson = lessonMedia[lessonNumber];
  const canvas = document.querySelector(`[data-canvas="${lessonNumber}"]`);
  const status = document.querySelector(`[data-status="${lessonNumber}"]`);
  const context = canvas.getContext('2d');
  context.direction = window.edumediaI18n?.currentLanguage?.() === 'ar' ? 'rtl' : 'ltr';
  canvas.hidden = false;
  status.textContent = 'يتم تشغيل الفيديو المولد...';
  const start = performance.now();
  const duration = 15;

  function draw(now) {
    const elapsed = (now - start) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    const background = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    background.addColorStop(0, '#07152f');
    background.addColorStop(0.55, '#0c2349');
    background.addColorStop(1, '#102d55');
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.globalAlpha = 0.13;
    context.fillStyle = '#22D3EE';
    for (let index = 0; index < 18; index += 1) {
      const x = (index * 177 + elapsed * 28) % (canvas.width + 80) - 40;
      const y = 100 + (index * 91) % 850;
      context.beginPath();
      context.arc(x, y, 4 + (index % 3) * 2, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;

    context.fillStyle = 'rgba(20,40,79,.92)';
    roundedRectangle(context, 90, 45, canvas.width - 180, 205, 32);
    context.fill();
    context.strokeStyle = '#22D3EE';
    context.lineWidth = 4;
    context.stroke();
    drawEduMediaLogo(context, canvas.width - 170, 95, 118);

    context.fillStyle = '#22D3EE';
    context.textAlign = 'center';
    const translatedTitle = window.edumediaI18n?.translateText(lesson.title) || lesson.title;
    fitText(context, translatedTitle, canvas.width - 300, 64, 38);
    context.fillText(translatedTitle, canvas.width / 2, 122);
    context.fillStyle = '#94a3b8';
    context.font = '400 30px Cairo, sans-serif';
    context.fillText(`الدرس ${lessonNumber} — رحلة البيانات`, canvas.width / 2, 170);
    context.fillStyle = '#F1F5F9';
    context.font = '400 27px Cairo, sans-serif';
    const translatedSummary = window.edumediaI18n?.translateText(lesson.summary) || lesson.summary;
    drawWrappedText(context, translatedSummary, canvas.width / 2, 214, canvas.width - 330, 38);

    context.fillStyle = '#22D3EE';
    roundedRectangle(context, 120, 278, canvas.width - 240, 5, 3);
    context.fill();

    lesson.points.forEach((point, index) => {
      const pointStart = 0.12 + index * 0.16;
      const pointProgress = easeOutCubic(Math.max(0, Math.min(1, (progress - pointStart) / 0.16)));
      if (pointProgress <= 0) return;

      const column = index % 2;
      const row = Math.floor(index / 2);
      const targetX = column === 0 ? 1000 : 120;
      const targetY = 330 + row * 280;
      const x = targetX + (1 - pointProgress) * 180;
      const y = targetY;
      const width = 800;
      const height = 210;

      context.save();
      context.globalAlpha = pointProgress;
      context.shadowColor = 'rgba(0,0,0,.35)';
      context.shadowBlur = 28;
      context.shadowOffsetY = 14;
      context.fillStyle = '#14284f';
      roundedRectangle(context, x, y, width, height, 28);
      context.fill();
      context.shadowColor = 'transparent';
      context.strokeStyle = '#22D3EE';
      context.lineWidth = 4;
      context.stroke();

      context.fillStyle = '#F97316';
      context.beginPath();
      context.arc(x + width - 80, y + 105, 42, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#fff';
      context.font = '700 42px Cairo, sans-serif';
      context.textAlign = 'center';
      context.fillText(String(index + 1), x + width - 80, y + 120);

      drawLessonIcon(context, point.icon, x + 105, y + 105, 92);

      context.fillStyle = '#F1F5F9';
      context.font = '700 38px Cairo, sans-serif';
      context.textAlign = 'right';
      context.fillText(window.edumediaI18n?.translateText(point.label) || point.label, x + width - 145, y + 82);
      context.fillStyle = '#cbd5e1';
      context.font = '400 27px Cairo, sans-serif';
      const translatedDetail = window.edumediaI18n?.translateText(point.detail) || point.detail;
      drawWrappedText(context, translatedDetail, x + width - 145, y + 132, 540, 38);
      context.restore();
    });

    context.fillStyle = 'rgba(255,255,255,.12)';
    roundedRectangle(context, 120, 995, canvas.width - 240, 18, 9);
    context.fill();
    context.fillStyle = '#F97316';
    roundedRectangle(context, 120, 995, (canvas.width - 240) * progress, 18, 9);
    context.fill();

    context.fillStyle = '#F1F5F9';
    context.font = '700 26px Cairo, sans-serif';
    context.textAlign = 'left';
    context.fillText(`${Math.round(progress * 100)}%`, 120, 1040);

    context.fillStyle = '#F97316';
    context.beginPath();
    context.arc(120 + progress * (canvas.width - 240), 935, 22, 0, Math.PI * 2);
    context.fill();

    if (progress < 1) {
      animationFrame = requestAnimationFrame(draw);
    } else {
      status.textContent = 'انتهى الفيديو المولد.';
      window.edumedia?.markLessonComplete(lessonNumber, 'video');
      animationFrame = null;
    }
  }
  animationFrame = requestAnimationFrame(draw);
}

document.querySelectorAll('[data-action]').forEach(button => {
  button.onclick = () => {
    const action = button.dataset.action;
    if (action === 'stop') {
      stopMedia();
      return;
    }
    const lessonNumber = Number(button.dataset.lesson);
    stopMedia();
    if (action === 'audio') speakLesson(lessonNumber);
    if (action === 'video') animateLesson(lessonNumber);
  };
});

document.querySelectorAll('.media-card').forEach(card => {
  const lessonNumber = Number(card.id.replace('lesson-', ''));
  if (window.edumedia?.isLessonUnlocked(lessonNumber)) return;
  card.querySelectorAll('[data-action="audio"],[data-action="video"]').forEach(button => {
    button.disabled = true;
  });
  const status = card.querySelector('.media-status');
  status.textContent = 'مقفل — أكمل الدرس السابق كاملًا: قراءة وصوتًا وفيديوًا.';
});

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
