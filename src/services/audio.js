// Hệ thống Âm thanh & Giọng đọc chuẩn theo lứa tuổi v2.6
// - Tự động điều chỉnh tốc độ & nhịp ngắt phù hợp từng nhóm tuổi (2–3t rất chậm rõ từng chữ → 9–11t tự nhiên)
// - Sửa triệt để lỗi reset playbackRate của trình duyệt (giữ nguyên cao độ tự nhiên preservesPitch=true)
// - Ưu tiên phát 100% file MP3 giọng đọc tự nhiên HoaiMyNeural (VI) & AnaNeural (EN), dự phòng mượt sang TTS cho phép toán động

import { Capacitor } from '@capacitor/core';
import { TextToSpeech, QueueStrategy } from '@capacitor-community/text-to-speech';
import { AUDIO_MANIFEST } from '../data/audioManifest.js';
import { store } from './storage.js';

const isNative = Capacitor.isNativePlatform();

// Cấu hình tốc độ & khoảng nghỉ thực tế theo khả năng nghe của từng nhóm tuổi (1–11 tuổi)
const AGE_SPEED_PROFILES = {
  0: { mp3Rate: 0.74, ttsRate: 0.64, pauseMs: 540, nextDelayMs: 750, labelVi: 'Siêu chậm êm (1–2 tuổi)', labelEn: 'Extra slow (Ages 1–2)' },
  1: { mp3Rate: 0.78, ttsRate: 0.68, pauseMs: 480, nextDelayMs: 650, labelVi: 'Rất chậm (2–3 tuổi)', labelEn: 'Very slow (Ages 2–3)' },
  2: { mp3Rate: 0.83, ttsRate: 0.74, pauseMs: 400, nextDelayMs: 520, labelVi: 'Chậm rõ (3–4 tuổi)', labelEn: 'Slow & clear (Ages 3–4)' },
  3: { mp3Rate: 0.88, ttsRate: 0.80, pauseMs: 340, nextDelayMs: 420, labelVi: 'Chậm vừa (5–6 tuổi)', labelEn: 'Gentle (Ages 5–6)' },
  4: { mp3Rate: 0.94, ttsRate: 0.88, pauseMs: 240, nextDelayMs: 300, labelVi: 'Vừa phải (7–8 tuổi)', labelEn: 'Moderate (Ages 7–8)' },
  5: { mp3Rate: 1.00, ttsRate: 0.95, pauseMs: 180, nextDelayMs: 220, labelVi: 'Tự nhiên (9–11 tuổi)', labelEn: 'Natural (Ages 9–11)' }
};

let currentAgeId = null;
let audioCtx = null;
let voicePlayer = null;
let activeClipStop = null;
let speechToken = 0;
let webVoiceCache = {};
let nativeVoiceIndexCache = null;

export function setActiveAge(ageId) {
  currentAgeId = typeof ageId === 'number' ? ageId : null;
}

export function getSpeedProfile() {
  const mode = store.settings.speechSpeedMode || 'auto';
  if (mode === 'very_slow') {
    return { mp3Rate: 0.75, ttsRate: 0.65, pauseMs: 520, nextDelayMs: 680, labelVi: 'Rất chậm', labelEn: 'Very slow' };
  }
  if (mode === 'normal') {
    return { mp3Rate: 0.98, ttsRate: 0.90, pauseMs: 220, nextDelayMs: 260, labelVi: 'Vừa', labelEn: 'Normal' };
  }
  const age = currentAgeId !== null ? currentAgeId : (store.activeProfile?.preferredAge ?? 0);
  return AGE_SPEED_PROFILES[age] || AGE_SPEED_PROFILES[0];
}

function ensureAudioCtx() {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  } catch {
    // Bỏ qua
  }
  return audioCtx;
}

function ensureVoicePlayer() {
  if (!voicePlayer && typeof Audio !== 'undefined') {
    voicePlayer = new Audio();
    voicePlayer.preload = 'auto';
  }
  return voicePlayer;
}

