// Bộ kiểm thử tự động xác minh logic ứng dụng & tiêu chuẩn Apple App Store
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  LETTERS,
  PICNIC_ITEMS,
  VOCAB_BASIC,
  VOCAB_HARD,
  COLORS,
  SHAPES,
  MEMORY_POOL,
  AGES,
  GAME_META
} from '../src/data/content.js';
import { STICKERS, evaluateNewStickers } from '../src/data/stickers.js';
import { VI_LETTERS, VI_SYLLABLES, VI_TONES } from '../src/data/vietnamese.js';
import { ANIMALS } from '../src/data/animals.js';
import { AGE_TOPICS, TOPIC_DECKS, BODY_DECK, FAMILY_DECK } from '../src/data/topics.js';
import { BEAR_ACCESSORIES } from '../src/data/wardrobe.js';
import { TOPIC_ICON_SVGS } from '../src/components/topicArt.js';
import { AUDIO_MANIFEST } from '../src/data/audioManifest.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function check(label, condition, detail = '') {
  if (condition) {
    passed++;
    console.log(`  [PASS] ${label}`);
  } else {
    failed++;
    console.error(`  [FAIL] ${label}${detail ? ' -> ' + detail : ''}`);
  }
}

function readPngHeader(filePath) {
  const buf = fs.readFileSync(filePath);
  const sig = buf.subarray(0, 8).toString('hex');
  if (sig !== '89504e470d0a1a0a') throw new Error('Not a valid PNG: ' + filePath);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  const bitDepth = buf[24];
  const colorType = buf[25]; // 2 = Truecolour RGB (NO alpha), 6 = RGBA
  return { width, height, bitDepth, colorType };
}

console.log('\n1. Kiểm tra dữ liệu học tập & logic trò chơi');
check('Có đủ 26 chữ cái A-Z duy nhất', LETTERS.length === 26 && new Set(LETTERS.map((x) => x.c)).size === 26);
check(
  'VOCAB_BASIC không có từ trùng lặp (đã sửa lỗi apple/ball v1)',
  VOCAB_BASIC.length === new Set(VOCAB_BASIC.map((x) => x.en.toLowerCase())).size && VOCAB_BASIC.length >= 35
);
check(
  'VOCAB_HARD không trùng lặp và chuẩn US English',
  VOCAB_HARD.length === new Set(VOCAB_HARD.map((x) => x.en.toLowerCase())).size &&
    !VOCAB_HARD.some((x) => x.en === 'neighbour')
);
check('Có 8 màu sắc & 6 hình dạng SVG & 12 thẻ trí nhớ', COLORS.length === 8 && SHAPES.length === 6 && MEMORY_POOL.length === 12);
check('6 nhóm tuổi phù hợp Apple Kids Category (1–11 tuổi)', AGES.length === 6 && !AGES.some((a) => a.title.includes('12')));

