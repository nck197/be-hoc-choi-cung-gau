// Hệ thống Âm thanh & Giọng đọc chuẩn iOS / Web v2.5
// 1. Ưu tiên phát gói giọng đọc chất lượng cao thu sẵn (MP3: HoaiMyNeural VI + AnaNeural EN)
// 2. Tự động dự phòng sang Native AVSpeechSynthesizer (iOS) hoặc Web Speech API cho câu toán ngẫu nhiên
// 3. Hiệu ứng âm thanh bằng Web Audio API tự mở khóa ngay lần chạm đầu tiên

import { Capacitor } from '@capacitor/core';
import { TextToSpeech, QueueStrategy } from '@capacitor-community/text-to-speech';
import { AUDIO_MANIFEST } from '../data/audioManifest.js';
import { store } from './storage.js';

const isNative = Capacitor.isNativePlatform();

let audioCtx = null;
let voicePlayer = null;
let activePlayResolve = null;
let speechToken = 0;
let webVoiceCache = {};
let nativeVoiceIndexCache = null;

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

function tone(freq, delay, duration, type = 'sine', volume = 0.16) {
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
    tone(880, 0, 0.07, 'sine', 0.14);
    tone(1320, 0.045, 0.08, 'sine', 0.14);
  } else if (kind === 'flip') {
    tone(660, 0, 0.06, 'triangle', 0.12);
    tone(990, 0.04, 0.07, 'triangle', 0.12);
  } else if (kind === 'good') {
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.07, 0.19, 'triangle', 0.15));
  } else if (kind === 'bad') {
    tone(330, 0, 0.14, 'sine', 0.11);
    tone(262, 0.13, 0.2, 'sine', 0.11);
  } else if (kind === 'sticker') {
    [587, 740, 880, 1175, 1480].forEach((f, i) => tone(f, i * 0.08, 0.22, 'sine', 0.15));
  } else if (kind === 'win') {
    [523, 659, 784, 659, 784, 1047, 988, 1047, 1319].forEach((f, i) =>
      tone(f, i * 0.095, 0.24, 'triangle', 0.13)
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
  if (voicePlayer) {
    try {
      voicePlayer.pause();
      voicePlayer.onended = null;
      voicePlayer.onerror = null;
    } catch {
      // Bỏ qua
    }
  }
  if (activePlayResolve) {
    const r = activePlayResolve;
    activePlayResolve = null;
    r(false);
  }
}

function playRecordedClip(url, myToken) {
  return new Promise((resolve) => {
    if (myToken !== speechToken) {
      resolve(false);
      return;
    }
    const player = ensureVoicePlayer();
    if (!player) {
      resolve(false);
      return;
    }

    stopVoicePlayer();
    let settled = false;
    const done = (ok) => {
      if (!settled) {
        settled = true;
        clearTimeout(guard);
        if (activePlayResolve === done) activePlayResolve = null;
        player.onended = null;
        player.onerror = null;
        resolve(ok);
      }
    };
    activePlayResolve = done;

    const guard = setTimeout(() => done(true), 8000);

    try {
      player.src = url;
      player.playbackRate = (store.settings.speechRate || 0.9) <= 0.8 ? 0.88 : 1.0;
      player.onended = () => done(true);
      player.onerror = () => done(false);
      const p = player.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => done(false));
      }
    } catch {
      done(false);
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
      voices.find((v) => /female|samantha|zira|aria|jenny|google|linh|mai|an/i.test(v.name)) ||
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

    const rate = store.settings.speechRate || 0.9;
    const safetyMs = Math.min(6500, Math.max(2200, text.length * 145));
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
            rate,
            pitch: lang.startsWith('vi') ? 1.08 : 1.15,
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
    setTimeout(() => {
      if (myToken !== speechToken) {
        finish();
        return;
      }
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = rate;
        u.pitch = lang.startsWith('vi') ? 1.1 : 1.2;
        const v = getWebVoice(lang);
        if (v) u.voice = v;
        u.onend = finish;
        u.onerror = finish;
        window.speechSynthesis.speak(u);
      } catch {
        finish();
      }
    }, 45);
  });
}

async function speakOnce(text, lang, myToken) {
  if (myToken !== speechToken) return;
  if (!store.settings.tts || !text) {
    await new Promise((r) => setTimeout(r, 240));
    return;
  }

  // 1. Ưu tiên phát file MP3 giọng đọc tự nhiên thu sẵn
  const clipUrl = lookupAudioUrl(text, lang);
  if (clipUrl) {
    const played = await playRecordedClip(clipUrl, myToken);
    if (played || myToken !== speechToken) return;
  }

  // 2. Dự phòng sang TTS hệ thống cho phép toán động hoặc khi chưa cache MP3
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
    for (const [text, lang] of items) {
      if (my !== speechToken) return;
      await speakOnce(text, lang, my);
    }
    if (my === speechToken && typeof onComplete === 'function') {
      onComplete();
    }
  })();
}
