// Bộ trò chơi "Đọc theo" (Flashcard + Tự chạy) & "Tìm hình" (Lặp lại thông minh) cho các Chủ đề

import { TOPIC_DECKS } from '../data/topics.js';
import { getLang, t, filterSpeech } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, speakSeq, stopSpeech, getSpeedProfile } from '../services/audio.js';
import { hapticTap } from '../services/haptics.js';
import { prioritizeWeak, makeChoicesFromPool, runQuiz } from './quizEngine.js';

function mapOf(arr, keyFn, valFn) {
  const m = {};
  arr.forEach((x) => {
    m[keyFn(x)] = valFn(x);
  });
  return m;
}

export function createTopicDeckGames({ viewEl, onMenu, onCelebrate, onToast, getAgeId }) {
  const common = { viewEl, onMenu, onCelebrate, onToast };

  function makeDeckExplore(deckKey) {
    return function deckExplore() {
      stopSpeech();
      const deck = TOPIC_DECKS[deckKey] || [];
      const visited = new Set();
      let cur = 0;
      let autoPlaying = false;
      let autoTimer = null;

      const lang0 = getLang();
      const autoOnTxt = lang0 === 'en' ? '⏸️ Pause' : '⏸️ Dừng';
      const autoOffTxt = lang0 === 'en' ? '▶️ Auto' : '▶️ Tự chạy';

      viewEl.innerHTML = `
        <section class="animal-explore">
          <button class="say animal-stage-card" id="dk-stage" aria-label="Chạm để đọc theo"></button>
          <div class="nav">
            <button class="big" id="dk-pv" aria-label="Thẻ trước">◀</button>
            <button class="big" id="dk-sp" aria-label="Đọc lại">🔊</button>
            <button class="big" id="dk-nx" aria-label="Thẻ sau">▶</button>
            <button class="big alt auto-btn" id="dk-auto" aria-label="Tự động đọc">${autoOffTxt}</button>
          </div>
          <div class="animal-grid" id="dk-grid">
            ${deck
              .map(
                (item, i) => `
              <button class="animal-tile" data-di="${i}" style="background:${item.bg}" aria-label="${item.labelVi}">
                <span class="an-art-sm">${item.art}</span>
                <span class="an-lbl">${getLang() === 'en' ? item.labelEn : item.labelVi}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </section>
      `;

      const grid = viewEl.querySelector('#dk-grid');
      const stage = viewEl.querySelector('#dk-stage');
      const autoBtn = viewEl.querySelector('#dk-auto');

      function stopAuto() {
        autoPlaying = false;
        clearTimeout(autoTimer);
        if (autoBtn) {
          autoBtn.textContent = autoOffTxt;
          autoBtn.classList.remove('active');
        }
      }

      function showItem(i, fromAuto = false) {
        if (!viewEl.contains(stage)) {
          stopAuto();
          return;
        }
        clearTimeout(autoTimer);
        if (!fromAuto && autoPlaying) stopAuto();

        cur = i;
        const item = deck[i];
        const lang = getLang();
        const ui = t();

        if (!visited.has(i)) {
          visited.add(i);
          if (visited.size % 4 === 0) {
            const unlocked = store.addStar(1);
            if (unlocked.length && onToast) {
              onToast(ui.toastSticker(unlocked[0].emoji, lang === 'en' ? unlocked[0].en : unlocked[0].vi));
            }
          }
          if (visited.size === Math.min(4, deck.length)) {
            const res = store.recordGameResult(`deck_${deckKey}_learn`, { correctFirst: 4, total: 4 });
            if (res.questCompleted && onToast) {
              onToast(lang === 'en' ? '🎯 Daily Goal Complete! +3 ⭐' : '🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐');
            }
          }
        }

        const mainTitle = lang === 'en' ? item.labelEn : item.labelVi;
        const subTitle =
          lang === 'both'
            ? `${item.labelEn} • Chạm để đọc theo`
            : lang === 'en'
              ? '🔊 Tap the picture to repeat!'
              : '🔊 Bé chạm vào hình để đọc theo nhé!';

        stage.style.background = item.bg;
        stage.innerHTML = `
          <div class="an-stage-art"><span class="b">${item.art}</span></div>
          <div class="en">${mainTitle}</div>
          <div class="vi">${subTitle}</div>
        `;

        Array.from(grid.children).forEach((btn, idx) => {
          btn.classList.toggle('active', idx === i);
        });

        hapticTap();
        sfx('pop');
        speakSeq(
          filterSpeech([
            [`${item.en}!`, 'en-US'],
            [item.vi, 'vi-VN']
          ]),
          () => {
            if (autoPlaying && viewEl.contains(stage)) {
              autoTimer = setTimeout(() => {
                if (autoPlaying && viewEl.contains(stage)) {
                  showItem((cur + 1) % deck.length, true);
                }
              }, getSpeedProfile().autoPlayDelayMs);
            }
          }
        );
      }

      grid.querySelectorAll('[data-di]').forEach((btn) => {
        btn.addEventListener('click', () => showItem(parseInt(btn.dataset.di, 10)));
      });
      stage.addEventListener('click', () => showItem(cur));
      viewEl.querySelector('#dk-pv').addEventListener('click', () => showItem((cur + deck.length - 1) % deck.length));
      viewEl.querySelector('#dk-nx').addEventListener('click', () => showItem((cur + 1) % deck.length));
      viewEl.querySelector('#dk-sp').addEventListener('click', () => showItem(cur));
      autoBtn.addEventListener('click', () => {
        hapticTap();
        if (autoPlaying) {
          stopAuto();
        } else {
          autoPlaying = true;
          autoBtn.textContent = autoOnTxt;
          autoBtn.classList.add('active');
          showItem(cur, true);
        }
      });

      showItem(0);
    };
  }

  function makeDeckQuiz(deckKey) {
    return function deckQuiz() {
      const deck = TOPIC_DECKS[deckKey] || [];
      const ageId = typeof getAgeId === 'function' ? getAgeId() : 0;
      const isToddler = ageId === 0;
      const wrongCount = isToddler ? 1 : 2;
      const gameKey = `deck_${deckKey}_quiz`;
      const sample = prioritizeWeak(deck, (x) => `${deckKey}:${x.id}`, gameKey, Math.min(5, deck.length));
      const artOf = (x) => `<span class="giant-animal-wrap" style="background:${x.bg}">${x.art}</span>`;

      runQuiz({
        ...common,
        gameKey,
        rounds: sample.length,
        hintOnMiss: true,
        onAgain: deckQuiz,
        buildRound: (r) => {
          const target = sample[r];
          const m = makeChoicesFromPool(target, deck, artOf, wrongCount);
          return {
            itemKey: `${deckKey}:${target.id}`,
            itemLabelVi: target.labelVi,
            itemLabelEn: target.labelEn,
            en: `Where is the ${target.en}?`,
            vi: `${target.labelVi} ở đâu nhỉ?`,
            say: [
              [`Where is the ${target.en}?`, 'en-US'],
              [`${target.labelVi} ở đâu nhỉ?`, 'vi-VN']
            ],
            opts: m.opts,
            answerIndex: m.answerIndex,
            giant: isToddler,
            svgOpt: !isToddler,
            nm: mapOf(deck, artOf, (x) => `${x.en}!`),
            nmVi: mapOf(deck, artOf, (x) => x.vi),
            win: [
              [`${target.en}!`, 'en-US'],
              [target.vi, 'vi-VN']
            ],
            we: `${target.labelEn}!`,
            wv: `${target.labelVi} nè!`
          };
        }
      });
    };
  }

  const out = {};
  Object.keys(TOPIC_DECKS).forEach((deckKey) => {
    out[`deck_${deckKey}_learn`] = makeDeckExplore(deckKey);
    out[`deck_${deckKey}_quiz`] = makeDeckQuiz(deckKey);
  });
  return out;
}
