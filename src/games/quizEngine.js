// Khung trò chơi trắc nghiệm & màn hình hoàn thành dùng chung
// Có thanh tiến trình, nút nghe lại câu hỏi, đánh giá 1-3 sao, mở khóa Sticker mới và pháo giấy ăn mừng

import { CHEERS } from '../data/content.js';
import { store } from '../services/storage.js';
import { sfx, speakSeq, stopSpeech } from '../services/audio.js';
import { hapticTap, hapticSuccess, hapticError } from '../services/haptics.js';
import { renderBear, animateBear } from '../components/bear.js';

export const rnd = (n) => Math.floor(Math.random() * n);
export const pk = (arr) => arr[rnd(arr.length)];

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function makeChoices(correct, wrongs) {
  const opts = shuffle([correct, ...wrongs]);
  return { opts, answerIndex: opts.indexOf(correct) };
}

export function makeChoicesFromPool(target, pool, extract, wrongCount = 2) {
  const targetVal = extract(target);
  const candidates = shuffle(pool.filter((x) => x !== target && extract(x) !== targetVal));
  const wrongs = [];
  for (const c of candidates) {
    const val = extract(c);
    if (!wrongs.includes(val)) wrongs.push(val);
    if (wrongs.length >= wrongCount) break;
  }
  return makeChoices(targetVal, wrongs);
}

export function makeNumChoices(correct, { min = 0, max = Infinity } = {}) {
  const stepPool =
    correct >= 40
      ? [1, -1, 2, -2, 5, -5, 10, -10, 12, -12]
      : [1, -1, 2, -2, 3, -3, 10, -10];
  const wrongs = [];
  for (const delta of shuffle(stepPool)) {
    const candidate = correct + delta;
    if (candidate >= min && candidate <= max && candidate !== correct && !wrongs.includes(candidate)) {
      wrongs.push(candidate);
      if (wrongs.length >= 2) break;
    }
  }
  let fallback = Math.max(min, correct + 1);
  while (wrongs.length < 2) {
    if (fallback !== correct && !wrongs.includes(fallback)) wrongs.push(fallback);
    fallback++;
  }
  return makeChoices(String(correct), wrongs.map(String));
}

export function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

export function renderProgressDots(total, current) {
  return `
    <div class="progress-dots" aria-label="Câu ${current + 1} trên ${total}">
      ${Array.from({ length: total }, (_, idx) => {
        const cls = idx < current ? 'dot done' : idx === current ? 'dot cur' : 'dot';
        return `<span class="${cls}"></span>`;
      }).join('')}
    </div>
  `;
}

export function renderCompleteScreen({
  viewEl,
  gameKey,
  title = 'Giỏi quá!',
  subtitle,
  emoji = '🎉',
  correctFirst,
  total,
  onAgain,
  onMenu,
  onCelebrate
}) {
  stopSpeech();
  const { earnedStars, newlyUnlocked } = store.recordGameResult(gameKey, { correctFirst, total });
  const starsHtml = [1, 2, 3]
    .map((n) => `<span class="res-star ${n <= earnedStars ? 'lit' : ''}">⭐</span>`)
    .join('');

  const stickerBanner = newlyUnlocked.length
    ? `
      <div class="unlock-banner">
        <div class="unlock-title">🎁 Bé vừa mở khóa Sticker mới!</div>
        <div class="unlock-items">
          ${newlyUnlocked
            .map((s) => `<div class="unlock-chip"><span>${s.emoji}</span><b>${s.vi}</b></div>`)
            .join('')}
        </div>
      </div>
    `
    : '';

  viewEl.innerHTML = `
    <section class="complete-screen">
      <div class="complete-emo">${emoji}</div>
      ${renderBear('cheer', 'md')}
      <div class="res-stars" aria-label="Đạt ${earnedStars} trên 3 sao">${starsHtml}</div>
      <div class="say">
        <div class="en">${title}</div>
        <div class="vi">${subtitle}</div>
      </div>
      ${stickerBanner}
      <div class="complete-actions">
        <button class="big" id="btn-again">🔄 Chơi lại</button>
        <button class="big alt" id="btn-menu">🏠 Chọn trò khác</button>
      </div>
    </section>
  `;

  viewEl.querySelector('#btn-again').addEventListener('click', () => {
    sfx('pop');
    hapticTap();
    onAgain();
  });
  viewEl.querySelector('#btn-menu').addEventListener('click', () => {
    sfx('pop');
    hapticTap();
    onMenu();
  });

  animateBear(viewEl, 'dance');
  sfx(newlyUnlocked.length ? 'sticker' : 'win');
  hapticSuccess();
  if (typeof onCelebrate === 'function') onCelebrate();

  speakSeq([
    ['Yay! You did it!', 'en-US'],
    ['Bé giỏi quá!', 'vi-VN']
  ]);
}

