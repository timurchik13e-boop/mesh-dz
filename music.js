/* =====================================================================
   МЭШ Дневник — Музыкальная библиотека + Онлайн-поиск (SoundCloud/Audius) v3.5
   - Онлайн-поиск полных треков и «Тренды» через Audius Public API (без ключей)
   - Скачивание/сохранение найденных треков прямо в библиотеку сайта (IndexedDB)
   - Загрузка своих MP3 / M4A / WAV с устройства + 6 встроенных Lo-Fi/Chill треков
   - Плавная громкость через GainNode (работает и на iPhone / Telegram Mini App)
   - Постоянный мини-плеер внизу (не прерывается при смене вкладок)
   ===================================================================== */
(function () {
  const VOL_KEY = 'mesh_music_vol_v1';
  const WARM_KEY = 'mesh_music_warm_v1';
  const REPEAT_KEY = 'mesh_music_repeat_v1';
  const SHUFFLE_KEY = 'mesh_music_shuffle_v1';
  const DB_NAME = 'mesh_music_db_v1';
  const DB_STORE = 'tracks';
  const AUDIUS_API = 'https://api.audius.co/v1';
  const AUDIUS_APP = 'mesh_dz';

  const QUICK_GENRES = [
    { label: '🔥 Тренды', query: '' },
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

  // ---- State ----
  let userTracks = [];        // Saved in IndexedDB (uploaded MP3s + downloaded/saved online tracks)
  let onlineResults = [];     // Current Audius search / trending tracks
  let onlineQuery = '';
  let onlineLoading = false;
  let onlineError = '';
  let onlineLoadedOnce = false;
  let downloadingIds = new Set();

  let activeFilter = 'discover'; // 'discover' | 'custom' | 'lofi'
  let currentTrack = BUILTIN_TRACKS[0];
  let isPlaying = false;
  let isBuffering = false;
  let hasStartedOnce = false;
  let volume = clampNum(parseFloat(localStorage.getItem(VOL_KEY) ?? '0.72'), 0, 1);
  let lastNonZeroVol = volume > 0.05 ? volume : 0.72;
  let warmFilter = localStorage.getItem(WARM_KEY) === '1';
  let repeatOne = localStorage.getItem(REPEAT_KEY) === '1';
  let shuffleOn = localStorage.getItem(SHUFFLE_KEY) === '1';

  // Web Audio graph
  let audioCtx = null;
  let masterGain = null;
  let masterFilter = null;
  let analyser = null;
  let audioEl = null;          // CORS-enabled <audio> routed through Web Audio GainNode
  let fallbackAudioEl = null;  // Plain <audio> fallback if a node lacks CORS headers
  let activeAudio = null;
  let mediaSourceNode = null;
  let activeObjectUrl = null;

  // Procedural synth scheduler state
  let synthTimer = null;
  let synthStep = 0;
  let synthStartedAt = 0;
  let synthElapsedBeforePause = 0;
  let noiseNodes = [];

  // Visualizer & UI timers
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
    } catch {
      // ignore if storage unavailable
    }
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
    } catch (err) {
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
      // Try to download full MP3 blob right into IndexedDB for offline playback!
      const resp = await fetch(track.streamUrl);
      if (resp.ok) {
        const b = await resp.blob();
        if (b && b.size > 10000) downloadedBlob = b;
      }
    } catch {
      // Fallback: save stream reference in library even if CORS blocks blob fetch
    }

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
        window.showToast(downloadedBlob ? 'Скачано в «Мои» (работает офлайн!)' : 'Добавлено в «Мои»');
      }
    } catch {
      // If IndexedDB quota exceeded for huge blob, save stream metadata only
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
      } catch {
        // quota exceeded
      }
    }
    if (added > 0) {
      if (window.showToast) window.showToast(added === 1 ? 'Трек добавлен в «Мои»' : `Добавлено треков: ${added}`);
      activeFilter = 'custom';
      refreshMusicUI();
      if (!isPlaying && firstTrack) {
        selectAndPlay(firstTrack);
      }
    } else if (window.showToast) {
      window.showToast('Выбери аудиофайл (MP3, M4A, WAV, OGG)');
    }
  }

  async function removeUserTrack(id) {
    const wasCurrent = currentTrack && currentTrack.id === id;
    if (wasCurrent) stopPlayback(false);
    userTracks = userTracks.filter((t) => t.id !== id);
    try {
      await deleteUserTrackFromDb(id);
    } catch {}
    if (wasCurrent) currentTrack = BUILTIN_TRACKS[0];
    if (window.showToast) window.showToast('Трек удалён из библиотеки');
    refreshMusicUI();
    updateMiniPlayer();
  }

  // ---- Web Audio Engine Setup ----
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
      // If primary CORS <audio> failed on an online stream, automatically retry with plain fallbackAudioEl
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
      masterFilter.frequency.value = warmFilter ? 1250 : 14000;
      masterFilter.Q.value = 0.7;

      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.18;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = volume;

      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.8;

      masterFilter.connect(compressor);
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
    if (audioEl && !mediaSourceNode) {
      audioEl.volume = volume;
    }
    if (fallbackAudioEl) {
      fallbackAudioEl.volume = volume;
    }
    syncVolumeDOM();
  }

  function applyWarmFilter(enabled) {
    warmFilter = !!enabled;
    localStorage.setItem(WARM_KEY, warmFilter ? '1' : '0');
    if (masterFilter && audioCtx) {
      masterFilter.frequency.setTargetAtTime(warmFilter ? 1250 : 14000, audioCtx.currentTime, 0.06);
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
      if (track.vinyl && Math.random() < 0.00045) {
        sample += (Math.random() * 2 - 1) * 0.45;
      }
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
        // Retry on fallbackAudioEl if CORS blocked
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
      refreshMusicUI();
      updateMiniPlayer();
    }
  }

  // ---- Visualizer & Progress Loop ----
  function startUiTimers() {
    if (!uiTickTimer) {
      uiTickTimer = setInterval(updateProgressDOM, 500);
    }
    if (!vizRaf) {
      const drawViz = () => {
        vizRaf = requestAnimationFrame(drawViz);
        renderVisualizerFrame();
      };
      vizRaf = requestAnimationFrame(drawViz);
    }
  }

  function stopUiTimers() {
    if (uiTickTimer) {
      clearInterval(uiTickTimer);
      uiTickTimer = null;
    }
    if (vizRaf) {
      cancelAnimationFrame(vizRaf);
      vizRaf = 0;
    }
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

    const bars = 20;
    const gap = 4;
    const barW = (w - gap * (bars - 1)) / bars;
    const accent = (currentTrack && currentTrack.accent) || ['#6366f1', '#38bdf8'];
    const grad = ctx.createLinearGradient(0, h, 0, 0);
    grad.addColorStop(0, accent[0]);
    grad.addColorStop(1, accent[1]);
    ctx.fillStyle = grad;

    let bins = null;
    const usingAnalyser = analyser && isPlaying && activeAudio !== fallbackAudioEl;
    if (usingAnalyser) {
      bins = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(bins);
    }

    const now = performance.now() * 0.005;
    for (let i = 0; i < bars; i++) {
      let val = 0.1;
      if (usingAnalyser && bins) {
        const raw = bins[Math.min(i + 1, bins.length - 1)] / 255;
        val = Math.max(0.12, Math.min(1, raw * 1.15));
      } else if (isPlaying) {
        val = 0.22 + 0.45 * Math.abs(Math.sin(now * 1.3 + i * 0.55) * Math.cos(now * 0.7 + i * 0.25));
      } else {
        val = 0.12 + 0.04 * Math.sin(now * 0.5 + i * 0.45);
      }
      const bh = Math.max(4, val * h);
      const x = i * (barW + gap);
      const y = h - bh;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, barW, bh, 3);
      else ctx.rect(x, y, barW, bh);
      ctx.fill();
    }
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
    const playBtn = document.getElementById('music-play-btn');
    if (playBtn) playBtn.textContent = isBuffering ? '⋯' : (isPlaying ? '❚❚' : '▶');
    const miniPlay = document.getElementById('mini-player-play');
    if (miniPlay) miniPlay.textContent = isBuffering ? '⋯' : (isPlaying ? '❚❚' : '▶');
  }

  function syncVolumeDOM() {
    const pct = Math.round(volume * 100);
    const slider = document.getElementById('music-vol-slider');
    const valEl = document.getElementById('music-vol-val');
    const muteBtn = document.getElementById('music-mute-btn');
    if (slider) slider.value = String(pct);
    if (valEl) valEl.textContent = `${pct}%`;
    if (muteBtn) muteBtn.textContent = pct === 0 ? '🔇' : pct < 45 ? '🔉' : '🔊';

    const miniVol = document.getElementById('mini-player-vol');
    if (miniVol) miniVol.value = String(pct);
    const miniMute = document.getElementById('mini-player-mute');
    if (miniMute) miniMute.textContent = pct === 0 ? '🔇' : pct < 45 ? '🔉' : '🔊';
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
    if (playBtn) playBtn.textContent = isBuffering ? '⋯' : (isPlaying ? '❚❚' : '▶');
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

    document.getElementById('mini-player-info')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('selection');
      if (window.switchMode) window.switchMode('music');
    });
    document.getElementById('mini-player-prev')?.addEventListener('click', () => prevTrack());
    document.getElementById('mini-player-play')?.addEventListener('click', () => togglePlay());
    document.getElementById('mini-player-next')?.addEventListener('click', () => nextTrack());
    document.getElementById('mini-player-close')?.addEventListener('click', () => {
      if (window.haptic) window.haptic('light');
      stopPlayback(true);
    });
    document.getElementById('mini-player-mute')?.addEventListener('click', () => {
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
      if (onlineLoading) {
        return '<div class="music-empty">Ищем треки в каталоге…</div>';
      }
      if (onlineError) {
        return `<div class="music-empty">${esc(onlineError)}</div>`;
      }
      if (!list.length) {
        return '<div class="music-empty">Ничего не найдено. Попробуй другой запрос или выбери жанр выше.</div>';
      }
    } else if (mode === 'custom' && !list.length) {
      return `
        <div class="music-empty">
          В «Моих» пока пусто. Найди любой трек во вкладке <b>«Поиск»</b> и нажми <b>⬇</b>, чтобы скачать его прямо сюда — или загрузи свой MP3 с устройства.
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
            ${active && isPlaying ? '<div class="music-eq music-eq-sm playing"><span></span><span></span><span></span></div>' : (t.coverUrl ? '' : '<span>♪</span>')}
          </div>
          <div class="music-row-info">
            <div class="music-row-title">${esc(t.title)}</div>
            <div class="music-row-sub">${esc(t.artist)}${t.isOfflineCached ? ' · офлайн' : ''}</div>
          </div>
          <span class="music-row-dur">${esc(t.durationLabel)}</span>
          ${mode === 'discover' ? `
            <button type="button" class="music-row-save ${saved ? 'saved' : ''}" data-save-id="${esc(t.id)}" title="${saved ? 'Уже в Моих' : 'Скачать в Мои'}" ${isDl ? 'disabled' : ''}>
              ${isDl ? '⋯' : (saved ? '✓' : '⬇')}
            </button>
          ` : ''}
          ${mode === 'custom' ? `
            <button type="button" class="music-row-del" data-del-id="${esc(t.id)}" title="Удалить трек" aria-label="Удалить">✕</button>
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

    content.innerHTML = `
      <div class="music-panel">
        <!-- Now Playing + Volume Settings Card -->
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
            <button type="button" class="music-ctl-btn ${shuffleOn ? 'active' : ''}" id="music-shuffle-btn" title="Случайный порядок" aria-label="Случайный порядок">🔀</button>
            <button type="button" class="music-ctl-btn" id="music-prev-btn" title="Предыдущий" aria-label="Предыдущий">⏮</button>
            <button type="button" class="music-play-btn" id="music-play-btn" aria-label="${isPlaying ? 'Пауза' : 'Играть'}">${isBuffering ? '⋯' : (isPlaying ? '❚❚' : '▶')}</button>
            <button type="button" class="music-ctl-btn" id="music-next-btn" title="Следующий" aria-label="Следующий">⏭</button>
            <button type="button" class="music-ctl-btn ${repeatOne ? 'active' : ''}" id="music-repeat-btn" title="Повтор трека" aria-label="Повтор трека">🔁</button>
          </div>

          <!-- Volume & Sound Settings -->
          <div class="music-settings-box">
            <div class="music-vol-row">
              <button type="button" class="music-mute-btn" id="music-mute-btn" title="Без звука">${volPct === 0 ? '🔇' : volPct < 45 ? '🔉' : '🔊'}</button>
              <button type="button" class="music-step-btn" id="music-vol-down" aria-label="Тише">−</button>
              <input type="range" class="music-vol-slider" id="music-vol-slider" min="0" max="100" step="1" value="${volPct}" aria-label="Громкость" />
              <button type="button" class="music-step-btn" id="music-vol-up" aria-label="Громче">+</button>
              <span class="music-vol-val" id="music-vol-val">${volPct}%</span>
            </div>

            <div class="music-toggles-row">
              <button type="button" class="music-chip-toggle ${warmFilter ? 'active' : ''}" id="music-warm-btn">
                Тёплый Lo-Fi: <b>${warmFilter ? 'Вкл' : 'Выкл'}</b>
              </button>
              <label class="music-upload-btn">
                + Загрузить MP3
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
              <input type="search" class="field-input music-search-input" id="music-search-input" value="${esc(onlineQuery)}" placeholder="Поиск треков и артистов (как SoundCloud)…" autocomplete="off" />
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

    // Search form & genre chips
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

    // Filter tabs
    content.querySelectorAll('.music-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.haptic) window.haptic('selection');
        activeFilter = btn.dataset.filter;
        renderMusicTab();
      });
    });

    // Track clicks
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

    // Save/Download online track to "Мои"
    content.querySelectorAll('.music-row-save').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.haptic) window.haptic('medium');
        const id = btn.dataset.saveId;
        const found = onlineResults.find((t) => t.id === id);
        if (found) saveOnlineTrackToLibrary(found);
      });
    });

    // Delete from "Мои"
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
