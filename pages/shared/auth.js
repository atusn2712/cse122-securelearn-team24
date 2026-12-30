/* SecureLearn — phiên đăng nhập giả lập (chỉ lưu trong localStorage của trình duyệt).
   Lưu ý: guard chỉ phía client, ai cũng có thể sửa sl_session bằng DevTools;
   không thay thế xác thực thật khi nối backend. */
(function () {
  'use strict';

  var KEY = 'sl_session';

  function readSession() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      return data && typeof data.mssv === 'string' && data.mssv ? data : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(mssv) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ mssv: String(mssv), at: Date.now() }));
      return true;
    } catch (e) {
      // Safari private/chặn storage: báo caller để khỏi chuyển trang rồi bị guard đẩy về login
      return false;
    }
  }

  function clearSession() {
    try { localStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ }
  }

  // Chỉ chấp nhận đường dẫn nội bộ cùng origin để tránh điều hướng ra ngoài qua ?next=
  function resolveNext(raw) {
    if (!raw) return null;
    var value = String(raw).trim();
    if (!value || /^[a-z][a-z0-9+.-]*:/i.test(value) || value.indexOf('//') === 0) return null;
    // Link ở index.html ghi theo gốc site (pages/...), còn trang login nằm trong pages/shared/
    if (value.indexOf('pages/') === 0) value = '../' + value.slice('pages/'.length);
    var url;
    try { url = new URL(value, location.href); } catch (e) { return null; }
    if (url.origin !== location.origin) return null;
    return url.href;
  }

  function nextAfterAuth() {
    var params = new URLSearchParams(location.search);
    return resolveNext(params.get('next')) || new URL('../explore.html', location.href).href;
  }

  window.SL = {
    session: readSession,
    login: saveSession,
    logout: clearSession,
    resolveNext: resolveNext,
    nextAfterAuth: nextAfterAuth
  };

  var script = document.currentScript;

  // Trang có data-require-auth: chưa đăng nhập thì quay về trang đăng nhập
  if (script && script.hasAttribute('data-require-auth') && !readSession()) {
    var loginUrl = new URL('login.html', script.src);
    loginUrl.searchParams.set('next', location.pathname + location.search);
    location.replace(loginUrl.href);
    return;
  }

  // Thanh trên cùng của trang Khách: hiển thị đúng vai trò đang xem
  function renderTopbarSession(session) {
    var topbar = document.querySelector('.topbar');
    if (!topbar || topbar.querySelector('[data-session]')) return;

    var box = document.createElement('div');
    box.className = 'session-chip';
    box.setAttribute('data-session', '');

    if (session) {
      var who = document.createElement('span');
      who.textContent = 'Sinh viên: ' + session.mssv;
      box.appendChild(who);

      var go = document.createElement('a');
      go.href = new URL('../student/student-dashboard.html', script.src).href;
      go.textContent = 'Vào học';
      box.appendChild(go);

      var out = document.createElement('a');
      out.href = new URL('../../index.html', script.src).href;
      out.textContent = 'Đăng xuất';
      out.addEventListener('click', function (e) {
        e.preventDefault();
        clearSession();
        location.href = new URL('../../index.html', script.src).href;
      });
      box.appendChild(out);
    } else {
      var login = document.createElement('a');
      login.href = new URL('../shared/login.html', script.src).href;
      login.textContent = 'Đăng nhập';
      box.appendChild(login);
    }

    topbar.appendChild(box);
  }

  function enhance() {
    var session = readSession();
    renderTopbarSession(session);
    if (!session) return;

    var info = document.querySelector('.auth-info');
    if (info) info.textContent = 'Vai trò: Sinh viên · Tài khoản: ' + session.mssv;

    var nav = document.querySelector('.nav-menu');
    if (nav && !nav.querySelector('[data-logout]')) {
      var link = document.createElement('a');
      link.className = 'nav-link';
      link.href = new URL('../../index.html', script.src).href;
      link.setAttribute('data-logout', '');
      link.textContent = 'Đăng xuất';
      link.addEventListener('click', function (e) {
        e.preventDefault();
        clearSession();
        location.href = new URL('../../index.html', script.src).href;
      });
      nav.appendChild(link);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhance);
  } else {
    enhance();
  }
})();
