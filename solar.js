/* ===== Interactive 3D-Shaded Solar System & Starship Logbook (Theme: Космос) ===== */
(function () {
  const BODIES = [
    {
      id: 'sun',
      name: 'Солнце',
      tag: 'ЗВЕЗДА · ЖЁЛТЫЙ КАРЛИК',
      composition: 'Плазменный шар: ~73% водород, ~25% гелий, ~2% тяжёлые элементы (кислород, углерод, железо).',
      discovered: 'Известно человечеству с древности',
      description: 'Сердце нашей системы, содержащее 99,86% всей её массы. В его ядре каждую секунду миллионы тонн водорода превращаются в гелий, даря свет и тепло всем планетам. Солнечный ветер формирует огромную магнитную оболочку — гелиосферу, защищающую систему от межзвёздной радиации.',
      orbitR: 0,
      radius: 34,
      speed: 0,
      spinSpeed: 0.25,
      angle0: 0,
      color: '#ffb703',
      accent: '#fb923c',
      isSun: true
    },
    {
      id: 'mercury',
      name: 'Меркурий',
      tag: 'КАМЕНИСТАЯ ПЛАНЕТА',
      composition: 'Каменистая планета с гигантским железно-никелевым ядром (~85% радиуса) и тонкой силикатной мантией.',
      discovered: 'Известен с древности (упоминания с III тыс. до н. э.)',
      description: 'Самая близкая к Солнцу и самая маленькая планета системы. Из-за почти полного отсутствия атмосферы температура на нём скачет от +430 °C днём до −180 °C ночью. Поверхность густо испещрена древними ударными кратерами и напоминает земную Луну.',
      orbitR: 68,
      radius: 6.2,
      speed: 0.62,
      spinSpeed: 0.14,
      angle0: 0.8,
      color: '#a8a29e',
      accent: '#d6d3d1'
    },
    {
      id: 'venus',
      name: 'Венера',
      tag: 'КАМЕНИСТАЯ ПЛАНЕТА',
      composition: 'Каменистая планета (железное ядро, базальтовая кора) под плотной атмосферой из углекислого газа и облаков серной кислоты.',
      discovered: 'Известна с древности (самый яркий объект на небе после Солнца и Луны)',
      description: 'Экстремальный парниковый эффект делает Венеру самой горячей планетой системы — на поверхности стабильно около +465 °C. Она вращается вокруг своей оси в обратную сторону, так что Солнце там встаёт на западе. Густая золотистая облачность полностью скрывает вулканические равнины.',
      orbitR: 102,
      radius: 9.2,
      speed: 0.44,
      spinSpeed: -0.08,
      angle0: 2.3,
      color: '#e6b87d',
      accent: '#fde68a'
    },
    {
      id: 'earth',
      name: 'Земля',
      tag: 'КАМЕНИСТАЯ ПЛАНЕТА',
      composition: 'Каменистая планета: железо-никелевое ядро, силикатная мантия, 71% поверхности покрыто жидкой водой, атмосфера из азота (78%) и кислорода (21%).',
      discovered: 'Наш родной мир (как планета осмыслена в XVI веке)',
      description: 'Единственное известное место во Вселенной, где существует жизнь и океаны жидкой воды на поверхности. Мощное магнитное поле и озоновый слой надёжно защищают биосферу от солнечной радиации. Крупный спутник Луна стабилизирует наклон оси, сохраняя мягкую смену времён года.',
      orbitR: 144,
      radius: 10.4,
      speed: 0.34,
      spinSpeed: 0.9,
      angle0: 4.1,
      color: '#2563eb',
      accent: '#38bdf8',
      hasMoon: true
    },
    {
      id: 'mars',
      name: 'Марс',
      tag: 'КАМЕНИСТАЯ ПЛАНЕТА',
      composition: 'Каменистая планета с железо-сульфидным ядром, поверхностью богатой оксидом железа и разрежённой атмосферой из CO₂.',
      discovered: 'Известен с древности (описан астрономами Древнего Египта и Вавилона)',
      description: 'Красная планета, получившая ржавый оттенок из-за железной пыли, покрывающей её пустыни и каньоны. Здесь возвышается вулкан Олимп высотой 21 км — самая высокая гора в Солнечной системе. Когда-то по поверхности Марса текли реки, а сегодня на полюсах сохранились ледяные шапки.',
      orbitR: 186,
      radius: 8.2,
      speed: 0.25,
      spinSpeed: 0.85,
      angle0: 5.5,
      color: '#c2410c',
      accent: '#fb923c'
    },
    {
      id: 'jupiter',
      name: 'Юпитер',
      tag: 'ГАЗОВЫЙ ГИГАНТ',
      composition: 'Газовый гигант: преимущественно водород (~89%) и гелий (~10%), с глубоким слоем жидкого металлического водорода.',
      discovered: 'Известен с древности (четыре крупнейшие луны открыл Галилей в 1610 году)',
      description: 'Крупнейшая планета Солнечной системы — она тяжелее всех остальных планет вместе взятых более чем в два раза. По её полосатым облакам уже несколько столетий бушует Большое Красное Пятно — гигантский антициклон шире Земли. Вокруг Юпитера вращается почти сотня спутников, включая ледяную Европу.',
      orbitR: 256,
      radius: 21.5,
      speed: 0.145,
      spinSpeed: 1.55,
      angle0: 1.4,
      color: '#d97706',
      accent: '#fdba74'
    },
    {
      id: 'saturn',
      name: 'Сатурн',
      tag: 'ГАЗОВЫЙ ГИГАНТ',
      composition: 'Газовый гигант из водорода (~96%) и гелия (~3%), окружённый грандиозной системой колец из миллиардов частиц водяного льда и камня.',
      discovered: 'Известен с древности (кольца впервые увидел Галилей в 1610 году)',
      description: 'Жемчужина Солнечной системы с самыми яркими и широкими кольцами, протянувшимися на сотни тысяч километров при толщине всего в десятки метров. Средняя плотность Сатурна ниже плотности воды, а на его северном полюсе бушует загадочный шестиугольный шторм. Его крупнейший спутник Титан обладает плотной атмосферой и метановыми морями.',
      orbitR: 332,
      radius: 17.5,
      speed: 0.105,
      spinSpeed: 1.35,
      angle0: 3.4,
      color: '#eab308',
      accent: '#fde047',
      hasRings: true
    },
    {
      id: 'uranus',
      name: 'Уран',
      tag: 'ЛЕДЯНОЙ ГИГАНТ',
      composition: 'Ледяной гигант: мантия из плотных «льдов» воды, аммиака и метана под атмосферой из водорода и гелия.',
      discovered: '13 марта 1781 года (Уильям Гершель — первая планета, открытая с помощью телескопа)',
      description: 'Уникальная планета, которая буквально «лежит на боку» с наклоном оси почти 98° и катится по своей орбите. Метан в верхних слоях атмосферы поглощает красный свет, придавая Урану холодный бирюзово-аквамариновый оттенок. У него есть тонкая система тёмных вертикальных колец и экстремально холодная атмосфера до −224 °C.',
      orbitR: 400,
      radius: 13.0,
      speed: 0.072,
      spinSpeed: -1.0,
      angle0: 0.4,
      color: '#22d3ee',
      accent: '#67e8f9',
      hasTiltRing: true
    },
    {
      id: 'neptune',
      name: 'Нептун',
      tag: 'ЛЕДЯНОЙ ГИГАНТ',
      composition: 'Ледяной гигант: вода, аммиак и метан под высоким давлением над каменным ядром, атмосфера из водорода, гелия и метана.',
      discovered: '23 сентября 1846 года (вычислен математически Урбеном Леверье и обнаружен Иоганном Галле)',
      description: 'Самая дальняя большая планета системы, ставшая триумфом науки — её существование предсказали по гравитационным расчётам до того, как увидели в телескоп. В его глубокой сапфировой атмосфере дуют самые быстрые ветры в Солнечной системе — свыше 2 100 км/ч. Один год на Нептуне длится целых 165 земных лет.',
      orbitR: 462,
      radius: 12.6,
      speed: 0.052,
      spinSpeed: 1.05,
      angle0: 5.0,
      color: '#1d4ed8',
      accent: '#60a5fa'
    }
  ];

  // State
  let isOpen = false;
  let rafId = null;
  let canvas = null;
  let ctx = null;
  let simTime = 0;
  let lastNow = 0;
  let isPaused = false;
  let selectedId = null; // null = full overview

  // Camera state (world space -> screen space)
  const cam = {
    x: 0,
    y: 0,
    zoom: 0.72,
    tx: 0,
    ty: 0,
    tzoom: 0.72,
    tilt: 0.54,      // orbital ellipse compression (perspective feel)
    ttilt: 0.54,
    rotOffset: 0,    // horizontal camera orbit rotation
    trotOffset: 0
  };

  // Pointer drag / pinch state
  let dragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  const activePointers = new Map();

  // Background stars & asteroid belt (generated once)
  const bgStars = [];
  for (let i = 0; i < 240; i++) {
    bgStars.push({
      x: Math.random(),
      y: Math.random(),
      r: 0.45 + Math.random() * 1.45,
      a: 0.22 + Math.random() * 0.72,
      tw: 1.2 + Math.random() * 2.8,
      ph: Math.random() * Math.PI * 2,
      hue: i % 5 === 0 ? '#c4b5fd' : (i % 7 === 0 ? '#bae6fd' : '#ffffff')
    });
  }
  const asteroids = [];
  for (let i = 0; i < 150; i++) {
    asteroids.push({
      r: 208 + Math.random() * 24,
      a: Math.random() * Math.PI * 2,
      spd: 0.16 + Math.random() * 0.06,
      sz: 0.6 + Math.random() * 1.3,
      op: 0.18 + Math.random() * 0.38
    });
  }

  // Screen positions cache for accurate hit-testing
  const screenCache = new Map();

  // Typewriter controller
  let typeTimer = null;

  function computeOverviewZoom() {
    if (!canvas) return 0.7;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const fitX = (vw * 0.44) / 485;
    const fitY = (vh * 0.38) / (485 * 0.56);
    return Math.max(0.34, Math.min(1.02, Math.min(fitX, fitY)));
  }

  function getBodyWorldPos(body, t) {
    if (body.orbitR === 0) return { x: 0, y: 0, z: 0, ang: 0 };
    const ang = body.angle0 + t * body.speed + cam.rotOffset;
    const x = Math.cos(ang) * body.orbitR;
    const y = Math.sin(ang) * body.orbitR * cam.tilt;
    const z = Math.sin(ang); // -1 (far back) .. +1 (near front)
    return { x, y, z, ang };
  }

  function worldToScreen(wx, wy, vw, vh) {
    return {
      sx: vw * 0.5 + (wx - cam.x) * cam.zoom,
      sy: vh * 0.5 + (wy - cam.y) * cam.zoom
    };
  }

  function selectBody(id) {
    selectedId = id;
    if (typeof window.haptic === 'function') window.haptic('selection');

    const navBtns = document.querySelectorAll('.solar-nav-btn');
    navBtns.forEach((b) => b.classList.toggle('active', b.dataset.bodyId === (id || 'overview')));

    const overviewBtn = document.getElementById('solar-overview-btn');
    if (overviewBtn) overviewBtn.classList.toggle('is-highlighted', Boolean(id));

    if (!id) {
      cam.tx = 0;
      cam.ty = 0;
      cam.tzoom = computeOverviewZoom();
      cam.ttilt = 0.54;
      hideLogbook();
      return;
    }

    const body = BODIES.find((b) => b.id === id);
    if (!body) return;

    const vw = window.innerWidth;
    const targetVisualR = vw < 680 ? 52 : 76;
    cam.tzoom = Math.max(1.4, Math.min(8.5, targetVisualR / body.radius));
    cam.ttilt = 0.54;
    showLogbook(body);
  }

  function hideLogbook() {
    clearTimeout(typeTimer);
    const panel = document.getElementById('solar-logbook');
    if (panel) panel.classList.remove('is-open');
  }

  function showLogbook(body) {
    const panel = document.getElementById('solar-logbook');
    if (!panel) return;
    clearTimeout(typeTimer);

    const tagEl = document.getElementById('log-tag');
    const nameEl = document.getElementById('log-name');
    const compEl = document.getElementById('log-comp');
    const discEl = document.getElementById('log-disc');
    const descEl = document.getElementById('log-desc');
    const dotEl = document.getElementById('log-dot');
    const idCodeEl = document.getElementById('log-code');

    if (dotEl) {
      dotEl.style.background = body.accent;
      dotEl.style.boxShadow = `0 0 12px ${body.accent}`;
    }
    if (idCodeEl) {
      const idx = BODIES.findIndex((b) => b.id === body.id);
      idCodeEl.textContent = `OBJ-0${idx} // ${body.id.toUpperCase()}`;
    }
    if (tagEl) tagEl.textContent = body.tag;
    if (nameEl) nameEl.textContent = body.name;

    compEl.textContent = '';
    discEl.textContent = '';
    descEl.textContent = '';
    panel.classList.add('is-open');

    // Smooth sequential typewriter across the 3 structured fields
    const queue = [
      { el: compEl, text: body.composition, speed: 10 },
      { el: discEl, text: body.discovered, speed: 12 },
      { el: descEl, text: body.description, speed: 8 }
    ];

    let qIdx = 0;
    let cIdx = 0;

    const tickType = () => {
      if (qIdx >= queue.length) return;
      const item = queue[qIdx];
      // Type 2 chars per tick for snappy, fluid starship terminal feel
      cIdx = Math.min(item.text.length, cIdx + 2);
      const cursor = cIdx < item.text.length ? '▌' : '';
      item.el.textContent = item.text.slice(0, cIdx) + cursor;

      if (cIdx >= item.text.length) {
        item.el.textContent = item.text;
        qIdx += 1;
        cIdx = 0;
        typeTimer = setTimeout(tickType, 75);
      } else {
        typeTimer = setTimeout(tickType, item.speed);
      }
    };
    typeTimer = setTimeout(tickType, 140);
  }

  // ===== Procedural 3D-Shaded Celestial Body Renderers =====
  function drawSun(c, sx, sy, r, t, dimAlpha) {
    c.save();
    c.globalAlpha = dimAlpha;

    // Outer wide solar corona
    const corona = c.createRadialGradient(sx, sy, r * 0.65, sx, sy, r * 3.4);
    corona.addColorStop(0, 'rgba(255, 224, 130, 0.58)');
    corona.addColorStop(0.28, 'rgba(251, 146, 60, 0.28)');
    corona.addColorStop(0.62, 'rgba(234, 88, 12, 0.08)');
    corona.addColorStop(1, 'rgba(234, 88, 12, 0)');
    c.beginPath();
    c.arc(sx, sy, r * 3.4, 0, Math.PI * 2);
    c.fillStyle = corona;
    c.fill();

    // Solar photosphere sphere
    const sunGrad = c.createRadialGradient(sx - r * 0.22, sy - r * 0.22, r * 0.08, sx, sy, r);
    sunGrad.addColorStop(0, '#fffbeb');
    sunGrad.addColorStop(0.32, '#fde047');
    sunGrad.addColorStop(0.72, '#f97316');
    sunGrad.addColorStop(1, '#c2410c');
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.fillStyle = sunGrad;
    c.fill();

    // Animated solar plasma granulation & flares clipped inside sun
    c.save();
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.clip();
    const spin = t * 0.25;
    for (let i = 0; i < 9; i++) {
      const a = spin + i * 0.78;
      const fx = sx + Math.cos(a) * r * 0.45 * Math.sin(i * 1.7 + t * 0.3);
      const fy = sy + Math.sin(a * 1.3) * r * 0.48;
      const fr = r * (0.22 + (i % 3) * 0.08);
      const fg = c.createRadialGradient(fx, fy, 0, fx, fy, fr);
      fg.addColorStop(0, i % 2 === 0 ? 'rgba(255, 251, 235, 0.38)' : 'rgba(194, 65, 12, 0.28)');
      fg.addColorStop(1, 'rgba(255, 180, 50, 0)');
      c.fillStyle = fg;
      c.beginPath();
      c.arc(fx, fy, fr, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();

    c.restore();
  }

  function drawRingHalf(c, sx, sy, r, innerK, outerK, tiltRad, colorStops, isFront, alpha) {
    c.save();
    c.translate(sx, sy);
    c.rotate(tiltRad);
    c.scale(1, 0.34);
    c.globalAlpha = alpha;

    const startA = isFront ? 0 : Math.PI;
    const endA = isFront ? Math.PI : Math.PI * 2;

    for (let i = 0; i < colorStops.length; i++) {
      const band = colorStops[i];
      const midR = r * (innerK + (outerK - innerK) * band.pos);
      const bandW = r * (outerK - innerK) * band.w;
      c.beginPath();
      c.arc(0, 0, midR, startA, endA);
      c.strokeStyle = band.col;
      c.lineWidth = Math.max(1.2, bandW);
      c.stroke();
    }
    c.restore();
  }

  function drawPlanet(c, body, sx, sy, r, sunSx, sunSy, t, dimAlpha, isSelected) {
    const spin = (t * body.spinSpeed) % (Math.PI * 2);

    // Direction toward the Sun for true directional 3D lighting
    const lx = sunSx - sx;
    const ly = sunSy - sy;
    const lLen = Math.hypot(lx, ly) || 1;
    const ndx = lx / lLen;
    const ndy = ly / lLen;

    const saturnRings = [
      { pos: 0.14, w: 0.22, col: 'rgba(180, 155, 115, 0.36)' },
      { pos: 0.42, w: 0.26, col: 'rgba(238, 215, 168, 0.74)' },
      { pos: 0.70, w: 0.18, col: 'rgba(212, 185, 136, 0.56)' },
      { pos: 0.90, w: 0.14, col: 'rgba(248, 232, 196, 0.40)' }
    ];
    const uranusRings = [
      { pos: 0.50, w: 0.24, col: 'rgba(165, 243, 252, 0.28)' }
    ];

    // Back half of rings (behind planet)
    if (body.hasRings) {
      drawRingHalf(c, sx, sy, r, 1.32, 2.38, -0.34, saturnRings, false, dimAlpha);
    } else if (body.hasTiltRing) {
      drawRingHalf(c, sx, sy, r, 1.38, 1.72, 1.18, uranusRings, false, dimAlpha);
    }

    c.save();
    c.globalAlpha = dimAlpha;

    // Soft outer atmospheric halo when zoomed or selected
    if (isSelected || r > 12) {
      const halo = c.createRadialGradient(sx, sy, r * 0.85, sx, sy, r * 1.55);
      halo.addColorStop(0, `${body.accent}44`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      c.beginPath();
      c.arc(sx, sy, r * 1.55, 0, Math.PI * 2);
      c.fillStyle = halo;
      c.fill();
    }

    // Clip planet sphere for rotating surface details
    c.save();
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.clip();

    // Base sphere color
    if (body.id === 'mercury') {
      c.fillStyle = '#9ca3af';
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
      // Rotating craters
      for (let i = 0; i < 7; i++) {
        const cxOff = Math.sin(spin + i * 1.1) * r * 0.72;
        const cyOff = Math.cos(i * 2.1) * r * 0.58;
        c.beginPath();
        c.arc(sx + cxOff, sy + cyOff, r * (0.14 + (i % 3) * 0.06), 0, Math.PI * 2);
        c.fillStyle = i % 2 === 0 ? 'rgba(63, 63, 70, 0.42)' : 'rgba(228, 228, 231, 0.28)';
        c.fill();
      }
    } else if (body.id === 'venus') {
      const vg = c.createLinearGradient(sx, sy - r, sx, sy + r);
      vg.addColorStop(0, '#fef3c7');
      vg.addColorStop(0.35, '#e6b87d');
      vg.addColorStop(0.68, '#c28546');
      vg.addColorStop(1, '#f5d0a1');
      c.fillStyle = vg;
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
      // Swirling cloud bands
      for (let i = -2; i <= 2; i++) {
        const shift = Math.sin(spin + i) * r * 0.35;
        c.beginPath();
        c.ellipse(sx + shift, sy + i * r * 0.34, r * 1.25, r * 0.14, 0.12, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255, 248, 220, 0.22)';
        c.fill();
      }
    } else if (body.id === 'earth') {
      // Deep ocean blue
      const eg = c.createRadialGradient(sx, sy, r * 0.1, sx, sy, r);
      eg.addColorStop(0, '#38bdf8');
      eg.addColorStop(0.55, '#1d4ed8');
      eg.addColorStop(1, '#1e3a8a');
      c.fillStyle = eg;
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
      // Rotating emerald continents
      const conts = [
        { phase: 0.2, y: -0.22, rx: 0.42, ry: 0.26 },
        { phase: 1.9, y: 0.15, rx: 0.34, ry: 0.32 },
        { phase: 3.6, y: -0.10, rx: 0.48, ry: 0.22 },
        { phase: 5.1, y: 0.28, rx: 0.30, ry: 0.20 }
      ];
      for (const ct of conts) {
        const a = spin + ct.phase;
        if (Math.cos(a) > -0.35) {
          const px = sx + Math.sin(a) * r * 0.85;
          const py = sy + ct.y * r;
          const wScale = Math.max(0.22, Math.cos(a));
          c.beginPath();
          c.ellipse(px, py, r * ct.rx * wScale, r * ct.ry, 0.2, 0, Math.PI * 2);
          c.fillStyle = '#22c55e';
          c.fill();
        }
      }
      // Polar ice caps
      c.fillStyle = 'rgba(248, 250, 252, 0.78)';
      c.beginPath();
      c.ellipse(sx, sy - r * 0.92, r * 0.48, r * 0.16, 0, 0, Math.PI * 2);
      c.fill();
      // Subtle swirling white clouds
      for (let i = 0; i < 4; i++) {
        const px = sx + Math.sin(spin * 1.15 + i * 1.6) * r * 0.7;
        c.beginPath();
        c.ellipse(px, sy + (i - 1.5) * r * 0.36, r * 0.42, r * 0.08, -0.1, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255, 255, 255, 0.32)';
        c.fill();
      }
    } else if (body.id === 'mars') {
      c.fillStyle = '#c2410c';
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
      // Darker basalt regions
      for (let i = 0; i < 5; i++) {
        const px = sx + Math.sin(spin + i * 1.3) * r * 0.72;
        const py = sy + Math.cos(i * 2.2) * r * 0.44;
        c.beginPath();
        c.ellipse(px, py, r * 0.36, r * 0.22, 0.3, 0, Math.PI * 2);
        c.fillStyle = 'rgba(124, 45, 18, 0.45)';
        c.fill();
      }
      // Small white north polar cap
      c.fillStyle = 'rgba(255, 247, 237, 0.72)';
      c.beginPath();
      c.ellipse(sx, sy - r * 0.93, r * 0.32, r * 0.11, 0, 0, Math.PI * 2);
      c.fill();
    } else if (body.id === 'jupiter') {
      const jg = c.createLinearGradient(sx, sy - r, sx, sy + r);
      jg.addColorStop(0.00, '#a88c6f');
      jg.addColorStop(0.18, '#f5e6d3');
      jg.addColorStop(0.32, '#c2713a');
      jg.addColorStop(0.48, '#f7ead9');
      jg.addColorStop(0.62, '#b45309');
      jg.addColorStop(0.78, '#ecd9c2');
      jg.addColorStop(1.00, '#8c6d53');
      c.fillStyle = jg;
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
      // Rotating Great Red Spot
      const grsA = spin;
      if (Math.cos(grsA) > -0.25) {
        const gx = sx + Math.sin(grsA) * r * 0.78;
        const gy = sy + r * 0.24;
        c.beginPath();
        c.ellipse(gx, gy, r * 0.26 * Math.max(0.25, Math.cos(grsA)), r * 0.15, 0, 0, Math.PI * 2);
        c.fillStyle = '#dc2626';
        c.fill();
        c.strokeStyle = 'rgba(254, 215, 170, 0.65)';
        c.lineWidth = Math.max(0.8, r * 0.04);
        c.stroke();
      }
    } else if (body.id === 'saturn') {
      const sg = c.createLinearGradient(sx, sy - r, sx, sy + r);
      sg.addColorStop(0.00, '#a89060');
      sg.addColorStop(0.24, '#f4e3b8');
      sg.addColorStop(0.48, '#d9bc7a');
      sg.addColorStop(0.72, '#efe0b9');
      sg.addColorStop(1.00, '#9c824c');
      c.fillStyle = sg;
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
    } else if (body.id === 'uranus') {
      const ug = c.createLinearGradient(sx, sy - r, sx, sy + r);
      ug.addColorStop(0, '#cffafe');
      ug.addColorStop(0.5, '#22d3ee');
      ug.addColorStop(1, '#0891b2');
      c.fillStyle = ug;
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
    } else {
      // Neptune
      const ng = c.createLinearGradient(sx, sy - r, sx, sy + r);
      ng.addColorStop(0, '#60a5fa');
      ng.addColorStop(0.4, '#2563eb');
      ng.addColorStop(0.75, '#1e3a8a');
      ng.addColorStop(1, '#172554');
      c.fillStyle = ng;
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
      const stX = sx + Math.sin(spin) * r * 0.65;
      c.beginPath();
      c.ellipse(stX, sy + r * 0.18, r * 0.24, r * 0.11, 0, 0, Math.PI * 2);
      c.fillStyle = 'rgba(191, 219, 254, 0.35)';
      c.fill();
    }

    // TRUE 3D Directional Solar Illumination + Dark Space Terminator Shadow
    const lightCx = sx + ndx * r * 0.42;
    const lightCy = sy + ndy * r * 0.42;
    const shade = c.createRadialGradient(lightCx, lightCy, r * 0.12, sx - ndx * r * 0.25, sy - ndy * r * 0.25, r * 1.48);
    shade.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    shade.addColorStop(0.48, 'rgba(0, 0, 0, 0)');
    shade.addColorStop(0.80, 'rgba(2, 4, 14, 0.62)');
    shade.addColorStop(1, 'rgba(2, 4, 14, 0.88)');
    c.fillStyle = shade;
    c.fillRect(sx - r, sy - r, r * 2, r * 2);

    // Subtle atmospheric sunlit rim crescent
    c.beginPath();
    c.arc(sx, sy, r - 0.6, 0, Math.PI * 2);
    c.strokeStyle = `${body.accent}55`;
    c.lineWidth = Math.max(1, r * 0.07);
    c.stroke();

    c.restore(); // end sphere clip

    // Front half of rings (in front of planet)
    if (body.hasRings) {
      drawRingHalf(c, sx, sy, r, 1.32, 2.38, -0.34, saturnRings, true, dimAlpha);
    } else if (body.hasTiltRing) {
      drawRingHalf(c, sx, sy, r, 1.38, 1.72, 1.18, uranusRings, true, dimAlpha);
    }

    // Earth's orbiting Moon
    if (body.hasMoon) {
      const mAng = t * 2.1;
      const mx = sx + Math.cos(mAng) * r * 1.95;
      const my = sy + Math.sin(mAng) * r * 1.95 * 0.45;
      const mr = Math.max(1.8, r * 0.22);
      c.beginPath();
      c.arc(mx, my, mr, 0, Math.PI * 2);
      c.fillStyle = '#e2e8f0';
      c.fill();
    }

    // Subtle planet label in overview mode
    if (!selectedId && r > 3.5) {
      c.font = '600 11px system-ui, -apple-system, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.fillStyle = 'rgba(226, 232, 255, 0.72)';
      c.fillText(body.name, sx, sy + r + (body.hasRings ? r * 0.35 : 5));
    }

    // Sci-fi targeting reticle ring when focused
    if (isSelected) {
      c.save();
      c.translate(sx, sy);
      c.rotate(t * 0.35);
      c.beginPath();
      c.setLineDash([8, 8]);
      c.arc(0, 0, r * (body.hasRings ? 2.55 : 1.38), 0, Math.PI * 2);
      c.strokeStyle = 'rgba(103, 232, 249, 0.42)';
      c.lineWidth = 1.2;
      c.stroke();
      c.restore();
    }

    c.restore();
  }

  function renderFrame(now) {
    if (!isOpen) return;
    rafId = requestAnimationFrame(renderFrame);

    if (!lastNow) lastNow = now;
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    if (!isPaused) {
      simTime += dt;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const needW = Math.round(vw * dpr);
    const needH = Math.round(vh * dpr);
    if (canvas.width !== needW || canvas.height !== needH) {
      canvas.width = needW;
      canvas.height = needH;
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Update target camera position if locked onto a moving planet!
    if (selectedId) {
      const sel = BODIES.find((b) => b.id === selectedId);
      if (sel) {
        const wp = getBodyWorldPos(sel, simTime);
        // Offset slightly so the Ship's Logbook HUD never covers the planet!
        const offsetScreenX = vw >= 760 ? -155 : 0;
        const offsetScreenY = vw >= 760 ? -10 : -vh * 0.14;
        cam.tx = wp.x - offsetScreenX / cam.tzoom;
        cam.ty = wp.y - offsetScreenY / cam.tzoom;
      }
    }

    // Smooth cinematic camera spring interpolation
    const ease = 1 - Math.exp(-dt * 5.2);
    cam.x += (cam.tx - cam.x) * ease;
    cam.y += (cam.ty - cam.y) * ease;
    cam.zoom += (cam.tzoom - cam.zoom) * ease;
    cam.tilt += (cam.ttilt - cam.tilt) * ease;
    cam.rotOffset += (cam.trotOffset - cam.rotOffset) * ease;

    // 1. Deep space backdrop + subtle nebula clouds
    const bg = ctx.createRadialGradient(vw * 0.5, vh * 0.45, 20, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.85);
    bg.addColorStop(0, '#0c0824');
    bg.addColorStop(0.45, '#050414');
    bg.addColorStop(1, '#020108');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, vw, vh);

    // Soft cosmic violet & cyan nebula wisps
    const neb1 = ctx.createRadialGradient(vw * 0.22, vh * 0.28, 10, vw * 0.22, vh * 0.28, vw * 0.42);
    neb1.addColorStop(0, 'rgba(124, 58, 237, 0.14)');
    neb1.addColorStop(1, 'rgba(124, 58, 237, 0)');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, vw, vh);

    const neb2 = ctx.createRadialGradient(vw * 0.78, vh * 0.70, 10, vw * 0.78, vh * 0.70, vw * 0.44);
    neb2.addColorStop(0, 'rgba(6, 182, 212, 0.11)');
    neb2.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, vw, vh);

    // 2. Parallax twinkling starfield
    const parX = -cam.x * 0.035;
    const parY = -cam.y * 0.035;
    for (let i = 0; i < bgStars.length; i++) {
      const st = bgStars[i];
      const sx = ((st.x * vw + parX) % vw + vw) % vw;
      const sy = ((st.y * vh + parY) % vh + vh) % vh;
      const tw = 0.55 + 0.45 * Math.sin(now * 0.001 * st.tw + st.ph);
      ctx.globalAlpha = st.a * tw;
      ctx.fillStyle = st.hue;
      ctx.beginPath();
      ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. Orbital ellipses
    const sunScreen = worldToScreen(0, 0, vw, vh);
    for (let i = 1; i < BODIES.length; i++) {
      const b = BODIES[i];
      const isFocused = selectedId === b.id;
      const orbAlpha = selectedId ? (isFocused ? 0.45 : 0.10) : 0.22;
      ctx.beginPath();
      ctx.ellipse(
        sunScreen.sx,
        sunScreen.sy,
        b.orbitR * cam.zoom,
        b.orbitR * cam.tilt * cam.zoom,
        0,
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = isFocused ? `${b.accent}` : 'rgba(165, 180, 252, 0.75)';
      ctx.globalAlpha = orbAlpha;
      ctx.lineWidth = isFocused ? 1.5 : 1;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 4. Subtle Asteroid Belt between Mars & Jupiter
    const beltAlpha = selectedId ? 0.22 : 0.75;
    ctx.fillStyle = '#cbd5e1';
    for (let i = 0; i < asteroids.length; i++) {
      const a = asteroids[i];
      const ang = a.a + simTime * a.spd * 0.35 + cam.rotOffset;
      const wx = Math.cos(ang) * a.r;
      const wy = Math.sin(ang) * a.r * cam.tilt;
      const pt = worldToScreen(wx, wy, vw, vh);
      if (pt.sx < -10 || pt.sx > vw + 10 || pt.sy < -10 || pt.sy > vh + 10) continue;
      ctx.globalAlpha = a.op * beltAlpha;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, Math.max(0.6, a.sz * Math.min(1.4, cam.zoom)), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 5. Depth-sort Sun + all 8 planets (back-to-front by z)
    const drawList = BODIES.map((body) => {
      const wp = getBodyWorldPos(body, simTime);
      const sp = worldToScreen(wp.x, wp.y, vw, vh);
      const sr = Math.max(3, body.radius * cam.zoom);
      screenCache.set(body.id, { sx: sp.sx, sy: sp.sy, r: sr });
      return { body, sx: sp.sx, sy: sp.sy, r: sr, z: wp.z };
    });
    drawList.sort((a, b) => a.z - b.z);

    for (let i = 0; i < drawList.length; i++) {
      const item = drawList[i];
      const isSel = selectedId === item.body.id;
      const dim = selectedId ? (isSel ? 1 : 0.32) : 1;
      if (item.body.isSun) {
        drawSun(ctx, item.sx, item.sy, item.r, simTime, dim);
      } else {
        drawPlanet(ctx, item.body, item.sx, item.sy, item.r, sunScreen.sx, sunScreen.sy, simTime, dim, isSel);
      }
    }

    ctx.restore();
  }

  function handleCanvasClick(clientX, clientY) {
    let bestId = null;
    let bestDist = Infinity;
    for (const body of BODIES) {
      const sc = screenCache.get(body.id);
      if (!sc) continue;
      const hitR = Math.max(24, sc.r * (body.hasRings ? 1.8 : 1.35));
      const d = Math.hypot(clientX - sc.sx, clientY - sc.sy);
      if (d <= hitR && d < bestDist) {
        bestDist = d;
        bestId = body.id;
      }
    }
    if (bestId) {
      selectBody(bestId);
    }
  }

  function bindCanvasInteractions() {
    if (!canvas || canvas.dataset.bound) return;
    canvas.dataset.bound = '1';

    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 1) {
        dragging = true;
        dragMoved = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        lastPtrX = e.clientX;
        lastPtrY = e.clientY;
      } else if (activePointers.size === 2) {
        dragging = false;
        const pts = Array.from(activePointers.values());
        pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
        pinchStartZoom = cam.tzoom;
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        cam.tzoom = Math.max(0.28, Math.min(8.5, pinchStartZoom * (dist / pinchStartDist)));
        return;
      }

      if (!dragging) return;
      const dx = e.clientX - lastPtrX;
      const dy = e.clientY - lastPtrY;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      if (Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 6) {
        dragMoved = true;
      }

      if (!selectedId) {
        // Pan & gently tilt in overview mode
        cam.tx -= dx / cam.zoom;
        cam.ty -= dy / cam.zoom;
        cam.tx = Math.max(-560, Math.min(560, cam.tx));
        cam.ty = Math.max(-420, Math.min(420, cam.ty));
      } else {
        // Orbit camera angle slightly around system when dragging
        cam.trotOffset += dx * 0.003;
      }
    });

    const endPtr = (e) => {
      if (activePointers.size === 1 && dragging && !dragMoved) {
        handleCanvasClick(e.clientX, e.clientY);
      }
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) dragging = false;
    };

    canvas.addEventListener('pointerup', endPtr);
    canvas.addEventListener('pointercancel', endPtr);

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 0.88 : 1.14;
      cam.tzoom = Math.max(0.28, Math.min(8.5, cam.tzoom * factor));
    }, { passive: false });
  }

  function buildPlanetNav() {
    const navEl = document.getElementById('solar-nav');
    if (!navEl || navEl.childElementCount > 0) return;

    navEl.innerHTML = BODIES.map((b) => `
      <button type="button" class="solar-nav-btn" data-body-id="${b.id}">
        <span class="solar-nav-dot" style="background:${b.accent};box-shadow:0 0 8px ${b.accent}"></span>
        <span>${b.name}</span>
      </button>
    `).join('');

    navEl.querySelectorAll('.solar-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bodyId;
        selectBody(id === selectedId ? null : id);
      });
    });
  }

  function openSolarSystem() {
    const overlay = document.getElementById('solar-overlay');
    canvas = document.getElementById('solar-canvas');
    if (!overlay || !canvas) return;
    ctx = canvas.getContext('2d');

    buildPlanetNav();
    bindCanvasInteractions();

    isOpen = true;
    isPaused = false;
    selectedId = null;
    lastNow = 0;

    const z0 = computeOverviewZoom();
    cam.x = 0;
    cam.y = 0;
    cam.tx = 0;
    cam.ty = 0;
    cam.zoom = z0 * 0.72; // gentle zoom-in reveal
    cam.tzoom = z0;
    cam.tilt = 0.54;
    cam.ttilt = 0.54;

    hideLogbook();
    document.querySelectorAll('.solar-nav-btn').forEach((b) => b.classList.remove('active'));
    const pauseBtn = document.getElementById('solar-pause-btn');
    if (pauseBtn) pauseBtn.textContent = '⏸';

    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('is-visible'));
    document.body.style.overflow = 'hidden';

    if (typeof window.haptic === 'function') window.haptic('medium');
    rafId = requestAnimationFrame(renderFrame);
  }

  function closeSolarSystem() {
    const overlay = document.getElementById('solar-overlay');
    if (!overlay) return;
    isOpen = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    clearTimeout(typeTimer);
    overlay.classList.remove('is-visible');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!isOpen) overlay.hidden = true;
    }, 280);
  }

  function initSolarSystemUI() {
    const openBtn = document.getElementById('open-solar-btn');
    const backBtn = document.getElementById('solar-back-btn');
    const overviewBtn = document.getElementById('solar-overview-btn');
    const zoomInBtn = document.getElementById('solar-zoom-in');
    const zoomOutBtn = document.getElementById('solar-zoom-out');
    const pauseBtn = document.getElementById('solar-pause-btn');
    const closeLogBtn = document.getElementById('solar-log-close');

    if (openBtn) openBtn.addEventListener('click', openSolarSystem);
    if (backBtn) backBtn.addEventListener('click', closeSolarSystem);
    if (overviewBtn) overviewBtn.addEventListener('click', () => selectBody(null));
    if (closeLogBtn) closeLogBtn.addEventListener('click', () => selectBody(null));

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        cam.tzoom = Math.min(8.5, cam.tzoom * 1.32);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        cam.tzoom = Math.max(0.28, cam.tzoom * 0.76);
      });
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        pauseBtn.textContent = isPaused ? '▶' : '⏸';
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        if (selectedId) selectBody(null);
        else closeSolarSystem();
      }
    });
  }

  window.addEventListener('DOMContentLoaded', initSolarSystemUI);
  window.openSolarSystem = openSolarSystem;
  window.closeSolarSystem = closeSolarSystem;
})();
