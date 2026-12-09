const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

try {
  if (tg) {
    tg.ready();
    tg.expand();
  }
} catch {
  // ignore Telegram SDK init issues
}

function haptic(type = 'light') {
  try {
    if (tg && tg.HapticFeedback) {
      if (type === 'selection') tg.HapticFeedback.selectionChanged();
      else tg.HapticFeedback.impactOccurred(type);
    }
  } catch {
    // ignore outside Telegram
  }
}
window.haptic = haptic;

const STORAGE_CDZ_KEY = 'mesh_cdz_done_v1';
const STORAGE_THEME_KEY = 'mesh_theme_v2';
const STORAGE_XP_UNLOCKED_KEY = 'mesh_xp_unlocked_v1';
const STORAGE_HACKER_UNLOCKED_KEY = 'mesh_hacker_unlocked_v1';
const STORAGE_BACKROOMS_UNLOCKED_KEY = 'mesh_backrooms_unlocked_v1';
const STORAGE_CUSTOM_THEMES_KEY = 'mesh_custom_themes_v1';
const STORAGE_CHAT_NICK_KEY = 'mesh_chat_nick_v1';
const STORAGE_CHAT_REACTS_KEY = 'mesh_chat_my_reacts_v1';
const STORAGE_SEEN_VER_KEY = 'mesh_seen_ver_v1';
const STORAGE_VISITOR_ID_KEY = 'mesh_visitor_id_v1';
const STORAGE_TBUCKS_KEY = 'mesh_tbucks_v1';
const OWNER_TG_ID = 8210947048;

const CHAT_REACTION_EMOJIS = ['👍', '👎', '💩', '😢', '❤️'];

const APP_VERSION = '4.1';
const CHANGELOG = [
  {
    ver: 'v4.1',
    date: '09.12.2026',
    title: 'Свободная 3D-камера в Сакуре и большая полировка всех тем',
    points: [
      'Исправлена 3D-камера в «3D Песочнице Сакуры» — теперь она свободно поднимается и смотрит сверху вниз под любым углом (от уровня глаз с видом на гору Фудзи до вида с неба), а 3D-вода стала гладкой без квадратной сетки',
      'В теме «Сакура» на верхнем углу каждой карточки появился объёмный цветок сакуры, а японские иллюстрации (ветвь, Тории, фонарик) перенесены вниз, чтобы не перекрывать бейджи',
      'Большой аудит всех тем: исправлен контраст кнопок в Emerald, улучшены Чат/Редактор/модалки в Windows XP и Cloud, устранён конфликт блика и фишки в Казино, добавлено неоновое свечение карточек в Аркаде, Космосе и Midnight Rose'
    ]
  },
  {
    ver: 'v4.0',
    date: '09.12.2026',
    title: 'Солнечная Япония «Сакура» и настоящая 3D Песочница',
    points: [
      'Тема «Сакура» полностью переработана: голубое весеннее небо, сияющее солнце, цветущие деревья сакуры, Фудзи на горизонте и светлые карточки японской бумаги васи',
      'На каждом виджете и карточке добавлены японские векторные атрибуты: цветущая ветвь сакуры, ворота Тории с восходящим солнцем, фонарик Тётин и красная печать Ханко «桜»',
      'Вместо плоского 2D-сада — полноценная «3D Песочница Сакуры» с вращением 360°: сыпь 3D-песок (от золотых пляжей до заснеженной вершины Фудзи), выкапывай ручьи с живой прозрачной 3D-водой, сажай объёмные 3D-деревья сакуры с осыпающимися лепестками и ставь 3D-ворота Тории'
    ]
  },
  {
    ver: 'v3.8',
    date: '09.12.2026',
    title: 'Плавный 2048 с анимацией и Неоновый Тетрис в Аркаде',
    points: [
      'В 2048 переписан движок на плавные GPU-анимации: плитки реально скользят по полю, пружинят и вспыхивают при слиянии, а над счётом всплывает +очки',
      'Сапёр заменён на Неоновый Тетрис (10×20) с призрачным контуром падения фигуры, превью следующей фигуры, уровнями скорости, удобными кнопками для телефона и общим Топ-10 класса'
    ]
  },
  {
    ver: 'v3.7',
    date: '09.12.2026',
    title: 'Новая тема «Аркада» + Игровой зал (Змейка, 2048, Сапёр)',
    points: [
      'Добавлена ретро-неоновая тема «Аркада» в стиле 80-х с лазерной сеткой на фоне',
      'В теме «Аркада» плавно появляется кнопка «Игровой зал · Аркада 80-х» — открывает зал с тремя классическими мини-играми: Змейка, 2048 и Сапёр',
      'Удобное управление и на ПК (стрелки / WASD / правый клик), и на телефоне (свайпы, D-pad, режим флажков)',
      'Общая онлайн-таблица рекордов класса для каждой игры — ставь рекорды под своим ником и обгоняй одноклассников'
    ]
  },
  {
    ver: 'v3.6',
    date: '06.12.2026',
    title: '10-полосный Эквалайзер, премиальные иконки и отступы',
    points: [
      'В разделе «Музыка» появился настоящий 10-полосный графический Эквалайзер (32 Гц – 16 кГц, от −12 до +12 дБ) с 12 пресетами: Ровный, Бас+, Сабвуфер, Верха+, Вокал, Рок, Электроника, Классика, Громкость, V-образный, Ночной и Свой',
      'Добавлен переключатель «Запомнить для этого трека» — сохраняет настройки басов и частот отдельно под каждый трек',
      'Все смайлики в музыкальном плеере заменены на чистые векторные SVG-символы',
      'Увеличены отступы кнопок в темах и «Редакторе» для телефонов, а кнопка «Солнечная система» в теме «Космос» больше не слипается с верхним меню'
    ]
  },
  {
    ver: 'v3.5',
    date: '06.12.2026',
    title: 'Онлайн-каталог музыки (поиск + скачивание прямо в библиотеку)',
    points: [
      'В разделе «Музыка» появился полноценный онлайн-поиск треков и артистов (как в SoundCloud) + быстрые жанры: Тренды, Phonk, Lo-Fi, Hip-Hop, Electronic, Synthwave',
      'Полные треки с обложками и перемоткой играют прямо на сайте и в Telegram Mini App',
      'Кнопка ⬇ рядом с любым найденным треком скачивает и сохраняет его прямо в твой раздел «Мои» (работает даже офлайн)'
    ]
  },
  {
    ver: 'v3.4',
    date: '06.12.2026',
    title: 'Музыкальная библиотека и встроенный плеер',
    points: [
      'Добавлена отдельная вкладка «Музыка» с 6 встроенными треками (Lo-Fi, Rainy Chill, Космос Ambient, Synthwave, Chillhop и Deep Focus) — работают мгновенно на сайте и в Telegram Mini App',
      'Можно загружать свои MP3 / M4A / WAV треки с телефона или ПК — они сохраняются в библиотеке и доступны даже без интернета',
      'Настройки звука: плавная громкость (ползунок, кнопки − / + и быстрый mute — работает и на iPhone), повтор, перемешивание и тёплый Lo-Fi фильтр',
      'Компактный мини-плеер внизу экрана: музыка продолжает играть без прерываний при переходе между домашкой, расписанием, чатом и казино'
    ]
  },
  {
    ver: 'v3.3',
    date: '06.12.2026',
    title: 'Онлайн «Арена джекпота» в Казино',
    points: [
      'Добавлена новая минималистичная онлайн-игра «Арена джекпота» для 2 и более игроков',
      'Чем больше твоя ставка в Тбаксах (₮) относительно других, тем больше закрашенной территории и выше процент на победу',
      'Как только заходит 2-й игрок, начинается отсчёт, после чего по арене запускается шарик и забирает весь банк тот, на чьей зоне он остановился'
    ]
  },
  {
    ver: 'v3.2',
    date: '06.12.2026',
    title: 'Минималистичные 3D-планеты, эффект «рыбий глаз» у Чёрной дыры и галактики',
    points: [
      'Планеты в «Солнечной системе» перерисованы в чистом 3D-минимализме без лишнего текстурного шума — мягкий матовый объём, идеальный свет и тень, атмосферный ореол',
      'При приближении к Чёрной дыре включается эффект «рыбий глаз» и гравитационное искажение пространства: звёзды, галактики и орбиты изгибаются вокруг горизонта событий',
      'Фон космоса прокачан: 900 объёмных 3D-звёзд, далёкие спиральные галактики и сияющие туманности вокруг всей системы'
    ]
  },
  {
    ver: 'v3.1',
    date: '06.12.2026',
    title: 'Настоящие 3D-сферы планет и Чёрная дыра',
    points: [
      'Все планеты в «Солнечной системе» переведены на честный 3D-сферический шейдер: при наклоне камеры сверху или снизу видны настоящие полюса, 3D-материки, полосы атмосферы и объёмный терминатор света и тени',
      'Добавлена Чёрная дыра с горизонтом событий, фотонным кольцом, 3D-аккреционным диском и эффектом гравитационного линзирования + отдельная запись в Бортовом журнале',
      'Обновлена текстура Юпитера — убрали лишнее красное пятно, оставили чистые газовые полосы'
    ]
  },
  {
    ver: 'v3.0',
    date: '06.12.2026',
    title: 'Интерактивная Солнечная система и Бортовой журнал',
    points: [
      'В теме «Космос» появилась светящаяся кнопка «Солнечная система» — открывает полноэкранную интерактивную 3D-сцену',
      'Солнце и все 8 планет (включая кольца Сатурна, Луну у Земли и пояс астероидов) с вращением по орбитам и вокруг оси',
      'Кликай по любой планете или выбирай её внизу — камера кинематографично перелетает и удерживает её в фокусе',
      'Панель «Бортовой журнал» в стиле терминала корабля с эффектом печати: состав, дата открытия и описание каждой планеты'
    ]
  },
  {
    ver: 'v2.9',
    date: '06.12.2026',
    title: '3D-фишка кликера, минималистичная 3D-рулетка и Чёт/Нечёт',
    points: [
      'Вместо монеты в кликере Тбаксов теперь объёмная 3D-покерная фишка ₮ с золотыми искрами',
      'Рулетка перерисована в 3D-минималистичном стиле без резких белых краёв и бликов',
      'Добавлены ставки на Чётное (×2) и Нечётное (×2) в онлайн-рулетку'
    ]
  },
  {
    ver: 'v2.8',
    date: '06.12.2026',
    title: 'Круглая 3D-рулетка с шариком и 3D-монета кликера',
    points: [
      'Лента заменена на настоящую европейскую рулетку на 37 секторов с деревянно-золотым ободом, крестовиной и 3D-шариком, который крутится, скатывается и падает с отскоком в выпавшую ячейку',
      'Добавлена ставка на Зелёное «0» с выигрышем ×14 (кроме Красного ×2 и Чёрного ×2)',
      'Монета в кликере Тбаксов теперь объёмная в 3D — наклоняется в точку нажатия и разбрасывает золотые искры'
    ]
  },
  {
    ver: 'v2.7',
    date: '06.12.2026',
    title: 'Тбаксы (₮), кликер, онлайн-рулетка и лидерборд',
    points: [
      'В теме «Казино» появилась валюта Тбаксы (₮) — счётчик отображается прямо в шапке',
      'Добавлен кликер Тбаксов (+1 ₮ за клик) с анимацией',
      'Онлайн-рулетка Красное / Чёрное (×2) с общими раундами каждые 15 секунд и списком ставок игроков в реальном времени с никами из чата',
      'Добавлен общий лидерборд игроков с наибольшим количеством Тбаксов'
    ]
  },
  {
    ver: 'v2.6',
    date: '06.12.2026',
    title: 'Реакции в чате и 3-я секретная тема',
    points: [
      'В чате появились реакции на сообщения: 👍 👎 💩 😢 ❤️ — нажми «+» под любым сообщением',
      'Добавлена новая секретная тема с ASCII-глазом, который следит за курсором и пальцем — подсказка спрятана в меню тем'
    ]
  },
  {
    ver: 'v2.5',
    date: '06.12.2026',
    title: 'Тема «Казино» и 3D-монетка удачи',
    points: [
      'Добавлена тема «Казино» — изумрудное сукно, золотые рамки, покерные фишки и тузы по углам виджетов, падающие доллары и масти',
      'При включении темы появляется отдельная вкладка «Казино» с объёмной 3D-монеткой: быстрый подброс, замедленная съёмка в воздухе и падение на игровой стол с отскоком',
      'Выпадает «Вам сегодня везёт!» (зелёная сторона с галочкой) или «Сегодня не ваш день» (красная сторона с крестиком), плюс счётчик побед и поражений'
    ]
  },
  {
    ver: 'v2.4',
    date: '06.12.2026',
    title: 'Общий чат + список обновлений',
    points: [
      'Добавлена вкладка «Чат» — можно переписываться прямо на сайте и в Telegram Mini App в реальном времени',
      'Автоподхват имени из Telegram и свой ник на сайте',
      'Появилась кнопка версии в шапке со списком всех обновлений'
    ]
  },
  {
    ver: 'v2.3',
    date: '06.12.2026',
    title: 'Темы «Космос» и «Cloud» + вкладка «Редактор»',
    points: [
      'Новая космическая тема «Космос» с планетой, туманностью, мерцающими звёздами и метеорами',
      'Спокойная светлая тема «Cloud» с чётким контрастом карточек без реби в глазах',
      'Создание, редактирование и импорт своих тем вынесены в отдельную вкладку «Редактор»'
    ]
  },
  {
    ver: 'v2.2',
    date: '06.12.2026',
    title: 'Облачные коды тем в HD',
    points: [
      'Свои темы с фотографией теперь сохраняются в облако и делятся коротким кодом вида MESH-7K9A2Q',
      'Друг вставляет 6-символьный код и получает тему с тем же HD-фото, блюром и цветами'
    ]
  },
  {
    ver: 'v2.1',
    date: '06.12.2026',
    title: 'Секретные темы',
    points: [
      'Добавлены 2 скрытые пасхалки: Windows XP (dreamcore) и Hacker // 0xFF (Матрица)',
      'Подсказки по открытию спрятаны в меню тем и в подвале сайта'
    ]
  },
  {
    ver: 'v2.0',
    date: '05.12.2026',
    title: 'Расписание 7М, таймер уроков и Новый год',
    points: [
      'Добавлена вкладка «Расписание» на Пн–Пт с кабинетами и живым таймером текущего/следующего урока',
      'Плавные свайпы влево/вправо, анимированные ползунки и новогодняя тема со снегом и гирляндами'
    ]
  }
];

const THEMES = [
  { id: 'dark',    name: 'Obsidian',      swatch: 'linear-gradient(135deg, #0a84ff, #1c202c)', meta: '#07090f' },
  { id: 'space',   name: 'Космос',        swatch: 'linear-gradient(135deg, #a855f7, #06b6d4)', meta: '#050412' },
  { id: 'newyear', name: 'Новый год',     swatch: 'linear-gradient(135deg, #e11d48 45%, #15803d 100%)', meta: '#0c1713' },
  { id: 'casino',  name: 'Казино',        swatch: 'linear-gradient(135deg, #f5c542, #065f46)', meta: '#05160e' },
  { id: 'arcade',  name: 'Аркада',        swatch: 'linear-gradient(135deg, #ff2e97, #00f0ff)', meta: '#0b0618' },
  { id: 'sakura',  name: 'Сакура',        swatch: 'linear-gradient(135deg, #38bdf8, #f472b6)', meta: '#4da6f0' },
  { id: 'rose',    name: 'Midnight Rose', swatch: 'linear-gradient(135deg, #ff375f, #581c87)', meta: '#120814' },
  { id: 'emerald', name: 'Emerald',       swatch: 'linear-gradient(135deg, #30d158, #0f3d2e)', meta: '#05110d' },
  { id: 'cloud',   name: 'Cloud',         swatch: 'linear-gradient(135deg, #f8fafc, #94a3b8)', meta: '#dde3ec' },
  { id: 'xp',        name: 'Windows XP',       swatch: 'linear-gradient(135deg, #0053ee 50%, #4eb849 50%)', meta: '#0053ee', secret: 'xp' },
  { id: 'hacker',    name: 'Hacker // 0xFF',   swatch: 'linear-gradient(135deg, #00ff41, #020804)', meta: '#020804', secret: 'hacker' },
  { id: 'backrooms', name: 'Backrooms // EYE', swatch: 'linear-gradient(135deg, #dc2626, #090304)', meta: '#050203', secret: 'backrooms' }
];

let homeworkData = null;
let scheduleData = null;
let activeMode = 'homework';
let activeDate = null;
let activeWeekday = null;

function isXpUnlocked() {
  return localStorage.getItem(STORAGE_XP_UNLOCKED_KEY) === '1';
}

function isHackerUnlocked() {
  return localStorage.getItem(STORAGE_HACKER_UNLOCKED_KEY) === '1';
}

function isBackroomsUnlocked() {
  return localStorage.getItem(STORAGE_BACKROOMS_UNLOCKED_KEY) === '1';
}

function isThemeUnlocked(theme) {
  if (!theme.secret) return true;
  if (theme.secret === 'xp') return isXpUnlocked();
  if (theme.secret === 'hacker') return isHackerUnlocked();
  if (theme.secret === 'backrooms') return isBackroomsUnlocked();
  return false;
}

function getDoneMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CDZ_KEY) || '{}');
  } catch {
    return {};
  }
}

function setDone(id, val) {
  const map = getDoneMap();
  map[id] = val;
  localStorage.setItem(STORAGE_CDZ_KEY, JSON.stringify(map));
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

function syncStars(active) {
  const layer = document.getElementById('stars-layer');
  if (!layer) return;
  if (!active) {
    layer.innerHTML = '';
    return;
  }
  if (layer.childElementCount > 0) return;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.className = 'twinkle-star';
    const size = (1.5 + Math.random() * 2.2).toFixed(1);
    s.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    s.style.top = `${(Math.random() * 100).toFixed(2)}%`;
    s.style.width = `${size}px`;
    s.style.height = `${size}px`;
    s.style.setProperty('--twinkle-dur', `${(2.4 + Math.random() * 3.6).toFixed(2)}s`);
    s.style.setProperty('--twinkle-delay', `${(Math.random() * 4).toFixed(2)}s`);
    frag.appendChild(s);
  }
  for (let i = 0; i < 2; i++) {
    const m = document.createElement('span');
    m.className = 'shooting-star';
    m.style.top = `${10 + i * 28}%`;
    m.style.left = `${15 + i * 35}%`;
    m.style.setProperty('--shoot-delay', `${i * 5.5 + 1.5}s`);
    frag.appendChild(m);
  }
  layer.appendChild(frag);
}

