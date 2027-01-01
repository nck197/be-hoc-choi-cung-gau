// Hệ thống Âm thanh & Giọng đọc chuẩn Tablet / iPad / iPhone / Android v3.1
// - Kiến trúc 3 tầng chống mất tiếng trên máy tính bảng:
//   1) Web Audio API (fetch + decodeAudioData + AudioBufferSourceNode + LRU cache):
//      Khắc phục triệt để lỗi Safari iPadOS chặn <audio> Range/206 & NotAllowedError khi đọc nối tiếp / Tự chạy!
//   2) Blob URL + <audio playsinline preservesPitch=true> cho tốc độ tùy chỉnh khác 1.0x (có watchdog 1.3s tự chuyển Web Audio nếu đứng)
//   3) Capacitor TextToSpeech (iOS Native) / Web SpeechSynthesis dự phòng cho phép toán động
// - Tự thử lại 1 lần (cache: 'reload') nếu mạng Wi-Fi tablet chập chờn
// - Tự động đặt navigator.audioSession.type = 'playback' & phục hồi AudioContext trạng thái 'interrupted'

import { Capacitor } from '@capacitor/core';
import { TextToSpeech, QueueStrategy } from '@capacitor-community/text-to-speech';
import { AUDIO_MANIFEST } from '../data/audioManifest.js';
import { store } from './storage.js';

const isNative = Capacitor.isNativePlatform();

// WAV im lặng 44 byte dùng để mồi mở khóa phần tử <audio> trên iPadOS Safari / Android Chrome trong thao tác chạm
const SILENT_WAV_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

// Cấu hình tốc độ & khoảng nghỉ theo từng nhóm tuổi (giọng đã cắt sạch khoảng lặng thừa nên chuyển rất nhanh & tự nhiên)
const AGE_SPEED_PROFILES = {
  0: { mp3Rate: 1.00, ttsRate: 0.78, pauseMs: 320, nextDelayMs: 650, labelVi: 'Chậm êm dịu (1–2 tuổi)', labelEn: 'Gentle & slow (Ages 1–2)' },
  1: { mp3Rate: 1.00, ttsRate: 0.80, pauseMs: 300, nextDelayMs: 560, labelVi: 'Chậm rõ (2–3 tuổi)', labelEn: 'Slow & clear (Ages 2–3)' },
  2: { mp3Rate: 1.00, ttsRate: 0.84, pauseMs: 280, nextDelayMs: 460, labelVi: 'Vừa chậm (3–4 tuổi)', labelEn: 'Easy pace (Ages 3–4)' },
  3: { mp3Rate: 1.00, ttsRate: 0.88, pauseMs: 240, nextDelayMs: 360, labelVi: 'Chậm vừa (5–6 tuổi)', labelEn: 'Balanced (Ages 5–6)' },
  4: { mp3Rate: 1.00, ttsRate: 0.94, pauseMs: 200, nextDelayMs: 280, labelVi: 'Vừa phải (7–8 tuổi)', labelEn: 'Moderate (Ages 7–8)' },
  5: { mp3Rate: 1.00, ttsRate: 0.98, pauseMs: 160, nextDelayMs: 210, labelVi: 'Tự nhiên (9–11 tuổi)', labelEn: 'Natural (Ages 9–11)' }
};

export const ANIMAL_SFX_URLS = {
  dog: './audio/sfx_dog.mp3',
  cat: './audio/sfx_cat.mp3',
  duck: './audio/sfx_duck.mp3',
  chicken: './audio/sfx_chicken.mp3',
  cow: './audio/sfx_cow.mp3',
  pig: './audio/sfx_pig.mp3',
  frog: './audio/sfx_frog.mp3',
  sheep: './audio/sfx_sheep.mp3',
  lion: './audio/sfx_lion.mp3',
  elephant: './audio/sfx_elephant.mp3',
  monkey: './audio/sfx_monkey.mp3',
  fish: './audio/sfx_fish.mp3'
};

const MAX_DECODED_CACHE = 80;
const MAX_BLOB_CACHE = 60;
const decodedBufferCache = new Map(); // url -> AudioBuffer (LRU)
const inflightDecode = new Map(); // url -> Promise<AudioBuffer>
const blobUrlCache = new Map(); // url -> blob: string (LRU)
const inflightBlob = new Map(); // url -> Promise<string>

let currentAgeId = null;
let audioCtx = null;
let masterGain = null;
let voicePlayer = null;
let webaudioPrimed = false;
let htmlAudioUnlocked = false;
let unlockingHtmlAudio = false;
let activeHtmlPlaying = false;
let activeClipStop = null;
let activeClipMuteFinish = null;
let speechToken = 0;
let webVoiceCache = {};
let nativeVoiceIndexCache = null;

// Trạng thái theo dõi khi hệ điều hành tablet tạm chặn âm thanh trước lần chạm đầu tiên
let audioBlocked = false;
let blockedListeners = new Set();
let pendingReplayItems = null;
let pendingReplayToken = 0;

