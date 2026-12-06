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

const STORAGE_CDZ_KEY = 'mesh_cdz_done_v1';
const STORAGE_THEME_KEY = 'mesh_theme_v2';
const STORAGE_XP_UNLOCKED_KEY = 'mesh_xp_unlocked_v1';
const STORAGE_HACKER_UNLOCKED_KEY = 'mesh_hacker_unlocked_v1';

const THEMES = [
  { id: 'dark',    name: 'Obsidian',      swatch: 'linear-gradient(135deg, #0a84ff, #1c202c)', meta: '#07090f' },
  { id: 'light',   name: 'Frost',         swatch: 'linear-gradient(135deg, #ffffff, #cbd5e1)', meta: '#dce5f2' },
  { id: 'newyear', name: 'Новый год 🎄',  swatch: 'linear-gradient(135deg, #e11d48 45%, #15803d 100%)', meta: '#0c1713' },
  { id: 'rose',    name: 'Midnight Rose', swatch: 'linear-gradient(135deg, #ff375f, #581c87)', meta: '#120814' },
  { id: 'emerald', name: 'Emerald',       swatch: 'linear-gradient(135deg, #30d158, #0f3d2e)', meta: '#05110d' },
  { id: 'sunset',  name: 'Sunset',        swatch: 'linear-gradient(135deg, #ff9f0a, #9a3412)', meta: '#140b07' },
  { id: 'xp',      name: 'Windows XP',    swatch: 'linear-gradient(135deg, #0053ee 50%, #4eb849 50%)', meta: '#0053ee', secret: 'xp' },
  { id: 'hacker',  name: 'Hacker // 0xFF', swatch: 'linear-gradient(135deg, #00ff41, #020804)', meta: '#020804', secret: 'hacker' }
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

function isThemeUnlocked(theme) {
  if (!theme.secret) return true;
  if (theme.secret === 'xp') return isXpUnlocked();
  if (theme.secret === 'hacker') return isHackerUnlocked();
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

function applyTheme(themeId) {
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  document.documentElement.setAttribute('data-theme', theme.id);
  document.body.setAttribute('data-theme', theme.id);
  localStorage.setItem(STORAGE_THEME_KEY, theme.id);
  syncSnow(theme.id === 'newyear');
  syncMatrix(theme.id === 'hacker');

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme.meta);

  const labelEl = document.getElementById('theme-label');
  if (labelEl) labelEl.textContent = theme.name;

  const secretHintEl = document.getElementById('secret-hint-text');
  if (secretHintEl) {
    if (isXpUnlocked() && isHackerUnlocked()) {
      secretHintEl.textContent = 'все секретные темы открыты';
    } else if (isXpUnlocked()) {
      secretHintEl.textContent = 'кто ищет root-доступ — стучит в @tizuuk…';
    } else if (isHackerUnlocked()) {
      secretHintEl.textContent = 'заголовок «Дневник» всё ещё хранит секрет…';
    } else {
      secretHintEl.textContent = 'говорят, «Дневник» и @tizuuk хранят секреты…';
    }
  }

  renderThemeMenu();
}

function renderThemeMenu() {
  const menu = document.getElementById('theme-menu');
  if (!menu) return;
  const current = document.body.getAttribute('data-theme') || 'dark';
  const xpUnlocked = isXpUnlocked();
  const hackerUnlocked = isHackerUnlocked();

  const itemsHtml = THEMES
    .filter((t) => isThemeUnlocked(t))
    .map((t) => `
      <button class="theme-option ${t.id === current ? 'active' : ''}" data-theme-id="${t.id}">
        <span>${t.name}</span>
        <span class="theme-check">${t.id === current ? '✓' : ''}</span>
      </button>
    `)
    .join('');

  const hints = [];
  if (!xpUnlocked) hints.push('🔒 ??? · нажми ×5 на «Дневник»');
  if (!hackerUnlocked) hints.push('🔒 0x?? · взломай @tizuuk внизу (×7)');
  const hintHtml = hints.length
    ? `<div class="theme-secret-hint">${hints.join('<br/>')}</div>`
    : '';

  menu.innerHTML = itemsHtml + hintHtml;

  menu.querySelectorAll('.theme-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('selection');
      applyTheme(btn.dataset.themeId);
      menu.hidden = true;
      document.getElementById('theme-toggle').setAttribute('aria-expanded', 'false');
    });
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

function switchMode(mode, animate = true) {
  const prevMode = activeMode;
  activeMode = mode;

  const switchEl = document.getElementById('mode-switch');
  if (switchEl) switchEl.setAttribute('data-active', mode);

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  if (mode === 'schedule') {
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

  if (animate && prevMode !== mode) {
    animateContent(mode === 'schedule' ? 'slide-from-right' : 'slide-from-left');
  }
}

async function init() {
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || (tg && tg.colorScheme === 'light' ? 'light' : 'dark');
  applyTheme(savedTheme);
  setupSecretXpTrigger();
  setupSecretHackerTrigger();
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
    const initialMode = params.get('tab') === 'schedule' ? 'schedule' : 'homework';
    switchMode(initialMode);
  } catch (err) {
    document.getElementById('content').innerHTML =
      '<div class="loading">Не удалось загрузить данные.</div>';
    console.error(err);
  }
}

window.addEventListener('DOMContentLoaded', init);
window.addEventListener('load', renderMath);
