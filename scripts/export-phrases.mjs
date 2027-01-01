// Trích xuất trọn vẹn câu thoại cho lứa tuổi chưa biết chữ (2–6 tuổi) và các trò chơi cốt lõi
// Đảm bảo 100% câu hỏi, đáp án, lời khen và từ vựng của bé nhỏ đều có giọng thu sẵn MP3 chậm rãi, đồng nhất
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { LETTERS, PICNIC_ITEMS, VOCAB_BASIC, VOCAB_HARD, COLORS, SHAPES, MEMORY_POOL, CHEERS } from '../src/data/content.js';
import { STICKERS } from '../src/data/stickers.js';
import { VI_LETTERS, VI_SYLLABLES, VI_TONES } from '../src/data/vietnamese.js';
import { ANIMALS } from '../src/data/animals.js';
import { TOPIC_DECKS } from '../src/data/topics.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const phrases = new Map();

function normalizeKey(lang, text) {
  return `${lang}|${String(text).trim().toLowerCase().replace(/[!.,]+$/g, '')}`;
}

function add(lang, text, expressive = false) {
  if (!text) return;
  const clean = String(text).trim();
  if (!clean) return;
  const key = normalizeKey(lang, clean);
  if (!phrases.has(key)) {
    phrases.set(key, { lang, text: clean, key, expressive });
  }
}

function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

// 0. 100% 12 con vật & tiếng kêu vui tươi dành cho bé 1–2 tuổi (gắn cờ expressive để thu giọng ấm áp, vui hơn)
for (const a of ANIMALS) {
  add('vi', a.exploreVi, true);
  add('vi', a.findVi, true);
  add('vi', a.whoVi, true);
  add('en', a.exploreEn, true);
  add('en', a.findEn, true);
  add('en', a.whoEn, true);
}

// 0b. 100% các chủ đề Đọc theo & Tìm hình mới (Hoa quả, Phương tiện, Loài hoa, Đồ dùng, Cơ thể bé, Gia đình, Chữ số, Màu sắc, Hình học)
const QUIZ_DECK_KEYS = new Set(['fruits', 'vehicles', 'flowers', 'items', 'body', 'family']);
for (const [deckKey, deck] of Object.entries(TOPIC_DECKS)) {
  for (const item of deck) {
    add('vi', item.vi);
    add('en', `${item.en}!`);
    if (QUIZ_DECK_KEYS.has(deckKey)) {
      add('vi', `${item.labelVi} ở đâu nhỉ?`);
      add('en', `Where is the ${item.en}?`);
    }
  }
}

// 1. 100% 29 chữ cái Tiếng Việt
for (const x of VI_LETTERS) {
  add('vi', x.read);
  add('vi', x.call);
  add('vi', `${x.call} đâu nhỉ?`);
}

// 2. 100% 16 bài tập ghép vần & đánh vần
for (const x of VI_SYLLABLES) {
  add('vi', `Ghép vần từ ${x.full} nhé!`);
  add('vi', x.spell);
}

// 3. 100% 14 bài luyện 6 thanh điệu Tiếng Việt
for (const x of VI_TONES) {
  add('vi', `Từ nào viết đúng: ${x.full}?`);
  add('vi', `${cap(x.full)}, ${x.toneName}.`);
}

// 4. 100% 26 chữ cái tiếng Anh (A-Z) + nghĩa tiếng Việt tương ứng (chữ cái ABC luôn đọc chuẩn giọng Anh)
add('en', 'Where is the letter');
add('vi', 'Tìm chữ cái tiếng Anh này nhé!');
for (const x of LETTERS) {
  add('en', `${x.c}!`);
  add('en', x.fx);
  add('en', `${x.en}!`);
  add('vi', x.vi);
}

// 5. 100% Gấu đi picnic (8 món)
for (const x of PICNIC_ITEMS) {
  add('en', `Where is the ${x.en}?`);
  add('en', `${x.en}!`);
  add('vi', `${x.vi} đâu nhỉ?`);
  add('vi', x.vi);
}