function setAudioSessionPlayback() {
  try {
    if (typeof navigator !== 'undefined' && navigator.audioSession) {
      if (navigator.audioSession.type !== 'playback') {
        navigator.audioSession.type = 'playback';
      }
    }
  } catch {
    // Trình duyệt chưa hỗ trợ AudioSession API
  }
}

function setAudioBlocked(nextBlocked) {
  const val = Boolean(nextBlocked);
  if (audioBlocked === val) return;
  audioBlocked = val;
  blockedListeners.forEach((fn) => {
    try {
      fn(audioBlocked);
    } catch {
      // Bỏ qua
    }
  });
}

export function onAudioBlockedChange(fn) {
  blockedListeners.add(fn);
  try {
    fn(audioBlocked);
  } catch {
    // Bỏ qua
  }
  return () => blockedListeners.delete(fn);
}

export function getAudioDiagnostics() {
  return {
    ctxState: audioCtx ? audioCtx.state : 'uninitialized',
    webaudioPrimed,
    htmlAudioUnlocked,
    audioBlocked,
    cachedBuffers: decodedBufferCache.size,
    cachedBlobs: blobUrlCache.size,
    ttsEnabled: Boolean(store.settings.tts),
    sfxEnabled: Boolean(store.settings.sfx),
    hasAudioSession: typeof navigator !== 'undefined' && Boolean(navigator.audioSession)
  };
}

export function setActiveAge(ageId) {
  currentAgeId = typeof ageId === 'number' ? ageId : null;
}

export function clampSpeed(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 1.0;
  return Math.round(Math.min(1.35, Math.max(0.65, n)) * 20) / 20;
}

export function clampAutoDelay(ms) {
  const n = Number(ms);
  if (!Number.isFinite(n)) return 1300;
  return Math.round(Math.min(3000, Math.max(500, n)) / 250) * 250;
}

export function getSpeedProfile() {
  const mode = store.settings.speechSpeedMode || 'auto';
  const autoPlayDelayMs = clampAutoDelay(store.settings.autoPlayDelayMs ?? 1300);

  if (mode === 'custom') {
    const rate = clampSpeed(store.settings.customSpeed ?? 1.0);
    const ttsRate = Math.min(1.45, Math.max(0.55, Number((0.88 * rate).toFixed(2))));
    const pauseMs = Math.round(Math.min(620, Math.max(120, 260 / rate)));
    const nextDelayMs = Math.round(Math.min(860, Math.max(180, 400 / rate)));
    const tag = `${rate.toFixed(2).replace(/\.?0+$/, '')}×`;
    return {
      mode: 'custom',
      mp3Rate: rate,
      ttsRate,
      pauseMs,
      nextDelayMs,
      autoPlayDelayMs,
      labelVi: `Tự chỉnh (${tag})`,
      labelEn: `Custom (${tag})`
    };
  }
  if (mode === 'very_slow') {
    return {
      mode: 'very_slow',
      mp3Rate: 0.80,
      ttsRate: 0.72,
      pauseMs: 460,
      nextDelayMs: 680,
      autoPlayDelayMs,
      labelVi: 'Rất chậm (0.8×)',
      labelEn: 'Very slow (0.8×)'
    };
  }
  if (mode === 'normal') {
    return {
      mode: 'normal',
      mp3Rate: 1.05,
      ttsRate: 0.94,
      pauseMs: 180,
      nextDelayMs: 220,
      autoPlayDelayMs,
      labelVi: 'Nhanh nhẹ (1.05×)',
      labelEn: 'Brisk (1.05×)'
    };
  }
  const age = currentAgeId !== null ? currentAgeId : (store.activeProfile?.preferredAge ?? 0);
  const base = AGE_SPEED_PROFILES[age] || AGE_SPEED_PROFILES[0];
  return { mode: 'auto', ...base, autoPlayDelayMs };
}

export function getSpeedBadgeLabel() {
  const prof = getSpeedProfile();
  const r = prof.mp3Rate;
  const numStr = r === 1 ? '1×' : `${r.toFixed(2).replace(/0$/, '')}×`;
  if (r <= 0.9) return `🐢 ${numStr}`;
  if (r >= 1.1) return `🐇 ${numStr}`;
  return `⚡ ${numStr}`;
}

function ensureAudioCtx() {
  setAudioSessionPlayback();
  try {
    if (!audioCtx || audioCtx.state === 'closed') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 1.0;
        masterGain.connect(audioCtx.destination);
        webaudioPrimed = false;
        audioCtx.onstatechange = () => {
          if (audioCtx && audioCtx.state === 'running') {
            setAudioBlocked(false);
          }
        };
      }
    }
    if (audioCtx && audioCtx.state !== 'running') {
      // Xử lý cả 'suspended' lẫn trạng thái 'interrupted' đặc thù của iPadOS/iOS Safari!
      audioCtx.resume().catch(() => {});
    }
  } catch {
    // Bỏ qua
  }
  return audioCtx;
}

function playSilentWebAudioPulse(ctx) {
  if (!ctx) return;
  try {
    const buf = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0);
    webaudioPrimed = true;
  } catch {
    // Bỏ qua
  }
}

