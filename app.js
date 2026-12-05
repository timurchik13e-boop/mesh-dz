const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

try {
  if (tg) {
    tg.ready();
    tg.expand();
    if (tg.colorScheme === 'light') {
      document.body.classList.add('light');
    }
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
const STORAGE_THEME_KEY = 'mesh_theme_v1';

let homeworkData = null;
let activeDate = null;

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
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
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
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
  if (savedTheme === 'light') document.body.classList.add('light');

  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const syncThemeIcon = () => {
    const isLight = document.body.classList.contains('light');
    themeIcon.textContent = isLight ? '☾' : '☀';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isLight ? '#eef2f9' : '#07090f');
  };
  syncThemeIcon();

  themeBtn.addEventListener('click', () => {
    haptic('light');
    document.body.classList.toggle('light');
    localStorage.setItem(STORAGE_THEME_KEY, document.body.classList.contains('light') ? 'light' : 'dark');
    syncThemeIcon();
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
