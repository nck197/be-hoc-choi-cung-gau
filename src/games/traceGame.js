// Trò chơi Tập tô nét chữ & số bằng ngón tay (Tracing) cho bé 2–6 tuổi
// Hỗ trợ mượt mà cảm ứng iPhone/iPad/Android (touch-action: none) và chuột máy tính
// Dùng mẫu mặt chữ chuẩn + điểm kiểm tra dọc nét chữ (bao gồm cả dấu Ă, Â, Đ, Ê, Ô, Ơ, Ư)

import { VI_LETTERS } from '../data/vietnamese.js';
import { LETTERS } from '../data/content.js';
import { NUMBERS_DECK } from '../data/topics.js';
import { getLang, t, filterSpeech } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, speakSeq, stopSpeech } from '../services/audio.js';
import { hapticTap, hapticSuccess } from '../services/haptics.js';

const STROKE_COLORS = ['#ff6b81', '#ff9f43', '#10ac84', '#2e86de', '#8854d0', '#ec4899'];

function buildTraceItems(mode) {
  if (mode === 'traceVi') {
    return VI_LETTERS.map((x) => ({
      glyph: x.c,
      titleVi: `${x.label} · ${x.word}`,
      titleEn: `Trace Vietnamese "${x.c}"`,
      emoji: x.e,
      special: Boolean(x.special),
      speech: () => [[x.read, 'vi-VN']]
    }));
  }
  if (mode === 'traceNum') {
    return NUMBERS_DECK.slice(0, 10).map((n, idx) => ({
      glyph: String(idx),
      titleVi: n.labelVi,
      titleEn: n.labelEn,
      emoji: '🔢',
      special: false,
      speech: () =>
        filterSpeech([
          [`${n.en}!`, 'en-US'],
          [n.vi, 'vi-VN']
        ])
    }));
  }
  return LETTERS.map((x) => ({
    glyph: x.c,
    titleVi: `Chữ ${x.c} · ${x.vi}`,
    titleEn: `${x.c} for ${x.en}`,
    emoji: x.e,
    special: false,
    speech: () => {
      const lang = getLang();
      // Chữ cái ABC: luôn đọc tên chữ cái tiếng Anh (A..Z) kể cả ở chế độ Tiếng Việt!
      if (lang === 'en') {
        return [
          [`${x.c}!`, 'en-US'],
          [x.fx, 'en-US']
        ];
      }
      if (lang === 'vi') {
        return [
          [`${x.c}!`, 'en-US'],
          [x.vi, 'vi-VN']
        ];
      }
      return [
        [`${x.c}!`, 'en-US'],
        [x.fx, 'en-US'],
        [x.vi, 'vi-VN']
      ];
    }
  }));
}

