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

const THEMES = [
  { id: 'dark',    name: 'Obsidian',      swatch: 'linear-gradient(135deg, #0a84ff, #1c202c)', meta: '#07090f' },
  { id: 'light',   name: 'Frost',         swatch: 'linear-gradient(135deg, #ffffff, #cbd5e1)', meta: '#eef2f9' },
  { id: 'rose',    name: 'Midnight Rose', swatch: 'linear-gradient(135deg, #ff375f, #581c87)', meta: '#120814' },
  { id: 'emerald', name: 'Emerald',       swatch: 'linear-gradient(135deg, #30d158, #0f3d2e)', meta: '#05110d' },
  { id: 'sunset',  name: 'Sunset',        swatch: 'linear-gradient(135deg, #ff9f0a, #9a3412)', meta: '#140b07' },
  { id: 'xp',      name: 'Windows XP',    swatch: 'linear-gradient(135deg, #0053ee 50%, #4eb849 50%)', meta: '#0053ee', secret: true }
];

let homeworkData = null;
let activeDate = null;

function isXpUnlocked() {
  return localStorage.getItem(STORAGE_XP_UNLOCKED_KEY) === '1';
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

function applyTheme(themeId) {
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  document.body.setAttribute('data-theme', theme.id);
  localStorage.setItem(STORAGE_THEME_KEY, theme.id);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme.meta);

  const dotEl = document.getElementById('theme-dot');
  if (dotEl) dotEl.style.background = theme.swatch;

  const labelEl = document.getElementById('theme-label');
  if (labelEl) labelEl.textContent = theme.name;

  const secretHintEl = document.getElementById('secret-hint-text');
  if (secretHintEl && isXpUnlocked()) {
    secretHintEl.textContent = 'секретная тема Windows XP открыта';
  }

  renderThemeMenu();
}

function renderThemeMenu() {
  const menu = document.getElementById('theme-menu');
  if (!menu) return;
  const current = document.body.getAttribute('data-theme') || 'dark';
  const xpUnlocked = isXpUnlocked();

  const itemsHtml = THEMES
    .filter((t) => !t.secret || xpUnlocked)
    .map((t) => `
      <button class="theme-option ${t.id === current ? 'active' : ''}" data-theme-id="${t.id}">
        <span class="theme-option-left">
          <span class="theme-swatch" style="background:${t.swatch}"></span>
          <span>${t.name}</span>
        </span>
        <span class="theme-check">${t.id === current ? '✓' : ''}</span>
      </button>
    `)
    .join('');

  const hintHtml = xpUnlocked
    ? ''
    : '<div class="theme-secret-hint">🔒 ??? · нажми ×5 на «Дневник»</div>';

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

  for (const subj of day.subjects) {
    html += `
      <article class="card">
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

async function init() {
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || (tg && tg.colorScheme === 'light' ? 'light' : 'dark');
  applyTheme(savedTheme);
  setupSecretXpTrigger();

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

  try {
    const res = await fetch('./data/homework.json?t=' + Date.now());
    homeworkData = await res.json();

    const updated = homeworkData.updatedAt
      ? new Date(homeworkData.updatedAt).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
      : '';
    document.getElementById('updated-at').textContent = updated ? `Обновлено ${updated}` : '7М класс';

    const tabsEl = document.getElementById('day-tabs');
    tabsEl.innerHTML = homeworkData.days
      .map((d) => `<button class="day-tab" data-date="${escapeHtml(d.date)}">${escapeHtml(d.shortLabel || d.label)}</button>`)
      .join('');

    tabsEl.querySelectorAll('.day-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('selection');
        renderDay(btn.dataset.date);
      });
    });

    const params = new URLSearchParams(window.location.search);
    const initialDate = params.get('date') || homeworkData.days[homeworkData.days.length - 1]?.date;
    renderDay(initialDate);
  } catch (err) {
    document.getElementById('content').innerHTML =
      '<div class="loading">Не удалось загрузить homework.json.</div>';
    console.error(err);
  }
}

window.addEventListener('DOMContentLoaded', init);
window.addEventListener('load', renderMath);
