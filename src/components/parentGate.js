// Cổng phụ huynh chuẩn Apple App Store Kids Category (Guideline 1.3)
// - Xác thực người lớn bằng phép tính ngẫu nhiên
// - Không reset timer hay thoát game bé đang chơi khi mở/đóng
// - Quản lý hồ sơ bé, thống kê học tập, hẹn giờ thông minh, cài đặt và Chính sách quyền riêng tư ngay trong app

import { AVATARS, GAME_META } from '../data/content.js';
import { PRIVACY_HTML } from '../data/privacyContent.js';
import { store } from '../services/storage.js';
import { sfx, stopSpeech } from '../services/audio.js';
import { hapticTap, hapticError, hapticSuccess } from '../services/haptics.js';
import { renderBear } from './bear.js';

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function makeGateQuestion() {
  const mode = Math.floor(Math.random() * 3);
  if (mode === 0) {
    const a = 6 + Math.floor(Math.random() * 4); // 6..9
    const b = 4 + Math.floor(Math.random() * 5); // 4..8
    return { text: `${a} × ${b} = ?`, answer: a * b };
  }
  if (mode === 1) {
    const a = 15 + Math.floor(Math.random() * 14); // 15..28
    const b = 12 + Math.floor(Math.random() * 13); // 12..24
    return { text: `${a} + ${b} = ?`, answer: a + b };
  }
  const a = 32 + Math.floor(Math.random() * 18); // 32..49
  const b = 13 + Math.floor(Math.random() * 12); // 13..24
  return { text: `${a} − ${b} = ?`, answer: a - b };
}

