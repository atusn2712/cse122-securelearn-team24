import { api, ApiError } from '../../js/api.js';

const DEFAULT_POLICY = {
  name: 'Chính sách mẫu',
  minLength: 12,
  requireUpper: true,
  requireDigit: true,
  requireSpecial: true,
  status: 'active',
};

const form = document.getElementById('authForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const roleSelect = document.getElementById('role');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');

const fullNameWrap = document.getElementById('fullNameWrap');
const emailWrap = document.getElementById('emailWrap');
const passwordWrap = document.getElementById('passwordWrap');
const confirmWrap = document.getElementById('confirmPasswordWrap');

const fullNameError = document.getElementById('fullNameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmPasswordError');

const policyTitle = document.getElementById('policyTitle');
const policyList = document.getElementById('policyList');
const btnRegister = document.getElementById('btnRegister');
const termStatus = document.getElementById('termStatus');
const statusText = document.getElementById('statusText');

let activePolicy = { ...DEFAULT_POLICY };

function setStatus(message, type = '') {
  if (!termStatus || !statusText) return;
  termStatus.classList.remove('is-error', 'is-success');
  if (type) termStatus.classList.add(type);
  statusText.textContent = message;
}

function setFieldError(wrapEl, errEl, message) {
  if (wrapEl) wrapEl.classList.toggle('is-invalid', Boolean(message));
  if (errEl) {
    errEl.textContent = message || '';
    errEl.classList.toggle('is-visible', Boolean(message));
  }
}

function clearErrors() {
  setFieldError(fullNameWrap, fullNameError, '');
  setFieldError(emailWrap, emailError, '');
  setFieldError(passwordWrap, passwordError, '');
  setFieldError(confirmWrap, confirmError, '');
}

async function fetchCollection(resource) {
  try {
    const list = await api.list(resource);
    if (Array.isArray(list)) return list;
  } catch (err) {
    if (!(err instanceof ApiError) || (err.status !== 0 && err.status !== 404)) {
      throw err;
    }
  }
  const res = await fetch('../../db.json', { cache: 'no-store' });
  if (!res.ok) {
    throw new ApiError(res.status, `Không tải được dữ liệu ${resource}.`);
  }
  const db = await res.json();
  return Array.isArray(db[resource]) ? db[resource] : [];
}

function evaluatePolicy(pwd, policy) {
  const rules = [];
  const minLen = Number(policy.minLength) || 12;
  rules.push({
    key: 'minLength',
    label: `Tối thiểu ${minLen} ký tự`,
    pass: pwd.length >= minLen,
  });
  if (policy.requireUpper) {
    rules.push({
      key: 'requireUpper',
      label: 'Có ít nhất 1 chữ in hoa (A–Z)',
      pass: /[A-Z]/.test(pwd),
    });
  }
  if (policy.requireDigit) {
    rules.push({
      key: 'requireDigit',
      label: 'Có ít nhất 1 chữ số (0–9)',
      pass: /\d/.test(pwd),
    });
  }
  if (policy.requireSpecial) {
    rules.push({
      key: 'requireSpecial',
      label: 'Có ít nhất 1 ký tự đặc biệt (!@#$%...)',
      pass: /[^A-Za-z0-9\s]/.test(pwd),
    });
  }
  return rules;
}

function renderPolicy(pwd = '', showFail = false) {
  if (!policyList) return;
  if (policyTitle) {
    policyTitle.textContent = `Chính sách mật khẩu (${activePolicy.name || 'Mặc định'})`;
  }
  const rules = evaluatePolicy(pwd, activePolicy);
  policyList.innerHTML = '';
  for (const r of rules) {
    const li = document.createElement('li');
    li.className = 'policy-item';
    li.dataset.rule = r.key;
    if (pwd.length > 0 || showFail) {
      li.classList.add(r.pass ? 'is-pass' : 'is-fail');
    }
    const mark = r.pass ? '✓' : (pwd.length > 0 || showFail ? '×' : '•');
    li.textContent = `${mark} ${r.label}`;
    policyList.appendChild(li);
  }
}

