// Sổ Sticker & Bảng thành tích cho bé

import { STICKERS } from '../data/stickers.js';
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

  viewEl.innerHTML = `
    <section class="sticker-screen">
      <div class="sticker-hero">
        ${renderBear('cheer', 'sm')}
        <div class="say">
          <div class="en">Sticker Book!</div>
          <div class="vi">Sổ Sticker của ${escapeHtml(profile.name)} (${unlockedCount}/${STICKERS.length})</div>
        </div>
      </div>

      <div class="summary-strip">
        <div class="stat-chip"><strong>⭐ ${profile.stars || 0}</strong><span>Ngôi sao</span></div>
        <div class="stat-chip"><strong>🎮 ${profile.gamesPlayed || 0}</strong><span>Ván đã chơi</span></div>
        <div class="stat-chip"><strong>🔥 ${profile.streakDays || 1}</strong><span>Ngày liên tiếp</span></div>
      </div>

      <div class="sticker-grid" id="sticker-grid">
        ${STICKERS.map((s) => {
          const isOpen = owned.has(s.id);
          return `
            <button class="sticker-card ${isOpen ? 'unlocked' : 'locked'}" data-sid="${s.id}" aria-label="${escapeHtml(s.vi)}">
              <div class="sticker-emoji">${isOpen ? s.emoji : '🔒'}</div>
              <div class="sticker-name">${isOpen ? escapeHtml(s.vi) : 'Chưa mở'}</div>
              <div class="sticker-rule">${escapeHtml(isOpen ? s.en : s.rule)}</div>
            </button>
          `;
        }).join('')}
      </div>

      <button class="big alt" id="sticker-back">🏠 Quay lại chơi</button>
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
        speakSeq([
          [s.en + '!', 'en-US'],
          [s.vi, 'vi-VN']
        ]);
      } else {
        sfx('pop');
        speakSeq([[s.rule, 'vi-VN']]);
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
