const progressStorageKey = 'edumedia-progress';
const quizStorageKey = 'edumedia-quiz-results';

function getCurrentUserId() {
  return localStorage.getItem('edumedia-current-user-id') || 'guest';
}

function getProgressStorageKey() {
  return `${progressStorageKey}-${getCurrentUserId()}`;
}

function getQuizStorageKey() {
  return `${quizStorageKey}-${getCurrentUserId()}`;
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`تعذر قراءة بيانات ${key}`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`تعذر حفظ بيانات ${key}`, error);
    return false;
  }
}

function getLessonProgress(lessonNumber) {
  const progress = readStorage(getProgressStorageKey(), { lessons: {} }) || {};
  const lessons = progress.lessons || {};
  return lessons[String(lessonNumber)] || { text: false, audio: false, video: false };
}

function markLessonComplete(lessonNumber, part) {
  const progress = readStorage(getProgressStorageKey(), { lessons: {} }) || {};
  progress.lessons = progress.lessons || {};
  progress.lessons[String(lessonNumber)] = {
    ...getLessonProgress(lessonNumber),
    [part]: true
  };
  return writeStorage(getProgressStorageKey(), progress);
}

function isLessonComplete(lessonNumber) {
  const progress = getLessonProgress(lessonNumber);
  return Boolean(progress.text && progress.audio && progress.video);
}

function isLessonUnlocked(lessonNumber) {
  const number = Number(lessonNumber);
  return number === 1 || (number > 1 && isLessonComplete(number - 1));
}

function getQuizResults() {
  const results = readStorage(getQuizStorageKey(), { lessons: {}, general: null }) || {};
  return {
    lessons: results.lessons || {},
    general: results.general || null
  };
}

function saveQuizResult(lessonNumber, score, total) {
  const results = getQuizResults();
  results.lessons = results.lessons || {};
  results.lessons[String(lessonNumber)] = {
    score,
    total,
    percent: Math.round((score / total) * 100),
    date: new Date().toISOString()
  };
  return writeStorage(getQuizStorageKey(), results);
}

function saveGeneralResult(score, total) {
  const results = getQuizResults();
  results.general = {
    score,
    total,
    percent: Math.round((score / total) * 100),
    date: new Date().toISOString()
  };
  return writeStorage(getQuizStorageKey(), results);
}

window.edumedia = {
  getLessonProgress,
  markLessonComplete,
  isLessonComplete,
  isLessonUnlocked,
  getQuizResults,
  saveQuizResult,
  saveGeneralResult
};

// زر الصوت — يستخدم Web Audio حتى إذا لم توجد ملفات صوتية داخل المشروع
const bg = document.getElementById('bg');
const btn = document.getElementById('soundBtn');
let ambientContext = null;
let ambientGain = null;
let ambientNodes = [];

function stopAmbientSound() {
  if (!ambientContext || !ambientGain) return;
  const now = ambientContext.currentTime;
  ambientGain.gain.cancelScheduledValues(now);
  ambientGain.gain.setValueAtTime(ambientGain.gain.value, now);
  ambientGain.gain.exponentialRampToValueAtTime(0.001, now + .18);
  ambientNodes.forEach(node => {
    try { node.stop(now + .2); } catch (error) { console.error('تعذر إيقاف الصوت', error); }
  });
  ambientNodes = [];
  ambientGain = null;
}

function startAmbientSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    if (btn) btn.textContent = '⚠️';
    console.error('متصفحك لا يدعم Web Audio.');
    return;
  }
  ambientContext = ambientContext || new AudioContextClass();
  ambientContext.resume().then(() => {
    ambientGain = ambientContext.createGain();
    ambientGain.gain.setValueAtTime(0.001, ambientContext.currentTime);
    ambientGain.gain.exponentialRampToValueAtTime(.035, ambientContext.currentTime + .25);
    ambientGain.connect(ambientContext.destination);
    [110, 165, 220].forEach((frequency, index) => {
      const oscillator = ambientContext.createOscillator();
      const nodeGain = ambientContext.createGain();
      oscillator.type = index === 0 ? 'sine' : 'triangle';
      oscillator.frequency.value = frequency;
      nodeGain.gain.value = index === 0 ? .55 : .18;
      oscillator.connect(nodeGain);
      nodeGain.connect(ambientGain);
      oscillator.start();
      ambientNodes.push(oscillator);
    });
  }).catch(error => {
    console.error('تعذر تشغيل الصوت', error);
    if (btn) btn.textContent = '⚠️';
  });
}

if (btn) {
  btn.onclick = () => {
    if (ambientGain) {
      stopAmbientSound();
      btn.textContent = '🔇';
      btn.setAttribute('aria-pressed', 'false');
    } else {
      startAmbientSound();
      btn.textContent = '🔊';
      btn.setAttribute('aria-pressed', 'true');
    }
  };
  btn.setAttribute('aria-pressed', 'false');
}
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

function loadScript(src) {
  if (document.querySelector(`script[src="${src}"]`)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`تعذر تحميل ${src}`));
    document.body.appendChild(script);
  });
}

loadScript('i18n.js').catch(error => console.error(error.message));

