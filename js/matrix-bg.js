/*
  Nền mưa ký tự (matrix rain) - khong thu vien, khong build.
  Dung: them <canvas data-matrix-bg></canvas> + CSS duoi roi load file nay.

  CSS can thiet:
    canvas[data-matrix-bg]{position:fixed;inset:0;z-index:-1;width:100%;height:100%}

  Tuy chon qua data-* : data-color, data-font-size, data-fps, data-charset, data-trail
  Hoac goi truc tiep: matrixRain(canvas, { color:'#00ff9c', fps:20 })
*/
(function (global) {
  var DEFAULTS = {
    color: '#00ff9c',
    trail: 'rgba(5,8,6,0.08)',
    fontSize: 16,
    fps: 20,
    charset: '01アイウエオカキクケコサシスセソタチツテト<>/{}[]#$%&*'
  };

  function clean(options) {
    var out = {};
    for (var key in options) {
      var value = options[key];
      if (value !== undefined && value !== null && value !== '') out[key] = value;
    }
    return out;
  }

  function matrixRain(canvas, options) {
    var cfg = Object.assign({}, DEFAULTS, clean(options));
    cfg.fontSize = Number(cfg.fontSize) || DEFAULTS.fontSize;
    cfg.fps = Number(cfg.fps) || DEFAULTS.fps;
    var ctx = canvas.getContext('2d');
    var reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cols = 0;
    var drops = [];
    var timer = null;

    function resize() {
      canvas.width = canvas.clientWidth || global.innerWidth;
      canvas.height = canvas.clientHeight || global.innerHeight;
      cols = Math.ceil(canvas.width / cfg.fontSize);
      drops = [];
      for (var i = 0; i < cols; i++) {
        drops.push(Math.random() * canvas.height / cfg.fontSize);
      }
    }

    function step() {
      ctx.fillStyle = cfg.trail;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = cfg.color;
      ctx.font = cfg.fontSize + 'px monospace';
      for (var i = 0; i < cols; i++) {
        var glyph = cfg.charset[Math.floor(Math.random() * cfg.charset.length)];
        ctx.fillText(glyph, i * cfg.fontSize, drops[i] * cfg.fontSize);
        if (drops[i] * cfg.fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }

    resize();
    global.addEventListener('resize', resize);
    if (reduced) {
      step();
    } else {
      timer = setInterval(step, 1000 / cfg.fps);
    }

    return function stop() {
      if (timer) clearInterval(timer);
      global.removeEventListener('resize', resize);
    };
  }

  global.matrixRain = matrixRain;
  if (typeof module === 'object' && module.exports) module.exports = matrixRain;

  function autoInit() {
    var nodes = document.querySelectorAll('canvas[data-matrix-bg]');
    for (var i = 0; i < nodes.length; i++) {
      var d = nodes[i].dataset;
      matrixRain(nodes[i], {
        color: d.color,
        trail: d.trail,
        fontSize: d.fontSize,
        fps: d.fps,
        charset: d.charset
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
  } else {
    autoInit();
  }
})(typeof window !== 'undefined' ? window : globalThis);
