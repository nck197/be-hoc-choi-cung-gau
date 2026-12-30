// Điểm khởi chạy chính - Bé học chơi cùng Gấu v2.0 (Hỗ trợ chọn Tiếng Việt / English / Song ngữ)

import './styles.css';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

import { AGES, AVATARS } from './data/content.js';
import { AGE_TOPICS } from './data/topics.js';
import { TOPIC_ICON_SVGS } from './components/topicArt.js';
import { getLang, t, formatSay, filterSpeech, LANG_OPTIONS } from './data/i18n.js';
import { store } from './services/storage.js';
import {
  sfx,
  speakSeq,
  stopSpeech,
  muteActivePlayback,
  unlockAudioOnGesture,
  primeAudioInGesture,
  resumeAudioOnForeground,
  onAudioBlockedChange,
  setActiveAge,
  getSpeedBadgeLabel
} from './services/audio.js';
import { hapticTap } from './services/haptics.js';
import { renderBear, animateBear } from './components/bear.js';
import { setWorldByAge } from './components/worldScene.js';
import { renderStickerBook } from './components/stickerBook.js';
import { renderWardrobeScreen } from './components/wardrobeModal.js';
import { createParentController } from './components/parentGate.js';
import { createGames } from './games/games.js';

const $ = (id) => document.getElementById(id);
const viewEl = $('view');
const overlayEl = $('ov');
const toastEl = $('toast');
const audioUnlockEl = $('audio-unlock-bar');

let currentAge = null;
let currentTopic = null;
let currentGameKey = null;
let currentScreen = 'ages'; // 'ages' | 'games' | 'play' | 'stickers'
let appForeground = true;
let toastTimer = null;

