// Màn hình Tủ đồ hóa trang của bạn Gấu — Bé dùng sao tích lũy đổi phụ kiện cực xinh (100% miễn phí)

import { BEAR_ACCESSORIES } from '../data/wardrobe.js';
import { getLang, t } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, stopSpeech } from '../services/audio.js';
import { hapticTap, hapticSuccess, hapticError } from '../services/haptics.js';
import { renderBear, animateBear } from './bear.js';

export function renderWardrobeScreen(viewEl, { onBack, onCelebrate, onToast }) {
  stopSpeech();

  function draw() {
    const lang = getLang();
    const ui = t();
    const profile = store.activeProfile;
    const avail = store.getAvailableStars();
    const owned = new Set(profile.ownedAccessories || []);
    const eq = profile.equipped || {};
    const title = lang === 'en' ? 'Bear’s Wardrobe' : 'Tủ đồ của bạn Gấu';
    const sub =
      lang === 'en'
        ? `Spend earned stars to dress up Bear! (${avail} ⭐ available)`
        : `Bé dùng sao kiếm được để hóa trang cho bạn Gấu nhé! (Còn ${avail} ⭐ để đổi)`;

    viewEl.innerHTML = `
      <section class="wardrobe-screen">
        <div class="topic-hub-head">
          <button type="button" class="topic-circle-back" id="wb-back" aria-label="${ui.backToPlay}">⬅</button>
          <div class="topic-banner-pill">
            <span class="banner-star">★</span>
            <span>🐻 ${title.toUpperCase()}</span>
            <span class="banner-star">★</span>
          </div>
        </div>

        <div class="wardrobe-preview">
          ${renderBear('cheer', 'lg', 'home')}
          <div class="say">
            <div class="en">⭐ ${avail} ${lang === 'en' ? 'stars to spend' : 'sao để đổi quà'}</div>
            <div class="vi">${sub}</div>
          </div>
        </div>

        <div class="wardrobe-grid">
          ${BEAR_ACCESSORIES.map((acc) => {
            const isOwned = owned.has(acc.id);
            const isEquipped = eq[acc.slot] === acc.id;
            const canBuy = avail >= acc.cost;
            const btnLabel = isEquipped
              ? lang === 'en'
                ? '✓ Wearing'
                : '✓ Đang đội'
              : isOwned
                ? lang === 'en'
                  ? 'Put on'
                  : 'Mặc ngay'
                : `⭐ ${acc.cost}`;
            return `
              <button
                type="button"
                class="wardrobe-card ${isEquipped ? 'equipped' : isOwned ? 'owned' : canBuy ? 'can-buy' : 'locked'}"
                data-acc="${acc.id}"
              >
                <span class="wb-emo">${acc.emoji}</span>
                <strong class="wb-name">${lang === 'en' ? acc.en : acc.vi}</strong>
                <span class="wb-btn">${btnLabel}</span>
              </button>
            `;
          }).join('')}
        </div>

        <button class="big alt" id="wb-back-bottom">${ui.backToPlay}</button>
      </section>
    `;

    viewEl.querySelector('#wb-back').addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      onBack();
    });
    viewEl.querySelector('#wb-back-bottom').addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      onBack();
    });

    viewEl.querySelectorAll('[data-acc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const acc = BEAR_ACCESSORIES.find((a) => a.id === btn.dataset.acc);
        if (!acc) return;
        const alreadyOwned = (store.activeProfile.ownedAccessories || []).includes(acc.id);
        if (alreadyOwned) {
          store.toggleAccessory(acc);
          hapticTap();
          sfx('pop');
          draw();
          animateBear(viewEl, 'dance');
          return;
        }
        if (store.buyAccessory(acc)) {
          hapticSuccess();
          sfx('sticker');
          if (typeof onCelebrate === 'function') onCelebrate();
          if (typeof onToast === 'function') {
            onToast(
              lang === 'en'
                ? `🎉 Bear got a new ${acc.en}!`
                : `🎉 Bạn Gấu vừa nhận ${acc.emoji} ${acc.vi}!`
            );
          }
          draw();
          animateBear(viewEl, 'dance');
        } else {
          hapticError();
          sfx('bad');
          const need = acc.cost - store.getAvailableStars();
          if (typeof onToast === 'function') {
            onToast(
              lang === 'en'
                ? `Play more to earn ${need} more ⭐!`
                : `Bé chơi thêm để kiếm ${need} ⭐ nữa nhé!`
            );
          }
        }
      });
    });
  }

  draw();
}
