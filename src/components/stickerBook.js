// Sổ Sticker & Bảng thành tích cho bé (hỗ trợ Tiếng Việt / English / Song ngữ)

import { STICKERS } from '../data/stickers.js';
import { getLang, t, formatSay, filterSpeech } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, speakSeq, stopSpeech } from '../services/audio.js';
import { hapticTap } from '../services/haptics.js';
import { renderBear } from './bear.js';

export function renderStickerBook(viewEl, onBack) {
  stopSpeech();
  store.markStickersSeen();
  const profile = store.activeProfile;
  const owned = new Set(profile.unlockedStickers || ['welcome_bear']);
  const unlockedCount = STICKERS.filter((s) => owned.has(s.id)).length;
  const lang = getLang();
  const ui = t();
  const hero = formatSay(
    `Sticker Book!`,
    `Sổ Sticker của ${profile.name} (${unlockedCount}/${STICKERS.length})`
  );

  viewEl.innerHTML = `
    <section class="sticker-screen">
      <div class="sticker-hero">
        ${renderBear('cheer', 'sm')}
        <div class="say">
          <div class="en">${escapeHtml(lang === 'en' ? ui.stickerOf(profile.name, unlockedCount, STICKERS.length) : hero.primary)}</div>
          ${hero.secondary ? `<div class="vi">${escapeHtml(hero.secondary)}</div>` : ''}
        </div>
      </div>

      <div class="summary-strip">
        <div class="stat-chip"><strong>⭐ ${profile.stars || 0}</strong><span>${ui.statStars}</span></div>
        <div class="stat-chip"><strong>🎮 ${profile.gamesPlayed || 0}</strong><span>${ui.statGames}</span></div>
        <div class="stat-chip"><strong>🔥 ${profile.streakDays || 1}</strong><span>${ui.statStreak}</span></div>
      </div>

      <div class="sticker-grid" id="sticker-grid">
        ${STICKERS.map((s) => {
          const isOpen = owned.has(s.id);
          const title = lang === 'en' ? s.en : s.vi;
          const sub = isOpen
            ? lang === 'both'
              ? s.en
              : lang === 'en'
                ? 'Unlocked'
                : 'Đã mở'
            : lang === 'en'
              ? s.ruleEn
              : s.rule;
          return `
            <button class="sticker-card ${isOpen ? 'unlocked' : 'locked'}" data-sid="${s.id}" aria-label="${escapeHtml(title)}">
              <div class="sticker-emoji">${isOpen ? s.emoji : '🔒'}</div>
              <div class="sticker-name">${isOpen ? escapeHtml(title) : ui.lockedLabel}</div>
              <div class="sticker-rule">${escapeHtml(sub)}</div>
            </button>
          `;
        }).join('')}
      </div>

      <button class="big alt" id="sticker-back">${ui.backToPlay}</button>
    </section>
  `;

  viewEl.querySelectorAll('.sticker-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = STICKERS.find((x) => x.id === btn.dataset.sid);
      if (!s) return;
      hapticTap();
      if (owned.has(s.id)) {
        sfx('sticker');
        btn.classList.remove('pop-anim');
        void btn.getBoundingClientRect();
        btn.classList.add('pop-anim');
        speakSeq(
          filterSpeech([
            [s.en + '!', 'en-US'],
            [s.vi, 'vi-VN']
          ])
        );
      } else {
        sfx('pop');
        speakSeq(lang === 'en' ? [[s.ruleEn, 'en-US']] : [[s.rule, 'vi-VN']]);
      }
    });
  });

  viewEl.querySelector('#sticker-back').addEventListener('click', () => {
    sfx('pop');
    hapticTap();
    onBack();
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}