function formatRemaining(ms) {
  if (ms === null) return 'Không giới hạn';
  const totalSec = Math.ceil(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min} phút ${String(sec).padStart(2, '0')} giây`;
}

export function createParentController({ overlayEl, onThemeChange, onProfileSwitched, onUnlocked }) {
  let activeTab = 'profiles';
  let timerRefreshId = null;

  function clearTimerRefresh() {
    if (timerRefreshId) {
      clearInterval(timerRefreshId);
      timerRefreshId = null;
    }
  }

  function closeModal() {
    clearTimerRefresh();
    if (store.settings.timerLocked) {
      showTimeUpLock();
      return;
    }
    overlayEl.hidden = true;
    overlayEl.innerHTML = '';
  }

  function openGate(onVerified) {
    stopSpeech();
    clearTimerRefresh();
    const q = makeGateQuestion();
    let typed = '';

    overlayEl.hidden = false;
    overlayEl.innerHTML = `
      <div class="modal-box gate-box">
        <div class="modal-head">
          <h2>🔒 Cổng phụ huynh</h2>
          ${store.settings.timerLocked ? '' : '<button class="close-x" id="gate-close" aria-label="Đóng">✕</button>'}
        </div>
        <p class="muted">Vui lòng trả lời phép tính dành cho người lớn để tiếp tục:</p>
        <div class="gate-question">${q.text}</div>
        <div class="gate-display" id="gate-val" aria-live="polite">_</div>
        <div class="gate-msg" id="gate-err" aria-live="assertive"></div>
        <div class="numpad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, 'OK']
            .map((k) => `<button class="pad-btn ${k === 'OK' ? 'ok' : k === 'C' ? 'clear' : ''}" data-k="${k}">${k}</button>`)
            .join('')}
        </div>
      </div>
    `;

    const valEl = overlayEl.querySelector('#gate-val');
    const errEl = overlayEl.querySelector('#gate-err');
    const closeBtn = overlayEl.querySelector('#gate-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        sfx('pop');
        closeModal();
      });
    }

    const submit = () => {
      if (parseInt(typed, 10) === q.answer) {
        hapticSuccess();
        sfx('pop');
        onVerified();
      } else {
        hapticError();
        sfx('bad');
        typed = '';
        valEl.textContent = '_';
        errEl.textContent = 'Chưa đúng, ba mẹ thử lại nhé!';
      }
    };

    overlayEl.querySelectorAll('.pad-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.k;
        hapticTap();
        errEl.textContent = '';
        if (k === 'C') {
          typed = typed.slice(0, -1);
          valEl.textContent = typed || '_';
        } else if (k === 'OK') {
          submit();
        } else if (typed.length < 3) {
          typed += k;
          valEl.textContent = typed;
        }
      });
    });
  }

  function openDashboard() {
    clearTimerRefresh();
    overlayEl.hidden = false;
    renderDashboard();
  }

  function renderDashboard() {
    clearTimerRefresh();
    const profile = store.activeProfile;
    const settings = store.settings;
    const accuracy =
      profile.totalQuestions > 0
        ? Math.round((profile.totalCorrectFirst / profile.totalQuestions) * 100)
        : 0;
    const playedMins = Math.max(1, Math.round((profile.playSeconds || 0) / 60));

    // Tìm kỹ năng nổi bật
    const skillMap = {};
    Object.entries(profile.gameStats || {}).forEach(([k, stat]) => {
      const skill = GAME_META[k]?.skill || 'Tổng hợp';
      if (!skillMap[skill]) skillMap[skill] = { c: 0, t: 0, plays: 0 };
      skillMap[skill].c += stat.totalCorrect || 0;
      skillMap[skill].t += stat.totalQuestions || 0;
      skillMap[skill].plays += stat.plays || 0;
    });
    const skillRows = Object.entries(skillMap)
      .sort((a, b) => b[1].plays - a[1].plays)
      .slice(0, 5);

    let bodyHtml = '';

    if (activeTab === 'profiles') {
      bodyHtml = `
        <div class="dash-section">
          <div class="profile-list">
            ${store.profiles
              .map((p) => {
                const av = AVATARS.find((a) => a.id === p.avatar) || AVATARS[0];
                const isAct = p.id === profile.id;
                return `
                  <div class="profile-row ${isAct ? 'active' : ''}">
                    <button class="profile-select" data-pid="${p.id}">
                      <span class="av">${av.emoji}</span>
                      <span class="p-info">
                        <strong>${escapeHtml(p.name)}</strong>
                        <small>⭐ ${p.stars || 0} · ${p.gamesPlayed || 0} ván</small>
                      </span>
                      ${isAct ? '<span class="pill-tag">Đang chọn</span>' : ''}
                    </button>
                    ${
                      store.profiles.length > 1
                        ? `<button class="mini-del" data-del="${p.id}" aria-label="Xóa hồ sơ">🗑️</button>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>

          ${
            store.profiles.length < 4
              ? `
            <div class="add-profile-box">
              <div class="field-row">
                <input id="new-name" type="text" maxlength="16" placeholder="Tên bé mới (vd: Bé Bông)..." />
                <button class="btn-sm primary" id="add-profile-btn">+ Thêm bé</button>
              </div>
              <div class="avatar-picker" id="av-picker">
                ${AVATARS.map(
                  (a, i) =>
                    `<button type="button" class="av-opt ${i === 1 ? 'selected' : ''}" data-av="${a.id}" title="${a.label}">${a.emoji}</button>`
                ).join('')}
              </div>
            </div>
          `
              : '<p class="muted small">Đã đạt tối đa 4 hồ sơ bé.</p>'
          }

          <div class="stats-panel">
            <h3>📊 Tiến độ của ${escapeHtml(profile.name)}</h3>
            <div class="stats-mini-grid">
              <div><strong>${profile.gamesPlayed || 0}</strong><span>Ván hoàn thành</span></div>
              <div><strong>${accuracy}%</strong><span>Đúng lần đầu</span></div>
              <div><strong>${playedMins}p</strong><span>Thời gian học</span></div>
            </div>
            ${
              skillRows.length
                ? `<div class="skill-bars">
                    ${skillRows
                      .map(([skill, d]) => {
                        const pct = d.t > 0 ? Math.round((d.c / d.t) * 100) : 100;
                        return `<div class="skill-row"><span>${skill} (${d.plays} ván)</span><div class="bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div>`;
                      })
                      .join('')}
                  </div>`
                : '<p class="muted small">Bé chơi xong ván đầu tiên sẽ hiện thống kê kỹ năng tại đây.</p>'
            }
            <button class="btn-sm danger-outline" id="reset-progress-btn">Đặt lại sao & tiến trình của bé này</button>
          </div>
        </div>
      `;
    } else if (activeTab === 'timer') {
      const rem = store.getRemainingTimerMs();
      bodyHtml = `
        <div class="dash-section">
          <p class="muted">Bộ đếm chỉ tính <strong>thời gian bé đang mở ứng dụng</strong> (tự tạm dừng khi tắt màn hình). Thay đổi hẹn giờ không làm mất ván bé đang chơi.</p>
          <div class="timer-status-card">
            <span>Thời gian chơi còn lại</span>
            <strong id="timer-remaining">${formatRemaining(rem)}</strong>
          </div>
          <div class="timer-grid">
            ${[5, 10, 15, 30, 0]
              .map((m) => {
                const active = settings.timerLimitMinutes === m && !settings.timerLocked;
                return `<button class="timer-opt ${active ? 'active' : ''}" data-m="${m}">${m === 0 ? 'Không giới hạn' : m + ' phút'}</button>`;
              })
              .join('')}
          </div>
          ${
            settings.timerLocked
              ? '<button class="big" id="unlock-now">Mở khóa tiếp tục chơi (+10 phút)</button>'
              : ''
          }
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="dash-section">
          <div class="toggle-list">
            <label class="toggle-row">
              <span>🗣️ Giọng đọc (Tiếng Anh & Việt)</span>
              <input type="checkbox" id="set-tts" ${settings.tts ? 'checked' : ''} />
            </label>
            <label class="toggle-row">
              <span>🎵 Âm thanh hiệu ứng</span>
              <input type="checkbox" id="set-sfx" ${settings.sfx ? 'checked' : ''} />
            </label>
            <label class="toggle-row">
              <span>📳 Rung phản hồi (iPhone)</span>
              <input type="checkbox" id="set-haptics" ${settings.haptics ? 'checked' : ''} />
            </label>
          </div>

          <div class="seg-group">
            <span>Tốc độ giọng đọc</span>
            <div class="seg-btns">
              <button class="seg-btn ${settings.speechRate <= 0.8 ? 'active' : ''}" data-rate="0.76">Chậm</button>
              <button class="seg-btn ${settings.speechRate > 0.8 ? 'active' : ''}" data-rate="0.9">Vừa</button>
            </div>
          </div>

          <div class="seg-group">
            <span>Giao diện Sáng / Tối</span>
            <div class="seg-btns">
              <button class="seg-btn ${settings.theme === 'auto' ? 'active' : ''}" data-theme="auto">Tự động</button>
              <button class="seg-btn ${settings.theme === 'light' ? 'active' : ''}" data-theme="light">Sáng</button>
              <button class="seg-btn ${settings.theme === 'dark' ? 'active' : ''}" data-theme="dark">Tối</button>
            </div>
          </div>

          <button class="btn-sm primary" id="share-app-btn" style="width:100%;padding:11px 14px">📤 Chia sẻ link cho phụ huynh khác</button>
          <p class="muted small center" id="share-app-msg" style="min-height:16px"></p>

          <details class="privacy-accordion">
            <summary>🛡️ Chính sách quyền riêng tư (Việt / English)</summary>
            ${PRIVACY_HTML}
          </details>
          <p class="muted small center">Phiên bản 2.0.0 · 100% Ngoại tuyến · Không quảng cáo</p>
        </div>
      `;
    }

    overlayEl.innerHTML = `
      <div class="modal-box dash-box">
        <div class="modal-head">
          <h2>👨‍👩‍👧 Góc phụ huynh</h2>
          <button class="close-x" id="dash-close" aria-label="Đóng">✕</button>
        </div>
        <div class="dash-tabs" role="tablist">
          <button class="tab-btn ${activeTab === 'profiles' ? 'active' : ''}" data-tab="profiles">👶 Hồ sơ</button>
          <button class="tab-btn ${activeTab === 'timer' ? 'active' : ''}" data-tab="timer">⏱️ Hẹn giờ</button>
          <button class="tab-btn ${activeTab === 'settings' ? 'active' : ''}" data-tab="settings">⚙️ Cài đặt</button>
        </div>
        <div class="dash-body">${bodyHtml}</div>
      </div>
    `;

    overlayEl.querySelector('#dash-close').addEventListener('click', () => {
      sfx('pop');
      closeModal();
    });

    overlayEl.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap();
        activeTab = btn.dataset.tab;
        renderDashboard();
      });
    });

    // Bind sự kiện cho từng tab
    if (activeTab === 'profiles') {
      let chosenAvatar = 'rabbit';
      overlayEl.querySelectorAll('.av-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          chosenAvatar = btn.dataset.av;
          overlayEl.querySelectorAll('.av-opt').forEach((x) => x.classList.toggle('selected', x === btn));
        });
      });

      overlayEl.querySelectorAll('.profile-select').forEach((btn) => {
        btn.addEventListener('click', () => {
          hapticTap();
          sfx('pop');
          store.setActiveProfile(btn.dataset.pid);
          onProfileSwitched();
          renderDashboard();
        });
      });

      overlayEl.querySelectorAll('[data-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = store.profiles.find((x) => x.id === btn.dataset.del);
          if (!target) return;
          if (btn.dataset.confirm === '1') {
            store.deleteProfile(target.id);
            onProfileSwitched();
            renderDashboard();
          } else {
            btn.dataset.confirm = '1';
            btn.textContent = 'Xóa?';
          }
        });
      });

      const addBtn = overlayEl.querySelector('#add-profile-btn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const input = overlayEl.querySelector('#new-name');
          const name = (input?.value || '').trim() || `Bé ${store.profiles.length + 1}`;
          store.addProfile(name, chosenAvatar);
          hapticSuccess();
          sfx('pop');
          onProfileSwitched();
          renderDashboard();
        });
      }

      const resetBtn = overlayEl.querySelector('#reset-progress-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (resetBtn.dataset.confirm === '1') {
            store.resetActiveProfileProgress();
            hapticSuccess();
            sfx('pop');
            onProfileSwitched();
            renderDashboard();
          } else {
            resetBtn.dataset.confirm = '1';
            resetBtn.textContent = 'Nhấn lần nữa để xác nhận xóa tiến trình';
          }
        });
      }
    } else if (activeTab === 'timer') {
      overlayEl.querySelectorAll('.timer-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const mins = parseInt(btn.dataset.m, 10);
          store.setTimerLimit(mins);
          hapticSuccess();
          sfx('pop');
          onUnlocked();
          renderDashboard();
        });
      });

      const unlockBtn = overlayEl.querySelector('#unlock-now');
      if (unlockBtn) {
        unlockBtn.addEventListener('click', () => {
          store.setTimerLimit(10);
          hapticSuccess();
          sfx('pop');
          onUnlocked();
          closeModal();
        });
      }

      timerRefreshId = setInterval(() => {
        const el = overlayEl.querySelector('#timer-remaining');
        if (el) el.textContent = formatRemaining(store.getRemainingTimerMs());
      }, 1000);
    } else {
      overlayEl.querySelector('#set-tts').addEventListener('change', (e) => {
        store.updateSettings({ tts: e.target.checked });
      });
      overlayEl.querySelector('#set-sfx').addEventListener('change', (e) => {
        store.updateSettings({ sfx: e.target.checked });
        if (e.target.checked) sfx('pop');
      });
      overlayEl.querySelector('#set-haptics').addEventListener('change', (e) => {
        store.updateSettings({ haptics: e.target.checked });
        if (e.target.checked) hapticTap();
      });
      overlayEl.querySelectorAll('[data-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.updateSettings({ speechRate: parseFloat(btn.dataset.rate) });
          renderDashboard();
        });
      });
      overlayEl.querySelectorAll('[data-theme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.updateSettings({ theme: btn.dataset.theme });
          onThemeChange();
          renderDashboard();
        });
      });

      const shareAppBtn = overlayEl.querySelector('#share-app-btn');
      const shareAppMsg = overlayEl.querySelector('#share-app-msg');
      if (shareAppBtn) {
        shareAppBtn.addEventListener('click', () => {
          const url = 'https://nck197.github.io/be-hoc-choi-cung-gau/app/';
          hapticTap();
          sfx('pop');
          if (navigator.share) {
            navigator
              .share({
                title: 'Bé học chơi cùng Gấu',
                text: '18 trò chơi học chữ cái, số, toán & tiếng Anh song ngữ miễn phí cho bé 2–11 tuổi!',
                url
              })
              .catch(() => {});
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(url)
              .then(() => {
                if (shareAppMsg) shareAppMsg.textContent = '✅ Đã sao chép link để dán vào Zalo / Messenger!';
              })
              .catch(() => {});
          }
        });
      }
    }
  }

  function showTimeUpLock() {
    stopSpeech();
    clearTimerRefresh();
    overlayEl.hidden = false;
    overlayEl.innerHTML = `
      <div class="modal-box lock-box">
        ${renderBear('sleep', 'md')}
        <h2>🌙 Hết giờ chơi rồi!</h2>
        <p>Bé nghỉ mắt và uống nước nhé. Hẹn gặp lại bé sau!</p>
        <button class="big alt" id="lock-parent-btn">🔒 Phụ huynh mở khóa</button>
      </div>
    `;
    overlayEl.querySelector('#lock-parent-btn').addEventListener('click', () => {
      activeTab = 'timer';
      openGate(() => openDashboard());
    });
  }

  return {
    openFromGear() {
      openGate(() => openDashboard());
    },
    showTimeUpLock,
    isOpen() {
      return !overlayEl.hidden;
    }
  };
}