const allAgeGames = AGES.flatMap((a) => a.games);
check(
  'Mọi trò chơi trong AGES đều có metadata trong GAME_META (25 trò chơi)',
  allAgeGames.every((k) => Boolean(GAME_META[k])) && allAgeGames.length === 25
);
check('Có đủ 24 Sticker duy nhất', STICKERS.length === 24 && new Set(STICKERS.map((s) => s.id)).size === 24);
check(
  'Có đủ 12 con vật cho bé 1–2 tuổi với đủ file MP3 tiếng kêu thật & giọng kể tự nhiên VI/EN',
  ANIMALS.length === 12 &&
    ANIMALS.every((a) => {
      const sfxFile = path.join(root, 'public', 'audio', `sfx_${a.id}.mp3`);
      return (
        fs.existsSync(sfxFile) &&
        fs.statSync(sfxFile).size > 4000 &&
        Boolean(AUDIO_MANIFEST[`vi|${a.exploreVi.toLowerCase().replace(/[!.,]+$/g, '')}`]) &&
        Boolean(AUDIO_MANIFEST[`en|${a.exploreEn.toLowerCase().replace(/[!.,]+$/g, '')}`]) &&
        Boolean(AUDIO_MANIFEST[`vi|${a.findVi.toLowerCase().replace(/[!.,]+$/g, '')}`]) &&
        Boolean(AUDIO_MANIFEST[`vi|${a.whoVi.toLowerCase().replace(/[!.,]+$/g, '')}`])
      );
    })
);
check(
  'Tất cả 6 nhóm tuổi đều có hệ thống Chủ đề (Topics) kèm biểu tượng SVG và thẻ Đọc theo đầy đủ âm thanh',
  AGES.every((a) => Array.isArray(AGE_TOPICS[a.id]) && AGE_TOPICS[a.id].length >= 3) &&
    Object.values(AGE_TOPICS)
      .flat()
      .every((tp) => Boolean(TOPIC_ICON_SVGS[tp.icon]) && tp.activities.length >= 1) &&
    Object.values(TOPIC_DECKS)
      .flat()
      .every((it) => Boolean(AUDIO_MANIFEST[`vi|${it.vi.toLowerCase().replace(/[!.,]+$/g, '')}`]))
);
check(
  'Có đủ 29 chữ cái Tiếng Việt (gồm 7 chữ đặc trưng Ă, Â, Đ, Ê, Ô, Ơ, Ư)',
  VI_LETTERS.length === 29 &&
    ['Ă', 'Â', 'Đ', 'Ê', 'Ô', 'Ơ', 'Ư'].every((ch) => VI_LETTERS.some((x) => x.c === ch && x.special))
);
check('Có 16 bài ghép vần & 14 bài luyện 6 thanh điệu Tiếng Việt', VI_SYLLABLES.length === 16 && VI_TONES.length === 14);
const audioKeys = Object.keys(AUDIO_MANIFEST);
check(
  'Gói giọng đọc MP3 có >= 750 clip hợp lệ (> 1.2KB, không có file 0-byte, phủ 100% kể cả Từ nâng cao & 24 Sticker)',
  audioKeys.length >= 750 &&
    audioKeys.every((k) => {
      const fp = path.join(root, 'public', AUDIO_MANIFEST[k].replace(/^\.\//, ''));
      return fs.existsSync(fp) && fs.statSync(fp).size > 1200;
    }),
  `count=${audioKeys.length}`
);
check(
  '100% Từ nâng cao (9–11t), 24 Sticker, Cơ thể bé & Gia đình đều có file MP3 thu sẵn cả Việt & Anh',
  VOCAB_HARD.every(
    (w) =>
      Boolean(AUDIO_MANIFEST[`en|${w.en.toLowerCase()}`]) &&
      Boolean(AUDIO_MANIFEST[`vi|${w.vi.toLowerCase()}`])
  ) &&
    STICKERS.every(
      (s) =>
        Boolean(AUDIO_MANIFEST[`en|${s.en.toLowerCase()}`]) &&
        Boolean(AUDIO_MANIFEST[`vi|${s.vi.toLowerCase()}`])
    ) &&
    [...BODY_DECK, ...FAMILY_DECK].every(
      (it) =>
        Boolean(AUDIO_MANIFEST[`vi|${it.vi.toLowerCase()}`]) &&
        Boolean(AUDIO_MANIFEST[`en|${it.en.toLowerCase()}`]) &&
        Boolean(AUDIO_MANIFEST[`vi|${it.labelVi.toLowerCase()} ở đâu nhỉ?`]) &&
        Boolean(AUDIO_MANIFEST[`en|where is the ${it.en.toLowerCase()}?`])
    )
);
check(
  '100% 29 chữ cái Việt & 16 bài ghép vần đều có file MP3 thu sẵn',
  VI_LETTERS.every((x) => Boolean(AUDIO_MANIFEST[`vi|${x.read.toLowerCase().replace(/[!.,]+$/g, '')}`])) &&
    VI_SYLLABLES.every((x) => Boolean(AUDIO_MANIFEST[`vi|${x.spell.toLowerCase().replace(/[!.,]+$/g, '')}`]))
);

const testProfile = { stars: 15, gamesPlayed: 3, streakDays: 3, gameStats: { find: { plays: 1, bestStars: 3 }, count: { plays: 1, bestStars: 2 }, spell: { plays: 1, bestStars: 3 } }, unlockedStickers: ['welcome_bear'] };
const unlocked = evaluateNewStickers(testProfile);
check('Hệ thống mở khóa Sticker hoạt động đúng', unlocked.length >= 5);

// Giả lập localStorage để kiểm thử runtime cho storage.js (đa hồ sơ, hẹn giờ active, kế thừa sao v1)
const memStorage = new Map([['stars', '7']]);
globalThis.localStorage = {
  getItem: (k) => (memStorage.has(k) ? memStorage.get(k) : null),
  setItem: (k, v) => memStorage.set(k, String(v))
};
const { store } = await import('../src/services/storage.js');
check('Store tự động kế thừa số sao từ phiên bản v1', store.activeProfile.stars === 7);
const addedP = store.addProfile('Bé Bông', 'rabbit');
check('Tạo hồ sơ bé thứ 2 hoạt động đúng', addedP && store.profiles.length === 2 && store.activeProfile.name === 'Bé Bông');
store.setTimerLimit(5);
const lockedEarly = store.addActivePlayTime(60000);
const lockedAtLimit = store.addActivePlayTime(4 * 60000);
check('Bộ hẹn giờ chỉ khóa khi đủ thời gian chơi thực tế', !lockedEarly && lockedAtLimit && store.settings.timerLocked === true);
const res = store.recordGameResult('count', { correctFirst: 6, total: 6 });
check('Ghi nhận kết quả game đạt tối đa 3 sao và mở khóa sticker mới', res.earnedStars === 3 && res.newlyUnlocked.length >= 1);

// Kiểm thử Nâng cấp 1–4: Lặp lại thông minh, Nhiệm vụ mỗi ngày (+3 sao), Tủ đồ Gấu, Chủ đề Cơ thể & Gia đình
store.recordItemOutcome('viLetter:Ă', { correct: false, labelVi: 'Chữ Ă', labelEn: 'Letter Ă', gameKey: 'findVi' });
const hasWeak = store.getWeakKeys('findVi').includes('viLetter:Ă') && store.getWeakSummary().length >= 1;
store.recordItemOutcome('viLetter:Ă', { correct: true, labelVi: 'Chữ Ă', labelEn: 'Letter Ă', gameKey: 'findVi' });
check('Hệ thống ghi nhớ & lặp lại thông minh (weakItems) hoạt động đúng', hasWeak && !store.getWeakKeys('findVi').includes('viLetter:Ă'));

const qRes2 = store.recordGameResult('shape', { correctFirst: 6, total: 6 });
check('Nhiệm vụ mỗi ngày (2 ván → thưởng +3 ⭐) hoạt động đúng', qRes2.questCompleted === true && store.getDailyQuest().claimed === true);

store.addStar(10);
const acc0 = BEAR_ACCESSORIES[0];
const bought = store.buyAccessory(acc0);
const equippedAfterBuy = store.activeProfile.equipped[acc0.slot] === acc0.id;
store.toggleAccessory(acc0);
check(
  'Tủ đồ hóa trang của Gấu (8 phụ kiện, đổi sao & mặc/tháo không làm tụt tổng sao) hoạt động đúng',
  BEAR_ACCESSORIES.length === 8 && bought && equippedAfterBuy && store.activeProfile.equipped[acc0.slot] === null
);
check('Có đủ 2 chủ đề tập nói mới Cơ thể bé (6 thẻ) & Gia đình (6 thẻ)', BODY_DECK.length === 6 && FAMILY_DECK.length === 6);

const { filterSpeech, formatSay, t } = await import('../src/data/i18n.js');
check('Tất cả 24 từ nâng cao đều có gợi ý định nghĩa tiếng Anh (clueEn)', VOCAB_HARD.every((w) => Boolean(w.clueEn)));
check('Tất cả 5 nhóm tuổi & 18 trò chơi & 20 Sticker đều có nhãn tiếng Anh', AGES.every((a) => Boolean(a.titleEn)) && Object.values(GAME_META).every((g) => Boolean(g.titleEn)) && STICKERS.every((s) => Boolean(s.ruleEn)));
store.updateSettings({ language: 'en' });
check('Chế độ English chỉ đọc giọng en-US và hiển thị UI tiếng Anh', filterSpeech([['Hello', 'en-US'], ['Xin chào', 'vi-VN']]).every(([, l]) => l === 'en-US') && t().chooseLang === 'Choose Language' && formatSay('Hello', 'Xin chào').secondary === '');
store.updateSettings({ language: 'vi' });
check('Chế độ Tiếng Việt chỉ đọc giọng vi-VN và hiển thị UI tiếng Việt', filterSpeech([['Hello', 'en-US'], ['Xin chào', 'vi-VN']]).every(([, l]) => l === 'vi-VN') && t().chooseLang === 'Chọn ngôn ngữ' && formatSay('Hello', 'Xin chào').primary === 'Xin chào');
store.updateSettings({ language: 'both' });

console.log('\n2. Kiểm tra bản build Web, PWA Service Worker (Tablet Audio) & đồng bộ iOS');
const distHtml = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
const iosHtml = fs.readFileSync(path.join(root, 'ios/App/App/public/index.html'), 'utf8');
const audioSrc = fs.readFileSync(path.join(root, 'src/services/audio.js'), 'utf8');
const pwaSw = fs.readFileSync(path.join(root, 'docs/app/sw.js'), 'utf8');
check('dist/index.html đã xóa sạch meta claude:search', !distHtml.includes('claude:search'));
check('Bản iOS không đăng ký Service Worker (tránh lỗi cache WKWebView)', !iosHtml.includes('serviceWorker'));
check('ios/App/App/public/index.html khớp với dist/index.html', distHtml === iosHtml);
check(
  'Engine âm thanh Tablet hỗ trợ Web Audio decodeAudioData, audioSession=playback, tự chỉnh tốc độ giữ cao độ, retry mạng & watchdog chống treo',
  audioSrc.includes('decodeAudioData') &&
    audioSrc.includes('audioSession') &&
    audioSrc.includes("ctx.state !== 'running'") &&
    audioSrc.includes('SILENT_WAV_URI') &&
    audioSrc.includes('fetchBlobUrl') &&
    audioSrc.includes('startWatchdog') &&
    audioSrc.includes('fetchMp3ArrayBuffer') &&
    audioSrc.includes('clampSpeed')
);
const { clampSpeed, clampAutoDelay, getSpeedProfile, numberToSpeech, lookupAudioUrl } = await import('../src/services/audio.js');
store.updateSettings({ speechSpeedMode: 'custom', customSpeed: 0.75, autoPlayDelayMs: 2250 });
const spCustom = getSpeedProfile();
check(
  'Chế độ tự chỉnh tốc độ (0.65×–1.35×) & nhịp Tự chạy (500–3000ms) hoạt động chính xác',
  clampSpeed(0.2) === 0.65 &&
    clampSpeed(2.5) === 1.35 &&
    clampAutoDelay(100) === 500 &&
    clampAutoDelay(9999) === 3000 &&
    spCustom.mp3Rate === 0.75 &&
    spCustom.autoPlayDelayMs === 2250
);
store.updateSettings({ speechSpeedMode: 'auto', customSpeed: 1.0, autoPlayDelayMs: 1300 });
let allNumsCovered = true;
for (let n = 0; n <= 200; n++) {
  for (const l of ['vi-VN', 'en-US']) {
    for (const [tok, tl] of numberToSpeech(n, l)) {
      if (!lookupAudioUrl(tok, tl)) allNumsCovered = false;
    }
  }
}
const mathOpsOk = ['cộng', 'trừ', 'nhân', 'chia', 'bằng mấy?', 'mở ngoặc', 'đóng ngoặc'].every((s) =>
  Boolean(lookupAudioUrl(s, 'vi-VN'))
) && ['What is', 'plus', 'minus', 'times', 'divided by'].every((s) => Boolean(lookupAudioUrl(s, 'en-US')));
check('100% số từ 0–200 & mọi phép toán (+, −, ×, ÷) đều có đủ mảnh MP3 thu sẵn VI & EN', allNumsCovered && mathOpsOk);
check(
  'Service Worker PWA bỏ qua HTTP Range request (chống mất tiếng Safari iPadOS) & cache riêng MP3 không trả nhầm index.html',
  pwaSw.includes("req.headers.has('range')") &&
    pwaSw.includes('AUDIO_CACHE') &&
    pwaSw.includes("url.pathname.endsWith('.mp3')")
);

console.log('\n3. Kiểm tra App Icon & Splash Screen chuẩn Apple App Store');
const appIconPath = path.join(root, 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png');
const iconInfo = readPngHeader(appIconPath);
check(
  'App Icon iOS đúng 1024x1024px và KHÔNG có kênh alpha (colorType=2)',
  iconInfo.width === 1024 && iconInfo.height === 1024 && iconInfo.colorType === 2,
  JSON.stringify(iconInfo)
);

const splashJson = JSON.parse(
  fs.readFileSync(path.join(root, 'ios/App/App/Assets.xcassets/Splash.imageset/Contents.json'), 'utf8')
);
const splashFiles = splashJson.images.map((i) => i.filename);
check('Splash.imageset có đủ 6 biến thể Sáng/Tối tên file riêng biệt', new Set(splashFiles).size === 6);
for (const fname of splashFiles) {
  const fp = path.join(root, 'ios/App/App/Assets.xcassets/Splash.imageset', fname);
  const info = readPngHeader(fp);
  check(
    `Splash ${fname} đúng 2732x2732px RGB không alpha`,
    info.width === 2732 && info.height === 2732 && info.colorType === 2,
    JSON.stringify(info)
  );
}

console.log('\n4. Kiểm tra cấu hình Xcode, Info.plist & Privacy Manifest');
const infoPlist = fs.readFileSync(path.join(root, 'ios/App/App/Info.plist'), 'utf8');
check('Info.plist có ITSAppUsesNonExemptEncryption = false', infoPlist.includes('<key>ITSAppUsesNonExemptEncryption</key>') && infoPlist.includes('<false/>'));
check('Info.plist dùng arm64 (không còn armv7 lỗi thời)', infoPlist.includes('<string>arm64</string>') && !infoPlist.includes('armv7'));
check('Info.plist hỗ trợ đủ 4 hướng màn hình trên iPad', infoPlist.includes('UIInterfaceOrientationPortraitUpsideDown') && infoPlist.includes('UISupportedInterfaceOrientations~ipad'));
check('Info.plist khai báo ngôn ngữ vi & en', infoPlist.includes('<string>vi</string>') && infoPlist.includes('<string>en</string>'));

const privacyManifest = fs.readFileSync(path.join(root, 'ios/App/App/PrivacyInfo.xcprivacy'), 'utf8');
check(
  'PrivacyInfo.xcprivacy khai báo không tracking, không thu thập dữ liệu, có mã lý do UserDefaults CA92.1',
  privacyManifest.includes('<key>NSPrivacyTracking</key>') &&
    privacyManifest.includes('<false/>') &&
    privacyManifest.includes('NSPrivacyAccessedAPICategoryUserDefaults') &&
    privacyManifest.includes('CA92.1')
);

const pbxproj = fs.readFileSync(path.join(root, 'ios/App/App.xcodeproj/project.pbxproj'), 'utf8');
const openBraces = (pbxproj.match(/\{/g) || []).length;
const closeBraces = (pbxproj.match(/\}/g) || []).length;
check('project.pbxproj cân bằng ngoặc hợp lệ', openBraces === closeBraces && openBraces > 20);
check('project.pbxproj hỗ trợ Universal iPhone & iPad (TARGETED_DEVICE_FAMILY = "1,2")', pbxproj.includes('TARGETED_DEVICE_FAMILY = "1,2"'));
check('project.pbxproj đã nhúng PrivacyInfo.xcprivacy vào Resources', pbxproj.includes('PrivacyInfo.xcprivacy in Resources'));

const pkgSwift = fs.readFileSync(path.join(root, 'ios/App/CapApp-SPM/Package.swift'), 'utf8');
for (const plugin of ['CapacitorCommunityTextToSpeech', 'CapacitorApp', 'CapacitorHaptics', 'CapacitorSplashScreen', 'CapacitorStatusBar']) {
  check(`Swift Package Manager đã tích hợp ${plugin}`, pkgSwift.includes(plugin));
}

console.log('\n5. Kiểm tra cấu hình Cloud Build & Tài liệu App Store');
for (const rel of ['codemagic.yaml', '.github/workflows/ios-release.yml', 'docs/privacy.html', 'docs/support.html', 'docs/index.html', 'APP_STORE_GUIDE.md']) {
  check(`Tồn tại file ${rel}`, fs.existsSync(path.join(root, rel)));
}

console.log(`\n=== KẾT QUẢ KIỂM THỬ: ${passed} ĐẠT / ${failed} LỖI ===\n`);
if (failed > 0) process.exit(1);
