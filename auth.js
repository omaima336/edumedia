(function () {
  const databaseName = 'edumedia-auth';
  const databaseVersion = 1;
  const sessionIdKey = 'edumedia-current-user-id';
  const sessionAgeKey = 'edumedia-current-user-age';
  const sessionNameKey = 'edumedia-current-user-name';

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('متصفحك لا يدعم قاعدة البيانات المحلية.'));
        return;
      }
      const request = indexedDB.open(databaseName, databaseVersion);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains('users')) {
          const store = database.createObjectStore('users', { keyPath: 'id', autoIncrement: true });
          store.createIndex('identity', ['firstName', 'lastName', 'age'], { unique: true });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر فتح قاعدة البيانات.'));
    });
  }

  async function hashPassword(password) {
    if (window.crypto?.subtle) {
      const encoded = new TextEncoder().encode(password);
      const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('');
    }
    let hash = 0;
    for (let index = 0; index < password.length; index += 1) {
      hash = ((hash << 5) - hash) + password.charCodeAt(index);
      hash |= 0;
    }
    return `fallback-${Math.abs(hash)}`;
  }

  function transactionRequest(database, mode, action) {
    return new Promise((resolve, reject) => {
      const transaction = database.transaction('users', mode);
      const store = transaction.objectStore('users');
      const request = action(store);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر تنفيذ العملية.'));
    });
  }

  function normalizeName(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  function validateAccount(account) {
    const firstName = normalizeName(account.firstName);
    const lastName = normalizeName(account.lastName);
    const age = Number(account.age);
    const password = String(account.password || '');
    if (!firstName || !lastName) throw new Error('اكتب الاسم واللقب.');
    if (!Number.isInteger(age) || age < 6 || age > 120) throw new Error('العمر يجب أن يكون من 6 إلى 120 سنة.');
    if (password.length < 4) throw new Error('كلمة المرور يجب أن تحتوي على 4 أحرف على الأقل.');
    return { firstName, lastName, age, password };
  }

  function saveSession(user) {
    localStorage.setItem(sessionIdKey, String(user.id));
    localStorage.setItem(sessionAgeKey, String(user.age));
    localStorage.setItem(sessionNameKey, `${user.firstName} ${user.lastName}`);
  }

  async function registerUser(account) {
    const data = validateAccount(account);
    const database = await openDatabase();
    const identity = [data.firstName, data.lastName, data.age];
    const existing = await transactionRequest(database, 'readonly', store =>
      store.index('identity').get(identity)
    );
    if (existing) throw new Error('هذا الحساب موجود بالفعل. سجّل الدخول بدلاً من إنشاء حساب.');

    const passwordHash = await hashPassword(data.password);
    const id = await transactionRequest(database, 'readwrite', store =>
      store.add({
        firstName: data.firstName,
        lastName: data.lastName,
        age: data.age,
        passwordHash,
        createdAt: new Date().toISOString()
      })
    );
    const user = { id, firstName: data.firstName, lastName: data.lastName, age: data.age };
    saveSession(user);
    return user;
  }

  async function loginUser(account) {
    const data = validateAccount(account);
    const database = await openDatabase();
    const user = await transactionRequest(database, 'readonly', store =>
      store.index('identity').get([data.firstName, data.lastName, data.age])
    );
    if (!user) throw new Error('الحساب غير موجود. تحقق من الاسم واللقب والعمر.');
    const passwordHash = await hashPassword(data.password);
    if (passwordHash !== user.passwordHash) throw new Error('كلمة المرور غير صحيحة.');
    const sessionUser = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      age: user.age
    };
    saveSession(sessionUser);
    return sessionUser;
  }

  async function getCurrentUser() {
    const id = Number(localStorage.getItem(sessionIdKey));
    if (!id) return null;
    const database = await openDatabase();
    const user = await transactionRequest(database, 'readonly', store => store.get(id));
    if (!user) {
      logoutUser();
      return null;
    }
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      age: user.age
    };
  }

  function logoutUser() {
    localStorage.removeItem(sessionIdKey);
    localStorage.removeItem(sessionAgeKey);
    localStorage.removeItem(sessionNameKey);
  }

  function getAgeLevel(age) {
    const number = Number(age);
    if (number >= 6 && number <= 10) return 'simple';
    if (number >= 11 && number <= 14) return 'medium';
    return 'advanced';
  }

  window.edumediaAuth = {
    registerUser,
    loginUser,
    getCurrentUser,
    logoutUser,
    getAgeLevel
  };
  window.edumediaAuthReady = Promise.resolve();
})();
