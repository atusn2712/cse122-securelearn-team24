import { api, ApiError } from '../../js/api.js';

const form = document.getElementById('authForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailWrap = document.getElementById('emailWrap');
const passwordWrap = document.getElementById('passwordWrap');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const btnLogin = document.getElementById('btnLogin');
const termStatus = document.getElementById('termStatus');
const statusText = document.getElementById('statusText');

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
  setFieldError(emailWrap, emailError, '');
  setFieldError(passwordWrap, passwordError, '');
}

async function fetchUsers() {
  try {
    const list = await api.list('users');
    if (Array.isArray(list)) return list;
  } catch (err) {
    if (!(err instanceof ApiError) || (err.status !== 0 && err.status !== 404)) {
      throw err;
    }
  }
  const res = await fetch('../../db.json', { cache: 'no-store' });
  if (!res.ok) {
    throw new ApiError(res.status, 'Không tải được danh sách tài khoản.');
  }
  const db = await res.json();
  return Array.isArray(db.users) ? db.users : [];
}

function setLoading(isLoading) {
  if (!btnLogin) return;
  btnLogin.disabled = isLoading;
  btnLogin.textContent = isLoading ? '[ ĐANG XÁC THỰC... ]' : '[ ĐĂNG NHẬP ]';
}

if (emailInput) {
  emailInput.addEventListener('input', () => setFieldError(emailWrap, emailError, ''));
}
if (passwordInput) {
  passwordInput.addEventListener('input', () => setFieldError(passwordWrap, passwordError, ''));
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const email = (emailInput?.value || '').trim().toLowerCase();
    const password = passwordInput?.value || '';

    if (!email) {
      setFieldError(emailWrap, emailError, 'Vui lòng nhập email tài khoản.');
      setStatus('lỗi: thiếu email đăng nhập', 'is-error');
      emailInput?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(emailWrap, emailError, 'Định dạng email không hợp lệ.');
      setStatus('lỗi: email không đúng định dạng', 'is-error');
      emailInput?.focus();
      return;
    }
    if (!password) {
      setFieldError(passwordWrap, passwordError, 'Vui lòng nhập mật khẩu.');
      setStatus('lỗi: thiếu mật khẩu', 'is-error');
      passwordInput?.focus();
      return;
    }

    setLoading(true);
    setStatus(`đang đối chiếu tài khoản ${email}...`);

    try {
      const users = await fetchUsers();
      const matched = users.find(
        (u) => typeof u.email === 'string' && u.email.trim().toLowerCase() === email
      );

      if (!matched || matched.password !== password) {
        setFieldError(passwordWrap, passwordError, 'Email hoặc mật khẩu không chính xác.');
        setStatus('lỗi: sai email hoặc mật khẩu — không tạo phiên', 'is-error');
        passwordInput?.focus();
        return;
      }

      if (matched.status !== 'active') {
        setFieldError(emailWrap, emailError, 'Tài khoản đã bị vô hiệu hóa. Vui lòng liên hệ quản trị viên.');
        setStatus('bị chặn: tài khoản đang ở trạng thái vô hiệu hóa', 'is-error');
        return;
      }

      if (!window.SL || !window.SL.login(matched)) {
        setStatus('lỗi: trình duyệt không cho lưu phiên (localStorage bị chặn)', 'is-error');
        return;
      }

      setStatus(`đăng nhập thành công // chào mừng ${matched.name}`, 'is-success');
      const target = window.SL.nextAfterAuth();
      setTimeout(() => {
        location.href = target;
      }, 350);
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Không thể kết nối máy chủ xác thực.';
      setStatus(`lỗi kết nối: ${msg} — vui lòng thử lại`, 'is-error');
    } finally {
      setLoading(false);
    }
  });
}