function ensureVoicePlayer() {
  if (!voicePlayer && typeof Audio !== 'undefined') {
    voicePlayer = new Audio();
    voicePlayer.preload = 'auto';
    voicePlayer.playsInline = true;
    try {
      voicePlayer.setAttribute('playsinline', '');
      voicePlayer.setAttribute('webkit-playsinline', '');
    } catch {
      // Bỏ qua
    }
  }
  return voicePlayer;
}

function unlockHtmlAudioInGesture() {
  if (htmlAudioUnlocked || activeHtmlPlaying || unlockingHtmlAudio) return;
  const player = ensureVoicePlayer();
  if (!player) return;
  unlockingHtmlAudio = true;
  try {
    player.muted = false;
    player.src = SILENT_WAV_URI;
    const p = player.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        unlockingHtmlAudio = false;
        htmlAudioUnlocked = true;
        try {
          if (!activeHtmlPlaying) {
            player.pause();
            player.currentTime = 0;
          }
        } catch {
          // Bỏ qua
        }
      }).catch(() => {
        unlockingHtmlAudio = false;
      });
    } else {
      unlockingHtmlAudio = false;
      htmlAudioUnlocked = true;
    }
  } catch {
    unlockingHtmlAudio = false;
  }
}

// Mở khóa & phục hồi âm thanh trong MỌI thao tác chạm trên iPad/Android (capture phase chạy trước onclick)
export function primeAudioInGesture(replayPending = false) {
  setAudioSessionPlayback();
  const ctx = ensureAudioCtx();

  if (ctx && (!webaudioPrimed || ctx.state !== 'running')) {
    playSilentWebAudioPulse(ctx);
    if (ctx.state !== 'running') {
      ctx
        .resume()
        .then(() => {
          if (ctx.state === 'running') {
            setAudioBlocked(false);
          }
        })
        .catch(() => {});
    } else {
      setAudioBlocked(false);
    }
  }

  unlockHtmlAudioInGesture();

  if (!isNative && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.getVoices();
    } catch {
      // Bỏ qua
    }
  }

  if (replayPending && pendingReplayItems && pendingReplayToken === speechToken) {
    const items = pendingReplayItems;
    pendingReplayItems = null;
    setAudioBlocked(false);
    speakSeq(items);
  }
}

export function resumeAudioOnForeground() {
  setAudioSessionPlayback();
  if (audioCtx && audioCtx.state !== 'running' && audioCtx.state !== 'closed') {
    audioCtx
      .resume()
      .then(() => {
        if (audioCtx && audioCtx.state === 'running') {
          setAudioBlocked(false);
        }
      })
      .catch(() => {});
  }
}

let gestureListenersInstalled = false;

export function unlockAudioOnGesture() {
  setAudioSessionPlayback();
  if (gestureListenersInstalled || typeof window === 'undefined') return;
  gestureListenersInstalled = true;

  const onGesture = (ev) => {
    if (audioCtx && audioCtx.state === 'running' && webaudioPrimed && htmlAudioUnlocked && !audioBlocked) {
      return;
    }
    const isUnlockBar = Boolean(ev && ev.target && ev.target.id === 'audio-unlock-bar');
    primeAudioInGesture(isUnlockBar);
  };

  window.addEventListener('touchstart', onGesture, { passive: true, capture: true });
  window.addEventListener('touchend', onGesture, { passive: true, capture: true });
  window.addEventListener('pointerdown', onGesture, { passive: true, capture: true });
  window.addEventListener('click', onGesture, { passive: true, capture: true });
  window.addEventListener('keydown', onGesture, { passive: true, capture: true });
}

function tone(freq, delay, duration, type = 'sine', volume = 0.14) {
  if (!store.settings.sfx) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;

  const schedule = () => {
    if (!store.settings.sfx || ctx.state !== 'running') return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(masterGain || ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.04);
    } catch {
      // Bỏ qua
    }
  };

  if (ctx.state === 'running') {
    schedule();
  } else {
    const t0 = Date.now();
    ctx
      .resume()
      .then(() => {
        if (Date.now() - t0 < 180) schedule();
      })
      .catch(() => {});
  }
}

export function sfx(kind) {
  if (!store.settings.sfx) return;
  if (kind === 'pop') {
    tone(880, 0, 0.07, 'sine', 0.12);
    tone(1320, 0.045, 0.08, 'sine', 0.12);
  } else if (kind === 'flip') {
    tone(660, 0, 0.06, 'triangle', 0.11);
    tone(990, 0.04, 0.07, 'triangle', 0.11);
  } else if (kind === 'good') {
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.07, 0.19, 'triangle', 0.13));
  } else if (kind === 'bad') {
    tone(330, 0, 0.14, 'sine', 0.1);
    tone(262, 0.13, 0.2, 'sine', 0.1);
  } else if (kind === 'sticker') {
    [587, 740, 880, 1175, 1480].forEach((f, i) => tone(f, i * 0.08, 0.22, 'triangle', 0.13));
  } else if (kind === 'win') {
    [523, 659, 784, 659, 784, 1047, 988, 1047, 1319].forEach((f, i) =>
      tone(f, i * 0.095, 0.24, 'triangle', 0.12)
    );
  }
}

