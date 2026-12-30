// Bộ từ điển giao diện song ngữ Việt - Anh (chế độ: 'vi' | 'en' | 'both')

import { store } from '../services/storage.js';

export function getLang() {
  return store.settings.language || 'both';
}

export function isEnOnly() {
  return getLang() === 'en';
}

export function isViOnly() {
  return getLang() === 'vi';
}

// Chọn chuỗi hiển thị theo ngôn ngữ hiện tại (mặc định 'both' dùng Tiếng Việt cho nhãn UI rõ ràng)
export function pickUi(vi, en) {
  return getLang() === 'en' ? en : vi;
}

// Tạo cặp dòng hiển thị trong khung thoại (.en / .vi) theo chế độ ngôn ngữ
export function formatSay(en, vi) {
  const mode = getLang();
  if (mode === 'en') return { primary: en || vi, secondary: '' };
  if (mode === 'vi') return { primary: vi || en, secondary: '' };
  return { primary: en || vi, secondary: vi && vi !== en ? vi : '' };
}

// Lọc danh sách câu đọc [text, langTag] theo chế độ ngôn ngữ (luôn giữ nguyên tiếng kêu thật 'sfx')
export function filterSpeech(pairs, { keepEnglishWord = false } = {}) {
  const mode = getLang();
  if (mode === 'both') return pairs;
  if (mode === 'en') {
    const onlyEn = pairs.filter(([, l]) => l === 'sfx' || l.startsWith('en'));
    return onlyEn.some(([, l]) => l.startsWith('en')) ? onlyEn : pairs;
  }
  // mode === 'vi'
  if (keepEnglishWord) return pairs;
  const onlyVi = pairs.filter(([, l]) => l === 'sfx' || l.startsWith('vi'));
  return onlyVi.some(([, l]) => l.startsWith('vi')) ? onlyVi : pairs;
}

export const LANG_OPTIONS = [
  { id: 'vi', flag: '🌐', short: 'VI', label: 'Tiếng Việt' },
  { id: 'en', flag: '🌐', short: 'EN', label: 'English' },
  { id: 'both', flag: '🌐', short: 'VI+EN', label: 'Song ngữ' }
];

