const results = window.edumedia?.getQuizResults() || { lessons: {}, general: null };
const lessonResults = Object.keys(results.lessons || {}).filter(number =>
  Number(number) >= 1 && Number(number) <= 8
);
const completedCount = lessonResults.length;
const average = completedCount
  ? Math.round(lessonResults.reduce((sum, number) => sum + results.lessons[number].percent, 0) / completedCount)
  : 0;
const eligible = completedCount === 8 && average >= 50;

const lockSection = document.getElementById('certificate-lock');
const controls = document.getElementById('certificate-controls');
const preview = document.getElementById('certificate-preview');
const nameInput = document.getElementById('certificate-name-input');
const nameDisplay = document.getElementById('certificate-name-display');
const averageDisplay = document.getElementById('certificate-average');
const lessonsDisplay = document.getElementById('certificate-lessons');
const dateDisplay = document.getElementById('certificate-date');
const status = document.getElementById('certificate-status');

if (!eligible) {
  lockSection.hidden = false;
  controls.hidden = true;
  preview.hidden = true;
  document.getElementById('certificate-lock-message').textContent =
    `أكملت ${completedCount} من 8 اختبارات بمعدل ${average}%. يجب إكمال جميع الاختبارات بمعدل 50% على الأقل.`;
} else {
  lockSection.hidden = true;
  controls.hidden = false;
  preview.hidden = false;
  averageDisplay.textContent = `${average}%`;
  lessonsDisplay.textContent = `أكملت 8 دروس — المعدل العام ${average}%.`;
  dateDisplay.textContent = new Intl.DateTimeFormat('ar-DZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date());

  try {
    nameInput.value = localStorage.getItem('edumedia-certificate-name') || '';
  } catch (error) {
    console.error('تعذر قراءة اسم الشهادة', error);
  }
  nameDisplay.textContent = nameInput.value.trim() || 'اسم المتعلّم';
}

nameInput.addEventListener('input', () => {
  nameDisplay.textContent = nameInput.value.trim() || 'اسم المتعلّم';
});

document.getElementById('print-certificate').onclick = () => {
  const name = nameInput.value.trim();
  if (!name) {
    status.textContent = 'اكتب اسم المتعلّم قبل الطباعة.';
    nameInput.focus();
    return;
  }
  try {
    localStorage.setItem('edumedia-certificate-name', name);
  } catch (error) {
    console.error('تعذر حفظ اسم الشهادة', error);
  }
  status.textContent = '';
  window.print();
};