async function initPolicy() {
  try {
    const list = await fetchCollection('passwordPolicies');
    const found = list.find((p) => p && p.status === 'active') || list[0];
    if (found) activePolicy = { ...DEFAULT_POLICY, ...found };
  } catch {
    // Giữ chính sách mặc định khớp db.json nếu chưa kết nối được API
  }
  renderPolicy(passwordInput?.value || '', false);
}

function setLoading(isLoading) {
  if (!btnRegister) return;
  btnRegister.disabled = isLoading;
  btnRegister.textContent = isLoading ? '[ ĐANG ĐĂNG KÝ... ]' : '[ ĐĂNG KÝ ]';
}

if (fullNameInput) {
  fullNameInput.addEventListener('input', () => setFieldError(fullNameWrap, fullNameError, ''));
}
if (emailInput) {
  emailInput.addEventListener('input', () => setFieldError(emailWrap, emailError, ''));
}
if (passwordInput) {
  passwordInput.addEventListener('input', () => {
    setFieldError(passwordWrap, passwordError, '');
    renderPolicy(passwordInput.value, false);
  });
}
if (confirmInput) {
  confirmInput.addEventListener('input', () => setFieldError(confirmWrap, confirmError, ''));
}

initPolicy();

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const name = (fullNameInput?.value || '').trim();
    const email = (emailInput?.value || '').trim().toLowerCase();
    const role = roleSelect?.value === 'teacher' ? 'teacher' : 'student';
    const password = passwordInput?.value || '';
    const confirmPassword = confirmInput?.value || '';

    if (!name) {
      setFieldError(fullNameWrap, fullNameError, 'Vui lòng nhập họ và tên.');
      setStatus('lỗi: thiếu họ và tên', 'is-error');
      fullNameInput?.focus();
      return;
    }
    if (!email) {
      setFieldError(emailWrap, emailError, 'Vui lòng nhập email tài khoản.');
      setStatus('lỗi: thiếu email đăng ký', 'is-error');
      emailInput?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(emailWrap, emailError, 'Định dạng email không hợp lệ.');
      setStatus('lỗi: email không đúng định dạng', 'is-error');
      emailInput?.focus();
      return;
    }

    const rules = evaluatePolicy(password, activePolicy);
    const failed = rules.filter((r) => !r.pass);
    renderPolicy(password, true);
    if (failed.length > 0) {
      setFieldError(passwordWrap, passwordError, `Mật khẩu chưa đạt chính sách: ${failed.map((r) => r.label).join(', ')}.`);
      setStatus('lỗi: mật khẩu chưa đạt chính sách bảo mật', 'is-error');
      passwordInput?.focus();
      return;
    }

    if (password !== confirmPassword) {
      setFieldError(confirmWrap, confirmError, 'Mật khẩu xác nhận không khớp.');
      setStatus('lỗi: mật khẩu xác nhận không khớp', 'is-error');
      confirmInput?.focus();
      return;
    }

    setLoading(true);
    setStatus(`đang kiểm tra email ${email} và tạo tài khoản...`);

    try {
      const users = await fetchCollection('users');
      const exists = users.some(
        (u) => typeof u.email === 'string' && u.email.trim().toLowerCase() === email
      );
      if (exists) {
        setFieldError(emailWrap, emailError, 'Email này đã tồn tại trong hệ thống.');
        setStatus('lỗi: email đã được đăng ký — vui lòng chọn email khác', 'is-error');
        emailInput?.focus();
        return;
      }

      const payload = {
        name,
        email,
        password,
        role,
        status: 'active',
        createdAt: new Date().toISOString(),
      };

      await api.create('users', payload);
      setStatus(`đăng ký thành công cho ${email} // chuyển sang đăng nhập...`, 'is-success');
      setTimeout(() => {
        location.href = 'login.html' + location.search;
      }, 650);
    } catch (err) {
      const msg = err instanceof ApiError
        ? `${err.message} (cần chạy json-server để lưu tài khoản mới)`
        : 'Không thể tạo tài khoản lúc này.';
      setStatus(`lỗi: ${msg}`, 'is-error');
    } finally {
      setLoading(false);
    }
  });
}
