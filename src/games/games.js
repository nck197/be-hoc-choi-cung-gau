// Toàn bộ 18 hoạt động giáo dục cho 5 nhóm tuổi (2–11 tuổi)
// Hỗ trợ đầy đủ 3 chế độ ngôn ngữ: Tiếng Việt ('vi'), English ('en') và Song ngữ ('both')

import {
  LETTERS,
  PICNIC_ITEMS,
  VOCAB_BASIC,
  VOCAB_HARD,
  COLORS,
  SHAPES,
  MEMORY_POOL
} from '../data/content.js';
import { VI_LETTERS, VI_SYLLABLES, VI_TONES } from '../data/vietnamese.js';
import { ANIMALS } from '../data/animals.js';
import { ANIMAL_SVGS } from '../components/animalArt.js';
import { getLang, t, formatSay, filterSpeech } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, animalSfx, speakSeq, speakSingle, stopSpeech, getSpeedProfile, numberToSpeech } from '../services/audio.js';
import { hapticTap, hapticSuccess, hapticError } from '../services/haptics.js';
import { renderBear, animateBear } from '../components/bear.js';
import { createTopicDeckGames } from './topicGames.js';
import { createTraceGames } from './traceGame.js';
import {
  rnd,
  pk,
  shuffle,
  prioritizeWeak,
  makeChoicesFromPool,
  makeNumChoices,
  cap,
  renderProgressDots,
  renderCompleteScreen,
  runQuiz
} from './quizEngine.js';

function mapOf(arr, keyFn, valFn) {
  const m = {};
  arr.forEach((x) => {
    m[keyFn(x)] = valFn(x);
  });
  return m;
}

function colorSvg(c) {
  return `<svg class="shape-svg" viewBox="0 0 100 100" aria-label="${c.vi}"><circle cx="50" cy="50" r="38" fill="${c.hex}" stroke="${c.stroke}" stroke-width="5"/><ellipse cx="38" cy="36" rx="10" ry="6" fill="#fff" opacity="0.35" transform="rotate(-25 38 36)"/></svg>`;
}

