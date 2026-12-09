/* =====================================================================
   МЭШ Дневник — Тема «Аркада 80-х»: Игровой зал (v3.7)
   - 3 классические мини-игры: Змейка, 2048, Сапёр
   - Управление: клавиатура (стрелки/WASD/ПКМ) + свайпы и D-pad на телефоне
   - Онлайн-таблица рекордов класса через Supabase (без лишнего SQL)
   ===================================================================== */
(function () {
  const SUPABASE_REST = 'https://dvvzrjrxuhwfnfguxaax.supabase.co/rest/v1';
  const SUPABASE_KEY = 'sb_publishable_4EhqP62sw8a9mNx-3n1OPg_mOiQksZu';

  const GAMES = {
    snake: { side: 'arc_snake', roundId: 800001, title: 'Змейка', higherBetter: true, unit: 'очк.' },
    g2048: { side: 'arc_2048',  roundId: 800002, title: '2048',   higherBetter: true, unit: 'очк.' },
    mines: { side: 'arc_mine',  roundId: 800003, title: 'Сапёр',  higherBetter: false, unit: 'сек.' }
  };

  let isOpen = false;
  let activeGame = 'snake';
  let cleanupGame = null;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getPlayerNick() {
    if (typeof window.getChatNickname === 'function') {
      const n = window.getChatNickname();
      if (n && n.trim()) return n.trim().slice(0, 24);
    }
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
      if (u && u.username) return '@' + u.username;
      if (u && u.first_name) return u.first_name;
    } catch {}
    const saved = localStorage.getItem('mesh_chat_nick_v1');
    return (saved && saved.trim()) ? saved.trim().slice(0, 24) : 'Игрок';
  }

  function getBestLocal(gameKey) {
    const raw = Number(localStorage.getItem('mesh_arcade_best_' + gameKey));
    return Number.isFinite(raw) && raw > 0 ? raw : 0;
  }

  function setBestLocal(gameKey, val) {
    const cfg = GAMES[gameKey];
    const prev = getBestLocal(gameKey);
    const isBetter = prev === 0 || (cfg.higherBetter ? val > prev : val < prev);
    if (isBetter && val > 0) {
      localStorage.setItem('mesh_arcade_best_' + gameKey, String(val));
      submitOnlineScore(gameKey, val);
      return true;
    }
    return false;
  }

  // ---- Supabase Online Leaderboard (reuses casino_bets safely via side='arc_*') ----
  async function submitOnlineScore(gameKey, score) {
    const cfg = GAMES[gameKey];
    if (!cfg || !Number.isFinite(score) || score <= 0) return;
    const author = getPlayerNick();
    try {
      await fetch(`${SUPABASE_REST}/casino_bets`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          round_id: cfg.roundId,
          author,
          side: cfg.side,
          amount: Math.round(score)
        })
      });
      if (isOpen && activeGame === gameKey) {
        loadLeaderboard(gameKey);
      }
    } catch {}
  }

  async function loadLeaderboard(gameKey) {
    const cfg = GAMES[gameKey];
    const listEl = document.getElementById('arcade-lb-list');
    const titleEl = document.getElementById('arcade-lb-title');
    if (titleEl) titleEl.textContent = `Топ класса · ${cfg.title}`;
    if (!listEl) return;

    listEl.innerHTML = '<div class="arcade-lb-empty">Загрузка рекордов…</div>';
    try {
      const ord = cfg.higherBetter ? 'amount.desc' : 'amount.asc';
      const url = `${SUPABASE_REST}/casino_bets?side=eq.${encodeURIComponent(cfg.side)}&select=author,amount&order=${ord}&limit=200`;
      const res = await fetch(url, { headers: { apikey: SUPABASE_KEY } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const rows = await res.json();

      // Best score per player
      const bestMap = new Map();
      for (const r of rows) {
        const name = String(r.author || 'Игрок').trim();
        const val = Number(r.amount) || 0;
        if (val <= 0) continue;
        if (!bestMap.has(name)) {
          bestMap.set(name, val);
        } else {
          const cur = bestMap.get(name);
          if ((cfg.higherBetter && val > cur) || (!cfg.higherBetter && val < cur)) {
            bestMap.set(name, val);
          }
        }
      }

      const sorted = Array.from(bestMap.entries())
        .sort((a, b) => (cfg.higherBetter ? b[1] - a[1] : a[1] - b[1]))
        .slice(0, 10);

      if (!sorted.length) {
        listEl.innerHTML = '<div class="arcade-lb-empty">Рекордов пока нет — стань первым!</div>';
        return;
      }

      const me = getPlayerNick();
      listEl.innerHTML = sorted.map(([name, val], idx) => `
        <div class="arcade-lb-row ${name === me ? 'is-me' : ''}">
          <span class="arcade-lb-rank rank-${idx + 1}">${idx + 1}</span>
          <span class="arcade-lb-name">${esc(name)}</span>
          <span class="arcade-lb-score">${val} ${cfg.unit}</span>
        </div>
      `).join('');
    } catch {
      listEl.innerHTML = '<div class="arcade-lb-empty">Не удалось загрузить таблицу рекордов</div>';
    }
  }

  // ===================================================================
  // GAME 1: NEON SNAKE (18x18)
  // ===================================================================
  function mountSnake(stage) {
    const GRID = 18;
    let snake = [];
    let dir = { x: 1, y: 0 };
    let nextDir = { x: 1, y: 0 };
    let food = { x: 12, y: 9 };
    let score = 0;
    let running = false;
    let gameOver = false;
    let loopTimer = null;

    stage.innerHTML = `
      <div class="arc-hud-row">
        <div class="arc-stat"><span>Счёт</span><b id="arc-snake-score">0</b></div>
        <div class="arc-stat"><span>Рекорд</span><b id="arc-snake-best">${getBestLocal('snake')}</b></div>
        <button type="button" class="arcade-hud-btn arc-restart-btn" id="arc-snake-restart">Заново</button>
      </div>
      <div class="arc-canvas-wrap">
        <canvas class="arc-snake-canvas" id="arc-snake-canvas"></canvas>
        <div class="arc-overlay-msg" id="arc-snake-msg">
          <div class="arc-msg-title">NEON SNAKE</div>
          <div class="arc-msg-sub">Свайп или стрелки / WASD</div>
          <button type="button" class="arc-play-cta" id="arc-snake-start">Старт</button>
        </div>
      </div>
      <div class="arc-dpad" aria-label="Управление змейкой">
        <button type="button" class="arc-dpad-btn arc-dpad-up" data-d="up">▲</button>
        <div class="arc-dpad-mid">
          <button type="button" class="arc-dpad-btn" data-d="left">◀</button>
          <button type="button" class="arc-dpad-btn" data-d="down">▼</button>
          <button type="button" class="arc-dpad-btn" data-d="right">▶</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('arc-snake-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('arc-snake-score');
    const bestEl = document.getElementById('arc-snake-best');
    const msgEl = document.getElementById('arc-snake-msg');

    function spawnFood() {
      const free = [];
      for (let y = 0; y < GRID; y++) {
        for (let x = 0; x < GRID; x++) {
          if (!snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
        }
      }
      if (free.length) food = free[Math.floor(Math.random() * free.length)];
    }

    function resetGame(autoStart = true) {
      snake = [{ x: 6, y: 9 }, { x: 5, y: 9 }, { x: 4, y: 9 }];
      dir = { x: 1, y: 0 };
      nextDir = { x: 1, y: 0 };
      score = 0;
      gameOver = false;
      running = autoStart;
      scoreEl.textContent = '0';
      spawnFood();
      msgEl.hidden = autoStart;
      if (loopTimer) clearInterval(loopTimer);
      if (autoStart) {
        loopTimer = setInterval(step, 128);
      }
      draw();
    }

    function setDirection(nx, ny) {
      if (!running && !gameOver) {
        resetGame(true);
      }
      if (nx === -dir.x && ny === -dir.y) return;
      nextDir = { x: nx, y: ny };
    }

    function step() {
      if (!running) return;
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      const hitWall = head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID;
      const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);
      if (hitWall || hitSelf) {
        running = false;
        gameOver = true;
        clearInterval(loopTimer);
        if (window.haptic) window.haptic('heavy');
        const isNewBest = setBestLocal('snake', score);
        bestEl.textContent = String(getBestLocal('snake'));
        msgEl.innerHTML = `
          <div class="arc-msg-title">${isNewBest ? 'НОВЫЙ РЕКОРД!' : 'GAME OVER'}</div>
          <div class="arc-msg-sub">Счёт: ${score}</div>
          <button type="button" class="arc-play-cta" id="arc-snake-retry">Ещё раз</button>
        `;
        msgEl.hidden = false;
        document.getElementById('arc-snake-retry')?.addEventListener('click', () => resetGame(true));
        draw();
        return;
      }

      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreEl.textContent = String(score);
        if (window.haptic) window.haptic('light');
        if (score > getBestLocal('snake')) bestEl.textContent = String(score);
        spawnFood();
      } else {
        snake.pop();
      }
      draw();
    }

    function draw() {
      const size = Math.min(340, Math.max(240, canvas.parentElement.clientWidth || 300));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = size + 'px';
      canvas.style.height = size + 'px';
      if (canvas.width !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cell = size / GRID;

      // Dark arcade grid
      ctx.fillStyle = '#090414';
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 1; i < GRID; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, size);
        ctx.moveTo(0, i * cell); ctx.lineTo(size, i * cell);
        ctx.stroke();
      }

      // Glowing magenta apple
      const fx = food.x * cell + cell / 2;
      const fy = food.y * cell + cell / 2;
      ctx.save();
      ctx.shadowColor = '#ff2e97';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ff2e97';
      ctx.beginPath();
      ctx.arc(fx, fy, cell * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Glowing cyan snake
      snake.forEach((seg, idx) => {
        const pad = idx === 0 ? 1.5 : 2.5;
        const x = seg.x * cell + pad;
        const y = seg.y * cell + pad;
        const w = cell - pad * 2;
        ctx.save();
        ctx.fillStyle = idx === 0 ? '#7df9ff' : '#00e5ff';
        ctx.globalAlpha = Math.max(0.45, 1 - idx * 0.022);
        if (idx === 0) {
          ctx.shadowColor = '#00f0ff';
          ctx.shadowBlur = 12;
        }
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, w, w, idx === 0 ? 5 : 4);
        else ctx.rect(x, y, w, w);
        ctx.fill();
        ctx.restore();
      });
    }

    const onKey = (e) => {
      if (!isOpen || activeGame !== 'snake') return;
      const k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w') { e.preventDefault(); setDirection(0, -1); }
      else if (k === 'arrowdown' || k === 's') { e.preventDefault(); setDirection(0, 1); }
      else if (k === 'arrowleft' || k === 'a') { e.preventDefault(); setDirection(-1, 0); }
      else if (k === 'arrowright' || k === 'd') { e.preventDefault(); setDirection(1, 0); }
    };

    let touchStart = null;
    const onTouchStart = (e) => {
      if (!e.touches.length) return;
      touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    const onTouchEnd = (e) => {
      if (!touchStart || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStart.x;
      const dy = e.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.hypot(dx, dy) < 18) return;
      if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? 1 : -1, 0);
      else setDirection(0, dy > 0 ? 1 : -1);
    };

    document.addEventListener('keydown', onKey);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    stage.querySelectorAll('.arc-dpad-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        const d = btn.dataset.d;
        if (d === 'up') setDirection(0, -1);
        else if (d === 'down') setDirection(0, 1);
        else if (d === 'left') setDirection(-1, 0);
        else if (d === 'right') setDirection(1, 0);
      });
    });

    document.getElementById('arc-snake-start')?.addEventListener('click', () => resetGame(true));
    document.getElementById('arc-snake-restart')?.addEventListener('click', () => resetGame(true));

    resetGame(false);

    return () => {
      if (loopTimer) clearInterval(loopTimer);
      document.removeEventListener('keydown', onKey);
    };
  }

  // ===================================================================
  // GAME 2: NEON 2048 (4x4)
  // ===================================================================
  function mount2048(stage) {
    let board = [];
    let score = 0;
    let ended = false;

    stage.innerHTML = `
      <div class="arc-hud-row">
        <div class="arc-stat"><span>Счёт</span><b id="arc-2048-score">0</b></div>
        <div class="arc-stat"><span>Рекорд</span><b id="arc-2048-best">${getBestLocal('g2048')}</b></div>
        <button type="button" class="arcade-hud-btn arc-restart-btn" id="arc-2048-restart">Заново</button>
      </div>
      <div class="arc-2048-wrap" id="arc-2048-wrap">
        <div class="arc-2048-grid" id="arc-2048-grid"></div>
        <div class="arc-overlay-msg" id="arc-2048-msg" hidden></div>
      </div>
      <div class="arc-hint">Свайпай по полю или жми стрелки / WASD</div>
    `;

    const gridEl = document.getElementById('arc-2048-grid');
    const scoreEl = document.getElementById('arc-2048-score');
    const bestEl = document.getElementById('arc-2048-best');
    const msgEl = document.getElementById('arc-2048-msg');
    const wrapEl = document.getElementById('arc-2048-wrap');

    function addTile() {
      const empty = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (board[r][c] === 0) empty.push([r, c]);
        }
      }
      if (!empty.length) return;
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      board[r][c] = Math.random() < 0.9 ? 2 : 4;
    }

    function slideLine(line) {
      const nums = line.filter((v) => v !== 0);
      const out = [];
      let gained = 0;
      for (let i = 0; i < nums.length; i++) {
        if (nums[i] === nums[i + 1]) {
          const merged = nums[i] * 2;
          out.push(merged);
          gained += merged;
          i++;
        } else {
          out.push(nums[i]);
        }
      }
      while (out.length < 4) out.push(0);
      return { out, gained };
    }

    function canMove() {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (board[r][c] === 0) return true;
          if (c < 3 && board[r][c] === board[r][c + 1]) return true;
          if (r < 3 && board[r][c] === board[r + 1][c]) return true;
        }
      }
      return false;
    }

    function move(dir) {
      if (ended) return;
      const before = JSON.stringify(board);
      let gainedTotal = 0;

      if (dir === 'left' || dir === 'right') {
        for (let r = 0; r < 4; r++) {
          const row = dir === 'right' ? [...board[r]].reverse() : [...board[r]];
          const { out, gained } = slideLine(row);
          board[r] = dir === 'right' ? out.reverse() : out;
          gainedTotal += gained;
        }
      } else {
        for (let c = 0; c < 4; c++) {
          let col = [board[0][c], board[1][c], board[2][c], board[3][c]];
          if (dir === 'down') col.reverse();
          const { out, gained } = slideLine(col);
          if (dir === 'down') out.reverse();
          for (let r = 0; r < 4; r++) board[r][c] = out[r];
          gainedTotal += gained;
        }
      }

      if (JSON.stringify(board) === before) return;
      score += gainedTotal;
      if (gainedTotal > 0 && window.haptic) window.haptic('light');
      addTile();
      renderBoard();

      if (!canMove()) {
        ended = true;
        const isNewBest = setBestLocal('g2048', score);
        bestEl.textContent = String(getBestLocal('g2048'));
        msgEl.innerHTML = `
          <div class="arc-msg-title">${isNewBest ? 'НОВЫЙ РЕКОРД!' : 'ХОДОВ НЕТ'}</div>
          <div class="arc-msg-sub">Счёт: ${score}</div>
          <button type="button" class="arc-play-cta" id="arc-2048-retry">Ещё раз</button>
        `;
        msgEl.hidden = false;
        document.getElementById('arc-2048-retry')?.addEventListener('click', reset);
      } else if (score > getBestLocal('g2048')) {
        bestEl.textContent = String(score);
      }
    }

    function renderBoard() {
      scoreEl.textContent = String(score);
      gridEl.innerHTML = board.flat().map((v) => `
        <div class="arc-tile tile-${v > 2048 ? 'super' : v}">${v || ''}</div>
      `).join('');
    }

    function reset() {
      if (score > 0) setBestLocal('g2048', score);
      board = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
      score = 0;
      ended = false;
      msgEl.hidden = true;
      bestEl.textContent = String(getBestLocal('g2048'));
      addTile();
      addTile();
      renderBoard();
    }

    const onKey = (e) => {
      if (!isOpen || activeGame !== 'g2048') return;
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') { e.preventDefault(); move('left'); }
      else if (k === 'arrowright' || k === 'd') { e.preventDefault(); move('right'); }
      else if (k === 'arrowup' || k === 'w') { e.preventDefault(); move('up'); }
      else if (k === 'arrowdown' || k === 's') { e.preventDefault(); move('down'); }
    };

    let tStart = null;
    const onTStart = (e) => {
      if (!e.touches.length) return;
      tStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    const onTEnd = (e) => {
      if (!tStart || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - tStart.x;
      const dy = e.changedTouches[0].clientY - tStart.y;
      tStart = null;
      if (Math.hypot(dx, dy) < 22) return;
      if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
      else move(dy > 0 ? 'down' : 'up');
    };

    document.addEventListener('keydown', onKey);
    wrapEl.addEventListener('touchstart', onTStart, { passive: true });
    wrapEl.addEventListener('touchend', onTEnd, { passive: true });
    document.getElementById('arc-2048-restart')?.addEventListener('click', reset);

    reset();

    return () => {
      if (score > 0) setBestLocal('g2048', score);
      document.removeEventListener('keydown', onKey);
    };
  }

  // ===================================================================
  // GAME 3: NEON MINESWEEPER (9x9, 10 mines)
  // ===================================================================
  function mountMines(stage) {
    const ROWS = 9, COLS = 9, MINES = 10;
    let cells = [];
    let firstClick = true;
    let flagMode = false;
    let finished = false;
    let startTime = 0;
    let elapsed = 0;
    let timerId = null;

    stage.innerHTML = `
      <div class="arc-hud-row">
        <div class="arc-stat"><span>Мины</span><b id="arc-mine-left">${MINES}</b></div>
        <div class="arc-stat"><span>Время</span><b id="arc-mine-time">0с</b></div>
        <button type="button" class="arcade-hud-btn arc-flag-toggle" id="arc-mine-mode">Режим: Открыть</button>
        <button type="button" class="arcade-hud-btn arc-restart-btn" id="arc-mine-restart">Заново</button>
      </div>
      <div class="arc-mine-wrap">
        <div class="arc-mine-grid" id="arc-mine-grid"></div>
        <div class="arc-overlay-msg" id="arc-mine-msg" hidden></div>
      </div>
      <div class="arc-hint">Первый клик всегда безопасен · ПКМ ставит флаг</div>
    `;

    const gridEl = document.getElementById('arc-mine-grid');
    const leftEl = document.getElementById('arc-mine-left');
    const timeEl = document.getElementById('arc-mine-time');
    const modeBtn = document.getElementById('arc-mine-mode');
    const msgEl = document.getElementById('arc-mine-msg');

    function neighbors(r, c) {
      const res = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) res.push([nr, nc]);
        }
      }
      return res;
    }

    function placeMines(safeR, safeC) {
      const candidates = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1) continue;
          candidates.push([r, c]);
        }
      }
      for (let i = candidates.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
      }
      candidates.slice(0, MINES).forEach(([r, c]) => { cells[r][c].mine = true; });
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          cells[r][c].count = neighbors(r, c).filter(([nr, nc]) => cells[nr][nc].mine).length;
        }
      }
    }

    function reveal(r, c) {
      const cell = cells[r][c];
      if (cell.open || cell.flag) return;
      cell.open = true;
      if (cell.count === 0 && !cell.mine) {
        neighbors(r, c).forEach(([nr, nc]) => reveal(nr, nc));
      }
    }

    function checkWin() {
      let opened = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (cells[r][c].open && !cells[r][c].mine) opened++;
        }
      }
      if (opened === ROWS * COLS - MINES) {
        finished = true;
        clearInterval(timerId);
        const sec = Math.max(1, Math.round((Date.now() - startTime) / 1000));
        elapsed = sec;
        timeEl.textContent = sec + 'с';
        if (window.haptic) window.haptic('heavy');
        const isBest = setBestLocal('mines', sec);
        msgEl.innerHTML = `
          <div class="arc-msg-title">${isBest ? 'РЕКОРД ВРЕМЕНИ!' : 'ПОБЕДА!'}</div>
          <div class="arc-msg-sub">Время: ${sec} сек.</div>
          <button type="button" class="arc-play-cta" id="arc-mine-retry">Ещё раз</button>
        `;
        msgEl.hidden = false;
        document.getElementById('arc-mine-retry')?.addEventListener('click', reset);
      }
    }

    function handleCell(r, c, forceFlag = false) {
      if (finished) return;
      const cell = cells[r][c];
      if (cell.open) return;

      if (flagMode || forceFlag) {
        cell.flag = !cell.flag;
        if (window.haptic) window.haptic('selection');
        render();
        return;
      }

      if (cell.flag) return;

      if (firstClick) {
        firstClick = false;
        placeMines(r, c);
        startTime = Date.now();
        timerId = setInterval(() => {
          elapsed = Math.floor((Date.now() - startTime) / 1000);
          timeEl.textContent = elapsed + 'с';
        }, 500);
      }

      if (cell.mine) {
        finished = true;
        clearInterval(timerId);
        cells.flat().forEach((x) => { if (x.mine) x.open = true; });
        if (window.haptic) window.haptic('heavy');
        render();
        msgEl.innerHTML = `
          <div class="arc-msg-title">БУМ! МИНА</div>
          <div class="arc-msg-sub">Попробуй ещё раз</div>
          <button type="button" class="arc-play-cta" id="arc-mine-retry">Заново</button>
        `;
        msgEl.hidden = false;
        document.getElementById('arc-mine-retry')?.addEventListener('click', reset);
        return;
      }

      if (window.haptic) window.haptic('light');
      reveal(r, c);
      render();
      checkWin();
    }

    function render() {
      const flags = cells.flat().filter((x) => x.flag).length;
      leftEl.textContent = String(Math.max(0, MINES - flags));
      gridEl.innerHTML = cells.map((row, r) => row.map((cell, c) => {
        let cls = 'arc-mine-cell';
        let txt = '';
        if (cell.open) {
          cls += ' is-open';
          if (cell.mine) { cls += ' is-mine'; txt = '✕'; }
          else if (cell.count > 0) { cls += ' n-' + cell.count; txt = String(cell.count); }
        } else if (cell.flag) {
          cls += ' is-flag';
          txt = '⚑';
        }
        return `<button type="button" class="${cls}" data-r="${r}" data-c="${c}">${txt}</button>`;
      }).join('')).join('');

      gridEl.querySelectorAll('.arc-mine-cell').forEach((btn) => {
        const r = Number(btn.dataset.r), c = Number(btn.dataset.c);
        btn.addEventListener('click', () => handleCell(r, c, false));
        btn.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          handleCell(r, c, true);
        });
      });
    }

    function reset() {
      if (timerId) clearInterval(timerId);
      cells = Array.from({ length: ROWS }, () =>
        Array.from({ length: COLS }, () => ({ mine: false, open: false, flag: false, count: 0 }))
      );
      firstClick = true;
      finished = false;
      elapsed = 0;
      timeEl.textContent = '0с';
      msgEl.hidden = true;
      render();
    }

    modeBtn.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      flagMode = !flagMode;
      modeBtn.classList.toggle('active', flagMode);
      modeBtn.textContent = flagMode ? 'Режим: Флаг ⚑' : 'Режим: Открыть';
    });

    document.getElementById('arc-mine-restart')?.addEventListener('click', reset);

    reset();
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }

  // ---- Hall Navigation ----
  function switchGame(gameKey) {
    if (cleanupGame) {
      try { cleanupGame(); } catch {}
      cleanupGame = null;
    }
    activeGame = gameKey;
    document.querySelectorAll('.arcade-tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.game === gameKey);
    });
    const stage = document.getElementById('arcade-stage');
    if (!stage) return;

    if (gameKey === 'snake') cleanupGame = mountSnake(stage);
    else if (gameKey === 'g2048') cleanupGame = mount2048(stage);
    else if (gameKey === 'mines') cleanupGame = mountMines(stage);

    loadLeaderboard(gameKey);
  }

  function openArcade() {
    const ov = document.getElementById('arcade-overlay');
    if (!ov) return;
    isOpen = true;
    ov.hidden = false;
    document.body.style.overflow = 'hidden';
    const nickEl = document.getElementById('arcade-nick-badge');
    if (nickEl) nickEl.textContent = getPlayerNick();
    switchGame(activeGame);
  }

  function closeArcade() {
    const ov = document.getElementById('arcade-overlay');
    if (!ov) return;
    isOpen = false;
    ov.hidden = true;
    document.body.style.overflow = '';
    if (cleanupGame) {
      try { cleanupGame(); } catch {}
      cleanupGame = null;
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('open-arcade-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('medium');
      openArcade();
    });
    document.getElementById('arcade-back-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      closeArcade();
    });
    document.getElementById('arcade-lb-refresh')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      loadLeaderboard(activeGame);
    });
    document.querySelectorAll('.arcade-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        switchGame(btn.dataset.game);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeArcade();
    });
  });
})();
