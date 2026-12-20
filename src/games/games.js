// Toàn bộ 18 hoạt động giáo dục cho 5 nhóm tuổi (2–11 tuổi)
// Đã sửa toàn bộ lỗi của bản v1 + bổ sung Lật thẻ trí nhớ, Ghép từ nâng cao, phép trừ trực quan

import {
  LETTERS,
  PICNIC_ITEMS,
  VOCAB_BASIC,
  VOCAB_HARD,
  COLORS,
  SHAPES,
  MEMORY_POOL
} from '../data/content.js';
import { store } from '../services/storage.js';
import { sfx, speakSeq, speakSingle, stopSpeech } from '../services/audio.js';
import { hapticTap, hapticSuccess, hapticError } from '../services/haptics.js';
import { renderBear, animateBear } from '../components/bear.js';
import {
  rnd,
  pk,
  shuffle,
  makeChoicesFromPool,
  makeNumChoices,
  cap,
  renderProgressDots,
  renderCompleteScreen,
  runQuiz
} from './quizEngine.js';

function askPrompt(thing) {
  return pk([
    `Where is ${thing}?`,
    `Can you find ${thing}?`,
    `Touch ${thing}!`,
    `Show me ${thing}!`
  ]);
}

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

export function createGames({ viewEl, onMenu, onCelebrate, onToast }) {
  const common = { viewEl, onMenu, onCelebrate, onToast };

  // 1. Học chữ cái A-Z (Bố cục tối ưu cả iPhone nhỏ và iPad ngang 2 cột)
  function learn() {
    stopSpeech();
    let cur = 0;
    const visited = new Set();

    viewEl.innerHTML = `
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Chạm để nghe lại"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Chữ trước">◀</button>
            <button class="big" id="sp" aria-label="Nghe lại">🔊</button>
            <button class="big" id="nx" aria-label="Chữ sau">▶</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid" id="letter-grid"></div>
        </div>
      </section>
    `;

    const grid = viewEl.querySelector('#letter-grid');
    LETTERS.forEach((item, idx) => {
      const b = document.createElement('button');
      b.className = 'lt';
      b.textContent = item.c;
      b.addEventListener('click', () => selectLetter(idx));
      grid.appendChild(b);
    });

    function selectLetter(i) {
      cur = i;
      const x = LETTERS[i];
      if (!visited.has(i)) {
        visited.add(i);
        if (visited.size === 5) {
          store.recordGameResult('learn', { correctFirst: 5, total: 5 });
        }
      }
      viewEl.querySelector('#card').innerHTML = `
        <div class="L">${x.c} ${x.c.toLowerCase()}</div>
        <div class="E"><span class="b">${x.e}</span></div>
        <div class="en">${x.ph}</div>
        <div class="vi">${x.vi}</div>
      `;
      Array.from(grid.children).forEach((b, j) => {
        b.classList.toggle('on', j === i);
        b.classList.toggle('seen', visited.has(j));
      });
      hapticTap();
      sfx('pop');
      speakSeq([
        [`${x.c}!`, 'en-US'],
        [x.fx, 'en-US'],
        [x.vi, 'vi-VN']
      ]);
    }

    viewEl.querySelector('#pv').addEventListener('click', () => selectLetter((cur + 25) % 26));
    viewEl.querySelector('#nx').addEventListener('click', () => selectLetter((cur + 1) % 26));
    viewEl.querySelector('#sp').addEventListener('click', () => selectLetter(cur));
    viewEl.querySelector('#card').addEventListener('click', () => selectLetter(cur));

    selectLetter(0);
  }

  // 2. Tìm chữ cái
  function find() {
    const sample = shuffle(LETTERS).slice(0, 5);
    runQuiz({
      ...common,
      gameKey: 'find',
      rounds: 5,
      hintOnMiss: true,
      onAgain: find,
      buildRound: (r) => {
        const t = sample[r];
        const m = makeChoicesFromPool(t, LETTERS, (x) => x.c);
        return {
          en: askPrompt(`the letter ${t.c}`),
          vi: `Chữ ${t.c} đâu nhỉ?`,
          opts: m.opts,
          answerIndex: m.answerIndex,
          nm: mapOf(LETTERS, (x) => x.c, (x) => x.c),
          win: [
            [t.fx, 'en-US'],
            [t.vi, 'vi-VN']
          ],
          we: `${t.c}  ${t.e}`,
          wv: `${t.ph} · ${t.vi}`
        };
      }
    });
  }

  // 3. Gấu đi picnic (Ngẫu nhiên 5 món mỗi lượt thay vì cố định)
  function picnic() {
    const items = shuffle(PICNIC_ITEMS).slice(0, 5);
    runQuiz({
      ...common,
      gameKey: 'picnic',
      rounds: 5,
      hintOnMiss: true,
      onAgain: picnic,
      buildRound: (r) => {
        const t = items[r];
        const m = makeChoicesFromPool(t, items, (x) => x.e);
        return {
          vis: `<div id="basket"><small>Giỏ picnic</small>${items
            .slice(0, r)
            .map((x) => x.e)
            .join(' ') || '🧺'}</div>`,
          en: askPrompt(`the ${t.en}`),
          vi: `${cap(t.vi)} đâu nhỉ?`,
          opts: m.opts,
          answerIndex: m.answerIndex,
          nm: mapOf(PICNIC_ITEMS, (x) => x.e, (x) => x.en),
          win: [
            [`${t.en}!`, 'en-US'],
            [t.vi, 'vi-VN']
          ],
          we: `${t.en}!  ${t.e}`,
          wv: cap(t.vi)
        };
      }
    });
  }

  // 4. Đếm số 1–10 (đã sửa lỗi đáp án sai bằng 0)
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
          say: [['How many? Let’s count!', 'en-US']],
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

  // 5. Màu sắc (SVG tròn sắc nét)
  function color() {
    const sample = shuffle(COLORS).slice(0, 6);
    runQuiz({
      ...common,
      gameKey: 'color',
      rounds: 6,
      hintOnMiss: true,
      onAgain: color,
      buildRound: (r) => {
        const t = sample[r];
        const m = makeChoicesFromPool(t, COLORS, (x) => colorSvg(x));
        return {
          en: askPrompt(`the ${t.en} one`),
          vi: `Màu ${t.vi} đâu nhỉ?`,
          opts: m.opts,
          answerIndex: m.answerIndex,
          svgOpt: true,
          nm: mapOf(COLORS, (x) => colorSvg(x), (x) => x.en),
          win: [
            [`${t.en}!`, 'en-US'],
            [`màu ${t.vi}`, 'vi-VN']
          ],
          we: `${cap(t.en)}!`,
          wv: `Màu ${t.vi}`
        };
      }
    });
  }

  // 6. Hình dạng (SVG hình học sắc nét)
  function shape() {
    const sample = shuffle(SHAPES).slice(0, 6);
    runQuiz({
      ...common,
      gameKey: 'shape',
      rounds: 6,
      hintOnMiss: true,
      onAgain: shape,
      buildRound: (r) => {
        const t = sample[r];
        const m = makeChoicesFromPool(t, SHAPES, (x) => x.svg);
        return {
          en: askPrompt(`the ${t.en}`),
          vi: `${cap(t.vi)} đâu nhỉ?`,
          opts: m.opts,
          answerIndex: m.answerIndex,
          svgOpt: true,
          nm: mapOf(SHAPES, (x) => x.svg, (x) => x.en),
          win: [
            [`${t.en}!`, 'en-US'],
            [t.vi, 'vi-VN']
          ],
          we: `${cap(t.en)}!`,
          wv: cap(t.vi)
        };
      }
    });
  }

  // 7 & 11. Lật thẻ trí nhớ (Mới! 4 cặp cho 3–4 tuổi, 6 cặp cho 5–6 tuổi)
  function memoryGame(pairCount, gameKey) {
    stopSpeech();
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

    viewEl.innerHTML = `
      <section class="game-stage">
        <div class="stage-head">
          ${renderBear('happy', 'sm')}
          <div class="say">
            <div class="en" id="mem-en">Match the pairs!</div>
            <div class="vi" id="mem-vi">Lật 2 thẻ giống nhau nhé! (0/${pairCount})</div>
          </div>
        </div>
        <div class="mem-grid cols-${pairCount === 4 ? 4 : 4}" id="mem-grid">
          ${deck
            .map(
              (card, idx) => `
              <button class="mem-card" data-idx="${idx}" aria-label="Thẻ úp ${idx + 1}">
                <span class="mem-front">❓</span>
                <span class="mem-back">${card.e}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </section>
    `;

    speakSeq([['Match the pairs!', 'en-US']]);

    const cards = Array.from(viewEl.querySelectorAll('.mem-card'));
    const enEl = viewEl.querySelector('#mem-en');
    const viEl = viewEl.querySelector('#mem-vi');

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
              onToast(`🎁 Mở khóa Sticker: ${unlocked[0].emoji} ${unlocked[0].vi}`);
            }
            enEl.textContent = `${cap(first.card.en)}! ${first.card.e}`;
            viEl.textContent = `${cap(first.card.vi)} (${matchedIds.size}/${pairCount})`;
            flipped = [];

            speakSeq(
              [
                [`${first.card.en}!`, 'en-US'],
                [first.card.vi, 'vi-VN']
              ],
              () => {
                lockBoard = false;
                if (matchedIds.size === pairCount) {
                  const optimal = pairCount;
                  const scoreFirst = moves <= optimal + 2 ? pairCount : Math.max(1, pairCount - 1);
                  renderCompleteScreen({
                    viewEl,
                    gameKey,
                    emoji: '🧠',
                    subtitle: `Bé tìm đủ ${pairCount} cặp chỉ trong ${moves} lượt lật!`,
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

  // 8 & 14. Ghép chữ (đã khử trùng lặp từ & sửa lỗi cắt giọng chữ cuối)
  function spellGame({ minLen, maxLen, count: totalWords, gameKey }) {
    stopSpeech();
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

      viewEl.innerHTML = `
        <section class="game-stage">
          ${renderProgressDots(words.length, r)}
          <div class="stage-head">
            ${renderBear('happy', 'sm')}
            <button class="say say-btn" id="sp-replay" aria-label="Nghe lại">
              <span class="say-replay" aria-hidden="true">🔊</span>
              <div class="en" id="en">Spell the word!</div>
              <div class="vi" id="vi">Ghép chữ thành từ: ${w.vi}</div>
            </button>
          </div>
          <div class="vis">
            <div class="spell-emo">${w.e}</div>
            <div class="bigt spell-slots" id="sl"></div>
          </div>
          <div id="choices" class="choices"></div>
        </section>
      `;

      const updateSlots = () => {
        viewEl.querySelector('#sl').textContent = fill.join(' ');
      };
      updateSlots();

      viewEl.querySelector('#sp-replay').addEventListener('click', () => {
        hapticTap();
        speakSeq([
          [w.en, 'en-US'],
          [w.vi, 'vi-VN']
        ]);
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
                onToast(`🎁 Mở khóa Sticker: ${unlocked[0].emoji} ${unlocked[0].vi}`);
              }
              viewEl.querySelector('#en').textContent = `${cap(w.en)}!`;
              viewEl.querySelector('#vi').textContent = cap(w.vi);
              speakSeq(
                [
                  [`${w.en}!`, 'en-US'],
                  [w.vi, 'vi-VN']
                ],
                () => {
                  r++;
                  if (r < words.length) {
                    nextWord();
                  } else {
                    renderCompleteScreen({
                      viewEl,
                      gameKey,
                      emoji: '🔠',
                      subtitle: `Bé đã ghép đúng ${words.length} từ tiếng Anh!`,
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
              // Chỉ đọc chữ cái đơn khi chưa phải chữ cuối (tránh bị cancel ngay lập tức)
              speakSingle(ch, 'en-US');
            }
          } else {
            hadMiss = true;
            hapticError();
            sfx('bad');
            animateBear(viewEl, 'tilt');
            viewEl.querySelector('#en').textContent = 'Try again!';
            viewEl.querySelector('#vi').textContent = 'Thử chữ khác nhé!';
            speakSingle(ch, 'en-US');
          }
        });
        choicesEl.appendChild(b);
      });

      speakSeq([
        ['Spell the word!', 'en-US'],
        [w.vi, 'vi-VN']
      ]);
    }

    nextWord();
  }

  // 9. Đây là gì? (Từ vựng cơ bản đã khử trùng lặp)
  function wordpic() {
    const sample = shuffle(VOCAB_BASIC).slice(0, 6);
    runQuiz({
      ...common,
      gameKey: 'wordpic',
      rounds: 6,
      hintOnMiss: true,
      onAgain: wordpic,
      buildRound: (r) => {
        const t = sample[r];
        const m = makeChoicesFromPool(t, VOCAB_BASIC, (x) => x.en);
        return {
          vis: `<div class="wordpic-emo">${t.e}</div>`,
          en: 'What is this?',
          vi: 'Đây là gì nhỉ?',
          say: [['What is this?', 'en-US']],
          opts: m.opts,
          answerIndex: m.answerIndex,
          txt: true,
          win: [
            [`${t.en}!`, 'en-US'],
            [t.vi, 'vi-VN']
          ],
          we: `${cap(t.en)}!`,
          wv: cap(t.vi)
        };
      }
    });
  }

  function mathRound(preHtml, txt, spokenVi, ans) {
    const m = makeNumChoices(ans, { min: 0 });
    return {
      vis: `${preHtml ? `<div class="math-vis">${preHtml}</div>` : ''}<div class="bigt">${txt} = ?</div>`,
      en: 'Calculate!',
      vi: 'Bằng mấy nhỉ?',
      say: [[`${spokenVi} bằng mấy?`, 'vi-VN']],
      opts: m.opts,
      answerIndex: m.answerIndex,
      num: true,
      win: [[String(ans), 'vi-VN']],
      we: 'Great!',
      wv: `${txt} = ${ans}`
    };
  }

  // 10. Cộng trừ trong 10 (Nâng cấp phép trừ trực quan: gạch mờ số lượng bị trừ!)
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
          return mathRound(`${e.repeat(a)} <span class="op">+</span> ${e.repeat(b)}`, `${a} + ${b}`, `${a} cộng ${b}`, a + b);
        }
        const a = 2 + rnd(8);
        const b = 1 + rnd(a - 1);
        const keepHtml = e.repeat(a - b);
        const crossHtml = Array.from({ length: b }, () => `<span class="crossed">${e}</span>`).join('');
        return mathRound(`${keepHtml}${crossHtml}`, `${a} − ${b}`, `${a} trừ ${b}`, a - b);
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
        const t = rnd(3);
        if (t === 0) {
          const a = 10 + rnd(41);
          const b = 10 + rnd(90 - a);
          return mathRound('', `${a} + ${b}`, `${a} cộng ${b}`, a + b);
        }
        if (t === 1) {
          const a = 30 + rnd(70);
          const b = 10 + rnd(a - 19);
          return mathRound('', `${a} − ${b}`, `${a} trừ ${b}`, a - b);
        }
        const a = 2 + rnd(9);
        const b = 2 + rnd(9);
        return mathRound('', `${a} × ${b}`, `${a} nhân ${b}`, a * b);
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
        const t = rnd(3);
        if (t === 0) {
          const a = 6 + rnd(7);
          const b = 6 + rnd(7);
          return mathRound('', `${a} × ${b}`, `${a} nhân ${b}`, a * b);
        }
        if (t === 1) {
          const b = 2 + rnd(11);
          const c = 2 + rnd(11);
          const a = b * c;
          return mathRound('', `${a} ÷ ${b}`, `${a} chia ${b}`, c);
        }
        const a = 1 + rnd(9);
        const b = 1 + rnd(9);
        const c = 2 + rnd(8);
        return mathRound(
          '',
          `(${a} + ${b}) × ${c}`,
          `mở ngoặc ${a} cộng ${b}, đóng ngoặc, nhân ${c}`,
          (a + b) * c
        );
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
        const t = hard ? rnd(4) : 0;
        let s;
        if (t === 0) {
          const a = hard ? 5 + rnd(20) : 1 + rnd(10);
          const d = hard ? 4 + rnd(9) : 2 + rnd(4);
          s = [0, 1, 2, 3, 4].map((i) => a + d * i);
        } else if (t === 1) {
          const a = 1 + rnd(3);
          const d = 2 + rnd(2);
          s = [0, 1, 2, 3, 4].map((i) => a * Math.pow(d, i));
        } else if (t === 2) {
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
          say: [['Số tiếp theo là số nào?', 'vi-VN']],
          opts: m.opts,
          answerIndex: m.answerIndex,
          num: true,
          win: [[String(s[4]), 'vi-VN']],
          we: 'Great!',
          wv: `Số tiếp theo là ${s[4]}`
        };
      }
    });
  }

  // 15 & 18. Nghĩa của từ (cơ bản & nâng cao)
  function meaningGame(pool, gameKey) {
    const sample = shuffle(pool).slice(0, 8);
    runQuiz({
      ...common,
      gameKey,
      rounds: 8,
      hintOnMiss: false,
      showScore: true,
      onAgain: () => meaningGame(pool, gameKey),
      buildRound: (r) => {
        const t = sample[r];
        const m = makeChoicesFromPool(t, pool, (x) => x.vi);
        return {
          vis: `<div class="bigt">${t.en}</div>`,
          en: 'What does it mean?',
          vi: 'Từ này nghĩa là gì?',
          say: [[t.en, 'en-US']],
          opts: m.opts,
          answerIndex: m.answerIndex,
          txt: true,
          win: [
            [`${t.en}!`, 'en-US'],
            [t.vi, 'vi-VN']
          ],
          we: cap(t.en),
          wv: cap(t.vi)
        };
      }
    });
  }

  return {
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
    mean1: () => meaningGame(VOCAB_BASIC, 'mean1'),
    math3,
    pat2: () => patternGame(true, 'pat2'),
    mean2: () => meaningGame(VOCAB_HARD, 'mean2')
  };
}