export function createTraceGames({ viewEl, onCelebrate, onToast }) {
  function runTrace(mode) {
    stopSpeech();
    const items = buildTraceItems(mode);
    const completed = new Set();
    let cur = 0;
    let recordedSession = false;

    const lang = getLang();
    const hintText =
      lang === 'en'
        ? '✍️ Drag your finger along the dotted lines!'
        : '✍️ Bé dùng ngón tay tô theo nét đứt nhé!';

    viewEl.innerHTML = `
      <section class="trace-screen">
        <div class="trace-head">
          <div class="trace-title" id="tr-title"></div>
          <div class="trace-sub">${hintText}</div>
        </div>

        <div class="trace-body">
          <div class="trace-left">
            <div class="trace-pad-wrap">
              <canvas id="tr-canvas" class="trace-canvas" width="320" height="320"></canvas>
              <div class="trace-done-badge" id="tr-badge" hidden>🎉 Tuyệt vời!</div>
            </div>

            <div class="trace-meter">
              <div class="trace-meter-bar"><i id="tr-bar" style="width:0%"></i></div>
              <span id="tr-pct">0%</span>
            </div>

            <div class="nav trace-nav">
              <button class="big" id="tr-pv" aria-label="Trước">◀</button>
              <button class="big alt" id="tr-clear" aria-label="Tô lại">🧹</button>
              <button class="big" id="tr-sp" aria-label="Nghe lại">🔊</button>
              <button class="big" id="tr-nx" aria-label="Tiếp theo">▶</button>
            </div>
          </div>

          <div class="trace-right">
            <div class="grid trace-grid ${mode === 'traceVi' ? 'vi-grid' : ''}" id="tr-grid"></div>
          </div>
        </div>
      </section>
    `;

    const canvas = viewEl.querySelector('#tr-canvas');
    const ctx = canvas.getContext('2d');
    const titleEl = viewEl.querySelector('#tr-title');
    const barEl = viewEl.querySelector('#tr-bar');
    const pctEl = viewEl.querySelector('#tr-pct');
    const badgeEl = viewEl.querySelector('#tr-badge');
    const gridEl = viewEl.querySelector('#tr-grid');

    const SIZE = 320;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * DPR;
    canvas.height = SIZE * DPR;
    ctx.scale(DPR, DPR);

    // Offscreen mask để lấy danh sách điểm chuẩn theo hình chữ/số
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = SIZE;
    maskCanvas.height = SIZE;
    const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });

    let checkpoints = [];
    let strokes = [];
    let activeStroke = null;
    let isFinished = false;
    let strokeColor = STROKE_COLORS[0];

    items.forEach((it, idx) => {
      const b = document.createElement('button');
      b.className = 'lt' + (it.special ? ' special' : '');
      b.textContent = it.glyph;
      b.addEventListener('click', () => loadChar(idx));
      gridEl.appendChild(b);
    });

    function buildCheckpoints(glyph) {
      maskCtx.clearRect(0, 0, SIZE, SIZE);
      maskCtx.fillStyle = '#000';
      maskCtx.textAlign = 'center';
      maskCtx.textBaseline = 'middle';
      maskCtx.font = '900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif';
      maskCtx.fillText(glyph, SIZE / 2, SIZE / 2 + 12);

      const img = maskCtx.getImageData(0, 0, SIZE, SIZE).data;
      const pts = [];
      const step = 16;
      for (let y = 16; y < SIZE - 16; y += step) {
        for (let x = 16; x < SIZE - 16; x += step) {
          const a = img[(y * SIZE + x) * 4 + 3];
          if (a > 120) {
            pts.push({ x, y, hit: false });
          }
        }
      }
      return pts;
    }

    function drawGuideAndInk() {
      ctx.clearRect(0, 0, SIZE, SIZE);

      // 1. Dòng kẻ vở tập viết dịu mắt
      ctx.save();
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      [76, 162, 248].forEach((y) => {
        ctx.beginPath();
        ctx.moveTo(18, y);
        ctx.lineTo(SIZE - 18, y);
        ctx.stroke();
      });
      ctx.restore();

      const glyph = items[cur].glyph;

      // 2. Bóng chữ mẫu + viền nét đứt
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif';
      ctx.fillStyle = isFinished ? strokeColor : 'rgba(148, 163, 184, 0.18)';
      ctx.fillText(glyph, SIZE / 2, SIZE / 2 + 12);

      if (!isFinished) {
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 6]);
        ctx.strokeText(glyph, SIZE / 2, SIZE / 2 + 12);
      }
      ctx.restore();

      // 3. Các nét tô màu tươi tắn của bé
      if (!isFinished) {
        ctx.save();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 24;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        strokes.forEach((pts) => {
          if (pts.length < 2) {
            if (pts.length === 1) {
              ctx.fillStyle = strokeColor;
              ctx.beginPath();
              ctx.arc(pts[0].x, pts[0].y, 12, 0, Math.PI * 2);
              ctx.fill();
            }
            return;
          }
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
          ctx.stroke();
        });
        ctx.restore();

        // 4. Chấm sáng gợi ý điểm chưa tô tiếp theo để bé 3–5 tuổi dễ đi theo nét
        const nextPt = checkpoints.find((p) => !p.hit);
        if (nextPt) {
          ctx.save();
          ctx.fillStyle = 'rgba(250, 204, 21, 0.42)';
          ctx.beginPath();
          ctx.arc(nextPt.x, nextPt.y, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(nextPt.x, nextPt.y, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(nextPt.x, nextPt.y, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    function updateProgress() {
      const total = checkpoints.length || 1;
      const hitCount = checkpoints.filter((p) => p.hit).length;
      const pct = isFinished ? 100 : Math.min(100, Math.round((hitCount / (total * 0.78)) * 100));
      barEl.style.width = `${pct}%`;
      pctEl.textContent = `${pct}%`;

      if (!isFinished && hitCount >= total * 0.78) {
        isFinished = true;
        activeStroke = null;
        barEl.style.width = '100%';
        pctEl.textContent = '100%';
        badgeEl.textContent = getLang() === 'en' ? '🎉 Awesome!' : '🎉 Bé tô đẹp quá!';
        badgeEl.hidden = false;
        drawGuideAndInk();

        hapticSuccess();
        sfx('good');
        if (typeof onCelebrate === 'function') onCelebrate();

        const item = items[cur];
        if (!completed.has(cur)) {
          completed.add(cur);
          const unlocked = store.addStar(1);
          if (unlocked.length && onToast) {
            const ui = t();
            const l = getLang();
            onToast(ui.toastSticker(unlocked[0].emoji, l === 'en' ? unlocked[0].en : unlocked[0].vi));
          }
          if (!recordedSession && completed.size >= 3) {
            recordedSession = true;
            const res = store.recordGameResult(mode, { correctFirst: 3, total: 3 });
            if (res.questCompleted && onToast) {
              onToast(
                getLang() === 'en'
                  ? '🎯 Daily Goal Complete! +3 ⭐'
                  : '🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐'
              );
            }
          }
        }
        syncGridStyles();
        speakSeq(item.speech());
      }
    }

    function syncGridStyles() {
      Array.from(gridEl.children).forEach((b, j) => {
        b.classList.toggle('on', j === cur);
        b.classList.toggle('seen', completed.has(j));
      });
    }

    function loadChar(idx, speak = true) {
      cur = idx;
      const item = items[cur];
      strokeColor = STROKE_COLORS[cur % STROKE_COLORS.length];
      isFinished = false;
      strokes = [];
      activeStroke = null;
      badgeEl.hidden = true;
      checkpoints = buildCheckpoints(item.glyph);

      const l = getLang();
      titleEl.textContent = `${item.emoji} ${l === 'en' ? item.titleEn : item.titleVi}`;
      barEl.style.width = '0%';
      pctEl.textContent = '0%';
      syncGridStyles();
      drawGuideAndInk();

      if (speak) {
        hapticTap();
        sfx('pop');
        speakSeq(item.speech());
      }
    }

    function getCanvasPt(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * SIZE,
        y: ((e.clientY - rect.top) / rect.height) * SIZE
      };
    }

    function nearGlyph(pt) {
      return checkpoints.some((c) => {
        const dx = c.x - pt.x;
        const dy = c.y - pt.y;
        return dx * dx + dy * dy <= 38 * 38;
      });
    }

    function markHits(pt, prevPt = null) {
      let changed = false;
      const samples = [pt];
      if (prevPt) {
        const dist = Math.hypot(pt.x - prevPt.x, pt.y - prevPt.y);
        if (dist > 10) {
          const steps = Math.min(20, Math.ceil(dist / 10));
          for (let s = 1; s < steps; s++) {
            const k = s / steps;
            samples.push({ x: prevPt.x + (pt.x - prevPt.x) * k, y: prevPt.y + (pt.y - prevPt.y) * k });
          }
        }
      }
      for (const sp of samples) {
        for (const c of checkpoints) {
          if (!c.hit) {
            const dx = c.x - sp.x;
            const dy = c.y - sp.y;
            if (dx * dx + dy * dy <= 30 * 30) {
              c.hit = true;
              changed = true;
            }
          }
        }
      }
      if (changed) updateProgress();
    }

    // Chặn Safari iPadOS cuộn trang khi bé tô nét bằng ngón tay
    canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

    canvas.addEventListener('pointerdown', (e) => {
      if (isFinished) return;
      e.preventDefault();
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Bỏ qua
      }
      const pt = getCanvasPt(e);
      if (!nearGlyph(pt)) return;
      activeStroke = [pt];
      strokes.push(activeStroke);
      markHits(pt);
      drawGuideAndInk();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!activeStroke || isFinished) return;
      e.preventDefault();
      const pt = getCanvasPt(e);
      if (nearGlyph(pt)) {
        const prevPt = activeStroke[activeStroke.length - 1];
        activeStroke.push(pt);
        markHits(pt, prevPt);
        drawGuideAndInk();
      } else {
        // Nếu bé kéo chệch hẳn ra ngoài chữ thì tạm ngắt nét để không tô lem lung tung
        activeStroke = null;
      }
    });

    const endStroke = () => {
      activeStroke = null;
    };
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);

    viewEl.querySelector('#tr-pv').addEventListener('click', () => loadChar((cur + items.length - 1) % items.length));
    viewEl.querySelector('#tr-nx').addEventListener('click', () => loadChar((cur + 1) % items.length));
    viewEl.querySelector('#tr-sp').addEventListener('click', () => {
      hapticTap();
      speakSeq(items[cur].speech());
    });
    viewEl.querySelector('#tr-clear').addEventListener('click', () => {
      hapticTap();
      sfx('pop');
      loadChar(cur, false);
    });

    loadChar(0, true);
  }

  return {
    traceVi: () => runTrace('traceVi'),
    traceNum: () => runTrace('traceNum'),
    traceEn: () => runTrace('traceEn')
  };
}