// Vùng chứa trò chơi bên trong màn hình Chủ đề (giữ nguyên thanh chuyển chế độ Đọc theo / Chơi ngay phía trên)
const gameStageEl = document.createElement('div');
gameStageEl.className = 'topic-stage';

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

  const speedBtn = $('speed-btn');
  if (speedBtn) {
    speedBtn.textContent = getSpeedBadgeLabel();
    speedBtn.setAttribute('aria-label', ui.speedAria);
    speedBtn.classList.toggle('customized', store.settings.speechSpeedMode === 'custom');
  }

  $('home').setAttribute('aria-label', ui.homeAria);
  $('profile-pill').setAttribute('aria-label', ui.profileAria);
  $('stickers-btn').setAttribute('aria-label', ui.stickersAria);
  $('gear').setAttribute('aria-label', ui.parentAria);

  const isMuted = !store.settings.tts && !store.settings.sfx;
  $('mute-btn').textContent = isMuted ? '🔇' : '🔊';
  $('mute-btn').setAttribute('aria-label', ui.muteAria);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function refreshCurrentScreen() {
  syncTopBar();
  if (currentScreen === 'ages') showAgeMenu();
  else if (currentScreen === 'games') showGameMenu(currentAge ?? 0);
  else if (currentScreen === 'stickers') openStickers();
  else if (currentScreen === 'wardrobe') openWardrobe();
  else if (currentScreen === 'play' && currentTopic && currentGameKey) {
    openTopicActivity(currentTopic, currentGameKey);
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
  const subText = ui.agePromptSub;

  const quest = store.getDailyQuest();
  const qDone = Math.min(quest.gamesToday, quest.target);
  const qPct = Math.round((qDone / quest.target) * 100);
  const availStars = store.getAvailableStars();
  const questTitle = quest.claimed
    ? lang === 'en'
      ? '🎯 Daily Quest Done! (+3 ⭐ earned)'
      : '🎯 Đã hoàn thành nhiệm vụ hôm nay! (+3 ⭐)'
    : lang === 'en'
      ? `🎯 Today’s Quest: Play ${qDone}/${quest.target} games → +3 ⭐`
      : `🎯 Nhiệm vụ hôm nay: Chơi ${qDone}/${quest.target} ván → Thưởng +3 ⭐`;
  const wardrobeLabel =
    lang === 'en' ? `🐻 Dress Bear (${availStars}⭐)` : `🐻 Tủ đồ Gấu (${availStars}⭐)`;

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

      <div class="quest-strip ${quest.claimed ? 'done' : ''}">
        <div class="quest-info">
          <div class="quest-title">${questTitle}</div>
          <div class="quest-bar"><i style="width:${qPct}%"></i></div>
        </div>
        <button type="button" class="wardrobe-pill-btn" id="open-wardrobe-home">${wardrobeLabel}</button>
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

  viewEl.querySelector('#open-wardrobe-home').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    openWardrobe();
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

// --- Màn hình Chọn Chủ Đề theo độ tuổi (lưới thẻ chủ đề màu sắc trực quan, dễ chạm cho trẻ nhỏ) ---
function showGameMenu(ageId) {
  stopSpeech();
  setActiveAge(ageId);
  setWorldByAge(ageId);
  currentScreen = 'games';
  currentAge = ageId;
  currentTopic = null;
  currentGameKey = null;
  const age = AGES[ageId] || AGES[0];
  const topics = AGE_TOPICS[ageId] || AGE_TOPICS[0];
  const stats = store.activeProfile.gameStats || {};
  const lang = getLang();
  const ui = t();
  const ageTitleUp = (lang === 'en' ? age.titleEn : age.title).toUpperCase();
  const bannerHtml =
    lang === 'en'
      ? `TOPICS · <span class="nowrap">${ageTitleUp}</span>`
      : `CHỦ ĐỀ · <span class="nowrap">${ageTitleUp}</span>`;

  viewEl.innerHTML = `
    <section class="menu-screen topic-hub-screen">
      <div class="topic-hub-head">
        <button type="button" class="topic-circle-back" id="hub-back-age" aria-label="${ui.changeAge}">⬅</button>
        <div class="topic-banner-pill" id="bear-encourage" role="button" tabindex="0">
          <span class="banner-star">★</span>
          <span class="banner-text">${bannerHtml}</span>
          <span class="banner-star">★</span>
        </div>
        <button type="button" class="bear-tap topic-mini-bear" id="bear-hub-tap" aria-label="Bear">
          ${renderBear('happy', 'sm')}
        </button>
      </div>

      <div class="topic-card-grid">
        ${topics
          .map((tp) => {
            const best = Math.max(0, ...tp.activities.map((act) => stats[act.key]?.bestStars || 0));
            const starsBadge =
              best > 0
                ? `<div class="topic-card-stars" aria-label="${best}/3">${[1, 2, 3]
                    .map((n) => `<span class="mini-st ${n <= best ? 'on' : ''}">★</span>`)
                    .join('')}</div>`
                : '';
            const countHint =
              tp.activities.length > 1
                ? `<span class="topic-mode-badge">${lang === 'en' ? `${tp.activities.length} modes` : `${tp.activities.length} chế độ`}</span>`
                : '';
            return `
              <button
                type="button"
                class="topic-card"
                data-topic="${tp.id}"
                style="--t-bg:${tp.bg};--t-border:${tp.border};--t-pill:${tp.pill}"
              >
                ${starsBadge}
                ${countHint}
                <span class="topic-circle">${TOPIC_ICON_SVGS[tp.icon] || ''}</span>
                <span class="topic-pill-label">${lang === 'en' ? tp.titleEn : tp.titleVi}</span>
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">${ui.changeAge}</button>
        <button class="big alt" id="open-wardrobe-btn">${lang === 'en' ? '🐻 Dress Bear' : '🐻 Tủ đồ Gấu'}</button>
        <button class="big alt" id="open-stickers-btn">${ui.stickerBookBtn}</button>
      </div>
    </section>
  `;

  const cheerBear = () => {
    hapticTap();
    sfx('pop');
    animateBear(viewEl, 'dance');
    speakSeq(
      filterSpeech([
        ['Pick a fun game!', 'en-US'],
        ['Chọn trò chơi bé thích nào!', 'vi-VN']
      ])
    );
  };
  viewEl.querySelector('#bear-encourage').addEventListener('click', cheerBear);
  viewEl.querySelector('#bear-hub-tap').addEventListener('click', cheerBear);

  viewEl.querySelector('#hub-back-age').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    showAgeMenu();
  });

  viewEl.querySelectorAll('[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      const tp = topics.find((x) => x.id === btn.dataset.topic);
      if (tp && tp.activities.length) {
        openTopicActivity(tp, tp.activities[0].key);
      }
    });
  });

  viewEl.querySelector('#change-age-btn').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    showAgeMenu();
  });

  viewEl.querySelector('#open-wardrobe-btn').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    openWardrobe();
  });

  viewEl.querySelector('#open-stickers-btn').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    openStickers();
  });
}

// --- Màn hình Hoạt động bên trong 1 Chủ đề (có thanh chuyển nhanh Đọc theo <-> Chơi ngay) ---
function openTopicActivity(topic, actKey) {
  stopSpeech();
  currentScreen = 'play';
  currentTopic = topic;
  currentGameKey = actKey;
  const lang = getLang();

  viewEl.innerHTML = '';
  const workspace = document.createElement('section');
  workspace.className = 'topic-workspace';

  const bar = document.createElement('div');
  bar.className = 'topic-bar';
  bar.style.setProperty('--t-pill', topic.pill);
  bar.innerHTML = `
    <button type="button" class="topic-circle-back sm" id="topic-back-btn" aria-label="${t().backTopicsAria}">⬅</button>
    <div class="topic-bar-title">${lang === 'en' ? topic.titleEn : topic.titleVi}</div>
    ${
      topic.activities.length > 1
        ? `<div class="topic-tabs" role="tablist">
            ${topic.activities
              .map(
                (a) => `
              <button
                type="button"
                class="topic-tab ${a.key === actKey ? 'active' : ''}"
                data-act="${a.key}"
              >${lang === 'en' ? a.labelEn : a.labelVi}</button>
            `
              )
              .join('')}
          </div>`
        : ''
    }
  `;

  workspace.appendChild(bar);
  gameStageEl.innerHTML = '';
  workspace.appendChild(gameStageEl);
  viewEl.appendChild(workspace);

  bar.querySelector('#topic-back-btn').addEventListener('click', () => {
    hapticTap();
    sfx('pop');
    goBackToMenu();
  });

  bar.querySelectorAll('[data-act]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      if (tabBtn.dataset.act === currentGameKey) return;
      hapticTap();
      sfx('pop');
      openTopicActivity(topic, tabBtn.dataset.act);
    });
  });

  if (games[actKey]) {
    games[actKey]();
  }
}

function goBackToMenu() {
  if (currentAge === null) showAgeMenu();
  else showGameMenu(currentAge);
}

function openStickers() {
  currentScreen = 'stickers';
  renderStickerBook(viewEl, goBackToMenu);
}

function openWardrobe() {
  currentScreen = 'wardrobe';
  renderWardrobeScreen(viewEl, {
    onBack: goBackToMenu,
    onCelebrate: fireConfetti,
    onToast: showToast
  });
}

const games = createGames({
  viewEl: gameStageEl,
  onMenu: goBackToMenu,
  onCelebrate: fireConfetti,
  onToast: showToast,
  getAgeId: () => currentAge ?? 0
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
  if (currentScreen === 'play' || currentScreen === 'stickers' || currentScreen === 'wardrobe') goBackToMenu();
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

$('speed-btn').addEventListener('click', () => {
  if (store.settings.timerLocked || parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  parentCtrl.openSpeedPicker();
});

$('mute-btn').addEventListener('click', () => {
  if (parentCtrl.isOpen()) return;
  hapticTap();
  const ui = t();
  const currentlyMuted = !store.settings.tts && !store.settings.sfx;
  if (currentlyMuted) {
    store.updateSettings({ tts: true, sfx: true });
    muteActivePlayback(false);
    sfx('pop');
    showToast(ui.muteOn);
  } else {
    store.updateSettings({ tts: false, sfx: false });
    muteActivePlayback(true);
    showToast(ui.muteOff);
  }
});

$('gear').addEventListener('click', () => {
  if (parentCtrl.isOpen()) return;
  hapticTap();
  sfx('pop');
  parentCtrl.openFromGear();
});

// --- Bộ đếm thời gian chơi thông minh & Tự phục hồi âm thanh trên máy tính bảng ---
document.addEventListener('visibilitychange', () => {
  appForeground = document.visibilityState === 'visible';
  if (!appForeground) stopSpeech();
  else resumeAudioOnForeground();
});

window.addEventListener('pageshow', () => {
  resumeAudioOnForeground();
});

window.addEventListener('focus', () => {
  resumeAudioOnForeground();
});

if (audioUnlockEl) {
  onAudioBlockedChange((blocked) => {
    const soundEnabled = store.settings.tts || store.settings.sfx;
    if (blocked && soundEnabled) {
      audioUnlockEl.textContent =
        getLang() === 'en' ? '🔊 Tap here to turn on sound' : '🔊 Chạm vào đây để bật âm thanh';
      audioUnlockEl.hidden = false;
    } else {
      audioUnlockEl.hidden = true;
    }
  });

  audioUnlockEl.addEventListener('click', () => {
    hapticTap();
    primeAudioInGesture(true);
    sfx('pop');
  });
}

if (Capacitor.isNativePlatform()) {
  App.addListener('appStateChange', ({ isActive }) => {
    appForeground = isActive;
    if (!isActive) stopSpeech();
    else resumeAudioOnForeground();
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