function syncSnow(active) {
  const layer = document.getElementById('snow-layer');
  if (!layer) return;
  if (!active) {
    layer.innerHTML = '';
    return;
  }
  if (layer.childElementCount > 0) return;

  const glyphs = ['❄', '❅', '✻', '❄'];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 55; i++) {
    const flake = document.createElement('span');
    const isGlyph = i % 2 === 0;
    flake.className = isGlyph ? 'snowflake' : 'snowflake dot';
    const left = ((i * 1.85 + (i % 5) * 3.7) % 99).toFixed(1);
    const dur = (6.5 + (i % 8) * 1.5).toFixed(1);
    const delay = (-((i * 0.9) % 14)).toFixed(1);
    const drift = ((i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 9)) + 'px';
    const rot = ((i % 2 === 0 ? 1 : -1) * (120 + (i % 4) * 60)) + 'deg';
    const op = (0.55 + (i % 4) * 0.12).toFixed(2);

    if (isGlyph) {
      flake.textContent = glyphs[i % glyphs.length];
      flake.style.fontSize = `${(9 + (i % 5) * 2.4).toFixed(1)}px`;
    } else {
      const size = (3.5 + (i % 4) * 1.5).toFixed(1);
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
    }
    flake.style.left = `${left}%`;
    flake.style.animationDuration = `${dur}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--drift', drift);
    flake.style.setProperty('--rot', rot);
    flake.style.setProperty('--op', op);
    frag.appendChild(flake);
  }
  layer.appendChild(frag);
}

function syncMatrix(active) {
  const layer = document.getElementById('matrix-layer');
  if (!layer) return;
  if (!active) {
    layer.innerHTML = '';
    return;
  }
  if (layer.childElementCount > 0) return;

  const chars = '01010110ｱｶｻﾀﾅﾊﾏﾔﾗﾜ0xFF><#_';
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 28; i++) {
    const col = document.createElement('div');
    col.className = 'matrix-col';
    let str = '';
    const len = 8 + (i % 6) * 2;
    for (let j = 0; j < len; j++) {
      str += chars[(i * 7 + j * 5) % chars.length] + '\n';
    }
    col.textContent = str;
    col.style.left = `${((i * 3.6 + 1) % 98).toFixed(1)}%`;
    col.style.animationDuration = `${(5.5 + (i % 7) * 1.4).toFixed(1)}s`;
    col.style.animationDelay = `${(-((i * 1.1) % 10)).toFixed(1)}s`;
    frag.appendChild(col);
  }
  layer.appendChild(frag);
}

const CUSTOM_VAR_KEYS = [
  '--bg', '--text', '--text-secondary', '--text-tertiary',
  '--glass-bg', '--glass-bg-strong', '--glass-inner', '--glass-border', '--glass-highlight',
  '--pill-track', '--pill-active-bg', '--pill-active-text', '--accent',
  '--radius-xl', '--radius-lg', '--custom-blur', '--custom-bright'
];

function getCustomThemes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CUSTOM_THEMES_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveCustomThemes(list) {
  localStorage.setItem(STORAGE_CUSTOM_THEMES_KEY, JSON.stringify(list));
}

function hexToRgb(hex) {
  const h = (hex || '#141b2d').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function clearCustomThemeVars() {
  for (const k of CUSTOM_VAR_KEYS) {
    document.body.style.removeProperty(k);
  }
  const bgEl = document.getElementById('custom-bg');
  if (bgEl) bgEl.style.backgroundImage = '';
}

function syncCasinoTab(active) {
  const btn = document.querySelector('.mode-btn-casino');
  if (btn) btn.hidden = !active;
  const pill = document.getElementById('tbucks-pill');
  if (pill) {
    pill.hidden = !active;
    if (active) updateTBucksUI();
  }
  if (!active && activeMode === 'casino') {
    stopCasinoTimers();
    switchMode('homework', false);
  }

  const layer = document.getElementById('casino-layer');
  if (!layer) return;
  if (!active) {
    layer.innerHTML = '';
    return;
  }
  if (layer.childElementCount > 0) return;

  const symbols = ['$', '$', '$', '♠', '♥', '♦', '♣', '$'];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 26; i++) {
    const el = document.createElement('span');
    const sym = symbols[i % symbols.length];
    const isDollar = sym === '$';
    const isRed = sym === '♥' || sym === '♦';
    el.className = 'casino-float ' + (isDollar ? 'is-dollar' : (isRed ? 'is-red-suit' : 'is-gold-suit'));
    el.textContent = sym;
    el.style.left = `${(Math.random() * 96).toFixed(1)}%`;
    el.style.fontSize = `${(isDollar ? 16 + Math.random() * 12 : 13 + Math.random() * 9).toFixed(1)}px`;
    el.style.setProperty('--fall-dur', `${(9 + Math.random() * 10).toFixed(2)}s`);
    el.style.setProperty('--fall-delay', `${(-Math.random() * 16).toFixed(2)}s`);
    el.style.setProperty('--drift', `${(-26 + Math.random() * 52).toFixed(1)}px`);
    frag.appendChild(el);
  }
  layer.appendChild(frag);
}

let backroomsRafId = null;
let backroomsPointerBound = false;
const eyeTarget = { x: 0, y: 0 };
const eyeCurr = { x: 0, y: 0 };

function bindBackroomsPointer() {
  if (backroomsPointerBound) return;
  backroomsPointerBound = true;
  const updatePtr = (clientX, clientY) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const cx = w * 0.5;
    const cy = h * 0.45;
    eyeTarget.x = Math.max(-1, Math.min(1, (clientX - cx) / (w * 0.42)));
    eyeTarget.y = Math.max(-1, Math.min(1, (clientY - cy) / (h * 0.42)));
  };
  document.addEventListener('pointermove', (e) => updatePtr(e.clientX, e.clientY), { passive: true });
  document.addEventListener('mousemove', (e) => updatePtr(e.clientX, e.clientY), { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) updatePtr(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  document.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) updatePtr(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
}

function syncBackroomsEye(active) {
  const canvas = document.getElementById('backrooms-eye-canvas');
  if (!canvas) return;
  if (backroomsRafId) {
    cancelAnimationFrame(backroomsRafId);
    backroomsRafId = null;
  }
  const ctx = canvas.getContext('2d');
  if (!active) {
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  bindBackroomsPointer();
  const ramp = ' .,:;-~=+*!icvxzr1tfjnuXYUJ0QOZmwqpdbkhao#MW&8%B@$';
  const rampLen = ramp.length;

  // Gothic Crimson-Black-White palettes (crisp white sclera + deep crimson iris + dark maroon lids)
  const PAL_IRIS = [];
  const PAL_SCLERA = [];
  const PAL_LID = [];
  for (let i = 0; i < 16; i++) {
    const l = i / 15;
    // Deep saturated crimson iris
    PAL_IRIS.push(`rgb(${Math.round(95 + l * 160)},${Math.round(6 + Math.pow(l, 2.2) * 44)},${Math.round(10 + Math.pow(l, 2.2) * 48)})`);
    // Crisp white / light ash sclera with subtle warm tint
    const wv = Math.round(115 + l * 140);
    PAL_SCLERA.push(`rgb(${wv},${Math.round(wv * 0.94)},${Math.round(wv * 0.95)})`);
    // Dark maroon / charcoal-red eyelids
    PAL_LID.push(`rgb(${Math.round(52 + l * 100)},${Math.round(10 + l * 32)},${Math.round(12 + l * 34)})`);
  }

  // Slight menacing gothic slant (-6.5 deg)
  const TILT = -0.115;
  const cosT = Math.cos(TILT);
  const sinT = Math.sin(TILT);

  let nextBlinkAt = performance.now() + 2600 + Math.random() * 3400;
  let blinkStart = 0;
  let glitchUntil = 0;
  let glitchSeed = 0;
  let prevTargetX = eyeTarget.x;
  let prevTargetY = eyeTarget.y;
  let motionEnergy = 0;
  let shimmerTick = 0;
  let pupilCurr = 0.22;
  let pupilGoal = 0.22;
  let nextPupilShiftAt = performance.now() + 800;

  // Chaotic organic deformation state (warps randomly and smoothly returns to normal)
  let deformStart = 0;
  let deformDur = 600;
  let nextDeformAt = performance.now() + 1400;
  let deformStretchX = 0;
  let deformStretchY = 0;
  let deformWaveAmp = 0;
  let deformPhase = 0;

  const hash2 = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };

  const draw = (now) => {
    backroomsRafId = requestAnimationFrame(draw);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (canvas.width !== vw || canvas.height !== vh) {
      canvas.width = vw;
      canvas.height = vh;
    }

    // Track cursor speed -> drives character shimmer & reactive pupil dilation!
    const ptrDelta = Math.hypot(eyeTarget.x - prevTargetX, eyeTarget.y - prevTargetY);
    prevTargetX = eyeTarget.x;
    prevTargetY = eyeTarget.y;
    motionEnergy = Math.min(1, motionEnergy * 0.86 + ptrDelta * 4.5);
    if (motionEnergy > 0.05) {
      shimmerTick += motionEnergy * 2.2;
    }

    // Smooth responsive eye tracking right with the cursor
    eyeCurr.x += (eyeTarget.x - eyeCurr.x) * 0.24;
    eyeCurr.y += (eyeTarget.y - eyeCurr.y) * 0.24;

    // Periodic chromatic glitch burst
    if (now > glitchUntil && (Math.random() < 0.032 || (motionEnergy > 0.65 && Math.random() < 0.16))) {
      glitchUntil = now + 120 + Math.random() * 200;
      glitchSeed = Math.random() * 100;
    }
    const isGlitch = now < glitchUntil;

    const yaw = eyeCurr.x * 0.72;
    const pitch = eyeCurr.y * 0.52;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    // Fast chaotic organic pupil dilation/constriction
    if (now >= nextPupilShiftAt) {
      const modes = [0.095, 0.13, 0.19, 0.27, 0.33, 0.37];
      pupilGoal = modes[Math.floor(Math.random() * modes.length)];
      nextPupilShiftAt = now + 260 + Math.random() * 680;
    }
    const breathe = Math.sin(now * 0.009) * 0.018;
    pupilCurr += (Math.max(0.085, Math.min(0.38, pupilGoal + breathe)) - pupilCurr) * 0.18;
    const irisAngle = 0.52;

    // Realistic blink
    let blink = 0;
    if (now >= nextBlinkAt && blinkStart === 0) blinkStart = now;
    if (blinkStart > 0) {
      const bp = (now - blinkStart) / 210;
      if (bp >= 1) {
        blinkStart = 0;
        nextBlinkAt = now + 3000 + Math.random() * 4400;
      } else {
        blink = Math.sin(bp * Math.PI);
      }
    }

    ctx.fillStyle = '#040102';
    ctx.fillRect(0, 0, vw, vh);

    const cellW = vw < 520 ? 5.6 : 6.8;
    const cellH = vw < 520 ? 7.6 : 9.2;
    const centerPxX = vw * 0.5;
    const centerPxY = vh * 0.46;

    // Bigger, dramatic close-up eye filling the viewport!
    const eyeW = Math.min(vw * 0.56, vh * 0.80);
    const eyeH = eyeW * 0.43;
    const sphereR = eyeW * 0.66;

    // Only iterate over the eye's bounding box -> silky 60fps
    const minC = Math.max(0, Math.floor((centerPxX - eyeW * 1.16) / cellW));
    const maxC = Math.min(Math.ceil(vw / cellW), Math.ceil((centerPxX + eyeW * 1.16) / cellW));
    const minR = Math.max(0, Math.floor((centerPxY - eyeH * 1.50) / cellH));
    const maxR = Math.min(Math.ceil(vh / cellH), Math.ceil((centerPxY + eyeH * 1.32) / cellH));

    ctx.font = `700 ${Math.round(cellH + 0.5)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textBaseline = 'top';

    const glitchRow1 = isGlitch ? minR + Math.floor(hash2(glitchSeed, 1) * (maxR - minR)) : -999;
    const glitchRow2 = isGlitch ? minR + Math.floor(hash2(glitchSeed, 2) * (maxR - minR)) : -999;
    const glitchRow3 = isGlitch ? minR + Math.floor(hash2(glitchSeed, 3) * (maxR - minR)) : -999;
    const glitchRow4 = isGlitch ? minR + Math.floor(hash2(glitchSeed, 4) * (maxR - minR)) : -999;
    const shimmerInt = Math.floor(shimmerTick);
    const openFactor = Math.max(0.015, 1 - blink * 0.97);

    // Clean, smooth iris & pupil strictly inside the eyelids (no overflow)
    const activeIrisAngle = irisAngle;
    const activePupilAngle = pupilCurr;
    const deformAmt = 0;

    // Ambient gothic static & glitch streaks outside the eye (red & crisp white)
    const staticTick = Math.floor(now / 120);
    const staticCount = isGlitch ? 95 : 44;
    for (let s = 0; s < staticCount; s++) {
      const sx = hash2(s + 1, staticTick) * vw;
      const sy = hash2(s + 99, staticTick) * vh;
      if (isGlitch && s % 4 === 0) {
        ctx.fillStyle = s % 8 === 0 ? 'rgba(255, 255, 255, 0.78)' : 'rgba(255, 30, 66, 0.80)';
        ctx.fillText('===##', sx, sy);
      } else {
        ctx.fillStyle = s % 5 === 0 ? 'rgba(220, 38, 38, 0.52)' : 'rgba(210, 195, 195, 0.24)';
        ctx.fillText(s % 3 === 0 ? '#' : (s % 2 === 0 ? ':' : '.'), sx, sy);
      }
    }

    for (let r = minR; r <= maxR; r++) {
      const rawPy = r * cellH - centerPxY;
      const inBand = isGlitch && (
        Math.abs(r - glitchRow1) < 4 ||
        Math.abs(r - glitchRow2) < 3 ||
        Math.abs(r - glitchRow3) < 3 ||
        Math.abs(r - glitchRow4) < 2
      );
      const bandShiftPx = inBand ? ((hash2(r, Math.floor(now / 40)) - 0.5) * 48) : 0;

      for (let c = minC; c <= maxC; c++) {
        const rawPx = c * cellW - centerPxX + bandShiftPx;

        // Subtle gothic gaze slant
        const px = rawPx * cosT - rawPy * sinT;
        const py = rawPx * sinT + rawPy * cosT;

        const nx = px / eyeW;
        const ny = py / eyeH;
        const absNx = Math.abs(nx);

        const insideX = absNx < 1.08;
        const arch = Math.max(0, 1 - Math.min(1, nx * nx));
        const asym = nx < 0 ? (1 - 0.12 * absNx) : (1 + 0.05 * nx);
        const upperLid = -Math.pow(arch, 0.72) * 1.06 * asym * openFactor;
        const lowerLid = Math.pow(arch, 0.86) * 0.88 * openFactor;

        const shimmerOff = motionEnergy > 0.06
          ? Math.floor((hash2(c + shimmerInt, r) - 0.5) * 10 * motionEnergy)
          : 0;

        // Precompute 3D sphere polar angle so oversized pupil/iris can physically BREAK OUT of the eyelids!
        const sx = (px / sphereR) - deformStretchX * deformAmt;
        const sy = (py / sphereR) - deformStretchY * deformAmt;
        const r2 = sx * sx + sy * sy;
        const sz = Math.sqrt(Math.max(0.02, 1 - Math.min(0.98, r2)));
        const x1 = sx * cosY - sz * sinY;
        const z1 = sx * sinY + sz * cosY;
        const y2 = sy * cosP - z1 * sinP;
        const z2 = sy * sinP + z1 * cosP;
        const polar = Math.acos(Math.max(-1, Math.min(1, z2)));

        const isOverflowing = false;
        const insideLids = absNx < 1.04 && ny >= upperLid && ny <= lowerLid;

        if (!insideLids && !isOverflowing) {
          if (!insideX) continue;

          // Sleek upper eyelid + crease + lashes
          const upperOuter = -Math.pow(Math.max(0, 1 - Math.min(1, (nx / 1.08) * (nx / 1.08))), 0.68) * 1.38;
          if (ny < upperLid && ny > upperOuter) {
            const d = (upperLid - ny) / Math.max(0.10, upperLid - upperOuter);
            const crease = Math.exp(-Math.pow((d - 0.65) / 0.16, 2));
            const lidFold = Math.sin(d * Math.PI);
            const lash = d < 0.28 ? Math.max(0, Math.sin(nx * 56 + d * 8)) : 0;
            const lum = Math.max(0.08, Math.min(0.84, (lidFold * 0.56 + lash * 0.28) * (1 - crease * 0.68) * (1 - absNx * 0.50)));
            if (lum > 0.14) {
              const rIdx = Math.max(1, Math.min(rampLen - 1, Math.floor(lum * rampLen) + shimmerOff));
              ctx.fillStyle = inBand && hash2(c, r) > 0.7
                ? '#ffffff'
                : (d < 0.22 ? PAL_IRIS[Math.min(15, Math.floor(lum * 15))] : PAL_LID[Math.min(15, Math.floor(lum * 15))]);
              ctx.fillText(ramp[rIdx], c * cellW, r * cellH);
            }
            continue;
          }

          // Sleek lower eyelid rim
          const lowerOuter = Math.pow(Math.max(0, 1 - Math.min(1, (nx / 1.07) * (nx / 1.07))), 0.78) * 1.16;
          if (ny > lowerLid && ny < lowerOuter) {
            const d = (ny - lowerLid) / Math.max(0.08, lowerOuter - lowerLid);
            const rim = Math.exp(-Math.pow((d - 0.18) / 0.18, 2)) * 0.52;
            const fold = Math.sin(d * Math.PI) * 0.34;
            const lum = Math.max(0.06, Math.min(0.68, (rim + fold) * (1 - absNx * 0.55)));
            if (lum > 0.12) {
              const rIdx = Math.max(1, Math.min(rampLen - 1, Math.floor(lum * rampLen) + shimmerOff));
              ctx.fillStyle = inBand && hash2(c, r) > 0.75 ? '#ffffff' : PAL_LID[Math.min(15, Math.floor(lum * 15))];
              ctx.fillText(ramp[rIdx], c * cellW, r * cellH);
            }
          }
          continue;
        }

        // === INSIDE EYEBALL (OR OVERFLOWING OUT OF EYELIDS!) ===
        const lidDist = Math.max(0, (ny - upperLid) / Math.max(0.08, lowerLid - upperLid));
        const lidShadow = isOverflowing && !insideLids
          ? 0.95
          : Math.min(1, 0.24 + Math.pow(lidDist, 0.55) * 0.86);

        // Tear duct (caruncle)
        if (insideLids && nx < -0.78 && Math.abs(ny) < 0.36 && polar >= activeIrisAngle) {
          const rIdx = Math.max(1, Math.min(rampLen - 1, Math.floor((0.45 + hash2(c, r) * 0.25) * rampLen) + shimmerOff));
          ctx.fillStyle = PAL_IRIS[5];
          ctx.fillText(ramp[rIdx], c * cellW, r * cellH);
          continue;
        }

        // Dynamic pure white corneal catchlight
        const hx = x1 + 0.14 - eyeCurr.x * 0.08;
        const hy = y2 + 0.16 - eyeCurr.y * 0.08;
        const hl1 = Math.hypot(hx, hy);
        const hl2 = Math.hypot(x1 - 0.13, y2 - 0.13);
        if ((polar < activeIrisAngle * 1.05 && hl1 < 0.085) || (polar < activeIrisAngle && hl2 < 0.032)) {
          ctx.fillStyle = '#ffffff';
          ctx.fillText(hl1 < 0.055 ? '@' : '#', c * cellW, r * cellH);
          continue;
        }

        // 1. PITCH-BLACK REACTIVE / SWELLING PUPIL
        if (polar < activePupilAngle) {
          if (polar > activePupilAngle * 0.87) {
            ctx.fillStyle = 'rgba(135, 12, 18, 0.85)';
            ctx.fillText(motionEnergy > 0.2 || deformAmt > 0.2 ? '+' : ':', c * cellW, r * cellH);
          }
          continue;
        }

        // 2. GOTHIC CRIMSON TEXTURED IRIS (can burst outside eyelids during anomaly!)
        if (polar < activeIrisAngle) {
          const tIris = (polar - activePupilAngle) / Math.max(0.05, activeIrisAngle - activePupilAngle);
          const ang = Math.atan2(y2, x1);

          const f1 = Math.sin(ang * 28 + tIris * 4.0);
          const f2 = Math.sin(ang * 53 - tIris * 6.5);
          const f3 = Math.cos(ang * 15 + Math.sin(ang * 6) * 1.5);
          const fiber = 0.5 + 0.26 * f1 + 0.14 * f2 + 0.10 * f3;

          const collarette = Math.exp(-Math.pow((tIris - 0.26) / 0.20, 2)) * 0.34;
          const limbal = tIris > 0.82 ? Math.max(0.10, 1 - (tIris - 0.82) / 0.18) : 1;
          const lum = Math.max(0.08, Math.min(0.98, (0.34 + fiber * 0.46 + collarette) * limbal * lidShadow * (0.55 + sz * 0.45)));
          const rIdx = Math.max(1, Math.min(rampLen - 1, Math.floor(lum * rampLen) + shimmerOff));

          if (inBand && hash2(c, r) > 0.72) {
            ctx.fillStyle = hash2(r, c) > 0.45 ? '#ffffff' : '#ff1e42';
          } else if (tIris > 0.88) {
            ctx.fillStyle = PAL_IRIS[0];
          } else {
            ctx.fillStyle = PAL_IRIS[Math.min(15, Math.floor(lum * 15))];
          }
          ctx.fillText(ramp[rIdx], c * cellW, r * cellH);
          continue;
        }

        // 3. CRISP WHITE 3D-SHADED SCLERA + BLOODSHOT RED VEINS
        const light = Math.max(0.14, sz * 0.90 + (-sx * 0.14 - sy * 0.16));
        const cornerDim = Math.max(0.24, 1 - Math.pow(absNx, 2.3) * 0.76);
        const lum = Math.max(0.10, Math.min(0.96, light * cornerDim * lidShadow));
        const rIdx = Math.max(1, Math.min(rampLen - 1, Math.floor(lum * rampLen) + shimmerOff));

        const veinWave = Math.sin(nx * 24 + Math.sin(ny * 12) * 1.7) * Math.cos(ny * 19 - nx * 10);
        const isVein = absNx > 0.42 && veinWave > 0.60;

        if (inBand && hash2(c, r) > 0.78) {
          ctx.fillStyle = '#ffffff';
        } else if (isVein) {
          ctx.fillStyle = PAL_IRIS[Math.min(15, Math.floor(4 + lum * 9))];
        } else {
          ctx.fillStyle = PAL_SCLERA[Math.min(15, Math.floor(lum * 15))];
        }
        ctx.fillText(ramp[rIdx], c * cellW, r * cellH);
      }
    }
  };

  backroomsRafId = requestAnimationFrame(draw);
}