export function animalSfx(animalId) {
  if (!store.settings.sfx) return;
  if (animalId && ANIMAL_SFX_URLS[animalId]) {
    playRecordedClip(ANIMAL_SFX_URLS[animalId], speechToken, true).catch(() => {});
    return;
  }
  tone(659, 0, 0.08, 'sine', 0.09);
  tone(880, 0.06, 0.09, 'sine', 0.09);
}

const VI_DIGIT_ALIASES = [
  'số không',
  'số một',
  'số hai',
  'số ba',
  'số bốn',
  'số năm',
  'số sáu',
  'số bảy',
  'số tám',
  'số chín',
  'số mười'
];

export function lookupAudioUrl(text, lang) {
  if (!text || !lang) return null;
  const lang2 = lang.slice(0, 2).toLowerCase();
  const clean = String(text)
    .normalize('NFC')
    .trim()
    .toLowerCase()
    .replace(/[!.,]+$/g, '');
  if (AUDIO_MANIFEST[`${lang2}|${clean}`]) return AUDIO_MANIFEST[`${lang2}|${clean}`];
  if (lang2 === 'vi' && /^\d+$/.test(clean)) {
    const n = parseInt(clean, 10);
    if (n >= 0 && n <= 10) return AUDIO_MANIFEST[`vi|${VI_DIGIT_ALIASES[n]}`] || null;
  }
  if (lang2 === 'en' && clean === '0') {
    return AUDIO_MANIFEST['en|zero'] || null;
  }
  return null;
}

export function muteActivePlayback(muted) {
  if (muted) {
    setAudioBlocked(false);
    pendingReplayItems = null;
    if (activeClipMuteFinish) {
      const fn = activeClipMuteFinish;
      activeClipMuteFinish = null;
      fn();
    }
    if (voicePlayer && activeHtmlPlaying) {
      try {
        voicePlayer.pause();
      } catch {
        // Bỏ qua
      }
    }
    if (isNative) {
      TextToSpeech.stop().catch(() => {});
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Bỏ qua
      }
    }
  } else {
    if (voicePlayer) {
      try {
        voicePlayer.muted = false;
      } catch {
        // Bỏ qua
      }
    }
    primeAudioInGesture(false);
  }
}

function stopVoicePlayer() {
  if (activeClipStop) {
    const fn = activeClipStop;
    activeClipStop = null;
    fn();
  }
  // Không ngắt ngang quá trình mồi silent WAV của voicePlayer khi không có clip thật đang phát
  if (voicePlayer && activeHtmlPlaying) {
    activeHtmlPlaying = false;
    try {
      voicePlayer.pause();
      voicePlayer.onended = null;
      voicePlayer.onerror = null;
      voicePlayer.onloadedmetadata = null;
      voicePlayer.onplay = null;
    } catch {
      // Bỏ qua
    }
  } else {
    activeHtmlPlaying = false;
  }
}

function waitMs(ms, myToken) {
  return new Promise((resolve) => {
    if (ms <= 0 || myToken !== speechToken) {
      resolve();
      return;
    }
    setTimeout(resolve, ms);
  });
}

