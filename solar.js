/* ===== Minimalist 3D Solar System + Fisheye Black Hole + Deep-Space Galaxies ===== */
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
      incl: 0,
      radius: 36,
      speed: 0,
      angle0: 0,
      litCol: '#fffbeb',
      midCol: '#f59e0b',
      darkCol: '#b45309',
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
      orbitR: 74,
      incl: 0.12,
      radius: 6.4,
      speed: 0.62,
      angle0: 0.8,
      litCol: '#e7e5e4',
      midCol: '#a8a29e',
      darkCol: '#292524',
      accent: '#d6d3d1'
    },
    {
      id: 'venus',
      name: 'Венера',
      tag: 'КАМЕНИСТАЯ ПЛАНЕТА',
      composition: 'Каменистая планета (железное ядро, базальтовая кора) под плотной атмосферой из углекислого газа и облаков серной кислоты.',
      discovered: 'Известна с древности (самый яркий объект на небе после Солнца и Луны)',
      description: 'Экстремальный парниковый эффект делает Венеру самой горячей планетой системы — на поверхности стабильно около +465 °C. Она вращается вокруг своей оси в обратную сторону, так что Солнце там встаёт на западе. Густая золотистая облачность полностью скрывает вулканические равнины.',
      orbitR: 110,
      incl: 0.06,
      radius: 9.4,
      speed: 0.44,
      angle0: 2.3,
      litCol: '#fef3c7',
      midCol: '#e6b26f',
      darkCol: '#451a03',
      accent: '#fde68a'
    },
    {
      id: 'earth',
      name: 'Земля',
      tag: 'КАМЕНИСТАЯ ПЛАНЕТА',
      composition: 'Каменистая планета: железо-никелевое ядро, силикатная мантия, 71% поверхности покрыто жидкой водой, атмосфера из азота (78%) и кислорода (21%).',
      discovered: 'Наш родной мир (как планета осмыслена в XVI веке)',
      description: 'Единственное известное место во Вселенной, где существует жизнь и океаны жидкой воды на поверхности. Мощное магнитное поле и озоновый слой надёжно защищают биосферу от солнечной радиации. Крупный спутник Луна стабилизирует наклон оси, сохраняя мягкую смену времён года.',
      orbitR: 154,
      incl: 0.0,
      radius: 10.6,
      speed: 0.34,
      angle0: 4.1,
      litCol: '#7dd3fc',
      midCol: '#2563eb',
      darkCol: '#0a1638',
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
      orbitR: 198,
      incl: 0.035,
      radius: 8.4,
      speed: 0.25,
      angle0: 5.5,
      litCol: '#fdba74',
      midCol: '#dc4a1c',
      darkCol: '#380e06',
      accent: '#fb923c'
    },
    {
      id: 'jupiter',
      name: 'Юпитер',
      tag: 'ГАЗОВЫЙ ГИГАНТ',
      composition: 'Газовый гигант: преимущественно водород (~89%) и гелий (~10%), с глубоким слоем жидкого металлического водорода.',
      discovered: 'Известен с древности (четыре крупнейшие луны открыл Галилей в 1610 году)',
      description: 'Крупнейшая планета Солнечной системы — она тяжелее всех остальных планет вместе взятых более чем в два раза. Её мощная атмосфера разделена на стремительные светлые и янтарные газовые пояса. Вокруг Юпитера вращается почти сотня спутников, включая подлёдный океан Европы.',
      orbitR: 270,
      incl: 0.025,
      radius: 22.0,
      speed: 0.145,
      angle0: 1.4,
      litCol: '#fde8cd',
      midCol: '#d48d55',
      darkCol: '#361a0a',
      accent: '#fdba74'
    },
    {
      id: 'saturn',
      name: 'Сатурн',
      tag: 'ГАЗОВЫЙ ГИГАНТ',
      composition: 'Газовый гигант из водорода (~96%) и гелия (~3%), окружённый грандиозной системой колец из миллиардов частиц водяного льда и камня.',
      discovered: 'Известен с древности (кольца впервые увидел Галилей в 1610 году)',
      description: 'Жемчужина Солнечной системы с самыми яркими и широкими кольцами, протянувшимися на сотни тысяч километров при толщине всего в десятки метров. Средняя плотность Сатурна ниже плотности воды, а на его северном полюсе бушует загадочный шестиугольный шторм. Его крупнейший спутник Титан обладает плотной атмосферой и метановыми морями.',
      orbitR: 352,
      incl: 0.045,
      radius: 18.0,
      speed: 0.105,
      angle0: 3.4,
      litCol: '#fef3c7',
      midCol: '#dbb968',
      darkCol: '#33240a',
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
      orbitR: 424,
      incl: 0.015,
      radius: 13.4,
      speed: 0.072,
      angle0: 0.4,
      litCol: '#cffafe',
      midCol: '#22d3ee',
      darkCol: '#072a36',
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
      orbitR: 488,
      incl: 0.032,
      radius: 13.0,
      speed: 0.052,
      angle0: 5.0,
      litCol: '#93c5fd',
      midCol: '#2563eb',
      darkCol: '#081236',
      accent: '#60a5fa'
    },
    {
      id: 'blackhole',
      name: 'Чёрная дыра',
      tag: 'АНОМАЛИЯ · СВЕРХМАССИВНАЯ ЧЁРНАЯ ДЫРА',
      composition: 'Гравитационная сингулярность за горизонтом событий, окружённая раскалённым аккреционным диском из плазмы и фотонным кольцом.',
      discovered: 'Предсказана ОТО Эйнштейна (1915); первый прямой снимок горизонта событий получен телескопом EHT в 2019 году',
      description: 'Область пространства-времени с настолько чудовищной гравитацией, что её не способен покинуть даже свет. Огромная масса искривляет лучи вокруг себя, создавая эффект «рыбьего глаза» и сияющее гравитационное гало. Вблизи горизонта событий время для стороннего наблюдателя почти полностью останавливается.',
      orbitR: 585,
      incl: -0.15,
      radius: 25.0,
      speed: 0.022,
      angle0: 2.75,
      litCol: '#000000',
      midCol: '#000000',
      darkCol: '#000000',
      accent: '#fb923c',
      isBlackHole: true
    }
  ];

  // Runtime state
  let isOpen = false;
  let rafId = null;
  let canvas = null;
  let ctx = null;
  let simTime = 0;
  let lastNow = 0;
  let isPaused = false;
  let selectedId = null;
  let typeTimer = null;

  // True 3D Orbit Camera
  const cam = {
    x: 0, y: 0, z: 0,
    tx: 0, ty: 0, tz: 0,
    yaw: 0.45, tyaw: 0.45,
    pitch: 0.56, tpitch: 0.56,
    dist: 1180, tdist: 1180,
    bhWarp: 0 // 0..1 smooth fisheye/gravitational warp intensity near Black Hole!
  };

  let dragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let pinchStartDist = 0;
  let pinchStartCamDist = 1180;
  const activePointers = new Map();

  // ===== Rich Deep-Space 3D Starfield Dome (900 stars!) =====
  const stars3D = [];
  const starPalette = ['#ffffff', '#e0f2fe', '#ede9fe', '#fef3c7', '#bae6fd', '#f5d0fe'];
  for (let i = 0; i < 900; i++) {
    const u = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const bright = Math.random() > 0.92;
    stars3D.push({
      dx: s * Math.cos(phi),
      dy: u,
      dz: s * Math.sin(phi),
      r: bright ? (1.4 + Math.random() * 1.1) : (0.45 + Math.random() * 1.05),
      a: bright ? (0.72 + Math.random() * 0.28) : (0.20 + Math.random() * 0.62),
      tw: 0.8 + Math.random() * 2.6,
      ph: Math.random() * Math.PI * 2,
      col: starPalette[i % starPalette.length],
      flare: bright && i % 3 === 0
    });
  }

  // ===== Distant 3D Spiral Galaxies & Nebulae on the Celestial Sphere =====
  const galaxies3D = [
    { dx: -0.68, dy: 0.34, dz: -0.65, size: 135, tilt: -0.42, squash: 0.36, core: '#fef08a', arm1: 'rgba(168, 85, 247, 0.36)', arm2: 'rgba(56, 189, 248, 0.24)', isSpiral: true },
    { dx: 0.72,  dy: 0.22, dz: -0.66, size: 110, tilt: 0.55,  squash: 0.42, core: '#e0f2fe', arm1: 'rgba(56, 189, 248, 0.34)', arm2: 'rgba(99, 102, 241, 0.22)', isSpiral: true },
    { dx: 0.28,  dy: -0.44, dz: 0.85, size: 125, tilt: -0.25, squash: 0.32, core: '#fed7aa', arm1: 'rgba(244, 114, 182, 0.30)', arm2: 'rgba(139, 92, 246, 0.22)', isSpiral: true },
    { dx: -0.82, dy: -0.28, dz: 0.50, size: 95,  tilt: 0.78,  squash: 0.40, core: '#f5d0fe', arm1: 'rgba(192, 132, 252, 0.32)', arm2: 'rgba(34, 211, 238, 0.20)', isSpiral: true },
    { dx: 0.12,  dy: 0.78,  dz: -0.61, size: 220, tilt: 0.2,  squash: 0.65, core: 'rgba(124, 58, 237, 0.22)', arm1: 'rgba(6, 182, 212, 0.14)', arm2: 'rgba(0,0,0,0)', isSpiral: false },
    { dx: -0.42, dy: -0.65, dz: -0.63, size: 240, tilt: -0.5, squash: 0.60, core: 'rgba(236, 72, 153, 0.16)', arm1: 'rgba(99, 102, 241, 0.14)', arm2: 'rgba(0,0,0,0)', isSpiral: false }
  ];

  // 3D Asteroid Belt
  const asteroids3D = [];
  for (let i = 0; i < 180; i++) {
    asteroids3D.push({
      r: 220 + Math.random() * 28,
      yOff: (Math.random() - 0.5) * 18,
      a: Math.random() * Math.PI * 2,
      spd: 0.14 + Math.random() * 0.06,
      sz: 0.65 + Math.random() * 1.25,
      op: 0.18 + Math.random() * 0.40
    });
  }

  const screenCache = new Map();

  function computeOverviewDist() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minDim = Math.min(vw, vh);
    return Math.max(840, Math.min(1680, (1080 * 780) / Math.max(360, minDim)));
  }

  function getBodyWorld3D(body, t) {
    if (body.orbitR === 0) return { x: 0, y: 0, z: 0, ang: 0 };
    const ang = body.angle0 + t * body.speed;
    const x = Math.cos(ang) * body.orbitR;
    const z = Math.sin(ang) * body.orbitR;
    const y = Math.sin(ang + body.angle0) * body.orbitR * Math.sin(body.incl);
    return { x, y, z, ang };
  }

  // Compute true 3D world position of the camera lens (for Black Hole distance!)
  function getCameraWorldPos() {
    const cosY = Math.cos(cam.yaw);
    const sinY = Math.sin(cam.yaw);
    const cosP = Math.cos(cam.pitch);
    const sinP = Math.sin(cam.pitch);
    // Inverse of view rotation applied to (0, 0, cam.dist)
    const wy = cam.dist * sinP;
    const z1 = cam.dist * cosP;
    const wx = z1 * sinY;
    const wz = z1 * cosY;
    return { x: cam.x + wx, y: cam.y + wy, z: cam.z + wz };
  }

  function makeProjector(vw, vh, warpAmt, bhScreenPos) {
    // Wide-angle FOV shift when near Black Hole -> authentic fisheye lens feel!
    const baseFov = Math.min(vw, vh) * 0.92;
    const fov = baseFov * (1 - warpAmt * 0.34);
    const cosY = Math.cos(cam.yaw);
    const sinY = Math.sin(cam.yaw);
    const cosP = Math.cos(cam.pitch);
    const sinP = Math.sin(cam.pitch);

    const offX = selectedId ? (vw >= 760 ? -155 : 0) : 0;
    const offY = selectedId ? (vw >= 760 ? -6 : -vh * 0.13) : 0;
    const cx0 = vw * 0.5 + offX;
    const cy0 = vh * 0.5 + offY;
    const normR = Math.hypot(vw * 0.5, vh * 0.5) || 1;

    // Fisheye barrel distortion + gravitational Einstein-ring bend around Black Hole!
    function applyFisheye(sx, sy, skipLensing) {
      if (warpAmt <= 0.005) return { sx, sy, warpScale: 1 };

      // 1. Barrel fisheye distortion centered on the lens
      const dx = (sx - cx0) / normR;
      const dy = (sy - cy0) / normR;
      const r2 = dx * dx + dy * dy;
      const barrel = 1 + warpAmt * 0.58 * r2;
      let fx = cx0 + dx * barrel * normR;
      let fy = cy0 + dy * barrel * normR;

      // 2. Gravitational lensing push around Black Hole screen center (bends background stars/galaxies!)
      if (!skipLensing && bhScreenPos) {
        const bx = fx - bhScreenPos.sx;
        const by = fy - bhScreenPos.sy;
        const bd = Math.hypot(bx, by);
        const lensR = Math.max(45, bhScreenPos.r * 2.4);
        if (bd > 4 && bd < lensR * 3.8) {
          const push = (lensR * lensR * 0.52 * warpAmt) / (bd + lensR * 0.45);
          fx += (bx / bd) * push;
          fy += (by / bd) * push;
        }
      }
      return { sx: fx, sy: fy, warpScale: Math.min(1.45, barrel) };
    }

    return {
      fov,
      cosY, sinY, cosP, sinP,
      warpAmt,
      projectRaw(wx, wy, wz) {
        const rx = wx - cam.x;
        const ry = wy - cam.y;
        const rz = wz - cam.z;
        const x1 = rx * cosY - rz * sinY;
        const z1 = rx * sinY + rz * cosY;
        const y2 = ry * cosP - z1 * sinP;
        const z2 = ry * sinP + z1 * cosP;
        const depth = cam.dist - z2;
        if (depth < 18) return null;
        const scale = fov / depth;
        return {
          sx: cx0 + x1 * scale,
          sy: cy0 - y2 * scale,
          scale,
          depth,
          camX: x1,
          camY: y2,
          camZ: z2
        };
      },
      project(wx, wy, wz, skipLensing) {
        const p = this.projectRaw(wx, wy, wz);
        if (!p) return null;
        const w = applyFisheye(p.sx, p.sy, skipLensing);
        p.sx = w.sx;
        p.sy = w.sy;
        p.scale *= (1 + (w.warpScale - 1) * 0.35);
        return p;
      },
      projectDirection(dx, dy, dz) {
        const x1 = dx * cosY - dz * sinY;
        const z1 = dx * sinY + dz * cosY;
        const y2 = dy * cosP - z1 * sinP;
        const z2 = dy * sinP + z1 * cosP;
        if (z2 > 0.25) return null;
        const depth = Math.max(0.28, -z2);
        const scale = (fov * 0.95) / depth;
        const rawX = vw * 0.5 + x1 * scale;
        const rawY = vh * 0.5 - y2 * scale;
        const w = applyFisheye(rawX, rawY, false);
        return { sx: w.sx, sy: w.sy, warpScale: w.warpScale };
      }
    };
  }

  function selectBody(id) {
    selectedId = id;
    if (typeof window.haptic === 'function') window.haptic('selection');

    document.querySelectorAll('.solar-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.bodyId === (id || 'overview'));
    });

    const overviewBtn = document.getElementById('solar-overview-btn');
    if (overviewBtn) overviewBtn.classList.toggle('is-highlighted', Boolean(id));

    if (!id) {
      cam.tx = 0; cam.ty = 0; cam.tz = 0;
      cam.tdist = computeOverviewDist();
      cam.tpitch = 0.54;
      hideLogbook();
      return;
    }

    const body = BODIES.find((b) => b.id === id);
    if (!body) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const fov = Math.min(vw, vh) * 0.92;
    const targetVisualR = body.isBlackHole ? (vw < 680 ? 36 : 52) : (vw < 680 ? 50 : 76);
    cam.tdist = Math.max(body.radius * 3.4, Math.min(540, (body.radius * fov) / targetVisualR));
    cam.tpitch = body.isBlackHole ? 0.22 : 0.32;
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
      cIdx = Math.min(item.text.length, cIdx + 2);
      item.el.textContent = item.text.slice(0, cIdx) + (cIdx < item.text.length ? '▌' : '');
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

  // ===== Distant 3D Spiral Galaxies & Nebulae =====
  function drawGalaxies3D(c, proj, vw, vh) {
    for (let i = 0; i < galaxies3D.length; i++) {
      const g = galaxies3D[i];
      const pt = proj.projectDirection(g.dx, g.dy, g.dz);
      if (!pt || pt.sx < -g.size || pt.sx > vw + g.size || pt.sy < -g.size || pt.sy > vh + g.size) continue;

      const s = g.size * pt.warpScale;
      c.save();
      c.translate(pt.sx, pt.sy);
      c.rotate(g.tilt + cam.yaw * 0.15);
      c.scale(1, g.squash);

      if (g.isSpiral) {
        // Outer luminous spiral disk
        const outer = c.createRadialGradient(0, 0, s * 0.05, 0, 0, s);
        outer.addColorStop(0, g.core);
        outer.addColorStop(0.18, g.arm1);
        outer.addColorStop(0.55, g.arm2);
        outer.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.beginPath();
        c.arc(0, 0, s, 0, Math.PI * 2);
        c.fillStyle = outer;
        c.fill();

        // Delicate 2-arm spiral swirl
        c.strokeStyle = g.arm1;
        c.lineWidth = Math.max(1.2, s * 0.045);
        for (let arm = 0; arm < 2; arm++) {
          c.beginPath();
          const a0 = arm * Math.PI;
          for (let k = 0; k <= 24; k++) {
            const f = k / 24;
            const ang = a0 + f * 3.8;
            const rr = f * s * 0.78;
            const gx = Math.cos(ang) * rr;
            const gy = Math.sin(ang) * rr;
            if (k === 0) c.moveTo(gx, gy);
            else c.lineTo(gx, gy);
          }
          c.stroke();
        }

        // Bright pinpoint galactic nucleus
        const nuc = c.createRadialGradient(0, 0, 0, 0, 0, s * 0.22);
        nuc.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        nuc.addColorStop(0.45, g.arm1);
        nuc.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.beginPath();
        c.arc(0, 0, s * 0.22, 0, Math.PI * 2);
        c.fillStyle = nuc;
        c.fill();
      } else {
        // Soft deep-space nebula cloud
        const neb = c.createRadialGradient(0, 0, s * 0.08, 0, 0, s);
        neb.addColorStop(0, g.core);
        neb.addColorStop(0.5, g.arm1);
        neb.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.beginPath();
        c.arc(0, 0, s, 0, Math.PI * 2);
        c.fillStyle = neb;
        c.fill();
      }

      c.restore();
    }
  }

  // ===== 3D Ring Renderer =====
  function drawRings3D(c, proj, worldPos, bodyR, innerK, outerK, tiltX, tiltZ, bands, frontHalf, alpha, skipLensing) {
    const segs = 54;
    const cosTX = Math.cos(tiltX);
    const sinTX = Math.sin(tiltX);
    const cosTZ = Math.cos(tiltZ);
    const sinTZ = Math.sin(tiltZ);
    const centerProj = proj.project(worldPos.x, worldPos.y, worldPos.z, skipLensing);
    if (!centerProj) return;

    c.save();
    c.globalAlpha = alpha;

    for (let b = 0; b < bands.length; b++) {
      const band = bands[b];
      const midR = bodyR * (innerK + (outerK - innerK) * band.pos);
      const bandW = Math.max(1.2, bodyR * (outerK - innerK) * band.w * centerProj.scale);

      c.beginPath();
      let started = false;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const lx = Math.cos(a) * midR;
        const ly = 0;
        const lz = Math.sin(a) * midR;

        const y1 = ly * cosTX - lz * sinTX;
        const z1 = ly * sinTX + lz * cosTX;
        const x2 = lx * cosTZ - y1 * sinTZ;
        const y2 = lx * sinTZ + y1 * cosTZ;

        const pt = proj.project(worldPos.x + x2, worldPos.y + y2, worldPos.z + z1, skipLensing);
        if (!pt) {
          started = false;
          continue;
        }
        const isNear = pt.depth < centerProj.depth;
        if (isNear !== frontHalf) {
          started = false;
          continue;
        }
        if (!started) {
          c.moveTo(pt.sx, pt.sy);
          started = true;
        } else {
          c.lineTo(pt.sx, pt.sy);
        }
      }
      c.strokeStyle = band.col;
      c.lineWidth = bandW;
      c.lineCap = 'round';
      c.stroke();
    }
    c.restore();
  }

  // ===== Minimalist 3D Sun =====
  function drawSun(c, sp, body, dimAlpha) {
    const sx = sp.sx;
    const sy = sp.sy;
    const r = Math.max(5, body.radius * sp.scale);
    c.save();
    c.globalAlpha = dimAlpha;

    const corona = c.createRadialGradient(sx, sy, r * 0.65, sx, sy, r * 3.6);
    corona.addColorStop(0, 'rgba(255, 232, 160, 0.65)');
    corona.addColorStop(0.28, 'rgba(251, 146, 60, 0.28)');
    corona.addColorStop(0.62, 'rgba(234, 88, 12, 0.08)');
    corona.addColorStop(1, 'rgba(234, 88, 12, 0)');
    c.beginPath();
    c.arc(sx, sy, r * 3.6, 0, Math.PI * 2);
    c.fillStyle = corona;
    c.fill();

    const grad = c.createRadialGradient(sx - r * 0.18, sy - r * 0.18, r * 0.05, sx, sy, r);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.32, '#fef08a');
    grad.addColorStop(0.76, '#f97316');
    grad.addColorStop(1, '#c2410c');
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.fillStyle = grad;
    c.fill();

    c.restore();
  }

  // ===== Ultra-Clean Minimalist 3D Sphere Planet (true 3D directional sunlight, zero noisy texture!) =====
  function drawMinimalPlanet3D(c, proj, body, wp, sp, sunSp, t, dimAlpha, isSelected) {
    const sx = sp.sx;
    const sy = sp.sy;
    const r = Math.max(2.6, body.radius * sp.scale);

    // True 3D directional sunlight vector in camera space (updates smoothly as you orbit 360°!)
    const sunCamX = sunSp ? sunSp.camX : 0;
    const sunCamY = sunSp ? sunSp.camY : 0;
    const sunCamZ = sunSp ? sunSp.camZ : 0;
    const lvx = sunCamX - sp.camX;
    const lvy = sunCamY - sp.camY;
    const lvz = sunCamZ - sp.camZ;
    const lLen = Math.hypot(lvx, lvy, lvz) || 1;
    const ndx = lvx / lLen;
    const ndy = -lvy / lLen;
    const ndz = lvz / lLen; // >0 sunlit face toward camera, <0 eclipse silhouette!

    const saturnRings = [
      { pos: 0.15, w: 0.20, col: 'rgba(200, 178, 138, 0.34)' },
      { pos: 0.44, w: 0.26, col: 'rgba(245, 226, 184, 0.76)' },
      { pos: 0.72, w: 0.16, col: 'rgba(214, 190, 146, 0.50)' },
      { pos: 0.90, w: 0.12, col: 'rgba(254, 243, 199, 0.36)' }
    ];
    const uranusRings = [
      { pos: 0.50, w: 0.22, col: 'rgba(165, 243, 252, 0.34)' }
    ];

    if (body.hasRings) {
      drawRings3D(c, proj, wp, body.radius, 1.32, 2.38, 0.46, 0.16, saturnRings, false, dimAlpha, false);
    } else if (body.hasTiltRing) {
      drawRings3D(c, proj, wp, body.radius, 1.38, 1.72, 1.45, 0.2, uranusRings, false, dimAlpha, false);
    }

    // Earth's minimalist 3D Moon
    let moonFront = null;
    if (body.hasMoon) {
      const mAng = t * 2.1;
      const mx = wp.x + Math.cos(mAng) * body.radius * 2.15;
      const my = wp.y + Math.sin(mAng) * body.radius * 0.45;
      const mz = wp.z + Math.sin(mAng) * body.radius * 2.15;
      const mp = proj.project(mx, my, mz, false);
      if (mp) {
        const mr = Math.max(1.8, body.radius * 0.23 * mp.scale);
        if (mp.depth >= sp.depth) {
          c.save();
          c.globalAlpha = dimAlpha;
          c.beginPath();
          c.arc(mp.sx, mp.sy, mr, 0, Math.PI * 2);
          c.fillStyle = '#cbd5e1';
          c.fill();
          c.restore();
        } else {
          moonFront = { sx: mp.sx, sy: mp.sy, r: mr };
        }
      }
    }

    c.save();
    c.globalAlpha = dimAlpha;

    // Soft outer atmospheric halo
    if (isSelected || r > 10) {
      const halo = c.createRadialGradient(sx, sy, r * 0.85, sx, sy, r * 1.62);
      halo.addColorStop(0, `${body.accent}42`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      c.beginPath();
      c.arc(sx, sy, r * 1.62, 0, Math.PI * 2);
      c.fillStyle = halo;
      c.fill();
    }

    // Pure silky minimalist 3D sphere + clean distinctive vector planetary features!
    c.save();
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.clip();

    // Base clean sphere color
    c.fillStyle = body.midCol;
    c.fillRect(sx - r, sy - r, r * 2, r * 2);

    const spin = t * (body.speed > 0 ? Math.max(0.35, body.speed * 1.6) : 0.2) + cam.yaw;
    const pitchTiltY = Math.sin(cam.pitch) * 0.42;

    // Minimalist distinctive landmarks per planet (clean smooth shapes, zero pixel noise!)
    if (body.id === 'mercury') {
      const craters = [
        { ph: 0.4, lat: -0.25, sz: 0.22 },
        { ph: 1.9, lat: 0.28, sz: 0.16 },
        { ph: 3.4, lat: -0.05, sz: 0.26 },
        { ph: 5.0, lat: 0.18, sz: 0.14 }
      ];
      for (const cr of craters) {
        const a = spin + cr.ph;
        const vis = Math.cos(a);
        if (vis > -0.15) {
          const cxp = sx + Math.sin(a) * r * 0.82;
          const cyp = sy + (cr.lat - pitchTiltY * 0.5) * r;
          c.beginPath();
          c.ellipse(cxp, cyp, r * cr.sz * Math.max(0.25, vis), r * cr.sz * 0.9, 0, 0, Math.PI * 2);
          c.fillStyle = 'rgba(68, 64, 60, 0.34)';
          c.fill();
        }
      }
    } else if (body.id === 'venus') {
      for (let i = -2; i <= 2; i++) {
        const yy = sy + (i * 0.34 - pitchTiltY * 0.3) * r;
        const shift = Math.sin(spin + i * 1.1) * r * 0.25;
        c.beginPath();
        c.ellipse(sx + shift, yy, r * 1.35, r * 0.14, 0.08, 0, Math.PI * 2);
        c.fillStyle = i % 2 === 0 ? 'rgba(254, 243, 199, 0.34)' : 'rgba(180, 118, 48, 0.26)';
        c.fill();
      }
    } else if (body.id === 'earth') {
      // Clean stylized emerald continents wrapping around the 3D globe!
      const lands = [
        { ph: 0.3,  lat: -0.18, rx: 0.38, ry: 0.24, rot: 0.2 },
        { ph: 0.7,  lat:  0.22, rx: 0.22, ry: 0.26, rot: -0.15 },
        { ph: 2.3,  lat: -0.22, rx: 0.44, ry: 0.22, rot: -0.1 },
        { ph: 2.8,  lat:  0.14, rx: 0.26, ry: 0.28, rot: 0.1 },
        { ph: 4.5,  lat:  0.02, rx: 0.34, ry: 0.22, rot: 0.25 }
      ];
      for (const ln of lands) {
        const a = spin + ln.ph;
        const vis = Math.cos(a);
        if (vis > -0.25) {
          const cxp = sx + Math.sin(a) * r * 0.84;
          const cyp = sy + (ln.lat - pitchTiltY * 0.55) * r;
          c.beginPath();
          c.ellipse(cxp, cyp, r * ln.rx * Math.max(0.22, vis), r * ln.ry, ln.rot, 0, Math.PI * 2);
          c.fillStyle = '#34d399';
          c.fill();
        }
      }
      // Crisp polar ice cap (shifts smoothly with 3D pitch!)
      c.beginPath();
      c.ellipse(sx, sy + (-0.90 - pitchTiltY * 0.45) * r, r * 0.52, r * 0.20, 0, 0, Math.PI * 2);
      c.fillStyle = 'rgba(248, 250, 252, 0.78)';
      c.fill();
      // 2 minimalist soft white cloud ribbons
      for (let i = 0; i < 2; i++) {
        const a = spin * 1.18 + i * 3.1;
        if (Math.cos(a) > -0.2) {
          c.beginPath();
          c.ellipse(sx + Math.sin(a) * r * 0.65, sy + (i === 0 ? -0.34 : 0.30) * r, r * 0.46, r * 0.08, -0.06, 0, Math.PI * 2);
          c.fillStyle = 'rgba(255, 255, 255, 0.38)';
          c.fill();
        }
      }
    } else if (body.id === 'mars') {
      // Minimalist dark basalt plains + small white polar cap
      const plains = [
        { ph: 0.6, lat: 0.08, rx: 0.40, ry: 0.22 },
        { ph: 2.7, lat: -0.18, rx: 0.34, ry: 0.18 },
        { ph: 4.8, lat: 0.22, rx: 0.36, ry: 0.20 }
      ];
      for (const pl of plains) {
        const a = spin + pl.ph;
        const vis = Math.cos(a);
        if (vis > -0.2) {
          c.beginPath();
          c.ellipse(sx + Math.sin(a) * r * 0.80, sy + (pl.lat - pitchTiltY * 0.45) * r, r * pl.rx * Math.max(0.24, vis), r * pl.ry, 0.15, 0, Math.PI * 2);
          c.fillStyle = 'rgba(124, 45, 18, 0.42)';
          c.fill();
        }
      }
      c.beginPath();
      c.ellipse(sx, sy + (-0.91 - pitchTiltY * 0.45) * r, r * 0.36, r * 0.14, 0, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255, 247, 237, 0.72)';
      c.fill();
    } else if (body.id === 'jupiter') {
      // Smooth clean minimalist gas-giant bands (NO red spot!)
      const bands = [
        { y: -0.64, h: 0.16, col: 'rgba(254, 240, 218, 0.55)' },
        { y: -0.34, h: 0.18, col: 'rgba(154, 78, 32, 0.48)' },
        { y: -0.02, h: 0.20, col: 'rgba(254, 243, 224, 0.65)' },
        { y:  0.30, h: 0.17, col: 'rgba(146, 64, 14, 0.45)' },
        { y:  0.60, h: 0.15, col: 'rgba(253, 230, 198, 0.48)' }
      ];
      for (const b of bands) {
        c.fillStyle = b.col;
        c.fillRect(sx - r, sy + (b.y - b.h / 2 - pitchTiltY * 0.25) * r, r * 2, b.h * r);
      }
    } else if (body.id === 'saturn') {
      // Delicate minimalist golden-cream bands
      const bands = [
        { y: -0.46, h: 0.18, col: 'rgba(254, 243, 199, 0.45)' },
        { y: -0.08, h: 0.22, col: 'rgba(180, 138, 62, 0.34)' },
        { y:  0.32, h: 0.18, col: 'rgba(254, 249, 215, 0.40)' }
      ];
      for (const b of bands) {
        c.fillStyle = b.col;
        c.fillRect(sx - r, sy + (b.y - b.h / 2 - pitchTiltY * 0.22) * r, r * 2, b.h * r);
      }
    } else if (body.id === 'uranus') {
      // Subtle icy cyan mist band
      c.fillStyle = 'rgba(207, 250, 254, 0.30)';
      c.fillRect(sx - r, sy - r * 0.22, r * 2, r * 0.44);
    } else {
      // Neptune: sleek azure storm bands
      c.fillStyle = 'rgba(147, 197, 253, 0.32)';
      c.fillRect(sx - r, sy - r * 0.36, r * 2, r * 0.16);
      c.fillStyle = 'rgba(30, 58, 138, 0.48)';
      c.fillRect(sx - r, sy + r * 0.08, r * 2, r * 0.22);
    }

    // Overlay true 3D directional solar light & terminator shadow across all minimalist features!
    const hlX = sx + ndx * r * 0.46;
    const hlY = sy + ndy * r * 0.46;
    const lightOverlay = c.createRadialGradient(hlX, hlY, r * 0.06, sx - ndx * r * 0.22, sy - ndy * r * 0.22, r * 1.42);
    if (ndz < -0.45) {
      lightOverlay.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
      lightOverlay.addColorStop(0.45, 'rgba(4, 6, 18, 0.58)');
      lightOverlay.addColorStop(1, 'rgba(2, 4, 14, 0.92)');
    } else {
      lightOverlay.addColorStop(0, 'rgba(255, 255, 255, 0.30)');
      lightOverlay.addColorStop(0.46, 'rgba(0, 0, 0, 0)');
      lightOverlay.addColorStop(0.80, 'rgba(3, 6, 18, 0.62)');
      lightOverlay.addColorStop(1, 'rgba(2, 4, 14, 0.88)');
    }
    c.fillStyle = lightOverlay;
    c.fillRect(sx - r, sy - r, r * 2, r * 2);

    // Subtle sunlit atmospheric Fresnel crescent along the lit limb
    const rimGrad = c.createRadialGradient(sx - ndx * r * 0.12, sy - ndy * r * 0.12, r * 0.78, sx, sy, r * 1.05);
    rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    rimGrad.addColorStop(0.84, 'rgba(255, 255, 255, 0)');
    rimGrad.addColorStop(1, `${body.accent}88`);
    c.fillStyle = rimGrad;
    c.fillRect(sx - r, sy - r, r * 2, r * 2);
    c.restore();

    if (body.hasRings) {
      drawRings3D(c, proj, wp, body.radius, 1.32, 2.38, 0.46, 0.16, saturnRings, true, dimAlpha, false);
    } else if (body.hasTiltRing) {
      drawRings3D(c, proj, wp, body.radius, 1.38, 1.72, 1.45, 0.2, uranusRings, true, dimAlpha, false);
    }

    if (moonFront) {
      c.beginPath();
      c.arc(moonFront.sx, moonFront.sy, moonFront.r, 0, Math.PI * 2);
      c.fillStyle = '#f1f5f9';
      c.fill();
    }

    if (!selectedId && r > 3.2) {
      c.font = '600 11px system-ui, -apple-system, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.fillStyle = 'rgba(226, 232, 255, 0.80)';
      c.fillText(body.name, sx, sy + r + (body.hasRings ? r * 0.42 : 6));
    }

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

  // ===== Gargantua 3D Black Hole =====
  function drawBlackHole3D(c, proj, body, wp, sp, t, dimAlpha, isSelected) {
    const sx = sp.sx;
    const sy = sp.sy;
    const r = Math.max(4, body.radius * sp.scale);

    const diskBands = [
      { pos: 0.08, w: 0.24, col: 'rgba(255, 250, 235, 0.95)' },
      { pos: 0.28, w: 0.28, col: 'rgba(253, 186, 116, 0.86)' },
      { pos: 0.54, w: 0.30, col: 'rgba(249, 115, 22, 0.65)' },
      { pos: 0.82, w: 0.28, col: 'rgba(194, 65, 12, 0.32)' }
    ];

    c.save();
    c.globalAlpha = dimAlpha;

    const outerGlow = c.createRadialGradient(sx, sy, r * 0.9, sx, sy, r * 4.0);
    outerGlow.addColorStop(0, 'rgba(251, 146, 60, 0.44)');
    outerGlow.addColorStop(0.38, 'rgba(234, 88, 12, 0.16)');
    outerGlow.addColorStop(0.72, 'rgba(124, 58, 237, 0.08)');
    outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.beginPath();
    c.arc(sx, sy, r * 4.0, 0, Math.PI * 2);
    c.fillStyle = outerGlow;
    c.fill();

    // Back half of 3D accretion disk
    drawRings3D(c, proj, wp, body.radius, 1.32, 3.15, 0.18, -0.14, diskBands, false, dimAlpha, true);

    // Gravitational Lensing Photon Halo
    const lensArch = c.createRadialGradient(sx, sy, r * 0.95, sx, sy, r * 1.75);
    lensArch.addColorStop(0, 'rgba(255, 247, 237, 0.94)');
    lensArch.addColorStop(0.22, 'rgba(251, 146, 60, 0.70)');
    lensArch.addColorStop(0.55, 'rgba(234, 88, 12, 0.22)');
    lensArch.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.beginPath();
    c.arc(sx, sy, r * 1.75, 0, Math.PI * 2);
    c.fillStyle = lensArch;
    c.fill();

    // Pitch-black Event Horizon
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.fillStyle = '#000000';
    c.fill();

    // Razor-sharp incandescent photon ring
    c.beginPath();
    c.arc(sx, sy, r * 1.03, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255, 245, 225, 0.94)';
    c.lineWidth = Math.max(1.2, r * 0.065);
    c.stroke();

    // Front half of 3D accretion disk
    drawRings3D(c, proj, wp, body.radius, 1.32, 3.15, 0.18, -0.14, diskBands, true, dimAlpha, true);

    if (!selectedId && r > 4) {
      c.font = '600 11px system-ui, -apple-system, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.fillStyle = 'rgba(253, 186, 116, 0.90)';
      c.fillText(body.name, sx, sy + r * 1.6 + 6);
    }

    if (isSelected) {
      c.save();
      c.translate(sx, sy);
      c.rotate(t * 0.35);
      c.beginPath();
      c.setLineDash([8, 8]);
      c.arc(0, 0, r * 2.4, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(251, 146, 60, 0.48)';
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
    if (!isPaused) simTime += dt;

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

    if (selectedId) {
      const sel = BODIES.find((b) => b.id === selectedId);
      if (sel) {
        const wp = getBodyWorld3D(sel, simTime);
        cam.tx = wp.x;
        cam.ty = wp.y;
        cam.tz = wp.z;
      }
    }

    const ease = 1 - Math.exp(-dt * 5.6);
    cam.x += (cam.tx - cam.x) * ease;
    cam.y += (cam.ty - cam.y) * ease;
    cam.z += (cam.tz - cam.z) * ease;
    cam.yaw += (cam.tyaw - cam.yaw) * ease;
    cam.pitch += (cam.tpitch - cam.pitch) * ease;
    cam.dist += (cam.tdist - cam.dist) * ease;

    // Compute Black Hole proximity -> smooth Fisheye & Gravitational Lensing intensity!
    const bhBody = BODIES[BODIES.length - 1];
    const bhWp = getBodyWorld3D(bhBody, simTime);
    const camWorld = getCameraWorldPos();
    const distToBh = Math.hypot(camWorld.x - bhWp.x, camWorld.y - bhWp.y, camWorld.z - bhWp.z);
    const targetWarp = Math.max(0, Math.min(1, (540 - distToBh) / 380));
    cam.bhWarp += (targetWarp - cam.bhWarp) * Math.min(1, dt * 6);

    // Pre-project Black Hole screen center so the fisheye gravitational lens bends light around it
    const preProj = makeProjector(vw, vh, cam.bhWarp, null);
    const bhRaw = preProj.projectRaw(bhWp.x, bhWp.y, bhWp.z);
    const bhScreenRef = bhRaw ? { sx: bhRaw.sx, sy: bhRaw.sy, r: Math.max(12, bhBody.radius * bhRaw.scale) } : null;
    const proj = makeProjector(vw, vh, cam.bhWarp, bhScreenRef);

    // 1. Deep space backdrop
    const bg = ctx.createRadialGradient(vw * 0.5, vh * 0.45, 20, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.85);
    bg.addColorStop(0, '#0c0824');
    bg.addColorStop(0.48, '#050414');
    bg.addColorStop(1, '#020108');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, vw, vh);

    // 2. Distant 3D Spiral Galaxies & Cosmic Nebulae (warp in fisheye near Black Hole!)
    drawGalaxies3D(ctx, proj, vw, vh);

    // 3. Rich 900-Star 3D Celestial Dome (bends around Black Hole!)
    for (let i = 0; i < stars3D.length; i++) {
      const st = stars3D[i];
      const sp = proj.projectDirection(st.dx, st.dy, st.dz);
      if (!sp || sp.sx < -6 || sp.sx > vw + 6 || sp.sy < -6 || sp.sy > vh + 6) continue;
      const tw = 0.55 + 0.45 * Math.sin(now * 0.001 * st.tw + st.ph);
      ctx.globalAlpha = st.a * tw;
      ctx.fillStyle = st.col;
      ctx.beginPath();
      ctx.arc(sp.sx, sp.sy, st.r * Math.min(1.4, sp.warpScale), 0, Math.PI * 2);
      ctx.fill();
      if (st.flare) {
        ctx.strokeStyle = st.col;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(sp.sx - st.r * 3.2, sp.sy);
        ctx.lineTo(sp.sx + st.r * 3.2, sp.sy);
        ctx.moveTo(sp.sx, sp.sy - st.r * 3.2);
        ctx.lineTo(sp.sx, sp.sy + st.r * 3.2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // 4. 3D Projected Orbital Rings
    const orbitSegs = 72;
    for (let i = 1; i < BODIES.length; i++) {
      const b = BODIES[i];
      if (b.isBlackHole) continue;
      const isFocused = selectedId === b.id;
      const orbAlpha = selectedId ? (isFocused ? 0.50 : 0.08) : 0.22;
      const sinIncl = Math.sin(b.incl);

      ctx.beginPath();
      let started = false;
      for (let s = 0; s <= orbitSegs; s++) {
        const a = (s / orbitSegs) * Math.PI * 2;
        const wx = Math.cos(a) * b.orbitR;
        const wz = Math.sin(a) * b.orbitR;
        const wy = Math.sin(a + b.angle0) * b.orbitR * sinIncl;
        const pt = proj.project(wx, wy, wz, false);
        if (!pt) {
          started = false;
          continue;
        }
        if (!started) {
          ctx.moveTo(pt.sx, pt.sy);
          started = true;
        } else {
          ctx.lineTo(pt.sx, pt.sy);
        }
      }
      ctx.strokeStyle = isFocused ? b.accent : 'rgba(165, 180, 252, 0.78)';
      ctx.globalAlpha = orbAlpha;
      ctx.lineWidth = isFocused ? 1.5 : 1;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 5. 3D Asteroid Belt
    const beltAlpha = selectedId ? 0.18 : 0.75;
    ctx.fillStyle = '#cbd5e1';
    for (let i = 0; i < asteroids3D.length; i++) {
      const a = asteroids3D[i];
      const ang = a.a + simTime * a.spd * 0.35;
      const pt = proj.project(Math.cos(ang) * a.r, a.yOff, Math.sin(ang) * a.r, false);
      if (!pt || pt.sx < -10 || pt.sx > vw + 10 || pt.sy < -10 || pt.sy > vh + 10) continue;
      ctx.globalAlpha = a.op * beltAlpha;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, Math.max(0.6, a.sz * pt.scale * 1.15), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 6. Depth-Sort & Render Sun + All 8 Minimalist 3D Planets + Black Hole
    const sunProj = proj.project(0, 0, 0, false);
    const drawList = [];
    screenCache.clear();

    for (const body of BODIES) {
      const wp = getBodyWorld3D(body, simTime);
      const sp = proj.project(wp.x, wp.y, wp.z, body.isBlackHole);
      if (!sp) continue;
      const sr = Math.max(2.6, body.radius * sp.scale);
      screenCache.set(body.id, { sx: sp.sx, sy: sp.sy, r: sr, depth: sp.depth });
      drawList.push({ body, wp, sp, depth: sp.depth });
    }
    drawList.sort((a, b) => b.depth - a.depth);

    for (let i = 0; i < drawList.length; i++) {
      const item = drawList[i];
      const isSel = selectedId === item.body.id;
      const dim = selectedId ? (isSel ? 1 : 0.34) : 1;
      if (item.body.isSun) {
        drawSun(ctx, item.sp, item.body, dim);
      } else if (item.body.isBlackHole) {
        drawBlackHole3D(ctx, proj, item.body, item.wp, item.sp, simTime, dim, isSel);
      } else {
        drawMinimalPlanet3D(ctx, proj, item.body, item.wp, item.sp, sunProj, simTime, dim, isSel);
      }
    }

    // 7. Subtle Fisheye Lens Edge Vignette when deep inside Black Hole gravity well
    if (cam.bhWarp > 0.04) {
      const vig = ctx.createRadialGradient(vw * 0.5, vh * 0.5, Math.min(vw, vh) * 0.30, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.72);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(0.75, `rgba(120, 40, 12, ${(cam.bhWarp * 0.14).toFixed(3)})`);
      vig.addColorStop(1, `rgba(2, 1, 8, ${(cam.bhWarp * 0.62).toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, vw, vh);
    }

    ctx.restore();
  }

  function handleCanvasClick(clientX, clientY) {
    let bestId = null;
    let bestScore = Infinity;
    for (const body of BODIES) {
      const sc = screenCache.get(body.id);
      if (!sc) continue;
      const hitR = Math.max(24, sc.r * (body.hasRings || body.isBlackHole ? 2.1 : 1.35));
      const d = Math.hypot(clientX - sc.sx, clientY - sc.sy);
      if (d <= hitR && sc.depth < bestScore) {
        bestScore = sc.depth;
        bestId = body.id;
      }
    }
    if (bestId) selectBody(bestId);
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
        pinchStartCamDist = cam.tdist;
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        cam.tdist = Math.max(55, Math.min(2400, pinchStartCamDist * (pinchStartDist / Math.max(10, dist))));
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

      cam.tyaw -= dx * 0.0065;
      cam.tpitch = Math.max(-1.44, Math.min(1.48, cam.tpitch + dy * 0.0065));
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
      const factor = e.deltaY > 0 ? 1.14 : 0.87;
      cam.tdist = Math.max(55, Math.min(2400, cam.tdist * factor));
    }, { passive: false });
  }

  function buildPlanetNav() {
    const navEl = document.getElementById('solar-nav');
    if (!navEl || navEl.childElementCount > 0) return;

    navEl.innerHTML = BODIES.map((b) => `
      <button type="button" class="solar-nav-btn" data-body-id="${b.id}">
        <span class="solar-nav-dot" style="background:${b.isBlackHole ? '#000' : b.accent};${b.isBlackHole ? 'border:1.5px solid #fb923c;' : ''}box-shadow:0 0 8px ${b.accent}"></span>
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

    const d0 = computeOverviewDist();
    cam.x = 0; cam.y = 0; cam.z = 0;
    cam.tx = 0; cam.ty = 0; cam.tz = 0;
    cam.yaw = 0.25; cam.tyaw = 0.55;
    cam.pitch = 0.92; cam.tpitch = 0.54;
    cam.dist = d0 * 1.35;
    cam.tdist = d0;
    cam.bhWarp = 0;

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
        cam.tdist = Math.max(55, cam.tdist * 0.76);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        cam.tdist = Math.min(2400, cam.tdist * 1.32);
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