function applyCustomThemeObject(ct) {
  document.documentElement.setAttribute('data-theme', 'custom');
  document.body.setAttribute('data-theme', 'custom');
  syncSnow(false);
  syncStars(false);
  syncMatrix(false);
  syncCasinoTab(false);
  syncBackroomsEye(false);

  const isLightText = ct.textMode !== 'dark';
  const cardRgb = hexToRgb(ct.card || '#141b2d');
  const alpha = Math.max(0.45, Math.min(0.96, (ct.alpha ?? 78) / 100));
  const radius = Number(ct.radius ?? 24);
  const blur = Number(ct.blur ?? 4);
  const dim = Number(ct.dim ?? 35);
  const bright = Math.max(0.2, 1 - dim / 100).toFixed(2);

  const s = document.body.style;
  s.setProperty('--bg', ct.bg || '#0b1020');
  s.setProperty('--accent', ct.accent || '#3b82f6');
  s.setProperty('--glass-bg', `rgba(${cardRgb.r}, ${cardRgb.g}, ${cardRgb.b}, ${Math.max(0.4, alpha - 0.1).toFixed(2)})`);
  s.setProperty('--glass-bg-strong', `rgba(${cardRgb.r}, ${cardRgb.g}, ${cardRgb.b}, ${alpha.toFixed(2)})`);
  s.setProperty('--radius-xl', `${radius}px`);
  s.setProperty('--radius-lg', `${Math.max(4, radius - 6)}px`);
  s.setProperty('--custom-blur', `${blur}px`);
  s.setProperty('--custom-bright', bright);

  if (isLightText) {
    s.setProperty('--text', 'rgba(255, 255, 255, 0.95)');
    s.setProperty('--text-secondary', 'rgba(235, 235, 245, 0.68)');
    s.setProperty('--text-tertiary', 'rgba(235, 235, 245, 0.44)');
    s.setProperty('--glass-inner', 'rgba(255, 255, 255, 0.06)');
    s.setProperty('--glass-border', 'rgba(255, 255, 255, 0.16)');
    s.setProperty('--glass-highlight', 'rgba(255, 255, 255, 0.25)');
    s.setProperty('--pill-track', 'rgba(255, 255, 255, 0.10)');
    s.setProperty('--pill-active-bg', 'rgba(255, 255, 255, 0.94)');
    s.setProperty('--pill-active-text', '#0a0c12');
  } else {
    s.setProperty('--text', '#0b1220');
    s.setProperty('--text-secondary', '#475569');
    s.setProperty('--text-tertiary', '#64748b');
    s.setProperty('--glass-inner', 'rgba(15, 23, 42, 0.05)');
    s.setProperty('--glass-border', 'rgba(15, 23, 42, 0.16)');
    s.setProperty('--glass-highlight', 'rgba(255, 255, 255, 0.85)');
    s.setProperty('--pill-track', 'rgba(15, 23, 42, 0.10)');
    s.setProperty('--pill-active-bg', '#ffffff');
    s.setProperty('--pill-active-text', '#0b1220');
  }

  const bgEl = document.getElementById('custom-bg');
  if (bgEl) {
    const imgSrc = ct.bgData || ct.bgUrl || '';
    bgEl.style.backgroundImage = imgSrc ? `url("${imgSrc.replace(/"/g, '%22')}")` : 'none';
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', ct.bg || '#0b1020');

  const labelEl = document.getElementById('theme-label');
  if (labelEl) labelEl.textContent = ct.name || 'Своя тема';
}

const SUPABASE_REST_URL = 'https://dvvzrjrxuhwfnfguxaax.supabase.co/rest/v1';
const SUPABASE_API_KEY = 'sb_publishable_4EhqP62sw8a9mNx-3n1OPg_mOiQksZu';

function randomShortCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) {
    s += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return 'MESH-' + s;
}

async function uploadThemeToCloud(ct) {
  if (ct.shareCode && /^MESH-[A-Z0-9]{6}$/.test(ct.shareCode)) {
    return ct.shareCode;
  }
  const code = randomShortCode();
  const payload = {
    code,
    data: {
      name: ct.name || 'Своя тема',
      bg: ct.bg,
      accent: ct.accent,
      card: ct.card,
      textMode: ct.textMode,
      blur: ct.blur,
      dim: ct.dim,
      alpha: ct.alpha,
      radius: ct.radius,
      bgUrl: ct.bgUrl || '',
      bgData: ct.bgData || ''
    }
  };
  const res = await fetch(`${SUPABASE_REST_URL}/shared_themes`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_API_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error('Supabase insert failed: ' + res.status);
  }
  // Cache short code locally so repeated shares don't duplicate
  const list = getCustomThemes();
  const idx = list.findIndex((c) => c.id === ct.id);
  if (idx !== -1) {
    list[idx].shareCode = code;
    saveCustomThemes(list);
  }
  return code;
}

async function fetchThemeFromCloud(code) {
  const cleanCode = code.trim().toUpperCase();
  const res = await fetch(
    `${SUPABASE_REST_URL}/shared_themes?code=eq.${encodeURIComponent(cleanCode)}&select=data`,
    {
      headers: {
        'apikey': SUPABASE_API_KEY
      }
    }
  );
  if (!res.ok) throw new Error('Supabase fetch failed: ' + res.status);
  const rows = await res.json();
  if (!rows || !rows.length || !rows[0].data) throw new Error('Not found');
  const p = rows[0].data;
  return {
    id: 'custom_' + Date.now(),
    shareCode: cleanCode,
    name: String(p.name || 'Тема друга').slice(0, 24),
    bg: p.bg || '#0b1020',
    accent: p.accent || '#3b82f6',
    card: p.card || '#141b2d',
    textMode: p.textMode === 'dark' ? 'dark' : 'light',
    blur: Number(p.blur ?? 4),
    dim: Number(p.dim ?? 35),
    alpha: Number(p.alpha ?? 78),
    radius: Number(p.radius ?? 24),
    bgUrl: p.bgUrl || '',
    bgData: p.bgData || ''
  };
}

function decodeLegacyThemeCode(raw) {
  const clean = (raw || '').replace(/\s+/g, '');
  if (!clean.startsWith('MESH-')) throw new Error('bad prefix');
  const b64 = clean.slice(5);
  const json = decodeURIComponent(escape(atob(b64)));
  const p = JSON.parse(json);
  return {
    id: 'custom_' + Date.now(),
    name: String(p.n || 'Импорт').slice(0, 24),
    bg: p.bg || '#0b1020',
    accent: p.ac || '#3b82f6',
    card: p.cd || '#141b2d',
    textMode: p.tm === 'dark' ? 'dark' : 'light',
    blur: Number(p.bl ?? 4),
    dim: Number(p.dm ?? 35),
    alpha: Number(p.al ?? 78),
    radius: Number(p.rd ?? 24),
    bgUrl: typeof p.u === 'string' && p.u.startsWith('http') ? p.u : '',
    bgData: typeof p.d === 'string' && p.d.length > 20 ? `data:image/jpeg;base64,${p.d}` : ''
  };
}

function applyTheme(themeId) {
  if (themeId && themeId.startsWith('custom_')) {
    const ct = getCustomThemes().find((c) => c.id === themeId);
    if (ct) {
      localStorage.setItem(STORAGE_THEME_KEY, ct.id);
      applyCustomThemeObject(ct);
      renderThemeMenu();
      if (activeMode === 'studio') renderStudioTab();
      return;
    }
  }

  clearCustomThemeVars();
  const normalizedId = themeId === 'light' ? 'space' : (themeId === 'sunset' ? 'cloud' : themeId);
  const theme = THEMES.find((t) => t.id === normalizedId) || THEMES[0];
  document.documentElement.setAttribute('data-theme', theme.id);
  document.body.setAttribute('data-theme', theme.id);
  localStorage.setItem(STORAGE_THEME_KEY, theme.id);
  syncSnow(theme.id === 'newyear');
  syncStars(theme.id === 'space');
  syncMatrix(theme.id === 'hacker');
  syncCasinoTab(theme.id === 'casino');
  syncBackroomsEye(theme.id === 'backrooms');

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme.meta);

  const labelEl = document.getElementById('theme-label');
  if (labelEl) labelEl.textContent = theme.name;

  const secretHintEl = document.getElementById('secret-hint-text');
  if (secretHintEl) {
    const uXp = isXpUnlocked();
    const uHack = isHackerUnlocked();
    const uBack = isBackroomsUnlocked();
    if (uXp && uHack && uBack) {
      secretHintEl.textContent = 'все 3 секретные темы открыты';
    } else if (!uBack && uXp && uHack) {
      secretHintEl.textContent = 'постучи ×5 по дате дня, если не боишься Level 0…';
    } else {
      secretHintEl.textContent = 'говорят, «Дневник», дата дня и @tizuuk хранят секреты…';
    }
  }

  renderThemeMenu();
  if (activeMode === 'studio') renderStudioTab();
}

function renderThemeMenu() {
  const menu = document.getElementById('theme-menu');
  if (!menu) return;
  const current = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
  const xpUnlocked = isXpUnlocked();
  const hackerUnlocked = isHackerUnlocked();
  const customList = getCustomThemes();

  const builtInHtml = THEMES
    .filter((t) => isThemeUnlocked(t))
    .map((t) => `
      <button class="theme-option ${t.id === current ? 'active' : ''}" data-theme-id="${t.id}">
        <span>${t.name}</span>
        <span class="theme-check">${t.id === current ? '✓' : ''}</span>
      </button>
    `)
    .join('');

  const customHtml = customList.length
    ? '<div class="theme-menu-divider"></div>' + customList.map((ct) => `
        <button class="theme-option ${ct.id === current ? 'active' : ''}" data-theme-id="${escapeHtml(ct.id)}">
          <span>${escapeHtml(ct.name)}</span>
          <span class="theme-check">${ct.id === current ? '✓' : ''}</span>
        </button>
      `).join('')
    : '';

  const hints = [];
  if (!xpUnlocked) hints.push('🔒 ??? · нажми ×5 на «Дневник»');
  if (!hackerUnlocked) hints.push('🔒 0x?? · взломай @tizuuk внизу (×7)');
  if (!isBackroomsUnlocked()) hints.push('🔒 Level 0 · постучи ×5 по дате дня');
  const hintHtml = hints.length
    ? `<div class="theme-secret-hint">${hints.join('<br/>')}</div>`
    : '';

  menu.innerHTML = builtInHtml + customHtml + hintHtml;

  menu.querySelectorAll('.theme-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('selection');
      applyTheme(btn.dataset.themeId);
      menu.hidden = true;
      document.getElementById('theme-toggle').setAttribute('aria-expanded', 'false');
    });
  });
}

async function shareCustomThemeById(id) {
  const ct = getCustomThemes().find((c) => c.id === id);
  if (!ct) return;
  showToast('Загружаю тему в облако…');
  try {
    const code = await uploadThemeToCloud(ct);
    if (activeMode === 'studio') renderStudioTab();
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Код ${code} скопирован!`);
    } catch {
      prompt('Короткий код темы (отправь другу):', code);
    }
  } catch (err) {
    console.error(err);
    showToast('Ошибка облака — проверь интернет');
  }
}

async function importThemeByCode(raw) {
  const clean = (raw || '').trim();
  if (!clean) return false;
  if (/^(TIZUUK-ADMIN|ADMIN-7M)$/i.test(clean)) {
    openAdminModal();
    return true;
  }
  let ct;
  if (/^MESH-[A-Z0-9]{6}$/i.test(clean)) {
    ct = await fetchThemeFromCloud(clean);
  } else {
    ct = decodeLegacyThemeCode(clean);
  }
  const list = getCustomThemes();
  list.push(ct);
  saveCustomThemes(list);
  applyTheme(ct.id);
  showToast(`Тема «${ct.name}» добавлена!`);
  return true;
}

function renderStudioTab() {
  const content = document.getElementById('content');
  if (!content) return;
  const current = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
  const customList = getCustomThemes();

  const cardsHtml = customList.length
    ? customList.map((ct) => {
        const isActive = ct.id === current;
        const photo = ct.bgData || ct.bgUrl;
        const previewStyle = photo
          ? `background-image: url('${photo.replace(/'/g, "\\'")}')`
          : `background: linear-gradient(135deg, ${ct.bg || '#0b1020'}, ${ct.accent || '#3b82f6'})`;
        const codePill = ct.shareCode
          ? `<span class="studio-code-pill">${escapeHtml(ct.shareCode)}</span>`
          : '<span>Локальная тема</span>';
        return `
          <div class="studio-theme-card ${isActive ? 'is-active' : ''}">
            <div class="studio-theme-top">
              <div class="studio-theme-preview" style="${previewStyle}"></div>
              <div class="studio-theme-meta">
                <div class="studio-theme-name">${escapeHtml(ct.name)}</div>
                <div class="studio-theme-sub">${codePill}</div>
              </div>
            </div>
            <div class="studio-theme-actions">
              <button type="button" class="studio-btn ${isActive ? 'studio-btn-primary' : ''}" data-studio-apply="${escapeHtml(ct.id)}">
                ${isActive ? '✓ Активна' : 'Включить'}
              </button>
              <button type="button" class="studio-btn" data-studio-edit="${escapeHtml(ct.id)}" title="Редактировать тему">✏️ Редактор</button>
              <button type="button" class="studio-btn" data-studio-share="${escapeHtml(ct.id)}" title="Поделиться кодом">📋 Код</button>
              <button type="button" class="studio-btn studio-btn-icon studio-btn-danger" data-studio-del="${escapeHtml(ct.id)}" title="Удалить тему">✕</button>
            </div>
          </div>
        `;
      }).join('')
    : '<div class="studio-empty">Пока нет своих тем.<br/>Создай первую со своим фото и цветами или вставь код от друга выше.</div>';

  content.innerHTML = `
    <div class="studio-panel">
      <h2 class="day-heading">Редактор тем</h2>

      <div class="studio-hero-card">
        <button type="button" class="primary-btn" id="studio-create-btn">+ Создать новую тему</button>
        <div class="studio-import-block">
          <span class="field-label">Импорт темы по коду от друга</span>
          <div class="studio-import-row">
            <input type="text" id="studio-import-input" class="field-input" placeholder="MESH-7K9A2Q" autocomplete="off" />
            <button type="button" class="studio-import-btn" id="studio-import-btn">Добавить</button>
          </div>
        </div>
      </div>

      <div class="studio-section-title">Мои темы (${customList.length})</div>
      <div class="studio-list">${cardsHtml}</div>
    </div>
  `;

  document.getElementById('studio-create-btn').addEventListener('click', () => {
    haptic('light');
    openThemeStudio(null);
  });

  const importBtn = document.getElementById('studio-import-btn');
  const importInput = document.getElementById('studio-import-input');
  const runInlineImport = async () => {
    const raw = (importInput.value || '').trim();
    if (!raw) {
      showToast('Вставь код темы');
      return;
    }
    importBtn.disabled = true;
    importBtn.textContent = '…';
    try {
      await importThemeByCode(raw);
      importInput.value = '';
    } catch (err) {
      console.error(err);
      showToast('Код не найден или неверный');
    } finally {
      importBtn.disabled = false;
      importBtn.textContent = 'Добавить';
    }
  };
  importBtn.addEventListener('click', runInlineImport);
  importInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runInlineImport();
  });

  content.querySelectorAll('[data-studio-apply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('selection');
      applyTheme(btn.dataset.studioApply);
    });
  });

  content.querySelectorAll('[data-studio-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('light');
      const ct = getCustomThemes().find((c) => c.id === btn.dataset.studioEdit);
      if (ct) openThemeStudio(ct);
    });
  });

  content.querySelectorAll('[data-studio-share]').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('light');
      shareCustomThemeById(btn.dataset.studioShare);
    });
  });

  content.querySelectorAll('[data-studio-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('light');
      const id = btn.dataset.studioDel;
      const next = getCustomThemes().filter((c) => c.id !== id);
      saveCustomThemes(next);
      if (localStorage.getItem(STORAGE_THEME_KEY) === id) {
        applyTheme('dark');
      } else {
        renderThemeMenu();
        renderStudioTab();
      }
      showToast('Тема удалена');
    });
  });
}

