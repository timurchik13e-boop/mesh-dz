/* =====================================================================
   МЭШ Дневник — Тема «Сакура» и Настоящая 3D Песочница Сакуры (v4.0)
   - Честная 3D-перспектива с вращением 360°, наклоном и зумом
   - 3D-рельеф в деревянной коробке-песочнице: сыпучий песок (холмы и снежные пики Фудзи),
     выкапывание рек и озёр с живой прозрачной 3D-водой и бликами солнца
   - Посадка объёмных 3D-деревьев Сакуры (с осыпающимися 3D-лепестками) и 3D-ворот Тории
   - Звук ветра + колокольчик фурин (Web Audio API) и таймер фокуса (15 / 25 / 45 мин)
   ===================================================================== */
(function () {
  // ---- Background Sakura Petals for Site Theme ----
  function initBackgroundPetals() {
    const host = document.getElementById('sakura-petals');
    if (!host || host.childElementCount > 0) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 24; i++) {
      const p = document.createElement('span');
      p.className = 'sakura-petal';
      const size = 9 + Math.random() * 9;
      p.style.left = (Math.random() * 100).toFixed(2) + '%';
      p.style.width = size.toFixed(1) + 'px';
      p.style.height = (size * 0.64).toFixed(1) + 'px';
      p.style.animationDuration = (8.5 + Math.random() * 8.5).toFixed(2) + 's';
      p.style.animationDelay = (-Math.random() * 16).toFixed(2) + 's';
      p.style.setProperty('--sway', (28 + Math.random() * 52).toFixed(0) + 'px');
      frag.appendChild(p);
    }
    host.appendChild(frag);
  }

  // ---- 3D Sandbox Constants & State ----
  const N = 25;              // 25x25 vertices -> 24x24 = 576 3D cells (silky 60fps)
  const HALF = 6.0;          // World X,Z in [-6, +6]
  const STEP = (HALF * 2) / (N - 1);
  const BASE_Y = -1.55;      // Bottom of 3D wooden sandbox
  const WATER_Y = 0.0;       // 3D water surface level

  let H = [];                // N x N heightmap
  let trees = [];            // { gx, gz, x, z, seed, scale, branches, blossoms }
  let toriis = [];           // { gx, gz, x, z, angle }
  let particles = [];        // 3D falling sand / water splash / 3D sakura petals

  let isOpen = false;
  let activeTool = 'orbit';  // 'orbit' | 'sand' | 'water' | 'tree' | 'torii'
  let canvas = null;
  let ctx = null;
  let viewW = 800;
  let viewH = 600;
  let dpr = 1;
  let rafId = 0;

  // 3D Orbit Camera (camPitch > 0 looks DOWN from above onto the island; 0.04 = eye-level, 1.48 = top-down)
  let camYaw = 0.65;
  let camPitch = 0.56;
  let camZoom = 1.02;
  let targetYaw = 0.65;
  let targetPitch = 0.56;
  let targetZoom = 1.02;

  // Pointer interaction state
  let pointerDown = false;
  let pointerButton = 0;
  let lastPX = 0;
  let lastPY = 0;
  let activePointers = new Map();
  let pinchDist0 = 0;
  let pinchZoom0 = 1;

  // ---- Web Audio Zen Soundscape (Soft Wind + Furin Bell) ----
  let audioCtx = null;
  let soundOn = false;
  let windSource = null;
  let chimeInterval = null;
  const FURIN_NOTES = [587.33, 659.25, 783.99, 880.0, 987.77, 1174.66, 1318.51];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function ringFurin(triple = false) {
    const ac = ensureAudio();
    if (!ac) return;
    const playTone = (delay, freq, peak = 0.08, dur = 2.4) => {
      const t = ac.currentTime + delay;
      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const g = ac.createGain();
      const g2 = ac.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, t);
      osc2.frequency.setValueAtTime(freq * 2.75, t);
      g2.gain.setValueAtTime(0.16, t);
      g2.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0004, t + dur);
      osc1.connect(g); osc2.connect(g2); g2.connect(g); g.connect(ac.destination);
      osc1.start(t); osc2.start(t);
      osc1.stop(t + dur + 0.05); osc2.stop(t + dur + 0.05);
    };
    if (triple) {
      playTone(0, 587.33, 0.11, 2.8);
      playTone(0.3, 880.0, 0.10, 2.8);
      playTone(0.6, 1174.66, 0.11, 3.2);
    } else {
      playTone(0, FURIN_NOTES[Math.floor(Math.random() * FURIN_NOTES.length)], 0.07, 2.2);
    }
  }

  function startWindSound() {
    const ac = ensureAudio();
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
    src.buffer = buf; src.loop = true;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = 460; filter.Q.value = 0.9;
    const lfo = ac.createOscillator();
    const lfoGain = ac.createGain();
    lfo.frequency.value = 0.14; lfoGain.gain.value = 170;
    lfo.connect(lfoGain); lfoGain.connect(filter.frequency); lfo.start();
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, ac.currentTime);
    g.gain.linearRampToValueAtTime(0.075, ac.currentTime + 0.8);
    src.connect(filter); filter.connect(g); g.connect(ac.destination); src.start();
    windSource = { src, lfo };
    ringFurin(false);
    chimeInterval = setInterval(() => { if (soundOn && isOpen) ringFurin(false); }, 9500);
  }

  function stopWindSound() {
    if (chimeInterval) { clearInterval(chimeInterval); chimeInterval = null; }
    if (windSource) {
      try { windSource.src.stop(); } catch {}
      try { windSource.lfo.stop(); } catch {}
      windSource = null;
    }
  }

  function updateSoundBtn() {
    const btn = document.getElementById('zen-sound-btn');
    if (btn) {
      btn.textContent = soundOn ? 'Звук: Вкл' : 'Звук: Выкл';
      btn.classList.toggle('active', soundOn);
    }
  }

  // ---- Focus Timer ----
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
    if (timerRunning) { stopTimer(); return; }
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
        if (window.showToast) window.showToast('Сессия фокуса завершена!');
      } else {
        renderTimerDOM();
      }
    }, 1000);
  }

  // ---- 3D World Helpers ----
  function gridToWorld(i) {
    return -HALF + i * STEP;
  }

  function sampleHeightAt(wx, wz) {
    const gx = Math.max(0, Math.min(N - 1.001, (wx + HALF) / STEP));
    const gz = Math.max(0, Math.min(N - 1.001, (wz + HALF) / STEP));
    const ix = Math.floor(gx), iz = Math.floor(gz);
    const fx = gx - ix, fz = gz - iz;
    const h00 = H[ix][iz], h10 = H[ix + 1][iz];
    const h01 = H[ix][iz + 1], h11 = H[ix + 1][iz + 1];
    return (h00 * (1 - fx) + h10 * fx) * (1 - fz) + (h01 * (1 - fx) + h11 * fx) * fz;
  }

  function build3DSakuraTree(wx, wz, scale = 1.0) {
    const branches = [];
    const blossoms = [];
    const trunkH = (1.15 + Math.random() * 0.35) * scale;
    const leanX = (Math.random() - 0.5) * 0.28;
    const leanZ = (Math.random() - 0.5) * 0.28;

    // Trunk (2 segments for organic curve)
    const midX = leanX * 0.4, midY = trunkH * 0.52, midZ = leanZ * 0.4;
    const topX = leanX, topY = trunkH, topZ = leanZ;
    branches.push({ x0: 0, y0: 0, z0: 0, x1: midX, y1: midY, z1: midZ, w: 5.5 * scale });
    branches.push({ x0: midX, y0: midY, z0: midZ, x1: topX, y1: topY, z1: topZ, w: 4.0 * scale });

    // 5 spreading 3D limbs + Volumetric 3D blossom clouds
    const limbCount = 5;
    for (let b = 0; b < limbCount; b++) {
      const a = (b / limbCount) * Math.PI * 2 + Math.random() * 0.45;
      const spread = (0.72 + Math.random() * 0.36) * scale;
      const rise = (0.48 + Math.random() * 0.36) * scale;
      const ex = topX + Math.cos(a) * spread;
      const ey = topY + rise;
      const ez = topZ + Math.sin(a) * spread;
      branches.push({ x0: topX, y0: topY * 0.92, z0: topZ, x1: ex, y1: ey, z1: ez, w: 2.5 * scale });

      // Sub-blossom spheres in 3D cluster around branch tip
      for (let k = 0; k < 3; k++) {
        blossoms.push({
          ox: ex + (Math.random() - 0.5) * 0.36 * scale,
          oy: ey + (Math.random() - 0.3) * 0.28 * scale,
          oz: ez + (Math.random() - 0.5) * 0.36 * scale,
          r: (0.28 + Math.random() * 0.16) * scale,
          tint: k === 0 ? '#ffd6e8' : k === 1 ? '#ff9ec7' : '#f472b6'
        });
      }
    }
    // Crown top puff
    blossoms.push({
      ox: topX,
      oy: topY + 0.62 * scale,
      oz: topZ,
      r: 0.40 * scale,
      tint: '#ffe4ef'
    });

    return { x: wx, z: wz, scale, branches, blossoms, phase: Math.random() * Math.PI * 2 };
  }

  function generateProceduralIsland(seedOffset = 0) {
    H = Array.from({ length: N }, () => Array(N).fill(0));
    trees = [];
    toriis = [];
    particles = [];

    const s1 = seedOffset + Math.random() * 10;
    const cx1 = (Math.random() - 0.5) * 1.6;
    const cz1 = (Math.random() - 0.5) * 1.6;

    for (let ix = 0; ix < N; ix++) {
      for (let iz = 0; iz < N; iz++) {
        const x = gridToWorld(ix);
        const z = gridToWorld(iz);
        const dMain = Math.hypot(x - cx1, z - cz1);
        // Main lush island + secondary hill + curved river channel
        let h = 1.85 * Math.exp(-(dMain * dMain) / 11.5) - 0.55;
        h += 0.55 * Math.sin(x * 0.55 + s1) * Math.cos(z * 0.55 - s1 * 0.7);
        // Winding river cut
        const riverDist = Math.abs(z - 1.1 * Math.sin(x * 0.48 + s1));
        if (riverDist < 1.35) {
          h -= (1.35 - riverDist) * 0.92;
        }
        // Gentle beach falloff near wooden box edges
        const edge = Math.max(Math.abs(x), Math.abs(z));
        if (edge > HALF - 1.1) {
          h -= (edge - (HALF - 1.1)) * 0.55;
        }
        H[ix][iz] = Math.max(BASE_Y + 0.25, Math.min(3.2, h));
      }
    }

    // Plant 3 blooming 3D Sakura trees on high ground
    let planted = 0;
    for (let tries = 0; tries < 80 && planted < 3; tries++) {
      const wx = (Math.random() - 0.5) * 8.0;
      const wz = (Math.random() - 0.5) * 8.0;
      const hy = sampleHeightAt(wx, wz);
      if (hy > 0.35 && hy < 1.9 && trees.every((t) => Math.hypot(t.x - wx, t.z - wz) > 2.1)) {
        trees.push(build3DSakuraTree(wx, wz, 0.92 + Math.random() * 0.25));
        planted++;
      }
    }

    // Place 1 iconic 3D Red Torii gate near the shoreline / shallow water
    for (let tries = 0; tries < 60; tries++) {
      const wx = (Math.random() - 0.5) * 7.5;
      const wz = (Math.random() - 0.5) * 7.5;
      const hy = sampleHeightAt(wx, wz);
      if (hy > -0.35 && hy < 0.45) {
        toriis.push({ x: wx, z: wz, angle: Math.atan2(-wz, -wx) });
        break;
      }
    }
  }

  function clearToFlatLagoon() {
    H = Array.from({ length: N }, (_, ix) =>
      Array.from({ length: N }, (__, iz) => {
        const x = gridToWorld(ix), z = gridToWorld(iz);
        const r = Math.hypot(x, z);
        return r < 3.4 ? 0.25 : -0.45;
      })
    );
    trees = [];
    toriis = [];
    particles = [];
  }

  // ---- 3D Projection Math (True top-above-horizon orbit camera) ----
  function project3D(wx, wy, wz) {
    const cosY = Math.cos(camYaw), sinY = Math.sin(camYaw);
    const rx = wx * cosY - wz * sinY;
    const rz = wx * sinY + wz * cosY;

    const cosP = Math.cos(camPitch), sinP = Math.sin(camPitch);
    const cy = wy * cosP + rz * sinP;
    const cz = -wy * sinP + rz * cosP;

    const camDist = 17.2 / camZoom;
    const depth = camDist + cz;
    const fov = Math.min(viewW, viewH) * 0.90;
    const scale = fov / Math.max(1.5, depth);

    return {
      sx: viewW * 0.5 + rx * scale,
      sy: viewH * 0.53 - cy * scale,
      depth,
      scale
    };
  }

  function pickTerrainPoint(screenX, screenY) {
    let best = null;
    let bestDist2 = 42 * 42;
    for (let ix = 0; ix < N; ix++) {
      const wx = gridToWorld(ix);
      for (let iz = 0; iz < N; iz++) {
        const wz = gridToWorld(iz);
        const wy = Math.max(WATER_Y, H[ix][iz]);
        const p = project3D(wx, wy, wz);
        const dx = p.sx - screenX;
        const dy = p.sy - screenY;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestDist2) {
          bestDist2 = d2;
          best = { ix, iz, wx, wz, wy: H[ix][iz] };
        }
      }
    }
    return best;
  }

  // ---- Sculpting & Object Placement ----
  function sculptTerrain(wx, wz, delta, radius = 1.65) {
    for (let ix = 0; ix < N; ix++) {
      const gx = gridToWorld(ix);
      for (let iz = 0; iz < N; iz++) {
        const gz = gridToWorld(iz);
        const d = Math.hypot(gx - wx, gz - wz);
        if (d < radius) {
          const w = Math.cos((d / radius) * (Math.PI * 0.5));
          H[ix][iz] = Math.max(BASE_Y + 0.2, Math.min(3.3, H[ix][iz] + delta * w * w));
        }
      }
    }

    // Spawn 3D falling sand or splashing water droplets
    const isSand = delta > 0;
    for (let k = 0; k < 5; k++) {
      particles.push({
        type: isSand ? 'sand' : 'splash',
        x: wx + (Math.random() - 0.5) * 0.9,
        y: isSand ? Math.max(0.5, sampleHeightAt(wx, wz)) + 1.4 + Math.random() * 0.8 : Math.max(WATER_Y, sampleHeightAt(wx, wz)) + 0.15,
        z: wz + (Math.random() - 0.5) * 0.9,
        vx: (Math.random() - 0.5) * (isSand ? 0.015 : 0.045),
        vy: isSand ? -0.06 : (0.05 + Math.random() * 0.05),
        vz: (Math.random() - 0.5) * (isSand ? 0.015 : 0.045),
        life: 1.0
      });
    }
  }

  function applyClickTool(screenX, screenY) {
    const hit = pickTerrainPoint(screenX, screenY);
    if (!hit) return;

    if (activeTool === 'sand') {
      sculptTerrain(hit.wx, hit.wz, 0.22, 1.75);
    } else if (activeTool === 'water') {
      sculptTerrain(hit.wx, hit.wz, -0.24, 1.75);
    } else if (activeTool === 'tree') {
      // Remove if tapping right on an existing tree, else plant
      const nearIdx = trees.findIndex((t) => Math.hypot(t.x - hit.wx, t.z - hit.wz) < 0.85);
      if (nearIdx >= 0) {
        trees.splice(nearIdx, 1);
        if (window.haptic) window.haptic('light');
        return;
      }
      if (hit.wy < -0.1) {
        // Auto-raise a small sandy islet so tree doesn't drown
        sculptTerrain(hit.wx, hit.wz, 0.45, 1.2);
      }
      if (trees.length >= 16) trees.shift();
      trees.push(build3DSakuraTree(hit.wx, hit.wz, 0.88 + Math.random() * 0.3));
      if (window.haptic) window.haptic('medium');
      if (soundOn) ringFurin(false);
    } else if (activeTool === 'torii') {
      const nearIdx = toriis.findIndex((t) => Math.hypot(t.x - hit.wx, t.z - hit.wz) < 0.9);
      if (nearIdx >= 0) {
        toriis.splice(nearIdx, 1);
        if (window.haptic) window.haptic('light');
        return;
      }
      if (toriis.length >= 8) toriis.shift();
      toriis.push({ x: hit.wx, z: hit.wz, angle: -camYaw + Math.PI * 0.5 });
      if (window.haptic) window.haptic('medium');
      if (soundOn) ringFurin(false);
    }
  }

  // ---- Sunny Sky, Golden Sun, Clouds & Distant Mt. Fuji Backdrop ----
  function drawSkyAndSun(now) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, viewH);
    skyGrad.addColorStop(0, '#2b86e8');
    skyGrad.addColorStop(0.42, '#6ec1f8');
    skyGrad.addColorStop(0.76, '#cbeeff');
    skyGrad.addColorStop(1, '#f7e8e4');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewW, viewH);

    // Radiant Golden Sun + Soft Rays
    const sunX = viewW * 0.78;
    const sunY = viewH * 0.16;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 170);
    sunGlow.addColorStop(0, 'rgba(255, 253, 232, 1)');
    sunGlow.addColorStop(0.18, 'rgba(255, 241, 178, 0.85)');
    sunGlow.addColorStop(0.48, 'rgba(255, 224, 140, 0.24)');
    sunGlow.addColorStop(1, 'rgba(255, 224, 140, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 170, 0, Math.PI * 2);
    ctx.fill();

    // Soft rotating sunbeams
    ctx.save();
    ctx.translate(sunX, sunY);
    ctx.rotate(now * 0.00004);
    for (let r = 0; r < 8; r++) {
      ctx.rotate(Math.PI / 4);
      const rayG = ctx.createLinearGradient(0, 0, 220, 0);
      rayG.addColorStop(0, 'rgba(255, 250, 215, 0.16)');
      rayG.addColorStop(1, 'rgba(255, 250, 215, 0)');
      ctx.fillStyle = rayG;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(220, -22);
      ctx.lineTo(220, 22);
      ctx.lineTo(0, 4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Soft drifting spring clouds
    const drift = (now * 0.008) % (viewW + 260);
    const drawCloud = (cx, cy, s) => {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(cx, cy, 24 * s, 0, Math.PI * 2);
      ctx.arc(cx + 22 * s, cy - 8 * s, 28 * s, 0, Math.PI * 2);
      ctx.arc(cx + 48 * s, cy, 22 * s, 0, Math.PI * 2);
      ctx.arc(cx - 20 * s, cy + 4 * s, 18 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawCloud(drift - 130, viewH * 0.19, 1.1);
    drawCloud(((drift + viewW * 0.52) % (viewW + 260)) - 130, viewH * 0.27, 0.82);

    // Distant Mount Fuji & soft spring horizon (parallax shifts naturally with camPitch)
    const horizonY = viewH * (0.48 + camPitch * 0.34);
    if (horizonY < viewH + 120) {
      ctx.save();
      // Distant Fuji silhouette
      const fujiX = viewW * 0.28;
      const fujiW = Math.min(viewW * 0.42, 320);
      const fujiH = fujiW * 0.40;
      const fg = ctx.createLinearGradient(0, horizonY - fujiH, 0, horizonY + 20);
      fg.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      fg.addColorStop(0.36, 'rgba(232, 242, 255, 0.85)');
      fg.addColorStop(0.45, 'rgba(138, 168, 214, 0.68)');
      fg.addColorStop(1, 'rgba(168, 204, 236, 0.18)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(fujiX - fujiW, horizonY + 15);
      ctx.quadraticCurveTo(fujiX - fujiW * 0.32, horizonY - fujiH * 0.35, fujiX - fujiW * 0.11, horizonY - fujiH);
      ctx.lineTo(fujiX + fujiW * 0.11, horizonY - fujiH);
      ctx.quadraticCurveTo(fujiX + fujiW * 0.32, horizonY - fujiH * 0.35, fujiX + fujiW, horizonY + 15);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // ---- Color Shading for 3D Terrain ----
  function terrainColor(avgH, light) {
    // light in [0.35 .. 1.15]
    let r, g, b;
    if (avgH < -0.15) {
      // Submerged riverbed sand
      r = 186; g = 168; b = 136;
    } else if (avgH < 0.28) {
      // Warm golden beach sand
      r = 242; g = 223; b = 186;
    } else if (avgH < 1.38) {
      // Fresh Japanese spring grass meadow
      const t = (avgH - 0.28) / 1.1;
      r = 132 - t * 34;
      g = 198 - t * 24;
      b = 112 - t * 22;
    } else if (avgH < 2.05) {
      // Mountain stone slope
      const t = (avgH - 1.38) / 0.67;
      r = 122 + t * 44;
      g = 130 + t * 42;
      b = 138 + t * 44;
    } else {
      // Crisp snow-capped Fuji peak!
      r = 248; g = 250; b = 255;
    }
    r = Math.min(255, Math.max(0, Math.round(r * light)));
    g = Math.min(255, Math.max(0, Math.round(g * light)));
    b = Math.min(255, Math.max(0, Math.round(b * light)));
    return `rgb(${r},${g},${b})`;
  }

  // ---- Main 3D Render Loop ----
  function renderFrame(now) {
    rafId = requestAnimationFrame(renderFrame);
    if (!isOpen || !ctx) return;

    // Smooth camera damping
    camYaw += (targetYaw - camYaw) * 0.15;
    camPitch += (targetPitch - camPitch) * 0.15;
    camZoom += (targetZoom - camZoom) * 0.15;

    drawSkyAndSun(now);

    const tSec = now * 0.001;

    // Pre-project terrain vertices & water vertices
    const P = Array.from({ length: N }, () => Array(N));
    const PW = Array.from({ length: N }, () => Array(N));
    for (let ix = 0; ix < N; ix++) {
      const wx = gridToWorld(ix);
      for (let iz = 0; iz < N; iz++) {
        const wz = gridToWorld(iz);
        P[ix][iz] = project3D(wx, H[ix][iz], wz);
        const wave = Math.sin(wx * 1.4 + tSec * 2.2) * 0.025 + Math.cos(wz * 1.3 - tSec * 1.8) * 0.025;
        PW[ix][iz] = project3D(wx, WATER_Y + wave, wz);
      }
    }

    // Collect all 3D renderables into a depth-sorted draw queue (Painter's algorithm)
    const drawables = [];

    // 1. Terrain Quads + Translucent 3D Water Quads
    const sunX = 0.52, sunY = 0.78, sunZ = -0.35;
    for (let ix = 0; ix < N - 1; ix++) {
      for (let iz = 0; iz < N - 1; iz++) {
        const p00 = P[ix][iz], p10 = P[ix + 1][iz];
        const p11 = P[ix + 1][iz + 1], p01 = P[ix][iz + 1];
        const h00 = H[ix][iz], h10 = H[ix + 1][iz];
        const h11 = H[ix + 1][iz + 1], h01 = H[ix][iz + 1];
        const avgH = (h00 + h10 + h11 + h01) * 0.25;
        const avgDepth = (p00.depth + p10.depth + p11.depth + p01.depth) * 0.25;

        // Compute 3D surface normal from height differences
        const dhx = ((h10 - h00) + (h11 - h01)) * 0.5;
        const dhz = ((h01 - h00) + (h11 - h10)) * 0.5;
        let nx = -dhx, ny = STEP, nz = -dhz;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen; ny /= nLen; nz /= nLen;
        const ndotl = Math.max(0, nx * sunX + ny * sunY + nz * sunZ);
        const light = 0.48 + ndotl * 0.64;
        const col = terrainColor(avgH, light);

        drawables.push({
          depth: avgDepth,
          draw: () => {
            ctx.fillStyle = col;
            ctx.strokeStyle = col;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(p00.sx, p00.sy);
            ctx.lineTo(p10.sx, p10.sy);
            ctx.lineTo(p11.sx, p11.sy);
            ctx.lineTo(p01.sx, p01.sy);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        });

        // Smooth seamless 3D Water surface quad (no ugly grid lines)
        const minCorner = Math.min(h00, h10, h11, h01);
        if (minCorner < WATER_Y + 0.02) {
          const w00 = PW[ix][iz], w10 = PW[ix + 1][iz];
          const w11 = PW[ix + 1][iz + 1], w01 = PW[ix][iz + 1];
          const wDepth = (w00.depth + w10.depth + w11.depth + w01.depth) * 0.25 - 0.04;
          const subDepth = Math.max(0.05, WATER_Y - avgH);
          const alpha = Math.min(0.80, 0.42 + subDepth * 0.32);
          const shimmer = Math.sin((ix * 0.8 + iz * 1.05) + tSec * 2.8);
          const fillCol = shimmer > 0.76
            ? `rgba(135, 232, 255, ${alpha})`
            : `rgba(28, 166, 224, ${alpha})`;

          drawables.push({
            depth: wDepth,
            draw: () => {
              ctx.fillStyle = fillCol;
              ctx.beginPath();
              ctx.moveTo(w00.sx, w00.sy);
              ctx.lineTo(w10.sx, w10.sy);
              ctx.lineTo(w11.sx, w11.sy);
              ctx.lineTo(w01.sx, w01.sy);
              ctx.closePath();
              ctx.fill();
            }
          });
        }
      }
    }

    // 2. 3D Wooden Sandbox Basin Side Walls (so tilting shows a solid 3D diorama block!)
    const addSideStrip = (ix0, iz0, ix1, iz1, shade) => {
      const wx0 = gridToWorld(ix0), wz0 = gridToWorld(iz0);
      const wx1 = gridToWorld(ix1), wz1 = gridToWorld(iz1);
      const top0 = P[ix0][iz0], top1 = P[ix1][iz1];
      const bot0 = project3D(wx0, BASE_Y, wz0);
      const bot1 = project3D(wx1, BASE_Y, wz1);
      const rim0 = project3D(wx0, Math.max(0.18, H[ix0][iz0]), wz0);
      const rim1 = project3D(wx1, Math.max(0.18, H[ix1][iz1]), wz1);
      const d = (top0.depth + top1.depth + bot0.depth + bot1.depth) * 0.25 + 0.02;
      drawables.push({
        depth: d,
        draw: () => {
          ctx.fillStyle = shade;
          ctx.strokeStyle = shade;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(rim0.sx, rim0.sy);
          ctx.lineTo(rim1.sx, rim1.sy);
          ctx.lineTo(bot1.sx, bot1.sy);
          ctx.lineTo(bot0.sx, bot0.sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      });
    };

    // Solid wooden bottom floor of sandbox so underside is never hollow
    const b00 = project3D(-HALF, BASE_Y, -HALF);
    const b10 = project3D(HALF, BASE_Y, -HALF);
    const b11 = project3D(HALF, BASE_Y, HALF);
    const b01 = project3D(-HALF, BASE_Y, HALF);
    drawables.push({
      depth: (b00.depth + b10.depth + b11.depth + b01.depth) * 0.25 + 0.25,
      draw: () => {
        ctx.fillStyle = '#362115';
        ctx.beginPath();
        ctx.moveTo(b00.sx, b00.sy);
        ctx.lineTo(b10.sx, b10.sy);
        ctx.lineTo(b11.sx, b11.sy);
        ctx.lineTo(b01.sx, b01.sy);
        ctx.closePath();
        ctx.fill();
      }
    });

    for (let i = 0; i < N - 1; i++) {
      addSideStrip(i, 0, i + 1, 0, '#6b4730');
      addSideStrip(i, N - 1, i + 1, N - 1, '#4f3322');
      addSideStrip(0, i, 0, i + 1, '#5e3e29');
      addSideStrip(N - 1, i, N - 1, i + 1, '#442b1c');
    }

    // 3. 3D Blooming Sakura Trees (real 3D segments & 3D blossom spheres!)
    for (const tr of trees) {
      const baseY = Math.max(WATER_Y, sampleHeightAt(tr.x, tr.z));
      const swayX = Math.sin(tSec * 1.4 + tr.phase) * 0.04;

      // Ground shadow
      const sp = project3D(tr.x + 0.18, baseY + 0.02, tr.z + 0.18);
      drawables.push({
        depth: sp.depth - 0.01,
        draw: () => {
          ctx.save();
          ctx.fillStyle = 'rgba(35, 48, 32, 0.26)';
          ctx.beginPath();
          ctx.ellipse(sp.sx, sp.sy, 0.65 * tr.scale * sp.scale, 0.32 * tr.scale * sp.scale, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      // 3D Branches
      for (const b of tr.branches) {
        const p0 = project3D(tr.x + b.x0 + swayX * (b.y0 * 0.5), baseY + b.y0, tr.z + b.z0);
        const p1 = project3D(tr.x + b.x1 + swayX * (b.y1 * 0.5), baseY + b.y1, tr.z + b.z1);
        drawables.push({
          depth: (p0.depth + p1.depth) * 0.5,
          draw: () => {
            ctx.strokeStyle = '#4a2e24';
            ctx.lineWidth = Math.max(1.4, (b.w / 14) * p0.scale * 0.35);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p1.sx, p1.sy);
            ctx.stroke();
          }
        });
      }

      // 3D Volumetric Blossom Puffs
      for (const bl of tr.blossoms) {
        const bp = project3D(tr.x + bl.ox + swayX, baseY + bl.oy, tr.z + bl.oz);
        const rad = Math.max(3, bl.r * bp.scale);
        drawables.push({
          depth: bp.depth,
          draw: () => {
            const g = ctx.createRadialGradient(bp.sx - rad * 0.28, bp.sy - rad * 0.28, rad * 0.1, bp.sx, bp.sy, rad);
            g.addColorStop(0, '#fff5f9');
            g.addColorStop(0.55, bl.tint);
            g.addColorStop(1, 'rgba(219, 39, 119, 0.88)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(bp.sx, bp.sy, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Periodically shed a 3D falling sakura petal from the tree crown!
      if (Math.random() < 0.045 && particles.length < 130) {
        const bl = tr.blossoms[Math.floor(Math.random() * tr.blossoms.length)];
        particles.push({
          type: 'petal',
          x: tr.x + bl.ox,
          y: baseY + bl.oy,
          z: tr.z + bl.oz,
          vx: 0.012 + Math.random() * 0.015,
          vy: -0.014 - Math.random() * 0.01,
          vz: (Math.random() - 0.5) * 0.016,
          phase: Math.random() * Math.PI * 2,
          life: 1.0
        });
      }
    }

    // 4. 3D Red Japanese Torii Gates
    for (const tg of toriis) {
      const baseY = Math.max(WATER_Y - 0.12, sampleHeightAt(tg.x, tg.z));
      const ca = Math.cos(tg.angle), sa = Math.sin(tg.angle);
      const halfSpan = 0.52;
      const H_PILLAR = 1.28;

      const lx = tg.x - ca * halfSpan, lz = tg.z - sa * halfSpan;
      const rx = tg.x + ca * halfSpan, rz = tg.z + sa * halfSpan;

      const addBeam = (x0, y0, z0, x1, y1, z1, color, thick) => {
        const p0 = project3D(x0, y0, z0);
        const p1 = project3D(x1, y1, z1);
        drawables.push({
          depth: (p0.depth + p1.depth) * 0.5,
          draw: () => {
            ctx.strokeStyle = color;
            ctx.lineWidth = Math.max(1.6, thick * p0.scale * 0.09);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p1.sx, p1.sy);
            ctx.stroke();
          }
        });
      };

      // Black stone bases + Vermilion pillars
      addBeam(lx, baseY, lz, lx, baseY + 0.22, lz, '#1e1b18', 1.45);
      addBeam(rx, baseY, rz, rx, baseY + 0.22, rz, '#1e1b18', 1.45);
      addBeam(lx, baseY + 0.2, lz, lx, baseY + H_PILLAR, lz, '#dc2626', 1.25);
      addBeam(rx, baseY + 0.2, rz, rx, baseY + H_PILLAR, rz, '#dc2626', 1.25);

      // Lower nuki crossbeam
      const nukiSpan = 0.68;
      addBeam(
        tg.x - ca * nukiSpan, baseY + H_PILLAR * 0.76, tg.z - sa * nukiSpan,
        tg.x + ca * nukiSpan, baseY + H_PILLAR * 0.76, tg.z + sa * nukiSpan,
        '#dc2626', 1.05
      );
      // Center tablet strut
      addBeam(tg.x, baseY + H_PILLAR * 0.76, tg.z, tg.x, baseY + H_PILLAR, tg.z, '#991b1b', 0.9);

      // Upper kasagi beam + dark curved cap
      const topSpan = 0.82;
      addBeam(
        tg.x - ca * topSpan, baseY + H_PILLAR, tg.z - sa * topSpan,
        tg.x + ca * topSpan, baseY + H_PILLAR, tg.z + sa * topSpan,
        '#ef4444', 1.35
      );
      addBeam(
        tg.x - ca * (topSpan + 0.04), baseY + H_PILLAR + 0.07, tg.z - sa * (topSpan + 0.04),
        tg.x + ca * (topSpan + 0.04), baseY + H_PILLAR + 0.07, tg.z + sa * (topSpan + 0.04),
        '#1c1917', 0.95
      );
    }

    // 5. Update & Render 3D Particles (falling sand, water splash, 3D sakura petals)
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      if (pt.type === 'petal') {
        pt.x += pt.vx + Math.sin(tSec * 2 + pt.phase) * 0.008;
        pt.y += pt.vy;
        pt.z += pt.vz;
        const groundY = Math.max(WATER_Y, sampleHeightAt(pt.x, pt.z));
        if (pt.y <= groundY + 0.04) {
          pt.y = groundY + 0.04;
          pt.life -= 0.012;
        }
      } else {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.z += pt.vz;
        pt.vy -= 0.008;
        const groundY = Math.max(WATER_Y, sampleHeightAt(pt.x, pt.z));
        if (pt.y <= groundY || pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        pt.life -= 0.04;
      }
      if (pt.life <= 0 || Math.abs(pt.x) > HALF + 2 || Math.abs(pt.z) > HALF + 2) {
        particles.splice(i, 1);
        continue;
      }

      const pp = project3D(pt.x, pt.y, pt.z);
      drawables.push({
        depth: pp.depth,
        draw: () => {
          ctx.save();
          ctx.globalAlpha = Math.min(1, pt.life);
          if (pt.type === 'sand') {
            ctx.fillStyle = '#f5d796';
            ctx.fillRect(pp.sx - 2, pp.sy - 2, 4, 4);
          } else if (pt.type === 'splash') {
            ctx.fillStyle = '#7dd3fc';
            ctx.beginPath();
            ctx.arc(pp.sx, pp.sy, 2.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = '#f9a8d4';
            ctx.beginPath();
            ctx.ellipse(pp.sx, pp.sy, 3.6, 2.1, tSec + pt.phase, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });
    }

    // Back-to-front Painter's sort
    drawables.sort((a, b) => b.depth - a.depth);
    for (let i = 0; i < drawables.length; i++) {
      drawables[i].draw();
    }
  }

  // ---- Input & Resize ----
  function resizeCanvas() {
    if (!canvas) return;
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = viewW + 'px';
    canvas.style.height = viewH + 'px';
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function wireCanvasOnce() {
    if (!canvas || canvas.dataset.wired) return;
    canvas.dataset.wired = '1';

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        pinchDist0 = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchZoom0 = targetZoom;
        return;
      }

      pointerDown = true;
      pointerButton = e.button;
      lastPX = e.clientX;
      lastPY = e.clientY;

      const isOrbitAction = activeTool === 'orbit' || e.button === 2;
      if (!isOrbitAction) {
        applyClickTool(e.clientX, e.clientY);
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (activePointers.has(e.pointerId)) {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinchDist0 > 10) {
          targetZoom = Math.max(0.68, Math.min(1.55, pinchZoom0 * (dist / pinchDist0)));
        }
        return;
      }

      if (!pointerDown) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;

      const isOrbitAction = activeTool === 'orbit' || pointerButton === 2;
      if (isOrbitAction) {
        targetYaw -= dx * 0.0085;
        targetPitch = Math.max(0.05, Math.min(1.48, targetPitch + dy * 0.0075));
      } else if (activeTool === 'sand' || activeTool === 'water') {
        applyClickTool(e.clientX, e.clientY);
      }
    });

    const onUp = (e) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) pointerDown = false;
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 0.92 : 1.08;
      targetZoom = Math.max(0.68, Math.min(1.55, targetZoom * factor));
    }, { passive: false });
  }

  function openZen() {
    const ov = document.getElementById('zen-overlay');
    if (!ov) return;
    isOpen = true;
    ov.hidden = false;
    document.body.style.overflow = 'hidden';

    canvas = document.getElementById('zen-canvas');
    ctx = canvas.getContext('2d');
    wireCanvasOnce();
    resizeCanvas();
    if (!H.length) generateProceduralIsland(1.2);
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

    document.getElementById('zen-island-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('medium');
      generateProceduralIsland(Math.random() * 20);
      if (soundOn) ringFurin(false);
    });

    document.getElementById('zen-clear-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('medium');
      clearToFlatLagoon();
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
      if (isOpen) resizeCanvas();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeZen();
    });
  });
})();
