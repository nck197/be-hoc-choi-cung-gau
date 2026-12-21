// Điểm khởi chạy chính - Bé học chơi cùng Gấu v2.0 (Hỗ trợ chọn Tiếng Việt / English / Song ngữ)

import './styles.css';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

import { AGES, AVATARS, GAME_META } from './data/content.js';
import { getLang, t, formatSay, filterSpeech, LANG_OPTIONS } from './data/i18n.js';
import { store } from './services/storage.js';
import { sfx, speakSeq, stopSpeech, unlockAudioOnGesture, setActiveAge } from './services/audio.js';
import { hapticTap } from './services/haptics.js';
import { renderBear, animateBear } from './components/bear.js';
import { setWorldByAge } from './components/worldScene.js';
import { renderStickerBook } from './components/stickerBook.js';
import { createParentController } from './components/parentGate.js';
import { createGames } from './games/games.js';

const $ = (id) => document.getElementById(id);
const viewEl = $('view');
const overlayEl = $('ov');
const toastEl = $('toast');

let currentAge = null;
let currentGameKey = null;
let currentScreen = 'ages'; // 'ages' | 'games' | 'play' | 'stickers'
let appForeground = true;
let toastTimer = null;

function fireConfetti() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = $('confetti');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#c77dff', '#ff9f43'];
  const pieces = Array.from({ length: 55 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    w: 8 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    vx: (Math.random() - 0.5) * 4,
    vy: 2.5 + Math.random() * 4,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function tick() {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frames < 95) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

function showToast(message) {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.hidden = false;
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

function applyTheme() {
  const mode = store.settings.theme || 'auto';
  if (mode === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', mode);

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = mode === 'dark' || (mode === 'auto' && prefersDark);
  if (Capacitor.isNativePlatform()) {
    StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch(() => {});
  }
}

function syncTopBar() {
  const p = store.activeProfile;
  const av = AVATARS.find((a) => a.id === p.avatar) || AVATARS[0];
  const lang = getLang();
  const ui = t();
  const langOpt = LANG_OPTIONS.find((o) => o.id === lang) || LANG_OPTIONS[2];

  document.documentElement.lang = lang === 'en' ? 'en' : 'vi';
  $('profile-avatar').textContent = av.emoji;
  $('profile-name').textContent = p.name;
  $('stars').textContent = `⭐ ${p.stars || 0}`;
  $('sticker-dot').hidden = !p.hasUnseenSticker;

  const langBtn = $('lang-btn');
  if (langBtn) {
    langBtn.textContent = `${langOpt.flag} ${langOpt.short}`;
    langBtn.setAttribute('aria-label', ui.chooseLang);
  }

  $('home').setAttribute('aria-label', ui.homeAria);
  $('profile-pill').setAttribute('aria-label', ui.profileAria);
  $('stickers-btn').setAttribute('aria-label', ui.stickersAria);
  $('gear').setAttribute('aria-label', ui.parentAria);

  const isMuted = !store.settings.tts && !store.settings.sfx;
  $('mute-btn').textContent = isMuted ? '🔇' : '🔊';
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function refreshCurrentScreen() {
  syncTopBar();
  if (currentScreen === 'ages') showAgeMenu();
  else if (currentScreen === 'games') showGameMenu(currentAge ?? 0);
  else if (currentScreen === 'stickers') openStickers();
  else if (currentScreen === 'play' && currentGameKey && games[currentGameKey]) {
    games[currentGameKey]();
  }
}

function setLanguage(nextLang) {
  store.updateSettings({ language: nextLang });
  const msg =
    nextLang === 'vi'
      ? '🌐 Đã chuyển sang Tiếng Việt'
      : nextLang === 'en'
        ? '🌐 Switched to English'
        : '🌐 Chế độ Song ngữ (Việt + Anh)';
  showToast(msg);
  refreshCurrentScreen();
}

// --- Màn hình Chọn nhóm tuổi ---
function showAgeMenu() {
  stopSpeech();
  setActiveAge(null);
  setWorldByAge(null);
  currentScreen = 'ages';
  currentAge = null;
  currentGameKey = null;
  const p = store.activeProfile;
  const lang = getLang();
  const ui = t();
  const greet = formatSay(`Hello, ${p.name}!`, `Xin chào, ${p.name}!`);
  const subText = lang === 'both' ? ui.agePromptSub : lang === 'en' ? ui.agePromptSub : ui.agePromptSub;

  viewEl.innerHTML = `
    <section class="menu-screen">
      <div class="lang-bar" role="group" aria-label="${ui.chooseLang}">
        ${LANG_OPTIONS.map(
          (opt) =>
            `<button type="button" class="lang-chip ${lang === opt.id ? 'active' : ''}" data-set-lang="${opt.id}">${opt.label}</button>`
        ).join('')}
      </div>

      <div class="hero-row">
        <button class="bear-tap" id="bear-greet" aria-label="Bear">
          ${renderBear('happy', 'md')}
        </button>
        <div class="say">
          <div class="en">${escapeHtml(greet.primary)}</div>
          <div class="vi">${escapeHtml(subText)}</div>
        </div>
      </div>

      <div class="age-grid">
        ${AGES.map((a) => {
          const title = lang === 'en' ? a.titleEn : a.title;
          const subtitle = lang === 'en' ? a.subtitleEn : a.subtitle;
          return `
            <button class="tile age-tile" data-age="${a.id}" style="--accent:${a.color}">
              <span class="tile-emo">${a.emoji}</span>
              <span class="tile-text">
                <strong>${title}</strong>
                <small>${subtitle}</small>
              </span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="hint-p">${ui.parentHint}</div>
    </section>
  `;

  viewEl.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      setLanguage(btn.dataset.setLang);
    });
  });

  viewEl.querySelector('#bear-greet').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    animateBear(viewEl, 'dance');
    speakSeq(
      filterSpeech([
        ['Hello! Let’s play together!', 'en-US'],
        ['Xin chào bé yêu! Cùng học chơi nào!', 'vi-VN']
      ])
    );
  });

  viewEl.querySelectorAll('[data-age]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      const ageId = parseInt(btn.dataset.age, 10);
      store.updateProfile(store.activeProfile.id, { preferredAge: ageId });
      showGameMenu(ageId);
    });
  });
}

// --- Màn hình Chọn trò chơi theo độ tuổi ---
function showGameMenu(ageId) {
  stopSpeech();
  setActiveAge(ageId);
  setWorldByAge(ageId);
  currentScreen = 'games';
  currentAge = ageId;
  currentGameKey = null;
  const age = AGES[ageId] || AGES[0];
  const stats = store.activeProfile.gameStats || {};
  const lang = getLang();
  const ui = t();

  viewEl.innerHTML = `
    <section class="menu-screen">
      <div class="hero-row">
        <button class="bear-tap" id="bear-encourage" aria-label="Bear">
          ${renderBear('happy', 'sm')}
        </button>
        <div class="say">
          <div class="en">${age.emoji} ${lang === 'en' ? age.titleEn : age.title}</div>
          <div class="vi">${ui.pickGameSub}</div>
        </div>
      </div>

      <div class="game-grid">
        ${age.games
          .map((key) => {
            const meta = GAME_META[key];
            const best = stats[key]?.bestStars || 0;
            const starsBadge = [1, 2, 3]
              .map((n) => `<span class="mini-st ${n <= best ? 'on' : ''}">★</span>`)
              .join('');
            return `
              <button class="tile game-tile" data-game="${key}" style="--accent:${age.color}">
                <span class="tile-emo">${meta.emoji}</span>
                <span class="tile-text">
                  <strong>${lang === 'en' ? meta.titleEn : meta.title}</strong>
                  <small class="game-meta-row">
                    <span>${lang === 'en' ? meta.skillEn : meta.skill}</span>
                    <span class="mini-stars" aria-label="${best}/3">${starsBadge}</span>
                  </small>
                </span>
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">${ui.changeAge}</button>
        <button class="big alt" id="open-stickers-btn">${ui.stickerBookBtn}</button>
      </div>
    </section>
  `;

  viewEl.querySelector('#bear-encourage').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    animateBear(viewEl, 'dance');
    speakSeq(
      filterSpeech([
        ['Pick a fun game!', 'en-US'],
        ['Chọn trò chơi bé thích nào!', 'vi-VN']
      ])
    );
  });

  viewEl.querySelectorAll('[data-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      currentScreen = 'play';
      currentGameKey = btn.dataset.game;
      if (games[currentGameKey]) games[currentGameKey]();
    });
  });

  viewEl.querySelector('#change-age-btn').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    showAgeMenu();
  });

  viewEl.querySelector('#open-stickers-btn').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    openStickers();
  });
}