// 6. 100% Màu sắc (8 màu)
for (const c of COLORS) {
  add('en', `Where is the ${c.en} one?`);
  add('en', `${c.en}!`);
  add('vi', `Màu ${c.vi} đâu nhỉ?`);
  add('vi', `màu ${c.vi}`);
}

// 7. 100% Hình dạng (6 hình)
for (const s of SHAPES) {
  add('en', `Where is the ${s.en}?`);
  add('en', `${s.en}!`);
  add('vi', `${s.vi} đâu nhỉ?`);
  add('vi', s.vi);
}

// 8. 100% Đếm số 1–10
for (let n = 1; n <= 10; n++) {
  add('en', `${n}!`);
  add('vi', `có ${n}`);
}

// 9. 100% Thẻ trí nhớ (12 thẻ)
for (const m of MEMORY_POOL) {
  add('en', `${m.en}!`);
  add('vi', m.vi);
}

// 9b. 100% Từ vựng cơ bản (dùng cho Ghép chữ, Đây là gì?, Nghĩa của từ)
for (const w of VOCAB_BASIC) {
  add('en', `${w.en}!`);
  add('vi', w.vi);
}

// 9c. 100% Từ vựng nâng cao (9–11 tuổi)
for (const w of VOCAB_HARD) {
  add('en', `${w.en}!`);
  add('vi', w.vi);
}

// 9d. 100% 24 Sticker & luật mở khóa trong Sổ Sticker
for (const s of STICKERS) {
  add('en', `${s.en}!`);
  add('vi', s.vi);
  add('en', s.ruleEn);
  add('vi', s.rule);
}

// 9e. 100% bộ số (0–999 ghép linh hoạt) & phép toán (+, −, ×, ÷) cho Toán cộng trừ, Toán vui, Toán nhanh & Quy luật số
[
  'không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười',
  'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín',
  'hai mươi', 'ba mươi', 'bốn mươi', 'năm mươi', 'sáu mươi', 'bảy mươi', 'tám mươi', 'chín mươi',
  'một trăm', 'trăm', 'lẻ', 'mốt', 'lăm',
  'cộng', 'trừ', 'nhân', 'chia', 'bằng mấy?', 'mở ngoặc', 'đóng ngoặc'
].forEach((s) => add('vi', s));

[
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
  'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'hundred', 'one hundred',
  'What is', 'plus', 'minus', 'times', 'divided by'
].forEach((s) => add('en', s));

// 10. Toàn bộ lời khen & lời hướng dẫn cốt lõi
for (const [en, vi] of CHEERS) {
  add('en', en);
  add('vi', vi);
}

[
  'Bé giỏi quá!',
  'Thử lại nhé!',
  'Xin chào bé yêu! Cùng học chơi nào!',
  'Chọn trò chơi bé thích nào!',
  'Có mấy cái nhỉ? Bé đếm nào!',
  'Lật 2 thẻ giống nhau nhé!',
  'Ghép chữ thành từ nhé!',
  'Đây là gì nhỉ?',
  'Số tiếp theo là số nào?'
].forEach((s) => add('vi', s));

[
  'Yay! You did it!',
  'Try again!',
  'Hello! Let’s play together!',
  'Pick a fun game!',
  'How many? Let’s count!',
  'Match the pairs!',
  'Spell the word!',
  'What is this?',
  'What comes next?'
].forEach((s) => add('en', s));

const list = Array.from(phrases.values());
fs.writeFileSync(path.join(__dirname, 'phrases.json'), JSON.stringify(list, null, 2), 'utf8');
console.log(`Exported ${list.length} complete kid-friendly phrases (${list.filter((x) => x.lang === 'vi').length} VI, ${list.filter((x) => x.lang === 'en').length} EN).`);