let studioDraftBgData = '';
let studioPrevThemeId = 'dark';
let editingCustomThemeId = null;

function readStudioDraft() {
  return {
    id: editingCustomThemeId || ('custom_' + Date.now()),
    name: (document.getElementById('ct-name').value || '').trim() || 'Моя тема',
    bg: document.getElementById('ct-bg').value,
    accent: document.getElementById('ct-accent').value,
    card: document.getElementById('ct-card').value,
    textMode: document.getElementById('ct-text-mode').value,
    blur: Number(document.getElementById('ct-blur').value),
    dim: Number(document.getElementById('ct-dim').value),
    alpha: Number(document.getElementById('ct-alpha').value),
    radius: Number(document.getElementById('ct-radius').value),
    bgUrl: (document.getElementById('ct-bg-url').value || '').trim(),
    bgData: studioDraftBgData
  };
}

function updateStudioLabels() {
  document.getElementById('ct-blur-val').textContent = `${document.getElementById('ct-blur').value} px`;
  document.getElementById('ct-dim-val').textContent = `${document.getElementById('ct-dim').value}%`;
  document.getElementById('ct-alpha-val').textContent = `${document.getElementById('ct-alpha').value}%`;
  document.getElementById('ct-radius-val').textContent = `${document.getElementById('ct-radius').value} px`;
}

function openThemeStudio(existingTheme = null) {
  studioPrevThemeId = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
  editingCustomThemeId = existingTheme ? existingTheme.id : null;
  studioDraftBgData = existingTheme ? (existingTheme.bgData || '') : '';

  document.getElementById('studio-title').textContent = existingTheme ? 'Редактор темы' : 'Создать свою тему';
  document.getElementById('save-custom-theme').textContent = existingTheme ? 'Сохранить изменения' : 'Сохранить тему';

  document.getElementById('ct-name').value = existingTheme ? (existingTheme.name || '') : '';
  document.getElementById('ct-bg').value = existingTheme ? (existingTheme.bg || '#0b1020') : '#0b1020';
  document.getElementById('ct-accent').value = existingTheme ? (existingTheme.accent || '#3b82f6') : '#3b82f6';
  document.getElementById('ct-card').value = existingTheme ? (existingTheme.card || '#141b2d') : '#141b2d';
  document.getElementById('ct-text-mode').value = existingTheme ? (existingTheme.textMode || 'light') : 'light';
  document.getElementById('ct-blur').value = existingTheme ? String(existingTheme.blur ?? 4) : '4';
  document.getElementById('ct-dim').value = existingTheme ? String(existingTheme.dim ?? 35) : '35';
  document.getElementById('ct-alpha').value = existingTheme ? String(existingTheme.alpha ?? 78) : '78';
  document.getElementById('ct-radius').value = existingTheme ? String(existingTheme.radius ?? 24) : '24';
  document.getElementById('ct-bg-url').value = existingTheme ? (existingTheme.bgUrl || '') : '';
  document.getElementById('ct-file').value = '';
  document.getElementById('ct-photo-status').textContent = studioDraftBgData
    ? `Фото загружено (${Math.round(studioDraftBgData.length / 1024)} КБ)`
    : 'Фото не выбрано (при шаринге сохраняется в облако в HD!)';

  updateStudioLabels();
  document.getElementById('theme-modal').hidden = false;
  applyCustomThemeObject(readStudioDraft());
}

function compressImageFile(file, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 960;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        const k = Math.min(maxDim / w, maxDim / h);
        w = Math.round(w * k);
        h = Math.round(h * k);
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      cb(canvas.toDataURL('image/jpeg', 0.78));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function setupThemeModals() {
  const themeModal = document.getElementById('theme-modal');
  const importModal = document.getElementById('import-modal');
  if (!themeModal || !importModal) return;

  const previewNow = () => {
    updateStudioLabels();
    applyCustomThemeObject(readStudioDraft());
  };

  ['ct-bg', 'ct-accent', 'ct-card', 'ct-text-mode', 'ct-blur', 'ct-dim', 'ct-alpha', 'ct-radius', 'ct-bg-url'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', previewNow);
  });

  document.getElementById('ct-file').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    document.getElementById('ct-photo-status').textContent = 'Сжимаю фото…';
    compressImageFile(file, (dataUrl) => {
      studioDraftBgData = dataUrl;
      document.getElementById('ct-photo-status').textContent = `Фото загружено (${Math.round(dataUrl.length / 1024)} КБ)`;
      previewNow();
    });
  });

  document.getElementById('ct-clear-photo').addEventListener('click', () => {
    studioDraftBgData = '';
    document.getElementById('ct-file').value = '';
    document.getElementById('ct-bg-url').value = '';
    document.getElementById('ct-photo-status').textContent = 'Фото убрано';
    previewNow();
  });

  const cancelStudio = () => {
    themeModal.hidden = true;
    editingCustomThemeId = null;
    applyTheme(studioPrevThemeId);
  };

  document.getElementById('close-studio').addEventListener('click', cancelStudio);
  themeModal.addEventListener('click', (e) => { if (e.target === themeModal) cancelStudio(); });

  document.getElementById('save-custom-theme').addEventListener('click', () => {
    const ct = readStudioDraft();
    const list = getCustomThemes();
    const isEdit = Boolean(editingCustomThemeId);
    if (isEdit) {
      const idx = list.findIndex((c) => c.id === editingCustomThemeId);
      if (idx !== -1) {
        // Clear old shareCode so sharing generates a fresh cloud code with new edits
        list[idx] = ct;
      } else {
        list.push(ct);
      }
    } else {
      list.push(ct);
    }
    try {
      saveCustomThemes(list);
      editingCustomThemeId = null;
      themeModal.hidden = true;
      applyTheme(ct.id);
      showToast(isEdit ? `Тема «${ct.name}» обновлена!` : `Тема «${ct.name}» сохранена!`);
    } catch {
      showToast('Слишком большое фото — попробуй URL или фото поменьше');
    }
  });

  document.getElementById('close-import').addEventListener('click', () => { importModal.hidden = true; });
  importModal.addEventListener('click', (e) => { if (e.target === importModal) importModal.hidden = true; });

  document.getElementById('apply-import-code').addEventListener('click', async () => {
    const raw = (document.getElementById('import-code-input').value || '').trim();
    if (!raw) return;
    const importBtn = document.getElementById('apply-import-code');
    importBtn.disabled = true;
    importBtn.textContent = 'Загружаю…';
    try {
      let ct;
      if (/^MESH-[A-Z0-9]{6}$/i.test(raw)) {
        ct = await fetchThemeFromCloud(raw);
      } else {
        ct = decodeLegacyThemeCode(raw);
      }
      const list = getCustomThemes();
      list.push(ct);
      saveCustomThemes(list);
      importModal.hidden = true;
      applyTheme(ct.id);
      showToast(`Тема «${ct.name}» добавлена!`);
    } catch (err) {
      console.error(err);
      showToast('Код не найден или неверный');
    } finally {
      importBtn.disabled = false;
      importBtn.textContent = 'Добавить и включить';
    }
  });
}

function unlockHackerTheme() {
  localStorage.setItem(STORAGE_HACKER_UNLOCKED_KEY, '1');
  haptic('medium');
  applyTheme('hacker');
  showToast('> ACCESS GRANTED // Hacker разблокирована!');
}

function setupSecretHackerTrigger() {
  const triggerEl = document.getElementById('hacker-trigger');
  if (triggerEl) {
    let taps = 0;
    let resetTimer = null;
    triggerEl.addEventListener('click', () => {
      taps += 1;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { taps = 0; }, 2000);

      if (taps === 4 && !isHackerUnlocked()) {
        haptic('light');
        showToast('> access_attempt: 4/7…');
      } else if (taps === 6 && !isHackerUnlocked()) {
        haptic('light');
        showToast('> bypassing firewall… (6/7)');
      } else if (taps >= 7) {
        taps = 0;
        unlockHackerTheme();
      }
    });
  }

  // Bonus desktop easter egg: type "hack" anywhere on the page
  let keyBuf = '';
  document.addEventListener('keydown', (e) => {
    if (e.key && e.key.length === 1) {
      keyBuf = (keyBuf + e.key.toLowerCase()).slice(-4);
      if (keyBuf === 'hack') {
        keyBuf = '';
        unlockHackerTheme();
      }
    }
  });
}

function unlockBackroomsTheme() {
  localStorage.setItem(STORAGE_BACKROOMS_UNLOCKED_KEY, '1');
  haptic('heavy');
  applyTheme('backrooms');
  showToast('LEVEL 0 // Backrooms разблокирована!');
}

function setupSecretBackroomsTrigger() {
  let taps = 0;
  let resetTimer = null;

  document.addEventListener('click', (e) => {
    const heading = e.target && e.target.closest('.day-heading');
    if (!heading) return;
    if (activeMode !== 'homework' && activeMode !== 'schedule') return;
    taps += 1;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { taps = 0; }, 2000);

    if (taps === 3 && !isBackroomsUnlocked()) {
      haptic('light');
      showToast('…кто-то смотрит на тебя (3/5)');
    } else if (taps === 4 && !isBackroomsUnlocked()) {
      haptic('light');
      showToast('…ты проваливаешься сквозь текстуры (4/5)');
    } else if (taps >= 5) {
      taps = 0;
      unlockBackroomsTheme();
    }
  });

  // Bonus desktop easter egg: type "eye" or "noclip"
  let keyBuf = '';
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key && e.key.length === 1) {
      keyBuf = (keyBuf + e.key.toLowerCase()).slice(-6);
      if (keyBuf.endsWith('eye') || keyBuf === 'noclip') {
        keyBuf = '';
        unlockBackroomsTheme();
      }
    }
  });
}