// Tải dữ liệu MP3 an toàn (tự thử lại 1 lần với cache:'reload' nếu gặp lỗi mạng tạm thời hoặc phản hồi hỏng)
async function fetchMp3ArrayBuffer(url) {
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const resp = await fetch(url, { cache: attempt === 0 ? 'default' : 'reload' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const ct = (resp.headers.get('content-type') || '').toLowerCase();
      if (ct.includes('text/html')) throw new Error('Unexpected HTML response for audio');
      const raw = await resp.arrayBuffer();
      if (!raw || raw.byteLength < 256) throw new Error('Empty audio payload');
      return raw;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Failed to fetch audio');
}

// Giải mã AudioBuffer tương thích cả Promise (Safari mới/Chrome) và callback (iPadOS Safari cũ)
function decodeAudioDataCompat(ctx, arrayBuffer) {
  return new Promise((resolve, reject) => {
    try {
      const copy = arrayBuffer.slice(0);
      let settled = false;
      const onOk = (buf) => {
        if (!settled) {
          settled = true;
          resolve(buf);
        }
      };
      const onErr = (err) => {
        if (!settled) {
          settled = true;
          reject(err || new Error('decodeAudioData failed'));
        }
      };
      const p = ctx.decodeAudioData(copy, onOk, onErr);
      if (p && typeof p.then === 'function') {
        p.then(onOk, onErr);
      }
    } catch (err) {
      reject(err);
    }
  });
}

function putCachedBuffer(url, buffer) {
  if (decodedBufferCache.has(url)) {
    decodedBufferCache.delete(url);
  } else if (decodedBufferCache.size >= MAX_DECODED_CACHE) {
    const oldestKey = decodedBufferCache.keys().next().value;
    if (oldestKey) decodedBufferCache.delete(oldestKey);
  }
  decodedBufferCache.set(url, buffer);
}

async function fetchAndDecodeBuffer(url, ctx) {
  if (decodedBufferCache.has(url)) {
    const cached = decodedBufferCache.get(url);
    decodedBufferCache.delete(url);
    decodedBufferCache.set(url, cached);
    return cached;
  }

  if (inflightDecode.has(url)) {
    return inflightDecode.get(url);
  }

  const task = (async () => {
    const raw = await fetchMp3ArrayBuffer(url);
    const audioBuf = await decodeAudioDataCompat(ctx, raw);
    putCachedBuffer(url, audioBuf);
    return audioBuf;
  })().finally(() => {
    inflightDecode.delete(url);
  });

  inflightDecode.set(url, task);
  return task;
}

async function ensureRunningContext(ctx, timeoutMs = 260) {
  if (!ctx) return false;
  if (ctx.state === 'running') return true;
  try {
    await Promise.race([
      ctx.resume().catch(() => {}),
      new Promise((r) => setTimeout(r, timeoutMs))
    ]);
  } catch {
    // Bỏ qua
  }
  return ctx.state === 'running';
}

// Tầng 1 (Chính): Phát MP3 qua Web Audio API (100% miễn nhiễm lỗi Safari iPadOS Range/206 & NotAllowedError!)
function playViaWebAudio(url, myToken, mp3Rate) {
  return new Promise((resolve) => {
    if (myToken !== speechToken) {
      resolve('aborted');
      return;
    }

    const ctx = ensureAudioCtx();
    if (!ctx || typeof fetch !== 'function') {
      resolve('fallback');
      return;
    }

    let settled = false;
    let sourceNode = null;
    let clipGain = null;
    let guard = null;

    const cleanup = () => {
      clearTimeout(guard);
      if (sourceNode) {
        try {
          sourceNode.onended = null;
          sourceNode.stop();
        } catch {
          // Bỏ qua
        }
        try {
          sourceNode.disconnect();
        } catch {
          // Bỏ qua
        }
        sourceNode = null;
      }
      if (clipGain) {
        try {
          clipGain.disconnect();
        } catch {
          // Bỏ qua
        }
        clipGain = null;
      }
      if (activeClipStop === cancel) activeClipStop = null;
      if (activeClipMuteFinish === muteFinish) activeClipMuteFinish = null;
    };

    const finish = (status) => {
      if (!settled) {
        settled = true;
        cleanup();
        resolve(status);
      }
    };

    const cancel = () => finish('aborted');
    const muteFinish = () => finish('ok');

    activeClipStop = cancel;
    activeClipMuteFinish = muteFinish;
    guard = setTimeout(() => finish('ok'), 14000);

    (async () => {
      try {
        const running = await ensureRunningContext(ctx, 260);
        if (settled || myToken !== speechToken) {
          finish('aborted');
          return;
        }
        if (!running) {
          finish('blocked');
          return;
        }

        const audioBuf = await fetchAndDecodeBuffer(url, ctx);
        if (settled || myToken !== speechToken) {
          finish('aborted');
          return;
        }

        if (ctx.state !== 'running') {
          const resumedAgain = await ensureRunningContext(ctx, 200);
          if (settled || myToken !== speechToken) {
            finish('aborted');
            return;
          }
          if (!resumedAgain) {
            finish('blocked');
            return;
          }
        }

        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = audioBuf;
        src.playbackRate.value = mp3Rate;
        gain.gain.value = 1.0;
        src.connect(gain);
        gain.connect(masterGain || ctx.destination);

        sourceNode = src;
        clipGain = gain;

        clearTimeout(guard);
        const estMs = Math.max(1800, Math.ceil((audioBuf.duration / Math.max(0.5, mp3Rate)) * 1000) + 1200);
        guard = setTimeout(() => finish('ok'), estMs);

        src.onended = () => finish('ok');
        src.start(0);
        setAudioBlocked(false);
      } catch {
        finish('fallback');
      }
    })();
  });
}

// Tầng 2: Phát MP3 qua <audio playsinline preservesPitch=true> với watchdog 1.3s (nếu không bắt đầu phát sẽ chuyển Web Audio ngay!)
function playViaHtmlAudio(url, myToken, mp3Rate) {
  return new Promise((resolve) => {
    if (myToken !== speechToken) {
      resolve('aborted');
      return;
    }
    const player = ensureVoicePlayer();
    if (!player) {
      resolve('fallback');
      return;
    }

    let settled = false;
    let started = false;

    const cleanup = () => {
      clearTimeout(guard);
      clearTimeout(startWatchdog);
      activeHtmlPlaying = false;
      player.onended = null;
      player.onerror = null;
      player.onloadedmetadata = null;
      player.onplay = null;
      if (activeClipStop === cancel) activeClipStop = null;
      if (activeClipMuteFinish === muteFinish) activeClipMuteFinish = null;
    };

    const finish = (status) => {
      if (!settled) {
        settled = true;
        cleanup();
        resolve(status);
      }
    };

    const cancel = () => {
      try {
        player.pause();
      } catch {
        // Bỏ qua
      }
      finish('aborted');
    };

    const muteFinish = () => {
      try {
        player.pause();
      } catch {
        // Bỏ qua
      }
      finish('ok');
    };

    activeClipStop = cancel;
    activeClipMuteFinish = muteFinish;
    activeHtmlPlaying = true;
    const guard = setTimeout(() => finish('ok'), 12000);
    // Watchdog 1.3s: nếu trình duyệt tablet bị đứng trên blob/audio URL, lập tức chuyển sang Web Audio thay vì im lặng!
    const startWatchdog = setTimeout(() => {
      if (!started && !settled) {
        try {
          player.pause();
        } catch {
          // Bỏ qua
        }
        finish('fallback');
      }
    }, 1300);

    const applyRate = () => {
      try {
        if ('preservesPitch' in player) player.preservesPitch = true;
        if ('mozPreservesPitch' in player) player.mozPreservesPitch = true;
        if ('webkitPreservesPitch' in player) player.webkitPreservesPitch = true;
        player.defaultPlaybackRate = mp3Rate;
        player.playbackRate = mp3Rate;
      } catch {
        // Bỏ qua
      }
    };

    try {
      player.pause();
      player.muted = false;
      player.volume = 1.0;
      applyRate();
      player.onloadedmetadata = applyRate;
      player.onplay = () => {
        started = true;
        htmlAudioUnlocked = true;
        clearTimeout(startWatchdog);
        applyRate();
        setAudioBlocked(false);
      };
      player.onended = () => finish('ok');
      player.onerror = () => finish('fallback');
      player.src = url;
      player.load();
      applyRate();
      const playPromise = player.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (err && err.name === 'NotAllowedError') finish('blocked');
          else finish('fallback');
        });
      }
    } catch {
      finish('fallback');
    }
  });
}