export const UI = {
  vi: {
    chooseLang: 'Chọn ngôn ngữ',
    langChanged: '🇻🇳 Đã chuyển sang Tiếng Việt',
    homeAria: 'Về trang chủ',
    profileAria: 'Hồ sơ bé',
    stickersAria: 'Sổ Sticker và Số sao',
    parentAria: 'Góc phụ huynh',
    muteAria: 'Bật hoặc tắt âm thanh',
    speedAria: 'Tự chỉnh tốc độ đọc và chạy thẻ',
    speedTitle: 'Tự chỉnh tốc độ',
    speedVoiceLabel: '🗣️ Tốc độ giọng đọc',
    speedAutoDelayLabel: '▶️ Nhịp chuyển thẻ khi Tự chạy',
    speedPresetAuto: '✨ Theo tuổi',
    speedTestBtn: '🔊 Nghe thử tốc độ này',
    speedSeconds: (s) => `${s} giây`,
    speedToast: (lbl) => `⚡ Tốc độ: ${lbl}`,
    closeAria: 'Đóng',
    backTopicsAria: 'Quay lại chủ đề',
    muteOn: '🔊 Đã bật lại âm thanh & giọng đọc',
    muteOff: '🔇 Đã tạm tắt âm thanh',
    agePromptEn: 'Xin chào',
    agePromptSub: 'Bé chọn nhóm tuổi để bắt đầu nhé',
    parentHint: 'Ba mẹ chạm biểu tượng ⚙️ góc trên để quản lý hồ sơ, hẹn giờ chơi & cài đặt',
    pickGameSub: 'Chọn trò chơi bé thích nào!',
    changeAge: '🔄 Đổi nhóm tuổi',
    stickerBookBtn: '🏅 Sổ Sticker',
    backToPlay: '🏠 Quay lại chơi',
    stickerTitle: 'Sổ Sticker',
    stickerOf: (name, open, total) => `Sổ Sticker của ${name} (${open}/${total})`,
    statStars: 'Ngôi sao',
    statGames: 'Ván đã chơi',
    statStreak: 'Ngày liên tiếp',
    lockedLabel: 'Chưa mở',
    playAgain: '🔄 Chơi lại',
    moreGames: '🏠 Chọn trò khác',
    completeTitle: 'Giỏi quá!',
    completeSubOk: (ok, n) => `Bé trả lời đúng ngay lần đầu ${ok}/${n} câu!`,
    completeSubDone: 'Bé hoàn thành xuất sắc rồi!',
    newStickerTitle: '🎁 Bé vừa mở khóa Sticker mới!',
    toastSticker: (e, name) => `🎁 Mở khóa Sticker: ${e} ${name}`,
    tryAgainPrimary: 'Thử lại nhé!',
    tryAgainSpell: 'Thử chữ khác nhé!',
    gateTitle: '🔒 Cổng phụ huynh',
    gateDesc: 'Vui lòng trả lời phép tính dành cho người lớn để tiếp tục:',
    gateWrong: 'Chưa đúng, ba mẹ thử lại nhé!',
    dashTitle: '👨‍👩‍👧 Góc phụ huynh',
    tabProfiles: '👶 Hồ sơ',
    tabTimer: '⏱️ Hẹn giờ',
    tabSettings: '⚙️ Cài đặt',
    activeTag: 'Đang chọn',
    gamesShort: 'ván',
    namePlaceholder: 'Tên bé (vd: Bông)...',
    addKid: '+ Thêm bé',
    maxProfiles: 'Đã đạt tối đa 4 hồ sơ bé.',
    progressOf: (name) => `📊 Tiến độ của ${name}`,
    statDone: 'Ván hoàn thành',
    statAcc: 'Đúng lần đầu',
    statTime: 'Thời gian học',
    noStatsYet: 'Bé chơi xong ván đầu tiên sẽ hiện thống kê kỹ năng tại đây.',
    resetBtn: 'Đặt lại sao & tiến trình của bé này',
    resetConfirm: 'Nhấn lần nữa để xác nhận xóa tiến trình',
    delConfirm: 'Xóa?',
    timerDesc: 'Bộ đếm chỉ tính <strong>thời gian bé đang mở ứng dụng</strong> (tự tạm dừng khi tắt màn hình). Thay đổi hẹn giờ không làm mất ván bé đang chơi.',
    timerRemainLabel: 'Thời gian chơi còn lại',
    unlimited: 'Không giới hạn',
    minutes: (m) => `${m} phút`,
    fmtRemain: (m, s) => `${m} phút ${String(s).padStart(2, '0')} giây`,
    unlockNow: 'Mở khóa tiếp tục chơi (+10 phút)',
    setLanguage: 'Ngôn ngữ hiển thị & giọng đọc',
    setTts: '🗣️ Giọng đọc',
    setSfx: '🎵 Âm thanh hiệu ứng',
    setHaptics: '📳 Rung phản hồi (iPhone)',
    setRate: 'Tốc độ giọng đọc (tự chậm hơn với bé nhỏ)',
    rateAuto: 'Theo tuổi',
    rateSlow: 'Rất chậm',
    rateNormal: 'Vừa',
    setTheme: 'Giao diện Sáng / Tối',
    themeAuto: 'Tự động',
    themeLight: 'Sáng',
    themeDark: 'Tối',
    shareBtn: '📤 Chia sẻ link cho phụ huynh khác',
    shareCopied: '✅ Đã sao chép link để dán vào Zalo / Messenger!',
    privacySummary: '🛡️ Chính sách quyền riêng tư (Việt / English)',
    footerMeta: 'Phiên bản 2.0.0 · 100% Ngoại tuyến · Không quảng cáo',
    timeUpTitle: '🌙 Hết giờ chơi rồi!',
    timeUpDesc: 'Bé nghỉ mắt và uống nước nhé. Hẹn gặp lại bé sau!',
    timeUpUnlock: '🔒 Phụ huynh mở khóa',
    picnicBasket: 'Giỏ picnic',
    memoryHint: (matched, total) => `Lật 2 thẻ giống nhau nhé! (${matched}/${total})`,
    memoryWin: (pairs, moves) => `Bé tìm đủ ${pairs} cặp chỉ trong ${moves} lượt lật!`,
    spellWin: (n) => `Bé đã ghép đúng ${n} từ tiếng Anh!`
  },
  en: {
    chooseLang: 'Choose Language',
    langChanged: '🇺🇸 Switched to English',
    homeAria: 'Home',
    profileAria: 'Child profile',
    stickersAria: 'Sticker Book and Stars',
    parentAria: 'Parent Dashboard',
    muteAria: 'Toggle sound',
    speedAria: 'Adjust reading and auto-play speed',
    speedTitle: 'Custom Speed',
    speedVoiceLabel: '🗣️ Voice Reading Speed',
    speedAutoDelayLabel: '▶️ Auto-Play Card Pace',
    speedPresetAuto: '✨ By Age',
    speedTestBtn: '🔊 Preview This Speed',
    speedSeconds: (s) => `${s}s`,
    speedToast: (lbl) => `⚡ Speed: ${lbl}`,
    closeAria: 'Close',
    backTopicsAria: 'Back to topics',
    muteOn: '🔊 Sound & voice turned on',
    muteOff: '🔇 Sound muted',
    agePromptEn: 'Hello',
    agePromptSub: 'Pick an age group to start playing!',
    parentHint: 'Parents: tap the ⚙️ icon above for profiles, play timer & settings',
    pickGameSub: 'Choose a fun game to play!',
    changeAge: '🔄 Change Age',
    stickerBookBtn: '🏅 Sticker Book',
    backToPlay: '🏠 Back to Games',
    stickerTitle: 'Sticker Book!',
    stickerOf: (name, open, total) => `${name}’s Stickers (${open}/${total})`,
    statStars: 'Stars',
    statGames: 'Games Played',
    statStreak: 'Day Streak',
    lockedLabel: 'Locked',
    playAgain: '🔄 Play Again',
    moreGames: '🏠 More Games',
    completeTitle: 'Awesome Job!',
    completeSubOk: (ok, n) => `You got ${ok}/${n} right on the first try!`,
    completeSubDone: 'You completed every round!',
    newStickerTitle: '🎁 New Sticker Unlocked!',
    toastSticker: (e, name) => `🎁 Unlocked Sticker: ${e} ${name}`,
    tryAgainPrimary: 'Try again!',
    tryAgainSpell: 'Try another letter!',
    gateTitle: '🔒 Parent Gate',
    gateDesc: 'Please solve this adult math question to continue:',
    gateWrong: 'Not quite right, please try again!',
    dashTitle: '👨‍👩‍👧 Parent Dashboard',
    tabProfiles: '👶 Profiles',
    tabTimer: '⏱️ Timer',
    tabSettings: '⚙️ Settings',
    activeTag: 'Active',
    gamesShort: 'games',
    namePlaceholder: 'New child name (e.g. Lily)...',
    addKid: '+ Add',
    maxProfiles: 'Maximum 4 child profiles reached.',
    progressOf: (name) => `📊 ${name}’s Progress`,
    statDone: 'Completed',
    statAcc: '1st-Try Acc.',
    statTime: 'Play Time',
    noStatsYet: 'Complete a game to see skill progress here.',
    resetBtn: 'Reset stars & progress for this child',
    resetConfirm: 'Tap again to confirm reset',
    delConfirm: 'Delete?',
    timerDesc: 'Counts <strong>active screen time only</strong> (pauses when screen locks). Changing the timer won’t interrupt the current game.',
    timerRemainLabel: 'Play time remaining',
    unlimited: 'Unlimited',
    minutes: (m) => `${m} min`,
    fmtRemain: (m, s) => `${m}m ${String(s).padStart(2, '0')}s`,
    unlockNow: 'Unlock & continue (+10 min)',
    setLanguage: 'App Language & Voice',
    setTts: '🗣️ Voice Reading (TTS)',
    setSfx: '🎵 Sound Effects',
    setHaptics: '📳 Haptic Feedback (iPhone)',
    setRate: 'Voice Speed (auto-slower for toddlers)',
    rateAuto: 'By Age',
    rateSlow: 'Very Slow',
    rateNormal: 'Normal',
    setTheme: 'Appearance (Light / Dark)',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    shareBtn: '📤 Share app link with parents',
    shareCopied: '✅ Link copied! Paste it to share with friends.',
    privacySummary: '🛡️ Privacy Policy (Vietnamese / English)',
    footerMeta: 'Version 2.0.0 · 100% Offline · Ad-Free',
    timeUpTitle: '🌙 Time’s Up!',
    timeUpDesc: 'Time to rest your eyes! See you next time!',
    timeUpUnlock: '🔒 Parent Unlock',
    picnicBasket: 'Picnic Basket',
    memoryHint: (matched, total) => `Flip 2 matching cards! (${matched}/${total})`,
    memoryWin: (pairs, moves) => `You matched all ${pairs} pairs in ${moves} flips!`,
    spellWin: (n) => `You spelled all ${n} words right!`
  }
};

export function t() {
  return getLang() === 'en' ? UI.en : UI.vi;
}
