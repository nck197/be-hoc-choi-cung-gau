// Cổng phụ huynh chuẩn Apple App Store Kids Category (Guideline 1.3)
// Hỗ trợ đầy đủ Tiếng Việt / English / Song ngữ

import { AVATARS, GAME_META } from '../data/content.js';
import { PRIVACY_HTML } from '../data/privacyContent.js';
import { getLang, t, LANG_OPTIONS } from '../data/i18n.js';
import { store } from '../services/storage.js';
import { sfx, stopSpeech, muteActivePlayback, testTabletSound } from '../services/audio.js';
import { hapticTap, hapticError, hapticSuccess } from '../services/haptics.js';
import { renderBear } from './bear.js';

const DECK_SKILL_LABELS = {
  fruits: { vi: 'Hoa quả', en: 'Fruits' },
  vehicles: { vi: 'Phương tiện', en: 'Vehicles' },
  flowers: { vi: 'Loài hoa', en: 'Flowers' },
  items: { vi: 'Đồ dùng', en: 'Everyday Items' },
  body: { vi: 'Cơ thể bé', en: 'Body Parts' },
  family: { vi: 'Gia đình', en: 'Family' },
  numbers: { vi: 'Số học', en: 'Numbers' },
  colors: { vi: 'Màu sắc', en: 'Colors' },
  shapes: { vi: 'Hình học', en: 'Shapes' }
};

