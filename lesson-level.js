(function () {
  const age = Number(localStorage.getItem('edumedia-current-user-age'));
  const level = age >= 6 && age <= 10
    ? 'simple'
    : age >= 11 && age <= 14
      ? 'medium'
      : age >= 15
        ? 'advanced'
        : 'medium';

  const levelNames = {
    simple: 'أسلوب بسيط للأعمار من 6 إلى 10',
    medium: 'أسلوب متوسط للأعمار من 11 إلى 14',
    advanced: 'أسلوب متقدم للأعمار من 15 فما فوق'
  };

  const article = document.querySelector('.lesson');
  if (!article) return;

  const banner = document.createElement('div');
  banner.className = `level-banner level-${level}`;
  banner.textContent = levelNames[level];
  article.prepend(banner);

  if (level === 'simple') {
    article.querySelectorAll('details').forEach(details => {
      details.hidden = true;
    });
    article.classList.add('simple-lesson');
  } else if (level === 'advanced') {
    article.querySelectorAll('details').forEach(details => {
      details.open = true;
    });
    article.classList.add('advanced-lesson');
  }
})();