function setupSecretXpTrigger() {
  const titleEl = document.getElementById('app-title');
  if (!titleEl) return;
  let taps = 0;
  let resetTimer = null;

  titleEl.addEventListener('click', () => {
    taps += 1;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { taps = 0; }, 1600);

    if (taps === 3 && !isXpUnlocked()) {
      haptic('light');
      showToast('Ещё 2 раза…');
    } else if (taps >= 5) {
      taps = 0;
      localStorage.setItem(STORAGE_XP_UNLOCKED_KEY, '1');
      haptic('medium');
      applyTheme('xp');
      showToast('🪟 Секретная тема Windows XP активирована!');
    }
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderMarkdown(text) {
  if (!text) return '';
  const mathTokens = [];
  let safe = text.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, (match) => {
    const idx = mathTokens.push(match) - 1;
    return `@@MATH_${idx}@@`;
  });

  safe = escapeHtml(safe);
  safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  safe = safe.replace(/\*(.+?)\*/g, '<em>$1</em>');
  safe = safe.replace(/`([^`]+)`/g, '<code>$1</code>');

  const lines = safe.split('\n');
  let html = '';
  let inUl = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ')) {
      if (!inUl) {
        html += '<ul>';
        inUl = true;
      }
      html += `<li>${trimmed.slice(2)}</li>`;
    } else {
      if (inUl) {
        html += '</ul>';
        inUl = false;
      }
      if (trimmed) {
        html += `<p>${trimmed}</p>`;
      }
    }
  }
  if (inUl) html += '</ul>';

  html = html.replace(/@@MATH_(\d+)@@/g, (_, idx) => mathTokens[Number(idx)]);
  return html;
}

function renderMath() {
  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(document.getElementById('content'), {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }
}

function badgeFor(status) {
  if (status === 'solved') return '<span class="badge badge-solved">Готово</span>';
  if (status === 'theory') return '<span class="badge badge-theory">Теория</span>';
  return '<span class="badge badge-none">Нет ДЗ</span>';
}

function updateCdzCounter(day) {
  const counterEl = document.getElementById('cdz-counter');
  if (!counterEl || !day.cdz) return;
  const doneMap = getDoneMap();
  const doneCount = day.cdz.filter((item) => doneMap[item.id]).length;
  counterEl.textContent = `${doneCount} / ${day.cdz.length}`;
}

function renderDay(date) {
  activeDate = date;
  const day = homeworkData.days.find((d) => d.date === date) || homeworkData.days[0];
  if (!day) return;

  document.querySelectorAll('.day-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.date === day.date);
  });

  const content = document.getElementById('content');
  const doneMap = getDoneMap();
  let html = `<h2 class="day-heading">${escapeHtml(day.label)}</h2>`;

  for (let sIdx = 0; sIdx < day.subjects.length; sIdx++) {
    const subj = day.subjects[sIdx];
    html += `
      <article class="card" style="--i:${sIdx}">
        <div class="card-header">
          <div>
            <div class="subject-name">${escapeHtml(subj.name)}</div>
            <div class="lesson-meta">${escapeHtml(subj.lesson || '')}</div>
          </div>
          ${badgeFor(subj.status)}
        </div>
        <div class="task-text">${escapeHtml(subj.task || '')}</div>
    `;

    for (const sec of subj.sections || []) {
      const plainCopy = [sec.title, sec.solution, sec.answer ? `Ответ: ${sec.answer}` : '']
        .filter(Boolean)
        .join('\n\n');
      html += `
        <div class="section">
          <div class="section-header">
            <div class="section-title">${escapeHtml(sec.title)}</div>
            <button class="copy-btn" data-copy="${encodeURIComponent(plainCopy)}">Копировать</button>
          </div>
          ${sec.condition ? `<div class="condition">${renderMarkdown(sec.condition)}</div>` : ''}
          ${sec.solution ? `<div class="solution">${renderMarkdown(sec.solution)}</div>` : ''}
          ${sec.answer ? `<div class="answer-box">Ответ: ${renderMarkdown(sec.answer)}</div>` : ''}
        </div>
      `;
    }

    html += `</article>`;
  }

  if (day.cdz && day.cdz.length > 0) {
    const doneCount = day.cdz.filter((item) => doneMap[item.id]).length;
    html += `
      <section class="card cdz-card">
        <div class="cdz-title">
          <span>ЦДЗ — сделать самому</span>
          <span class="cdz-counter" id="cdz-counter">${doneCount} / ${day.cdz.length}</span>
        </div>
        <div class="cdz-list">
    `;
    for (const item of day.cdz) {
      const checked = Boolean(doneMap[item.id]);
      html += `
        <label class="cdz-item ${checked ? 'done' : ''}">
          <input type="checkbox" data-cdz-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} />
          <div>
            <div class="cdz-subject">${escapeHtml(item.subject)}</div>
            <div class="cdz-text">${escapeHtml(item.title)}</div>
          </div>
        </label>
      `;
    }
    html += `</div></section>`;
  }

  content.innerHTML = html;

  content.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      haptic('light');
      const txt = decodeURIComponent(btn.dataset.copy);
      try {
        await navigator.clipboard.writeText(txt);
        showToast('Скопировано');
      } catch {
        showToast('Не удалось скопировать');
      }
    });
  });

  content.querySelectorAll('input[data-cdz-id]').forEach((cb) => {
    cb.addEventListener('change', () => {
      haptic('selection');
      setDone(cb.dataset.cdzId, cb.checked);
      cb.closest('.cdz-item').classList.toggle('done', cb.checked);
      updateCdzCounter(day);
    });
  });

  renderMath();
}

function getMoscowNow() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Moscow',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);
  const map = {};
  for (const p of parts) map[p.type] = p.value;
  const wdMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  const weekday = wdMap[map.weekday] || 1;
  const minutes = Number(map.hour) * 60 + Number(map.minute);
  return { weekday, minutes };
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function moveDaySlider(instant = false) {
  const tabsEl = document.getElementById('day-tabs');
  if (!tabsEl) return;
  const slider = tabsEl.querySelector('.day-slider');
  const activeBtn = tabsEl.querySelector('.day-tab.active');
  if (!slider || !activeBtn) return;

  if (instant) {
    slider.style.transition = 'none';
  }
  slider.style.width = `${activeBtn.offsetWidth}px`;
  slider.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  slider.style.opacity = '1';

  if (instant) {
    void slider.offsetWidth;
    slider.style.transition = '';
  }

  // Smoothly scroll active pill into view if day tabs overflow horizontally
  try {
    activeBtn.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
  } catch {
    // ignore
  }
}

function renderScheduleTabs() {
  const tabsEl = document.getElementById('day-tabs');
  if (!scheduleData) return;
  tabsEl.innerHTML =
    '<span class="day-slider" aria-hidden="true"></span>' +
    scheduleData.days
      .map((d) => `<button class="day-tab ${d.weekday === activeWeekday ? 'active' : ''}" data-weekday="${d.weekday}">${escapeHtml(d.short)}</button>`)
      .join('');

  tabsEl.querySelectorAll('.day-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextWd = Number(btn.dataset.weekday);
      if (nextWd === activeWeekday) return;
      const dir = nextWd > activeWeekday ? 'slide-from-right' : 'slide-from-left';
      haptic('selection');
      renderScheduleDay(nextWd);
      moveDaySlider(false);
      animateContent(dir);
    });
  });

  requestAnimationFrame(() => moveDaySlider(true));
}

function renderHomeworkTabs() {
  const tabsEl = document.getElementById('day-tabs');
  if (!homeworkData) return;
  tabsEl.innerHTML =
    '<span class="day-slider" aria-hidden="true"></span>' +
    homeworkData.days
      .map((d) => `<button class="day-tab ${d.date === activeDate ? 'active' : ''}" data-date="${escapeHtml(d.date)}">${escapeHtml(d.shortLabel || d.label)}</button>`)
      .join('');

  tabsEl.querySelectorAll('.day-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextDate = btn.dataset.date;
      if (nextDate === activeDate) return;
      const prevIdx = homeworkData.days.findIndex((d) => d.date === activeDate);
      const nextIdx = homeworkData.days.findIndex((d) => d.date === nextDate);
      const dir = nextIdx > prevIdx ? 'slide-from-right' : 'slide-from-left';
      haptic('selection');
      renderDay(nextDate);
      moveDaySlider(false);
      animateContent(dir);
    });
  });

  requestAnimationFrame(() => moveDaySlider(true));
}

function stepDay(delta) {
  if (activeMode === 'schedule' && scheduleData) {
    const idx = scheduleData.days.findIndex((d) => d.weekday === activeWeekday);
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= scheduleData.days.length) return;
    haptic('selection');
    renderScheduleDay(scheduleData.days[nextIdx].weekday);
    moveDaySlider(false);
    animateContent(delta > 0 ? 'slide-from-right' : 'slide-from-left');
  } else if (activeMode === 'homework' && homeworkData) {
    const idx = homeworkData.days.findIndex((d) => d.date === activeDate);
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= homeworkData.days.length) return;
    haptic('selection');
    renderDay(homeworkData.days[nextIdx].date);
    moveDaySlider(false);
    animateContent(delta > 0 ? 'slide-from-right' : 'slide-from-left');
  }
}

function setupSwipeNavigation() {
  const content = document.getElementById('content');
  if (!content) return;
  let startX = 0;
  let startY = 0;
  let ignoreSwipe = false;

  content.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    const target = e.target;
    ignoreSwipe = Boolean(target && target.closest('.solution, .katex-display'));
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  content.addEventListener('touchend', (e) => {
    if (ignoreSwipe || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepDay(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

function renderScheduleDay(weekday) {
  activeWeekday = weekday;
  if (!scheduleData) return;
  const day = scheduleData.days.find((d) => d.weekday === weekday) || scheduleData.days[0];
  if (!day) return;

  document.querySelectorAll('.day-tab').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.weekday) === day.weekday);
  });

  const msk = getMoscowNow();
  const isToday = msk.weekday === day.weekday;
  let currentIdx = -1;
  let nextIdx = -1;

  if (isToday) {
    for (let i = 0; i < day.lessons.length; i++) {
      const s = toMinutes(day.lessons[i].start);
      const e = toMinutes(day.lessons[i].end);
      if (msk.minutes >= s && msk.minutes < e) {
        currentIdx = i;
        if (i + 1 < day.lessons.length) nextIdx = i + 1;
        break;
      }
      if (msk.minutes < s) {
        nextIdx = i;
        break;
      }
    }
  }

  let liveHtml = '';
  if (isToday) {
    if (currentIdx !== -1) {
      const cur = day.lessons[currentIdx];
      const left = toMinutes(cur.end) - msk.minutes;
      const nxt = nextIdx !== -1 ? day.lessons[nextIdx] : null;
      liveHtml = `
        <div class="schedule-live">
          <div class="schedule-live-tag">Сейчас идёт · осталось ${left} мин</div>
          <div class="schedule-live-main">${cur.num} урок — ${escapeHtml(cur.subject)} (каб. ${escapeHtml(cur.room)})</div>
          <div class="schedule-live-sub">${nxt ? `Следующий: ${nxt.num} урок — ${escapeHtml(nxt.subject)} · каб. ${escapeHtml(nxt.room)} в ${nxt.start}` : 'Это последний урок сегодня'}</div>
        </div>
      `;
    } else if (nextIdx !== -1) {
      const nxt = day.lessons[nextIdx];
      const wait = toMinutes(nxt.start) - msk.minutes;
      liveHtml = `
        <div class="schedule-live">
          <div class="schedule-live-tag">Перемена · через ${wait} мин</div>
          <div class="schedule-live-main">Следующий: ${nxt.num} урок — ${escapeHtml(nxt.subject)}</div>
          <div class="schedule-live-sub">Кабинет № ${escapeHtml(nxt.room)} · начало в ${nxt.start}</div>
        </div>
      `;
    } else {
      liveHtml = `
        <div class="schedule-live">
          <div class="schedule-live-tag">На сегодня всё</div>
          <div class="schedule-live-main">Уроки закончились</div>
        </div>
      `;
    }
  }

  const rowsHtml = day.lessons.map((l, idx) => {
    const cls = idx === currentIdx ? 'is-current' : (idx === nextIdx ? 'is-next' : '');
    const extraBadge = l.extra ? '<span class="lesson-extra-tag">Внеурочная</span>' : '';
    return `
      <div class="lesson-row ${cls}" style="--i:${idx}">
        <div class="lesson-num">${l.num}</div>
        <div class="lesson-info">
          <div class="lesson-title">${escapeHtml(l.subject)}${extraBadge}</div>
          <div class="lesson-time">${escapeHtml(l.start)} – ${escapeHtml(l.end)}</div>
        </div>
        <div class="room-pill">каб. ${escapeHtml(l.room)}</div>
      </div>
    `;
  }).join('');

  document.getElementById('content').innerHTML = `
    <h2 class="day-heading">${escapeHtml(day.name)} · 7М класс</h2>
    ${liveHtml}
    <div class="schedule-list">${rowsHtml}</div>
  `;
}

function animateContent(animClass) {
  const el = document.getElementById('content');
  if (!el) return;
  el.classList.remove('slide-from-right', 'slide-from-left', 'fade-switch');
  void el.offsetWidth; // trigger reflow so animation replays smoothly
  el.classList.add(animClass);
}

function getOrCreateVisitorId() {
  let id = localStorage.getItem(STORAGE_VISITOR_ID_KEY);
  if (!id) {
    id = 'v_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    localStorage.setItem(STORAGE_VISITOR_ID_KEY, id);
  }
  return id;
}

function detectDeviceName() {
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iPhone';
  if (/Android/i.test(ua)) return 'Android';
  return 'Desktop';
}

function getTgUser() {
  try {
    return (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) ? tg.initDataUnsafe.user : null;
  } catch {
    return null;
  }
}

function isOwnerUser() {
  const u = getTgUser();
  if (!u) return false;
  return Number(u.id) === OWNER_TG_ID || String(u.username || '').toLowerCase() === 'tizuuk';
}

async function logSiteVisit() {
  try {
    if (sessionStorage.getItem('mesh_visit_logged_v1')) return;
    sessionStorage.setItem('mesh_visit_logged_v1', '1');
    const u = getTgUser();
    const payload = {
      visitor_id: getOrCreateVisitorId(),
      source: u ? 'telegram' : 'web',
      tg_id: u ? String(u.id) : '',
      tg_username: u && u.username ? '@' + u.username : '',
      tg_name: u ? [u.first_name, u.last_name].filter(Boolean).join(' ') : '',
      device: detectDeviceName()
    };
    await fetch(`${SUPABASE_REST_URL}/site_visits`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_API_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });
  } catch {
    // silent fail
  }
}

async function loadOwnerStats() {
  const body = document.getElementById('stats-body');
  if (!body) return;
  body.innerHTML = '<div class="loading">Загружаем статистику…</div>';
  try {
    const res = await fetch(
      `${SUPABASE_REST_URL}/site_visits?select=id,visitor_id,source,tg_username,tg_name,device,created_at&order=id.desc&limit=200`,
      { headers: { 'apikey': SUPABASE_API_KEY } }
    );
    if (!res.ok) {
      body.innerHTML = '<div class="chat-empty">Таблица <b>site_visits</b> ещё не создана в Supabase.</div>';
      return;
    }
    const rows = await res.json();
    const total = rows.length;
    const uniqueSet = new Set(rows.map((r) => r.tg_username || r.visitor_id));
    const todayStr = new Date().toLocaleDateString('ru-RU', { timeZone: 'Europe/Moscow' });
    const todayCount = rows.filter((r) => {
      try {
        return new Date(r.created_at).toLocaleDateString('ru-RU', { timeZone: 'Europe/Moscow' }) === todayStr;
      } catch {
        return false;
      }
    }).length;

    const listHtml = rows.slice(0, 40).map((r) => {
      const who = r.tg_username
        ? `${escapeHtml(r.tg_username)}${r.tg_name ? ' · ' + escapeHtml(r.tg_name) : ''}`
        : (r.tg_name ? escapeHtml(r.tg_name) : `Браузер (${escapeHtml((r.visitor_id || '').slice(-4))})`);
      const src = r.source === 'telegram' ? 'Telegram' : 'Сайт';
      const time = (() => {
        try {
          return new Date(r.created_at).toLocaleString('ru-RU', {
            timeZone: 'Europe/Moscow',
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
          });
        } catch {
          return '';
        }
      })();
      return `
        <div class="stats-row">
          <div>
            <div class="stats-who">${who}</div>
            <div class="stats-sub">${src} · ${escapeHtml(r.device || '')}</div>
          </div>
          <div class="stats-time">${time}</div>
        </div>
      `;
    }).join('') || '<div class="chat-empty">Заходов пока нет.</div>';

    body.innerHTML = `
      <div class="stats-grid">
        <div class="stat-tile"><div class="stat-num">${total}</div><div class="stat-label">Всего</div></div>
        <div class="stat-tile"><div class="stat-num">${uniqueSet.size}</div><div class="stat-label">Уникальных</div></div>
        <div class="stat-tile"><div class="stat-num">${todayCount}</div><div class="stat-label">Сегодня</div></div>
      </div>
      <div class="stats-list">${listHtml}</div>
    `;
  } catch (err) {
    console.error(err);
    body.innerHTML = '<div class="chat-empty">Ошибка загрузки статистики.</div>';
  }
}

function openStatsModal() {
  const modal = document.getElementById('stats-modal');
  if (!modal) return;
  modal.hidden = false;
  loadOwnerStats();
}

function openAdminModal() {
  const modal = document.getElementById('admin-modal');
  if (!modal) return;
  const balEl = document.getElementById('admin-cur-bal');
  if (balEl) balEl.textContent = `₮ ${getTBucks()}`;
  modal.hidden = false;
  haptic('medium');
}

function setupAdminPanel() {
  const modal = document.getElementById('admin-modal');
  if (!modal) return;
  const closeBtn = document.getElementById('close-admin');
  const syncAdminBal = () => {
    const balEl = document.getElementById('admin-cur-bal');
    if (balEl) balEl.textContent = `₮ ${getTBucks()}`;
    if (activeMode === 'casino') setTimeout(fetchCasinoLeaderboard, 400);
  };

  if (closeBtn) closeBtn.addEventListener('click', () => { modal.hidden = true; });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

  // Quick add TBucks
  modal.querySelectorAll('[data-admin-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const add = Number(btn.dataset.adminAdd) || 0;
      setTBucks(getTBucks() + add);
      scheduleTBucksSync(true);
      syncAdminBal();
      showToast(`Выдано +₮ ${add}!`);
    });
  });

  // Reset balance
  const zeroBtn = document.getElementById('admin-zero-bal');
  if (zeroBtn) {
    zeroBtn.addEventListener('click', () => {
      setTBucks(0);
      scheduleTBucksSync(true);
      syncAdminBal();
      showToast('Баланс обнулён');
    });
  }

  // Exact balance
  const setBtn = document.getElementById('admin-set-bal-btn');
  const setInp = document.getElementById('admin-set-bal-input');
  if (setBtn && setInp) {
    setBtn.addEventListener('click', () => {
      const val = Math.max(0, Math.floor(Number(setInp.value) || 0));
      setTBucks(val);
      scheduleTBucksSync(true);
      syncAdminBal();
      setInp.value = '';
      showToast(`Баланс установлен: ₮ ${val}`);
    });
  }

  // Give TBucks to another player in leaderboard
  const giveBtn = document.getElementById('admin-give-player-btn');
  if (giveBtn) {
    giveBtn.addEventListener('click', async () => {
      const targetNick = (document.getElementById('admin-target-nick').value || '').trim();
      const targetBal = Math.max(0, Math.floor(Number(document.getElementById('admin-target-bal').value) || 0));
      if (!targetNick) {
        showToast('Введи ник игрока');
        return;
      }
      try {
        const res = await fetch(`${SUPABASE_REST_URL}/casino_players?on_conflict=author`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_API_KEY,
            'Content-Type': 'application/json',
            'Prefer': 'resolution=merge-duplicates,return=minimal'
          },
          body: JSON.stringify({ author: targetNick, balance: targetBal, updated_at: new Date().toISOString() })
        });
        if (!res.ok) throw new Error('err');
        showToast(`${targetNick} → ₮ ${targetBal}`);
        if (activeMode === 'casino') fetchCasinoLeaderboard();
      } catch {
        showToast('Ошибка выдачи игроку');
      }
    });
  }

  // Send [ADMIN] announcement to chat
  const chatBtn = document.getElementById('admin-chat-send');
  const chatInp = document.getElementById('admin-chat-msg');
  if (chatBtn && chatInp) {
    chatBtn.addEventListener('click', async () => {
      const text = (chatInp.value || '').trim();
      if (!text) return;
      try {
        const res = await fetch(`${SUPABASE_REST_URL}/chat_messages`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_API_KEY,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify({ author: '👑 @tizuuk [ADMIN]', text })
        });
        if (!res.ok) throw new Error('err');
        chatInp.value = '';
        showToast('Объявление отправлено в чат!');
        if (activeMode === 'chat') loadChatMessages(true);
      } catch {
        showToast('Ошибка отправки в чат');
      }
    });
  }

  // Send Global Fullscreen Red Emergency Alert to ALL online users!
  const alertBtn = document.getElementById('admin-alert-send');
  const alertInp = document.getElementById('admin-alert-msg');
  if (alertBtn && alertInp) {
    const fireAlert = async () => {
      const text = (alertInp.value || '').trim();
      if (!text) {
        showToast('Введи текст тревоги');
        return;
      }
      alertBtn.disabled = true;
      try {
        const res = await fetch(`${SUPABASE_REST_URL}/chat_messages`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_API_KEY,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify({ author: '__SYS_ALERT__', text: text.slice(0, 120) })
        });
        if (!res.ok) throw new Error('err');
        alertInp.value = '';
        modal.hidden = true;
        showGlobalAlert(text.slice(0, 120));
      } catch {
        showToast('Ошибка отправки тревоги');
      } finally {
        alertBtn.disabled = false;
      }
    };
    alertBtn.addEventListener('click', fireAlert);
    alertInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') fireAlert();
    });
  }

  // Unlock all 3 secret themes at once
  const unlockAllBtn = document.getElementById('admin-unlock-all');
  if (unlockAllBtn) {
    unlockAllBtn.addEventListener('click', () => {
      localStorage.setItem(STORAGE_XP_UNLOCKED_KEY, '1');
      localStorage.setItem(STORAGE_HACKER_UNLOCKED_KEY, '1');
      localStorage.setItem(STORAGE_BACKROOMS_UNLOCKED_KEY, '1');
      renderThemeMenu();
      showToast('Все 3 секретные темы разблокированы!');
    });
  }

  // Open visitor stats modal
  const statsBtn = document.getElementById('admin-open-stats');
  if (statsBtn) {
    statsBtn.addEventListener('click', () => {
      modal.hidden = true;
      openStatsModal();
    });
  }

  // Desktop secret trigger: type "admin" anywhere outside inputs
  let adminBuf = '';
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key && e.key.length === 1) {
      adminBuf = (adminBuf + e.key.toLowerCase()).slice(-5);
      if (adminBuf === 'admin') {
        adminBuf = '';
        openAdminModal();
      }
    }
  });
}

const GLOBAL_ALERT_DURATION_MS = 9000;
let globalAlertTimer = null;
let lastSeenAlertId = 0;

function showGlobalAlert(text, durationMs = GLOBAL_ALERT_DURATION_MS) {
  const overlay = document.getElementById('global-alert-overlay');
  const textEl = document.getElementById('global-alert-text');
  if (!overlay || !textEl) return;
  const ms = Math.max(1200, Math.min(GLOBAL_ALERT_DURATION_MS, durationMs));
  textEl.textContent = text;
  overlay.hidden = false;
  haptic('heavy');
  clearTimeout(globalAlertTimer);
  globalAlertTimer = setTimeout(() => {
    overlay.hidden = true;
  }, ms);
}

function setupGlobalAlertListener() {
  const overlay = document.getElementById('global-alert-overlay');
  const dismissBtn = document.getElementById('global-alert-dismiss');
  if (dismissBtn && overlay) {
    dismissBtn.addEventListener('click', () => {
      clearTimeout(globalAlertTimer);
      overlay.hidden = true;
    });
  }

  let initialized = false;

  const checkAlert = async () => {
    try {
      const res = await fetch(
        `${SUPABASE_REST_URL}/chat_messages?author=eq.__SYS_ALERT__&select=id,text,created_at&order=id.desc&limit=1`,
        { headers: { 'apikey': SUPABASE_API_KEY } }
      );
      if (!res.ok) return;
      const rows = await res.json();
      if (!rows || !rows.length) {
        initialized = true;
        return;
      }
      const row = rows[0];
      const id = Number(row.id || 0);
      const ageMs = Date.now() - new Date(row.created_at).getTime();

      if (!initialized) {
        initialized = true;
        lastSeenAlertId = id;
        // On fresh page open: NEVER show finished alerts — only show if actively live right now!
        if (Number.isFinite(ageMs) && ageMs >= -2000 && ageMs < GLOBAL_ALERT_DURATION_MS - 1200) {
          showGlobalAlert(String(row.text || 'ТРЕВОГА'), GLOBAL_ALERT_DURATION_MS - Math.max(0, ageMs));
        }
        return;
      }

      if (!id || id <= lastSeenAlertId) return;
      lastSeenAlertId = id;

      // Live trigger: only fires if still within the real-time 9s broadcast window
      if (Number.isFinite(ageMs) && ageMs >= -3000 && ageMs < GLOBAL_ALERT_DURATION_MS - 500) {
        showGlobalAlert(String(row.text || 'ТРЕВОГА'), GLOBAL_ALERT_DURATION_MS - Math.max(0, ageMs));
      }
    } catch {
      // silent
    }
  };

  checkAlert();
  setInterval(checkAlert, 2000);
}

function setupOwnerStats() {
  const modal = document.getElementById('stats-modal');
  const closeBtn = document.getElementById('close-stats');
  const refreshBtn = document.getElementById('refresh-stats-btn');
  if (!modal) return;

  if (closeBtn) closeBtn.addEventListener('click', () => { modal.hidden = true; });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  if (refreshBtn) refreshBtn.addEventListener('click', loadOwnerStats);

  // In Telegram: owner (@tizuuk) can tap the subtitle ("Обновлено ...") to open stats
  const subEl = document.getElementById('updated-at');
  if (subEl && isOwnerUser()) {
    subEl.style.cursor = 'pointer';
    subEl.title = 'Открыть статистику заходов';
    subEl.addEventListener('click', () => {
      haptic('light');
      openStatsModal();
    });
  }

  // On desktop or via URL: type "stat" anywhere (outside inputs) or open ?stats=1
  let statBuf = '';
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key && e.key.length === 1) {
      statBuf = (statBuf + e.key.toLowerCase()).slice(-4);
      if (statBuf === 'stat') {
        statBuf = '';
        openStatsModal();
      }
    }
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('stats') === '1') {
    openStatsModal();
  }
}

function setupUpdatesModal() {
  const btn = document.getElementById('updates-btn');
  const dot = document.getElementById('updates-dot');
  const modal = document.getElementById('updates-modal');
  const listEl = document.getElementById('changelog-list');
  const closeBtn = document.getElementById('close-updates');
  if (!btn || !modal || !listEl) return;

  if (dot) {
    dot.hidden = localStorage.getItem(STORAGE_SEEN_VER_KEY) === APP_VERSION;
  }

  listEl.innerHTML = CHANGELOG.map((item) => `
    <div class="changelog-item">
      <div class="changelog-head">
        <span class="changelog-ver">${escapeHtml(item.ver)}</span>
        <span class="changelog-date">${escapeHtml(item.date)}</span>
      </div>
      <div class="changelog-title">${escapeHtml(item.title)}</div>
      <ul class="changelog-points">
        ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  let verTaps = 0;
  let verResetTimer = null;
  let verOpenModalTimer = null;
  let secretPhotoTimer = null;

  btn.addEventListener('click', () => {
    haptic('light');
    verTaps += 1;
    clearTimeout(verResetTimer);
    clearTimeout(verOpenModalTimer);

    if (verTaps >= 10) {
      verTaps = 0;
      modal.hidden = true;
      const photoOverlay = document.getElementById('secret-photo-overlay');
      if (photoOverlay) {
        photoOverlay.hidden = false;
        haptic('heavy');
        clearTimeout(secretPhotoTimer);
        secretPhotoTimer = setTimeout(() => {
          photoOverlay.hidden = true;
        }, 5000);
      }
      return;
    }

    // If user is tapping rapidly, hold off opening the modal so they can easily reach 10 taps
    verOpenModalTimer = setTimeout(() => {
      if (verTaps === 1) {
        modal.hidden = false;
        localStorage.setItem(STORAGE_SEEN_VER_KEY, APP_VERSION);
        if (dot) dot.hidden = true;
      }
    }, 240);

    verResetTimer = setTimeout(() => {
      verTaps = 0;
    }, 1800);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => { modal.hidden = true; });
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });
}