async function initializeAccountLink() {
  try {
    await loadScript('auth.js');
    const user = await window.edumediaAuth.getCurrentUser();
    const nav = document.querySelector('header nav');
    if (!nav) return;
    const existing = nav.querySelector('[data-account-link]');
    if (existing) existing.remove();
    const link = document.createElement('a');
    link.dataset.accountLink = 'true';
    link.href = 'login.html';
    link.textContent = user ? `حسابي: ${user.firstName}` : 'تسجيل الدخول';
    nav.appendChild(link);
  } catch (error) {
    console.error('تعذر تحميل حساب المتعلّم', error);
  }
}
initializeAccountLink();

const lessonMatch = page.match(/^lesson-(\d)\.html$/);
const lessonNavigation = document.querySelector('.lesson-navigation');
if (lessonMatch && lessonNavigation) {
  loadScript('lesson-level.js').catch(error => console.error(error.message));
  const lessonNumber = Number(lessonMatch[1]);
  if (lessonNumber > 1 && !isLessonUnlocked(lessonNumber)) {
    location.replace(`learn.html?locked=${lessonNumber}`);
  }

  const progress = getLessonProgress(lessonNumber);
  const readingButton = document.createElement('button');
  readingButton.type = 'button';
  readingButton.className = 'btn';
  readingButton.textContent = progress.text ? 'تمت القراءة ✓' : 'أكملت القراءة';
  readingButton.disabled = progress.text;
  readingButton.onclick = () => {
    if (!markLessonComplete(lessonNumber, 'text')) {
      progressStatus.textContent = 'تعذر حفظ تقدم القراءة. تحقق من إعدادات المتصفح.';
      return;
    }
    readingButton.textContent = 'تمت القراءة ✓';
    readingButton.disabled = true;
    updateProgressStatus();
  };
  lessonNavigation.appendChild(readingButton);

  const progressStatus = document.createElement('div');
  progressStatus.className = 'lesson-progress-status';
  lessonNavigation.appendChild(progressStatus);

  function updateProgressStatus() {
    const current = getLessonProgress(lessonNumber);
    progressStatus.textContent = `القراءة: ${current.text ? '✓' : '—'} | الصوت: ${current.audio ? '✓' : '—'} | الفيديو: ${current.video ? '✓' : '—'}`;
    const nextLink = lessonNavigation.querySelector(`a[href="lesson-${lessonNumber + 1}.html"]`);
    if (nextLink) {
      const complete = current.text && current.audio && current.video;
      nextLink.href = complete ? `lesson-${lessonNumber + 1}.html` : `learn.html?locked=${lessonNumber + 1}`;
      nextLink.textContent = complete ? 'الدرس التالي' : 'أكمل القراءة والصوت والفيديو';
      nextLink.classList.toggle('locked', !complete);
      nextLink.setAttribute('aria-disabled', String(!complete));
    }
  }
  updateProgressStatus();

  const experimentLink = document.createElement('a');
  experimentLink.className = 'btn';
  experimentLink.href = `lab.html#experiment-${lessonMatch[1]}`;
  experimentLink.textContent = 'جرّب في المختبر';
  lessonNavigation.appendChild(experimentLink);
  const mediaLink = document.createElement('a');
  mediaLink.className = 'btn';
  mediaLink.href = `media.html#lesson-${lessonMatch[1]}`;
  mediaLink.textContent = 'شاهد واستمع للدرس';
  lessonNavigation.appendChild(mediaLink);
  const quizLink = document.createElement('a');
  quizLink.className = 'btn';
  quizLink.href = `quiz.html?lesson=${lessonMatch[1]}`;
  quizLink.textContent = 'اختبر هذا الدرس';
  lessonNavigation.appendChild(quizLink);
  lessonNavigation.style.flexWrap = 'wrap';
}

if (page === 'learn.html') {
  const locked = new URLSearchParams(location.search).get('locked');
  if (locked) {
    const message = document.createElement('div');
    message.className = 'progress-message';
    message.textContent = `لا يمكنك الانتقال إلى الدرس ${locked} قبل إكمال الدرس السابق كاملًا: قراءة وصوتًا وفيديوًا.`;
    document.querySelector('main')?.prepend(message);
  }

  document.querySelectorAll('.lesson-link').forEach(link => {
    const match = link.getAttribute('href').match(/^lesson-(\d)\.html$/);
    if (!match) return;
    const number = Number(match[1]);
    const progress = getLessonProgress(number);
    const completedParts = [progress.text, progress.audio, progress.video].filter(Boolean).length;
    const badge = document.createElement('span');
    badge.className = 'lesson-progress-badge';

    if (!isLessonUnlocked(number)) {
      link.href = `learn.html?locked=${number}`;
      link.classList.add('locked');
      link.setAttribute('aria-disabled', 'true');
      badge.textContent = 'مقفل — أكمل الدرس السابق';
    } else if (isLessonComplete(number)) {
      badge.textContent = 'مكتمل ✓';
    } else {
      badge.textContent = `التقدم: ${completedParts}/3`;
    }
    link.appendChild(badge);
  });
}