export function createGames({ viewEl, onMenu, onCelebrate, onToast, getAgeId }) {
  const common = { viewEl, onMenu, onCelebrate, onToast };
  const topicDeckGames = createTopicDeckGames({ viewEl, onMenu, onCelebrate, onToast, getAgeId });
  const traceGames = createTraceGames({ viewEl, onCelebrate, onToast });

  // === NHÓM 1–2 TUỔI: NHẬN BIẾT CON VẬT & TIẾNG KÊU (hình khổng lồ, cực dễ chạm, hỗ trợ Tự chạy) ===

  // 00a. Làm quen 12 con vật — Hình vẽ hoạt hình SVG KHỔNG LỒ, chạm là phát tiếng kêu THẬT & giọng kể tự nhiên!
  function animalExplore() {
    stopSpeech();
    const visited = new Set();
    let cur = 0;
    let autoPlaying = false;
    let autoTimer = null;

    const lang0 = getLang();
    const autoOnTxt = lang0 === 'en' ? '⏸️ Pause' : '⏸️ Dừng';
    const autoOffTxt = lang0 === 'en' ? '▶️ Auto' : '▶️ Tự chạy';

    viewEl.innerHTML = `
      <section class="animal-explore">
        <button class="say animal-stage-card" id="an-stage" aria-label="Chạm để nghe lại"></button>
        <div class="nav">
          <button class="big" id="an-pv" aria-label="Con vật trước">◀</button>
          <button class="big" id="an-sp" aria-label="Nghe lại">🔊</button>
          <button class="big" id="an-nx" aria-label="Con vật sau">▶</button>
          <button class="big alt auto-btn" id="an-auto" aria-label="Tự động chạy">${autoOffTxt}</button>
        </div>
        <div class="animal-grid" id="an-grid">
          ${ANIMALS.map(
            (a, i) => `
            <button class="animal-tile" data-ai="${i}" style="background:${a.bg}" aria-label="${cap(a.vi)}">
              <span class="an-art-sm">${ANIMAL_SVGS[a.id]}</span>
              <span class="an-lbl">${getLang() === 'en' ? a.labelEn : a.labelVi}</span>
            </button>
          `
          ).join('')}
        </div>
      </section>
    `;

    const grid = viewEl.querySelector('#an-grid');
    const stage = viewEl.querySelector('#an-stage');
    const autoBtn = viewEl.querySelector('#an-auto');

    function stopAuto() {
      autoPlaying = false;
      clearTimeout(autoTimer);
      if (autoBtn) {
        autoBtn.textContent = autoOffTxt;
        autoBtn.classList.remove('active');
      }
    }

    function showAnimal(i, fromAuto = false) {
      if (!viewEl.contains(stage)) {
        stopAuto();
        return;
      }
      clearTimeout(autoTimer);
      if (!fromAuto && autoPlaying) stopAuto();

      cur = i;
      const a = ANIMALS[i];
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
        if (visited.size === 4) {
          const res = store.recordGameResult('animalExplore', { correctFirst: 4, total: 4 });
          if (res.questCompleted && onToast) {
            onToast(lang === 'en' ? '🎯 Daily Goal Complete! +3 ⭐' : '🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐');
          }
        }
      }

      const mainTitle = lang === 'en' ? a.labelEn : a.labelVi;
      const subTitle =
        lang === 'both'
          ? `${a.labelEn} • Chạm để nghe lại`
          : lang === 'en'
            ? '🔊 Tap to hear the animal again!'
            : '🔊 Bé chạm vào hình để nghe lại nhé!';

      stage.style.background = a.bg;
      stage.innerHTML = `
        <div class="an-stage-art"><span class="b">${ANIMAL_SVGS[a.id]}</span></div>
        <div class="en">${mainTitle}</div>
        <div class="vi">${subTitle}</div>
      `;

      Array.from(grid.children).forEach((btn, idx) => {
        btn.classList.toggle('active', idx === i);
      });

      hapticTap();
      speakSeq(
        filterSpeech([
          [`__sfx:${a.id}`, 'sfx'],
          [a.exploreEn, 'en-US'],
          [a.exploreVi, 'vi-VN']
        ]),
        () => {
          if (autoPlaying && viewEl.contains(stage)) {
            autoTimer = setTimeout(() => {
              if (autoPlaying && viewEl.contains(stage)) {
                showAnimal((cur + 1) % ANIMALS.length, true);
              }
            }, getSpeedProfile().autoPlayDelayMs);
          }
        }
      );
    }

    grid.querySelectorAll('[data-ai]').forEach((btn) => {
      btn.addEventListener('click', () => showAnimal(parseInt(btn.dataset.ai, 10)));
    });
    stage.addEventListener('click', () => showAnimal(cur));
    viewEl.querySelector('#an-pv').addEventListener('click', () => showAnimal((cur + ANIMALS.length - 1) % ANIMALS.length));
    viewEl.querySelector('#an-nx').addEventListener('click', () => showAnimal((cur + 1) % ANIMALS.length));
    viewEl.querySelector('#an-sp').addEventListener('click', () => showAnimal(cur));
    autoBtn.addEventListener('click', () => {
      hapticTap();
      if (autoPlaying) {
        stopAuto();
      } else {
        autoPlaying = true;
        autoBtn.textContent = autoOnTxt;
        autoBtn.classList.add('active');
        showAnimal(cur, true);
      }
    });

    showAnimal(0);
  }

  // 00b. Tìm con vật (1–2 tuổi — 2 TRANH HOẠT HÌNH SVG KHỔNG LỒ + Lặp lại thông minh)
  function animalFind() {
    const sample = prioritizeWeak(ANIMALS, (x) => `animal:${x.id}`, 'animalFind', 5);
    const svgOf = (x) => `<span class="giant-animal-wrap" style="background:${x.bg}">${ANIMAL_SVGS[x.id]}</span>`;
    runQuiz({
      ...common,
      gameKey: 'animalFind',
      rounds: sample.length,
      hintOnMiss: true,
      onAgain: animalFind,
      buildRound: (r) => {
        const target = sample[r];
        const m = makeChoicesFromPool(target, ANIMALS, svgOf, 1);
        return {
          itemKey: `animal:${target.id}`,
          itemLabelVi: target.labelVi,
          itemLabelEn: target.labelEn,
          en: target.findEn,
          vi: target.findVi,
          say: [
            [target.findEn, 'en-US'],
            [target.findVi, 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          giant: true,
          nm: mapOf(ANIMALS, svgOf, (x) => x.exploreEn),
          nmVi: mapOf(ANIMALS, svgOf, (x) => x.exploreVi),
          win: [
            [`__sfx:${target.id}`, 'sfx'],
            [target.exploreEn, 'en-US'],
            [target.exploreVi, 'vi-VN']
          ],
          we: `${target.labelEn}! ${target.e}`,
          wv: `${target.labelVi} nè! ${target.e}`
        };
      }
    });
  }

  // 00c. Con nào kêu thế nhỉ? (1–2 tuổi — phát TIẾNG KÊU THẬT + Lặp lại thông minh)
  function animalSound() {
    const sample = prioritizeWeak(ANIMALS, (x) => `animalSnd:${x.id}`, 'animalSound', 5);
    const svgOf = (x) => `<span class="giant-animal-wrap" style="background:${x.bg}">${ANIMAL_SVGS[x.id]}</span>`;
    runQuiz({
      ...common,
      gameKey: 'animalSound',
      rounds: sample.length,
      hintOnMiss: true,
      onAgain: animalSound,
      buildRound: (r) => {
        const target = sample[r];
        const m = makeChoicesFromPool(target, ANIMALS, svgOf, 1);
        const bubbleLabel = getLang() === 'en' ? '🔊 Tap to hear the sound again!' : '🔊 Chạm để nghe lại tiếng kêu!';
        return {
          itemKey: `animalSnd:${target.id}`,
          itemLabelVi: `Tiếng kêu: ${target.labelVi}`,
          itemLabelEn: `Sound: ${target.labelEn}`,
          vis: `<button type="button" class="sound-bubble" id="replay-sfx">${bubbleLabel}</button>`,
          en: target.whoEn,
          vi: target.whoVi,
          say: [
            [`__sfx:${target.id}`, 'sfx'],
            [target.whoEn, 'en-US'],
            [target.whoVi, 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          giant: true,
          nm: mapOf(ANIMALS, svgOf, (x) => x.exploreEn),
          nmVi: mapOf(ANIMALS, svgOf, (x) => x.exploreVi),
          win: [
            [`__sfx:${target.id}`, 'sfx'],
            [target.exploreEn, 'en-US'],
            [target.exploreVi, 'vi-VN']
          ],
          we: `${target.labelEn}! ${target.e}`,
          wv: `${target.labelVi} nè! ${target.e}`
        };
      }
    });
  }

  // 0a. Học 29 Chữ cái Tiếng Việt chuẩn Bộ GD&ĐT (hỗ trợ Tự chạy)
  function learnVi() {
    stopSpeech();
    let cur = 0;
    const visited = new Set();
    let autoPlaying = false;
    let autoTimer = null;
    const autoOnTxt = getLang() === 'en' ? '⏸️ Pause' : '⏸️ Dừng';
    const autoOffTxt = getLang() === 'en' ? '▶️ Auto' : '▶️ Tự chạy';

    viewEl.innerHTML = `
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Chạm để nghe lại"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Chữ trước">◀</button>
            <button class="big" id="sp" aria-label="Nghe lại">🔊</button>
            <button class="big" id="nx" aria-label="Chữ sau">▶</button>
            <button class="big alt auto-btn" id="vi-auto" aria-label="Tự chạy">${autoOffTxt}</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid vi-grid" id="letter-grid"></div>
          <div class="vi-legend"><span class="legend-dot"></span> 7 chữ đặc trưng Tiếng Việt: Ă, Â, Đ, Ê, Ô, Ơ, Ư</div>
        </div>
      </section>
    `;

    const grid = viewEl.querySelector('#letter-grid');
    const cardEl = viewEl.querySelector('#card');
    const autoBtn = viewEl.querySelector('#vi-auto');
    VI_LETTERS.forEach((item, idx) => {
      const b = document.createElement('button');
      b.className = 'lt' + (item.special ? ' special' : '');
      b.textContent = item.c;
      b.addEventListener('click', () => selectLetter(idx));
      grid.appendChild(b);
    });

    function stopAuto() {
      autoPlaying = false;
      clearTimeout(autoTimer);
      if (autoBtn) {
        autoBtn.textContent = autoOffTxt;
        autoBtn.classList.remove('active');
      }
    }

    function selectLetter(i, fromAuto = false) {
      if (!viewEl.contains(cardEl)) {
        stopAuto();
        return;
      }
      clearTimeout(autoTimer);
      if (!fromAuto && autoPlaying) stopAuto();
      cur = i;
      const x = VI_LETTERS[i];
      if (!visited.has(i)) {
        visited.add(i);
        if (visited.size === 6) {
          const res = store.recordGameResult('learnVi', { correctFirst: 6, total: 6 });
          if (res.questCompleted && onToast) {
            onToast(getLang() === 'en' ? '🎯 Daily Goal Complete! +3 ⭐' : '🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐');
          }
        }
      }
      cardEl.innerHTML = `
        <div class="L">${x.c} ${x.low}</div>
        <div class="E"><span class="b">${x.e}</span></div>
        <div class="en">${x.label}</div>
        <div class="vi">${cap(x.word)}</div>
      `;
      Array.from(grid.children).forEach((b, j) => {
        b.classList.toggle('on', j === i);
        b.classList.toggle('seen', visited.has(j));
      });
      hapticTap();
      sfx('pop');
      speakSeq([[x.read, 'vi-VN']], () => {
        if (autoPlaying && viewEl.contains(cardEl)) {
          autoTimer = setTimeout(() => {
            if (autoPlaying && viewEl.contains(cardEl)) {
              selectLetter((cur + 1) % VI_LETTERS.length, true);
            }
          }, getSpeedProfile().autoPlayDelayMs);
        }
      });
    }

    viewEl.querySelector('#pv').addEventListener('click', () => selectLetter((cur + VI_LETTERS.length - 1) % VI_LETTERS.length));
    viewEl.querySelector('#nx').addEventListener('click', () => selectLetter((cur + 1) % VI_LETTERS.length));
    viewEl.querySelector('#sp').addEventListener('click', () => selectLetter(cur));
    cardEl.addEventListener('click', () => selectLetter(cur));
    autoBtn.addEventListener('click', () => {
      hapticTap();
      if (autoPlaying) stopAuto();
      else {
        autoPlaying = true;
        autoBtn.textContent = autoOnTxt;
        autoBtn.classList.add('active');
        selectLetter(cur, true);
      }
    });

    selectLetter(0);
  }

  // 0b. Tìm chữ cái Tiếng Việt (ưu tiên cặp chữ hay nhầm & lặp lại chữ bé vừa nhầm)
  function findVi() {
    const sample = prioritizeWeak(VI_LETTERS, (x) => `viLetter:${x.c}`, 'findVi', 6);

    runQuiz({
      ...common,
      gameKey: 'findVi',
      rounds: sample.length,
      hintOnMiss: true,
      forceVietnamese: true,
      onAgain: findVi,
      buildRound: (r) => {
        const item = sample[r];
        const opts = shuffle([item.c, ...item.conf.slice(0, 2)]);
        return {
          itemKey: `viLetter:${item.c}`,
          itemLabelVi: item.label,
          itemLabelEn: `Letter ${item.c}`,
          en: `Listen & find the Vietnamese letter!`,
          vi: `Bé nghe và chạm vào chữ đúng nhé!`,
          say: [[`${item.call} đâu nhỉ?`, 'vi-VN']],
          opts,
          answerIndex: opts.indexOf(item.c),
          nm: mapOf(VI_LETTERS, (x) => x.c, (x) => x.call),
          nmVi: mapOf(VI_LETTERS, (x) => x.c, (x) => x.call),
          win: [[item.read, 'vi-VN']],
          we: `${item.c}  ${item.e}`,
          wv: `${item.label} · ${cap(item.word)} ${item.e}`
        };
      }
    });
  }

  // 0c. Tập ghép vần & đánh vần chuẩn tiền tiểu học (5–6 tuổi)
  function ghepVan() {
    const sample = prioritizeWeak(VI_SYLLABLES, (x) => `syl:${x.id}`, 'ghepVan', 6);
    runQuiz({
      ...common,
      gameKey: 'ghepVan',
      rounds: sample.length,
      hintOnMiss: true,
      forceVietnamese: true,
      onAgain: ghepVan,
      buildRound: (r) => {
        const item = sample[r];
        const opts = shuffle([item.rime, ...item.wrongs]);
        return {
          itemKey: `syl:${item.id}`,
          itemLabelVi: `Ghép vần: ${item.word}`,
          itemLabelEn: `Syllable: ${item.word}`,
          vis: `
            <div class="spell-emo">${item.e}</div>
            <div class="syl-eq">
              <span class="syl-part">${item.onset}</span>
              <span class="syl-plus">+</span>
              <span class="syl-blank">?</span>
            </div>
          `,
          en: `Blend the syllable!`,
          vi: `Nghe và ghép vần đúng nhé!`,
          say: [[`Ghép vần từ ${item.full} nhé!`, 'vi-VN']],
          opts,
          answerIndex: opts.indexOf(item.rime),
          num: true,
          win: [[item.spell, 'vi-VN']],
          we: `${item.onset} + ${item.rime} = ${item.word}!`,
          wv: `${item.onset} + ${item.rime} = ${item.word} (${item.full})`
        };
      }
    });
  }

  // 0d. Luyện 6 thanh điệu Tiếng Việt (không dấu, sắc, huyền, hỏi, ngã, nặng)
  function dauThanh() {
    const sample = prioritizeWeak(VI_TONES, (x) => `tone:${x.id}`, 'dauThanh', 6);
    runQuiz({
      ...common,
      gameKey: 'dauThanh',
      rounds: sample.length,
      hintOnMiss: true,
      forceVietnamese: true,
      onAgain: dauThanh,
      buildRound: (r) => {
        const item = sample[r];
        const opts = shuffle([item.word, ...item.wrongs]);
        return {
          itemKey: `tone:${item.id}`,
          itemLabelVi: `${cap(item.word)} (${item.toneName})`,
          itemLabelEn: `Tone: ${item.word}`,
          vis: `<div class="wordpic-emo">${item.e}</div>`,
          en: `Listen & choose the right tone!`,
          vi: `Nghe và chọn từ viết đúng dấu nhé!`,
          say: [[`Từ nào viết đúng: ${item.full}?`, 'vi-VN']],
          opts,
          answerIndex: opts.indexOf(item.word),
          txt: true,
          win: [[`${cap(item.full)}, ${item.toneName}.`, 'vi-VN']],
          we: `${item.word} (${item.toneName})`,
          wv: `${cap(item.word)} · ${item.toneName}`
        };
      }
    });
  }

  // 1. Học chữ cái A-Z (hỗ trợ Tự chạy & ghi nhận Nhiệm vụ mỗi ngày)
  function learn() {
    stopSpeech();
    let cur = 0;
    const visited = new Set();
    let autoPlaying = false;
    let autoTimer = null;
    const autoOnTxt = getLang() === 'en' ? '⏸️ Pause' : '⏸️ Dừng';
    const autoOffTxt = getLang() === 'en' ? '▶️ Auto' : '▶️ Tự chạy';

    viewEl.innerHTML = `
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Replay"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Previous">◀</button>
            <button class="big" id="sp" aria-label="Replay">🔊</button>
            <button class="big" id="nx" aria-label="Next">▶</button>
            <button class="big alt auto-btn" id="en-auto" aria-label="Auto play">${autoOffTxt}</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid" id="letter-grid"></div>
        </div>
      </section>
    `;

    const grid = viewEl.querySelector('#letter-grid');
    const cardEl = viewEl.querySelector('#card');
    const autoBtn = viewEl.querySelector('#en-auto');
    LETTERS.forEach((item, idx) => {
      const b = document.createElement('button');
      b.className = 'lt';
      b.textContent = item.c;
      b.addEventListener('click', () => selectLetter(idx));
      grid.appendChild(b);
    });

    function stopAuto() {
      autoPlaying = false;
      clearTimeout(autoTimer);
      if (autoBtn) {
        autoBtn.textContent = autoOffTxt;
        autoBtn.classList.remove('active');
      }
    }

    function selectLetter(i, fromAuto = false) {
      if (!viewEl.contains(cardEl)) {
        stopAuto();
        return;
      }
      clearTimeout(autoTimer);
      if (!fromAuto && autoPlaying) stopAuto();
      cur = i;
      const x = LETTERS[i];
      const lang = getLang();
      if (!visited.has(i)) {
        visited.add(i);
        if (visited.size === 5) {
          const res = store.recordGameResult('learn', { correctFirst: 5, total: 5 });
          if (res.questCompleted && onToast) {
            onToast(lang === 'en' ? '🎯 Daily Goal Complete! +3 ⭐' : '🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐');
          }
        }
      }
      cardEl.innerHTML = `
        <div class="L">${x.c} ${x.c.toLowerCase()}</div>
        <div class="E"><span class="b">${x.e}</span></div>
        <div class="en">${lang === 'vi' ? cap(x.vi) : x.ph}</div>
        ${lang === 'en' ? '' : `<div class="vi">${lang === 'vi' ? x.ph : x.vi}</div>`}
      `;
      Array.from(grid.children).forEach((b, j) => {
        b.classList.toggle('on', j === i);
        b.classList.toggle('seen', visited.has(j));
      });
      hapticTap();
      sfx('pop');
      // Chữ cái ABC (Tiếng Anh): luôn đọc chuẩn âm chữ cái tiếng Anh (A, B, C... W, Z), không đọc kiểu "Chữ Bê / Xê / Vê-đúp"
      const speech =
        lang === 'en'
          ? [
              [`${x.c}!`, 'en-US'],
              [x.fx, 'en-US']
            ]
          : lang === 'vi'
            ? [
                [`${x.c}!`, 'en-US'],
                [x.vi, 'vi-VN']
              ]
            : [
                [`${x.c}!`, 'en-US'],
                [x.fx, 'en-US'],
                [x.vi, 'vi-VN']
              ];
      speakSeq(speech, () => {
        if (autoPlaying && viewEl.contains(cardEl)) {
          autoTimer = setTimeout(() => {
            if (autoPlaying && viewEl.contains(cardEl)) {
              selectLetter((cur + 1) % 26, true);
            }
          }, getSpeedProfile().autoPlayDelayMs);
        }
      });
    }

    viewEl.querySelector('#pv').addEventListener('click', () => selectLetter((cur + 25) % 26));
    viewEl.querySelector('#nx').addEventListener('click', () => selectLetter((cur + 1) % 26));
    viewEl.querySelector('#sp').addEventListener('click', () => selectLetter(cur));
    cardEl.addEventListener('click', () => selectLetter(cur));
    autoBtn.addEventListener('click', () => {
      hapticTap();
      if (autoPlaying) stopAuto();
      else {
        autoPlaying = true;
        autoBtn.textContent = autoOnTxt;
        autoBtn.classList.add('active');
        selectLetter(cur, true);
      }
    });

    selectLetter(0);
  }

  // 2. Tìm chữ cái ABC (Tiếng Anh)
  function find() {
    const sample = prioritizeWeak(LETTERS, (x) => `abc:${x.c}`, 'find', 5);
    const lang = getLang();
    runQuiz({
      ...common,
      gameKey: 'find',
      rounds: 5,
      hintOnMiss: true,
      keepEnglishWord: true,
      onAgain: find,
      buildRound: (r) => {
        const tItem = sample[r];
        const m = makeChoicesFromPool(tItem, LETTERS, (x) => x.c);
        return {
          itemKey: `abc:${tItem.c}`,
          itemLabelVi: `ABC: ${tItem.c}`,
          itemLabelEn: `ABC: ${tItem.c}`,
          en: `Where is the letter ${tItem.c}?`,
          vi: `Tìm chữ cái tiếng Anh "${tItem.c}" nhé!`,
          say:
            lang === 'vi'
              ? [
                  ['Tìm chữ cái tiếng Anh này nhé!', 'vi-VN'],
                  [`${tItem.c}!`, 'en-US']
                ]
              : [
                  ['Where is the letter', 'en-US'],
                  [`${tItem.c}!`, 'en-US']
                ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          nm: mapOf(LETTERS, (x) => x.c, (x) => `${x.c}!`),
          nmVi: mapOf(LETTERS, (x) => x.c, (x) => ''),
          win: [
            [tItem.fx, 'en-US'],
            [tItem.vi, 'vi-VN']
          ],
          we: `${tItem.c}  ${tItem.e}`,
          wv: `${tItem.c} · ${tItem.vi}`
        };
      }
    });
  }

  // 3. Gấu đi picnic
  function picnic() {
    const items = shuffle(PICNIC_ITEMS).slice(0, 5);
    const ui = t();
    runQuiz({
      ...common,
      gameKey: 'picnic',
      rounds: 5,
      hintOnMiss: true,
      onAgain: picnic,
      buildRound: (r) => {
        const tItem = items[r];
        const m = makeChoicesFromPool(tItem, items, (x) => x.e);
        return {
          vis: `<div id="basket"><small>${ui.picnicBasket}</small>${
            items
              .slice(0, r)
              .map((x) => x.e)
              .join(' ') || '🧺'
          }</div>`,
          en: `Where is the ${tItem.en}?`,
          vi: `${cap(tItem.vi)} đâu nhỉ?`,
          say: [
            [`Where is the ${tItem.en}?`, 'en-US'],
            [`${tItem.vi} đâu nhỉ?`, 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          nm: mapOf(PICNIC_ITEMS, (x) => x.e, (x) => x.en),
          nmVi: mapOf(PICNIC_ITEMS, (x) => x.e, (x) => x.vi),
          win: [
            [`${tItem.en}!`, 'en-US'],
            [tItem.vi, 'vi-VN']
          ],
          we: `${tItem.en}!  ${tItem.e}`,
          wv: `${cap(tItem.vi)} ${tItem.e}`
        };
      }
    });
  }

  // 4. Đếm số 1–10
  function count() {
    runQuiz({
      ...common,
      gameKey: 'count',
      rounds: 6,
      hintOnMiss: true,
      onAgain: count,
      buildRound: () => {
        const n = 1 + rnd(10);
        const emoji = pk(['🍎', '⭐', '🐟', '🚗', '🌸', '🐶', '🦋']);
        const m = makeNumChoices(n, { min: 1, max: 12 });
        return {
          vis: `<div class="count-items">${(emoji + ' ').repeat(n).trim()}</div>`,
          en: 'How many?',
          vi: 'Có mấy cái nhỉ?',
          say: [
            ['How many? Let’s count!', 'en-US'],
            ['Có mấy cái nhỉ? Bé đếm nào!', 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          num: true,
          win: [
            [`${n}!`, 'en-US'],
            [`có ${n}`, 'vi-VN']
          ],
          we: `${n}!`,
          wv: `Có ${n}`
        };
      }
    });
  }

  // 5. Màu sắc (tự động hiển thị 2 thẻ khổng lồ cho bé 1–2 tuổi, 3 thẻ cho bé lớn hơn)
  function color() {
    const isToddler = typeof getAgeId === 'function' && getAgeId() === 0;
    const sample = prioritizeWeak(COLORS, (x) => `color:${x.en}`, 'color', isToddler ? 5 : 6);
    runQuiz({
      ...common,
      gameKey: 'color',
      rounds: sample.length,
      hintOnMiss: true,
      onAgain: color,
      buildRound: (r) => {
        const tItem = sample[r];
        const m = makeChoicesFromPool(tItem, COLORS, (x) => colorSvg(x), isToddler ? 1 : 2);
        return {
          itemKey: `color:${tItem.en}`,
          itemLabelVi: `Màu ${tItem.vi}`,
          itemLabelEn: cap(tItem.en),
          en: `Where is the ${tItem.en} one?`,
          vi: `Màu ${tItem.vi} đâu nhỉ?`,
          say: [
            [`Where is the ${tItem.en} one?`, 'en-US'],
            [`Màu ${tItem.vi} đâu nhỉ?`, 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          giant: isToddler,
          svgOpt: !isToddler,
          nm: mapOf(COLORS, (x) => colorSvg(x), (x) => x.en),
          nmVi: mapOf(COLORS, (x) => colorSvg(x), (x) => `Màu ${x.vi}`),
          win: [
            [`${tItem.en}!`, 'en-US'],
            [`màu ${tItem.vi}`, 'vi-VN']
          ],
          we: `${cap(tItem.en)}!`,
          wv: `Màu ${tItem.vi}`
        };
      }
    });
  }

  // 6. Hình dạng
  function shape() {
    const sample = prioritizeWeak(SHAPES, (x) => `shape:${x.en}`, 'shape', 6);
    runQuiz({
      ...common,
      gameKey: 'shape',
      rounds: 6,
      hintOnMiss: true,
      onAgain: shape,
      buildRound: (r) => {
        const tItem = sample[r];
        const m = makeChoicesFromPool(tItem, SHAPES, (x) => x.svg);
        return {
          itemKey: `shape:${tItem.en}`,
          itemLabelVi: cap(tItem.vi),
          itemLabelEn: cap(tItem.en),
          en: `Where is the ${tItem.en}?`,
          vi: `${cap(tItem.vi)} đâu nhỉ?`,
          say: [
            [`Where is the ${tItem.en}?`, 'en-US'],
            [`${tItem.vi} đâu nhỉ?`, 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          svgOpt: true,
          nm: mapOf(SHAPES, (x) => x.svg, (x) => x.en),
          nmVi: mapOf(SHAPES, (x) => x.svg, (x) => x.vi),
          win: [
            [`${tItem.en}!`, 'en-US'],
            [tItem.vi, 'vi-VN']
          ],
          we: `${cap(tItem.en)}!`,
          wv: cap(tItem.vi)
        };
      }
    });
  }

  // 7 & 11. Lật thẻ trí nhớ
  function memoryGame(pairCount, gameKey) {
    stopSpeech();
    const ui = t();
    const lang = getLang();
    const chosen = shuffle(MEMORY_POOL).slice(0, pairCount);
    const deck = shuffle(
      chosen.flatMap((item, idx) => [
        { uid: idx * 2, ...item },
        { uid: idx * 2 + 1, ...item }
      ])
    );

    let flipped = [];
    let matchedIds = new Set();
    let moves = 0;
    let lockBoard = false;

    const head = formatSay('Match the pairs!', ui.memoryHint(0, pairCount));

    viewEl.innerHTML = `
      <section class="game-stage">
        <div class="stage-head">
          ${renderBear('happy', 'sm')}
          <div class="say">
            <div class="en" id="mem-en">${head.primary}</div>
            <div class="vi" id="mem-vi" ${head.secondary ? '' : 'hidden'}>${head.secondary}</div>
          </div>
        </div>
        <div class="mem-grid" id="mem-grid">
          ${deck
            .map(
              (card, idx) => `
              <button class="mem-card" data-idx="${idx}" aria-label="${idx + 1}">
                <span class="mem-front">❓</span>
                <span class="mem-back">${card.e}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </section>
    `;

    speakSeq(
      filterSpeech([
        ['Match the pairs!', 'en-US'],
        ['Lật 2 thẻ giống nhau nhé!', 'vi-VN']
      ])
    );

    const memGridEl = viewEl.querySelector('#mem-grid');
    const cards = Array.from(viewEl.querySelectorAll('.mem-card'));
    const enEl = viewEl.querySelector('#mem-en');
    const viEl = viewEl.querySelector('#mem-vi');
    const isMemAlive = () => Boolean(memGridEl && viewEl.contains(memGridEl));

    cards.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (lockBoard) return;
        const card = deck[idx];
        if (matchedIds.has(card.id) || flipped.some((f) => f.idx === idx)) return;

        hapticTap();
        sfx('flip');
        btn.classList.add('open');
        flipped.push({ idx, btn, card });

        if (flipped.length === 2) {
          moves++;
          lockBoard = true;
          const [first, second] = flipped;
          if (first.card.id === second.card.id) {
            matchedIds.add(first.card.id);
            first.btn.classList.add('matched');
            second.btn.classList.add('matched');
            animateBear(viewEl, 'dance');
            hapticSuccess();
            sfx('good');
            const unlocked = store.addStar(1);
            if (unlocked.length && onToast) {
              const s = unlocked[0];
              onToast(ui.toastSticker(s.emoji, lang === 'en' ? s.en : s.vi));
            }
            const lines = formatSay(
              `${cap(first.card.en)}! ${first.card.e} (${matchedIds.size}/${pairCount})`,
              `${cap(first.card.vi)} ${first.card.e} (${matchedIds.size}/${pairCount})`
            );
            enEl.textContent = lines.primary;
            viEl.textContent = lines.secondary;
            viEl.hidden = !lines.secondary;
            flipped = [];

            speakSeq(
              filterSpeech([
                [`${first.card.en}!`, 'en-US'],
                [first.card.vi, 'vi-VN']
              ]),
              () => {
                if (!isMemAlive()) return;
                lockBoard = false;
                if (matchedIds.size === pairCount) {
                  const scoreFirst = moves <= pairCount + 2 ? pairCount : Math.max(1, pairCount - 1);
                  renderCompleteScreen({
                    viewEl,
                    gameKey,
                    emoji: '🧠',
                    subtitle: ui.memoryWin(pairCount, moves),
                    correctFirst: scoreFirst,
                    total: pairCount,
                    onAgain: () => memoryGame(pairCount, gameKey),
                    onMenu,
                    onCelebrate
                  });
                }
              }
            );
          } else {
            sfx('bad');
            animateBear(viewEl, 'tilt');
            setTimeout(() => {
              if (!isMemAlive()) return;
              first.btn.classList.remove('open');
              second.btn.classList.remove('open');
              flipped = [];
              lockBoard = false;
            }, 720);
          }
        }
      });
    });
  }

  // 8 & 14. Ghép chữ tiếng Anh
  function spellGame({ minLen, maxLen, count: totalWords, gameKey }) {
    stopSpeech();
    const ui = t();
    const lang = getLang();
    const pool = VOCAB_BASIC.filter((x) => new RegExp(`^[a-z]{${minLen},${maxLen}}$`).test(x.en));
    const words = shuffle(pool).slice(0, totalWords);
    let r = 0;
    let firstTryCount = 0;

    function nextWord() {
      const w = words[r];
      const ans = w.en.toUpperCase();
      let pos = 0;
      let hadMiss = false;
      const fill = ans.split('').map(() => '_');
      const distractors = shuffle('AEIOUSTMNPRBCDLKH'.split('').filter((ch) => !ans.includes(ch))).slice(0, 2);
      const letters = shuffle([...ans.split(''), ...distractors]);

      const head = formatSay('Spell the word!', `Ghép chữ tiếng Anh: ${w.vi}`);

      viewEl.innerHTML = `
        <section class="game-stage">
          ${renderProgressDots(words.length, r)}
          <div class="stage-head">
            ${renderBear('happy', 'sm')}
            <button class="say say-btn" id="sp-replay" aria-label="Replay">
              <span class="say-replay" aria-hidden="true">🔊</span>
              <div class="en" id="en">${head.primary}</div>
              <div class="vi" id="vi" ${head.secondary ? '' : 'hidden'}>${head.secondary}</div>
            </button>
          </div>
          <div class="vis">
            <div class="spell-emo">${w.e}</div>
            <div class="bigt spell-slots" id="sl"></div>
          </div>
          <div id="choices" class="choices"></div>
        </section>
      `;

      const spellStageEl = viewEl.querySelector('.game-stage');
      const updateSlots = () => {
        const sl = viewEl.querySelector('#sl');
        if (sl) sl.textContent = fill.join(' ');
      };
      updateSlots();

      viewEl.querySelector('#sp-replay').addEventListener('click', () => {
        hapticTap();
        speakSeq(
          filterSpeech(
            [
              [w.en, 'en-US'],
              [w.vi, 'vi-VN']
            ],
            { keepEnglishWord: true }
          )
        );
      });

      const choicesEl = viewEl.querySelector('#choices');
      letters.forEach((ch) => {
        const b = document.createElement('button');
        b.className = 'pick sp';
        b.textContent = ch;
        b.addEventListener('click', () => {
          if (b.disabled) return;
          if (ch === ans[pos]) {
            fill[pos] = ch;
            pos++;
            updateSlots();
            b.disabled = true;
            b.classList.add('correct');
            hapticTap();
            sfx('pop');

            if (pos === ans.length) {
              if (!hadMiss) firstTryCount++;
              animateBear(viewEl, 'dance');
              hapticSuccess();
              sfx('good');
              const unlocked = store.addStar(1);
              if (unlocked.length && onToast) {
                const s = unlocked[0];
                onToast(ui.toastSticker(s.emoji, lang === 'en' ? s.en : s.vi));
              }
              const doneLines = formatSay(`${cap(w.en)}!`, `${cap(w.en)} · ${cap(w.vi)}`);
              viewEl.querySelector('#en').textContent = doneLines.primary;
              const viEl = viewEl.querySelector('#vi');
              viEl.textContent = doneLines.secondary;
              viEl.hidden = !doneLines.secondary;

              speakSeq(
                filterSpeech(
                  [
                    [`${w.en}!`, 'en-US'],
                    [w.vi, 'vi-VN']
                  ],
                  { keepEnglishWord: true }
                ),
                () => {
                  if (!spellStageEl || !viewEl.contains(spellStageEl)) return;
                  r++;
                  if (r < words.length) {
                    nextWord();
                  } else {
                    renderCompleteScreen({
                      viewEl,
                      gameKey,
                      emoji: '🔠',
                      subtitle: ui.spellWin(words.length),
                      correctFirst: firstTryCount,
                      total: words.length,
                      onAgain: () => spellGame({ minLen, maxLen, count: totalWords, gameKey }),
                      onMenu,
                      onCelebrate
                    });
                  }
                }
              );
            } else {
              speakSingle(ch, 'en-US');
            }
          } else {
            hadMiss = true;
            hapticError();
            sfx('bad');
            animateBear(viewEl, 'tilt');
            const errLines = formatSay('Try again!', ui.tryAgainSpell);
            viewEl.querySelector('#en').textContent = errLines.primary;
            const viEl = viewEl.querySelector('#vi');
            viEl.textContent = errLines.secondary;
            viEl.hidden = !errLines.secondary;
            speakSingle(ch, 'en-US');
          }
        });
        choicesEl.appendChild(b);
      });

      speakSeq(
        lang === 'en'
          ? [
              ['Spell the word!', 'en-US'],
              [w.en, 'en-US']
            ]
          : lang === 'vi'
            ? [
                ['Ghép chữ thành từ nhé!', 'vi-VN'],
                [w.vi, 'vi-VN']
              ]
            : [
                ['Spell the word!', 'en-US'],
                [w.vi, 'vi-VN']
              ]
      );
    }

    nextWord();
  }

  // 9. Đây là gì?
  function wordpic() {
    const lang = getLang();
    const sample = shuffle(VOCAB_BASIC).slice(0, 6);
    runQuiz({
      ...common,
      gameKey: 'wordpic',
      rounds: 6,
      hintOnMiss: true,
      keepEnglishWord: lang !== 'vi',
      onAgain: wordpic,
      buildRound: (r) => {
        const tItem = sample[r];
        const m = makeChoicesFromPool(tItem, VOCAB_BASIC, (x) => (lang === 'vi' ? cap(x.vi) : x.en));
        return {
          vis: `<div class="wordpic-emo">${tItem.e}</div>`,
          en: 'What is this?',
          vi: 'Đây là gì nhỉ?',
          say: [
            ['What is this?', 'en-US'],
            ['Đây là gì nhỉ?', 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          txt: true,
          nm: mapOf(VOCAB_BASIC, (x) => (lang === 'vi' ? cap(x.vi) : x.en), (x) => `${x.en}!`),
          nmVi: mapOf(VOCAB_BASIC, (x) => (lang === 'vi' ? cap(x.vi) : x.en), (x) => x.vi),
          win: [
            [`${tItem.en}!`, 'en-US'],
            [tItem.vi, 'vi-VN']
          ],
          we: `${cap(tItem.en)}!`,
          wv: cap(tItem.vi)
        };
      }
    });
  }

  // Tạo chuỗi đọc phép toán 100% từ MP3 thu sẵn (không phụ thuộc TTS hệ thống trên máy tính bảng!)
  function buildBinaryMathSay(a, opVi, opEn, b) {
    return [
      ['What is', 'en-US', 45],
      ...numberToSpeech(a, 'en-US', 45),
      [opEn, 'en-US', 45],
      ...numberToSpeech(b, 'en-US'),
      ...numberToSpeech(a, 'vi-VN', 45),
      [opVi, 'vi-VN', 45],
      ...numberToSpeech(b, 'vi-VN', 45),
      ['bằng mấy?', 'vi-VN']
    ];
  }

  function buildParenMathSay(a, b, c) {
    return [
      ['What is', 'en-US', 45],
      ...numberToSpeech(a, 'en-US', 40),
      ['plus', 'en-US', 40],
      ...numberToSpeech(b, 'en-US', 160),
      ['times', 'en-US', 45],
      ...numberToSpeech(c, 'en-US'),
      ['mở ngoặc', 'vi-VN', 45],
      ...numberToSpeech(a, 'vi-VN', 40),
      ['cộng', 'vi-VN', 40],
      ...numberToSpeech(b, 'vi-VN', 45),
      ['đóng ngoặc', 'vi-VN', 90],
      ['nhân', 'vi-VN', 45],
      ...numberToSpeech(c, 'vi-VN', 45),
      ['bằng mấy?', 'vi-VN']
    ];
  }

  function mathRound(preHtml, txt, sayPairs, ans) {
    const m = makeNumChoices(ans, { min: 0 });
    return {
      vis: `${preHtml ? `<div class="math-vis">${preHtml}</div>` : ''}<div class="bigt">${txt} = ?</div>`,
      en: 'Calculate!',
      vi: 'Bằng mấy nhỉ?',
      say: sayPairs,
      opts: m.opts,
      answerIndex: m.answerIndex,
      num: true,
      win: [
        ...numberToSpeech(ans, 'en-US'),
        ...numberToSpeech(ans, 'vi-VN')
      ],
      we: `${txt} = ${ans}`,
      wv: `${txt} = ${ans}`
    };
  }

  // 10. Cộng trừ trong 10
  function add10() {
    runQuiz({
      ...common,
      gameKey: 'add10',
      rounds: 6,
      hintOnMiss: true,
      onAgain: add10,
      buildRound: () => {
        const e = pk(['🍎', '🐟', '🌸', '⭐']);
        if (rnd(2)) {
          const a = 1 + rnd(5);
          const b = 1 + rnd(5);
          return mathRound(
            `${e.repeat(a)} <span class="op">+</span> ${e.repeat(b)}`,
            `${a} + ${b}`,
            buildBinaryMathSay(a, 'cộng', 'plus', b),
            a + b
          );
        }
        const a = 2 + rnd(8);
        const b = 1 + rnd(a - 1);
        const keepHtml = e.repeat(a - b);
        const crossHtml = Array.from({ length: b }, () => `<span class="crossed">${e}</span>`).join('');
        return mathRound(`${keepHtml}${crossHtml}`, `${a} − ${b}`, buildBinaryMathSay(a, 'trừ', 'minus', b), a - b);
      }
    });
  }

  // 12. Toán vui (7–8 tuổi)
  function math2() {
    runQuiz({
      ...common,
      gameKey: 'math2',
      rounds: 8,
      hintOnMiss: false,
      showScore: true,
      onAgain: math2,
      buildRound: () => {
        const type = rnd(3);
        if (type === 0) {
          const a = 10 + rnd(41);
          const b = 10 + rnd(90 - a);
          return mathRound('', `${a} + ${b}`, buildBinaryMathSay(a, 'cộng', 'plus', b), a + b);
        }
        if (type === 1) {
          const a = 30 + rnd(70);
          const b = 10 + rnd(a - 19);
          return mathRound('', `${a} − ${b}`, buildBinaryMathSay(a, 'trừ', 'minus', b), a - b);
        }
        const a = 2 + rnd(9);
        const b = 2 + rnd(9);
        return mathRound('', `${a} × ${b}`, buildBinaryMathSay(a, 'nhân', 'times', b), a * b);
      }
    });
  }

  // 16. Toán nhanh (9–11 tuổi)
  function math3() {
    runQuiz({
      ...common,
      gameKey: 'math3',
      rounds: 8,
      hintOnMiss: false,
      showScore: true,
      onAgain: math3,
      buildRound: () => {
        const type = rnd(3);
        if (type === 0) {
          const a = 6 + rnd(7);
          const b = 6 + rnd(7);
          return mathRound('', `${a} × ${b}`, buildBinaryMathSay(a, 'nhân', 'times', b), a * b);
        }
        if (type === 1) {
          const b = 2 + rnd(11);
          const c = 2 + rnd(11);
          const a = b * c;
          return mathRound('', `${a} ÷ ${b}`, buildBinaryMathSay(a, 'chia', 'divided by', b), c);
        }
        const a = 1 + rnd(9);
        const b = 1 + rnd(9);
        const c = 2 + rnd(8);
        return mathRound('', `(${a} + ${b}) × ${c}`, buildParenMathSay(a, b, c), (a + b) * c);
      }
    });
  }

  // 13 & 17. Dãy số & Quy luật khó
  function patternGame(hard, gameKey) {
    runQuiz({
      ...common,
      gameKey,
      rounds: 8,
      hintOnMiss: false,
      showScore: true,
      onAgain: () => patternGame(hard, gameKey),
      buildRound: () => {
        const type = hard ? rnd(4) : 0;
        let s;
        if (type === 0) {
          const a = hard ? 5 + rnd(20) : 1 + rnd(10);
          const d = hard ? 4 + rnd(9) : 2 + rnd(4);
          s = [0, 1, 2, 3, 4].map((i) => a + d * i);
        } else if (type === 1) {
          const a = 1 + rnd(3);
          const d = 2 + rnd(2);
          s = [0, 1, 2, 3, 4].map((i) => a * Math.pow(d, i));
        } else if (type === 2) {
          const a = 2 + rnd(5);
          s = [0, 1, 2, 3, 4].map((i) => (a + i) * (a + i));
        } else {
          s = [1 + rnd(3), 2 + rnd(3)];
          while (s.length < 5) s.push(s[s.length - 1] + s[s.length - 2]);
        }
        const m = makeNumChoices(s[4], { min: 1 });
        return {
          vis: `<div class="bigt pattern-seq">${s.slice(0, 4).join(', ')}, ?</div>`,
          en: 'What comes next?',
          vi: 'Số tiếp theo là số nào?',
          say: [
            ['What comes next?', 'en-US'],
            ['Số tiếp theo là số nào?', 'vi-VN']
          ],
          opts: m.opts,
          answerIndex: m.answerIndex,
          num: true,
          win: [
            ...numberToSpeech(s[4], 'en-US'),
            ...numberToSpeech(s[4], 'vi-VN')
          ],
          we: `Next is ${s[4]}!`,
          wv: `Số tiếp theo là ${s[4]}`
        };
      }
    });
  }

  // 15 & 18. Nghĩa của từ (Chế độ English thuần dùng hình ảnh/định nghĩa tiếng Anh; Việt & Song ngữ hỏi nghĩa tiếng Việt)
  function meaningGame(pool, gameKey, isHard = false) {
    const lang = getLang();
    const sample = shuffle(pool).slice(0, 8);
    runQuiz({
      ...common,
      gameKey,
      rounds: 8,
      hintOnMiss: false,
      showScore: true,
      keepEnglishWord: true,
      onAgain: () => meaningGame(pool, gameKey, isHard),
      buildRound: (r) => {
        const tItem = sample[r];
        if (lang === 'en') {
          if (isHard) {
            const m = makeChoicesFromPool(tItem, pool, (x) => x.clueEn);
            return {
              vis: `<div class="bigt">${tItem.en}</div>`,
              en: 'What does this word mean?',
              vi: 'Từ này nghĩa là gì?',
              say: [[tItem.en, 'en-US']],
              opts: m.opts,
              answerIndex: m.answerIndex,
              txt: true,
              win: [[`${tItem.en}!`, 'en-US']],
              we: `${cap(tItem.en)}!`,
              wv: tItem.vi
            };
          }
          const m = makeChoicesFromPool(tItem, pool, (x) => x.e);
          return {
            vis: `<div class="bigt">${tItem.en}</div>`,
            en: 'Match the picture!',
            vi: 'Chọn hình đúng nhé!',
            say: [[tItem.en, 'en-US']],
            opts: m.opts,
            answerIndex: m.answerIndex,
            win: [[`${tItem.en}!`, 'en-US']],
            we: `${cap(tItem.en)} ${tItem.e}`,
            wv: tItem.vi
          };
        }

        const m = makeChoicesFromPool(tItem, pool, (x) => x.vi);
        return {
          vis: `<div class="bigt">${tItem.en}</div>`,
          en: 'What does it mean?',
          vi: 'Từ này nghĩa là gì?',
          say: [[tItem.en, 'en-US']],
          opts: m.opts,
          answerIndex: m.answerIndex,
          txt: true,
          win: [
            [`${tItem.en}!`, 'en-US'],
            [tItem.vi, 'vi-VN']
          ],
          we: cap(tItem.en),
          wv: cap(tItem.vi)
        };
      }
    });
  }

  return {
    animalExplore,
    animalFind,
    animalSound,
    learnVi,
    findVi,
    ghepVan,
    dauThanh,
    learn,
    find,
    picnic,
    count,
    color,
    shape,
    memory1: () => memoryGame(4, 'memory1'),
    spell: () => spellGame({ minLen: 3, maxLen: 4, count: 4, gameKey: 'spell' }),
    wordpic,
    add10,
    memory2: () => memoryGame(6, 'memory2'),
    math2,
    pat1: () => patternGame(false, 'pat1'),
    spell2: () => spellGame({ minLen: 5, maxLen: 6, count: 4, gameKey: 'spell2' }),
    mean1: () => meaningGame(VOCAB_BASIC, 'mean1', false),
    math3,
    pat2: () => patternGame(true, 'pat2'),
    mean2: () => meaningGame(VOCAB_HARD, 'mean2', true),
    ...topicDeckGames,
    ...traceGames
  };
}
