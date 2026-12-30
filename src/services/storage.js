// Quản lý lưu trữ cục bộ (100% trên thiết bị - không gửi dữ liệu ra ngoài)
// Hỗ trợ đa hồ sơ bé (tối đa 4 bé), thống kê học tập, chuỗi ngày học, sticker và cài đặt phụ huynh

import { evaluateNewStickers } from '../data/stickers.js';

const STORAGE_KEY = 'behocchoi_v2';

function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dayDiff(fromStr, toStr) {
  if (!fromStr || !toStr) return 0;
  const a = new Date(`${fromStr}T00:00:00`);
  const b = new Date(`${toStr}T00:00:00`);
  return Math.round((b - a) / 86400000);
}

function createProfile(id, name, avatar = 'bear', initialStars = 0) {
  return {
    id,
    name: (name || 'Bé Gấu').trim().slice(0, 18),
    avatar,
    preferredAge: null,
    stars: initialStars,
    spentStars: 0,
    gamesPlayed: 0,
    totalCorrectFirst: 0,
    totalQuestions: 0,
    gameStats: {}, // { [gameKey]: { plays, bestStars, totalCorrect, totalQuestions } }
    weakItems: {}, // { [itemKey]: { labelVi, labelEn, gameKey, misses, lastSeen } }
    dailyQuest: { date: todayKey(), gamesToday: 0, target: 2, claimed: false },
    ownedAccessories: [],
    equipped: { hat: null, face: null, neck: null },
    unlockedStickers: ['welcome_bear'],
    hasUnseenSticker: false,
    streakDays: 1,
    lastPlayDate: todayKey(),
    playSeconds: 0
  };
}

function defaultState() {
  // Kế thừa số sao từ phiên bản v1 nếu người dùng nâng cấp
  let legacyStars = 0;
  try {
    legacyStars = Math.max(0, parseInt(localStorage.getItem('stars') || '0', 10) || 0);
  } catch {
    legacyStars = 0;
  }

  const p1 = createProfile('p1', 'Bé Gấu', 'bear', legacyStars);
  evaluateNewStickers(p1);

  return {
    version: 2,
    activeProfileId: 'p1',
    profiles: [p1],
    settings: {
      language: 'both', // 'vi' | 'en' | 'both'
      sfx: true,
      tts: true,
      speechSpeedMode: 'auto', // 'auto' (theo tuổi) | 'custom' (tự chỉnh 0.65x–1.35x) | 'very_slow' | 'normal'
      customSpeed: 1.0, // Tốc độ giọng đọc tự chỉnh (0.65x – 1.35x)
      autoPlayDelayMs: 1300, // Khoảng nghỉ giữa các thẻ khi bật Tự chạy (500ms – 3000ms)
      speechRate: 0.82,
      haptics: true,
      theme: 'auto', // 'auto' | 'light' | 'dark'
      timerLimitMinutes: 0, // 0 = không giới hạn
      timerElapsedMs: 0,
      timerLocked: false
    }
  };
}

