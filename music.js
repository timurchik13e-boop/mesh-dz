/* =====================================================================
   МЭШ Дневник — Музыкальная библиотека, Онлайн-поиск и 10-полосный Эквалайзер (v3.6)
   - Онлайн-поиск полных треков и «Тренды» через Audius Public API
   - Скачивание/сохранение найденных треков прямо в библиотеку сайта (IndexedDB)
   - Загрузка своих MP3 / M4A / WAV с устройства + 6 встроенных Lo-Fi/Chill треков
   - 10-полосный Web Audio Эквалайзер (32 Hz – 16 kHz) с пресетами и памятью по трекам
   - Премиальные векторные SVG-символы вместо смайликов
   - Плавная громкость через GainNode (работает и на iPhone / Telegram Mini App)
   ===================================================================== */
(function () {
  const VOL_KEY = 'mesh_music_vol_v1';
  const WARM_KEY = 'mesh_music_warm_v1';
  const REPEAT_KEY = 'mesh_music_repeat_v1';
  const SHUFFLE_KEY = 'mesh_music_shuffle_v1';
  const EQ_GLOBAL_KEY = 'mesh_music_eq_global_v1';
  const EQ_TRACKS_KEY = 'mesh_music_eq_tracks_v1';
  const DB_NAME = 'mesh_music_db_v1';
  const DB_STORE = 'tracks';
  const AUDIUS_API = 'https://api.audius.co/v1';
  const AUDIUS_APP = 'mesh_dz';

  // ---- Premium minimalist SVG icons (zero emojis) ----
  const ICONS = {
    play: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.8-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5v14"/><path d="M18 5.5 9.5 12 18 18.5V5.5Z" fill="currentColor" stroke="none"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 5v14"/><path d="M6 5.5 14.5 12 6 18.5V5.5Z" fill="currentColor" stroke="none"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    volHigh: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9.5 9.5 0 0 1 0 13"/></svg>',
    volLow: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
    volMute: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',
    eq: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4"/><path d="M8 6v12"/><path d="M12 3v18"/><path d="M16 7v10"/><path d="M20 10v4"/></svg>',
    power: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8"/><path d="M6.4 6.4a8 8 0 1 0 11.2 0"/></svg>',
    reset: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 19h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    upload: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5"/><path d="m7 10 5-5 5 5"/><path d="M5 19h14"/></svg>',
    note: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v16l-6-4-6 4V4Z"/></svg>',
    spinner: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class="music-spin"><path d="M21 12a9 9 0 1 1-6.2-8.56"/></svg>'
  };

  function getVolIcon(pct) {
    if (pct === 0) return ICONS.volMute;
    if (pct < 45) return ICONS.volLow;
    return ICONS.volHigh;
  }

  // ---- 10-Band Graphic Equalizer Definitions ----
  const EQ_BANDS = [
    { freq: 32,    label: '32',  type: 'lowshelf' },
    { freq: 64,    label: '64',  type: 'peaking' },
    { freq: 125,   label: '125', type: 'peaking' },
    { freq: 250,   label: '250', type: 'peaking' },
    { freq: 500,   label: '500', type: 'peaking' },
    { freq: 1000,  label: '1K',  type: 'peaking' },
    { freq: 2000,  label: '2K',  type: 'peaking' },
    { freq: 4000,  label: '4K',  type: 'peaking' },
    { freq: 8000,  label: '8K',  type: 'peaking' },
    { freq: 16000, label: '16K', type: 'highshelf' }
  ];

  const EQ_PRESETS = [
    { id: 'flat',       name: 'Ровный',      gains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { id: 'bass_plus',  name: 'Бас+',        gains: [7.5, 6.0, 4.5, 2.0, 0, 0, 0, 0.5, 1.0, 1.0] },
    { id: 'subwoofer',  name: 'Сабвуфер',    gains: [11.5, 9.5, 6.5, 3.0, 0, -1.0, -1.0, 0, 0.5, 1.0] },
    { id: 'treble',     name: 'Верха+',      gains: [0, 0, 0, 0, 0.5, 2.0, 4.0, 6.0, 7.5, 8.5] },
    { id: 'vocal',      name: 'Вокал',       gains: [-2.0, -1.5, 0, 2.0, 4.5, 5.0, 4.0, 2.0, 0, -1.0] },
    { id: 'rock',       name: 'Рок',         gains: [5.0, 3.5, 1.5, -1.0, -1.5, 1.0, 3.5, 4.5, 5.0, 4.0] },
    { id: 'electronic', name: 'Электроника', gains: [6.5, 5.0, 2.0, 0, -1.5, 1.0, 2.5, 4.5, 5.5, 6.0] },
    { id: 'classic',    name: 'Классика',    gains: [3.0, 2.0, 1.0, 0, 0, 0, 1.5, 2.5, 3.5, 4.0] },
    { id: 'loudness',   name: 'Громкость',   gains: [5.5, 4.5, 2.0, 0, -1.0, 0, 1.5, 3.5, 5.0, 5.5] },
    { id: 'v_shape',    name: 'V-образный',  gains: [7.5, 5.5, 2.0, -2.0, -3.5, -2.5, 0.5, 3.5, 6.0, 7.5] },
    { id: 'night',      name: 'Ночной',      gains: [-3.0, -2.0, 0, 1.5, 2.5, 2.0, 0.5, -1.5, -3.0, -4.0] },
    { id: 'custom',     name: 'Свой',        gains: null }
  ];

  const QUICK_GENRES = [
    { label: 'Тренды', query: '' },
    { label: 'Phonk', query: 'phonk' },
    { label: 'Lo-Fi', query: 'lofi chill' },
    { label: 'Hip-Hop', query: 'hip hop' },
    { label: 'Electronic', query: 'electronic' },
    { label: 'Synthwave', query: 'synthwave' }
  ];

  // ---- Built-in curated study/chill tracks (Web Audio engine) ----
  const BUILTIN_TRACKS = [
    {
      id: 'builtin_midnight_lofi',
      title: 'Midnight Lo-Fi',
      artist: 'Встроенная · Учёба',
      category: 'lofi',
      durationLabel: '∞ Lo-Fi',
      accent: ['#6366f1', '#38bdf8'],
      bpm: 76,
      style: 'lofi',
      chords: [
        [146.83, 220.00, 261.63, 329.63, 392.00],
        [196.00, 246.94, 329.63, 349.23, 440.00],
        [130.81, 196.00, 246.94, 293.66, 329.63],
        [110.00, 164.81, 207.65, 261.63, 329.63]
      ],
      melody: [523.25, 587.33, 659.25, 783.99, 880.00, 1046.5],
      vinyl: 0.018,
      rain: 0
    },
    {
      id: 'builtin_rainy_window',
      title: 'Rainy Window',
      artist: 'Встроенная · Дождь и чилл',
      category: 'lofi',
      durationLabel: '∞ Chill',
      accent: ['#0ea5e9', '#64748b'],
      bpm: 70,
      style: 'rain',
      chords: [
        [174.61, 220.00, 261.63, 329.63, 392.00],
        [164.81, 196.00, 246.94, 293.66, 392.00],
        [146.83, 174.61, 220.00, 261.63, 329.63],
        [130.81, 164.81, 196.00, 246.94, 293.66]
      ],
      melody: [440.00, 523.25, 587.33, 659.25, 783.99],
      vinyl: 0.01,
      rain: 0.065
    },
    {
      id: 'builtin_orbital_drift',
      title: 'Orbital Drift',
      artist: 'Встроенная · Космос Ambient',
      category: 'lofi',
      durationLabel: '∞ Ambient',
      accent: ['#7c3aed', '#2dd4bf'],
      bpm: 62,
      style: 'ambient',
      chords: [
        [130.81, 196.00, 246.94, 329.63, 392.00],
        [110.00, 164.81, 196.00, 261.63, 329.63],
        [174.61, 220.00, 261.63, 329.63, 440.00],
        [196.00, 246.94, 293.66, 392.00, 440.00]
      ],
      melody: [523.25, 659.25, 783.99, 987.77, 1046.5],
      vinyl: 0,
      rain: 0
    },
    {
      id: 'builtin_neon_midnight',
      title: 'Neon Midnight',
      artist: 'Встроенная · Synthwave',
      category: 'lofi',
      durationLabel: '∞ Synth',
      accent: ['#ec4899', '#8b5cf6'],
      bpm: 94,
      style: 'synth',
      chords: [
        [110.00, 164.81, 220.00, 261.63, 329.63],
        [174.61, 220.00, 261.63, 349.23, 440.00],
        [130.81, 196.00, 261.63, 329.63, 392.00],
        [196.00, 246.94, 293.66, 392.00, 493.88]
      ],
      melody: [440.00, 523.25, 587.33, 659.25, 783.99, 880.00],
      vinyl: 0.008,
      rain: 0
    },
    {
      id: 'builtin_coffee_math',
      title: 'Coffee & Math',
      artist: 'Встроенная · Chillhop',
      category: 'lofi',
      durationLabel: '∞ Jazz',
      accent: ['#f59e0b', '#ea580c'],
      bpm: 82,
      style: 'lofi',
      chords: [
        [164.81, 246.94, 293.66, 392.00, 440.00],
        [110.00, 196.00, 246.94, 277.18, 329.63],
        [146.83, 220.00, 277.18, 329.63, 369.99],
        [123.47, 185.00, 220.00, 293.66, 369.99]
      ],
      melody: [587.33, 659.25, 739.99, 880.00, 987.77],
      vinyl: 0.02,
      rain: 0
    },
    {
      id: 'builtin_deep_focus',
      title: 'Deep Focus',
      artist: 'Встроенная · Тихий фокус',
      category: 'lofi',
      durationLabel: '∞ Focus',
      accent: ['#10b981', '#06b6d4'],
      bpm: 58,
      style: 'ambient',
      chords: [
        [146.83, 220.00, 261.63, 329.63],
        [116.54, 174.61, 220.00, 293.66],
        [174.61, 220.00, 261.63, 349.23],
        [130.81, 196.00, 246.94, 329.63]
      ],
      melody: [440.00, 523.25, 587.33, 698.46, 880.00],
      vinyl: 0,
      rain: 0.025
    }
  ];

  // ---- Load saved EQ state ----
  function loadGlobalEq() {
    try {
      const raw = JSON.parse(localStorage.getItem(EQ_GLOBAL_KEY) || 'null');
      if (raw && Array.isArray(raw.gains) && raw.gains.length === 10) {
        return {
          enabled: raw.enabled !== false,
          preset: raw.preset || 'flat',
          gains: raw.gains.map((v) => clampNum(Number(v), -12, 12))
        };
      }
    } catch {}
    return { enabled: true, preset: 'flat', gains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }

  function loadTrackEqMap() {
    try {
      const raw = JSON.parse(localStorage.getItem(EQ_TRACKS_KEY) || '{}');
      return (raw && typeof raw === 'object') ? raw : {};
    } catch {
      return {};
    }
  }

  // ---- State ----
  let userTracks = [];
  let onlineResults = [];
  let onlineQuery = '';
  let onlineLoading = false;
  let onlineError = '';
  let onlineLoadedOnce = false;
  let downloadingIds = new Set();

  let activeFilter = 'discover';
  let currentTrack = BUILTIN_TRACKS[0];
  let isPlaying = false;
  let isBuffering = false;
  let hasStartedOnce = false;
  let volume = clampNum(parseFloat(localStorage.getItem(VOL_KEY) ?? '0.72'), 0, 1);
  let lastNonZeroVol = volume > 0.05 ? volume : 0.72;
  let warmFilter = localStorage.getItem(WARM_KEY) === '1';
  let repeatOne = localStorage.getItem(REPEAT_KEY) === '1';
  let shuffleOn = localStorage.getItem(SHUFFLE_KEY) === '1';

  // Equalizer state
  let eqGlobal = loadGlobalEq();
  let eqTrackMap = loadTrackEqMap();
  let eqState = {
    enabled: eqGlobal.enabled,
    preset: eqGlobal.preset,
    gains: [...eqGlobal.gains],
    rememberTrack: false
  };
  let eqModalOpen = false;

  // Web Audio graph
  let audioCtx = null;
  let masterGain = null;
  let masterFilter = null;
  let eqNodes = [];
  let analyser = null;
  let audioEl = null;
  let fallbackAudioEl = null;
  let activeAudio = null;
  let mediaSourceNode = null;
  let activeObjectUrl = null;

  // Procedural synth scheduler state
  let synthTimer = null;
  let synthStep = 0;
  let synthStartedAt = 0;
  let synthElapsedBeforePause = 0;
  let noiseNodes = [];

  let vizRaf = 0;
  let uiTickTimer = null;

  function clampNum(v, min, max) {
    if (!Number.isFinite(v)) return min;
    return Math.max(min, Math.min(max, v));
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, '0')}`;
  }

  function formatDb(v) {
    const rounded = Math.round(v * 2) / 2;
    const sign = rounded > 0 ? '+' : '';
    return `${sign}${rounded.toFixed(1)}`;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isAudioTrack(t) {
    return !!(t && (t.isCustom || t.isOnline || t.streamUrl || t.blob));
  }

  function getPlayQueue() {
    if (activeFilter === 'discover' && onlineResults.length) return onlineResults;
    if (activeFilter === 'custom' && userTracks.length) return userTracks;
    if (activeFilter === 'lofi') return BUILTIN_TRACKS;
    return [...userTracks, ...onlineResults, ...BUILTIN_TRACKS];
  }

  function isSavedInLibrary(track) {
    if (!track) return false;
    const key = track.audiusId || track.id;
    return userTracks.some((u) => u.id === key || u.audiusId === key);
  }

  // ---- EQ Logic & Persistence ----
  function applyEqToAudioGraph() {
    if (!audioCtx || !eqNodes.length) return;
    const now = audioCtx.currentTime;
    eqNodes.forEach((node, idx) => {
      const targetGain = eqState.enabled ? clampNum(eqState.gains[idx] || 0, -12, 12) : 0;
      node.gain.setTargetAtTime(targetGain, now, 0.025);
    });
  }

  function persistEqState() {
    const tid = currentTrack && currentTrack.id;
    if (eqState.rememberTrack && tid) {
      eqTrackMap[tid] = {
        enabled: eqState.enabled,
        preset: eqState.preset,
        gains: [...eqState.gains]
      };
      try { localStorage.setItem(EQ_TRACKS_KEY, JSON.stringify(eqTrackMap)); } catch {}
    } else {
      if (tid && eqTrackMap[tid]) {
        delete eqTrackMap[tid];
        try { localStorage.setItem(EQ_TRACKS_KEY, JSON.stringify(eqTrackMap)); } catch {}
      }
      eqGlobal = {
        enabled: eqState.enabled,
        preset: eqState.preset,
        gains: [...eqState.gains]
      };
      try { localStorage.setItem(EQ_GLOBAL_KEY, JSON.stringify(eqGlobal)); } catch {}
    }
  }

  function loadEqForCurrentTrack() {
    const tid = currentTrack && currentTrack.id;
    if (tid && eqTrackMap[tid] && Array.isArray(eqTrackMap[tid].gains)) {
      const saved = eqTrackMap[tid];
      eqState = {
        enabled: saved.enabled !== false,
        preset: saved.preset || 'custom',
        gains: saved.gains.map((v) => clampNum(Number(v), -12, 12)),
        rememberTrack: true
      };
    } else {
      eqState = {
        enabled: eqGlobal.enabled,
        preset: eqGlobal.preset,
        gains: [...eqGlobal.gains],
        rememberTrack: false
      };
    }
    applyEqToAudioGraph();
    if (eqModalOpen) renderEqModal();
  }

  function isEqActiveBoost() {
    return eqState.enabled && eqState.gains.some((g) => Math.abs(g) >= 0.25);
  }

  // ---- IndexedDB for saved/downloaded/uploaded tracks ----
  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadUserTracks() {
    try {
      const db = await openDb();
      const tx = db.transaction(DB_STORE, 'readonly');
      const store = tx.objectStore(DB_STORE);
      const rows = await new Promise((resolve, reject) => {
        const r = store.getAll();
        r.onsuccess = () => resolve(r.result || []);
        r.onerror = () => reject(r.error);
      });
      userTracks = rows
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))
        .map((r) => ({
          id: r.id,
          audiusId: r.audiusId || null,
          title: r.title || 'Мой трек',
          artist: r.artist || 'С устройства',
          coverUrl: r.coverUrl || '',
          streamUrl: r.streamUrl || '',
          category: 'custom',
          duration: r.duration || 0,
          durationLabel: r.duration ? formatTime(r.duration) : 'MP3',
          accent: ['#f43f5e', '#fb923c'],
          blob: r.blob || null,
          isCustom: true,
          isOfflineCached: !!r.blob
        }));
      refreshMusicUI();
    } catch {}
  }

  async function saveUserTrack(record) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deleteUserTrackFromDb(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // ---- Audius Online Search & Trending ----
  function mapAudiusTrack(item) {
    const art = item.artwork || {};
    const cover = art['150x150'] || art['480x480'] || art['1000x1000'] || '';
    const dur = Number(item.duration) || 0;
    const artist = (item.user && (item.user.name || item.user.handle)) || 'Artist';
    return {
      id: 'audius_' + item.id,
      audiusId: item.id,
      title: item.title || 'Untitled',
      artist: artist,
      genre: item.genre || '',
      coverUrl: cover,
      streamUrl: `${AUDIUS_API}/tracks/${encodeURIComponent(item.id)}/stream?app_name=${AUDIUS_APP}`,
      duration: dur,
      durationLabel: dur > 0 ? formatTime(dur) : '--:--',
      accent: ['#a855f7', '#ec4899'],
      isOnline: true
    };
  }

  async function fetchAudiusTracks(query = '') {
    onlineQuery = query.trim();
    onlineLoading = true;
    onlineError = '';
    onlineLoadedOnce = true;
    refreshMusicUI();

    try {
      const url = onlineQuery
        ? `${AUDIUS_API}/tracks/search?query=${encodeURIComponent(onlineQuery)}&limit=20&app_name=${AUDIUS_APP}`
        : `${AUDIUS_API}/tracks/trending?limit=20&app_name=${AUDIUS_APP}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const raw = Array.isArray(json.data) ? json.data : [];
      onlineResults = raw
        .filter((it) => it && it.id && it.is_streamable !== false && !it.is_stream_gated)
        .map(mapAudiusTrack);
    } catch {
      onlineError = 'Не удалось загрузить каталог. Проверь интернет и попробуй снова.';
    } finally {
      onlineLoading = false;
      refreshMusicUI();
    }
  }

  async function saveOnlineTrackToLibrary(track) {
    if (!track || !track.audiusId) return;
    const saveId = 'saved_' + track.audiusId;
    if (isSavedInLibrary(track)) {
      if (window.showToast) window.showToast('Трек уже в твоей библиотеке');
      return;
    }

    downloadingIds.add(track.id);
    refreshMusicUI();

    let downloadedBlob = null;
    try {
      const resp = await fetch(track.streamUrl);
      if (resp.ok) {
        const b = await resp.blob();
        if (b && b.size > 10000) downloadedBlob = b;
      }
    } catch {}

    const rec = {
      id: saveId,
      audiusId: track.audiusId,
      title: track.title,
      artist: track.artist,
      coverUrl: track.coverUrl || '',
      streamUrl: track.streamUrl,
      duration: track.duration || 0,
      blob: downloadedBlob,
      addedAt: Date.now()
    };

    try {
      await saveUserTrack(rec);
      userTracks.unshift({
        ...rec,
        category: 'custom',
        durationLabel: rec.duration ? formatTime(rec.duration) : 'MP3',
        accent: ['#f43f5e', '#fb923c'],
        isCustom: true,
        isOfflineCached: !!downloadedBlob
      });
      if (window.showToast) {
        window.showToast(downloadedBlob ? 'Скачано в «Мои» (офлайн)' : 'Добавлено в «Мои»');
      }
    } catch {
      try {
        rec.blob = null;
        await saveUserTrack(rec);
        userTracks.unshift({
          ...rec,
          category: 'custom',
          durationLabel: rec.duration ? formatTime(rec.duration) : 'MP3',
          accent: ['#f43f5e', '#fb923c'],
          isCustom: true,
          isOfflineCached: false
        });
        if (window.showToast) window.showToast('Добавлено в «Мои»');
      } catch {
        if (window.showToast) window.showToast('Не удалось сохранить трек');
      }
    } finally {
      downloadingIds.delete(track.id);
      refreshMusicUI();
    }
  }

  // ---- Local File Upload ----
  function probeAudioDuration(file) {
    return new Promise((resolve) => {
      const tmpUrl = URL.createObjectURL(file);
      const a = new Audio();
      a.preload = 'metadata';
      const done = (dur) => {
        URL.revokeObjectURL(tmpUrl);
        resolve(Number.isFinite(dur) ? dur : 0);
      };
      const timer = setTimeout(() => done(0), 2500);
      a.onloadedmetadata = () => { clearTimeout(timer); done(a.duration); };
      a.onerror = () => { clearTimeout(timer); done(0); };
      a.src = tmpUrl;
    });
  }

  async function handleFileUpload(fileList) {
    if (!fileList || !fileList.length) return;
    let added = 0;
    let firstTrack = null;
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith('audio/') && !/\.(mp3|m4a|wav|ogg|aac|flac|webm)$/i.test(file.name)) {
        continue;
      }
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
      const duration = await probeAudioDuration(file);
      const id = 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      const rec = {
        id,
        title: cleanName || 'Аудиофайл',
        artist: 'Мой трек · с устройства',
        coverUrl: '',
        streamUrl: '',
        duration,
        blob: file,
        addedAt: Date.now()
      };
      try {
        await saveUserTrack(rec);
        const mapped = {
          ...rec,
          category: 'custom',
          durationLabel: duration ? formatTime(duration) : 'MP3',
          accent: ['#f43f5e', '#fb923c'],
          isCustom: true,
          isOfflineCached: true
        };
        userTracks.unshift(mapped);
        if (!firstTrack) firstTrack = mapped;
        added++;
      } catch {}
    }
    if (added > 0) {
      if (window.showToast) window.showToast(added === 1 ? 'Трек добавлен в «Мои»' : `Добавлено треков: ${added}`);
      activeFilter = 'custom';
      refreshMusicUI();
      if (!isPlaying && firstTrack) selectAndPlay(firstTrack);
    } else if (window.showToast) {
      window.showToast('Выбери аудиофайл (MP3, M4A, WAV, OGG)');
    }
  }

  async function removeUserTrack(id) {
    const wasCurrent = currentTrack && currentTrack.id === id;
    if (wasCurrent) stopPlayback(false);
    userTracks = userTracks.filter((t) => t.id !== id);
    try { await deleteUserTrackFromDb(id); } catch {}
    if (wasCurrent) currentTrack = BUILTIN_TRACKS[0];
    if (window.showToast) window.showToast('Трек удалён');
    refreshMusicUI();
    updateMiniPlayer();
  }

  // ---- Web Audio Engine Setup (with 10-band EQ chain) ----
  function wireAudioElementEvents(el, isPrimary) {
    el.addEventListener('ended', () => {
      if (activeAudio !== el) return;
      if (repeatOne) {
        el.currentTime = 0;
        el.play().catch(() => {});
      } else {
        nextTrack(true);
      }
    });
    el.addEventListener('timeupdate', () => {
      if (activeAudio === el) updateProgressDOM();
    });
    el.addEventListener('loadedmetadata', () => {
      if (activeAudio === el) updateProgressDOM();
    });
    el.addEventListener('playing', () => {
      if (activeAudio === el) {
        isBuffering = false;
        refreshPlayButtonsOnly();
      }
    });
    el.addEventListener('waiting', () => {
      if (activeAudio === el) {
        isBuffering = true;
        refreshPlayButtonsOnly();
      }
    });
    el.addEventListener('error', () => {
      if (activeAudio !== el) return;
      if (isPrimary && currentTrack && currentTrack.streamUrl && !currentTrack.blob && fallbackAudioEl) {
        activeAudio = fallbackAudioEl;
        fallbackAudioEl.volume = volume;
        fallbackAudioEl.src = currentTrack.streamUrl;
        fallbackAudioEl.play().catch(() => {
          isBuffering = false;
          isPlaying = false;
          if (window.showToast) window.showToast('Не удалось загрузить поток трека');
          refreshMusicUI();
        });
      } else {
        isBuffering = false;
        isPlaying = false;
        if (window.showToast) window.showToast('Ошибка воспроизведения трека');
        refreshMusicUI();
      }
    });
  }

  function ensureAudioEngine() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();

      masterFilter = audioCtx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.value = warmFilter ? 1250 : 16000;
      masterFilter.Q.value = 0.7;

      // 10-band Graphic Equalizer chain
      eqNodes = EQ_BANDS.map((band, idx) => {
        const f = audioCtx.createBiquadFilter();
        f.type = band.type;
        f.frequency.value = band.freq;
        f.Q.value = 1.4;
        f.gain.value = eqState.enabled ? (eqState.gains[idx] || 0) : 0;
        return f;
      });

      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -12;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.18;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = volume;

      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.8;

      // Connect: masterFilter -> eqNodes[0..9] -> compressor -> masterGain -> analyser -> destination
      let tail = masterFilter;
      for (const node of eqNodes) {
        tail.connect(node);
        tail = node;
      }
      tail.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }

    if (!audioEl) {
      audioEl = new Audio();
      audioEl.crossOrigin = 'anonymous';
      audioEl.preload = 'metadata';
      audioEl.playsInline = true;
      wireAudioElementEvents(audioEl, true);

      fallbackAudioEl = new Audio();
      fallbackAudioEl.preload = 'metadata';
      fallbackAudioEl.playsInline = true;
      fallbackAudioEl.volume = volume;
      wireAudioElementEvents(fallbackAudioEl, false);

      try {
        mediaSourceNode = audioCtx.createMediaElementSource(audioEl);
        mediaSourceNode.connect(masterFilter);
      } catch {
        audioEl.volume = volume;
      }
    }

    return audioCtx;
  }

  function applyVolume(newVol, save = true) {
    volume = clampNum(newVol, 0, 1);
    if (volume > 0.02) lastNonZeroVol = volume;
    if (save) localStorage.setItem(VOL_KEY, String(volume));

    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(volume, audioCtx.currentTime, 0.02);
    }
    if (audioEl && !mediaSourceNode) audioEl.volume = volume;
    if (fallbackAudioEl) fallbackAudioEl.volume = volume;
    syncVolumeDOM();
  }

  function applyWarmFilter(enabled) {
    warmFilter = !!enabled;
    localStorage.setItem(WARM_KEY, warmFilter ? '1' : '0');
    if (masterFilter && audioCtx) {
      masterFilter.frequency.setTargetAtTime(warmFilter ? 1250 : 16000, audioCtx.currentTime, 0.06);
    }
    refreshMusicUI();
  }

  // ---- Procedural Lo-Fi / Chill / Ambient Synthesizer ----
  function stopNoiseBeds() {
    noiseNodes.forEach((n) => {
      try { n.stop(); } catch {}
      try { n.disconnect(); } catch {}
    });
    noiseNodes = [];
  }

  function startNoiseBed(track) {
    stopNoiseBeds();
    if (!audioCtx || (!track.rain && !track.vinyl)) return;
    const len = audioCtx.sampleRate * 3;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      let sample = (b0 + b1 + b2) * 0.35;
      if (track.vinyl && Math.random() < 0.00045) sample += (Math.random() * 2 - 1) * 0.45;
      data[i] = sample;
    }

    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = track.rain ? 'bandpass' : 'highpass';
    filter.frequency.value = track.rain ? 950 : 1800;
    filter.Q.value = track.rain ? 0.55 : 0.7;

    const gain = audioCtx.createGain();
    gain.gain.value = (track.rain || 0) + (track.vinyl || 0);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterFilter);
    src.start();
    noiseNodes.push(src);
  }

  function playChord(freqs, time, dur, style) {
    if (!audioCtx) return;
    const chordGain = audioCtx.createGain();
    const peak = style === 'ambient' ? 0.14 : style === 'synth' ? 0.12 : 0.15;
    const atk = style === 'ambient' ? 0.65 : 0.045;
    chordGain.gain.setValueAtTime(0.0001, time);
    chordGain.gain.linearRampToValueAtTime(peak, time + atk);
    chordGain.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(style === 'synth' ? 1900 : style === 'ambient' ? 1400 : 1650, time);
    lp.frequency.exponentialRampToValueAtTime(620, time + dur);

    chordGain.connect(lp);
    lp.connect(masterFilter);

    freqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = style === 'synth' ? (idx % 2 === 0 ? 'sawtooth' : 'triangle') : 'triangle';
      osc.frequency.setValueAtTime(f, time);
      osc.detune.setValueAtTime((idx - 2) * 3.5, time);
      osc.connect(chordGain);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    });
  }

  function playBass(freq, time, dur, style) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = style === 'synth' ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(freq * 0.5, time);

    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = style === 'synth' ? 360 : 220;

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(style === 'ambient' ? 0.18 : 0.24, time + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(lp);
    lp.connect(g);
    g.connect(masterFilter);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  function playNote(freq, time, dur, vol = 0.09) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc.connect(g);
    g.connect(masterFilter);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  function playKick(time, level = 0.32) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(128, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);
    g.gain.setValueAtTime(level, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.24);
    osc.connect(g);
    g.connect(masterFilter);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  function playSnare(time, level = 0.12) {
    if (!audioCtx) return;
    const len = Math.floor(audioCtx.sampleRate * 0.13);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));

    const src = audioCtx.createBufferSource();
    src.buffer = buf;

    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1450;
    bp.Q.value = 0.8;

    const g = audioCtx.createGain();
    g.gain.setValueAtTime(level, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

    src.connect(bp);
    bp.connect(g);
    g.connect(masterFilter);
    src.start(time);
  }

  function playHat(time, level = 0.04) {
    if (!audioCtx) return;
    const len = Math.floor(audioCtx.sampleRate * 0.045);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.2));

    const src = audioCtx.createBufferSource();
    src.buffer = buf;

    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6500;

    const g = audioCtx.createGain();
    g.gain.setValueAtTime(level, time);
    g.gain.exponentialRampToValueAtTime(0.0005, time + 0.045);

    src.connect(hp);
    hp.connect(g);
    g.connect(masterFilter);
    src.start(time);
  }

  function startSynthTrack(track) {
    stopSynthTrack();
    ensureAudioEngine();
    if (!audioCtx) return;

    startNoiseBed(track);
    const stepSec = (60 / track.bpm) / 2;
    synthStartedAt = Date.now();

    const tick = () => {
      if (!isPlaying || !audioCtx) return;
      const t = audioCtx.currentTime + 0.04;
      const barStep = synthStep % 8;
      const chordIdx = Math.floor(synthStep / 8) % track.chords.length;
      const chord = track.chords[chordIdx];

      if (barStep === 0) {
        playChord(chord, t, stepSec * 7.8, track.style);
        playBass(chord[0], t, stepSec * 7.2, track.style);
      }

      if (track.style === 'lofi') {
        if (barStep === 0 || barStep === 5) playKick(t, 0.30);
        if (barStep === 2 || barStep === 6) playSnare(t, 0.10);
        if (barStep % 2 === 1) playHat(t, 0.036);
        if (barStep === 3 && Math.random() < 0.65) {
          playNote(track.melody[(synthStep + chordIdx) % track.melody.length], t, stepSec * 2.4, 0.085);
        }
        if (barStep === 7 && Math.random() < 0.55) {
          playNote(track.melody[(synthStep * 3) % track.melody.length], t, stepSec * 1.6, 0.065);
        }
      } else if (track.style === 'rain') {
        if (barStep === 0) playKick(t, 0.16);
        if (barStep === 4) playSnare(t, 0.055);
        if ((barStep === 2 || barStep === 5 || barStep === 7) && Math.random() < 0.6) {
          playNote(track.melody[(synthStep + chordIdx * 2) % track.melody.length], t, stepSec * 3.2, 0.075);
        }
      } else if (track.style === 'synth') {
        if (barStep === 0 || barStep === 4) playKick(t, 0.32);
        if (barStep === 2 || barStep === 6) playSnare(t, 0.11);
        playHat(t, barStep % 2 === 0 ? 0.03 : 0.045);
        playNote(track.melody[synthStep % track.melody.length], t, stepSec * 0.9, 0.06);
        if (barStep === 4) playBass(chord[0], t, stepSec * 3.6, 'synth');
      } else if (track.style === 'ambient') {
        if ((barStep === 3 || barStep === 6) && Math.random() < 0.55) {
          playNote(track.melody[(synthStep + chordIdx) % track.melody.length], t, stepSec * 5.2, 0.065);
        }
      }
      synthStep++;
    };

    tick();
    synthTimer = setInterval(tick, stepSec * 1000);
  }

  function stopSynthTrack() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    stopNoiseBeds();
  }

  function stopAllHtmlAudio() {
    if (audioEl && !audioEl.paused) audioEl.pause();
    if (fallbackAudioEl && !fallbackAudioEl.paused) fallbackAudioEl.pause();
  }

  // ---- Playback Controls ----
  function updateMediaSession(track) {
    try {
      if (!('mediaSession' in navigator)) return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: 'ДЗ МЭШ · Музыка',
        artwork: track.coverUrl ? [{ src: track.coverUrl, sizes: '480x480', type: 'image/jpeg' }] : []
      });
      navigator.mediaSession.setActionHandler('play', () => togglePlay());
      navigator.mediaSession.setActionHandler('pause', () => togglePlay());
      navigator.mediaSession.setActionHandler('previoustrack', () => prevTrack());
      navigator.mediaSession.setActionHandler('nexttrack', () => nextTrack());
    } catch {}
  }

  function playCurrentTrack() {
    const track = currentTrack || BUILTIN_TRACKS[0];
    ensureAudioEngine();
    loadEqForCurrentTrack();
    hasStartedOnce = true;
    isPlaying = true;

    if (isAudioTrack(track)) {
      stopSynthTrack();
      stopAllHtmlAudio();
      isBuffering = true;

      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
        activeObjectUrl = null;
      }

      let srcUrl = '';
      if (track.blob) {
        activeObjectUrl = URL.createObjectURL(track.blob);
        srcUrl = activeObjectUrl;
      } else if (track.streamUrl) {
        srcUrl = track.streamUrl;
      }

      activeAudio = audioEl;
      audioEl.src = srcUrl;
      audioEl.currentTime = 0;
      audioEl.play().catch(() => {
        if (track.streamUrl && !track.blob && fallbackAudioEl) {
          activeAudio = fallbackAudioEl;
          fallbackAudioEl.volume = volume;
          fallbackAudioEl.src = track.streamUrl;
          fallbackAudioEl.play().catch(() => {
            isBuffering = false;
            isPlaying = false;
            refreshMusicUI();
          });
        }
      });
    } else {
      stopAllHtmlAudio();
      activeAudio = null;
      isBuffering = false;
      startSynthTrack(track);
    }

    updateMediaSession(track);
    startUiTimers();
    refreshMusicUI();
    updateMiniPlayer();
  }

  function pausePlayback() {
    isPlaying = false;
    isBuffering = false;
    if (isAudioTrack(currentTrack)) {
      stopAllHtmlAudio();
    } else {
      if (synthStartedAt) {
        synthElapsedBeforePause += (Date.now() - synthStartedAt) / 1000;
        synthStartedAt = 0;
      }
      stopSynthTrack();
    }
    refreshMusicUI();
    updateMiniPlayer();
  }

  function stopPlayback(hideMini = true) {
    isPlaying = false;
    isBuffering = false;
    if (hideMini) hasStartedOnce = false;
    stopSynthTrack();
    synthStep = 0;
    synthStartedAt = 0;
    synthElapsedBeforePause = 0;
    stopAllHtmlAudio();
    if (audioEl) audioEl.currentTime = 0;
    if (fallbackAudioEl) fallbackAudioEl.currentTime = 0;
    stopUiTimers();
    refreshMusicUI();
    updateMiniPlayer();
  }

  function togglePlay() {
    if (window.haptic) window.haptic('light');
    if (isPlaying) {
      pausePlayback();
    } else {
      if (isAudioTrack(currentTrack) && activeAudio && activeAudio.src && activeAudio.currentTime > 0 && !activeAudio.ended) {
        ensureAudioEngine();
        isPlaying = true;
        hasStartedOnce = true;
        activeAudio.play().catch(() => {});
        startUiTimers();
        refreshMusicUI();
        updateMiniPlayer();
      } else {
        playCurrentTrack();
      }
    }
  }

  function selectAndPlay(track) {
    if (!track) return;
    if (window.haptic) window.haptic('selection');
    if (currentTrack && currentTrack.id === track.id && isPlaying) {
      pausePlayback();
      return;
    }
    currentTrack = track;
    synthStep = 0;
    synthElapsedBeforePause = 0;
    synthStartedAt = 0;
    playCurrentTrack();
  }

  function nextTrack(auto = false) {
    if (!auto && window.haptic) window.haptic('light');
    const list = getPlayQueue();
    if (!list.length) return;
    let nextIdx;
    const curIdx = list.findIndex((t) => t.id === currentTrack?.id);
    if (shuffleOn && list.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * list.length);
      } while (nextIdx === curIdx);
    } else {
      nextIdx = curIdx >= 0 ? (curIdx + 1) % list.length : 0;
    }
    currentTrack = list[nextIdx];
    synthStep = 0;
    synthElapsedBeforePause = 0;
    synthStartedAt = 0;
    if (isPlaying || auto) {
      playCurrentTrack();
    } else {
      loadEqForCurrentTrack();
      refreshMusicUI();
      updateMiniPlayer();
    }
  }

  function prevTrack() {
    if (window.haptic) window.haptic('light');
    if (isAudioTrack(currentTrack) && activeAudio && activeAudio.currentTime > 3) {
      activeAudio.currentTime = 0;
      updateProgressDOM();
      return;
    }
    const list = getPlayQueue();
    if (!list.length) return;
    const curIdx = list.findIndex((t) => t.id === currentTrack?.id);
    const prevIdx = curIdx >= 0 ? (curIdx - 1 + list.length) % list.length : 0;
    currentTrack = list[prevIdx];
    synthStep = 0;
    synthElapsedBeforePause = 0;
    synthStartedAt = 0;
    if (isPlaying) {
      playCurrentTrack();
    } else {
      loadEqForCurrentTrack();
      refreshMusicUI();
      updateMiniPlayer();
    }
  }

  // ---- Visualizer & Progress Loop ----
  function startUiTimers() {
    if (!uiTickTimer) uiTickTimer = setInterval(updateProgressDOM, 500);
    if (!vizRaf) {
      const drawViz = () => {
        vizRaf = requestAnimationFrame(drawViz);
        renderVisualizerFrame();
      };
      vizRaf = requestAnimationFrame(drawViz);
    }
  }

  function stopUiTimers() {
    if (uiTickTimer) { clearInterval(uiTickTimer); uiTickTimer = null; }
    if (vizRaf) { cancelAnimationFrame(vizRaf); vizRaf = 0; }
  }

  function renderVisualizerFrame() {
    const canvas = document.getElementById('music-viz-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 240;
    const h = canvas.clientHeight || 42;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const bars = 32;
    const gap = 3.5;
    const padX = 6;
    const usableW = Math.max(40, w - padX * 2);
    const barW = Math.max(2, (usableW - gap * (bars - 1)) / bars);
    const accent = (currentTrack && currentTrack.accent) || ['#6366f1', '#38bdf8'];
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, accent[0]);
    grad.addColorStop(1, accent[1]);
    ctx.fillStyle = grad;

    let bins = null;
    const usingAnalyser = analyser && isPlaying && activeAudio !== fallbackAudioEl;
    if (usingAnalyser) {
      bins = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(bins);
    }

    const now = performance.now() * 0.004;
    const midY = h * 0.5;
    for (let i = 0; i < bars; i++) {
      // Gentle envelope so edges taper smoothly like a real soundwave
      const norm = i / (bars - 1);
      const env = Math.sin(norm * Math.PI);
      let val = 0.14;
      if (usingAnalyser && bins) {
        const binIdx = Math.min(Math.floor(norm * (bins.length * 0.7)) + 1, bins.length - 1);
        const raw = bins[binIdx] / 255;
        val = Math.max(0.14, Math.min(0.96, raw * 1.1 * (0.45 + 0.55 * env)));
      } else if (isPlaying) {
        val = (0.20 + 0.58 * Math.abs(Math.sin(now * 1.4 + i * 0.42) * Math.cos(now * 0.75 + i * 0.2))) * (0.4 + 0.6 * env);
      } else {
        // Sleek calm centered waveform when paused
        val = (0.16 + 0.24 * Math.abs(Math.sin(i * 0.55 + now * 0.35))) * (0.35 + 0.65 * env);
      }
      const bh = Math.max(4, val * (h - 8));
      const x = padX + i * (barW + gap);
      const y = midY - bh * 0.5;
      ctx.globalAlpha = isPlaying ? 0.92 : 0.48;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, barW, bh, barW * 0.5);
      else ctx.rect(x, y, barW, bh);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function updateProgressDOM() {
    const curEl = document.getElementById('music-time-cur');
    const totEl = document.getElementById('music-time-tot');
    const seekEl = document.getElementById('music-seek');
    if (!curEl || !totEl || !seekEl) return;

    const track = currentTrack || BUILTIN_TRACKS[0];
    if (isAudioTrack(track) && activeAudio) {
      const cur = activeAudio.currentTime || 0;
      const dur = (Number.isFinite(activeAudio.duration) && activeAudio.duration > 0) ? activeAudio.duration : (track.duration || 0);
      curEl.textContent = formatTime(cur);
      totEl.textContent = dur > 0 ? formatTime(dur) : '--:--';
      seekEl.disabled = !(dur > 0);
      seekEl.value = dur > 0 ? String(Math.round((cur / dur) * 1000)) : '0';
    } else {
      const liveElapsed = synthElapsedBeforePause + (isPlaying && synthStartedAt ? (Date.now() - synthStartedAt) / 1000 : 0);
      curEl.textContent = formatTime(liveElapsed);
      totEl.textContent = '∞ Поток';
      seekEl.disabled = true;
      seekEl.value = String(Math.round(((liveElapsed % 60) / 60) * 1000));
    }
  }

  function refreshPlayButtonsOnly() {
    const html = isBuffering ? ICONS.spinner : (isPlaying ? ICONS.pause : ICONS.play);
    const playBtn = document.getElementById('music-play-btn');
    if (playBtn) playBtn.innerHTML = html;
    const miniPlay = document.getElementById('mini-player-play');
    if (miniPlay) miniPlay.innerHTML = html;
  }

  function syncVolumeDOM() {
    const pct = Math.round(volume * 100);
    const slider = document.getElementById('music-vol-slider');
    const valEl = document.getElementById('music-vol-val');
    const muteBtn = document.getElementById('music-mute-btn');
    if (slider) slider.value = String(pct);
    if (valEl) valEl.textContent = `${pct}%`;
    if (muteBtn) muteBtn.innerHTML = getVolIcon(pct);

    const miniVol = document.getElementById('mini-player-vol');
    if (miniVol) miniVol.value = String(pct);
    const miniMute = document.getElementById('mini-player-mute');
    if (miniMute) miniMute.innerHTML = getVolIcon(pct);
  }

  // ---- 10-Band Equalizer Modal (like reference design) ----
  function openEqModal() {
    eqModalOpen = true;
    renderEqModal();
  }

  function closeEqModal() {
    eqModalOpen = false;
    const modal = document.getElementById('music-eq-modal');
    if (modal) modal.hidden = true;
    refreshMusicUI();
  }

  function ensureEqModalContainer() {
    let modal = document.getElementById('music-eq-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-backdrop eq-modal-backdrop';
      modal.id = 'music-eq-modal';
      modal.hidden = true;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeEqModal();
      });
    }
    return modal;
  }

  function updateSingleEqBandDOM(idx) {
    const modal = document.getElementById('music-eq-modal');
    if (!modal) return;
    const col = modal.querySelector(`.eq-band-col[data-band="${idx}"]`);
    if (!col) return;
    const val = clampNum(eqState.gains[idx], -12, 12);
    const pct = ((val + 12) / 24) * 100; // 0% bottom (-12), 100% top (+12)
    const valEl = col.querySelector('.eq-band-val');
    const thumb = col.querySelector('.eq-thumb');
    const fill = col.querySelector('.eq-fill');

    if (valEl) {
      valEl.textContent = formatDb(val);
      valEl.classList.toggle('is-active', eqState.enabled && Math.abs(val) >= 0.25);
    }
    if (thumb) thumb.style.bottom = `${pct}%`;
    if (fill) {
      if (val >= 0) {
        fill.style.bottom = '50%';
        fill.style.height = `${(val / 24) * 100}%`;
      } else {
        fill.style.bottom = `${pct}%`;
        fill.style.height = `${(Math.abs(val) / 24) * 100}%`;
      }
    }
  }

  function renderEqModal() {
    const modal = ensureEqModalContainer();
    modal.hidden = false;

    modal.innerHTML = `
      <div class="eq-sheet ${eqState.enabled ? 'eq-on' : 'eq-off'}" role="dialog" aria-modal="true" aria-label="Эквалайзер">
        <div class="eq-header">
          <div class="eq-title-wrap">
            <span class="eq-title-icon">${ICONS.eq}</span>
            <h2 class="eq-title">Эквалайзер</h2>
          </div>
          <div class="eq-header-btns">
            <button type="button" class="eq-icon-btn eq-power-btn ${eqState.enabled ? 'active' : ''}" id="eq-power-btn" title="Вкл / Выкл эквалайзер">${ICONS.power}</button>
            <button type="button" class="eq-icon-btn" id="eq-reset-btn" title="Сбросить на 0">${ICONS.reset}</button>
            <button type="button" class="eq-icon-btn" id="eq-close-btn" title="Закрыть">${ICONS.close}</button>
          </div>
        </div>

        <div class="eq-sliders-area">
          <div class="eq-scale-col" aria-hidden="true">
            <span>+12</span>
            <span>0</span>
            <span>-12</span>
          </div>
          <div class="eq-bands-grid">
            ${EQ_BANDS.map((b, idx) => {
              const val = clampNum(eqState.gains[idx], -12, 12);
              const pct = ((val + 12) / 24) * 100;
              const fillBottom = val >= 0 ? 50 : pct;
              const fillHeight = (Math.abs(val) / 24) * 100;
              return `
                <div class="eq-band-col" data-band="${idx}">
                  <div class="eq-band-val ${eqState.enabled && Math.abs(val) >= 0.25 ? 'is-active' : ''}">${formatDb(val)}</div>
                  <div class="eq-track-hit" data-band="${idx}">
                    <div class="eq-track">
                      <div class="eq-zero-tick"></div>
                      <div class="eq-fill" style="bottom:${fillBottom}%;height:${fillHeight}%"></div>
                      <div class="eq-thumb" style="bottom:${pct}%"></div>
                    </div>
                  </div>
                  <div class="eq-band-freq">${b.label}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="eq-presets-section">
          <div class="eq-presets-head">
            <span class="eq-presets-label">Пресет</span>
          </div>
          <div class="eq-presets-grid">
            ${EQ_PRESETS.map((p) => `
              <button type="button" class="eq-preset-pill ${eqState.preset === p.id ? 'active' : ''}" data-preset="${p.id}">${p.name}</button>
            `).join('')}
          </div>
        </div>

        <label class="eq-remember-card">
          <div class="eq-remember-left">
            <span class="eq-remember-icon">${ICONS.bookmark}</span>
            <div class="eq-remember-text">
              <div class="eq-remember-title">Запомнить для этого трека</div>
              <div class="eq-remember-sub">Сохранить EQ только для «${esc((currentTrack && currentTrack.title) || 'трека')}»</div>
            </div>
          </div>
          <input type="checkbox" class="eq-switch-input" id="eq-remember-toggle" ${eqState.rememberTrack ? 'checked' : ''} />
          <span class="eq-switch-track"><span class="eq-switch-knob"></span></span>
        </label>
      </div>
    `;

    // Power / Reset / Close
    modal.querySelector('#eq-power-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      eqState.enabled = !eqState.enabled;
      applyEqToAudioGraph();
      persistEqState();
      renderEqModal();
    });

    modal.querySelector('#eq-reset-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      eqState.preset = 'flat';
      eqState.gains = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      applyEqToAudioGraph();
      persistEqState();
      renderEqModal();
    });

    modal.querySelector('#eq-close-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      closeEqModal();
    });

    // Presets
    modal.querySelectorAll('.eq-preset-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        const presetId = btn.dataset.preset;
        const found = EQ_PRESETS.find((p) => p.id === presetId);
        eqState.preset = presetId;
        if (found && found.gains) {
          eqState.gains = [...found.gains];
        }
        eqState.enabled = true;
        applyEqToAudioGraph();
        persistEqState();
        renderEqModal();
      });
    });

    // Remember per track toggle
    modal.querySelector('#eq-remember-toggle')?.addEventListener('change', (e) => {
      if (window.haptic) window.haptic('selection');
      eqState.rememberTrack = !!e.target.checked;
      persistEqState();
    });

    // Smooth vertical pointer-drag sliders (works on iOS touch & desktop mouse)
    modal.querySelectorAll('.eq-track-hit').forEach((hitEl) => {
      const idx = Number(hitEl.dataset.band);
      const trackEl = hitEl.querySelector('.eq-track');

      const setFromClientY = (clientY) => {
        const rect = trackEl.getBoundingClientRect();
        const ratio = clampNum(1 - (clientY - rect.top) / rect.height, 0, 1);
        const rawDb = (ratio * 24) - 12;
        const snapped = Math.round(rawDb * 2) / 2; // 0.5 dB steps
        eqState.gains[idx] = snapped;
        if (!eqState.enabled) {
          eqState.enabled = true;
          modal.querySelector('.eq-sheet')?.classList.replace('eq-off', 'eq-on');
          modal.querySelector('#eq-power-btn')?.classList.add('active');
        }
        if (eqState.preset !== 'custom') {
          eqState.preset = 'custom';
          modal.querySelectorAll('.eq-preset-pill').forEach((p) => {
            p.classList.toggle('active', p.dataset.preset === 'custom');
          });
        }
        updateSingleEqBandDOM(idx);
        applyEqToAudioGraph();
      };

      hitEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        hitEl.setPointerCapture(e.pointerId);
        setFromClientY(e.clientY);
      });
      hitEl.addEventListener('pointermove', (e) => {
        if (e.buttons === 0 && e.pointerType === 'mouse') return;
        if (!hitEl.hasPointerCapture(e.pointerId)) return;
        setFromClientY(e.clientY);
      });
      const finishDrag = (e) => {
        if (hitEl.hasPointerCapture(e.pointerId)) {
          hitEl.releasePointerCapture(e.pointerId);
        }
        persistEqState();
      };
      hitEl.addEventListener('pointerup', finishDrag);
      hitEl.addEventListener('pointercancel', finishDrag);
    });
  }

  // ---- Persistent Bottom Mini-Player ----
  function updateMiniPlayer() {
    const bar = document.getElementById('mini-player');
    if (!bar) return;

    const onMusicTab = window.getActiveMode && window.getActiveMode() === 'music';
    const shouldShow = hasStartedOnce && !onMusicTab;
    bar.hidden = !shouldShow;
    document.body.classList.toggle('has-mini-player', shouldShow);

    if (!shouldShow) return;

    const track = currentTrack || BUILTIN_TRACKS[0];
    const titleEl = document.getElementById('mini-player-title');
    const subEl = document.getElementById('mini-player-sub');
    const playBtn = document.getElementById('mini-player-play');
    const eqEl = document.getElementById('mini-player-eq');

    if (titleEl) titleEl.textContent = track.title;
    if (subEl) subEl.textContent = track.artist;
    if (playBtn) playBtn.innerHTML = isBuffering ? ICONS.spinner : (isPlaying ? ICONS.pause : ICONS.play);
    if (eqEl) {
      eqEl.classList.toggle('playing', isPlaying);
      if (track.coverUrl) {
        eqEl.style.background = `url("${track.coverUrl}") center/cover no-repeat`;
      } else {
        eqEl.style.background = `linear-gradient(135deg, ${track.accent[0]}, ${track.accent[1]})`;
      }
    }
    syncVolumeDOM();
  }

  function wireMiniPlayerOnce() {
    const bar = document.getElementById('mini-player');
    if (!bar || bar.dataset.wired) return;
    bar.dataset.wired = '1';

    // Replace static button glyphs with crisp SVGs
    const prevBtn = document.getElementById('mini-player-prev');
    const playBtn = document.getElementById('mini-player-play');
    const nextBtn = document.getElementById('mini-player-next');
    const muteBtn = document.getElementById('mini-player-mute');
    const closeBtn = document.getElementById('mini-player-close');
    if (prevBtn) prevBtn.innerHTML = ICONS.prev;
    if (playBtn) playBtn.innerHTML = ICONS.play;
    if (nextBtn) nextBtn.innerHTML = ICONS.next;
    if (muteBtn) muteBtn.innerHTML = getVolIcon(Math.round(volume * 100));
    if (closeBtn) closeBtn.innerHTML = ICONS.close;

    document.getElementById('mini-player-info')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      if (window.switchMode) window.switchMode('music');
    });
    prevBtn?.addEventListener('click', () => prevTrack());
    playBtn?.addEventListener('click', () => togglePlay());
    nextBtn?.addEventListener('click', () => nextTrack());
    closeBtn?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      stopPlayback(true);
    });
    muteBtn?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      applyVolume(volume > 0.02 ? 0 : lastNonZeroVol);
    });
    document.getElementById('mini-player-vol')?.addEventListener('input', (e) => {
      applyVolume(Number(e.target.value) / 100);
    });
  }

  // ---- Main Music Tab UI ----
  function refreshMusicUI() {
    if (window.getActiveMode && window.getActiveMode() === 'music') {
      renderMusicTab();
    }
    updateMiniPlayer();
  }

  function renderTrackRows(list, mode) {
    if (mode === 'discover') {
      if (onlineLoading) return '<div class="music-empty">Ищем треки в каталоге…</div>';
      if (onlineError) return `<div class="music-empty">${esc(onlineError)}</div>`;
      if (!list.length) return '<div class="music-empty">Ничего не найдено. Попробуй другой запрос или выбери жанр выше.</div>';
    } else if (mode === 'custom' && !list.length) {
      return `
        <div class="music-empty">
          В «Моих» пока пусто. Найди трек во вкладке <b>«Поиск»</b> и нажми кнопку скачивания, чтобы сохранить его сюда — или загрузи свой MP3 с устройства.
        </div>
      `;
    }

    return list.map((t) => {
      const active = currentTrack && (currentTrack.id === t.id || (t.audiusId && currentTrack.audiusId === t.audiusId));
      const saved = isSavedInLibrary(t);
      const isDl = downloadingIds.has(t.id);
      const coverStyle = t.coverUrl
        ? `background-image:url('${esc(t.coverUrl)}');background-size:cover;background-position:center;`
        : `background:linear-gradient(135deg, ${t.accent[0]}, ${t.accent[1]});`;

      return `
        <div class="music-row ${active ? 'active' : ''}" data-track-id="${esc(t.id)}" data-list-mode="${mode}">
          <div class="music-row-dot" style="${coverStyle}">
            ${active && isPlaying ? '<div class="music-eq music-eq-sm playing"><span></span><span></span><span></span></div>' : (t.coverUrl ? '' : ICONS.note)}
          </div>
          <div class="music-row-info">
            <div class="music-row-title">${esc(t.title)}</div>
            <div class="music-row-sub">${esc(t.artist)}${t.isOfflineCached ? ' · офлайн' : ''}</div>
          </div>
          <span class="music-row-dur">${esc(t.durationLabel)}</span>
          ${mode === 'discover' ? `
            <button type="button" class="music-row-save ${saved ? 'saved' : ''}" data-save-id="${esc(t.id)}" title="${saved ? 'Уже в Моих' : 'Скачать в Мои'}" ${isDl ? 'disabled' : ''}>
              ${isDl ? ICONS.spinner : (saved ? ICONS.check : ICONS.download)}
            </button>
          ` : ''}
          ${mode === 'custom' ? `
            <button type="button" class="music-row-del" data-del-id="${esc(t.id)}" title="Удалить трек" aria-label="Удалить">${ICONS.close}</button>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function renderMusicTab() {
    const content = document.getElementById('content');
    if (!content) return;

    if (!onlineLoadedOnce && activeFilter === 'discover') {
      fetchAudiusTracks('');
    }

    const track = currentTrack || BUILTIN_TRACKS[0];
    const volPct = Math.round(volume * 100);
    const coverStyle = track.coverUrl
      ? `background-image:url('${esc(track.coverUrl)}');background-size:cover;background-position:center;`
      : `background:linear-gradient(135deg, ${track.accent[0]}, ${track.accent[1]});`;

    const activeList = activeFilter === 'discover'
      ? onlineResults
      : activeFilter === 'custom'
        ? userTracks
        : BUILTIN_TRACKS;

    const badgeText = track.isOfflineCached ? 'ОФЛАЙН' : track.isOnline ? 'ONLINE' : track.isCustom ? 'МОЙ' : 'LO-FI';
    const eqBoosted = isEqActiveBoost();

    content.innerHTML = `
      <div class="music-panel">
        <!-- Now Playing + Volume & EQ Card -->
        <section class="card music-player-card">
          <div class="music-now-top">
            <div class="music-cover" style="${coverStyle}">
              <div class="music-eq ${isPlaying ? 'playing' : ''}" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
            </div>
            <div class="music-meta">
              <div class="music-title">${esc(track.title)}</div>
              <div class="music-artist">${esc(track.artist)}</div>
            </div>
            <span class="music-badge">${badgeText}</span>
          </div>

          <canvas class="music-viz-canvas" id="music-viz-canvas"></canvas>

          <div class="music-progress-wrap">
            <input type="range" class="music-seek" id="music-seek" min="0" max="1000" value="0" ${isAudioTrack(track) ? '' : 'disabled'} />
            <div class="music-times">
              <span id="music-time-cur">0:00</span>
              <span id="music-time-tot">${isAudioTrack(track) ? esc(track.durationLabel) : '∞ Поток'}</span>
            </div>
          </div>

          <div class="music-controls">
            <button type="button" class="music-ctl-btn ${shuffleOn ? 'active' : ''}" id="music-shuffle-btn" title="Случайный порядок" aria-label="Случайный порядок">${ICONS.shuffle}</button>
            <button type="button" class="music-ctl-btn" id="music-prev-btn" title="Предыдущий" aria-label="Предыдущий">${ICONS.prev}</button>
            <button type="button" class="music-play-btn" id="music-play-btn" aria-label="${isPlaying ? 'Пауза' : 'Играть'}">${isBuffering ? ICONS.spinner : (isPlaying ? ICONS.pause : ICONS.play)}</button>
            <button type="button" class="music-ctl-btn" id="music-next-btn" title="Следующий" aria-label="Следующий">${ICONS.next}</button>
            <button type="button" class="music-ctl-btn ${repeatOne ? 'active' : ''}" id="music-repeat-btn" title="Повтор трека" aria-label="Повтор трека">${ICONS.repeat}</button>
          </div>

          <!-- Volume, Equalizer & Upload -->
          <div class="music-settings-box">
            <div class="music-vol-row">
              <button type="button" class="music-mute-btn" id="music-mute-btn" title="Без звука">${getVolIcon(volPct)}</button>
              <button type="button" class="music-step-btn" id="music-vol-down" aria-label="Тише">−</button>
              <input type="range" class="music-vol-slider" id="music-vol-slider" min="0" max="100" step="1" value="${volPct}" aria-label="Громкость" />
              <button type="button" class="music-step-btn" id="music-vol-up" aria-label="Громче">+</button>
              <span class="music-vol-val" id="music-vol-val">${volPct}%</span>
            </div>

            <div class="music-toggles-row">
              <button type="button" class="music-eq-open-btn ${eqBoosted ? 'active' : ''}" id="music-open-eq-btn">
                ${ICONS.eq}
                <span>Эквалайзер</span>
                ${eqBoosted ? '<span class="music-eq-dot"></span>' : ''}
              </button>
              <button type="button" class="music-chip-toggle ${warmFilter ? 'active' : ''}" id="music-warm-btn">
                Lo-Fi фильтр: <b>${warmFilter ? 'Вкл' : 'Выкл'}</b>
              </button>
              <label class="music-upload-btn">
                ${ICONS.upload}
                <span>MP3</span>
                <input type="file" id="music-file-input" accept="audio/*,.mp3,.m4a,.wav,.ogg" multiple hidden />
              </label>
            </div>
          </div>
        </section>

        <!-- Catalog & Library Card -->
        <section class="card music-library-card">
          <div class="music-lib-head">
            <div class="music-lib-title">Музыка</div>
            <div class="music-filters">
              <button type="button" class="music-filter-btn ${activeFilter === 'discover' ? 'active' : ''}" data-filter="discover">Поиск</button>
              <button type="button" class="music-filter-btn ${activeFilter === 'custom' ? 'active' : ''}" data-filter="custom">Мои (${userTracks.length})</button>
              <button type="button" class="music-filter-btn ${activeFilter === 'lofi' ? 'active' : ''}" data-filter="lofi">Lo-Fi (${BUILTIN_TRACKS.length})</button>
            </div>
          </div>

          ${activeFilter === 'discover' ? `
            <form class="music-search-form" id="music-search-form">
              <input type="search" class="field-input music-search-input" id="music-search-input" value="${esc(onlineQuery)}" placeholder="Поиск треков и артистов…" autocomplete="off" />
              <button type="submit" class="music-search-btn">Найти</button>
            </form>
            <div class="music-genre-chips">
              ${QUICK_GENRES.map((g) => `
                <button type="button" class="music-genre-chip ${onlineQuery.toLowerCase() === g.query ? 'active' : ''}" data-genre-q="${esc(g.query)}">${g.label}</button>
              `).join('')}
            </div>
          ` : ''}

          <div class="music-list">
            ${renderTrackRows(activeList, activeFilter)}
          </div>
        </section>
      </div>
    `;

    // Bind player controls
    document.getElementById('music-play-btn')?.addEventListener('click', togglePlay);
    document.getElementById('music-prev-btn')?.addEventListener('click', prevTrack);
    document.getElementById('music-next-btn')?.addEventListener('click', () => nextTrack(false));

    document.getElementById('music-shuffle-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      shuffleOn = !shuffleOn;
      localStorage.setItem(SHUFFLE_KEY, shuffleOn ? '1' : '0');
      renderMusicTab();
    });

    document.getElementById('music-repeat-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      repeatOne = !repeatOne;
      localStorage.setItem(REPEAT_KEY, repeatOne ? '1' : '0');
      renderMusicTab();
    });

    document.getElementById('music-mute-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      applyVolume(volume > 0.02 ? 0 : lastNonZeroVol);
    });

    document.getElementById('music-vol-down')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      applyVolume(Math.round((volume - 0.1) * 100) / 100);
    });

    document.getElementById('music-vol-up')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      applyVolume(Math.round((volume + 0.1) * 100) / 100);
    });

    document.getElementById('music-vol-slider')?.addEventListener('input', (e) => {
      applyVolume(Number(e.target.value) / 100);
    });

    document.getElementById('music-open-eq-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      ensureAudioEngine();
      openEqModal();
    });

    document.getElementById('music-warm-btn')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      applyWarmFilter(!warmFilter);
    });

    document.getElementById('music-file-input')?.addEventListener('change', (e) => {
      handleFileUpload(e.target.files);
      e.target.value = '';
    });

    document.getElementById('music-seek')?.addEventListener('input', (e) => {
      if (isAudioTrack(currentTrack) && activeAudio && activeAudio.duration > 0) {
        activeAudio.currentTime = (Number(e.target.value) / 1000) * activeAudio.duration;
        updateProgressDOM();
      }
    });

    document.getElementById('music-search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (window.haptic) window.haptic('light');
      const val = document.getElementById('music-search-input')?.value || '';
      fetchAudiusTracks(val);
    });

    content.querySelectorAll('.music-genre-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        fetchAudiusTracks(chip.dataset.genreQ || '');
      });
    });

    content.querySelectorAll('.music-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        activeFilter = btn.dataset.filter;
        renderMusicTab();
      });
    });

    content.querySelectorAll('.music-row').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.music-row-del') || e.target.closest('.music-row-save')) return;
        const id = row.dataset.trackId;
        const mode = row.dataset.listMode;
        const pool = mode === 'discover' ? onlineResults : mode === 'custom' ? userTracks : BUILTIN_TRACKS;
        const found = pool.find((t) => t.id === id);
        if (found) selectAndPlay(found);
      });
    });

    content.querySelectorAll('.music-row-save').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.haptic) window.haptic('medium');
        const id = btn.dataset.saveId;
        const found = onlineResults.find((t) => t.id === id);
        if (found) saveOnlineTrackToLibrary(found);
      });
    });

    content.querySelectorAll('.music-row-del').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.haptic) window.haptic('light');
        removeUserTrack(btn.dataset.delId);
      });
    });

    updateProgressDOM();
    renderVisualizerFrame();
    updateMiniPlayer();
  }

  window.renderMusicTab = renderMusicTab;
  window.updateMusicMiniPlayer = updateMiniPlayer;

  window.addEventListener('DOMContentLoaded', () => {
    wireMiniPlayerOnce();
    loadUserTracks();
  });
})();