let chatPollTimer = null;
let chatLastSig = '';
let chatSending = false;
let chatMessagesCache = [];
let openPickerMsgId = null;

function getMyChatReacts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CHAT_REACTS_KEY) || '{}');
  } catch {
    return {};
  }
}

function setMyChatReacts(map) {
  localStorage.setItem(STORAGE_CHAT_REACTS_KEY, JSON.stringify(map));
}

async function toggleChatReaction(msgId, emoji) {
  const msg = chatMessagesCache.find((m) => Number(m.id) === Number(msgId));
  if (!msg) return;
  haptic('selection');

  const myMap = getMyChatReacts();
  const key = `${msgId}_${emoji}`;
  const already = Boolean(myMap[key]);
  const nextReacts = Object.assign({}, msg.reactions || {});
  const cur = Number(nextReacts[emoji] || 0);

  if (already) {
    if (cur <= 1) delete nextReacts[emoji];
    else nextReacts[emoji] = cur - 1;
    delete myMap[key];
  } else {
    nextReacts[emoji] = cur + 1;
    myMap[key] = 1;
  }

  setMyChatReacts(myMap);
  msg.reactions = nextReacts;
  openPickerMsgId = null;
  renderChatMessagesDOM(false);

  try {
    const res = await fetch(`${SUPABASE_REST_URL}/chat_messages?id=eq.${encodeURIComponent(msgId)}`, {
      method: 'PATCH',
      headers: {
        'apikey': SUPABASE_API_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({ reactions: nextReacts })
    });
    if (!res.ok) {
      showToast('Нужно добавить колонку reactions в Supabase');
    }
  } catch (err) {
    console.error(err);
  }
}

function renderChatMessagesDOM(scrollToBottom = false) {
  const box = document.getElementById('chat-box');
  if (!box) return;
  const nearBottom = scrollToBottom || (box.scrollHeight - box.scrollTop - box.clientHeight < 90);
  const myNick = getDefaultChatNick().toLowerCase();
  const myMap = getMyChatReacts();

  if (!chatMessagesCache.length) {
    box.innerHTML = '<div class="chat-empty">Пока тихо — напиши первое сообщение!</div>';
    return;
  }

  box.innerHTML = chatMessagesCache.map((m) => {
    const mine = String(m.author || '').trim().toLowerCase() === myNick;
    const reacts = m.reactions && typeof m.reactions === 'object' ? m.reactions : {};
    const pillsHtml = CHAT_REACTION_EMOJIS
      .filter((em) => Number(reacts[em] || 0) > 0)
      .map((em) => {
        const active = myMap[`${m.id}_${em}`] ? 'is-reacted' : '';
        return `<button type="button" class="chat-react-pill ${active}" data-react-msg="${m.id}" data-react-emoji="${em}">${em}<span>${Number(reacts[em])}</span></button>`;
      })
      .join('');

    const pickerHtml = Number(openPickerMsgId) === Number(m.id)
      ? `<div class="chat-react-picker">${CHAT_REACTION_EMOJIS.map((em) => `<button type="button" class="chat-react-choice" data-react-msg="${m.id}" data-react-emoji="${em}">${em}</button>`).join('')}</div>`
      : `<button type="button" class="chat-react-add" data-open-picker="${m.id}" title="Поставить реакцию">+</button>`;

    return `
      <div class="chat-msg ${mine ? 'is-mine' : ''}">
        <div class="chat-msg-meta">
          <span class="chat-msg-author">${escapeHtml(m.author || 'Аноним')}</span>
          <span>${formatChatTime(m.created_at)}</span>
        </div>
        <div class="chat-bubble">${escapeHtml(m.text || '')}</div>
        <div class="chat-reactions-bar">${pillsHtml}${pickerHtml}</div>
      </div>
    `;
  }).join('');

  box.querySelectorAll('[data-react-msg]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleChatReaction(Number(btn.dataset.reactMsg), btn.dataset.reactEmoji);
    });
  });

  box.querySelectorAll('[data-open-picker]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      haptic('light');
      const id = Number(btn.dataset.openPicker);
      openPickerMsgId = (openPickerMsgId === id) ? null : id;
      renderChatMessagesDOM(false);
    });
  });

  if (nearBottom) {
    box.scrollTop = box.scrollHeight;
  }
}

function getDefaultChatNick() {
  const saved = (localStorage.getItem(STORAGE_CHAT_NICK_KEY) || '').trim();
  if (saved) return saved;
  try {
    const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (u) {
      if (u.username) return '@' + u.username;
      if (u.first_name) return u.first_name;
    }
  } catch {
    // ignore
  }
  return 'Ученик 7М';
}

function stopChatPolling() {
  if (chatPollTimer) {
    clearInterval(chatPollTimer);
    chatPollTimer = null;
  }
}

function formatChatTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString('ru-RU', {
      timeZone: 'Europe/Moscow',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return '';
  }
}

async function loadChatMessages(forceScroll = false) {
  const box = document.getElementById('chat-box');
  if (!box) return;

  try {
    let res = await fetch(
      `${SUPABASE_REST_URL}/chat_messages?select=id,author,text,reactions,created_at&order=id.desc&limit=60`,
      { headers: { 'apikey': SUPABASE_API_KEY } }
    );
    // Fallback if reactions column not yet created
    if (res.status === 400) {
      res = await fetch(
        `${SUPABASE_REST_URL}/chat_messages?select=id,author,text,created_at&order=id.desc&limit=60`,
        { headers: { 'apikey': SUPABASE_API_KEY } }
      );
    }
    if (!res.ok) {
      if (res.status === 404 || res.status === 401) {
        box.innerHTML = '<div class="chat-empty">Чат почти готов — нужно один раз создать таблицу <b>chat_messages</b> в Supabase.</div>';
      }
      return;
    }
    const rows = (await res.json()).filter((r) => r.author !== '__SYS_ALERT__').reverse();
    const sig = JSON.stringify(rows.map((r) => [r.id, r.reactions || null]));
    if (!forceScroll && sig === chatLastSig && box.querySelector('.chat-msg')) {
      return;
    }
    chatLastSig = sig;
    chatMessagesCache = rows;
    renderChatMessagesDOM(forceScroll);
  } catch (err) {
    console.error(err);
  }
}

