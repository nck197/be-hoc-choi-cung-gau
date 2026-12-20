// Trích xuất ~230 câu thoại trọng tâm nhất để sinh gói giọng đọc MP3 chất lượng cao (nhanh, gọn ~1.5 MB)
// Bao phủ 100%: 29 chữ cái Tiếng Việt, 16 bài ghép vần, 14 bài dấu thanh, 26 chữ cái Anh ngữ âm & toàn bộ lời khen/hướng dẫn
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { LETTERS, COLORS, SHAPES, CHEERS } from '../src/data/content.js';
import { VI_LETTERS, VI_SYLLABLES, VI_TONES } from '../src/data/vietnamese.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const phrases = new Map();

function normalizeKey(lang, text) {
  return `${lang}|${String(text).trim().toLowerCase().replace(/[!.,]+$/g, '')}`;
}

function add(lang, text) {
  if (!text) return;
  const clean = String(text).trim();
  if (!clean) return;
  const key = normalizeKey(lang, clean);
  if (!phrases.has(key)) {
    phrases.set(key, { lang, text: clean, key });
  }
}

function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

// 1. 100% 29 chữ cái Tiếng Việt (đọc mẫu + gọi tên + câu hỏi tìm chữ)
for (const x of VI_LETTERS) {
  add('vi', x.read);
  add('vi', x.call);
  add('vi', `${x.call} đâu nhỉ?`);
}

// 2. 100% 16 bài tập ghép vần & đánh vần chuẩn tiểu học
for (const x of VI_SYLLABLES) {
  add('vi', `Ghép vần từ ${x.full} nhé!`);
  add('vi', x.spell);
}

// 3. 100% 14 bài luyện 6 thanh điệu Tiếng Việt
for (const x of VI_TONES) {
  add('vi', `Từ nào viết đúng: ${x.full}?`);
  add('vi', `${cap(x.full)}, ${x.toneName}!`);
}

// 4. 100% 26 chữ cái tiếng Anh & vần ngữ âm (AnaNeural)
for (const x of LETTERS) {
  add('en', `${x.c}!`);
  add('en', x.fx);
}

// 5. Màu sắc & Hình dạng cơ bản
for (const c of COLORS) {
  add('en', `${c.en}!`);
  add('vi', `màu ${c.vi}`);
  add('vi', `Màu ${c.vi} đâu nhỉ?`);
}
for (const s of SHAPES) {
  add('en', `${s.en}!`);
  add('vi', s.vi);
  add('vi', `${s.vi} đâu nhỉ?`);
}

// 6. Toàn bộ lời khen & lời hướng dẫn cốt lõi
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
console.log(`Exported ${list.length} flagship phrases (${list.filter((x) => x.lang === 'vi').length} VI, ${list.filter((x) => x.lang === 'en').length} EN).`);