function goBackToMenu() {
  if (currentAge === null) showAgeMenu();
  else showGameMenu(currentAge);
}

function openStickers() {
  currentScreen = 'stickers';
  renderStickerBook(viewEl, goBackToMenu);
}

const games = createGames({
  viewEl,
  onMenu: goBackToMenu,
  onCelebrate: fireConfetti,
  onToast: showToast
});

const parentCtrl = createParentController({
  overlayEl,
  onThemeChange: applyTheme,
  onLanguageChange: (nextLang) => {
    const msg =
      nextLang === 'vi'
        ? '🌐 Đã chuyển sang Tiếng Việt'
        : nextLang === 'en'
          ? '🌐 Switched to English'
          : '🌐 Chế độ Song ngữ (Việt + Anh)';
    showToast(msg);
    refreshCurrentScreen();
  },
  onProfileSwitched: refreshCurrentScreen,
  onUnlocked: syncTopBar
});

// --- Sự kiện thanh điều hướng trên cùng ---
$('home').addEventListener('click', () => {
  if (store.settings.timerLocked || parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  if (currentScreen === 'play' || currentScreen === 'stickers') goBackToMenu();
  else showAgeMenu();
});

$('profile-pill').addEventListener('click', () => {
  if (store.settings.timerLocked || parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  parentCtrl.openFromGear();
});

$('stickers-btn').addEventListener('click', () => {
  if (store.settings.timerLocked || parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  openStickers();
});

$('lang-btn').addEventListener('click', () => {
  if (store.settings.timerLocked || parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  parentCtrl.openLanguagePicker();
});

$('mute-btn').addEventListener('click', () => {
  if (parentCtrl.isOpen()) return;
  hapticTap();
  const ui = t();
  const currentlyMuted = !store.settings.tts && !store.settings.sfx;
  if (currentlyMuted) {
    store.updateSettings({ tts: true, sfx: true });
    sfx('pop');
    showToast(ui.muteOn);
  } else {
    stopSpeech();
    store.updateSettings({ tts: false, sfx: false });
    showToast(ui.muteOff);
  }
});

$('gear').addEventListener('click', () => {
  if (parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  parentCtrl.openFromGear();
});

// --- Bộ đếm thời gian chơi thông minh ---
document.addEventListener('visibilitychange', () => {
  appForeground = document.visibilityState === 'visible';
  if (!appForeground) stopSpeech();
});

if (Capacitor.isNativePlatform()) {
  App.addListener('appStateChange', ({ isActive }) => {
    appForeground = isActive;
    if (!isActive) stopSpeech();
  }).catch(() => {});
}

setInterval(() => {
  if (!appForeground || parentCtrl.isOpen() || store.settings.timerLocked) return;
  const justLocked = store.addActivePlayTime(1000);
  if (justLocked) parentCtrl.showTimeUpLock();
}, 1000);

// --- Khởi chạy ứng dụng ---
store.subscribe(syncTopBar);
unlockAudioOnGesture();
applyTheme();
syncTopBar();

if (window.matchMedia) {
  try {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  } catch {
    // Safari cũ
  }
}

if (store.settings.timerLocked) {
  showAgeMenu();
  parentCtrl.showTimeUpLock();
} else {
  showAgeMenu();
}

if (Capacitor.isNativePlatform()) {
  SplashScreen.hide({ fadeOutDuration: 280 }).catch(() => {});
}