function renderChatTab() {
  const content = document.getElementById('content');
  if (!content) return;
  const nick = getDefaultChatNick();
  chatLastSig = '';
  openPickerMsgId = null;

  content.innerHTML = `
    <div class="chat-panel">
      <div class="chat-topbar">
        <div class="chat-nick-wrap">
          <span class="chat-nick-label">Ник:</span>
          <input type="text" id="chat-nick-input" class="chat-nick-input" maxlength="24" value="${escapeHtml(nick)}" placeholder="Твой ник" />
        </div>
        <span class="chat-status-pill"><span class="chat-status-dot"></span>онлайн</span>
      </div>

      <div class="chat-box" id="chat-box">
        <div class="chat-empty">Загружаем сообщения…</div>
      </div>

      <div class="chat-compose">
        <input type="text" id="chat-input" class="chat-input" maxlength="500" placeholder="Написать сообщение…" autocomplete="off" />
        <button type="button" id="chat-send-btn" class="chat-send-btn">Отправить</button>
      </div>
    </div>
  `;

  const nickInput = document.getElementById('chat-nick-input');
  nickInput.addEventListener('change', () => {
    const val = (nickInput.value || '').trim().slice(0, 24) || 'Ученик 7М';
    nickInput.value = val;
    localStorage.setItem(STORAGE_CHAT_NICK_KEY, val);
    loadChatMessages(false);
  });

  const msgInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send-btn');

  const sendMessage = async () => {
    if (chatSending) return;
    const text = (msgInput.value || '').trim();
    if (!text) return;
    const author = (nickInput.value || '').trim().slice(0, 24) || getDefaultChatNick();
    localStorage.setItem(STORAGE_CHAT_NICK_KEY, author);

    chatSending = true;
    sendBtn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_REST_URL}/chat_messages`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_API_KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({ author, text })
      });
      if (!res.ok) throw new Error('Chat post failed: ' + res.status);
      msgInput.value = '';
      haptic('light');
      await loadChatMessages(true);
    } catch (err) {
      console.error(err);
      showToast('Не удалось отправить — проверь интернет или таблицу чата');
    } finally {
      setTimeout(() => {
        chatSending = false;
        sendBtn.disabled = false;
      }, 900);
    }
  };

  sendBtn.addEventListener('click', sendMessage);
  msgInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  loadChatMessages(true);
  stopChatPolling();
  chatPollTimer = setInterval(() => {
    if (activeMode === 'chat') loadChatMessages(false);
  }, 3500);
}

let casinoFlipping = false;
let casinoTickTimer = null;
let casinoPollTimer = null;
let casinoWheelRafId = null;
let tbuckSyncTimer = null;
const myRoundBets = {}; // { [roundId]: [{ side, amount, settled }] }

const EURO_WHEEL = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
  5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
];

function pocketSideAtIndex(idx) {
  if (idx === 0) return 'green';
  return idx % 2 === 1 ? 'red' : 'black';
}

function rouletteResultForRound(roundId) {
  const x = Math.sin(roundId * 9301 + 49297) * 233280;
  const frac = x - Math.floor(x);
  const idx = Math.floor(frac * EURO_WHEEL.length) % EURO_WHEEL.length;
  return { idx, num: EURO_WHEEL[idx], side: pocketSideAtIndex(idx) };
}

function stopCasinoTimers() {
  if (casinoTickTimer) {
    clearInterval(casinoTickTimer);
    casinoTickTimer = null;
  }
  if (casinoPollTimer) {
    clearInterval(casinoPollTimer);
    casinoPollTimer = null;
  }
  if (casinoWheelRafId) {
    cancelAnimationFrame(casinoWheelRafId);
    casinoWheelRafId = null;
  }
  if (typeof window.stopCasinoArena === 'function') {
    window.stopCasinoArena();
  }
}

function getTBucks() {
  const v = Number(localStorage.getItem(STORAGE_TBUCKS_KEY));
  return Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
}

function updateTBucksUI() {
  const bal = getTBucks();
  const hEl = document.getElementById('tbucks-header-val');
  if (hEl) hEl.textContent = String(bal);
  const cEl = document.getElementById('clicker-bal-val');
  if (cEl) cEl.textContent = `₮ ${bal}`;
}

function setTBucks(nextVal) {
  const clean = Math.max(0, Math.floor(Number(nextVal) || 0));
  localStorage.setItem(STORAGE_TBUCKS_KEY, String(clean));
  updateTBucksUI();
  scheduleTBucksSync();
}

function scheduleTBucksSync(immediate = false) {
  clearTimeout(tbuckSyncTimer);
  tbuckSyncTimer = setTimeout(async () => {
    try {
      const author = getDefaultChatNick();
      const balance = getTBucks();
      await fetch(`${SUPABASE_REST_URL}/casino_players?on_conflict=author`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_API_KEY,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({ author, balance, updated_at: new Date().toISOString() })
      });
    } catch {
      // silent
    }
  }, immediate ? 100 : 1200);
}

function getCasinoScore() {
  try {
    return JSON.parse(localStorage.getItem('mesh_casino_score_v1') || '{"w":0,"l":0}');
  } catch {
    return { w: 0, l: 0 };
  }
}

async function fetchLiveRouletteBets(roundId) {
  const listEl = document.getElementById('live-bets-list');
  const countEl = document.getElementById('live-bets-count');
  if (!listEl) return;
  try {
    const res = await fetch(
      `${SUPABASE_REST_URL}/casino_bets?round_id=eq.${roundId}&select=id,author,side,amount&order=id.desc&limit=40`,
      { headers: { 'apikey': SUPABASE_API_KEY } }
    );
    if (!res.ok) {
      if (res.status === 404 || res.status === 401) {
        listEl.innerHTML = '<div class="chat-empty" style="padding:8px">Нужно создать таблицы <b>casino_bets</b> и <b>casino_players</b> в Supabase.</div>';
      }
      return;
    }
    const rows = await res.json();
    if (countEl) countEl.textContent = `${rows.length}`;
    if (!rows.length) {
      listEl.innerHTML = '<div class="chat-empty" style="padding:8px">Пока никто не поставил в этом раунде</div>';
      return;
    }
    listEl.innerHTML = rows.map((b) => {
      const badgeCls = b.side === 'red' ? 'is-red' : (b.side === 'green' ? 'is-green' : (b.side === 'even' ? 'is-even' : (b.side === 'odd' ? 'is-odd' : 'is-black')));
      const sideShort = b.side === 'red' ? 'Красное' : (b.side === 'green' ? '0' : (b.side === 'even' ? 'Чётное' : (b.side === 'odd' ? 'Нечётное' : 'Чёрное')));
      return `
      <div class="live-bet-item">
        <div class="live-bet-left">
          <span class="live-bet-badge ${badgeCls}"></span>
          <span class="live-bet-author">${escapeHtml(b.author || 'Игрок')}</span>
          <span style="font-size:0.70rem;opacity:0.62">· ${sideShort}</span>
        </div>
        <span class="live-bet-amt">₮ ${Number(b.amount || 0)}</span>
      </div>
    `;
    }).join('');
  } catch {
    // silent
  }
}

async function fetchCasinoLeaderboard() {
  const lbEl = document.getElementById('casino-lb-list');
  if (!lbEl) return;
  try {
    const res = await fetch(
      `${SUPABASE_REST_URL}/casino_players?select=author,balance&order=balance.desc&limit=15`,
      { headers: { 'apikey': SUPABASE_API_KEY } }
    );
    if (!res.ok) {
      if (res.status === 404 || res.status === 401) {
        lbEl.innerHTML = '<div class="chat-empty" style="padding:8px">Лидерборд заработает после создания таблицы <b>casino_players</b> в Supabase.</div>';
      }
      return;
    }
    const rows = await res.json();
    if (!rows.length) {
      lbEl.innerHTML = '<div class="chat-empty" style="padding:8px">Пока никого нет — кликни монетку и стань первым!</div>';
      return;
    }
    const myNick = getDefaultChatNick().toLowerCase();
    lbEl.innerHTML = rows.map((p, idx) => {
      const rankCls = idx === 0 ? 'is-top1' : (idx === 1 ? 'is-top2' : (idx === 2 ? 'is-top3' : ''));
      const meCls = String(p.author || '').toLowerCase() === myNick ? 'is-me' : '';
      return `
        <div class="lb-row ${rankCls} ${meCls}">
          <div class="lb-left">
            <span class="lb-rank">${idx + 1}</span>
            <span class="lb-name">${escapeHtml(p.author || 'Игрок')}</span>
          </div>
          <span class="lb-bal">₮ ${Number(p.balance || 0)}</span>
        </div>
      `;
    }).join('');
  } catch {
    // silent
  }
}

function drawEuropeanRoulette(ctx, size, wheelAngle, ballAngle, ballRadNorm, ballHeight, highlightIdx) {
  const cx = size / 2;
  const cy = size / 2;
  const R = size * 0.485;
  const segCount = EURO_WHEEL.length;
  const segAngle = (Math.PI * 2) / segCount;

  ctx.clearRect(0, 0, size, size);

  // 1. Sculpted 3D Beveled Outer Bowl Rim (rich dark walnut & brushed gold — razor sharp, zero white bleed)
  const rimGrad = ctx.createRadialGradient(cx, cy - R * 0.14, R * 0.72, cx, cy, R);
  rimGrad.addColorStop(0, '#3a2b1d');
  rimGrad.addColorStop(0.76, '#231912');
  rimGrad.addColorStop(0.90, '#4a3723');
  rimGrad.addColorStop(0.97, '#18110b');
  rimGrad.addColorStop(1, '#090604');
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = rimGrad;
  ctx.fill();

  // Thin brushed-gold outer chamfer highlight
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.965, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // 2. Deep Recessed 3D Ball Track (with inner wall shadow cast by outer lip)
  const trackR = R * 0.895;
  const trackGrad = ctx.createRadialGradient(cx, cy, R * 0.74, cx, cy, trackR);
  trackGrad.addColorStop(0, '#07090b');
  trackGrad.addColorStop(0.55, '#13171b');
  trackGrad.addColorStop(0.86, '#0c0f12');
  trackGrad.addColorStop(1, '#030405');
  ctx.beginPath();
  ctx.arc(cx, cy, trackR, 0, Math.PI * 2);
  ctx.fillStyle = trackGrad;
  ctx.fill();

  // Inner lip cast shadow on top of track (gives real 3D bowl depth!)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, trackR, 0, Math.PI * 2);
  ctx.clip();
  ctx.beginPath();
  ctx.arc(cx, cy + 5, trackR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.restore();

  // 8 sculpted 3D brass diamond deflectors with tiny shadows
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const dx = cx + Math.cos(a) * (R * 0.84);
    const dy = cy + Math.sin(a) * (R * 0.84);
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, -3.5);
    ctx.lineTo(3.2, 1.5);
    ctx.lineTo(0, 6.2);
    ctx.lineTo(-3.2, 1.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#d4af37';
    ctx.beginPath();
    ctx.moveTo(0, -4.5);
    ctx.lineTo(2.4, 0);
    ctx.lineTo(0, 4.5);
    ctx.lineTo(-2.4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 3. Rotating 3D Wheel Rotor (37 deep luxury pockets)
  const outerPocketR = R * 0.775;
  const numBandR = R * 0.61;
  const innerPocketR = R * 0.435;

  // Cast shadow ring under rotor edge
  ctx.beginPath();
  ctx.arc(cx, cy + 2, outerPocketR + 2.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.60)';
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(wheelAngle);

  for (let i = 0; i < segCount; i++) {
    const a0 = i * segAngle - Math.PI / 2 - segAngle / 2;
    const a1 = a0 + segAngle;
    const side = pocketSideAtIndex(i);
    const isWin = i === highlightIdx;

    // Outer number ring + inner pocket recess
    ctx.beginPath();
    ctx.moveTo(Math.cos(a0) * innerPocketR, Math.sin(a0) * innerPocketR);
    ctx.arc(0, 0, outerPocketR, a0, a1);
    ctx.lineTo(Math.cos(a1) * innerPocketR, Math.sin(a1) * innerPocketR);
    ctx.arc(0, 0, innerPocketR, a1, a0, true);
    ctx.closePath();

    if (side === 'green') {
      ctx.fillStyle = isWin ? '#22c55e' : '#15803d';
    } else if (side === 'red') {
      ctx.fillStyle = isWin ? '#ef4444' : '#9f1219';
    } else {
      ctx.fillStyle = isWin ? '#334155' : '#10151c';
    }
    ctx.fill();

    // Recessed darker inner pocket floor (makes the pocket look physically carved!)
    ctx.beginPath();
    ctx.moveTo(Math.cos(a0) * innerPocketR, Math.sin(a0) * innerPocketR);
    ctx.arc(0, 0, numBandR, a0, a1);
    ctx.lineTo(Math.cos(a1) * innerPocketR, Math.sin(a1) * innerPocketR);
    ctx.arc(0, 0, innerPocketR, a1, a0, true);
    ctx.closePath();
    ctx.fillStyle = isWin ? 'rgba(253, 224, 71, 0.18)' : 'rgba(0, 0, 0, 0.28)';
    ctx.fill();

    // Crisp brushed-gold 3D pocket fret divider
    ctx.beginPath();
    ctx.moveTo(Math.cos(a0) * innerPocketR, Math.sin(a0) * innerPocketR);
    ctx.lineTo(Math.cos(a0) * outerPocketR, Math.sin(a0) * outerPocketR);
    ctx.strokeStyle = isWin ? '#fde047' : 'rgba(212, 175, 55, 0.42)';
    ctx.lineWidth = isWin ? 1.6 : 0.9;
    ctx.stroke();

    // Crisp number typography
    const aMid = (a0 + a1) / 2;
    ctx.save();
    ctx.rotate(aMid + Math.PI / 2);
    ctx.fillStyle = isWin ? '#fef9c3' : '#f8fafc';
    ctx.font = `700 ${Math.round(R * 0.088)}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(EURO_WHEEL[i]), 0, -(outerPocketR + numBandR) * 0.5);
    ctx.restore();
  }

  // Brushed gold separator rings
  ctx.beginPath();
  ctx.arc(0, 0, numBandR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.48)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, outerPocketR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.72)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // 4. Sculpted 3D Central Cone & Raised Brass Turret
  // Drop shadow of cone onto inner pocket floor
  ctx.beginPath();
  ctx.arc(0, 2.5, innerPocketR + 1.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
  ctx.fill();

  const coneGrad = ctx.createRadialGradient(-innerPocketR * 0.18, -innerPocketR * 0.24, innerPocketR * 0.04, 0, 0, innerPocketR);
  coneGrad.addColorStop(0, '#363d47');
  coneGrad.addColorStop(0.45, '#191e24');
  coneGrad.addColorStop(0.85, '#0d1116');
  coneGrad.addColorStop(1, '#06080a');
  ctx.beginPath();
  ctx.arc(0, 0, innerPocketR, 0, Math.PI * 2);
  ctx.fillStyle = coneGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, innerPocketR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.70)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Machined concentric gold groove
  ctx.beginPath();
  ctx.arc(0, 0, innerPocketR * 0.70, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.20)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // 4-spoke raised 3D brass turret with realistic cast shadow
  for (let s = 0; s < 4; s++) {
    const sa = (s * Math.PI) / 2 + 0.35;
    const tx = Math.cos(sa) * (innerPocketR * 0.68);
    const ty = Math.sin(sa) * (innerPocketR * 0.68);

    // Cast shadow on cone
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(tx + 2, ty + 4.5);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Brushed gold spoke
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = '#e5c158';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 3D metallic knob sphere
    const kGrad = ctx.createRadialGradient(tx - 1.8, ty - 1.8, 0.5, tx, ty, 5.2);
    kGrad.addColorStop(0, '#fef9c3');
    kGrad.addColorStop(0.5, '#d4af37');
    kGrad.addColorStop(1, '#5c3b0e');
    ctx.beginPath();
    ctx.arc(tx, ty, 4.8, 0, Math.PI * 2);
    ctx.fillStyle = kGrad;
    ctx.fill();
  }

  // Raised 3D gold center finial with shadow
  ctx.beginPath();
  ctx.arc(0, 3, innerPocketR * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.fill();

  const capGrad = ctx.createRadialGradient(-4, -5, 1.5, 0, 0, innerPocketR * 0.24);
  capGrad.addColorStop(0, '#fef9c3');
  capGrad.addColorStop(0.45, '#d4af37');
  capGrad.addColorStop(1, '#59390c');
  ctx.beginPath();
  ctx.arc(0, 0, innerPocketR * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = capGrad;
  ctx.fill();

  ctx.restore();

  // 5. 3D Ivory Ball with crisp specular highlight & dynamic contact shadow
  const bRad = R * ballRadNorm;
  const bx = cx + Math.cos(ballAngle) * bRad;
  const by = cy + Math.sin(ballAngle) * bRad;
  const ballR = Math.max(5.0, R * 0.045) * (1 + ballHeight * 0.28);

  ctx.beginPath();
  ctx.arc(bx + 2.2 + ballHeight * 5, by + 3.8 + ballHeight * 6.5, ballR * (1 + ballHeight * 0.16), 0, Math.PI * 2);
  ctx.fillStyle = `rgba(0, 0, 0, ${(0.64 - ballHeight * 0.25).toFixed(2)})`;
  ctx.fill();

  const ballGrad = ctx.createRadialGradient(bx - ballR * 0.34, by - ballR * 0.34, ballR * 0.08, bx, by, ballR);
  ballGrad.addColorStop(0, '#ffffff');
  ballGrad.addColorStop(0.48, '#f1f5f9');
  ballGrad.addColorStop(0.84, '#94a3b8');
  ballGrad.addColorStop(1, '#334155');
  ctx.beginPath();
  ctx.arc(bx, by, ballR, 0, Math.PI * 2);
  ctx.fillStyle = ballGrad;
  ctx.fill();
}

function renderCasinoTab() {
  const content = document.getElementById('content');
  if (!content) return;
  stopCasinoTimers();
  const score = getCasinoScore();
  const bal = getTBucks();
  const nick = getDefaultChatNick();
  casinoFlipping = false;

  // Build 13 stacked golden rim layers (-6px .. +6px) for the 3D lucky coin
  let edgesHtml = '';
  for (let z = -6; z <= 6; z++) {
    edgesHtml += `<div class="coin-edge" style="transform: translateZ(${z}px)"></div>`;
  }

  // Build 10 stacked gold rim layers for the 3D clicker coin
  let clickerEdgesHtml = '';
  for (let z = -5; z <= 4; z++) {
    clickerEdgesHtml += `<div class="tbuck-coin-edge" style="transform: translateZ(${z}px)"></div>`;
  }

  content.innerHTML = `
    <div class="casino-panel">
      <!-- 1. 3D TBucks Clicker -->
      <div class="casino-section-card">
        <div class="clicker-head">
          <div>
            <div class="casino-subtitle" style="margin-bottom:2px;text-align:left">Кликер Тбаксов</div>
            <div class="clicker-bal" id="clicker-bal-val">₮ ${bal}</div>
          </div>
          <span class="clicker-nick-tag">${escapeHtml(nick)}</span>
        </div>
        <div class="clicker-stage" id="clicker-stage">
          <button type="button" class="tbuck-coin-3d" id="tbuck-tap-btn" aria-label="Кликнуть +1 Тбакс">
            ${clickerEdgesHtml}
            <div class="tbuck-coin-face">
              <span class="tbuck-tap-sym">₮</span>
              <span class="tbuck-tap-sub">+1 Тбакс</span>
            </div>
          </button>
        </div>
      </div>

      <!-- 2. 3D European Online Roulette -->
      <div class="casino-section-card">
        <div class="roulette-header">
          <div class="casino-subtitle" style="margin:0;text-align:left">Онлайн-рулетка</div>
          <span class="roulette-timer-pill" id="roulette-timer">Ставки · 10с</span>
        </div>

        <div class="roulette-wheel-wrap">
          <canvas class="roulette-wheel-canvas" id="roulette-wheel-canvas"></canvas>
        </div>

        <div class="roulette-history" id="roulette-history"></div>

        <div class="roulette-bet-row">
          <input type="number" id="roulette-bet-input" class="roulette-bet-input" min="1" value="10" />
          <button type="button" class="roulette-quick-btn" data-qbet="10">10</button>
          <button type="button" class="roulette-quick-btn" data-qbet="50">50</button>
          <button type="button" class="roulette-quick-btn" data-qbet="half">½</button>
          <button type="button" class="roulette-quick-btn" data-qbet="all">Всё</button>
        </div>

        <div class="roulette-sides">
          <button type="button" class="roulette-side-btn is-red" id="bet-red-btn">
            <span>Красное</span>
            <span class="roulette-side-sub">×2</span>
          </button>
          <button type="button" class="roulette-side-btn is-green" id="bet-green-btn">
            <span>0</span>
            <span class="roulette-side-sub">×14</span>
          </button>
          <button type="button" class="roulette-side-btn is-black" id="bet-black-btn">
            <span>Чёрное</span>
            <span class="roulette-side-sub">×2</span>
          </button>
        </div>

        <div class="roulette-parity-row">
          <button type="button" class="roulette-side-btn is-parity" id="bet-even-btn">
            <span>Чётное</span>
            <span class="roulette-side-sub">×2</span>
          </button>
          <button type="button" class="roulette-side-btn is-parity" id="bet-odd-btn">
            <span>Нечётное</span>
            <span class="roulette-side-sub">×2</span>
          </button>
        </div>

        <div class="roulette-status-msg" id="roulette-status">Выбери цвет и сделай ставку в Тбаксах</div>

        <div class="live-bets-box">
          <div class="live-bets-title">
            <span>Ставки игроков онлайн</span>
            <span id="live-bets-count">0</span>
          </div>
          <div class="live-bets-list" id="live-bets-list">
            <div class="chat-empty" style="padding:8px">Загружаем ставки…</div>
          </div>
        </div>
      </div>

      <!-- 2.5. Minimalist Online Jackpot Arena (2+ Players) -->
      <div class="casino-section-card">
        <div class="roulette-header">
          <div class="casino-subtitle" style="margin:0;text-align:left">Арена джекпота · от 2 игроков</div>
          <span class="roulette-timer-pill" id="arena-timer-pill">Игроки · 0/2</span>
        </div>

        <div class="arena-canvas-wrap">
          <canvas class="arena-canvas" id="arena-canvas"></canvas>
        </div>

        <div class="roulette-bet-row">
          <input type="number" id="arena-bet-input" class="roulette-bet-input" min="1" value="10" />
          <button type="button" class="roulette-quick-btn" data-aqbet="10">10</button>
          <button type="button" class="roulette-quick-btn" data-aqbet="50">50</button>
          <button type="button" class="roulette-quick-btn" data-aqbet="half">½</button>
          <button type="button" class="roulette-quick-btn" data-aqbet="all">Всё</button>
        </div>

        <button type="button" class="arena-enter-btn" id="arena-bet-btn">Поставить на арену</button>

        <div class="roulette-status-msg" id="arena-status-msg">Ожидание игроков (0 / 2)</div>

        <div class="live-bets-box">
          <div class="live-bets-title">
            <span>Участники арены</span>
            <span id="arena-bank-pill">Банк: ₮ 0</span>
          </div>
          <div class="live-bets-list" id="arena-players-list">
            <div class="chat-empty" style="padding:8px">Сделай первую ставку — раунд начнётся от 2 игроков</div>
          </div>
        </div>
      </div>

      <!-- 3. Leaderboard -->
      <div class="casino-section-card">
        <div class="roulette-header">
          <div class="casino-subtitle" style="margin:0;text-align:left">Лидерборд Тбаксов</div>
          <span class="roulette-timer-pill">Топ 15</span>
        </div>
        <div class="lb-list" id="casino-lb-list">
          <div class="chat-empty" style="padding:8px">Загружаем рейтинг…</div>
        </div>
      </div>

      <!-- 4. 3D Lucky Coin -->
      <div class="casino-table-card">
        <div class="casino-subtitle">Проверка удачи · 50 / 50</div>

        <div class="coin-stage" id="coin-stage" title="Нажми, чтобы подбросить">
          <div class="coin-table-mat" aria-hidden="true"></div>
          <div class="coin-jump-wrap" id="coin-jump-wrap">
            <div class="coin-3d" id="coin-3d" style="transform: rotateX(48deg)">
              ${edgesHtml}
              <div class="coin-face coin-face-win">
                <span class="coin-symbol">✓</span>
                <span class="coin-caption">Везёт</span>
              </div>
              <div class="coin-face coin-face-lose">
                <span class="coin-symbol">✕</span>
                <span class="coin-caption">Мимо</span>
              </div>
            </div>
          </div>
          <div class="coin-shadow" id="coin-shadow"></div>
        </div>

        <div class="casino-result" id="casino-result">Подбрось монетку и проверь удачу</div>

        <button type="button" class="casino-toss-btn" id="casino-toss-btn">Подбросить монетку</button>

        <div class="casino-score" id="casino-score">
          Везёт: <b class="win-num">${score.w}</b> · Не везёт: <b class="lose-num">${score.l}</b>
        </div>
      </div>
    </div>
  `;

  // === Wire up 3D Clicker Coin with tactile 3D tilt & golden sparkles ===
  const tapBtn = document.getElementById('tbuck-tap-btn');
  const clickerStage = document.getElementById('clicker-stage');
  let tiltResetTimer = null;
  tapBtn.addEventListener('click', (e) => {
    haptic('light');
    setTBucks(getTBucks() + 1);

    // 3D tilt toward exact tap coordinates
    const btnRect = tapBtn.getBoundingClientRect();
    const nx = e.clientX ? ((e.clientX - (btnRect.left + btnRect.width / 2)) / (btnRect.width / 2)) : 0;
    const ny = e.clientY ? ((e.clientY - (btnRect.top + btnRect.height / 2)) / (btnRect.height / 2)) : 0;
    const rx = 18 - ny * 22;
    const ry = nx * 24;
    tapBtn.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateZ(-8px) scale(0.92)`;
    clearTimeout(tiltResetTimer);
    tiltResetTimer = setTimeout(() => {
      tapBtn.style.transform = 'rotateX(18deg) rotateY(0deg) scale(1)';
    }, 110);

    const stageRect = clickerStage.getBoundingClientRect();
    const x = e.clientX ? (e.clientX - stageRect.left) : stageRect.width / 2;
    const y = e.clientY ? (e.clientY - stageRect.top) : stageRect.height / 2;

    // Floating +1 ₮ popup
    const pop = document.createElement('span');
    pop.className = 'tbuck-float-pop';
    pop.textContent = '+1 ₮';
    pop.style.left = `${x}px`;
    pop.style.top = `${y - 12}px`;
    clickerStage.appendChild(pop);
    setTimeout(() => pop.remove(), 680);

    // 6 golden sparks bursting outward
    for (let i = 0; i < 6; i++) {
      const sp = document.createElement('span');
      sp.className = 'tbuck-spark';
      const ang = (i / 6) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 36 + Math.random() * 28;
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      sp.style.setProperty('--sx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
      sp.style.setProperty('--sy', `${(Math.sin(ang) * dist).toFixed(1)}px`);
      clickerStage.appendChild(sp);
      setTimeout(() => sp.remove(), 530);
    }
  });

  // === Wire up 3D Synchronized European Roulette Wheel ===
  const ROUND_MS = 15000;
  const BET_PHASE_MS = 10000;
  const SPIN_PHASE_MS = ROUND_MS - BET_PHASE_MS;
  const timerEl = document.getElementById('roulette-timer');
  const wheelCanvas = document.getElementById('roulette-wheel-canvas');
  const wheelCtx = wheelCanvas.getContext('2d');
  const histEl = document.getElementById('roulette-history');
  const betInput = document.getElementById('roulette-bet-input');
  const redBtn = document.getElementById('bet-red-btn');
  const greenBtn = document.getElementById('bet-green-btn');
  const blackBtn = document.getElementById('bet-black-btn');
  const evenBtn = document.getElementById('bet-even-btn');
  const oddBtn = document.getElementById('bet-odd-btn');
  const statusEl = document.getElementById('roulette-status');

  // Ultra-crisp Hi-DPI canvas sizing (min 2x Retina -> zero blur!)
  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
  const cssSize = 280;
  wheelCanvas.width = Math.round(cssSize * dpr);
  wheelCanvas.height = Math.round(cssSize * dpr);
  wheelCtx.scale(dpr, dpr);

  content.querySelectorAll('[data-qbet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.qbet;
      const curBal = getTBucks();
      if (mode === 'all') betInput.value = String(Math.max(1, curBal));
      else if (mode === 'half') betInput.value = String(Math.max(1, Math.floor(curBal / 2)));
      else betInput.value = mode;
    });
  });

  let lastSettledRound = -1;
  let activeRoundId = Math.floor(Date.now() / ROUND_MS);
  const segAngle = (Math.PI * 2) / EURO_WHEEL.length;

  const sideNameRu = (s) => {
    if (s === 'red') return 'Красное';
    if (s === 'green') return 'Зелёное (0)';
    if (s === 'even') return 'Чётное';
    if (s === 'odd') return 'Нечётное';
    return 'Чёрное';
  };

  const renderRouletteHistory = (curRound) => {
    if (!histEl) return;
    let h = '';
    for (let r = curRound - 9; r < curRound; r++) {
      const res = rouletteResultForRound(r);
      const cls = res.side === 'red' ? 'is-red' : (res.side === 'green' ? 'is-green' : 'is-black');
      h += `<span class="roulette-hist-dot ${cls}" title="${sideNameRu(res.side)}">${res.num}</span>`;
    }
    histEl.innerHTML = h;
  };

  const placeBet = async (side) => {
    const now = Date.now();
    const rId = Math.floor(now / ROUND_MS);
    const msInRound = now % ROUND_MS;
    if (msInRound >= BET_PHASE_MS) {
      showToast('Ставки закрыты — шарик уже в игре!');
      return;
    }
    const amt = Math.floor(Number(betInput.value) || 0);
    if (amt < 1) {
      showToast('Укажи ставку от 1 ₮');
      return;
    }
    const curBal = getTBucks();
    if (amt > curBal) {
      showToast('Не хватает Тбаксов — накликай ещё!');
      return;
    }

    haptic('medium');
    setTBucks(curBal - amt);
    if (!myRoundBets[rId]) myRoundBets[rId] = [];
    myRoundBets[rId].push({ side, amount: amt, settled: false });

    statusEl.className = 'roulette-status-msg';
    statusEl.textContent = `Ставка ₮ ${amt} на ${sideNameRu(side)} принята!`;

    try {
      await fetch(`${SUPABASE_REST_URL}/casino_bets`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_API_KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          round_id: rId,
          author: getDefaultChatNick(),
          side,
          amount: amt
        })
      });
      fetchLiveRouletteBets(rId);
      scheduleTBucksSync(true);
    } catch {
      // silent
    }
  };

  redBtn.addEventListener('click', () => placeBet('red'));
  greenBtn.addEventListener('click', () => placeBet('green'));
  blackBtn.addEventListener('click', () => placeBet('black'));
  evenBtn.addEventListener('click', () => placeBet('even'));
  oddBtn.addEventListener('click', () => placeBet('odd'));

  // 60fps 3D Roulette Wheel + Ivory Ball physics loop
  const renderWheelFrame = () => {
    if (activeMode !== 'casino') return;
    casinoWheelRafId = requestAnimationFrame(renderWheelFrame);

    const now = Date.now();
    const rId = Math.floor(now / ROUND_MS);
    const msInRound = now % ROUND_MS;

    if (rId !== activeRoundId) {
      activeRoundId = rId;
      renderRouletteHistory(rId);
      fetchLiveRouletteBets(rId);
    }

    // Continuous smooth clockwise wheel rotation
    const wheelAngle = (now * 0.00055) % (Math.PI * 2);

    let ballAngle = 0;
    let ballRadNorm = 0.525; // resting inside pocket
    let ballHeight = 0;
    let highlightIdx = -1;

    if (msInRound < BET_PHASE_MS) {
      // Betting phase: ball rests calmly in previous round's winning pocket
      const prevRes = rouletteResultForRound(rId - 1);
      ballAngle = wheelAngle + prevRes.idx * segAngle - Math.PI / 2;
      ballRadNorm = 0.525;
      ballHeight = 0;
      highlightIdx = prevRes.idx;

      const leftSec = Math.ceil((BET_PHASE_MS - msInRound) / 1000);
      timerEl.textContent = `Ставки · ${leftSec}с`;
      timerEl.classList.remove('is-spinning');
      redBtn.disabled = false;
      greenBtn.disabled = false;
      blackBtn.disabled = false;
      evenBtn.disabled = false;
      oddBtn.disabled = false;
    } else {
      // Spin phase (5 seconds): ball launches counter-clockwise on outer track, spirals in, bounces, drops into pocket!
      timerEl.textContent = 'Шарик крутится…';
      timerEl.classList.add('is-spinning');
      redBtn.disabled = true;
      greenBtn.disabled = true;
      blackBtn.disabled = true;
      evenBtn.disabled = true;
      oddBtn.disabled = true;

      const curRes = rouletteResultForRound(rId);
      const p = Math.min(1, (msInRound - BET_PHASE_MS) / (SPIN_PHASE_MS - 600)); // 0..1 landing at 4.4s
      const pocketWorldAngle = wheelAngle + curRes.idx * segAngle - Math.PI / 2;

      if (p < 1) {
        const ease = 1 - Math.pow(1 - p, 2.8);
        // Ball starts 4 full counter-clockwise turns ahead and lands cleanly in pocketWorldAngle
        ballAngle = pocketWorldAngle - (1 - ease) * (Math.PI * 2 * 4.5);

        if (p < 0.58) {
          // High speed along outer mahogany ball track
          ballRadNorm = 0.835 - (p / 0.58) * 0.04;
          ballHeight = 0.05;
        } else {
          // Spiral drop inward + 3 crisp bounces over frets before settling into pocket!
          const dp = (p - 0.58) / 0.42; // 0..1
          const dropEase = 1 - Math.pow(1 - dp, 2.2);
          const bounce = Math.abs(Math.sin(dp * Math.PI * 3)) * Math.pow(1 - dp, 1.4);
          ballRadNorm = 0.795 - dropEase * (0.795 - 0.525) + bounce * 0.065;
          ballHeight = bounce * 0.75;
        }
      } else {
        // Landed in winning pocket — rides smoothly with the wheel!
        ballAngle = pocketWorldAngle;
        ballRadNorm = 0.525;
        ballHeight = 0;
        highlightIdx = curRes.idx;

        if (lastSettledRound !== rId) {
          lastSettledRound = rId;
          const myBets = myRoundBets[rId] || [];
          let wonTotal = 0;
          let betTotal = 0;
          for (const b of myBets) {
            if (b.settled) continue;
            b.settled = true;
            betTotal += b.amount;
            if (b.side === curRes.side) {
              wonTotal += b.amount * (curRes.side === 'green' ? 14 : 2);
            } else if (b.side === 'even' && curRes.num > 0 && curRes.num % 2 === 0) {
              wonTotal += b.amount * 2;
            } else if (b.side === 'odd' && curRes.num > 0 && curRes.num % 2 === 1) {
              wonTotal += b.amount * 2;
            }
          }
          if (betTotal > 0) {
            if (wonTotal > 0) {
              setTBucks(getTBucks() + wonTotal);
              statusEl.className = 'roulette-status-msg is-win';
              statusEl.textContent = `Выпало ${curRes.num} (${sideNameRu(curRes.side)})! Выигрыш +₮ ${wonTotal}`;
              haptic('medium');
            } else {
              statusEl.className = 'roulette-status-msg is-lose';
              statusEl.textContent = `Выпало ${curRes.num} (${sideNameRu(curRes.side)}) — ставка не зашла`;
              haptic('heavy');
            }
            scheduleTBucksSync(true);
            setTimeout(fetchCasinoLeaderboard, 600);
          } else {
            statusEl.className = 'roulette-status-msg';
            statusEl.textContent = `Выпало ${curRes.num} — ${sideNameRu(curRes.side)}!`;
          }
        }
      }
    }

    drawEuropeanRoulette(wheelCtx, cssSize, wheelAngle, ballAngle, ballRadNorm, ballHeight, highlightIdx);
  };

  renderRouletteHistory(activeRoundId);
  fetchLiveRouletteBets(activeRoundId);
  fetchCasinoLeaderboard();
  scheduleTBucksSync(true);

  casinoWheelRafId = requestAnimationFrame(renderWheelFrame);
  casinoPollTimer = setInterval(() => {
    if (activeMode === 'casino') {
      fetchLiveRouletteBets(activeRoundId);
      fetchCasinoLeaderboard();
    }
  }, 2400);

  // Expose helpers for arena.js & mount Jackpot Arena
  window.MESH_SUPABASE_URL = SUPABASE_REST_URL;
  window.MESH_SUPABASE_KEY = SUPABASE_API_KEY;
  window.getTBucks = getTBucks;
  window.setTBucks = setTBucks;
  window.scheduleTBucksSync = scheduleTBucksSync;
  window.getDefaultChatNick = getDefaultChatNick;
  window.escapeHtml = escapeHtml;
  window.showToast = showToast;
  if (typeof window.mountCasinoArena === 'function') {
    window.mountCasinoArena();
  }

  // === Wire up 3D Lucky Coin ===
  const stage = document.getElementById('coin-stage');
  const jumpWrap = document.getElementById('coin-jump-wrap');
  const coin3d = document.getElementById('coin-3d');
  const shadow = document.getElementById('coin-shadow');
  const resultEl = document.getElementById('casino-result');
  const tossBtn = document.getElementById('casino-toss-btn');
  const scoreEl = document.getElementById('casino-score');

  const TABLE_TILT = 48; // resting perspective angle on the casino felt table
  let currentFaceMod = 0; // 0 = win (✓), 180 = lose (✕)

  const flipCoin = () => {
    if (casinoFlipping) return;
    casinoFlipping = true;
    tossBtn.disabled = true;
    haptic('light');

    const isWin = Math.random() < 0.5;
    const targetMod = isWin ? 0 : 180;
    const deltaMod = (targetMod - currentFaceMod + 360) % 360;
    const startAngle = currentFaceMod + TABLE_TILT;
    const totalSpin = 1440 + deltaMod;
    const flightDuration = 2350;
    const settleDuration = 520;
    const totalDuration = flightDuration + settleDuration;
    const t0 = performance.now();
    let impactHapticFired = false;

    resultEl.classList.remove('is-win', 'is-lose');
    resultEl.textContent = 'Монетка в воздухе…';

    const step = (now) => {
      const elapsed = now - t0;

      if (elapsed < flightDuration) {
        const t = Math.min(1, elapsed / flightDuration);
        const s = 1 - Math.pow(1 - t, 1.38);
        const u = Math.min(1, Math.max(0, s + 0.118 * Math.sin(2 * Math.PI * s)));

        const arc = 4 * u * (1 - u);
        const y = -arc * 142;
        const sc = 1 + arc * 0.22;
        const rx = startAngle + totalSpin * u;
        const ry = Math.sin(u * Math.PI) * 16;

        jumpWrap.style.transform = `translateY(${y.toFixed(2)}px) scale(${sc.toFixed(3)})`;
        coin3d.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
        shadow.style.transform = `scale(${(1 - arc * 0.56).toFixed(3)})`;
        shadow.style.opacity = (0.95 - arc * 0.65).toFixed(3);
        requestAnimationFrame(step);
      } else if (elapsed < totalDuration) {
        if (!impactHapticFired) {
          impactHapticFired = true;
          haptic('light');
        }
        const p = Math.min(1, (elapsed - flightDuration) / settleDuration);
        const decay = Math.pow(1 - p, 2);
        const bounce = Math.abs(Math.sin(p * Math.PI * 2)) * 16 * decay;
        const wobbleX = Math.sin(p * Math.PI * 3.5) * 14 * decay;
        const wobbleY = Math.cos(p * Math.PI * 2.5) * 8 * decay;
        const endAngle = targetMod + TABLE_TILT;

        jumpWrap.style.transform = `translateY(${(-bounce).toFixed(2)}px) scale(${(1 + bounce * 0.004).toFixed(3)})`;
        coin3d.style.transform = `rotateY(${wobbleY.toFixed(2)}deg) rotateX(${(endAngle + wobbleX).toFixed(2)}deg)`;
        shadow.style.transform = `scale(${(1 - bounce * 0.014).toFixed(3)})`;
        shadow.style.opacity = (0.95 - bounce * 0.015).toFixed(3);
        requestAnimationFrame(step);
      } else {
        currentFaceMod = targetMod;
        jumpWrap.style.transform = 'translateY(0px) scale(1)';
        coin3d.style.transform = `rotateY(0deg) rotateX(${currentFaceMod + TABLE_TILT}deg)`;
        shadow.style.transform = 'scale(1)';
        shadow.style.opacity = '0.95';

        const scData = getCasinoScore();
        if (isWin) {
          scData.w += 1;
          resultEl.textContent = 'Вам сегодня везёт!';
          resultEl.classList.add('is-win');
          haptic('medium');
        } else {
          scData.l += 1;
          resultEl.textContent = 'Сегодня не ваш день';
          resultEl.classList.add('is-lose');
          haptic('heavy');
        }
        localStorage.setItem('mesh_casino_score_v1', JSON.stringify(scData));
        scoreEl.innerHTML = `Везёт: <b class="win-num">${scData.w}</b> · Не везёт: <b class="lose-num">${scData.l}</b>`;

        casinoFlipping = false;
        tossBtn.disabled = false;
      }
    };

    requestAnimationFrame(step);
  };

  tossBtn.addEventListener('click', flipCoin);
  stage.addEventListener('click', flipCoin);
}

function switchMode(mode, animate = true) {
  const prevMode = activeMode;
  activeMode = mode;

  if (mode !== 'chat') stopChatPolling();
  if (mode !== 'casino') stopCasinoTimers();

  const switchEl = document.getElementById('mode-switch');
  if (switchEl) switchEl.setAttribute('data-active', mode);

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  const dayTabsEl = document.getElementById('day-tabs');
  if (dayTabsEl) dayTabsEl.hidden = (mode === 'studio' || mode === 'chat' || mode === 'music' || mode === 'casino');

  if (mode === 'casino') {
    renderCasinoTab();
  } else if (mode === 'music') {
    if (typeof window.renderMusicTab === 'function') window.renderMusicTab();
  } else if (mode === 'studio') {
    renderStudioTab();
  } else if (mode === 'chat') {
    renderChatTab();
  } else if (mode === 'schedule') {
    if (!activeWeekday) {
      const msk = getMoscowNow();
      activeWeekday = msk.weekday >= 1 && msk.weekday <= 5 ? msk.weekday : 1;
    }
    renderScheduleTabs();
    renderScheduleDay(activeWeekday);
  } else {
    renderHomeworkTabs();
    renderDay(activeDate || homeworkData.days[homeworkData.days.length - 1]?.date);
  }

  if (typeof window.updateMusicMiniPlayer === 'function') {
    window.updateMusicMiniPlayer();
  }

  if (animate && prevMode !== mode) {
    const order = ['homework', 'schedule', 'chat', 'music', 'studio', 'casino'];
    const dir = order.indexOf(mode) >= order.indexOf(prevMode) ? 'slide-from-right' : 'slide-from-left';
    animateContent(dir);
  }
}

window.getActiveMode = () => activeMode;
window.switchMode = switchMode;

async function init() {
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
  applyTheme(savedTheme);
  setupSecretXpTrigger();
  setupSecretHackerTrigger();
  setupSecretBackroomsTrigger();
  setupThemeModals();
  setupUpdatesModal();
  setupOwnerStats();
  setupAdminPanel();
  setupGlobalAlertListener();
  logSiteVisit();
  setupSwipeNavigation();
  window.addEventListener('resize', () => moveDaySlider(true));

  const themeBtn = document.getElementById('theme-toggle');
  const themeMenu = document.getElementById('theme-menu');

  themeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    haptic('light');
    themeMenu.hidden = !themeMenu.hidden;
    themeBtn.setAttribute('aria-expanded', String(!themeMenu.hidden));
  });

  document.addEventListener('click', (e) => {
    if (!themeMenu.hidden && !themeMenu.contains(e.target) && e.target !== themeBtn) {
      themeMenu.hidden = true;
      themeBtn.setAttribute('aria-expanded', 'false');
    }
  });

  const tbucksPill = document.getElementById('tbucks-pill');
  if (tbucksPill) {
    tbucksPill.addEventListener('click', () => {
      haptic('selection');
      switchMode('casino');
    });
  }

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('selection');
      switchMode(btn.dataset.mode);
    });
  });

  try {
    const [hwRes, schRes] = await Promise.all([
      fetch('./data/homework.json?t=' + Date.now()),
      fetch('./data/schedule.json?t=' + Date.now())
    ]);
    homeworkData = await hwRes.json();
    scheduleData = await schRes.json();

    const updated = homeworkData.updatedAt
      ? new Date(homeworkData.updatedAt).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
      : '';
    document.getElementById('updated-at').textContent = updated ? `Обновлено ${updated}` : '7М класс';

    const params = new URLSearchParams(window.location.search);
    activeDate = params.get('date') || homeworkData.days[homeworkData.days.length - 1]?.date;
    const tabParam = params.get('tab');
    const initialMode = (tabParam === 'schedule' || tabParam === 'chat' || tabParam === 'music' || tabParam === 'studio') ? tabParam : 'homework';
    switchMode(initialMode);
  } catch (err) {
    document.getElementById('content').innerHTML =
      '<div class="loading">Не удалось загрузить данные.</div>';
    console.error(err);
  }
}

window.addEventListener('DOMContentLoaded', init);
window.addEventListener('load', renderMath);
