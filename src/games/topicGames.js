// Bộ trò chơi "Đọc theo" (Flashcard) & "Tìm hình" dùng chung cho các Chủ đề mới (Hoa quả, Phương tiện, Loài hoa, Đồ dùng, Chữ số, Màu sắc, Hình học)

import { TOPIC_DECKS } from '../data/topics.js';
import { getLang, t, filterSpeech } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, speakSeq, stopSpeech } from '../services/audio.js';
import { hapticTap } from '../services/haptics.js';
import { shuffle, makeChoicesFromPool, runQuiz } from './quizEngine.js';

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

      viewEl.innerHTML = `
        <section class="animal-explore">
          <button class="say animal-stage-card" id="dk-stage" aria-label="Chạm để đọc theo"></button>
          <div class="nav">
            <button class="big" id="dk-pv" aria-label="Thẻ trước">◀</button>
            <button class="big" id="dk-sp" aria-label="Đọc lại">🔊</button>
            <button class="big" id="dk-nx" aria-label="Thẻ sau">▶</button>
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

      function showItem(i) {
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
            store.recordGameResult(`deck_${deckKey}_learn`, { correctFirst: 4, total: 4 });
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
          ])
        );
      }

      grid.querySelectorAll('[data-di]').forEach((btn) => {
        btn.addEventListener('click', () => showItem(parseInt(btn.dataset.di, 10)));
      });
      stage.addEventListener('click', () => showItem(cur));
      viewEl.querySelector('#dk-pv').addEventListener('click', () => showItem((cur + deck.length - 1) % deck.length));
      viewEl.querySelector('#dk-nx').addEventListener('click', () => showItem((cur + 1) % deck.length));
      viewEl.querySelector('#dk-sp').addEventListener('click', () => showItem(cur));

      showItem(0);
    };
  }

  function makeDeckQuiz(deckKey) {
    return function deckQuiz() {
      const deck = TOPIC_DECKS[deckKey] || [];
      const ageId = typeof getAgeId === 'function' ? getAgeId() : 0;
      const isToddler = ageId === 0;
      const wrongCount = isToddler ? 1 : 2;
      const sample = shuffle(deck).slice(0, Math.min(5, deck.length));
      const artOf = (x) => `<span class="giant-animal-wrap" style="background:${x.bg}">${x.art}</span>`;

      runQuiz({
        ...common,
        gameKey: `deck_${deckKey}_quiz`,
        rounds: sample.length,
        hintOnMiss: true,
        onAgain: deckQuiz,
        buildRound: (r) => {
          const target = sample[r];
          const m = makeChoicesFromPool(target, deck, artOf, wrongCount);
          return {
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
