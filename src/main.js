// Điểm khởi chạy chính - Bé học chơi cùng Gấu v2.0 (iPhone & iPad / App Store Ready)

import './styles.css';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

import { AGES, AVATARS, GAME_META } from './data/content.js';
import { store } from './services/storage.js';
import { sfx, speakSeq, stopSpeech, unlockAudioOnGesture } from './services/audio.js';
import { hapticTap } from './services/haptics.js';
import { renderBear, animateBear } from './components/bear.js';
import { renderStickerBook } from './components/stickerBook.js';
import { createParentController } from './components/parentGate.js';
import { createGames } from './games/games.js';

const $ = (id) => document.getElementById(id);
const viewEl = $('view');
const overlayEl = $('ov');
const toastEl = $('toast');

let currentAge = null;
let currentScreen = 'ages'; // 'ages' | 'games' | 'play' | 'stickers'
let appForeground = true;
let toastTimer = null;

// --- Pháo giấy ăn mừng siêu nhẹ (tôn trọng prefers-reduced-motion) ---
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
    if (frames < 95) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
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
  }, 3200);
}

// --- Đồng bộ giao diện Sáng / Tối + Status Bar iOS ---
function applyTheme() {
  const mode = store.settings.theme || 'auto';
  if (mode === 'auto') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', mode);
  }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = mode === 'dark' || (mode === 'auto' && prefersDark);

  if (Capacitor.isNativePlatform()) {
    StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch(() => {});
  }
}

// --- Cập nhật thanh trên cùng ---
function syncTopBar() {
  const p = store.activeProfile;
  const av = AVATARS.find((a) => a.id === p.avatar) || AVATARS[0];
  $('profile-avatar').textContent = av.emoji;
  $('profile-name').textContent = p.name;
  $('stars').textContent = `⭐ ${p.stars || 0}`;
  $('sticker-dot').hidden = !p.hasUnseenSticker;

  const isMuted = !store.settings.tts && !store.settings.sfx;
  $('mute-btn').textContent = isMuted ? '🔇' : '🔊';
  $('mute-btn').setAttribute('aria-label', isMuted ? 'Đang tắt âm thanh, chạm để bật' : 'Đang bật âm thanh, chạm để tắt');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// --- Màn hình Chọn nhóm tuổi ---
function showAgeMenu() {
  stopSpeech();
  currentScreen = 'ages';
  currentAge = null;
  const p = store.activeProfile;

  viewEl.innerHTML = `
    <section class="menu-screen">
      <div class="hero-row">
        <button class="bear-tap" id="bear-greet" aria-label="Chạm vào chú Gấu để chào">
          ${renderBear('happy', 'md')}
        </button>
        <div class="say">
          <div class="en">Hello, ${escapeHtml(p.name)}!</div>
          <div class="vi">Xin chào! Bé chọn nhóm tuổi để bắt đầu nhé</div>
        </div>
      </div>

      <div class="age-grid">
        ${AGES.map(
          (a) => `
          <button class="tile age-tile" data-age="${a.id}" style="--accent:${a.color}">
            <span class="tile-emo">${a.emoji}</span>
            <span class="tile-text">
              <strong>${a.title}</strong>
              <small>${a.subtitle}</small>
            </span>
          </button>
        `
        ).join('')}
      </div>

      <div class="hint-p">Ba mẹ chạm biểu tượng ⚙️ góc trên để quản lý hồ sơ, hẹn giờ chơi &amp; cài đặt</div>
    </section>
  `;

  viewEl.querySelector('#bear-greet').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    animateBear(viewEl, 'dance');
    speakSeq([
      ['Hello! Let’s play together!', 'en-US'],
      ['Xin chào bé yêu!', 'vi-VN']
    ]);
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
  currentScreen = 'games';
  currentAge = ageId;
  const age = AGES[ageId] || AGES[0];
  const stats = store.activeProfile.gameStats || {};

  viewEl.innerHTML = `
    <section class="menu-screen">
      <div class="hero-row">
        <button class="bear-tap" id="bear-encourage" aria-label="Chạm vào chú Gấu">
          ${renderBear('happy', 'sm')}
        </button>
        <div class="say">
          <div class="en">${age.emoji} ${age.title}</div>
          <div class="vi">Chọn trò chơi bé thích nào!</div>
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
                  <strong>${meta.title}</strong>
                  <small class="game-meta-row">
                    <span>${meta.skill}</span>
                    <span class="mini-stars" aria-label="Đạt ${best} trên 3 sao">${starsBadge}</span>
                  </small>
                </span>
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">🔄 Đổi nhóm tuổi</button>
        <button class="big alt" id="open-stickers-btn">🏅 Sổ Sticker</button>
      </div>
    </section>
  `;

  viewEl.querySelector('#bear-encourage').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    animateBear(viewEl, 'dance');
    speakSeq([['Pick a fun game!', 'en-US']]);
  });

  viewEl.querySelectorAll('[data-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      currentScreen = 'play';
      const key = btn.dataset.game;
      if (games[key]) games[key]();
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
  onProfileSwitched: () => {
    syncTopBar();
    if (currentScreen === 'ages') showAgeMenu();
    else if (currentScreen === 'games') showGameMenu(currentAge ?? 0);
    else if (currentScreen === 'stickers') openStickers();
  },
  onUnlocked: () => {
    syncTopBar();
  }
});

// --- Sự kiện thanh điều hướng trên cùng ---
$('home').addEventListener('click', () => {
  if (store.settings.timerLocked || parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  if (currentScreen === 'play' || currentScreen === 'stickers') {
    goBackToMenu();
  } else {
    showAgeMenu();
  }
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

$('mute-btn').addEventListener('click', () => {
  if (parentCtrl.isOpen()) return;
  hapticTap();
  const currentlyMuted = !store.settings.tts && !store.settings.sfx;
  if (currentlyMuted) {
    store.updateSettings({ tts: true, sfx: true });
    sfx('pop');
    showToast('🔊 Đã bật lại âm thanh & giọng đọc');
  } else {
    stopSpeech();
    store.updateSettings({ tts: false, sfx: false });
    showToast('🔇 Đã tạm tắt âm thanh');
  }
});

$('gear').addEventListener('click', () => {
  if (parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  parentCtrl.openFromGear();
});

// --- Bộ đếm thời gian chơi thông minh (chỉ tính khi app đang mở active!) ---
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
  if (justLocked) {
    parentCtrl.showTimeUpLock();
  }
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
