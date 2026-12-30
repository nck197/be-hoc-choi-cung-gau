// Khung trò chơi trắc nghiệm & màn hình hoàn thành dùng chung (hỗ trợ Tiếng Việt / English / Song ngữ)

import { CHEERS } from '../data/content.js';
import { getLang, t, formatSay, filterSpeech } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, speakSeq, stopSpeech, getSpeedProfile } from '../services/audio.js';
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

// Ưu tiên lặp lại nhẹ nhàng tối đa 2 mục bé từng nhầm ở ván trước (Spaced Repetition)
export function prioritizeWeak(pool, keyFn, gameKey, count) {
  const weakKeys = new Set(store.getWeakKeys(gameKey));
  if (!weakKeys.size) return shuffle(pool).slice(0, count);
  const weakItems = shuffle(pool.filter((x) => weakKeys.has(keyFn(x)))).slice(0, Math.min(2, count));
  const weakSet = new Set(weakItems.map(keyFn));
  const freshItems = shuffle(pool.filter((x) => !weakSet.has(keyFn(x)))).slice(0, count - weakItems.length);
  return shuffle([...weakItems, ...freshItems]);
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
    <div class="progress-dots" aria-label="${current + 1}/${total}">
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
  title,
  subtitle,
  emoji = '🎉',
  correctFirst,
  total,
  onAgain,
  onMenu,
  onCelebrate
}) {
  stopSpeech();
  const ui = t();
  const lang = getLang();
  const heading = title || ui.completeTitle;
  const { earnedStars, newlyUnlocked, questCompleted } = store.recordGameResult(gameKey, { correctFirst, total });
  const starsHtml = [1, 2, 3]
    .map((n) => `<span class="res-star ${n <= earnedStars ? 'lit' : ''}">⭐</span>`)
    .join('');

  const questBanner = questCompleted
    ? `<div class="quest-win-banner">${lang === 'en' ? '🎯 Daily Goal Complete! Bonus +3 ⭐!' : '🎯 Hoàn thành Nhiệm vụ hôm nay! Thưởng +3 ⭐!'}</div>`
    : '';

  const stickerBanner = newlyUnlocked.length
    ? `
      <div class="unlock-banner">
        <div class="unlock-title">${ui.newStickerTitle}</div>
        <div class="unlock-items">
          ${newlyUnlocked
            .map((s) => `<div class="unlock-chip"><span>${s.emoji}</span><b>${lang === 'en' ? s.en : s.vi}</b></div>`)
            .join('')}
        </div>
      </div>
    `
    : '';

  viewEl.innerHTML = `
    <section class="complete-screen">
      <div class="complete-emo">${emoji}</div>
      ${renderBear('cheer', 'md')}
      <div class="res-stars" aria-label="${earnedStars}/3">${starsHtml}</div>
      <div class="say">
        <div class="en">${heading}</div>
        <div class="vi">${subtitle}</div>
      </div>
      ${questBanner}
      ${stickerBanner}
      <div class="complete-actions">
        <button class="big" id="btn-again">${ui.playAgain}</button>
        <button class="big alt" id="btn-menu">${ui.moreGames}</button>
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

  speakSeq(
    filterSpeech([
      ['Yay! You did it!', 'en-US'],
      ['Bé giỏi quá!', 'vi-VN']
    ])
  );
}

export function runQuiz({
  viewEl,
  gameKey,
  rounds,
  buildRound,
  hintOnMiss = true,
  showScore = false,
  keepEnglishWord = false,
  forceVietnamese = false,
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
  let currentStageEl = null;

  const isAlive = () => Boolean(currentStageEl && viewEl.contains(currentStageEl));

  function renderNext() {
    currentRound = buildRound(roundIdx);
    missed = false;
    busy = false;
    const lang = getLang();
    const ui = t();

    // Chuẩn hóa danh sách câu đọc theo ngôn ngữ đang chọn
    const rawSpeech =
      currentRound.say ||
      [
        [currentRound.en, 'en-US'],
        [currentRound.vi, 'vi-VN']
      ];
    const promptSpeech = forceVietnamese
      ? rawSpeech.filter(([, l]) => l === 'sfx' || l.startsWith('vi'))
      : filterSpeech(rawSpeech, { keepEnglishWord });

    viewEl.innerHTML = `
      <section class="game-stage">
        ${renderProgressDots(rounds, roundIdx)}
        <div class="stage-head">
          ${renderBear('happy', 'sm')}
          <button class="say say-btn" id="say-box" aria-label="Replay">
            <span class="say-replay" aria-hidden="true">🔊</span>
            <div class="en" id="en"></div>
            <div class="vi" id="vi"></div>
          </button>
        </div>
        ${currentRound.vis ? `<div class="vis">${currentRound.vis}</div>` : ''}
        <div id="choices" class="choices"></div>
      </section>
    `;
    currentStageEl = viewEl.querySelector('.game-stage');

    const setSay = (en, vi) => {
      const a = viewEl.querySelector('#en');
      const b = viewEl.querySelector('#vi');
      const lines = formatSay(en, vi);
      if (a) a.textContent = lines.primary;
      if (b) {
        b.textContent = lines.secondary;
        b.hidden = !lines.secondary;
      }
    };
    setSay(currentRound.en, currentRound.vi);

    viewEl.querySelector('#say-box').addEventListener('click', () => {
      if (busy) return;
      hapticTap();
      sfx('pop');
      speakSeq(promptSpeech);
    });

    const replaySfxBtn = viewEl.querySelector('#replay-sfx');
    if (replaySfxBtn) {
      replaySfxBtn.addEventListener('click', () => {
        if (busy) return;
        hapticTap();
        speakSeq(promptSpeech);
      });
    }

    const choicesEl = viewEl.querySelector('#choices');
    currentRound.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className =
        'pick' +
        (currentRound.txt ? ' txt' : '') +
        (currentRound.num ? ' num' : '') +
        (currentRound.giant ? ' giant' : '') +
        (currentRound.svgOpt ? ' svg-opt' : '');
      btn.innerHTML = opt;
      btn.addEventListener('click', () => handleTap(i, btn, setSay, lang, ui));
      choicesEl.appendChild(btn);
    });

    speakSeq(promptSpeech);
  }

  function handleTap(idx, btn, setSay, lang, ui) {
    if (busy) return;
    if (idx === currentRound.answerIndex) {
      busy = true;
      if (!missed) {
        firstTryOk++;
        if (currentRound.itemKey) {
          store.recordItemOutcome(currentRound.itemKey, {
            correct: true,
            labelVi: currentRound.itemLabelVi,
            labelEn: currentRound.itemLabelEn,
            gameKey
          });
        }
      }
      btn.classList.add('correct');
      animateBear(viewEl, 'dance');
      hapticSuccess();
      sfx('good');

      const unlockedNow = store.addStar(1);
      if (unlockedNow.length && onToast) {
        const s = unlockedNow[0];
        onToast(ui.toastSticker(s.emoji, lang === 'en' ? s.en : s.vi));
      }

      const cheer = pk(CHEERS);
      setSay(`${cheer[0]} ${currentRound.we}`, `${cheer[1]} ${currentRound.wv}`);

      const winSpeech = forceVietnamese
        ? [[cheer[1], 'vi-VN'], ...currentRound.win.filter(([, l]) => l === 'sfx' || l.startsWith('vi'))]
        : filterSpeech(
            [
              [cheer[0], 'en-US'],
              [cheer[1], 'vi-VN'],
              ...currentRound.win
            ],
            { keepEnglishWord }
          );

      speakSeq(winSpeech, () => {
        if (!isAlive()) return;
        const { nextDelayMs } = getSpeedProfile();
        setTimeout(() => {
          if (!isAlive()) return;
          roundIdx++;
          if (roundIdx < rounds) {
            renderNext();
          } else {
            renderCompleteScreen({
              viewEl,
              gameKey,
              subtitle: showScore ? ui.completeSubOk(firstTryOk, rounds) : ui.completeSubDone,
              correctFirst: firstTryOk,
              total: rounds,
              onAgain,
              onMenu,
              onCelebrate
            });
          }
        }, nextDelayMs);
      });
    } else {
      if (!missed && currentRound.itemKey) {
        store.recordItemOutcome(currentRound.itemKey, {
          correct: false,
          labelVi: currentRound.itemLabelVi,
          labelEn: currentRound.itemLabelEn,
          gameKey
        });
      }
      missed = true;
      hapticError();
      sfx('bad');
      animateBear(viewEl, 'tilt');
      const spokenEn = currentRound.nm && currentRound.nm[currentRound.opts[idx]];
      const spokenVi = currentRound.nmVi && currentRound.nmVi[currentRound.opts[idx]];
      setSay(spokenEn || 'Try again!', spokenVi || 'Thử lại nhé!');
      if (hintOnMiss) {
        const rightBtn = viewEl.querySelector('#choices')?.children[currentRound.answerIndex];
        if (rightBtn) rightBtn.classList.add('hint');
      } else {
        btn.disabled = true;
      }

      const retrySpeech = [];
      if (forceVietnamese || lang === 'vi') {
        if (spokenVi) retrySpeech.push([spokenVi, 'vi-VN']);
        else if (spokenEn && keepEnglishWord) retrySpeech.push([spokenEn, 'en-US']);
        retrySpeech.push(['Thử lại nhé!', 'vi-VN']);
      } else if (lang === 'en') {
        if (spokenEn) retrySpeech.push([spokenEn, 'en-US']);
        retrySpeech.push(['Try again!', 'en-US']);
      } else {
        if (spokenEn) retrySpeech.push([spokenEn, 'en-US']);
        retrySpeech.push(['Try again!', 'en-US']);
      }
      speakSeq(retrySpeech);
    }
  }

  renderNext();
}