function putCachedBlobUrl(url, blobUrl) {
  if (blobUrlCache.has(url)) {
    blobUrlCache.delete(url);
  } else if (blobUrlCache.size >= MAX_BLOB_CACHE) {
    const oldestEntry = blobUrlCache.entries().next().value;
    if (oldestEntry) {
      blobUrlCache.delete(oldestEntry[0]);
      try {
        URL.revokeObjectURL(oldestEntry[1]);
      } catch {
        // Bỏ qua
      }
    }
  }
  blobUrlCache.set(url, blobUrl);
}

async function fetchBlobUrl(url) {
  if (blobUrlCache.has(url)) {
    const cached = blobUrlCache.get(url);
    blobUrlCache.delete(url);
    blobUrlCache.set(url, cached);
    return cached;
  }
  if (inflightBlob.has(url)) {
    return inflightBlob.get(url);
  }
  const task = (async () => {
    const raw = await fetchMp3ArrayBuffer(url);
    const blob = new Blob([raw], { type: 'audio/mpeg' });
    const bUrl = URL.createObjectURL(blob);
    putCachedBlobUrl(url, bUrl);
    return bUrl;
  })().finally(() => {
    inflightBlob.delete(url);
  });
  inflightBlob.set(url, task);
  return task;
}

async function playRecordedClip(url, myToken, forceNormalRate = false) {
  const mp3Rate = forceNormalRate ? 1.0 : getSpeedProfile().mp3Rate;
  const isCustomRate = Math.abs(mp3Rate - 1.0) >= 0.02;

  // Khi người dùng tự chỉnh tốc độ khác 1.0x: phát Blob URL giữ nguyên cao độ tự nhiên; nếu tablet chặn/đứng thì tự dự phòng sang Web Audio API ngay!
  if (isCustomRate && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    try {
      const bUrl = await fetchBlobUrl(url);
      if (myToken !== speechToken) return 'aborted';
      const blobStatus = await playViaHtmlAudio(bUrl, myToken, mp3Rate);
      if (blobStatus === 'ok' || blobStatus === 'aborted' || myToken !== speechToken) {
        return blobStatus;
      }
    } catch {
      // Rơi xuống Web Audio API bên dưới
    }
  }

  const webStatus = await playViaWebAudio(url, myToken, mp3Rate);
  if (webStatus === 'ok' || webStatus === 'aborted' || myToken !== speechToken) {
    return webStatus;
  }

  const htmlStatus = await playViaHtmlAudio(url, myToken, mp3Rate);
  if (htmlStatus === 'ok' || htmlStatus === 'aborted' || myToken !== speechToken) {
    return htmlStatus;
  }

  if (webStatus === 'blocked' || htmlStatus === 'blocked') {
    return 'blocked';
  }
  return 'fallback';
}

async function getNativeVoiceIndex(lang) {
  if (!isNative) return undefined;
  try {
    if (!nativeVoiceIndexCache) {
      const res = await TextToSpeech.getSupportedVoices();
      const voices = res?.voices || [];
      nativeVoiceIndexCache = {};
      const pickBest = (prefix, preferRegex) => {
        const matches = voices
          .map((v, idx) => ({ v, idx }))
          .filter(({ v }) => (v.lang || '').replace('_', '-').toLowerCase().startsWith(prefix));
        if (!matches.length) return undefined;
        const preferred = matches.find(({ v }) => preferRegex.test(v.name || ''));
        return (preferred || matches[0]).idx;
      };
      nativeVoiceIndexCache['en'] = pickBest('en', /samantha|ava|allison|nicky|karen|siri/i);
      nativeVoiceIndexCache['vi'] = pickBest('vi', /linh|mai|siri/i);
    }
    return nativeVoiceIndexCache[lang.slice(0, 2)];
  } catch {
    return undefined;
  }
}

