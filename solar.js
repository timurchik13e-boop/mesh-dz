/* ===== True 3D Spherical-Shader Solar System + Black Hole & Starship Logbook ===== */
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
      spinSpeed: 0.28,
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
      orbitR: 74,
      incl: 0.12,
      radius: 6.4,
      speed: 0.62,
      spinSpeed: 0.18,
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
      orbitR: 110,
      incl: 0.06,
      radius: 9.4,
      speed: 0.44,
      spinSpeed: -0.10,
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
      orbitR: 154,
      incl: 0.0,
      radius: 10.6,
      speed: 0.34,
      spinSpeed: 0.72,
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
      orbitR: 198,
      incl: 0.035,
      radius: 8.4,
      speed: 0.25,
      spinSpeed: 0.68,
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
      description: 'Крупнейшая планета Солнечной системы — она тяжелее всех остальных планет вместе взятых более чем в два раза. Её мощная атмосфера разделена на стремительные светлые и янтарные газовые пояса с колоссальными вихрями. Вокруг Юпитера вращается почти сотня спутников, включая подлёдный океан Европы.',
      orbitR: 270,
      incl: 0.025,
      radius: 22.0,
      speed: 0.145,
      spinSpeed: 1.15,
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
      orbitR: 352,
      incl: 0.045,
      radius: 18.0,
      speed: 0.105,
      spinSpeed: 1.05,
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
      orbitR: 424,
      incl: 0.015,
      radius: 13.4,
      speed: 0.072,
      spinSpeed: -0.82,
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
      orbitR: 488,
      incl: 0.032,
      radius: 13.0,
      speed: 0.052,
      spinSpeed: 0.88,
      angle0: 5.0,
      color: '#1d4ed8',
      accent: '#60a5fa'
    },
    {
      id: 'blackhole',
      name: 'Чёрная дыра',
      tag: 'АНОМАЛИЯ · СВЕРХМАССИВНАЯ ЧЁРНАЯ ДЫРА',
      composition: 'Гравитационная сингулярность за горизонтом событий, окружённая раскалённым аккреционным диском из плазмы и фотонным кольцом.',
      discovered: 'Предсказана ОТО Эйнштейна (1915); первый прямой снимок горизонта событий получен телескопом EHT в 2019 году',
      description: 'Область пространства-времени с настолько чудовищной гравитацией, что её не способен покинуть даже свет. Огромная масса искривляет лучи вокруг себя, создавая сияющее гравитационное гало над и под чёрной тенью. Вблизи горизонта событий время для стороннего наблюдателя почти полностью останавливается.',
      orbitR: 585,
      incl: -0.15,
      radius: 25.0,
      speed: 0.022,
      spinSpeed: 1.8,
      angle0: 2.75,
      color: '#f97316',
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
    dist: 1180, tdist: 1180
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

  // Reusable offscreen 3D sphere shader buffers (tiny & ultra-fast!)
  const sphereBufBig = document.createElement('canvas');
  sphereBufBig.width = 96;
  sphereBufBig.height = 96;
  const sphereCtxBig = sphereBufBig.getContext('2d');
  const sphereImgBig = sphereCtxBig.createImageData(96, 96);

  const sphereBufSmall = document.createElement('canvas');
  sphereBufSmall.width = 40;
  sphereBufSmall.height = 40;
  const sphereCtxSmall = sphereBufSmall.getContext('2d');
  const sphereImgSmall = sphereCtxSmall.createImageData(40, 40);

  // 3D Starfield Dome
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

  // 3D Asteroid Belt
  const asteroids3D = [];
  for (let i = 0; i < 190; i++) {
    asteroids3D.push({
      r: 220 + Math.random() * 28,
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

  function makeProjector(vw, vh) {
    const fov = Math.min(vw, vh) * 0.92;
    const cosY = Math.cos(cam.yaw);
    const sinY = Math.sin(cam.yaw);
    const cosP = Math.cos(cam.pitch);
    const sinP = Math.sin(cam.pitch);

    const offX = selectedId ? (vw >= 760 ? -155 : 0) : 0;
    const offY = selectedId ? (vw >= 760 ? -6 : -vh * 0.13) : 0;

    return {
      fov,
      cosY, sinY, cosP, sinP,
      project(wx, wy, wz) {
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
          sx: vw * 0.5 + offX + x1 * scale,
          sy: vh * 0.5 + offY - y2 * scale,
          scale,
          depth
        };
      },
      projectDirection(dx, dy, dz) {
        const x1 = dx * cosY - dz * sinY;
        const z1 = dx * sinY + dz * cosY;
        const y2 = dy * cosP - z1 * sinP;
        const z2 = dy * sinP + z1 * cosP;
        if (z2 > 0.15) return null;
        const depth = Math.max(0.25, -z2);
        const scale = (fov * 0.95) / depth;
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
    const targetVisualR = body.isBlackHole ? (vw < 680 ? 38 : 54) : (vw < 680 ? 52 : 78);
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

  // ===== TRUE 3D SPHERICAL PIXEL SHADER (real poles, real 3D rotation, real sunlight!) =====
  function renderTrue3DSphere(destCtx, body, wp, sx, sy, screenR, proj, t, dimAlpha) {
    const useBig = screenR >= 24;
    const buf = useBig ? sphereBufBig : sphereBufSmall;
    const bCtx = useBig ? sphereCtxBig : sphereCtxSmall;
    const imgData = useBig ? sphereImgBig : sphereImgSmall;
    const size = buf.width;
    const half = size * 0.5;
    const invHalf = 1 / (half - 1.5);
    const data = imgData.data;

    // Inverse camera rotation matrices (camera-space normal -> true world-space 3D normal!)
    const cosY = proj.cosY;
    const sinY = proj.sinY;
    const cosP = proj.cosP;
    const sinP = proj.sinP;

    // Unit vector pointing from planet toward Sun (0,0,0) in world space
    const dLen = Math.hypot(wp.x, wp.y, wp.z) || 1;
    const lx = -wp.x / dLen;
    const ly = -wp.y / dLen;
    const lz = -wp.z / dLen;

    const spin = t * body.spinSpeed;
    const id = body.id;

    for (let py = 0; py < size; py++) {
      const nyCam = (half - py) * invHalf; // +Y is UP
      const ny2 = nyCam * nyCam;
      for (let px = 0; px < size; px++) {
        const idx = (py * size + px) * 4;
        const nxCam = (px - half) * invHalf;
        const r2 = nxCam * nxCam + ny2;
        if (r2 >= 1) {
          data[idx + 3] = 0;
          continue;
        }
        const nzCam = Math.sqrt(1 - r2);

        // Smooth anti-aliased edge alpha
        const edgeAlpha = r2 > 0.90 ? Math.max(0, (1 - r2) / 0.10) : 1;

        // Transform camera-space sphere normal -> WORLD-SPACE 3D normal!
        // Inverse of pitch (X-rot), then inverse of yaw (Y-rot)
        const wy = nyCam * cosP + nzCam * sinP;
        const z1 = -nyCam * sinP + nzCam * cosP;
        const wx = nxCam * cosY + z1 * sinY;
        const wz = -nxCam * sinY + z1 * cosY;

        // True spherical latitude (-PI/2 South Pole .. +PI/2 North Pole) & longitude
        const lat = Math.asin(Math.max(-1, Math.min(1, wy)));
        const lon = Math.atan2(wz, wx) - spin;

        let cr = 180, cg = 180, cb = 180;

        if (id === 'sun') {
          const n1 = Math.sin(lon * 6 + lat * 5 + t * 0.9) * Math.cos(lat * 8 - lon * 4 - t * 0.6);
          const n2 = Math.sin(lon * 13 - lat * 11 + t * 1.4);
          const gran = 0.5 + 0.32 * n1 + 0.18 * n2;
          const limb = Math.pow(nzCam, 0.45);
          cr = 255;
          cg = Math.min(255, Math.round(135 + gran * 95 * limb + limb * 35));
          cb = Math.min(255, Math.round(25 + gran * 85 * limb * limb));
          data[idx] = cr;
          data[idx + 1] = cg;
          data[idx + 2] = cb;
          data[idx + 3] = Math.round(255 * edgeAlpha * dimAlpha);
          continue;
        } else if (id === 'earth') {
          const absLat = Math.abs(lat);
          const cont =
            Math.sin(lon * 2.1 + Math.sin(lat * 2.4) * 1.2) * Math.cos(lat * 1.7 + 0.3) +
            0.48 * Math.sin(lon * 4.5 - lat * 3.8);
          const clouds = Math.sin(lon * 3.4 - t * 0.18 + Math.cos(lat * 5.2)) * Math.cos(lat * 4.1 + lon * 1.8);
          if (absLat > 1.24 + cont * 0.12) {
            // Arctic / Antarctic 3D ice caps!
            cr = 238; cg = 246; cb = 255;
          } else if (cont > 0.16) {
            // Land (emerald forests -> warm arid plains)
            const arid = Math.max(0, Math.min(1, (cont - 0.55) * 1.8));
            cr = Math.round(42 + arid * 120);
            cg = Math.round(145 + arid * 22);
            cb = Math.round(68 - arid * 18);
          } else {
            // Deep ocean
            const shallow = Math.max(0, (cont + 0.15) * 2.2);
            cr = Math.round(16 + shallow * 22);
            cg = Math.round(78 + shallow * 72);
            cb = Math.round(182 + shallow * 55);
          }
          if (clouds > 0.56) {
            const ca = Math.min(0.82, (clouds - 0.56) * 2.2);
            cr = Math.round(cr * (1 - ca) + 250 * ca);
            cg = Math.round(cg * (1 - ca) + 252 * ca);
            cb = Math.round(cb * (1 - ca) + 255 * ca);
          }
        } else if (id === 'jupiter') {
          // Clean, refined gas-giant atmospheric bands (NO red pimple/spot!)
          const turb = Math.sin(lon * 4.0 + Math.sin(lat * 9.0) * 1.5) * 0.055 +
                       Math.cos(lon * 7.5 - lat * 12.0) * 0.025;
          const bLat = lat + turb;
          const band1 = Math.sin(bLat * 11.5);
          const band2 = Math.cos(bLat * 5.2 + 0.4);
          const polarDark = Math.max(0, (Math.abs(lat) - 0.92) / 0.65);
          const mix = 0.5 + 0.34 * band1 + 0.16 * band2;
          cr = Math.round((168 + mix * 76) * (1 - polarDark * 0.32));
          cg = Math.round((118 + mix * 94) * (1 - polarDark * 0.30));
          cb = Math.round((78 + mix * 92) * (1 - polarDark * 0.22));
        } else if (id === 'saturn') {
          const turb = Math.sin(lon * 3.0 + lat * 8.0) * 0.02;
          const band = 0.5 + 0.5 * Math.sin((lat + turb) * 13.0);
          const polarHex = Math.abs(lat) > 1.15 ? 0.72 : 1.0;
          cr = Math.round((194 + band * 48) * polarHex);
          cg = Math.round((166 + band * 52) * polarHex);
          cb = Math.round((106 + band * 56) * polarHex);
        } else if (id === 'mars') {
          const absLat = Math.abs(lat);
          const terrain = 0.5 + 0.35 * Math.sin(lon * 3.0 + lat * 2.5) * Math.cos(lat * 3.2 - lon * 1.8) +
                          0.15 * Math.sin(lon * 7.0 - lat * 5.0);
          if (absLat > 1.32) {
            cr = 248; cg = 242; cb = 236;
          } else {
            cr = Math.round(145 + terrain * 86);
            cg = Math.round(52 + terrain * 52);
            cb = Math.round(28 + terrain * 30);
          }
        } else if (id === 'venus') {
          const swirl = 0.5 + 0.5 * Math.sin(lat * 7.0 + Math.sin(lon * 2.5 + lat * 3.0) * 1.6);
          cr = Math.round(205 + swirl * 42);
          cg = Math.round(158 + swirl * 58);
          cb = Math.round(92 + swirl * 58);
        } else if (id === 'mercury') {
          const crat = 0.5 + 0.3 * Math.sin(lon * 6.0) * Math.cos(lat * 6.0) +
                       0.2 * Math.sin(lon * 13.0 + lat * 11.0);
          const g = Math.round(108 + crat * 88);
          cr = g + 4; cg = g; cb = g - 4;
        } else if (id === 'uranus') {
          const band = 0.5 + 0.5 * Math.sin(lat * 6.0);
          cr = Math.round(92 + band * 68);
          cg = Math.round(208 + band * 34);
          cb = Math.round(224 + band * 24);
        } else {
          // Neptune
          const storm = 0.5 + 0.35 * Math.sin(lat * 9.0 + Math.sin(lon * 3.5) * 0.8) + 0.15 * Math.cos(lon * 5.0 - lat * 4.0);
          cr = Math.round(28 + storm * 52);
          cg = Math.round(78 + storm * 86);
          cb = Math.round(192 + storm * 58);
        }

        // True 3D Lambert solar lighting + soft ambient & Fresnel rim
        const ndl = wx * lx + wy * ly + wz * lz;
        const diffuse = Math.max(0, ndl);
        const lit = 0.14 + Math.pow(diffuse, 0.82) * 0.96;
        const rim = Math.pow(1 - nzCam, 3.0) * (0.20 + diffuse * 0.45);

        data[idx]     = Math.min(255, Math.round(cr * lit + rim * 120));
        data[idx + 1] = Math.min(255, Math.round(cg * lit + rim * 145));
        data[idx + 2] = Math.min(255, Math.round(cb * lit + rim * 185));
        data[idx + 3] = Math.round(255 * edgeAlpha * dimAlpha);
      }
    }

    bCtx.putImageData(imgData, 0, 0);
    destCtx.drawImage(buf, sx - screenR, sy - screenR, screenR * 2, screenR * 2);
  }

  // ===== 3D Ring Renderer (Saturn, Uranus, and Black Hole Accretion Disk) =====
  function drawRings3D(c, proj, worldPos, bodyR, innerK, outerK, tiltX, tiltZ, bands, frontHalf, alpha) {
    const segs = 54;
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
        const lx = Math.cos(a) * midR;
        const ly = 0;
        const lz = Math.sin(a) * midR;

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

  // ===== Interstellar / Gargantua 3D Black Hole Renderer =====
  function drawBlackHole3D(c, proj, body, wp, sp, t, dimAlpha, isSelected) {
    const sx = sp.sx;
    const sy = sp.sy;
    const r = Math.max(4, body.radius * sp.scale);

    const diskBands = [
      { pos: 0.08, w: 0.24, col: 'rgba(255, 250, 235, 0.94)' },
      { pos: 0.28, w: 0.28, col: 'rgba(253, 186, 116, 0.85)' },
      { pos: 0.54, w: 0.30, col: 'rgba(249, 115, 22, 0.65)' },
      { pos: 0.82, w: 0.28, col: 'rgba(194, 65, 12, 0.34)' }
    ];

    c.save();
    c.globalAlpha = dimAlpha;

    // 1. Deep outer gravitational glow
    const outerGlow = c.createRadialGradient(sx, sy, r * 0.9, sx, sy, r * 3.8);
    outerGlow.addColorStop(0, 'rgba(251, 146, 60, 0.42)');
    outerGlow.addColorStop(0.38, 'rgba(234, 88, 12, 0.16)');
    outerGlow.addColorStop(0.72, 'rgba(124, 58, 237, 0.07)');
    outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.beginPath();
    c.arc(sx, sy, r * 3.8, 0, Math.PI * 2);
    c.fillStyle = outerGlow;
    c.fill();

    // 2. Back half of 3D swirling accretion disk
    drawRings3D(c, proj, wp, body.radius, 1.32, 3.15, 0.18, -0.14, diskBands, false, dimAlpha);

    // 3. Gravitational Lensing Photon Halo (bent light arching OVER top & UNDER bottom of event horizon!)
    const lensArch = c.createRadialGradient(sx, sy, r * 0.95, sx, sy, r * 1.72);
    lensArch.addColorStop(0, 'rgba(255, 247, 237, 0.92)');
    lensArch.addColorStop(0.22, 'rgba(251, 146, 60, 0.68)');
    lensArch.addColorStop(0.55, 'rgba(234, 88, 12, 0.22)');
    lensArch.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.beginPath();
    c.arc(sx, sy, r * 1.72, 0, Math.PI * 2);
    c.fillStyle = lensArch;
    c.fill();

    // 4. Pitch-Black Event Horizon Sphere
    c.beginPath();
    c.arc(sx, sy, r, 0, Math.PI * 2);
    c.fillStyle = '#000000';
    c.fill();

    // Razor-thin incandescent photon ring around event horizon
    c.beginPath();
    c.arc(sx, sy, r * 1.03, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255, 245, 225, 0.92)';
    c.lineWidth = Math.max(1.2, r * 0.065);
    c.stroke();

    // 5. Front half of 3D swirling accretion disk crossing IN FRONT of the black hole!
    drawRings3D(c, proj, wp, body.radius, 1.32, 3.15, 0.18, -0.14, diskBands, true, dimAlpha);

    // Subtle animated glowing plasma streaks orbiting in the disk
    for (let i = 0; i < 6; i++) {
      const a = t * 1.35 + i * 1.05;
      const rr = body.radius * (1.55 + (i % 3) * 0.45);
      const px = wp.x + Math.cos(a) * rr;
      const pz = wp.z + Math.sin(a) * rr;
      const py = wp.y + Math.sin(a) * rr * 0.18;
      const pt = proj.project(px, py, pz);
      if (pt && pt.depth < sp.depth) {
        c.beginPath();
        c.arc(pt.sx, pt.sy, Math.max(1.2, r * 0.07), 0, Math.PI * 2);
        c.fillStyle = 'rgba(255, 248, 220, 0.85)';
        c.fill();
      }
    }

    if (!selectedId && r > 4) {
      c.font = '600 11px system-ui, -apple-system, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.fillStyle = 'rgba(253, 186, 116, 0.88)';
      c.fillText(body.name, sx, sy + r * 1.6 + 6);
    }

    if (isSelected) {
      c.save();
      c.translate(sx, sy);
      c.rotate(t * 0.35);
      c.beginPath();
      c.setLineDash([8, 8]);
      c.arc(0, 0, r * 2.4, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(251, 146, 60, 0.45)';
      c.lineWidth = 1.2;
      c.stroke();
      c.restore();
    }

    c.restore();
  }

  function drawSun(c, proj, body, wp, sp, t, dimAlpha) {
    const sx = sp.sx;
    const sy = sp.sy;
    const r = Math.max(5, body.radius * sp.scale);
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

    // True 3D granulated plasma Sun sphere!
    renderTrue3DSphere(c, body, wp, sx, sy, r, proj, t, dimAlpha);
    c.restore();
  }

  function drawPlanet(c, proj, body, wp, sp, t, dimAlpha, isSelected) {
    const sx = sp.sx;
    const sy = sp.sy;
    const r = Math.max(2.6, body.radius * sp.scale);

    const saturnRings = [
      { pos: 0.14, w: 0.22, col: 'rgba(180, 155, 115, 0.36)' },
      { pos: 0.42, w: 0.26, col: 'rgba(238, 215, 168, 0.78)' },
      { pos: 0.70, w: 0.18, col: 'rgba(212, 185, 136, 0.56)' },
      { pos: 0.90, w: 0.14, col: 'rgba(248, 232, 196, 0.42)' }
    ];
    const uranusRings = [
      { pos: 0.50, w: 0.24, col: 'rgba(165, 243, 252, 0.34)' }
    ];

    if (body.hasRings) {
      drawRings3D(c, proj, wp, body.radius, 1.32, 2.38, 0.46, 0.16, saturnRings, false, dimAlpha);
    } else if (body.hasTiltRing) {
      drawRings3D(c, proj, wp, body.radius, 1.38, 1.72, 1.45, 0.2, uranusRings, false, dimAlpha);
    }

    // Earth's 3D orbiting Moon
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

    if (isSelected || r > 11) {
      const halo = c.createRadialGradient(sx, sy, r * 0.85, sx, sy, r * 1.55);
      halo.addColorStop(0, `${body.accent}40`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      c.beginPath();
      c.arc(sx, sy, r * 1.55, 0, Math.PI * 2);
      c.fillStyle = halo;
      c.fill();
    }

    // TRUE 3D Ray-Cast Spherical Planet Surface (poles & continents rotate accurately in 3D!)
    renderTrue3DSphere(c, body, wp, sx, sy, r, proj, t, dimAlpha);

    if (body.hasRings) {
      drawRings3D(c, proj, wp, body.radius, 1.32, 2.38, 0.46, 0.16, saturnRings, true, dimAlpha);
    } else if (body.hasTiltRing) {
      drawRings3D(c, proj, wp, body.radius, 1.38, 1.72, 1.45, 0.2, uranusRings, true, dimAlpha);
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
      c.fillStyle = 'rgba(226, 232, 255, 0.78)';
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

    const proj = makeProjector(vw, vh);

    // 1. Deep space backdrop
    const bg = ctx.createRadialGradient(vw * 0.5, vh * 0.45, 20, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.85);
    bg.addColorStop(0, '#0c0824');
    bg.addColorStop(0.48, '#050414');
    bg.addColorStop(1, '#020108');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, vw, vh);

    // 2. 3D Rotating Starfield Dome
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

    // 3. 3D Projected Orbital Rings (skip drawing orbit ring for Black Hole so it floats mysteriously!)
    const orbitSegs = 72;
    for (let i = 1; i < BODIES.length; i++) {
      const b = BODIES[i];
      if (b.isBlackHole) continue;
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

    // 4. 3D Asteroid Belt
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

    // 5. Depth-Sort Sun + All 8 Planets + Black Hole (farthest -> closest)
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
        drawSun(ctx, proj, item.body, item.wp, item.sp, simTime, dim);
      } else if (item.body.isBlackHole) {
        drawBlackHole3D(ctx, proj, item.body, item.wp, item.sp, simTime, dim, isSel);
      } else {
        drawPlanet(ctx, proj, item.body, item.wp, item.sp, simTime, dim, isSel);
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
        cam.tdist = Math.max(60, Math.min(2400, pinchStartCamDist * (pinchStartDist / Math.max(10, dist))));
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