function getSkillLabel(gameKey, lang) {
  const meta = GAME_META[gameKey];
  if (meta) return lang === 'en' ? meta.skillEn : meta.skill;
  if (gameKey.startsWith('trace')) return lang === 'en' ? 'Tracing' : 'Tập tô nét';
  const m = /^deck_([a-z]+)_/.exec(gameKey);
  if (m && DECK_SKILL_LABELS[m[1]]) {
    return lang === 'en' ? DECK_SKILL_LABELS[m[1]].en : DECK_SKILL_LABELS[m[1]].vi;
  }
  return lang === 'en' ? 'Topics' : 'Chủ đề';
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function makeGateQuestion() {
  const mode = Math.floor(Math.random() * 3);
  if (mode === 0) {
    const a = 6 + Math.floor(Math.random() * 4);
    const b = 4 + Math.floor(Math.random() * 5);
    return { text: `${a} × ${b} = ?`, answer: a * b };
  }
  if (mode === 1) {
    const a = 15 + Math.floor(Math.random() * 14);
    const b = 12 + Math.floor(Math.random() * 13);
    return { text: `${a} + ${b} = ?`, answer: a + b };
  }
  const a = 32 + Math.floor(Math.random() * 18);
  const b = 13 + Math.floor(Math.random() * 12);
  return { text: `${a} − ${b} = ?`, answer: a - b };
}

function formatRemaining(ms) {
  const ui = t();
  if (ms === null) return ui.unlimited;
  const totalSec = Math.ceil(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return ui.fmtRemain(min, sec);
}

export function createParentController({
  overlayEl,
  onThemeChange,
  onLanguageChange,
  onProfileSwitched,
  onUnlocked
}) {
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
    const ui = t();
    let typed = '';

    overlayEl.hidden = false;
    overlayEl.innerHTML = `
      <div class="modal-box gate-box">
        <div class="modal-head">
          <h2>${ui.gateTitle}</h2>
          ${store.settings.timerLocked ? '' : `<button class="close-x" id="gate-close" aria-label="${ui.closeAria}">✕</button>`}
        </div>
        <p class="muted">${ui.gateDesc}</p>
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
        errEl.textContent = ui.gateWrong;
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

  function openLanguagePicker() {
    stopSpeech();
    clearTimerRefresh();
    const curLang = getLang();
    const ui = t();

    overlayEl.hidden = false;
    overlayEl.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <h2>🌐 ${ui.chooseLang}</h2>
          <button class="close-x" id="lang-close" aria-label="${ui.closeAria}">✕</button>
        </div>
        <div class="lang-modal-list">
          ${LANG_OPTIONS.map((opt) => {
            const desc =
              opt.id === 'vi'
                ? curLang === 'en'
                  ? 'Vietnamese UI & voice'
                  : 'Giao diện & giọng đọc Tiếng Việt'
                : opt.id === 'en'
                  ? 'Full English UI & voice'
                  : curLang === 'en'
                    ? 'Bilingual English + Vietnamese'
                    : 'Hiển thị & đọc cả Tiếng Anh + Tiếng Việt';
            return `
              <button class="lang-modal-opt ${curLang === opt.id ? 'active' : ''}" data-pick-lang="${opt.id}">
                <span>${opt.flag} ${opt.label}<small style="display:block;font-size:12.5px;font-weight:600;opacity:.75">${desc}</small></span>
                <span>${curLang === opt.id ? '✓' : ''}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    overlayEl.querySelector('#lang-close').addEventListener('click', () => {
      sfx('pop');
      closeModal();
    });

    overlayEl.querySelectorAll('[data-pick-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.pickLang;
        hapticTap();
        sfx('pop');
        store.updateSettings({ language: nextLang });
        closeModal();
        if (onLanguageChange) onLanguageChange(nextLang);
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
    const ui = t();
    const lang = getLang();
    const profile = store.activeProfile;
    const settings = store.settings;
    const accuracy =
      profile.totalQuestions > 0
        ? Math.round((profile.totalCorrectFirst / profile.totalQuestions) * 100)
        : 0;
    const playedMins = Math.max(1, Math.round((profile.playSeconds || 0) / 60));

    const skillMap = {};
    Object.entries(profile.gameStats || {}).forEach(([k, stat]) => {
      const skill = getSkillLabel(k, lang);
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
                        <small>⭐ ${p.stars || 0} · ${p.gamesPlayed || 0} ${ui.gamesShort}</small>
                      </span>
                      ${isAct ? `<span class="pill-tag">${ui.activeTag}</span>` : ''}
                    </button>
                    ${
                      store.profiles.length > 1
                        ? `<button class="mini-del" data-del="${p.id}" aria-label="Delete">🗑️</button>`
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
                <input id="new-name" type="text" maxlength="16" placeholder="${ui.namePlaceholder}" />
                <button class="btn-sm primary" id="add-profile-btn">${ui.addKid}</button>
              </div>
              <div class="avatar-picker" id="av-picker">
                ${AVATARS.map(
                  (a, i) =>
                    `<button type="button" class="av-opt ${i === 1 ? 'selected' : ''}" data-av="${a.id}" title="${a.label}">${a.emoji}</button>`
                ).join('')}
              </div>
            </div>
          `
              : `<p class="muted small">${ui.maxProfiles}</p>`
          }

          <div class="stats-panel">
            <h3>${ui.progressOf(escapeHtml(profile.name))}</h3>
            <div class="stats-mini-grid">
              <div><strong>${profile.gamesPlayed || 0}</strong><span>${ui.statDone}</span></div>
              <div><strong>${accuracy}%</strong><span>${ui.statAcc}</span></div>
              <div><strong>${playedMins}m</strong><span>${ui.statTime}</span></div>
            </div>
            ${
              skillRows.length
                ? `<div class="skill-bars">
                    ${skillRows
                      .map(([skill, d]) => {
                        const pct = d.t > 0 ? Math.round((d.c / d.t) * 100) : 100;
                        return `<div class="skill-row"><span>${skill} (${d.plays})</span><div class="bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div>`;
                      })
                      .join('')}
                  </div>`
                : `<p class="muted small">${ui.noStatsYet}</p>`
            }
            ${(() => {
              const weak = store.getWeakSummary(6);
              const heading = lang === 'en' ? '📌 Recommended review (auto-repeated in games)' : '📌 Bé cần ôn thêm (app tự lặp lại nhẹ nhàng)';
              if (!weak.length) {
                return `<p class="muted small" style="margin-top:8px">${lang === 'en' ? '🌟 Great job! No tricky items right now.' : '🌟 Bé đang nắm rất chắc, chưa có mục nào hay nhầm!'}</p>`;
              }
              return `
                <div class="weak-box">
                  <div class="weak-title">${heading}</div>
                  <div class="weak-chips">
                    ${weak.map((w) => `<span class="weak-chip">${escapeHtml(lang === 'en' ? w.labelEn || w.labelVi : w.labelVi || w.labelEn)}</span>`).join('')}
                  </div>
                </div>
              `;
            })()}
            <button class="btn-sm danger-outline" id="reset-progress-btn">${ui.resetBtn}</button>
          </div>
        </div>
      `;
    } else if (activeTab === 'timer') {
      const rem = store.getRemainingTimerMs();
      bodyHtml = `
        <div class="dash-section">
          <p class="muted">${ui.timerDesc}</p>
          <div class="timer-status-card">
            <span>${ui.timerRemainLabel}</span>
            <strong id="timer-remaining">${formatRemaining(rem)}</strong>
          </div>
          <div class="timer-grid">
            ${[5, 10, 15, 30, 0]
              .map((m) => {
                const active = settings.timerLimitMinutes === m && !settings.timerLocked;
                return `<button class="timer-opt ${active ? 'active' : ''}" data-m="${m}">${m === 0 ? ui.unlimited : ui.minutes(m)}</button>`;
              })
              .join('')}
          </div>
          ${settings.timerLocked ? `<button class="big" id="unlock-now">${ui.unlockNow}</button>` : ''}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="dash-section">
          <div class="seg-group">
            <span>🌐 ${ui.setLanguage}</span>
            <div class="seg-btns">
              ${LANG_OPTIONS.map(
                (opt) =>
                  `<button class="seg-btn ${lang === opt.id ? 'active' : ''}" data-lang="${opt.id}">${opt.flag} ${opt.label}</button>`
              ).join('')}
            </div>
          </div>

          <div class="toggle-list">
            <label class="toggle-row">
              <span>${ui.setTts}</span>
              <input type="checkbox" id="set-tts" ${settings.tts ? 'checked' : ''} />
            </label>
            <label class="toggle-row">
              <span>${ui.setSfx}</span>
              <input type="checkbox" id="set-sfx" ${settings.sfx ? 'checked' : ''} />
            </label>
            <label class="toggle-row">
              <span>${ui.setHaptics}</span>
              <input type="checkbox" id="set-haptics" ${settings.haptics ? 'checked' : ''} />
            </label>
          </div>

          <button class="btn-sm alt-test-btn" id="test-sound-btn" type="button">
            ${lang === 'en' ? '🔊 Test Speaker & Voice' : '🔊 Kiểm tra loa & giọng đọc'}
          </button>

          <div class="seg-group">
            <span>${ui.setRate}</span>
            <div class="seg-btns">
              <button class="seg-btn ${(settings.speechSpeedMode || 'auto') === 'auto' ? 'active' : ''}" data-speed="auto">${ui.rateAuto}</button>
              <button class="seg-btn ${settings.speechSpeedMode === 'very_slow' ? 'active' : ''}" data-speed="very_slow">${ui.rateSlow}</button>
              <button class="seg-btn ${settings.speechSpeedMode === 'normal' ? 'active' : ''}" data-speed="normal">${ui.rateNormal}</button>
            </div>
          </div>

          <div class="seg-group">
            <span>${ui.setTheme}</span>
            <div class="seg-btns">
              <button class="seg-btn ${settings.theme === 'auto' ? 'active' : ''}" data-theme="auto">${ui.themeAuto}</button>
              <button class="seg-btn ${settings.theme === 'light' ? 'active' : ''}" data-theme="light">${ui.themeLight}</button>
              <button class="seg-btn ${settings.theme === 'dark' ? 'active' : ''}" data-theme="dark">${ui.themeDark}</button>
            </div>
          </div>

          <button class="btn-sm primary" id="share-app-btn" style="width:100%;padding:11px 14px">${ui.shareBtn}</button>
          <p class="muted small center" id="share-app-msg" style="min-height:16px"></p>

          <details class="privacy-accordion">
            <summary>${ui.privacySummary}</summary>
            ${PRIVACY_HTML}
          </details>
          <p class="muted small center">${ui.footerMeta}</p>
        </div>
      `;
    }

    overlayEl.innerHTML = `
      <div class="modal-box dash-box">
        <div class="modal-head">
          <h2>${ui.dashTitle}</h2>
          <button class="close-x" id="dash-close" aria-label="${ui.closeAria}">✕</button>
        </div>
        <div class="dash-tabs" role="tablist">
          <button class="tab-btn ${activeTab === 'profiles' ? 'active' : ''}" data-tab="profiles">${ui.tabProfiles}</button>
          <button class="tab-btn ${activeTab === 'timer' ? 'active' : ''}" data-tab="timer">${ui.tabTimer}</button>
          <button class="tab-btn ${activeTab === 'settings' ? 'active' : ''}" data-tab="settings">${ui.tabSettings}</button>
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
            btn.textContent = ui.delConfirm;
          }
        });
      });

      const addBtn = overlayEl.querySelector('#add-profile-btn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const input = overlayEl.querySelector('#new-name');
          const name = (input?.value || '').trim() || `Kid ${store.profiles.length + 1}`;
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
            resetBtn.textContent = ui.resetConfirm;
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
      overlayEl.querySelectorAll('[data-lang]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextLang = btn.dataset.lang;
          hapticTap();
          sfx('pop');
          store.updateSettings({ language: nextLang });
          if (onLanguageChange) onLanguageChange(nextLang);
          renderDashboard();
        });
      });

      overlayEl.querySelector('#set-tts').addEventListener('change', (e) => {
        const on = e.target.checked;
        store.updateSettings({ tts: on });
        if (!on) muteActivePlayback(true);
        else muteActivePlayback(false);
      });
      overlayEl.querySelector('#set-sfx').addEventListener('change', (e) => {
        const on = e.target.checked;
        store.updateSettings({ sfx: on });
        if (on) {
          muteActivePlayback(false);
          sfx('pop');
        }
      });
      const testSoundBtn = overlayEl.querySelector('#test-sound-btn');
      if (testSoundBtn) {
        testSoundBtn.addEventListener('click', () => {
          hapticTap();
          if (!store.settings.tts || !store.settings.sfx) {
            store.updateSettings({ tts: true, sfx: true });
            const ttsCb = overlayEl.querySelector('#set-tts');
            const sfxCb = overlayEl.querySelector('#set-sfx');
            if (ttsCb) ttsCb.checked = true;
            if (sfxCb) sfxCb.checked = true;
          }
          muteActivePlayback(false);
          testTabletSound(getLang());
        });
      }
      overlayEl.querySelector('#set-haptics').addEventListener('change', (e) => {
        store.updateSettings({ haptics: e.target.checked });
        if (e.target.checked) hapticTap();
      });
      overlayEl.querySelectorAll('[data-speed]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.updateSettings({ speechSpeedMode: btn.dataset.speed });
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
                text: 'Ứng dụng học theo chủ đề song ngữ miễn phí cho bé 1–11 tuổi: Động vật tiếng kêu thật, Hoa quả, Phương tiện, 29 chữ cái Việt, Ghép vần, Toán & Tiếng Anh — không quảng cáo!',
                url
              })
              .catch(() => {});
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(url)
              .then(() => {
                if (shareAppMsg) shareAppMsg.textContent = ui.shareCopied;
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
    const ui = t();
    overlayEl.hidden = false;
    overlayEl.innerHTML = `
      <div class="modal-box lock-box">
        ${renderBear('sleep', 'md')}
        <h2>${ui.timeUpTitle}</h2>
        <p>${ui.timeUpDesc}</p>
        <button class="big alt" id="lock-parent-btn">${ui.timeUpUnlock}</button>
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
    openLanguagePicker,
    showTimeUpLock,
    isOpen() {
      return !overlayEl.hidden;
    }
  };
}
