(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
   * 1. MATRIX RAIN BACKGROUND (matching nen-dong/matrix-bg.js)
   * ========================================================= */
  const rainCanvas = document.getElementById('rain');
  const rainCtx = rainCanvas.getContext('2d');
  const rainChars = '01アイウエオカキクケコサシスセソタチツテト<>/{}[]#$%&*';
  const fontSize = 16;
  let drops = [];

  function resizeRain() {
    rainCanvas.width = window.innerWidth;
    rainCanvas.height = window.innerHeight;
    const cols = Math.ceil(rainCanvas.width / fontSize);
    drops = Array.from({ length: cols }, () => (Math.random() * rainCanvas.height) / fontSize);
  }

  function drawRain() {
    rainCtx.fillStyle = 'rgba(4, 7, 15, 0.08)';
    rainCtx.fillRect(0, 0, rainCanvas.width, rainCanvas.height);

    rainCtx.fillStyle = '#00d4ff';
    rainCtx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const ch = rainChars[Math.floor(Math.random() * rainChars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      rainCtx.fillText(ch, x, y);

      if (y > rainCanvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  resizeRain();
  window.addEventListener('resize', resizeRain);
  if (!prefersReducedMotion) {
    // 20 fps nhưng dừng khi tab bị ẩn để tiết kiệm CPU/pin
    setInterval(() => { if (!document.hidden) drawRain(); }, 50);
  } else {
    drawRain();
  }

  /* =========================================================
   * 2. CYCLING TYPED SUBTITLE UNDER "Secure Learn"
   * ========================================================= */
  const subtitleEl = document.getElementById('typedSubtitle');
  const subtitleMsgs = [
    '// Nền tảng học tập an toàn thông tin',
    '// Xin chào, người dùng mới.',
    '// Hãy tò mò. Hãy có đạo đức.'
  ];
  let msgIdx = 0;
  let charIdx = 0;

  function typeSubtitle() {
    if (prefersReducedMotion) {
      subtitleEl.textContent = subtitleMsgs[0];
      return;
    }
    const current = subtitleMsgs[msgIdx];
    if (charIdx < current.length) {
      subtitleEl.textContent += current[charIdx++];
      setTimeout(typeSubtitle, 70);
    } else {
      setTimeout(() => {
        subtitleEl.textContent = '';
        charIdx = 0;
        msgIdx = (msgIdx + 1) % subtitleMsgs.length;
        typeSubtitle();
      }, 1800);
    }
  }
  typeSubtitle();

  /* =========================================================
   * 3. PIXEL / MATRIX-ASCII HACKER MASK RENDERER (PART 3)
   * ========================================================= */
  const maskCanvas = document.getElementById('maskCanvas');
  const maskCtx = maskCanvas.getContext('2d');
  const maskMap = window.HACKER_MASK_MAP || [];

  if (maskMap.length > 0) {
    const rows = maskMap.length;
    const cols = maskMap[0].length;
    // Pixel cell size: crisp square pixels with subtle cyber glyph overlay
    const cell = 5;
    const pad = 10;
    const width = cols * cell + pad * 2;
    const height = rows * cell + pad * 2;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    maskCanvas.width = width * dpr;
    maskCanvas.height = height * dpr;
    maskCanvas.style.width = `${width}px`;
    maskCanvas.style.height = `${height}px`;
    maskCtx.scale(dpr, dpr);

    // Pre-parse brightness grid (0..15)
    const grid = maskMap.map((row) =>
      Array.from(row, (ch) => parseInt(ch, 16) || 0)
    );

    const glyphRamp = ' .:-=+*#%@01';
    const cyberChars = '01ABCDEF#$%+/\\<>';
    // Assign each cell a stable seed character that occasionally flickers
    const cellChars = grid.map((row) =>
      row.map((val) => {
        if (val <= 1) return '';
        const idx = Math.min(glyphRamp.length - 1, Math.floor((val / 15) * glyphRamp.length));
        return val >= 10
          ? cyberChars[Math.floor(Math.random() * cyberChars.length)]
          : glyphRamp[idx];
      })
    );

    let scanRow = 0;
    let mousePos = { x: -999, y: -999 };
    let frame = 0;

    maskCanvas.addEventListener('mousemove', (e) => {
      const rect = maskCanvas.getBoundingClientRect();
      mousePos.x = ((e.clientX - rect.left) / rect.width) * width;
      mousePos.y = ((e.clientY - rect.top) / rect.height) * height;
    });

    maskCanvas.addEventListener('mouseleave', () => {
      mousePos.x = -999;
      mousePos.y = -999;
    });

    function renderMask() {
      maskCtx.clearRect(0, 0, width, height);

      // Subtle horizontal scanline beam sweeping down the mask
      scanRow = (scanRow + 0.45) % (rows + 24);
      frame++;

      maskCtx.font = `bold ${cell + 1}px Consolas, "Courier New", monospace`;
      maskCtx.textAlign = 'center';
      maskCtx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const y = pad + r * cell;
        const distToScan = Math.abs(r - scanRow);
        const scanBoost = distToScan < 3.5 ? (1 - distToScan / 3.5) * 0.35 : 0;

        for (let c = 0; c < cols; c++) {
          const v = grid[r][c];
          if (v <= 1) continue;

          const x = pad + c * cell;
          const norm = v / 15; // 0.13 .. 1.0

          // Subtle mouse proximity highlight
          const dx = x - mousePos.x;
          const dy = y - mousePos.y;
          const distSq = dx * dx + dy * dy;
          const hoverBoost = distSq < 2500 ? (1 - Math.sqrt(distSq) / 50) * 0.4 : 0;

          const intensity = Math.min(1, norm + scanBoost + hoverBoost);

          // Draw pixel block (gives crisp pixel-art silhouette)
          const blockAlpha = (0.14 + intensity * 0.62).toFixed(3);
          maskCtx.fillStyle = `rgba(0, 212, 255, ${blockAlpha})`;
          maskCtx.fillRect(x, y, cell - 1, cell - 1);

          // Overlay crisp micro-glyph on brighter pixels (echoing the typography mask)
          if (v >= 5) {
            if (!prefersReducedMotion && frame % 4 === 0 && Math.random() < 0.015) {
              cellChars[r][c] = cyberChars[Math.floor(Math.random() * cyberChars.length)];
            }
            const charAlpha = Math.min(1, 0.35 + intensity * 0.65).toFixed(3);
            maskCtx.fillStyle =
              intensity > 0.88
                ? `rgba(210, 240, 255, ${charAlpha})`
                : `rgba(0, 212, 255, ${charAlpha})`;
            maskCtx.fillText(cellChars[r][c], x + cell * 0.5, y + cell * 0.52);
          }
        }
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(renderMask);
      }
    }

    renderMask();
  }

  /* =========================================================
   * 4. LOGIN / REGISTER / GUEST INTERACTIVE BEHAVIOR
   * ========================================================= */
  const authForm = document.getElementById('authForm');
  const studentIdInput = document.getElementById('studentId');
  const passwordInput = document.getElementById('password');
  const togglePwdBtn = document.getElementById('togglePwd');
  const btnRegister = document.getElementById('btnRegister');
  const btnGuest = document.getElementById('btnGuest');
  const termStatus = document.getElementById('termStatus');
  const statusText = document.getElementById('statusText');

  function setStatus(message, type = '') {
    termStatus.classList.remove('is-error', 'is-success');
    if (type) termStatus.classList.add(type);
    statusText.textContent = message;
  }

  // Giữ query ?next=... khi chuyển qua lại giữa login/register (đích đăng nhập từ trang được bảo vệ)
  function gotoWithNext(target) {
    location.href = target + location.search;
  }

  if (togglePwdBtn && passwordInput) togglePwdBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePwdBtn.textContent = isHidden ? 'ẨN' : 'HIỆN';
    passwordInput.focus();
  });

  if (btnGuest) {
    btnGuest.addEventListener('click', () => {
      setStatus('đang khởi tạo phiên truy cập [ KHÁCH ]...', 'is-success');
      setTimeout(() => { location.href = '../explore.html'; }, 400);
    });
  }

  // Khi login.js / register.js phụ trách xác thực qua js/api.js, bỏ qua submit giả lập cũ
  if (!authForm || authForm.dataset.authMode) {
    return;
  }

  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const mssv = studentIdInput.value.trim();
    const pwd = passwordInput.value;

    if (!mssv) {
      setStatus('lỗi: vui lòng nhập mã số sinh viên', 'is-error');
      studentIdInput.focus();
      return;
    }
    if (!pwd) {
      setStatus('lỗi: vui lòng nhập mật khẩu', 'is-error');
      passwordInput.focus();
      return;
    }
    if (!/^[\w.@-]{1,20}$/.test(mssv)) {
      setStatus('lỗi: MSSV chỉ gồm chữ, số và . @ _ - (tối đa 20 ký tự)', 'is-error');
      studentIdInput.focus();
      return;
    }

    setStatus(`đang xác thực MSSV ${mssv}...`);
    setTimeout(() => {
      if (window.SL) {
        if (!window.SL.login(mssv)) {
          setStatus('lỗi: trình duyệt không cho lưu phiên (localStorage bị chặn)', 'is-error');
          return;
        }
        setStatus(`truy cập hợp lệ // chào mừng ${mssv}`, 'is-success');
        setTimeout(() => { location.href = window.SL.nextAfterAuth(); }, 400);
      } else {
        setStatus(`truy cập hợp lệ // chào mừng ${mssv}`, 'is-success');
      }
    }, 650);
  });

  btnRegister.addEventListener('click', () => {
    // Trên trang đăng kí, nút này là nút submit: để form tự xử lý
    if (btnRegister.type === 'submit') return;
    const mssv = studentIdInput.value.trim();
    if (mssv) {
      setStatus(`chuyển sang đăng kí tài khoản cho MSSV ${mssv}...`, 'is-success');
    } else {
      setStatus('mở phiên đăng kí tài khoản sinh viên mới...', 'is-success');
      studentIdInput.focus();
    }
  });


  btnGuest.addEventListener('click', () => {
    setStatus('đang khởi tạo phiên truy cập [ KHÁCH ]...', 'is-success');
    setTimeout(() => { location.href = '../explore.html'; }, 400);
  });
})();
