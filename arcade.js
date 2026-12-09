/* =====================================================================
   МЭШ Дневник — Тема «Аркада 80-х»: Игровой зал (v3.8)
   - 3 неоновые мини-игры: Змейка, плавный 2048 с GPU-анимацией, Неоновый Тетрис
   - Управление: клавиатура (стрелки/WASD/Space) + свайпы и кнопки на телефоне
   - Онлайн-таблица рекордов класса через Supabase (без лишнего SQL)
   ===================================================================== */
(function () {
  const SUPABASE_REST = 'https://dvvzrjrxuhwfnfguxaax.supabase.co/rest/v1';
  const SUPABASE_KEY = 'sb_publishable_4EhqP62sw8a9mNx-3n1OPg_mOiQksZu';

  const GAMES = {
    snake:  { side: 'arc_snake',  roundId: 800001, title: 'Змейка', higherBetter: true, unit: 'очк.' },
    g2048:  { side: 'arc_2048',   roundId: 800002, title: '2048',   higherBetter: true, unit: 'очк.' },
    tetris: { side: 'arc_tetris', roundId: 800004, title: 'Тетрис', higherBetter: true, unit: 'очк.' }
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

  // ---- Supabase Online Leaderboard ----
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
      if (autoStart) loopTimer = setInterval(step, 128);
      draw();
    }

    function setDirection(nx, ny) {
      if (!running && !gameOver) resetGame(true);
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

      snake.forEach((seg, idx) => {
        const pad = idx === 0 ? 1.5 : 2.5;
        const x = seg.x * cell + pad;
        const y = seg.y * cell + pad;
        const w = cell - pad * 2;
        ctx.save();
        ctx.fillStyle = idx === 0 ? '#7df9ff' : '#00e5ff';
        ctx.globalAlpha = Math.max(0.45, 1 - idx * 0.022);
        if (idx === 0) { ctx.shadowColor = '#00f0ff'; ctx.shadowBlur = 12; }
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
    canvas.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    canvas.addEventListener('touchend', (e) => {
      if (!touchStart || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStart.x;
      const dy = e.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.hypot(dx, dy) < 18) return;
      if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? 1 : -1, 0);
      else setDirection(0, dy > 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener('keydown', onKey);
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
  // GAME 2: SILKY-SMOOTH ANIMATED NEON 2048 (Real GPU Sliding Motion)
  // ===================================================================
  function mount2048(stage) {
    let tiles = []; // { id, val, r, c, isNew, isMerged }
    let nextTileId = 1;
    let score = 0;
    let ended = false;
    let animating = false;
    let domMap = new Map(); // id -> DOM element

    stage.innerHTML = `
      <div class="arc-hud-row">
        <div class="arc-stat arc-stat-rel">
          <span>Счёт</span>
          <b id="arc-2048-score">0</b>
          <span class="arc-score-pop-host" id="arc-2048-pop"></span>
        </div>
        <div class="arc-stat"><span>Рекорд</span><b id="arc-2048-best">${getBestLocal('g2048')}</b></div>
        <button type="button" class="arcade-hud-btn arc-restart-btn" id="arc-2048-restart">Заново</button>
      </div>
      <div class="arc-2048-wrap" id="arc-2048-wrap">
        <div class="arc-2048-board" id="arc-2048-board">
          <div class="arc-2048-bg">
            ${'<div class="arc-2048-cell"></div>'.repeat(16)}
          </div>
          <div class="arc-2048-tiles" id="arc-2048-tiles"></div>
        </div>
        <div class="arc-overlay-msg" id="arc-2048-msg" hidden></div>
      </div>
      <div class="arc-hint">Свайпай по полю или жми стрелки / WASD</div>
    `;

    const tilesLayer = document.getElementById('arc-2048-tiles');
    const scoreEl = document.getElementById('arc-2048-score');
    const bestEl = document.getElementById('arc-2048-best');
    const popHost = document.getElementById('arc-2048-pop');
    const msgEl = document.getElementById('arc-2048-msg');
    const wrapEl = document.getElementById('arc-2048-wrap');

    function tileTransform(r, c) {
      // Each cell is 25% of inner layer minus gaps; CSS vars handle exact pixel-perfect alignment
      return `translate3d(calc(${c} * (100% + 8px)), calc(${r} * (100% + 8px)), 0)`;
    }

    function createTileDom(t) {
      const el = document.createElement('div');
      el.className = 'arc-tile-slot';
      el.style.transform = tileTransform(t.r, t.c);
      const inner = document.createElement('div');
      inner.className = `arc-tile-inner tile-${t.val > 2048 ? 'super' : t.val}` + (t.isNew ? ' anim-spawn' : t.isMerged ? ' anim-merge' : '');
      inner.textContent = String(t.val);
      el.appendChild(inner);
      tilesLayer.appendChild(el);
      domMap.set(t.id, el);
      return el;
    }

    function showScoreGain(gained) {
      if (!gained || !popHost) return;
      const sp = document.createElement('span');
      sp.className = 'arc-score-gain';
      sp.textContent = '+' + gained;
      popHost.appendChild(sp);
      setTimeout(() => sp.remove(), 650);
    }

    function spawnTile() {
      const occupied = new Set(tiles.map((t) => `${t.r},${t.c}`));
      const empty = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (!occupied.has(`${r},${c}`)) empty.push([r, c]);
        }
      }
      if (!empty.length) return null;
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      const t = { id: nextTileId++, val: Math.random() < 0.9 ? 2 : 4, r, c, isNew: true, isMerged: false };
      tiles.push(t);
      createTileDom(t);
      return t;
    }

    function canMove() {
      if (tiles.length < 16) return true;
      const grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
      tiles.forEach((t) => { grid[t.r][t.c] = t.val; });
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
          if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
        }
      }
      return false;
    }

    function move(dir) {
      if (ended || animating) return;

      // Build 4x4 grid of tile objects
      const grid = Array.from({ length: 4 }, () => [null, null, null, null]);
      tiles.forEach((t) => { grid[t.r][t.c] = t; });

      let moved = false;
      let gainedTotal = 0;
      const survivors = [];
      const toRemoveAfterSlide = [];
      const newlyMerged = [];

      const processLine = (coords) => {
        const lineTiles = coords.map(([r, c]) => grid[r][c]).filter(Boolean);
        let targetIdx = 0;
        for (let i = 0; i < lineTiles.length; i++) {
          const cur = lineTiles[i];
          const [tr, tc] = coords[targetIdx];
          if (i + 1 < lineTiles.length && lineTiles[i + 1].val === cur.val) {
            const nxt = lineTiles[i + 1];
            if (cur.r !== tr || cur.c !== tc || nxt.r !== tr || nxt.c !== tc) moved = true;
            // Slide both into (tr, tc), then replace with merged tile
            cur.r = tr; cur.c = tc;
            nxt.r = tr; nxt.c = tc;
            toRemoveAfterSlide.push(cur, nxt);
            const mergedVal = cur.val * 2;
            gainedTotal += mergedVal;
            const mTile = { id: nextTileId++, val: mergedVal, r: tr, c: tc, isNew: false, isMerged: true };
            newlyMerged.push(mTile);
            survivors.push(mTile);
            moved = true;
            i++;
          } else {
            if (cur.r !== tr || cur.c !== tc) moved = true;
            cur.r = tr; cur.c = tc;
            cur.isNew = false; cur.isMerged = false;
            survivors.push(cur);
          }
          targetIdx++;
        }
      };

      for (let i = 0; i < 4; i++) {
        if (dir === 'left')  processLine([[i, 0], [i, 1], [i, 2], [i, 3]]);
        if (dir === 'right') processLine([[i, 3], [i, 2], [i, 1], [i, 0]]);
        if (dir === 'up')    processLine([[0, i], [1, i], [2, i], [3, i]]);
        if (dir === 'down')  processLine([[3, i], [2, i], [1, i], [0, i]]);
      }

      if (!moved) return;
      animating = true;

      // 1. Trigger smooth GPU slide on all existing DOM tiles (including ones about to merge)
      const allSliding = [...survivors.filter((t) => !t.isMerged), ...toRemoveAfterSlide];
      allSliding.forEach((t) => {
        const el = domMap.get(t.id);
        if (el) el.style.transform = tileTransform(t.r, t.c);
      });

      score += gainedTotal;
      scoreEl.textContent = String(score);
      if (gainedTotal > 0) {
        showScoreGain(gainedTotal);
        if (window.haptic) window.haptic('light');
      }
      if (score > getBestLocal('g2048')) bestEl.textContent = String(score);

      // 2. After 125ms glide, remove consumed tiles, pop merged tiles, and spawn new tile!
      setTimeout(() => {
        toRemoveAfterSlide.forEach((t) => {
          const el = domMap.get(t.id);
          if (el) el.remove();
          domMap.delete(t.id);
        });
        newlyMerged.forEach((m) => createTileDom(m));
        tiles = survivors;
        spawnTile();
        animating = false;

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
        }
      }, 125);
    }

    function reset() {
      if (score > 0) setBestLocal('g2048', score);
      tiles = [];
      domMap.clear();
      tilesLayer.innerHTML = '';
      score = 0;
      ended = false;
      animating = false;
      scoreEl.textContent = '0';
      bestEl.textContent = String(getBestLocal('g2048'));
      msgEl.hidden = true;
      spawnTile();
      spawnTile();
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
    wrapEl.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      tStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    wrapEl.addEventListener('touchend', (e) => {
      if (!tStart || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - tStart.x;
      const dy = e.changedTouches[0].clientY - tStart.y;
      tStart = null;
      if (Math.hypot(dx, dy) < 20) return;
      if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
      else move(dy > 0 ? 'down' : 'up');
    }, { passive: true });

    document.addEventListener('keydown', onKey);
    document.getElementById('arc-2048-restart')?.addEventListener('click', reset);

    reset();

    return () => {
      if (score > 0) setBestLocal('g2048', score);
      document.removeEventListener('keydown', onKey);
    };
  }

  // ===================================================================
  // GAME 3: NEON TETRIS (10x20 with Ghost Piece, Next Preview & Levels)
  // ===================================================================
  function mountTetris(stage) {
    const COLS = 10, ROWS = 20;
    const SHAPES = [
      { m: [[1, 1, 1, 1]], color: '#00f0ff' },                 // I - Cyan
      { m: [[1, 1], [1, 1]], color: '#fde047' },               // O - Gold
      { m: [[0, 1, 0], [1, 1, 1]], color: '#c084fc' },         // T - Purple
      { m: [[0, 1, 1], [1, 1, 0]], color: '#34d399' },         // S - Emerald
      { m: [[1, 1, 0], [0, 1, 1]], color: '#ff2e97' },         // Z - Magenta
      { m: [[1, 0, 0], [1, 1, 1]], color: '#38bdf8' },         // J - Sky
      { m: [[0, 0, 1], [1, 1, 1]], color: '#fb923c' }          // L - Orange
    ];

    let board = [];
    let current = null;
    let nextPiece = null;
    let score = 0;
    let lines = 0;
    let level = 1;
    let running = false;
    let gameOver = false;
    let rafId = 0;
    let lastDrop = 0;
    let flashRows = [];
    let flashUntil = 0;

    stage.innerHTML = `
      <div class="arc-hud-row">
        <div class="arc-stat"><span>Счёт</span><b id="arc-tet-score">0</b></div>
        <div class="arc-stat"><span>Линии</span><b id="arc-tet-lines">0</b></div>
        <div class="arc-stat"><span>Ур.</span><b id="arc-tet-lvl">1</b></div>
        <button type="button" class="arcade-hud-btn arc-restart-btn" id="arc-tet-restart">Заново</button>
      </div>
      <div class="arc-tetris-layout">
        <div class="arc-tetris-wrap">
          <canvas class="arc-tetris-canvas" id="arc-tetris-canvas"></canvas>
          <div class="arc-overlay-msg" id="arc-tet-msg">
            <div class="arc-msg-title">NEON TETRIS</div>
            <div class="arc-msg-sub">Стрелки / WASD / Space<br/>или кнопки ниже</div>
            <button type="button" class="arc-play-cta" id="arc-tet-start">Старт</button>
          </div>
        </div>
        <div class="arc-tetris-side">
          <div class="arc-next-box">
            <span>Далее</span>
            <canvas id="arc-tet-next" width="68" height="52"></canvas>
          </div>
          <div class="arc-next-box">
            <span>Рекорд</span>
            <b id="arc-tet-best">${getBestLocal('tetris')}</b>
          </div>
        </div>
      </div>
      <div class="arc-tet-controls">
        <button type="button" class="arc-dpad-btn" id="tet-left" aria-label="Влево">◀</button>
        <button type="button" class="arc-dpad-btn arc-tet-rot" id="tet-rot" aria-label="Повернуть">↻</button>
        <button type="button" class="arc-dpad-btn" id="tet-right" aria-label="Вправо">▶</button>
        <button type="button" class="arc-dpad-btn" id="tet-down" aria-label="Вниз">▼</button>
        <button type="button" class="arc-dpad-btn arc-tet-drop" id="tet-drop" aria-label="Сбросить">⤓</button>
      </div>
    `;

    const canvas = document.getElementById('arc-tetris-canvas');
    const ctx = canvas.getContext('2d');
    const nextCanvas = document.getElementById('arc-tet-next');
    const nextCtx = nextCanvas.getContext('2d');
    const scoreEl = document.getElementById('arc-tet-score');
    const linesEl = document.getElementById('arc-tet-lines');
    const lvlEl = document.getElementById('arc-tet-lvl');
    const bestEl = document.getElementById('arc-tet-best');
    const msgEl = document.getElementById('arc-tet-msg');

    function randPiece() {
      const s = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      return {
        m: s.m.map((r) => [...r]),
        color: s.color,
        x: Math.floor((COLS - s.m[0].length) / 2),
        y: 0
      };
    }

    function collide(piece, dx = 0, dy = 0, mat = piece.m) {
      for (let r = 0; r < mat.length; r++) {
        for (let c = 0; c < mat[r].length; c++) {
          if (!mat[r][c]) continue;
          const nx = piece.x + c + dx;
          const ny = piece.y + r + dy;
          if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
          if (ny >= 0 && board[ny][nx]) return true;
        }
      }
      return false;
    }

    function rotateMat(m) {
      const rows = m.length, cols = m[0].length;
      const out = Array.from({ length: cols }, () => Array(rows).fill(0));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) out[c][rows - 1 - r] = m[r][c];
      }
      return out;
    }

    function tryRotate() {
      if (!running || !current) return;
      const rot = rotateMat(current.m);
      const kicks = [0, -1, 1, -2, 2];
      for (const k of kicks) {
        if (!collide(current, k, 0, rot)) {
          current.m = rot;
          current.x += k;
          if (window.haptic) window.haptic('selection');
          draw();
          return;
        }
      }
    }

    function moveH(dx) {
      if (!running || !current) return;
      if (!collide(current, dx, 0)) {
        current.x += dx;
        draw();
      }
    }

    function lockPiece() {
      for (let r = 0; r < current.m.length; r++) {
        for (let c = 0; c < current.m[r].length; c++) {
          if (!current.m[r][c]) continue;
          const ny = current.y + r;
          const nx = current.x + c;
          if (ny >= 0 && ny < ROWS) board[ny][nx] = current.color;
        }
      }

      // Check full rows
      const full = [];
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every(Boolean)) full.push(r);
      }

      if (full.length) {
        flashRows = full;
        flashUntil = performance.now() + 140;
        const pts = [0, 100, 300, 500, 800][full.length] * level;
        score += pts;
        lines += full.length;
        level = 1 + Math.floor(lines / 8);
        scoreEl.textContent = String(score);
        linesEl.textContent = String(lines);
        lvlEl.textContent = String(level);
        if (score > getBestLocal('tetris')) bestEl.textContent = String(score);
        if (window.haptic) window.haptic('medium');

        setTimeout(() => {
          for (const r of full.sort((a, b) => a - b)) {
            board.splice(r, 1);
            board.unshift(Array(COLS).fill(null));
          }
          flashRows = [];
        }, 120);
      }

      current = nextPiece;
      nextPiece = randPiece();
      drawNext();

      if (collide(current, 0, 0)) {
        running = false;
        gameOver = true;
        if (window.haptic) window.haptic('heavy');
        const isBest = setBestLocal('tetris', score);
        bestEl.textContent = String(getBestLocal('tetris'));
        msgEl.innerHTML = `
          <div class="arc-msg-title">${isBest ? 'НОВЫЙ РЕКОРД!' : 'GAME OVER'}</div>
          <div class="arc-msg-sub">Счёт: ${score} · Линий: ${lines}</div>
          <button type="button" class="arc-play-cta" id="arc-tet-retry">Ещё раз</button>
        `;
        msgEl.hidden = false;
        document.getElementById('arc-tet-retry')?.addEventListener('click', () => reset(true));
      }
    }

    function softDrop() {
      if (!running || !current) return;
      if (!collide(current, 0, 1)) {
        current.y++;
        score += 1;
        scoreEl.textContent = String(score);
        lastDrop = performance.now();
        draw();
      } else {
        lockPiece();
      }
    }

    function hardDrop() {
      if (!running || !current) return;
      let dropped = 0;
      while (!collide(current, 0, 1)) {
        current.y++;
        dropped++;
      }
      score += dropped * 2;
      scoreEl.textContent = String(score);
      if (window.haptic) window.haptic('light');
      lockPiece();
      lastDrop = performance.now();
      draw();
    }

    function drawBlock(c, x, y, s, color, alpha = 1) {
      c.save();
      c.globalAlpha = alpha;
      c.fillStyle = color;
      c.shadowColor = color;
      c.shadowBlur = alpha < 0.5 ? 0 : 8;
      c.beginPath();
      if (c.roundRect) c.roundRect(x + 1.2, y + 1.2, s - 2.4, s - 2.4, 3.5);
      else c.rect(x + 1.2, y + 1.2, s - 2.4, s - 2.4);
      c.fill();
      if (alpha >= 0.8) {
        c.fillStyle = 'rgba(255,255,255,0.28)';
        c.fillRect(x + 3, y + 2.5, s - 6, 2.5);
      }
      c.restore();
    }

    function drawNext() {
      if (!nextPiece) return;
      nextCtx.clearRect(0, 0, nextCanvas.width, nextCanvas.height);
      const s = 13;
      const pw = nextPiece.m[0].length * s;
      const ph = nextPiece.m.length * s;
      const ox = (nextCanvas.width - pw) / 2;
      const oy = (nextCanvas.height - ph) / 2;
      for (let r = 0; r < nextPiece.m.length; r++) {
        for (let c = 0; c < nextPiece.m[r].length; c++) {
          if (nextPiece.m[r][c]) drawBlock(nextCtx, ox + c * s, oy + r * s, s, nextPiece.color, 1);
        }
      }
    }

    function draw() {
      const h = Math.min(370, Math.max(300, window.innerHeight * 0.44));
      const cell = Math.floor(h / ROWS);
      const w = cell * COLS;
      const realH = cell * ROWS;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.style.width = w + 'px';
      canvas.style.height = realH + 'px';
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(realH * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(realH * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Background + subtle grid
      ctx.fillStyle = '#090414';
      ctx.fillRect(0, 0, w, realH);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.07)';
      ctx.lineWidth = 1;
      for (let c = 1; c < COLS; c++) {
        ctx.beginPath(); ctx.moveTo(c * cell, 0); ctx.lineTo(c * cell, realH); ctx.stroke();
      }
      for (let r = 1; r < ROWS; r++) {
        ctx.beginPath(); ctx.moveTo(0, r * cell); ctx.lineTo(w, r * cell); ctx.stroke();
      }

      // Locked blocks
      const isFlashing = performance.now() < flashUntil;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (board[r][c]) {
            const col = (isFlashing && flashRows.includes(r)) ? '#ffffff' : board[r][c];
            drawBlock(ctx, c * cell, r * cell, cell, col, 1);
          }
        }
      }

      // Ghost piece + Current active piece
      if (current) {
        let gy = current.y;
        while (!collide(current, 0, gy - current.y + 1)) gy++;
        for (let r = 0; r < current.m.length; r++) {
          for (let c = 0; c < current.m[r].length; c++) {
            if (!current.m[r][c]) continue;
            if (gy + r >= 0) drawBlock(ctx, (current.x + c) * cell, (gy + r) * cell, cell, current.color, 0.22);
            if (current.y + r >= 0) drawBlock(ctx, (current.x + c) * cell, (current.y + r) * cell, cell, current.color, 1);
          }
        }
      }
    }

    function loop(now) {
      rafId = requestAnimationFrame(loop);
      if (!running) return;
      const dropInterval = Math.max(120, 660 - (level - 1) * 58);
      if (now - lastDrop >= dropInterval) {
        if (!collide(current, 0, 1)) current.y++;
        else lockPiece();
        lastDrop = now;
      }
      draw();
    }

    function reset(autoStart = true) {
      if (score > 0 && !gameOver) setBestLocal('tetris', score);
      board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
      score = 0; lines = 0; level = 1;
      gameOver = false;
      running = autoStart;
      current = randPiece();
      nextPiece = randPiece();
      scoreEl.textContent = '0';
      linesEl.textContent = '0';
      lvlEl.textContent = '1';
      bestEl.textContent = String(getBestLocal('tetris'));
      msgEl.hidden = autoStart;
      lastDrop = performance.now();
      drawNext();
      draw();
    }

    const onKey = (e) => {
      if (!isOpen || activeGame !== 'tetris') return;
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') { e.preventDefault(); moveH(-1); }
      else if (k === 'arrowright' || k === 'd') { e.preventDefault(); moveH(1); }
      else if (k === 'arrowup' || k === 'w') { e.preventDefault(); tryRotate(); }
      else if (k === 'arrowdown' || k === 's') { e.preventDefault(); softDrop(); }
      else if (k === ' ') { e.preventDefault(); hardDrop(); }
    };

    document.addEventListener('keydown', onKey);
    document.getElementById('tet-left')?.addEventListener('click', () => moveH(-1));
    document.getElementById('tet-right')?.addEventListener('click', () => moveH(1));
    document.getElementById('tet-rot')?.addEventListener('click', tryRotate);
    document.getElementById('tet-down')?.addEventListener('click', softDrop);
    document.getElementById('tet-drop')?.addEventListener('click', hardDrop);
    document.getElementById('arc-tet-start')?.addEventListener('click', () => reset(true));
    document.getElementById('arc-tet-restart')?.addEventListener('click', () => reset(true));

    reset(false);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      if (score > 0) setBestLocal('tetris', score);
      document.removeEventListener('keydown', onKey);
    };
  }

  // ---- Hall Navigation ----
  function switchGame(gameKey) {
    if (cleanupGame) {
      try { cleanupGame(); } catch {}
      cleanupGame = null;
    }
    activeGame = GAMES[gameKey] ? gameKey : 'snake';
    document.querySelectorAll('.arcade-tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.game === activeGame);
    });
    const stage = document.getElementById('arcade-stage');
    if (!stage) return;

    if (activeGame === 'snake') cleanupGame = mountSnake(stage);
    else if (activeGame === 'g2048') cleanupGame = mount2048(stage);
    else if (activeGame === 'tetris') cleanupGame = mountTetris(stage);

    loadLeaderboard(activeGame);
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
