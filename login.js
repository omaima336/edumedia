const form = document.getElementById('auth-form');
const registerTab = document.getElementById('register-tab');
const loginTab = document.getElementById('login-tab');
const submitButton = document.getElementById('auth-submit');
const message = document.getElementById('auth-message');
const profile = document.getElementById('auth-profile');
let authMode = 'register';

function setMode(mode) {
  authMode = mode;
  registerTab.classList.toggle('active', mode === 'register');
  loginTab.classList.toggle('active', mode === 'login');
  submitButton.textContent = mode === 'register' ? 'إنشاء الحساب' : 'تسجيل الدخول';
  message.textContent = '';
}

function showProfile(user) {
  form.hidden = true;
  document.querySelector('.auth-tabs').hidden = true;
  profile.classList.add('show');
  document.getElementById('profile-name').textContent = `${user.firstName} ${user.lastName}`;
  document.getElementById('profile-age').textContent = `العمر: ${user.age} سنة`;
  const level = window.edumediaAuth.getAgeLevel(user.age);
  const levelNames = { simple: 'أسلوب بسيط', medium: 'أسلوب متوسط', advanced: 'أسلوب متقدم' };
  document.getElementById('profile-level').textContent = `أسلوب الدروس: ${levelNames[level]}`;
}

registerTab.onclick = () => setMode('register');
loginTab.onclick = () => setMode('login');
form.onsubmit = async event => {
  event.preventDefault();
  message.textContent = '';
  const account = {
    firstName: document.getElementById('first-name').value,
    lastName: document.getElementById('last-name').value,
    age: document.getElementById('age').value,
    password: document.getElementById('password').value
  };
  submitButton.disabled = true;
  try {
    const user = authMode === 'register'
      ? await window.edumediaAuth.registerUser(account)
      : await window.edumediaAuth.loginUser(account);
    showProfile(user);
  } catch (error) {
    message.textContent = error.message || 'تعذر تنفيذ العملية.';
  } finally {
    submitButton.disabled = false;
  }
};

document.getElementById('logout-button').onclick = () => {
  window.edumediaAuth.logoutUser();
  location.reload();
};

window.edumediaAuth.getCurrentUser().then(user => {
  if (user) showProfile(user);
});
