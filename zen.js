/* =====================================================================
   МЭШ Дневник — Тема «Сакура» и Интерактивный «Сад Дзен» (v3.9)
   - Падающие лепестки сакуры на фоне темы
   - Полноэкранный Сад Дзен: объёмные узоры граблями/волной по песку, камни с кругами
   - Мягкий процедурный звук ветра и японского колокольчика фурин (Web Audio API)
   - Встроенный таймер фокуса для домашки (15 / 25 / 45 мин)
   ===================================================================== */
(function () {
  // ---- Background Sakura Petals for Theme ----
  function initBackgroundPetals() {
    const host = document.getElementById('sakura-petals');
    if (!host || host.childElementCount > 0) return;
    const count = 22;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'sakura-petal';
      const size = 8 + Math.random() * 9;
      p.style.left = (Math.random() * 100).toFixed(2) + '%';
      p.style.width = size.toFixed(1) + 'px';
      p.style.height = (size * 0.65).toFixed(1) + 'px';
      p.style.animationDuration = (9 + Math.random() * 9).toFixed(2) + 's';
      p.style.animationDelay = (-Math.random() * 16).toFixed(2) + 's';
      p.style.setProperty('--sway', (24 + Math.random() * 44).toFixed(0) + 'px');
      frag.appendChild(p);
    }
    host.appendChild(frag);
  }

  // ---- Zen Garden State ----
  let isOpen = false;
  let activeTool = 'rake'; // 'rake' | 'wide' | 'stone'
  let canvas = null;
  let ctx = null;
  let sandCanvas = null;
  let sandCtx = null;
  let viewW = 360;
  let viewH = 420;
  let dpr = 1;

  let stones = []; // { x, y, rx, ry, rot, shade }
  let gardenPetals = []; // drifting petals inside canvas
  let rafId = 0;

  let isDrawing = false;
  let lastPt = null;
  let smoothAngle = 0;

  // ---- Zen Soundscape (Web Audio API: Soft Wind + Japanese Furin Chimes) ----
  let audioCtx = null;
  let soundOn = false;
  let windSource = null;
  let windGain = null;
  let chimeInterval = null;
  const FURIN_NOTES = [587.33, 659.25, 783.99, 880.0, 987.77, 1174.66, 1318.51];

  function ensureZenAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function ringFurin(triple = false) {
    const ac = ensureZenAudio();
    if (!ac) return;
    const playTone = (delay, freq, peak = 0.085, dur = 2.6) => {
      const t = ac.currentTime + delay;
      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const g = ac.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, t);
      osc2.frequency.setValueAtTime(freq * 2.756, t); // glass bell overtone

      const g2 = ac.createGain();
      g2.gain.setValueAtTime(0.18, t);
      g2.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0004, t + dur);

      osc1.connect(g);
      osc2.connect(g2);
      g2.connect(g);
      g.connect(ac.destination);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + dur + 0.05);
      osc2.stop(t + dur + 0.05);
    };

    if (triple) {
      playTone(0, 587.33, 0.11, 3.0);
      playTone(0.32, 880.0, 0.10, 3.0);
      playTone(0.64, 1174.66, 0.11, 3.4);
    } else {
      const f = FURIN_NOTES[Math.floor(Math.random() * FURIN_NOTES.length)];
      playTone(0, f, 0.075, 2.3);
      if (Math.random() < 0.5) {
        const f2 = FURIN_NOTES[Math.floor(Math.random() * FURIN_NOTES.length)];
        playTone(0.24, f2, 0.045, 2.0);
      }
    }
  }

  function startWindSound() {
    const ac = ensureZenAudio();
    if (!ac) return;
    stopWindSound();

    const len = ac.sampleRate * 4;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.950 * b2 + w * 0.048;
      d[i] = (b0 + b1 + b2) * 0.35;
    }

    const src = ac.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 460;
    filter.Q.value = 0.9;

    const lfo = ac.createOscillator();
    const lfoGain = ac.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, ac.currentTime);
    g.gain.linearRampToValueAtTime(0.08, ac.currentTime + 0.8);

    src.connect(filter);
    filter.connect(g);
    g.connect(ac.destination);
    src.start();

    windSource = { src, lfo };
    windGain = g;

    ringFurin(false);
    chimeInterval = setInterval(() => {
      if (soundOn && isOpen) ringFurin(false);
    }, 9500);
  }

  function stopWindSound() {
    if (chimeInterval) { clearInterval(chimeInterval); chimeInterval = null; }
    if (windSource) {
      try { windSource.src.stop(); } catch {}
      try { windSource.lfo.stop(); } catch {}
      windSource = null;
    }
    windGain = null;
  }

  function updateSoundBtn() {
    const btn = document.getElementById('zen-sound-btn');
    if (!btn) return;
    btn.textContent = soundOn ? 'Звук: Вкл' : 'Звук: Выкл';
    btn.classList.toggle('active', soundOn);
  }

  // ---- Focus Timer (15 / 25 / 45 min) ----
  let timerTotalSec = 25 * 60;
  let timerRemSec = 25 * 60;
  let timerRunning = false;
  let timerHandle = null;

  function renderTimerDOM() {
    const clock = document.getElementById('zen-timer-clock');
    const toggle = document.getElementById('zen-timer-toggle');
    if (clock) {
      const m = Math.floor(timerRemSec / 60);
      const s = timerRemSec % 60;
      clock.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    if (toggle) {
      toggle.textContent = timerRunning ? 'Пауза' : 'Старт';
      toggle.classList.toggle('active', timerRunning);
    }
  }

  function stopTimer() {
    timerRunning = false;
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    renderTimerDOM();
  }

  function toggleTimer() {
    if (window.haptic) window.haptic('light');
    if (timerRunning) {
      stopTimer();
      return;
    }
    if (timerRemSec <= 0) timerRemSec = timerTotalSec;
    timerRunning = true;
    ringFurin(false);
    renderTimerDOM();
    timerHandle = setInterval(() => {
      timerRemSec--;
      if (timerRemSec <= 0) {
        timerRemSec = 0;
        stopTimer();
        ringFurin(true);
        if (window.haptic) window.haptic('heavy');
        if (window.showToast) window.showToast('Сессия фокуса завершена! Отличная работа');
      } else {
        renderTimerDOM();
      }
    }, 1000);
  }

  // ---- Sand Canvas Rendering ----
  function fillFreshSand() {
    if (!sandCtx) return;
    // Warm Kyoto Zen sand base
    const grad = sandCtx.createLinearGradient(0, 0, viewW, viewH);
    grad.addColorStop(0, '#ebe3d5');
    grad.addColorStop(0.5, '#e5dccb');
    grad.addColorStop(1, '#ded3bf');
    sandCtx.fillStyle = grad;
    sandCtx.fillRect(0, 0, viewW, viewH);

    // Fine organic sand grain
    for (let i = 0; i < 2400; i++) {
      const x = Math.random() * viewW;
      const y = Math.random() * viewH;
      sandCtx.fillStyle = Math.random() < 0.5 ? 'rgba(255,252,245,0.42)' : 'rgba(130,115,92,0.16)';
      sandCtx.fillRect(x, y, 1.4, 1.4);
    }
  }

  function drawRippleAround(x, y, rBase) {
    if (!sandCtx) return;
    [rBase + 10, rBase + 22].forEach((rad) => {
      sandCtx.save();
      sandCtx.beginPath();
      sandCtx.arc(x, y, rad, 0, Math.PI * 2);
      sandCtx.strokeStyle = 'rgba(128, 112, 88, 0.34)';
      sandCtx.lineWidth = 3.2;
      sandCtx.stroke();

      sandCtx.beginPath();
      sandCtx.arc(x - 1, y - 1, rad + 1.5, 0, Math.PI * 2);
      sandCtx.strokeStyle = 'rgba(255, 252, 246, 0.58)';
      sandCtx.lineWidth = 1.8;
      sandCtx.stroke();
      sandCtx.restore();
    });
  }

  function seedStarterGarden() {
    fillFreshSand();
    stones = [];

    // Soft parallel starter Zen lines
    sandCtx.save();
    for (let y = 26; y < viewH - 20; y += 22) {
      sandCtx.beginPath();
      sandCtx.moveTo(14, y);
      sandCtx.lineTo(viewW - 14, y);
      sandCtx.strokeStyle = 'rgba(132, 116, 92, 0.22)';
      sandCtx.lineWidth = 3;
      sandCtx.stroke();

      sandCtx.beginPath();
      sandCtx.moveTo(14, y - 2);
      sandCtx.lineTo(viewW - 14, y - 2);
      sandCtx.strokeStyle = 'rgba(255, 252, 245, 0.45)';
      sandCtx.lineWidth = 1.6;
      sandCtx.stroke();
    }
    sandCtx.restore();

    // 2 serene starter river stones
    const s1 = { x: viewW * 0.34, y: viewH * 0.40, rx: 22, ry: 17, rot: -0.25, shade: 0 };
    const s2 = { x: viewW * 0.66, y: viewH * 0.62, rx: 17, ry: 13, rot: 0.35, shade: 1 };
    stones.push(s1, s2);
    drawRippleAround(s1.x, s1.y, s1.rx);
    drawRippleAround(s2.x, s2.y, s2.rx);
  }

  function rakeStroke(p0, p1) {
    if (!sandCtx) return;
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 1.5) return;

    const ang = Math.atan2(dy, dx);
    smoothAngle = ang;
    const nx = -Math.sin(smoothAngle);
    const ny = Math.cos(smoothAngle);

    sandCtx.save();
    sandCtx.lineCap = 'round';
    sandCtx.lineJoin = 'round';

    if (activeTool === 'rake') {
      // 4-tine wooden rake: 4 parallel 3D-shaded grooves
      const offsets = [-15, -5, 5, 15];
      for (const off of offsets) {
        const ox = nx * off;
        const oy = ny * off;
        // Soft sand base clear
        sandCtx.beginPath();
        sandCtx.moveTo(p0.x + ox, p0.y + oy);
        sandCtx.lineTo(p1.x + ox, p1.y + oy);
        sandCtx.strokeStyle = '#e4dbca';
        sandCtx.lineWidth = 7.5;
        sandCtx.stroke();

        // Trough shadow
        sandCtx.beginPath();
        sandCtx.moveTo(p0.x + ox + 1.2, p0.y + oy + 1.4);
        sandCtx.lineTo(p1.x + ox + 1.2, p1.y + oy + 1.4);
        sandCtx.strokeStyle = 'rgba(122, 106, 84, 0.44)';
        sandCtx.lineWidth = 3.2;
        sandCtx.stroke();

        // Sunlit ridge highlight
        sandCtx.beginPath();
        sandCtx.moveTo(p0.x + ox - 1.5, p0.y + oy - 1.5);
        sandCtx.lineTo(p1.x + ox - 1.5, p1.y + oy - 1.5);
        sandCtx.strokeStyle = 'rgba(255, 252, 246, 0.72)';
        sandCtx.lineWidth = 2.0;
        sandCtx.stroke();
      }
    } else if (activeTool === 'wide') {
      // Broad smooth Zen wave
      sandCtx.beginPath();
      sandCtx.moveTo(p0.x, p0.y);
      sandCtx.lineTo(p1.x, p1.y);
      sandCtx.strokeStyle = '#e0d6c4';
      sandCtx.lineWidth = 24;
      sandCtx.stroke();

      sandCtx.beginPath();
      sandCtx.moveTo(p0.x + 2.5, p0.y + 3);
      sandCtx.lineTo(p1.x + 2.5, p1.y + 3);
      sandCtx.strokeStyle = 'rgba(120, 104, 82, 0.34)';
      sandCtx.lineWidth = 14;
      sandCtx.stroke();

      sandCtx.beginPath();
      sandCtx.moveTo(p0.x - 4, p0.y - 4);
      sandCtx.lineTo(p1.x - 4, p1.y - 4);
      sandCtx.strokeStyle = 'rgba(255, 252, 246, 0.65)';
      sandCtx.lineWidth = 5;
      sandCtx.stroke();
    }
    sandCtx.restore();
  }

  function placeOrRemoveStone(x, y) {
    // If tapping on an existing stone, remove it
    const idx = stones.findIndex((s) => Math.hypot(s.x - x, s.y - y) < Math.max(s.rx, s.ry) + 6);
    if (idx >= 0) {
      stones.splice(idx, 1);
      if (window.haptic) window.haptic('light');
      return;
    }
    if (stones.length >= 14) stones.shift();
    const rx = 14 + Math.random() * 12;
    const ry = rx * (0.72 + Math.random() * 0.22);
    const st = { x, y, rx, ry, rot: (Math.random() - 0.5) * 1.4, shade: Math.floor(Math.random() * 3) };
    stones.push(st);
    drawRippleAround(x, y, rx);
    if (window.haptic) window.haptic('medium');
    if (soundOn) ringFurin(false);
  }

  function drawStone(st) {
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(st.rot);

    // Soft ambient shadow
    ctx.beginPath();
    ctx.ellipse(4, 6, st.rx * 1.04, st.ry * 0.98, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(62, 50, 38, 0.34)';
    ctx.fill();

    // Smooth river stone shading
    const palettes = [
      ['#78716c', '#44403c', '#292524'],
      ['#64748b', '#334155', '#1e293b'],
      ['#8a817c', '#57534e', '#2f2b28']
    ];
    const pal = palettes[st.shade % palettes.length];
    const grad = ctx.createRadialGradient(-st.rx * 0.32, -st.ry * 0.35, 2, 0, 0, st.rx * 1.2);
    grad.addColorStop(0, pal[0]);
    grad.addColorStop(0.55, pal[1]);
    grad.addColorStop(1, pal[2]);

    ctx.beginPath();
    ctx.ellipse(0, 0, st.rx, st.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle matte specular sheen
    ctx.beginPath();
    ctx.ellipse(-st.rx * 0.28, -st.ry * 0.28, st.rx * 0.34, st.ry * 0.22, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fill();
    ctx.restore();
  }

  function initGardenPetals() {
    gardenPetals = Array.from({ length: 12 }, () => ({
      x: Math.random() * viewW,
      y: Math.random() * viewH,
      vx: -0.18 - Math.random() * 0.28,
      vy: 0.25 + Math.random() * 0.35,
      size: 4.5 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function renderFrame(now) {
    rafId = requestAnimationFrame(renderFrame);
    if (!isOpen || !ctx || !sandCanvas) return;

    ctx.clearRect(0, 0, viewW, viewH);
    ctx.drawImage(sandCanvas, 0, 0, viewW, viewH);

    // Stones
    for (const st of stones) drawStone(st);

    // Drifting sakura petals
    const t = now * 0.001;
    for (const p of gardenPetals) {
      p.x += p.vx + Math.sin(t + p.phase) * 0.22;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > viewH + 12) { p.y = -10; p.x = Math.random() * viewW; }
      if (p.x < -12) p.x = viewW + 10;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = 'rgba(249, 168, 212, 0.85)';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function resizeCanvas(preserve = false) {
    if (!canvas) return;
    const frame = canvas.parentElement;
    const w = Math.max(260, frame.clientWidth || 340);
    const h = Math.max(300, Math.min(500, window.innerHeight - 235));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    const prevSand = preserve && sandCanvas ? sandCanvas : null;

    viewW = w;
    viewH = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    sandCanvas = document.createElement('canvas');
    sandCanvas.width = Math.round(w * dpr);
    sandCanvas.height = Math.round(h * dpr);
    sandCtx = sandCanvas.getContext('2d');
    sandCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (prevSand) {
      sandCtx.drawImage(prevSand, 0, 0, w, h);
    } else {
      seedStarterGarden();
    }
  }

  function getCanvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function wireCanvasEventsOnce() {
    if (!canvas || canvas.dataset.wired) return;
    canvas.dataset.wired = '1';

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const pt = getCanvasPoint(e);
      if (activeTool === 'stone') {
        placeOrRemoveStone(pt.x, pt.y);
        return;
      }
      isDrawing = true;
      lastPt = pt;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDrawing || !lastPt) return;
      const pt = getCanvasPoint(e);
      rakeStroke(lastPt, pt);
      lastPt = pt;
    });

    const endDraw = (e) => {
      isDrawing = false;
      lastPt = null;
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);
  }

  function openZen() {
    const ov = document.getElementById('zen-overlay');
    if (!ov) return;
    isOpen = true;
    ov.hidden = false;
    document.body.style.overflow = 'hidden';

    canvas = document.getElementById('zen-canvas');
    ctx = canvas.getContext('2d');
    wireCanvasEventsOnce();
    resizeCanvas(!!sandCanvas);
    if (!gardenPetals.length) initGardenPetals();
    renderTimerDOM();
    updateSoundBtn();
    if (!rafId) rafId = requestAnimationFrame(renderFrame);
  }

  function closeZen() {
    const ov = document.getElementById('zen-overlay');
    if (!ov) return;
    isOpen = false;
    ov.hidden = true;
    document.body.style.overflow = '';
    if (soundOn) {
      soundOn = false;
      stopWindSound();
      updateSoundBtn();
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    initBackgroundPetals();

    document.getElementById('open-zen-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('medium');
      openZen();
    });

    document.getElementById('zen-back-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      closeZen();
    });

    document.getElementById('zen-sound-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      soundOn = !soundOn;
      if (soundOn) startWindSound();
      else stopWindSound();
      updateSoundBtn();
    });

    document.getElementById('zen-chime-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      ringFurin(false);
    });

    document.getElementById('zen-clear-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('medium');
      stones = [];
      fillFreshSand();
      if (soundOn) ringFurin(false);
    });

    document.querySelectorAll('.zen-tool-btn[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        activeTool = btn.dataset.tool;
        document.querySelectorAll('.zen-tool-btn[data-tool]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    });

    document.querySelectorAll('.zen-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        stopTimer();
        const mins = Number(btn.dataset.mins) || 25;
        timerTotalSec = mins * 60;
        timerRemSec = timerTotalSec;
        document.querySelectorAll('.zen-preset-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderTimerDOM();
      });
    });

    document.getElementById('zen-timer-toggle')?.addEventListener('click', toggleTimer);
    document.getElementById('zen-timer-reset')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      stopTimer();
      timerRemSec = timerTotalSec;
      renderTimerDOM();
    });

    window.addEventListener('resize', () => {
      if (isOpen) resizeCanvas(true);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeZen();
    });
  });
})();