function getWebVoice(lang) {
  const key = lang.slice(0, 2);
  if (webVoiceCache[key] !== undefined) return webVoiceCache[key];
  let best = null;
  try {
    const voices = window.speechSynthesis
      .getVoices()
      .filter((v) => (v.lang || '').replace('_', '-').toLowerCase().startsWith(key));
    best =
      voices.find((v) => /hoaimy|linh|mai|an|female|samantha|aria|jenny|zira|google/i.test(v.name)) ||
      voices[0] ||
      null;
  } catch {
    best = null;
  }
  if (best) webVoiceCache[key] = best;
  return best;
}

if (!isNative && typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.onvoiceschanged = () => {
      webVoiceCache = {};
    };
  } catch {
    // Bỏ qua
  }
}

export function stopSpeech() {
  speechToken++;
  pendingReplayItems = null;
  stopVoicePlayer();
  if (isNative) {
    TextToSpeech.stop().catch(() => {});
  } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Bỏ qua
    }
  }
}

function speakViaTTS(text, lang, myToken) {
  return new Promise((resolve) => {
    if (myToken !== speechToken) {
      resolve();
      return;
    }

    const { ttsRate } = getSpeedProfile();
    const safetyMs = Math.min(8500, Math.max(2600, text.length * 185));
    let settled = false;
    const finish = () => {
      if (!settled) {
        settled = true;
        clearTimeout(guard);
        resolve();
      }
    };
    const guard = setTimeout(finish, safetyMs);

    if (isNative) {
      getNativeVoiceIndex(lang)
        .then((voiceIdx) => {
          if (myToken !== speechToken) {
            finish();
            return;
          }
          const options = {
            text,
            lang,
            rate: ttsRate,
            pitch: 1.0,
            volume: 1.0,
            category: 'playback',
            queueStrategy: QueueStrategy.Flush
          };
          if (voiceIdx !== undefined) options.voice = voiceIdx;
          return TextToSpeech.speak(options);
        })
        .then(finish)
        .catch(finish);
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      clearTimeout(guard);
      setTimeout(resolve, 350);
      return;
    }

    const chosenVoice = getWebVoice(lang);
    if (lang.startsWith('vi') && !chosenVoice) {
      clearTimeout(guard);
      setTimeout(resolve, 450);
      return;
    }

    setTimeout(() => {
      if (myToken !== speechToken) {
        finish();
        return;
      }
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = ttsRate;
        u.pitch = 1.0;
        if (chosenVoice) u.voice = chosenVoice;
        u.onend = finish;
        u.onerror = finish;
        window.speechSynthesis.speak(u);
      } catch {
        finish();
      }
    }, 55);
  });
}

async function speakOnce(text, lang, myToken) {
  if (myToken !== speechToken) return 'aborted';
  if (!text) {
    await waitMs(200, myToken);
    return 'ok';
  }

  // 0. Phát tiếng kêu thật của con vật (tôn trọng cài đặt hiệu ứng âm thanh, luôn phát đúng tốc độ gốc 1.0x)
  if (lang === 'sfx' && String(text).startsWith('__sfx:')) {
    if (!store.settings.sfx) return 'ok';
    const animalId = String(text).slice(6);
    const sfxUrl = ANIMAL_SFX_URLS[animalId];
    if (sfxUrl) {
      return playRecordedClip(sfxUrl, myToken, true);
    }
    return 'ok';
  }

  if (!store.settings.tts) {
    await waitMs(280, myToken);
    return 'ok';
  }

  // 1. Ưu tiên phát file MP3 giọng đọc tự nhiên thu sẵn
  const clipUrl = lookupAudioUrl(text, lang);
  if (clipUrl) {
    const status = await playRecordedClip(clipUrl, myToken, false);
    if (status === 'ok' || status === 'aborted' || status === 'blocked' || myToken !== speechToken) {
      return status;
    }
  }

  // 2. Dự phòng sang TTS hệ thống cho phép toán động
  await speakViaTTS(text, lang, myToken);
  return 'ok';
}

export function speakSingle(text, lang = 'en-US') {
  const my = ++speechToken;
  stopVoicePlayer();
  if (isNative) {
    TextToSpeech.stop()
      .catch(() => {})
      .finally(() => {
        if (my === speechToken) {
          speakOnce(text, lang, my).then((st) => {
            if (st === 'blocked' && my === speechToken && (store.settings.tts || store.settings.sfx)) {
              pendingReplayItems = [[text, lang]];
              pendingReplayToken = my;
              setAudioBlocked(true);
            }
          });
        }
      });
  } else {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Bỏ qua
    }
    speakOnce(text, lang, my).then((st) => {
      if (st === 'blocked' && my === speechToken && (store.settings.tts || store.settings.sfx)) {
        pendingReplayItems = [[text, lang]];
        pendingReplayToken = my;
        setAudioBlocked(true);
      }
    });
  }
}