export function runQuiz({
  viewEl,
  gameKey,
  rounds,
  buildRound,
  hintOnMiss = true,
  showScore = false,
  onAgain,
  onMenu,
  onCelebrate,
  onToast
}) {
  stopSpeech();
  let roundIdx = 0;
  let firstTryOk = 0;
  let currentRound = null;
  let missed = false;
  let busy = false;

  function renderNext() {
    currentRound = buildRound(roundIdx);
    missed = false;
    busy = false;
    const promptSpeech = currentRound.say || [[currentRound.en, 'en-US']];

    viewEl.innerHTML = `
      <section class="game-stage">
        ${renderProgressDots(rounds, roundIdx)}
        <div class="stage-head">
          ${renderBear('happy', 'sm')}
          <button class="say say-btn" id="say-box" aria-label="Nghe lại câu hỏi">
            <span class="say-replay" aria-hidden="true">🔊</span>
            <div class="en" id="en"></div>
            <div class="vi" id="vi"></div>
          </button>
        </div>
        ${currentRound.vis ? `<div class="vis">${currentRound.vis}</div>` : ''}
        <div id="choices" class="choices"></div>
      </section>
    `;

    const setSay = (en, vi) => {
      const a = viewEl.querySelector('#en');
      const b = viewEl.querySelector('#vi');
      if (a) a.textContent = en;
      if (b) b.textContent = vi;
    };
    setSay(currentRound.en, currentRound.vi);

    viewEl.querySelector('#say-box').addEventListener('click', () => {
      if (busy) return;
      hapticTap();
      sfx('pop');
      speakSeq(promptSpeech);
    });

    const choicesEl = viewEl.querySelector('#choices');
    currentRound.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className =
        'pick' +
        (currentRound.txt ? ' txt' : '') +
        (currentRound.num ? ' num' : '') +
        (currentRound.svgOpt ? ' svg-opt' : '');
      btn.innerHTML = opt;
      btn.addEventListener('click', () => handleTap(i, btn, setSay));
      choicesEl.appendChild(btn);
    });

    speakSeq(promptSpeech);
  }

  function handleTap(idx, btn, setSay) {
    if (busy) return;
    if (idx === currentRound.answerIndex) {
      busy = true;
      if (!missed) firstTryOk++;
      btn.classList.add('correct');
      animateBear(viewEl, 'dance');
      hapticSuccess();
      sfx('good');

      const unlockedNow = store.addStar(1);
      if (unlockedNow.length && onToast) {
        onToast(`🎁 Mở khóa Sticker: ${unlockedNow[0].emoji} ${unlockedNow[0].vi}`);
      }

      const cheer = pk(CHEERS);
      setSay(`${cheer[0]} ${currentRound.we}`, currentRound.wv);

      speakSeq([[cheer[0], 'en-US'], ...currentRound.win], () => {
        roundIdx++;
        if (roundIdx < rounds) {
          renderNext();
        } else {
          renderCompleteScreen({
            viewEl,
            gameKey,
            subtitle: showScore
              ? `Bé trả lời đúng ngay lần đầu ${firstTryOk}/${rounds} câu!`
              : 'Bé hoàn thành xuất sắc rồi!',
            correctFirst: firstTryOk,
            total: rounds,
            onAgain,
            onMenu,
            onCelebrate
          });
        }
      });
    } else {
      missed = true;
      hapticError();
      sfx('bad');
      animateBear(viewEl, 'tilt');
      const spokenName = currentRound.nm && currentRound.nm[currentRound.opts[idx]];
      setSay(spokenName || 'Try again!', 'Thử lại nhé!');
      if (hintOnMiss) {
        const rightBtn = viewEl.querySelector('#choices')?.children[currentRound.answerIndex];
        if (rightBtn) rightBtn.classList.add('hint');
      } else {
        btn.disabled = true;
      }
      speakSeq(spokenName ? [[spokenName, 'en-US'], ['Try again!', 'en-US']] : [['Try again!', 'en-US']]);
    }
  }

  renderNext();
}
