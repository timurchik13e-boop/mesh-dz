/* ===== True 3D Perspective Solar System & Starship Logbook (Theme: Космос) ===== */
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
      orbitR: 72,
      incl: 0.12,
      radius: 6.4,
      speed: 0.62,
      spinSpeed: 0.16,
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
      orbitR: 108,
      incl: 0.06,
      radius: 9.4,
      speed: 0.44,
      spinSpeed: -0.09,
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
      orbitR: 152,
      incl: 0.0,
      radius: 10.6,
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
      orbitR: 196,
      incl: 0.035,
      radius: 8.4,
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
      orbitR: 268,
      incl: 0.025,
      radius: 22.0,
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
      orbitR: 348,
      incl: 0.045,
      radius: 18.0,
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
      orbitR: 420,
      incl: 0.015,
      radius: 13.4,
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
      orbitR: 486,
      incl: 0.032,
      radius: 13.0,
      speed: 0.052,
      spinSpeed: 1.05,
      angle0: 5.0,
      color: '#1d4ed8',
      accent: '#60a5fa'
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

  // True 3D Orbit Camera:
  // Camera looks at (tx, ty, tz) from spherical offset (yaw, pitch, dist)
  const cam = {
    x: 0, y: 0, z: 0,
    tx: 0, ty: 0, tz: 0,
    yaw: 0.45, tyaw: 0.45,
    pitch: 0.56, tpitch: 0.56, // 0 = edge-on ecliptic, 1.48 = top-down!
    dist: 1120, tdist: 1120
  };

  // Pointer orbit / pinch state
  let dragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let pinchStartDist = 0;
  let pinchStartCamDist = 1100;
  const activePointers = new Map();

  // 3D Starfield Dome (unit sphere directions — rotates in full 3D around you!)
  const stars3D = [];
  for (let i = 0; i < 360; i++) {
    const u = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    stars3D.push({
      dx: s * Math.cos(phi),
      dy: u,
      dz: s * Math.sin(phi),
      r: 0.5 + Math.random() * 1.6,
      a: 0.25 + Math.random() * 0.72,
      tw: 1.0 + Math.random() * 2.5,
      ph: Math.random() * Math.PI * 2,
      col: i % 6 === 0 ? '#c4b5fd' : (i % 8 === 0 ? '#bae6fd' : '#ffffff')
    });
  }

  // 3D Asteroid Belt between Mars & Jupiter (with vertical 3D thickness!)
  const asteroids3D = [];
  for (let i = 0; i < 190; i++) {
    asteroids3D.push({
      r: 218 + Math.random() * 28,
      yOff: (Math.random() - 0.5) * 18,
      a: Math.random() * Math.PI * 2,
      spd: 0.14 + Math.random() * 0.06,
      sz: 0.7 + Math.random() * 1.4,
      op: 0.20 + Math.random() * 0.42
    });
  }

  const screenCache = new Map();

  function computeOverviewDist() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minDim = Math.min(vw, vh);
    return Math.max(760, Math.min(1550, (980 * 780) / Math.max(360, minDim)));
  }

  function getBodyWorld3D(body, t) {
    if (body.orbitR === 0) return { x: 0, y: 0, z: 0, ang: 0 };
    const ang = body.angle0 + t * body.speed;
    const x = Math.cos(ang) * body.orbitR;
    const z = Math.sin(ang) * body.orbitR;
    // Real 3D orbital inclination height
    const y = Math.sin(ang + body.angle0) * body.orbitR * Math.sin(body.incl);
    return { x, y, z, ang };
  }

  // Build 3D camera basis & perspective projection helper
  function makeProjector(vw, vh) {
    const fov = Math.min(vw, vh) * 0.92;
    const cosY = Math.cos(cam.yaw);
    const sinY = Math.sin(cam.yaw);
    const cosP = Math.cos(cam.pitch);
    const sinP = Math.sin(cam.pitch);

    // Offset screen center slightly when Logbook is open so planet is framed cleanly
    const offX = selectedId ? (vw >= 760 ? -155 : 0) : 0;
    const offY = selectedId ? (vw >= 760 ? -6 : -vh * 0.13) : 0;

    return {
      fov,
      cosY, sinY, cosP, sinP,
      project(wx, wy, wz) {
        // Translate relative to camera target
        const rx = wx - cam.x;
        const ry = wy - cam.y;
        const rz = wz - cam.z;

        // Rotate by -yaw around Y axis
        const x1 = rx * cosY - rz * sinY;
        const z1 = rx * sinY + rz * cosY;

        // Rotate by pitch around X axis (camera sits at +Z looking toward origin)
        const y2 = ry * cosP - z1 * sinP;
        const z2 = ry * sinP + z1 * cosP;

        // Depth from camera lens (camera is at z = +cam.dist)
        const depth = cam.dist - z2;
        if (depth < 18) return null; // behind near clip plane

        const scale = fov / depth;
        return {
          sx: vw * 0.5 + offX + x1 * scale,
          sy: vh * 0.5 + offY - y2 * scale, // +Y is UP in 3D space
          scale,
          depth,
          camX: x1,
          camY: y2,
          camZ: z2
        };
      },
      projectDirection(dx, dy, dz) {
        const x1 = dx * cosY - dz * sinY;
        const z1 = dx * sinY + dz * cosY;
        const y2 = dy * cosP - z1 * sinP;
        const z2 = dy * sinP + z1 * cosP;
        if (z2 > 0.15) return null; // behind viewer
        const depth = Math.max(0.25, -z2);
        const scale = fov * 0.95 / depth;
        return {
          sx: vw * 0.5 + x1 * scale,
          sy: vh * 0.5 - y2 * scale
        };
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
      cam.tx = 0;
      cam.ty = 0;
      cam.tz = 0;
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
    const targetVisualR = vw < 680 ? 52 : 78;
    // Distance so planet projects cleanly to targetVisualR
    cam.tdist = Math.max(body.radius * 3.4, Math.min(480, (body.radius * fov) / targetVisualR));
    cam.tpitch = 0.30; // dramatic cinematic low-angle 3D close-up!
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

  // ===== 3D Ring Renderer (projects actual 3D ring polygon in camera space!) =====
  function drawRings3D(c, proj, worldPos, bodyR, innerK, outerK, tiltX, tiltZ, bands, frontHalf, alpha) {
    const segs = 48;
    const cosTX = Math.cos(tiltX);
    const sinTX = Math.sin(tiltX);
    const cosTZ = Math.cos(tiltZ);
    const sinTZ = Math.sin(tiltZ);
    const centerProj = proj.project(worldPos.x, worldPos.y, worldPos.z);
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
        let lx = Math.cos(a) * midR;
        let ly = 0;
        let lz = Math.sin(a) * midR;

        // Tilt ring plane in 3D space
        const y1 = ly * cosTX - lz * sinTX;
        const z1 = ly * sinTX + lz * cosTX;
        const x2 = lx * cosTZ - y1 * sinTZ;
        const y2 = lx * sinTZ + y1 * cosTZ;

        const pt = proj.project(worldPos.x + x2, worldPos.y + y2, worldPos.z + z1);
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

  function drawSun(c, sx, sy, r, t, dimAlpha) {
    c.save();
    c.globalAlpha = dimAlpha;

    const corona = c.createRadialGradient(sx, sy, r * 0.65, sx, sy, r * 3.4);
    corona.addColorStop(0, 'rgba(255, 224, 130, 0.62)');
    corona.addColorStop(0.28, 'rgba(251, 146, 60, 0.28)');
    corona.addColorStop(0.62, 'rgba(234, 88, 12, 0.08)');
    corona.addColorStop(1, 'rgba(234, 88, 12, 0)');
    c.beginPath();
    c.arc(sx, sy, r * 3.4, 0, Math.PI * 2);
    c.fillStyle = corona;
    c.fill();

    const sunGrad = c.createRadialGradient(sx - r * 0.22, sy - r * 0.22, r * 0.08, sx, sy, r);
    sunGrad.addColorStop(0, '#fffbeb');
    sunGrad.addColorStop(0.32, '#fde047');
    sunGrad.addColorStop(0.72, '#f97316');
    sunGrad.addColorStop(1, '#c2410c');
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.fillStyle = sunGrad;
    c.fill();

    c.save();
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.clip();
    const spin = t * 0.25 + cam.yaw * 0.6;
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

  function drawPlanet(c, proj, body, wp, sp, sunSp, t, dimAlpha, isSelected) {
    const sx = sp.sx;
    const sy = sp.sy;
    const r = Math.max(2.6, body.radius * sp.scale);
    // Spin includes camera yaw so rotating around a planet shows its other side in 3D!
    const spin = (t * body.spinSpeed + cam.yaw) % (Math.PI * 2);

    // True 3D directional lighting from the Sun (0,0,0) in camera space!
    const sunCamX = sunSp ? sunSp.camX : 0;
    const sunCamY = sunSp ? sunSp.camY : 0;
    const sunCamZ = sunSp ? sunSp.camZ : 0;
    const lvx = sunCamX - sp.camX;
    const lvy = sunCamY - sp.camY;
    const lvz = sunCamZ - sp.camZ;
    const lLen = Math.hypot(lvx, lvy, lvz) || 1;
    const ndx = lvx / lLen;
    const ndy = -lvy / lLen; // screen Y inverted relative to 3D +Y
    const ndz = lvz / lLen;  // +1 = Sun behind camera (fully lit), -1 = Sun behind planet (eclipse crescent!)

    const saturnRings = [
      { pos: 0.14, w: 0.22, col: 'rgba(180, 155, 115, 0.36)' },
      { pos: 0.42, w: 0.26, col: 'rgba(238, 215, 168, 0.78)' },
      { pos: 0.70, w: 0.18, col: 'rgba(212, 185, 136, 0.56)' },
      { pos: 0.90, w: 0.14, col: 'rgba(248, 232, 196, 0.42)' }
    ];
    const uranusRings = [
      { pos: 0.50, w: 0.24, col: 'rgba(165, 243, 252, 0.34)' }
    ];

    // Back half of true 3D rings
    if (body.hasRings) {
      drawRings3D(c, proj, wp, body.radius, 1.32, 2.38, 0.46, 0.16, saturnRings, false, dimAlpha);
    } else if (body.hasTiltRing) {
      drawRings3D(c, proj, wp, body.radius, 1.38, 1.72, 1.45, 0.2, uranusRings, false, dimAlpha);
    }

    // Earth's 3D orbiting Moon (draw behind Earth if further)
    let moonFront = null;
    if (body.hasMoon) {
      const mAng = t * 2.1;
      const mx = wp.x + Math.cos(mAng) * body.radius * 2.15;
      const my = wp.y + Math.sin(mAng) * body.radius * 0.45;
      const mz = wp.z + Math.sin(mAng) * body.radius * 2.15;
      const mp = proj.project(mx, my, mz);
      if (mp) {
        const mr = Math.max(1.8, body.radius * 0.24 * mp.scale);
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

    // Atmospheric glow halo
    if (isSelected || r > 11) {
      const halo = c.createRadialGradient(sx, sy, r * 0.85, sx, sy, r * 1.55);
      halo.addColorStop(0, `${body.accent}44`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      c.beginPath();
      c.arc(sx, sy, r * 1.55, 0, Math.PI * 2);
      c.fillStyle = halo;
      c.fill();
    }

    // Clip sphere surface
    c.save();
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.clip();

    if (body.id === 'mercury') {
      c.fillStyle = '#9ca3af';
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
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
      for (let i = -2; i <= 2; i++) {
        const shift = Math.sin(spin + i) * r * 0.35;
        c.beginPath();
        c.ellipse(sx + shift, sy + i * r * 0.34, r * 1.25, r * 0.14, 0.12, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255, 248, 220, 0.22)';
        c.fill();
      }
    } else if (body.id === 'earth') {
      const eg = c.createRadialGradient(sx, sy, r * 0.1, sx, sy, r);
      eg.addColorStop(0, '#38bdf8');
      eg.addColorStop(0.55, '#1d4ed8');
      eg.addColorStop(1, '#1e3a8a');
      c.fillStyle = eg;
      c.fillRect(sx - r, sy - r, r * 2, r * 2);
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
      c.fillStyle = 'rgba(248, 250, 252, 0.78)';
      c.beginPath();
      c.ellipse(sx, sy - r * 0.92, r * 0.48, r * 0.16, 0, 0, Math.PI * 2);
      c.fill();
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
      for (let i = 0; i < 5; i++) {
        const px = sx + Math.sin(spin + i * 1.3) * r * 0.72;
        const py = sy + Math.cos(i * 2.2) * r * 0.44;
        c.beginPath();
        c.ellipse(px, py, r * 0.36, r * 0.22, 0.3, 0, Math.PI * 2);
        c.fillStyle = 'rgba(124, 45, 18, 0.45)';
        c.fill();
      }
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

    // 3D Directional Solar Illumination + Night-Side Terminator Shadow
    const lightCx = sx + ndx * r * 0.45;
    const lightCy = sy + ndy * r * 0.45;
    const shadowDark = ndz < -0.35 ? 0.90 : 0.82;
    const shade = c.createRadialGradient(lightCx, lightCy, r * 0.12, sx - ndx * r * 0.26, sy - ndy * r * 0.26, r * 1.48);
    shade.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    shade.addColorStop(0.46, 'rgba(0, 0, 0, 0)');
    shade.addColorStop(0.78, `rgba(2, 4, 14, ${(shadowDark * 0.72).toFixed(2)})`);
    shade.addColorStop(1, `rgba(2, 4, 14, ${shadowDark})`);
    c.fillStyle = shade;
    c.fillRect(sx - r, sy - r, r * 2, r * 2);

    c.beginPath();
    c.arc(sx, sy, r - 0.6, 0, Math.PI * 2);
    c.strokeStyle = `${body.accent}55`;
    c.lineWidth = Math.max(1, r * 0.07);
    c.stroke();
    c.restore();

    // Front half of true 3D rings
    if (body.hasRings) {
      drawRings3D(c, proj, wp, body.radius, 1.32, 2.38, 0.46, 0.16, saturnRings, true, dimAlpha);
    } else if (body.hasTiltRing) {
      drawRings3D(c, proj, wp, body.radius, 1.38, 1.72, 1.45, 0.2, uranusRings, true, dimAlpha);
    }

    // Earth's Moon in front of Earth
    if (moonFront) {
      c.beginPath();
      c.arc(moonFront.sx, moonFront.sy, moonFront.r, 0, Math.PI * 2);
      c.fillStyle = '#f1f5f9';
      c.fill();
    }

    // Label in overview mode
    if (!selectedId && r > 3.2) {
      c.font = '600 11px system-ui, -apple-system, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.fillStyle = 'rgba(226, 232, 255, 0.76)';
      c.fillText(body.name, sx, sy + r + (body.hasRings ? r * 0.42 : 6));
    }

    // Sci-fi targeting reticle when focused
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

    // Track focused planet smoothly in 3D space
    if (selectedId) {
      const sel = BODIES.find((b) => b.id === selectedId);
      if (sel) {
        const wp = getBodyWorld3D(sel, simTime);
        cam.tx = wp.x;
        cam.ty = wp.y;
        cam.tz = wp.z;
      }
    }

    // Smooth cinematic 3D camera spring
    const ease = 1 - Math.exp(-dt * 5.6);
    cam.x += (cam.tx - cam.x) * ease;
    cam.y += (cam.ty - cam.y) * ease;
    cam.z += (cam.tz - cam.z) * ease;
    cam.yaw += (cam.tyaw - cam.yaw) * ease;
    cam.pitch += (cam.tpitch - cam.pitch) * ease;
    cam.dist += (cam.tdist - cam.dist) * ease;

    const proj = makeProjector(vw, vh);

    // 1. Deep cosmic background + subtle nebula glow
    const bg = ctx.createRadialGradient(vw * 0.5, vh * 0.45, 20, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.85);
    bg.addColorStop(0, '#0c0824');
    bg.addColorStop(0.48, '#050414');
    bg.addColorStop(1, '#020108');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, vw, vh);

    // 2. True 3D Rotating Starfield Dome (rotates smoothly as you turn the camera!)
    for (let i = 0; i < stars3D.length; i++) {
      const st = stars3D[i];
      const sp = proj.projectDirection(st.dx, st.dy, st.dz);
      if (!sp || sp.sx < -4 || sp.sx > vw + 4 || sp.sy < -4 || sp.sy > vh + 4) continue;
      const tw = 0.58 + 0.42 * Math.sin(now * 0.001 * st.tw + st.ph);
      ctx.globalAlpha = st.a * tw;
      ctx.fillStyle = st.col;
      ctx.beginPath();
      ctx.arc(sp.sx, sp.sy, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. True 3D Projected Orbital Rings (with real inclination & perspective foreshortening!)
    const orbitSegs = 72;
    for (let i = 1; i < BODIES.length; i++) {
      const b = BODIES[i];
      const isFocused = selectedId === b.id;
      const orbAlpha = selectedId ? (isFocused ? 0.52 : 0.09) : 0.24;
      const sinIncl = Math.sin(b.incl);

      ctx.beginPath();
      let started = false;
      for (let s = 0; s <= orbitSegs; s++) {
        const a = (s / orbitSegs) * Math.PI * 2;
        const wx = Math.cos(a) * b.orbitR;
        const wz = Math.sin(a) * b.orbitR;
        const wy = Math.sin(a + b.angle0) * b.orbitR * sinIncl;
        const pt = proj.project(wx, wy, wz);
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
      ctx.strokeStyle = isFocused ? b.accent : 'rgba(165, 180, 252, 0.80)';
      ctx.globalAlpha = orbAlpha;
      ctx.lineWidth = isFocused ? 1.5 : 1;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 4. 3D Asteroid Belt (real vertical scatter & perspective size!)
    const beltAlpha = selectedId ? 0.20 : 0.78;
    ctx.fillStyle = '#cbd5e1';
    for (let i = 0; i < asteroids3D.length; i++) {
      const a = asteroids3D[i];
      const ang = a.a + simTime * a.spd * 0.35;
      const pt = proj.project(Math.cos(ang) * a.r, a.yOff, Math.sin(ang) * a.r);
      if (!pt || pt.sx < -10 || pt.sx > vw + 10 || pt.sy < -10 || pt.sy > vh + 10) continue;
      ctx.globalAlpha = a.op * beltAlpha;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, Math.max(0.6, a.sz * pt.scale * 1.15), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 5. Project & Z-Depth Sort Sun + All 8 Planets (farthest -> closest!)
    const sunProj = proj.project(0, 0, 0);
    const drawList = [];
    screenCache.clear();

    for (const body of BODIES) {
      const wp = getBodyWorld3D(body, simTime);
      const sp = proj.project(wp.x, wp.y, wp.z);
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
        drawSun(ctx, item.sp.sx, item.sp.sy, Math.max(5, item.body.radius * item.sp.scale), simTime, dim);
      } else {
        drawPlanet(ctx, proj, item.body, item.wp, item.sp, sunProj, simTime, dim, isSel);
      }
    }

    ctx.restore();
  }

  function handleCanvasClick(clientX, clientY) {
    let bestId = null;
    let bestScore = Infinity;
    for (const body of BODIES) {
      const sc = screenCache.get(body.id);
      if (!sc) continue;
      const hitR = Math.max(24, sc.r * (body.hasRings ? 1.8 : 1.35));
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
        cam.tdist = Math.max(60, Math.min(2200, pinchStartCamDist * (pinchStartDist / Math.max(10, dist))));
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

      // TRUE 3D ORBIT CAMERA: drag left/right = 360° yaw, drag up/down = full 3D pitch!
      cam.tyaw -= dx * 0.0065;
      cam.tpitch = Math.max(-1.42, Math.min(1.46, cam.tpitch + dy * 0.0065));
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
      cam.tdist = Math.max(55, Math.min(2200, cam.tdist * factor));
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

    const d0 = computeOverviewDist();
    cam.x = 0; cam.y = 0; cam.z = 0;
    cam.tx = 0; cam.ty = 0; cam.tz = 0;
    cam.yaw = 0.25; cam.tyaw = 0.55;
    cam.pitch = 0.92; cam.tpitch = 0.54;
    cam.dist = d0 * 1.35; // cinematic fly-in reveal!
    cam.tdist = d0;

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
        cam.tdist = Math.min(2200, cam.tdist * 1.32);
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