const VI_UNITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
const VI_TEENS = [
  'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm',
  'mười sáu', 'mười bảy', 'mười tám', 'mười chín'
];
const VI_TENS = ['', '', 'hai mươi', 'ba mươi', 'bốn mươi', 'năm mươi', 'sáu mươi', 'bảy mươi', 'tám mươi', 'chín mươi'];

const EN_UNITS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const EN_TEENS = [
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
  'sixteen', 'seventeen', 'eighteen', 'nineteen'
];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

// Chuyển mọi số nguyên 0..999 thành chuỗi các mảnh MP3 thu sẵn tự nhiên (100% không cần TTS hệ thống!)
export function numberToSpeech(n, lang = 'vi-VN', trailingPauseMs = undefined) {
  const num = Math.round(Number(n));
  if (!Number.isFinite(num) || num < 0 || num > 999) {
    return [[String(n), lang, trailingPauseMs]];
  }
  const isVi = lang.startsWith('vi');
  const tokens = [];

  if (isVi) {
    if (num < 10) {
      tokens.push(VI_UNITS[num]);
    } else if (num < 20) {
      tokens.push(VI_TEENS[num - 10]);
    } else if (num < 100) {
      const t = Math.floor(num / 10);
      const u = num % 10;
      tokens.push(VI_TENS[t]);
      if (u === 1) tokens.push('mốt');
      else if (u === 5) tokens.push('lăm');
      else if (u > 0) tokens.push(VI_UNITS[u]);
    } else {
      const h = Math.floor(num / 100);
      const rem = num % 100;
      if (h === 1) tokens.push('một trăm');
      else {
        tokens.push(VI_UNITS[h]);
        tokens.push('trăm');
      }
      if (rem > 0 && rem < 10) {
        tokens.push('lẻ');
        tokens.push(VI_UNITS[rem]);
      } else if (rem >= 10 && rem < 20) {
        tokens.push(VI_TEENS[rem - 10]);
      } else if (rem >= 20) {
        const t = Math.floor(rem / 10);
        const u = rem % 10;
        tokens.push(VI_TENS[t]);
        if (u === 1) tokens.push('mốt');
        else if (u === 5) tokens.push('lăm');
        else if (u > 0) tokens.push(VI_UNITS[u]);
      }
    }
  } else {
    if (num < 10) {
      tokens.push(EN_UNITS[num]);
    } else if (num < 20) {
      tokens.push(EN_TEENS[num - 10]);
    } else if (num < 100) {
      const t = Math.floor(num / 10);
      const u = num % 10;
      tokens.push(EN_TENS[t]);
      if (u > 0) tokens.push(EN_UNITS[u]);
    } else {
      const h = Math.floor(num / 100);
      const rem = num % 100;
      if (h === 1) tokens.push('one hundred');
      else {
        tokens.push(EN_UNITS[h]);
        tokens.push('hundred');
      }
      if (rem > 0 && rem < 10) tokens.push(EN_UNITS[rem]);
      else if (rem >= 10 && rem < 20) tokens.push(EN_TEENS[rem - 10]);
      else if (rem >= 20) {
        const t = Math.floor(rem / 10);
        const u = rem % 10;
        tokens.push(EN_TENS[t]);
        if (u > 0) tokens.push(EN_UNITS[u]);
      }
    }
  }

  return tokens.map((tok, idx) => [
    tok,
    lang,
    idx < tokens.length - 1 ? 30 : trailingPauseMs
  ]);
}

export function speakSeq(items, onComplete) {
  const my = ++speechToken;
  pendingReplayItems = null;
  stopVoicePlayer();
  if (isNative) {
    TextToSpeech.stop().catch(() => {});
  } else {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Bỏ qua
    }
  }

  (async () => {
    const { pauseMs } = getSpeedProfile();
    for (let i = 0; i < items.length; i++) {
      if (my !== speechToken) return;
      const [text, lang, customPause] = items[i];
      const status = await speakOnce(text, lang, my);
      if (my !== speechToken) return;
      if (status === 'blocked') {
        if (store.settings.tts || store.settings.sfx) {
          pendingReplayItems = items;
          pendingReplayToken = my;
          setAudioBlocked(true);
        }
        break;
      }
      if (i < items.length - 1) {
        const gap = typeof customPause === 'number' ? customPause : (lang === 'sfx' ? 220 : pauseMs);
        await waitMs(gap, my);
      }
    }
    if (my === speechToken && typeof onComplete === 'function') {
      onComplete();
    }
  })();
}

// Kiểm tra nhanh loa & âm thanh dành cho phụ huynh trong Góc phụ huynh (chạy ngay trong thao tác chạm)
export function testTabletSound(lang = 'vi') {
  primeAudioInGesture(false);
  sfx('good');
  const clip =
    lang === 'en'
      ? [['Hello! Let’s play together!', 'en-US']]
      : [['Xin chào bé yêu! Cùng học chơi nào!', 'vi-VN']];
  speakSeq(clip);
}

if (typeof window !== 'undefined') {
  window.__gauAudioDiag = getAudioDiagnostics;
}
