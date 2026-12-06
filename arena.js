/* ===== Minimalist Online Jackpot Arena (2+ Players, Proportional Territory & Bouncing Ball) ===== */
(function () {
  const ARENA_BASE_ROUND = 900000001;
  const COUNTDOWN_MS = 12000; // 12s after 2nd player joins so others can jump in
  const ROLL_MS = 5800;       // 5.8s bouncing ball physics until stop
  const RESULT_MS = 4200;     // 4.2s winner celebration before next round

  const ARENA_COLORS = [
    '#ef4444', '#3b82f6', '#22c55e', '#f59e0b',
    '#a855f7', '#06b6d4', '#ec4899', '#84cc16'
  ];

  let pollTimer = null;
  let rafId = null;
  let arenaState = {
    roundId: ARENA_BASE_ROUND,
    players: [],     // [{ author, amount, color, pct, x0, x1 }]
    totalBank: 0,
    tStart: null,    // ms timestamp when 2nd unique player joined
    phase: 'waiting' // 'waiting' | 'countdown' | 'rolling' | 'result'
  };
  let settledRounds = new Set();
  let trail = [];

  function stopArena() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    trail = [];
  }

  // Deterministic PRNG for fair synced winner & ball trajectory across all online clients
  function seededRand(seed) {
    let s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return s - Math.floor(s);
  }

  function pickWeightedWinner(roundId, players, totalBank) {
    if (!players.length || totalBank <= 0) return null;
    const roll = seededRand(roundId * 7 + totalBank * 13) * totalBank;
    let acc = 0;
    for (const p of players) {
      acc += p.amount;
      if (roll <= acc) return p;
    }
    return players[players.length - 1];
  }

  // Compute ball position (x, y in 0..1 normalized rectangle) at progress u in [0, 1]
  // Starts bouncing in a random direction off walls, smoothly decelerates and lands strictly inside [win.x0, win.x1]!
  function computeBallPos(roundId, totalBank, winner, u) {
    const seed = roundId * 31 + totalBank * 17;
    const targetX = winner.x0 + (winner.x1 - winner.x0) * (0.25 + seededRand(seed + 1) * 0.50);
    const targetY = 0.24 + seededRand(seed + 2) * 0.52;

    // Decelerated travel distance (starts fast, slows smoothly to 0)
    const ease = 1 - Math.pow(1 - u, 2.75);
    const vx = (seededRand(seed + 3) > 0.5 ? 1 : -1) * (3.2 + seededRand(seed + 4) * 2.2);
    const vy = (seededRand(seed + 5) > 0.5 ? 1 : -1) * (2.6 + seededRand(seed + 6) * 2.0);

    // Triangle wave reflection in [0.06, 0.94] so ball bounces cleanly off all 4 walls
    const bounce = (val) => {
      const span = 0.88;
      let m = ((val - 0.06) % (span * 2) + span * 2) % (span * 2);
      if (m > span) m = span * 2 - m;
      return 0.06 + m;
    };

    const rawX = bounce(0.5 + vx * ease);
    const rawY = bounce(0.5 + vy * ease);

    // Smoothly blend into exact winning territory during final 45% of deceleration
    const blend = u < 0.52 ? 0 : Math.pow((u - 0.52) / 0.48, 1.85);
    const x = rawX * (1 - blend) + targetX * blend;
    const y = rawY * (1 - blend) + targetY * blend;
    return { x, y };
  }

  async function pollArenaState() {
    if (!document.getElementById('arena-canvas')) return;
    try {
      const res = await fetch(
        `${window.MESH_SUPABASE_URL}/casino_bets?side=eq.arena&select=id,round_id,author,amount,created_at&order=id.desc&limit=100`,
        { headers: { 'apikey': window.MESH_SUPABASE_KEY } }
      );
      if (!res.ok) return;
      const rows = (await res.json()).reverse(); // chronological oldest -> newest

      if (!rows.length) {
        arenaState = { roundId: ARENA_BASE_ROUND, players: [], totalBank: 0, tStart: null, phase: 'waiting' };
        renderArenaMeta();
        return;
      }

      const latestRound = Math.max(ARENA_BASE_ROUND, Number(rows[rows.length - 1].round_id) || ARENA_BASE_ROUND);
      const roundRows = rows.filter((r) => Number(r.round_id) === latestRound);

      // Aggregate stakes per unique player + detect exact server timestamp when 2nd unique player entered
      const map = new Map();
      let tSecond = null;
      for (const r of roundRows) {
        const nick = String(r.author || 'Игрок').trim();
        const amt = Math.max(0, Number(r.amount) || 0);
        if (!amt) continue;
        if (!map.has(nick)) {
          map.set(nick, amt);
          if (map.size === 2 && !tSecond) {
            tSecond = new Date(r.created_at).getTime();
          }
        } else {
          map.set(nick, map.get(nick) + amt);
        }
      }

      const totalBank = Array.from(map.values()).reduce((a, b) => a + b, 0);
      let cursor = 0;
      const players = [];
      let idx = 0;
      for (const [author, amount] of map.entries()) {
        const pct = totalBank > 0 ? (amount / totalBank) : 0;
        players.push({
          author,
          amount,
          pct,
          x0: cursor,
          x1: cursor + pct,
          color: ARENA_COLORS[idx % ARENA_COLORS.length]
        });
        cursor += pct;
        idx += 1;
      }

      const now = Date.now();
      const totalCycle = COUNTDOWN_MS + ROLL_MS + RESULT_MS;

      // If latestRound already finished its full cycle -> open fresh empty next round!
      if (tSecond && now - tSecond >= totalCycle) {
        arenaState = {
          roundId: latestRound + 1,
          players: [],
          totalBank: 0,
          tStart: null,
          phase: 'waiting'
        };
      } else {
        let phase = 'waiting';
        if (tSecond) {
          const el = now - tSecond;
          if (el < COUNTDOWN_MS) phase = 'countdown';
          else if (el < COUNTDOWN_MS + ROLL_MS) phase = 'rolling';
          else phase = 'result';
        }
        arenaState = { roundId: latestRound, players, totalBank, tStart: tSecond, phase };
      }

      renderArenaMeta();
    } catch {
      // silent
    }
  }

  function renderArenaMeta() {
    const listEl = document.getElementById('arena-players-list');
    const bankEl = document.getElementById('arena-bank-pill');
    const statusEl = document.getElementById('arena-status-msg');
    const betBtn = document.getElementById('arena-bet-btn');
    if (!listEl) return;

    if (bankEl) bankEl.textContent = `Банк: ₮ ${arenaState.totalBank}`;

    if (!arenaState.players.length) {
      listEl.innerHTML = '<div class="chat-empty" style="padding:8px">Сделай первую ставку — раунд начнётся от 2 игроков</div>';
    } else {
      listEl.innerHTML = arenaState.players.map((p) => `
        <div class="live-bet-item">
          <div class="live-bet-left">
            <span class="live-bet-badge" style="background:${p.color};box-shadow:0 0 6px ${p.color}88"></span>
            <span class="live-bet-author">${window.escapeHtml ? window.escapeHtml(p.author) : p.author}</span>
            <span style="font-size:0.72rem;opacity:0.72">· ${(p.pct * 100).toFixed(1)}%</span>
          </div>
          <span class="live-bet-amt">₮ ${p.amount}</span>
        </div>
      `).join('');
    }

    if (betBtn) {
      betBtn.disabled = arenaState.phase === 'rolling' || arenaState.phase === 'result';
    }
    if (statusEl && arenaState.phase === 'waiting') {
      const cnt = arenaState.players.length;
      statusEl.className = 'roulette-status-msg';
      statusEl.textContent = cnt === 0
        ? 'Ожидание игроков (0 / 2)'
        : 'Ожидание 2-го игрока (1 / 2) — ставь, чтобы начать!';
    }
  }

  function drawArenaFrame() {
    const cv = document.getElementById('arena-canvas');
    if (!cv) { stopArena(); return; }
    rafId = requestAnimationFrame(drawArenaFrame);

    const rect = cv.getBoundingClientRect();
    const cssW = Math.max(240, Math.round(rect.width));
    const cssH = 148;
    const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
    if (cv.width !== Math.round(cssW * dpr) || cv.height !== Math.round(cssH * dpr)) {
      cv.width = Math.round(cssW * dpr);
      cv.height = Math.round(cssH * dpr);
    }

    const c = cv.getContext('2d');
    c.save();
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Base minimalist dark arena floor
    c.fillStyle = '#07130d';
    c.fillRect(0, 0, cssW, cssH);

    // Subtle minimalist grid lines
    c.strokeStyle = 'rgba(245, 197, 66, 0.06)';
    c.lineWidth = 1;
    for (let gx = 28; gx < cssW; gx += 28) {
      c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, cssH); c.stroke();
    }
    for (let gy = 28; gy < cssH; gy += 28) {
      c.beginPath(); c.moveTo(0, gy); c.lineTo(cssW, gy); c.stroke();
    }

    const { players, totalBank, tStart, roundId } = arenaState;
    const now = Date.now();
    const timerEl = document.getElementById('arena-timer-pill');
    const statusEl = document.getElementById('arena-status-msg');
    const betBtn = document.getElementById('arena-bet-btn');

    let winner = null;
    let phase = 'waiting';
    let rollU = 0;

    if (tStart && players.length >= 2) {
      const el = now - tStart;
      winner = pickWeightedWinner(roundId, players, totalBank);
      if (el < COUNTDOWN_MS) {
        phase = 'countdown';
        const left = Math.ceil((COUNTDOWN_MS - el) / 1000);
        if (timerEl) { timerEl.textContent = `Старт · ${left}с`; timerEl.classList.remove('is-spinning'); }
        if (statusEl) { statusEl.className = 'roulette-status-msg'; statusEl.textContent = `Игроки в сборе — старт через ${left}с!`; }
        if (betBtn) betBtn.disabled = false;
        trail = [];
      } else if (el < COUNTDOWN_MS + ROLL_MS) {
        phase = 'rolling';
        rollU = Math.min(1, (el - COUNTDOWN_MS) / ROLL_MS);
        if (timerEl) { timerEl.textContent = 'Шарик катится…'; timerEl.classList.add('is-spinning'); }
        if (statusEl) { statusEl.className = 'roulette-status-msg'; statusEl.textContent = 'Шарик выбирает победителя…'; }
        if (betBtn) betBtn.disabled = true;
      } else {
        phase = 'result';
        rollU = 1;
        if (timerEl) { timerEl.textContent = 'Победитель!'; timerEl.classList.remove('is-spinning'); }
        if (betBtn) betBtn.disabled = true;

        // Pay out winner once!
        if (winner && !settledRounds.has(roundId)) {
          settledRounds.add(roundId);
          const myNick = (window.getDefaultChatNick ? window.getDefaultChatNick() : '').toLowerCase();
          if (winner.author.toLowerCase() === myNick) {
            if (typeof window.setTBucks === 'function' && typeof window.getTBucks === 'function') {
              window.setTBucks(window.getTBucks() + totalBank);
              if (typeof window.scheduleTBucksSync === 'function') window.scheduleTBucksSync(true);
            }
            if (typeof window.haptic === 'function') window.haptic('medium');
          }
          if (statusEl) {
            statusEl.className = 'roulette-status-msg is-win';
            statusEl.textContent = `Победил ${winner.author} (${(winner.pct * 100).toFixed(1)}%) — банк ₮ ${totalBank}!`;
          }
        }
      }
    } else {
      if (timerEl) { timerEl.textContent = `Игроки · ${players.length}/2`; timerEl.classList.remove('is-spinning'); }
      trail = [];
    }

    arenaState.phase = phase;

    // Draw proportional colored player territories across the rectangle
    if (!players.length) {
      c.fillStyle = 'rgba(245, 197, 66, 0.45)';
      c.font = '600 12px system-ui, -apple-system, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('Арена пуста — сделай ставку', cssW / 2, cssH / 2);
    } else {
      for (const p of players) {
        const px = p.x0 * cssW;
        const pw = Math.max(1, (p.x1 - p.x0) * cssW);
        const isWinZone = phase === 'result' && winner && winner.author === p.author;

        c.fillStyle = p.color;
        c.globalAlpha = isWinZone ? 0.56 : (phase === 'result' ? 0.16 : 0.34);
        c.fillRect(px, 0, pw, cssH);

        // Top accent bar for crisp minimalist look
        c.globalAlpha = isWinZone ? 1 : 0.85;
        c.fillRect(px, 0, pw, 4);

        // Thin divider between zones
        if (px > 1) {
          c.globalAlpha = 0.55;
          c.fillStyle = 'rgba(255, 255, 255, 0.35)';
          c.fillRect(px - 0.5, 0, 1, cssH);
        }

        // Player name & % inside territory if wide enough
        if (pw > 38) {
          c.globalAlpha = isWinZone ? 1 : 0.88;
          c.fillStyle = '#ffffff';
          c.font = '700 11px system-ui, -apple-system, sans-serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          const shortName = p.author.length > 9 ? p.author.slice(0, 8) + '…' : p.author;
          c.fillText(shortName, px + pw / 2, cssH / 2 - 7);
          c.font = '800 11px system-ui, -apple-system, sans-serif';
          c.fillStyle = '#fde047';
          c.fillText(`${Math.round(p.pct * 100)}%`, px + pw / 2, cssH / 2 + 9);
        }
      }
      c.globalAlpha = 1;
    }

    // Draw bouncing minimalist ball during rolling & resting in result
    if ((phase === 'rolling' || phase === 'result') && winner) {
      const pos = computeBallPos(roundId, totalBank, winner, rollU);
      const bx = pos.x * cssW;
      const by = pos.y * cssH;

      if (phase === 'rolling') {
        trail.push({ x: bx, y: by });
        if (trail.length > 16) trail.shift();
      } else {
        trail = [];
      }

      // Fading motion trail
      for (let i = 0; i < trail.length; i++) {
        const tp = trail[i];
        const frac = (i + 1) / trail.length;
        c.beginPath();
        c.arc(tp.x, tp.y, 4.5 * frac, 0, Math.PI * 2);
        c.fillStyle = `rgba(253, 224, 71, ${(frac * 0.35).toFixed(2)})`;
        c.fill();
      }

      // Ball contact shadow
      c.beginPath();
      c.arc(bx + 2, by + 3, 7.5, 0, Math.PI * 2);
      c.fillStyle = 'rgba(0, 0, 0, 0.55)';
      c.fill();

      // Glossy 3D minimalist sphere ball
      const bGrad = c.createRadialGradient(bx - 2.5, by - 2.5, 1, bx, by, 7.5);
      bGrad.addColorStop(0, '#ffffff');
      bGrad.addColorStop(0.55, '#fef08a');
      bGrad.addColorStop(1, '#ca8a04');
      c.beginPath();
      c.arc(bx, by, 7.5, 0, Math.PI * 2);
      c.fillStyle = bGrad;
      c.fill();
    }

    c.restore();
  }

  function mountCasinoArena() {
    stopArena();
    const betBtn = document.getElementById('arena-bet-btn');
    const betInp = document.getElementById('arena-bet-input');
    if (!betBtn || !betInp) return;

    document.querySelectorAll('[data-aqbet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.aqbet;
        const curBal = window.getTBucks ? window.getTBucks() : 0;
        if (mode === 'all') betInp.value = String(Math.max(1, curBal));
        else if (mode === 'half') betInp.value = String(Math.max(1, Math.floor(curBal / 2)));
        else betInp.value = mode;
      });
    });

    betBtn.addEventListener('click', async () => {
      if (arenaState.phase === 'rolling' || arenaState.phase === 'result') {
        if (window.showToast) window.showToast('Раунд уже идёт — подожди пару секунд!');
        return;
      }
      const amt = Math.floor(Number(betInp.value) || 0);
      if (amt < 1) {
        if (window.showToast) window.showToast('Укажи ставку от 1 ₮');
        return;
      }
      const curBal = window.getTBucks ? window.getTBucks() : 0;
      if (amt > curBal) {
        if (window.showToast) window.showToast('Не хватает Тбаксов — накликай фишкой!');
        return;
      }

      if (typeof window.haptic === 'function') window.haptic('medium');
      window.setTBucks(curBal - amt);
      if (typeof window.scheduleTBucksSync === 'function') window.scheduleTBucksSync(true);

      betBtn.disabled = true;
      try {
        await fetch(`${window.MESH_SUPABASE_URL}/casino_bets`, {
          method: 'POST',
          headers: {
            'apikey': window.MESH_SUPABASE_KEY,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify({
            round_id: arenaState.roundId,
            author: window.getDefaultChatNick ? window.getDefaultChatNick() : 'Игрок',
            side: 'arena',
            amount: amt
          })
        });
        await pollArenaState();
      } catch {
        if (window.showToast) window.showToast('Ошибка ставки — проверь интернет');
      } finally {
        betBtn.disabled = false;
      }
    });

    pollArenaState();
    pollTimer = setInterval(pollArenaState, 1800);
    rafId = requestAnimationFrame(drawArenaFrame);
  }

  window.mountCasinoArena = mountCasinoArena;
  window.stopCasinoArena = stopArena;
})();