class Store {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
    this._playTicks = 0;
    this.touchStreak();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
        return defaultState();
      }
      const def = defaultState();
      parsed.settings = { ...def.settings, ...(parsed.settings || {}) };
      parsed.profiles = parsed.profiles.map((p) => ({
        spentStars: 0,
        weakItems: {},
        dailyQuest: { date: todayKey(), gamesToday: 0, target: 2, claimed: false },
        ownedAccessories: [],
        equipped: { hat: null, face: null, neck: null },
        ...p
      }));
      if (!parsed.profiles.some((p) => p.id === parsed.activeProfileId)) {
        parsed.activeProfileId = parsed.profiles[0].id;
      }
      return parsed;
    } catch {
      return defaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Bỏ qua nếu bộ nhớ cục bộ bị giới hạn
    }
    this.listeners.forEach((fn) => fn(this.state));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  get settings() {
    return this.state.settings;
  }

  get profiles() {
    return this.state.profiles;
  }

  get activeProfile() {
    return (
      this.state.profiles.find((p) => p.id === this.state.activeProfileId) ||
      this.state.profiles[0]
    );
  }

  touchStreak() {
    const p = this.activeProfile;
    const today = todayKey();
    if (!p.lastPlayDate) {
      p.lastPlayDate = today;
      p.streakDays = 1;
      this.save();
      return;
    }
    const diff = dayDiff(p.lastPlayDate, today);
    if (diff === 1) {
      p.streakDays = (p.streakDays || 1) + 1;
      p.lastPlayDate = today;
      const unlocked = evaluateNewStickers(p);
      if (unlocked.length) p.hasUnseenSticker = true;
      this.save();
    } else if (diff > 1) {
      p.streakDays = 1;
      p.lastPlayDate = today;
      this.save();
    }
  }

  setActiveProfile(id) {
    if (this.state.profiles.some((p) => p.id === id)) {
      this.state.activeProfileId = id;
      this.touchStreak();
      this.save();
    }
  }

  addProfile(name, avatar = 'rabbit') {
    if (this.state.profiles.length >= 4) return null;
    const id = 'p_' + Date.now().toString(36);
    const profile = createProfile(id, name || `Bé ${this.state.profiles.length + 1}`, avatar, 0);
    this.state.profiles.push(profile);
    this.state.activeProfileId = id;
    this.save();
    return profile;
  }

  updateProfile(id, patch) {
    const p = this.state.profiles.find((x) => x.id === id);
    if (!p) return;
    if (typeof patch.name === 'string' && patch.name.trim()) {
      p.name = patch.name.trim().slice(0, 18);
    }
    if (typeof patch.avatar === 'string') {
      p.avatar = patch.avatar;
    }
    if (patch.preferredAge !== undefined) {
      p.preferredAge = patch.preferredAge;
    }
    this.save();
  }

  deleteProfile(id) {
    if (this.state.profiles.length <= 1) return false;
    this.state.profiles = this.state.profiles.filter((p) => p.id !== id);
    if (this.state.activeProfileId === id) {
      this.state.activeProfileId = this.state.profiles[0].id;
    }
    this.save();
    return true;
  }

  addStar(amount = 1) {
    const p = this.activeProfile;
    p.stars = (p.stars || 0) + amount;
    const newlyUnlocked = evaluateNewStickers(p);
    if (newlyUnlocked.length) p.hasUnseenSticker = true;
    this.save();
    return newlyUnlocked;
  }

  recordGameResult(gameKey, { correctFirst, total }) {
    const p = this.activeProfile;
    p.gamesPlayed = (p.gamesPlayed || 0) + 1;
    p.totalCorrectFirst = (p.totalCorrectFirst || 0) + correctFirst;
    p.totalQuestions = (p.totalQuestions || 0) + total;

    const ratio = total > 0 ? correctFirst / total : 1;
    const earnedStars = ratio >= 0.99 ? 3 : ratio >= 0.7 ? 2 : 1;

    if (!p.gameStats) p.gameStats = {};
    const prev = p.gameStats[gameKey] || {
      plays: 0,
      bestStars: 0,
      totalCorrect: 0,
      totalQuestions: 0
    };
    prev.plays += 1;
    prev.bestStars = Math.max(prev.bestStars, earnedStars);
    prev.totalCorrect += correctFirst;
    prev.totalQuestions += total;
    p.gameStats[gameKey] = prev;

    const newlyUnlocked = evaluateNewStickers(p);
    if (newlyUnlocked.length) p.hasUnseenSticker = true;

    // Cập nhật Nhiệm vụ mỗi ngày (Chơi 2 ván bất kỳ → thưởng +3 sao!)
    const today = todayKey();
    if (!p.dailyQuest || p.dailyQuest.date !== today) {
      p.dailyQuest = { date: today, gamesToday: 0, target: 2, claimed: false };
    }
    p.dailyQuest.gamesToday += 1;
    let questCompleted = false;
    if (p.dailyQuest.gamesToday >= p.dailyQuest.target && !p.dailyQuest.claimed) {
      p.dailyQuest.claimed = true;
      p.stars = (p.stars || 0) + 3;
      questCompleted = true;
      const bonusStickers = evaluateNewStickers(p);
      if (bonusStickers.length) {
        p.hasUnseenSticker = true;
        newlyUnlocked.push(...bonusStickers);
      }
    }

    this.save();
    return { earnedStars, newlyUnlocked, questCompleted };
  }

  getDailyQuest() {
    const p = this.activeProfile;
    const today = todayKey();
    if (!p.dailyQuest || p.dailyQuest.date !== today) {
      p.dailyQuest = { date: today, gamesToday: 0, target: 2, claimed: false };
    }
    return p.dailyQuest;
  }

  // Ghi nhận mục bé làm đúng/sai để lặp lại thông minh (Spaced Repetition) & báo cáo phụ huynh
  recordItemOutcome(itemKey, { correct, labelVi, labelEn, gameKey }) {
    if (!itemKey) return;
    const p = this.activeProfile;
    if (!p.weakItems) p.weakItems = {};
    if (correct) {
      if (p.weakItems[itemKey]) {
        p.weakItems[itemKey].misses -= 1;
        if (p.weakItems[itemKey].misses <= 0) {
          delete p.weakItems[itemKey];
        }
        this.save();
      }
    } else {
      const prev = p.weakItems[itemKey] || { labelVi, labelEn, gameKey, misses: 0, lastSeen: 0 };
      prev.misses = Math.min(5, (prev.misses || 0) + 1);
      prev.labelVi = labelVi || prev.labelVi;
      prev.labelEn = labelEn || prev.labelEn;
      prev.gameKey = gameKey || prev.gameKey;
      prev.lastSeen = Date.now();
      p.weakItems[itemKey] = prev;
      this.save();
    }
  }

  getWeakKeys(gameKey) {
    const p = this.activeProfile;
    const weak = p.weakItems || {};
    return Object.entries(weak)
      .filter(([, v]) => !gameKey || v.gameKey === gameKey)
      .sort((a, b) => (b[1].misses || 0) - (a[1].misses || 0))
      .map(([k]) => k);
  }

  getWeakSummary(limit = 6) {
    const p = this.activeProfile;
    return Object.entries(p.weakItems || {})
      .sort((a, b) => (b[1].misses || 0) - (a[1].misses || 0))
      .slice(0, limit)
      .map(([key, v]) => ({ key, ...v }));
  }

  // Tủ đồ của Gấu: Số sao khả dụng để đổi quà (không bao giờ trừ tổng sao tích lũy mở Sticker)
  getAvailableStars() {
    const p = this.activeProfile;
    return Math.max(0, (p.stars || 0) - (p.spentStars || 0));
  }

  buyAccessory(acc) {
    const p = this.activeProfile;
    if (!p.ownedAccessories) p.ownedAccessories = [];
    if (p.ownedAccessories.includes(acc.id)) return true;
    if (this.getAvailableStars() < acc.cost) return false;
    p.spentStars = (p.spentStars || 0) + acc.cost;
    p.ownedAccessories.push(acc.id);
    if (!p.equipped) p.equipped = { hat: null, face: null, neck: null };
    p.equipped[acc.slot] = acc.id;
    this.save();
    return true;
  }

  toggleAccessory(acc) {
    const p = this.activeProfile;
    if (!p.ownedAccessories?.includes(acc.id)) return false;
    if (!p.equipped) p.equipped = { hat: null, face: null, neck: null };
    p.equipped[acc.slot] = p.equipped[acc.slot] === acc.id ? null : acc.id;
    this.save();
    return true;
  }

  markStickersSeen() {
    const p = this.activeProfile;
    if (p.hasUnseenSticker) {
      p.hasUnseenSticker = false;
      this.save();
    }
  }

  resetActiveProfileProgress() {
    const p = this.activeProfile;
    p.stars = 0;
    p.spentStars = 0;
    p.gamesPlayed = 0;
    p.totalCorrectFirst = 0;
    p.totalQuestions = 0;
    p.gameStats = {};
    p.weakItems = {};
    p.dailyQuest = { date: todayKey(), gamesToday: 0, target: 2, claimed: false };
    p.ownedAccessories = [];
    p.equipped = { hat: null, face: null, neck: null };
    p.unlockedStickers = ['welcome_bear'];
    p.hasUnseenSticker = false;
    p.playSeconds = 0;
    this.save();
  }

  updateSettings(patch) {
    this.state.settings = { ...this.state.settings, ...patch };
    this.save();
  }

  setTimerLimit(minutes) {
    this.state.settings.timerLimitMinutes = minutes;
    this.state.settings.timerElapsedMs = 0;
    this.state.settings.timerLocked = false;
    this.save();
  }

  addActivePlayTime(ms) {
    if (ms <= 0) return false;
    const p = this.activeProfile;
    p.playSeconds = (p.playSeconds || 0) + ms / 1000;

    const limitMin = this.state.settings.timerLimitMinutes || 0;
    if (limitMin > 0 && !this.state.settings.timerLocked) {
      this.state.settings.timerElapsedMs = (this.state.settings.timerElapsedMs || 0) + ms;
      if (this.state.settings.timerElapsedMs >= limitMin * 60000) {
        this.state.settings.timerLocked = true;
        this.save();
        return true; // vừa hết giờ
      }
    }
    // Ghi localStorage định kỳ mỗi 10 giây (tiết kiệm pin & tránh ghi thừa mỗi giây)
    this._playTicks = (this._playTicks || 0) + 1;
    if (this._playTicks >= 10) {
      this._playTicks = 0;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch {
        // Bỏ qua
      }
    }
    return false;
  }

  getRemainingTimerMs() {
    const limitMin = this.state.settings.timerLimitMinutes || 0;
    if (limitMin <= 0) return null;
    return Math.max(0, limitMin * 60000 - (this.state.settings.timerElapsedMs || 0));
  }
}

export const store = new Store();