export function unlockAudioOnGesture() {
  const unlock = () => {
    ensureAudioCtx();
    ensureVoicePlayer();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('touchstart', unlock);
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });
}

function tone(freq, delay, duration, type = 'sine', volume = 0.14) {
  if (!store.settings.sfx) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;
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
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.04);
  } catch {
    // Bỏ qua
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
    [587, 740, 880, 1175, 1480].forEach((f, i) => tone(f, i * 0.08, 0.22, 'sine', 0.13));
  } else if (kind === 'win') {
    [523, 659, 784, 659, 784, 1047, 988, 1047, 1319].forEach((f, i) =>
      tone(f, i * 0.095, 0.24, 'triangle', 0.12)
    );
  }
}

export function lookupAudioUrl(text, lang) {
  if (!text || !lang) return null;
  const lang2 = lang.slice(0, 2).toLowerCase();
  const clean = String(text).trim().toLowerCase().replace(/[!.,]+$/g, '');
  return AUDIO_MANIFEST[`${lang2}|${clean}`] || null;
}

function stopVoicePlayer() {
  if (activeClipStop) {
    const fn = activeClipStop;
    activeClipStop = null;
    fn();
  }
  if (voicePlayer) {
    try {
      voicePlayer.pause();
      voicePlayer.onended = null;
      voicePlayer.onerror = null;
      voicePlayer.onloadedmetadata = null;
      voicePlayer.onplay = null;
    } catch {
      // Bỏ qua
    }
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

function playRecordedClip(url, myToken) {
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

    const { mp3Rate } = getSpeedProfile();
    let settled = false;

    const cleanup = () => {
      clearTimeout(guard);
      player.onended = null;
      player.onerror = null;
      player.onloadedmetadata = null;
      player.onplay = null;
      if (activeClipStop === cancel) activeClipStop = null;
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

    activeClipStop = cancel;
    const guard = setTimeout(() => finish('ok'), 12000);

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
      applyRate();
      player.onloadedmetadata = applyRate;
      player.onplay = applyRate;
      player.onended = () => finish('ok');
      player.onerror = () => finish('fallback');
      player.src = url;
      player.load();
      applyRate();
      const playPromise = player.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          // Nếu trình duyệt chặn autoplay trước lần chạm đầu thì không đọc chèn TTS máy
          if (err && err.name === 'NotAllowedError') finish('ok');
          else finish('fallback');
        });
      }
    } catch {
      finish('fallback');
    }
  });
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

    // Kiểm tra có đúng giọng của ngôn ngữ đó không (tránh đọc tiếng Việt bằng giọng Anh bị méo)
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
  if (myToken !== speechToken) return;
  if (!store.settings.tts || !text) {
    await waitMs(280, myToken);
    return;
  }

  // 1. Ưu tiên phát file MP3 giọng đọc tự nhiên thu sẵn
  const clipUrl = lookupAudioUrl(text, lang);
  if (clipUrl) {
    const status = await playRecordedClip(clipUrl, myToken);
    if (status === 'ok' || status === 'aborted' || myToken !== speechToken) return;
  }

  // 2. Dự phòng sang TTS hệ thống cho phép toán động
  await speakViaTTS(text, lang, myToken);
}

export function speakSingle(text, lang = 'en-US') {
  const my = ++speechToken;
  stopVoicePlayer();
  if (isNative) {
    TextToSpeech.stop()
      .catch(() => {})
      .finally(() => {
        if (my === speechToken) speakOnce(text, lang, my);
      });
  } else {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Bỏ qua
    }
    speakOnce(text, lang, my);
  }
}

export function speakSeq(items, onComplete) {
  const my = ++speechToken;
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
      const [text, lang] = items[i];
      await speakOnce(text, lang, my);
      if (my !== speechToken) return;
      if (i < items.length - 1) {
        await waitMs(pauseMs, my);
      }
    }
    if (my === speechToken && typeof onComplete === 'function') {
      onComplete();
    }
  })();
}
