/* =====================================================================
   МЭШ Дневник — Встроенная музыкальная библиотека и плеер (v3.4)
   - 6 встроенных Lo-Fi / Chill / Ambient треков (Web Audio API, 100% без обрывов)
   - Загрузка своих MP3 / M4A / WAV / OGG с устройства (сохраняются в IndexedDB)
   - Плавная громкость через GainNode (работает и на iPhone / Telegram Mini App)
   - Постоянный мини-плеер внизу (музыка не прерывается при смене вкладок)
   ===================================================================== */
(function () {
  const VOL_KEY = 'mesh_music_vol_v1';
  const WARM_KEY = 'mesh_music_warm_v1';
  const REPEAT_KEY = 'mesh_music_repeat_v1';
  const SHUFFLE_KEY = 'mesh_music_shuffle_v1';
  const DB_NAME = 'mesh_music_db_v1';
  const DB_STORE = 'tracks';

  // ---- Built-in curated study/chill tracks (Web Audio engine) ----
  // Frequencies in Hz for lush jazz/chill chord voicings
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
        [146.83, 220.00, 261.63, 329.63, 392.00], // Dm9
        [196.00, 246.94, 329.63, 349.23, 440.00], // G13
        [130.81, 196.00, 246.94, 293.66, 329.63], // Cmaj9
        [110.00, 164.81, 207.65, 261.63, 329.63]  // Am9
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
        [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
        [164.81, 196.00, 246.94, 293.66, 392.00], // Em7
        [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
        [130.81, 164.81, 196.00, 246.94, 293.66]  // Cmaj9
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
        [130.81, 196.00, 246.94, 329.63, 392.00], // Cmaj7
        [110.00, 164.81, 196.00, 261.63, 329.63], // Am7
        [174.61, 220.00, 261.63, 329.63, 440.00], // Fmaj7
        [196.00, 246.94, 293.66, 392.00, 440.00]  // G6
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
        [110.00, 164.81, 220.00, 261.63, 329.63], // Am
        [174.61, 220.00, 261.63, 349.23, 440.00], // F
        [130.81, 196.00, 261.63, 329.63, 392.00], // C
        [196.00, 246.94, 293.66, 392.00, 493.88]  // G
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
        [164.81, 246.94, 293.66, 392.00, 440.00], // Em9
        [110.00, 196.00, 246.94, 277.18, 329.63], // A13
        [146.83, 220.00, 277.18, 329.63, 369.99], // Dmaj9
        [123.47, 185.00, 220.00, 293.66, 369.99]  // Bm9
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
        [146.83, 220.00, 261.63, 329.63], // Dm7
        [116.54, 174.61, 220.00, 293.66], // Bbmaj7
        [174.61, 220.00, 261.63, 349.23], // Fmaj7
        [130.81, 196.00, 246.94, 329.63]  // Cmaj7
      ],
      melody: [440.00, 523.25, 587.33, 698.46, 880.00],
      vinyl: 0,
      rain: 0.025
    }
  ];

  // ---- State ----
  let userTracks = [];
  let activeFilter = 'all'; // 'all' | 'lofi' | 'custom'
  let currentTrackId = BUILTIN_TRACKS[0].id;
  let isPlaying = false;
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
  let audioEl = null;
  let mediaSourceNode = null;
  let activeObjectUrl = null;

  // Procedural synth scheduler state
  let synthTimer = null;
  let synthStep = 0;
  let synthStartedAt = 0;
  let synthElapsedBeforePause = 0;
  let noiseNodes = [];

  // Visualizer animation frame
  let vizRaf = 0;
  let uiTickTimer = null;

  function clampNum(v, min, max) {
    if (!Number.isFinite(v)) return min;
    return Math.max(min, Math.min(max, v));
  }

  function getAllTracks() {
    return [...userTracks, ...BUILTIN_TRACKS];
  }

  function getFilteredTracks() {
    const all = getAllTracks();
    if (activeFilter === 'custom') return userTracks;
    if (activeFilter === 'lofi') return BUILTIN_TRACKS;
    return all;
  }

  function getCurrentTrack() {
    return getAllTracks().find((t) => t.id === currentTrackId) || BUILTIN_TRACKS[0];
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

  // ---- IndexedDB for user uploaded audio files ----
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
          title: r.title || 'Мой трек',
          artist: r.artist || 'С устройства',
          category: 'custom',
          duration: r.duration || 0,
          durationLabel: r.duration ? formatTime(r.duration) : 'MP3',
          accent: ['#f43f5e', '#fb923c'],
          blob: r.blob,
          isCustom: true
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
    let firstId = null;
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
        duration,
        blob: file,
        addedAt: Date.now()
      };
      try {
        await saveUserTrack(rec);
        userTracks.unshift({
          ...rec,
          category: 'custom',
          durationLabel: duration ? formatTime(duration) : 'MP3',
          accent: ['#f43f5e', '#fb923c'],
          isCustom: true
        });
        if (!firstId) firstId = id;
        added++;
      } catch {
        // quota exceeded
      }
    }
    if (added > 0) {
      if (window.showToast) window.showToast(added === 1 ? 'Трек добавлен в библиотеку' : `Добавлено треков: ${added}`);
      refreshMusicUI();
      if (!isPlaying && firstId) {
        selectAndPlay(firstId);
      }
    } else if (window.showToast) {
      window.showToast('Выбери аудиофайл (MP3, M4A, WAV, OGG)');
    }
  }

  async function removeUserTrack(id) {
    const wasCurrent = currentTrackId === id;
    if (wasCurrent) {
      stopPlayback(false);
    }
    userTracks = userTracks.filter((t) => t.id !== id);
    try {
      await deleteUserTrackFromDb(id);
    } catch {
      // ignore
    }
    if (wasCurrent) {
      currentTrackId = BUILTIN_TRACKS[0].id;
    }
    if (window.showToast) window.showToast('Трек удалён');
    refreshMusicUI();
    updateMiniPlayer();
  }

  // ---- Web Audio Engine Setup ----
  function ensureAudioEngine() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();

      masterFilter = audioCtx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.value = warmFilter ? 1250 : 12000;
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
      audioEl.preload = 'metadata';
      audioEl.playsInline = true;
      audioEl.addEventListener('ended', () => {
        if (repeatOne) {
          audioEl.currentTime = 0;
          audioEl.play().catch(() => {});
        } else {
          nextTrack(true);
        }
      });
      audioEl.addEventListener('timeupdate', updateProgressDOM);
      audioEl.addEventListener('loadedmetadata', updateProgressDOM);

      try {
        mediaSourceNode = audioCtx.createMediaElementSource(audioEl);
        mediaSourceNode.connect(masterFilter);
      } catch {
        // fallback: direct audio volume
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
    syncVolumeDOM();
  }

  function applyWarmFilter(enabled) {
    warmFilter = !!enabled;
    localStorage.setItem(WARM_KEY, warmFilter ? '1' : '0');
    if (masterFilter && audioCtx) {
      masterFilter.frequency.setTargetAtTime(warmFilter ? 1250 : 12000, audioCtx.currentTime, 0.06);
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

    // Pink-ish soft noise + occasional gentle vinyl crackle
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

    const stepSec = (60 / track.bpm) / 2; // eighth-note grid
    synthStartedAt = Date.now();

    const tick = () => {
      if (!isPlaying || !audioCtx) return;
      const t = audioCtx.currentTime + 0.04;
      const barStep = synthStep % 8; // 8 eighth-notes per bar
      const chordIdx = Math.floor(synthStep / 8) % track.chords.length;
      const chord = track.chords[chordIdx];

      // Chord + Bass on beat 1 of each bar
      if (barStep === 0) {
        playChord(chord, t, stepSec * 7.8, track.style);
        playBass(chord[0], t, stepSec * 7.2, track.style);
      }

      if (track.style === 'lofi') {
        if (barStep === 0 || barStep === 5) playKick(t, 0.30);
        if (barStep === 2 || barStep === 6) playSnare(t, 0.10);
        if (barStep % 2 === 1) playHat(t, 0.036);
        if (barStep === 3 && Math.random() < 0.65) {
          const n = track.melody[(synthStep + chordIdx) % track.melody.length];
          playNote(n, t, stepSec * 2.4, 0.085);
        }
        if (barStep === 7 && Math.random() < 0.55) {
          const n = track.melody[(synthStep * 3) % track.melody.length];
          playNote(n, t, stepSec * 1.6, 0.065);
        }
      } else if (track.style === 'rain') {
        if (barStep === 0) playKick(t, 0.16);
        if (barStep === 4) playSnare(t, 0.055);
        if ((barStep === 2 || barStep === 5 || barStep === 7) && Math.random() < 0.6) {
          const n = track.melody[(synthStep + chordIdx * 2) % track.melody.length];
          playNote(n, t, stepSec * 3.2, 0.075);
        }
      } else if (track.style === 'synth') {
        if (barStep === 0 || barStep === 4) playKick(t, 0.32);
        if (barStep === 2 || barStep === 6) playSnare(t, 0.11);
        playHat(t, barStep % 2 === 0 ? 0.03 : 0.045);
        // Synth arpeggio
        const arpNote = track.melody[synthStep % track.melody.length];
        playNote(arpNote, t, stepSec * 0.9, 0.06);
        if (barStep === 4) playBass(chord[0], t, stepSec * 3.6, 'synth');
      } else if (track.style === 'ambient') {
        if ((barStep === 3 || barStep === 6) && Math.random() < 0.55) {
          const n = track.melody[(synthStep + chordIdx) % track.melody.length];
          playNote(n, t, stepSec * 5.2, 0.065);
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

  // ---- Playback Controls ----
  function updateMediaSession(track) {
    try {
      if (!('mediaSession' in navigator)) return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: 'ДЗ МЭШ · Музыка'
      });
      navigator.mediaSession.setActionHandler('play', () => togglePlay());
      navigator.mediaSession.setActionHandler('pause', () => togglePlay());
      navigator.mediaSession.setActionHandler('previoustrack', () => prevTrack());
      navigator.mediaSession.setActionHandler('nexttrack', () => nextTrack());
    } catch {
      // ignore unsupported
    }
  }

  function playCurrentTrack() {
    const track = getCurrentTrack();
    ensureAudioEngine();
    hasStartedOnce = true;
    isPlaying = true;

    if (track.isCustom && track.blob) {
      stopSynthTrack();
      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
        activeObjectUrl = null;
      }
      activeObjectUrl = URL.createObjectURL(track.blob);
      if (audioEl.src !== activeObjectUrl) {
        audioEl.src = activeObjectUrl;
      }
      audioEl.play().catch(() => {});
    } else {
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
      startSynthTrack(track);
    }

    updateMediaSession(track);
    startUiTimers();
    refreshMusicUI();
    updateMiniPlayer();
  }

  function pausePlayback() {
    isPlaying = false;
    const track = getCurrentTrack();
    if (track.isCustom) {
      if (audioEl) audioEl.pause();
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
    if (hideMini) hasStartedOnce = false;
    stopSynthTrack();
    synthStep = 0;
    synthStartedAt = 0;
    synthElapsedBeforePause = 0;
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    stopUiTimers();
    refreshMusicUI();
    updateMiniPlayer();
  }

  function togglePlay() {
    if (window.haptic) window.haptic('light');
    if (isPlaying) {
      pausePlayback();
    } else {
      const track = getCurrentTrack();
      if (track.isCustom && audioEl && audioEl.src && audioEl.currentTime > 0 && !audioEl.ended) {
        ensureAudioEngine();
        isPlaying = true;
        hasStartedOnce = true;
        audioEl.play().catch(() => {});
        startUiTimers();
        refreshMusicUI();
        updateMiniPlayer();
      } else {
        playCurrentTrack();
      }
    }
  }

  function selectAndPlay(trackId) {
    if (window.haptic) window.haptic('selection');
    if (trackId === currentTrackId && isPlaying) {
      pausePlayback();
      return;
    }
    currentTrackId = trackId;
    synthStep = 0;
    synthElapsedBeforePause = 0;
    synthStartedAt = 0;
    playCurrentTrack();
  }

  function nextTrack(auto = false) {
    if (!auto && window.haptic) window.haptic('light');
    const list = getAllTracks();
    if (!list.length) return;
    let nextIdx;
    if (shuffleOn && list.length > 1) {
      const curIdx = list.findIndex((t) => t.id === currentTrackId);
      do {
        nextIdx = Math.floor(Math.random() * list.length);
      } while (nextIdx === curIdx);
    } else {
      const curIdx = list.findIndex((t) => t.id === currentTrackId);
      nextIdx = (curIdx + 1) % list.length;
    }
    currentTrackId = list[nextIdx].id;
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
    const track = getCurrentTrack();
    if (track.isCustom && audioEl && audioEl.currentTime > 3) {
      audioEl.currentTime = 0;
      updateProgressDOM();
      return;
    }
    const list = getAllTracks();
    if (!list.length) return;
    const curIdx = list.findIndex((t) => t.id === currentTrackId);
    const prevIdx = (curIdx - 1 + list.length) % list.length;
    currentTrackId = list[prevIdx].id;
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
    const track = getCurrentTrack();
    const grad = ctx.createLinearGradient(0, h, 0, 0);
    grad.addColorStop(0, track.accent[0]);
    grad.addColorStop(1, track.accent[1]);
    ctx.fillStyle = grad;

    let bins = null;
    if (analyser && isPlaying) {
      bins = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(bins);
    }

    const now = performance.now() * 0.003;
    for (let i = 0; i < bars; i++) {
      let val = 0.1;
      if (isPlaying && bins) {
        const raw = bins[Math.min(i + 1, bins.length - 1)] / 255;
        val = Math.max(0.12, Math.min(1, raw * 1.15));
      } else {
        val = 0.12 + 0.05 * Math.sin(now + i * 0.45);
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

    const track = getCurrentTrack();
    if (track.isCustom && audioEl) {
      const cur = audioEl.currentTime || 0;
      const dur = audioEl.duration || track.duration || 0;
      curEl.textContent = formatTime(cur);
      totEl.textContent = dur > 0 ? formatTime(dur) : '--:--';
      seekEl.disabled = !(dur > 0);
      if (dur > 0) {
        seekEl.value = String(Math.round((cur / dur) * 1000));
      } else {
        seekEl.value = '0';
      }
    } else {
      const liveElapsed = synthElapsedBeforePause + (isPlaying && synthStartedAt ? (Date.now() - synthStartedAt) / 1000 : 0);
      curEl.textContent = formatTime(liveElapsed);
      totEl.textContent = '∞ Поток';
      seekEl.disabled = true;
      seekEl.value = String(Math.round(((liveElapsed % 60) / 60) * 1000));
    }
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

    const track = getCurrentTrack();
    const titleEl = document.getElementById('mini-player-title');
    const subEl = document.getElementById('mini-player-sub');
    const playBtn = document.getElementById('mini-player-play');
    const eqEl = document.getElementById('mini-player-eq');

    if (titleEl) titleEl.textContent = track.title;
    if (subEl) subEl.textContent = track.artist;
    if (playBtn) playBtn.textContent = isPlaying ? '❚❚' : '▶';
    if (eqEl) {
      eqEl.classList.toggle('playing', isPlaying);
      eqEl.style.background = `linear-gradient(135deg, ${track.accent[0]}, ${track.accent[1]})`;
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

  function renderMusicTab() {
    const content = document.getElementById('content');
    if (!content) return;
    const track = getCurrentTrack();
    const list = getFilteredTracks();
    const volPct = Math.round(volume * 100);

    content.innerHTML = `
      <div class="music-panel">
        <!-- Now Playing + Volume Settings Card -->
        <section class="card music-player-card">
          <div class="music-now-top">
            <div class="music-cover" style="background:linear-gradient(135deg, ${track.accent[0]}, ${track.accent[1]})">
              <div class="music-eq ${isPlaying ? 'playing' : ''}" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
            </div>
            <div class="music-meta">
              <div class="music-title">${esc(track.title)}</div>
              <div class="music-artist">${esc(track.artist)}</div>
            </div>
            <span class="music-badge">${track.isCustom ? 'MP3' : 'LIVE'}</span>
          </div>

          <canvas class="music-viz-canvas" id="music-viz-canvas"></canvas>

          <div class="music-progress-wrap">
            <input type="range" class="music-seek" id="music-seek" min="0" max="1000" value="0" ${track.isCustom ? '' : 'disabled'} />
            <div class="music-times">
              <span id="music-time-cur">0:00</span>
              <span id="music-time-tot">${track.isCustom ? esc(track.durationLabel) : '∞ Поток'}</span>
            </div>
          </div>

          <div class="music-controls">
            <button type="button" class="music-ctl-btn ${shuffleOn ? 'active' : ''}" id="music-shuffle-btn" title="Случайный порядок" aria-label="Случайный порядок">🔀</button>
            <button type="button" class="music-ctl-btn" id="music-prev-btn" title="Предыдущий" aria-label="Предыдущий">⏮</button>
            <button type="button" class="music-play-btn" id="music-play-btn" aria-label="${isPlaying ? 'Пауза' : 'Играть'}">${isPlaying ? '❚❚' : '▶'}</button>
            <button type="button" class="music-ctl-btn" id="music-next-btn" title="Следующий" aria-label="Следующий">⏭</button>
            <button type="button" class="music-ctl-btn ${repeatOne ? 'active' : ''}" id="music-repeat-btn" title="Повтор трека" aria-label="Повтор трека">🔁</button>
          </div>

          <!-- Volume & Audio Settings -->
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
                Тёплый Lo-Fi звук: <b>${warmFilter ? 'Вкл' : 'Выкл'}</b>
              </button>
              <label class="music-upload-btn">
                + Добавить свой MP3
                <input type="file" id="music-file-input" accept="audio/*,.mp3,.m4a,.wav,.ogg" multiple hidden />
              </label>
            </div>
          </div>
        </section>

        <!-- Library Track List -->
        <section class="card music-library-card">
          <div class="music-lib-head">
            <div class="music-lib-title">Библиотека</div>
            <div class="music-filters">
              <button type="button" class="music-filter-btn ${activeFilter === 'all' ? 'active' : ''}" data-filter="all">Все (${getAllTracks().length})</button>
              <button type="button" class="music-filter-btn ${activeFilter === 'lofi' ? 'active' : ''}" data-filter="lofi">Lo-Fi (${BUILTIN_TRACKS.length})</button>
              <button type="button" class="music-filter-btn ${activeFilter === 'custom' ? 'active' : ''}" data-filter="custom">Мои (${userTracks.length})</button>
            </div>
          </div>

          <div class="music-list">
            ${list.length === 0 ? `
              <div class="music-empty">
                Пока нет своих треков. Нажми <b>«+ Добавить свой MP3»</b> выше — треки сохранятся в твоём браузере и будут играть даже без интернета.
              </div>
            ` : list.map((t) => {
              const active = t.id === currentTrackId;
              return `
                <div class="music-row ${active ? 'active' : ''}" data-track-id="${esc(t.id)}">
                  <div class="music-row-dot" style="background:linear-gradient(135deg, ${t.accent[0]}, ${t.accent[1]})">
                    ${active && isPlaying ? '<div class="music-eq music-eq-sm playing"><span></span><span></span><span></span></div>' : '<span>♪</span>'}
                  </div>
                  <div class="music-row-info">
                    <div class="music-row-title">${esc(t.title)}</div>
                    <div class="music-row-sub">${esc(t.artist)}</div>
                  </div>
                  <span class="music-row-dur">${esc(t.durationLabel)}</span>
                  ${t.isCustom ? `<button type="button" class="music-row-del" data-del-id="${esc(t.id)}" title="Удалить трек" aria-label="Удалить">✕</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;

    // Bind events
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
      const tr = getCurrentTrack();
      if (tr.isCustom && audioEl && audioEl.duration > 0) {
        audioEl.currentTime = (Number(e.target.value) / 1000) * audioEl.duration;
        updateProgressDOM();
      }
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
        if (e.target.closest('.music-row-del')) return;
        selectAndPlay(row.dataset.trackId);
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

  // Expose API to app.js
  window.renderMusicTab = renderMusicTab;
  window.updateMusicMiniPlayer = updateMiniPlayer;

  window.addEventListener('DOMContentLoaded', () => {
    wireMiniPlayerOnce();
    loadUserTracks();
  });
})();
