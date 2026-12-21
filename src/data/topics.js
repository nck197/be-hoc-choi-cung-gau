// Hệ thống Chủ Đề (Topics) thiết kế riêng cho từng độ tuổi (1–11 tuổi)
// Mỗi chủ đề gồm thẻ màu sắc trực quan + chế độ "Đọc theo" (Flashcard) & "Chơi ngay" (Trắc nghiệm)

import { ITEM_ART_SVGS, renderNumberSvg } from '../components/topicArt.js';
import { COLORS, SHAPES } from './content.js';

// === DỮ LIỆU THẺ ĐỌC THEO THEO TỪNG CHỦ ĐỀ ===

export const FRUITS_DECK = [
  { id: 'apple', bg: '#fee2e2', vi: 'quả táo', en: 'apple', labelVi: 'Quả táo', labelEn: 'Apple', art: ITEM_ART_SVGS.apple },
  { id: 'banana', bg: '#fef9c3', vi: 'quả chuối', en: 'banana', labelVi: 'Quả chuối', labelEn: 'Banana', art: ITEM_ART_SVGS.banana },
  { id: 'orange', bg: '#ffedd5', vi: 'quả cam', en: 'orange', labelVi: 'Quả cam', labelEn: 'Orange', art: ITEM_ART_SVGS.orange },
  { id: 'grapes', bg: '#f3e8ff', vi: 'chùm nho', en: 'grapes', labelVi: 'Chùm nho', labelEn: 'Grapes', art: ITEM_ART_SVGS.grapes },
  { id: 'strawberry', bg: '#ffe4e6', vi: 'quả dâu tây', en: 'strawberry', labelVi: 'Quả dâu tây', labelEn: 'Strawberry', art: ITEM_ART_SVGS.strawberry },
  { id: 'watermelon', bg: '#dcfce7', vi: 'quả dưa hấu', en: 'watermelon', labelVi: 'Quả dưa hấu', labelEn: 'Watermelon', art: ITEM_ART_SVGS.watermelon },
  { id: 'pineapple', bg: '#fef3c7', vi: 'quả dứa', en: 'pineapple', labelVi: 'Quả dứa', labelEn: 'Pineapple', art: ITEM_ART_SVGS.pineapple },
  { id: 'mango', bg: '#fef08a', vi: 'quả xoài', en: 'mango', labelVi: 'Quả xoài', labelEn: 'Mango', art: ITEM_ART_SVGS.mango }
];

export const VEHICLES_DECK = [
  { id: 'car', bg: '#fee2e2', vi: 'xe ô tô', en: 'car', labelVi: 'Xe ô tô', labelEn: 'Car', art: ITEM_ART_SVGS.car },
  { id: 'bus', bg: '#fef9c3', vi: 'xe buýt', en: 'bus', labelVi: 'Xe buýt', labelEn: 'Bus', art: ITEM_ART_SVGS.bus },
  { id: 'train', bg: '#dbeafe', vi: 'tàu hỏa', en: 'train', labelVi: 'Tàu hỏa', labelEn: 'Train', art: ITEM_ART_SVGS.train },
  { id: 'plane', bg: '#e0f2fe', vi: 'máy bay', en: 'airplane', labelVi: 'Máy bay', labelEn: 'Airplane', art: ITEM_ART_SVGS.plane },
  { id: 'boat', bg: '#cffafe', vi: 'tàu thủy', en: 'boat', labelVi: 'Tàu thủy', labelEn: 'Boat', art: ITEM_ART_SVGS.boat },
  { id: 'bike', bg: '#d1fae5', vi: 'xe đạp', en: 'bicycle', labelVi: 'Xe đạp', labelEn: 'Bicycle', art: ITEM_ART_SVGS.bike }
];

export const FLOWERS_DECK = [
  { id: 'rose', bg: '#ffe4e6', vi: 'hoa hồng', en: 'rose', labelVi: 'Hoa hồng', labelEn: 'Rose', art: ITEM_ART_SVGS.rose },
  { id: 'sunflower', bg: '#fef9c3', vi: 'hoa hướng dương', en: 'sunflower', labelVi: 'Hoa hướng dương', labelEn: 'Sunflower', art: ITEM_ART_SVGS.sunflower },
  { id: 'lotus', bg: '#fce7f3', vi: 'hoa sen', en: 'lotus', labelVi: 'Hoa sen', labelEn: 'Lotus', art: ITEM_ART_SVGS.lotus },
  { id: 'apricot', bg: '#fef3c7', vi: 'hoa mai', en: 'apricot blossom', labelVi: 'Hoa mai', labelEn: 'Apricot Flower', art: ITEM_ART_SVGS.apricot },
  { id: 'daisy', bg: '#f1f5f9', vi: 'hoa cúc', en: 'daisy', labelVi: 'Hoa cúc', labelEn: 'Daisy', art: ITEM_ART_SVGS.daisy },
  { id: 'tulip', bg: '#f3e8ff', vi: 'hoa tulip', en: 'tulip', labelVi: 'Hoa tulip', labelEn: 'Tulip', art: ITEM_ART_SVGS.tulip }
];

export const ITEMS_DECK = [
  { id: 'backpack', bg: '#ede9fe', vi: 'cái ba lô', en: 'backpack', labelVi: 'Cái ba lô', labelEn: 'Backpack', art: ITEM_ART_SVGS.backpack },
  { id: 'cup', bg: '#e0f2fe', vi: 'cái cốc', en: 'cup', labelVi: 'Cái cốc', labelEn: 'Cup', art: ITEM_ART_SVGS.cup },
  { id: 'hat', bg: '#ffe4e6', vi: 'cái mũ', en: 'hat', labelVi: 'Cái mũ', labelEn: 'Hat', art: ITEM_ART_SVGS.hat },
  { id: 'ball', bg: '#f1f5f9', vi: 'quả bóng', en: 'ball', labelVi: 'Quả bóng', labelEn: 'Ball', art: ITEM_ART_SVGS.ball },
  { id: 'book', bg: '#dbeafe', vi: 'quyển sách', en: 'book', labelVi: 'Quyển sách', labelEn: 'Book', art: ITEM_ART_SVGS.book },
  { id: 'shoes', bg: '#ffedd5', vi: 'đôi giày', en: 'shoes', labelVi: 'Đôi giày', labelEn: 'Shoes', art: ITEM_ART_SVGS.shoes },
  { id: 'umbrella', bg: '#fce7f3', vi: 'cái ô', en: 'umbrella', labelVi: 'Cái ô', labelEn: 'Umbrella', art: ITEM_ART_SVGS.umbrella },
  { id: 'clock', bg: '#fef3c7', vi: 'đồng hồ', en: 'clock', labelVi: 'Đồng hồ', labelEn: 'Clock', art: ITEM_ART_SVGS.clock }
];

const NUM_VI = ['số không', 'số một', 'số hai', 'số ba', 'số bốn', 'số năm', 'số sáu', 'số bảy', 'số tám', 'số chín', 'số mười'];
const NUM_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const NUM_BGS = ['#fef9c3', '#fee2e2', '#dbeafe', '#dcfce7', '#f3e8ff', '#fce7f3', '#cffafe', '#ffedd5', '#d1fae5', '#e0e7ff', '#ffe4e6'];

export const NUMBERS_DECK = NUM_VI.map((vi, n) => ({
  id: `num_${n}`,
  bg: NUM_BGS[n],
  vi,
  en: NUM_EN[n],
  labelVi: `Số ${n}`,
  labelEn: `Number ${n}`,
  art: renderNumberSvg(n)
}));

export const COLORS_DECK = COLORS.map((c) => ({
  id: `col_${c.en}`,
  bg: `${c.hex}22`,
  vi: `màu ${c.vi}`,
  en: c.en,
  labelVi: `Màu ${c.vi}`,
  labelEn: c.en.charAt(0).toUpperCase() + c.en.slice(1),
  art: `<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="54" fill="${c.hex}" stroke="${c.stroke}" stroke-width="6"/><ellipse cx="62" cy="60" rx="14" ry="8" fill="#fff" opacity="0.35" transform="rotate(-25 62 60)"/></svg>`
}));

export const SHAPES_DECK = SHAPES.map((s) => ({
  id: `shp_${s.en}`,
  bg: '#eff6ff',
  vi: s.vi,
  en: s.en,
  labelVi: s.vi.charAt(0).toUpperCase() + s.vi.slice(1),
  labelEn: s.en.charAt(0).toUpperCase() + s.en.slice(1),
  art: s.svg.replace('class="shape-svg"', 'class="animal-svg"')
}));

export const BODY_DECK = [
  { id: 'eye', bg: '#e0f2fe', vi: 'đôi mắt', en: 'eyes', labelVi: 'Đôi mắt', labelEn: 'Eyes', art: ITEM_ART_SVGS.eye },
  { id: 'nose', bg: '#ffedd5', vi: 'cái mũi', en: 'nose', labelVi: 'Cái mũi', labelEn: 'Nose', art: ITEM_ART_SVGS.nose },
  { id: 'mouth', bg: '#ffe4e6', vi: 'cái miệng', en: 'mouth', labelVi: 'Cái miệng', labelEn: 'Mouth', art: ITEM_ART_SVGS.mouth },
  { id: 'ear', bg: '#fef3c7', vi: 'đôi tai', en: 'ears', labelVi: 'Đôi tai', labelEn: 'Ears', art: ITEM_ART_SVGS.ear },
  { id: 'hand', bg: '#fef9c3', vi: 'bàn tay', en: 'hand', labelVi: 'Bàn tay', labelEn: 'Hand', art: ITEM_ART_SVGS.hand },
  { id: 'foot', bg: '#dcfce7', vi: 'bàn chân', en: 'foot', labelVi: 'Bàn chân', labelEn: 'Foot', art: ITEM_ART_SVGS.foot }
];

export const FAMILY_DECK = [
  { id: 'grandpa', bg: '#f1f5f9', vi: 'ông nội', en: 'grandpa', labelVi: 'Ông', labelEn: 'Grandpa', art: ITEM_ART_SVGS.grandpa },
  { id: 'grandma', bg: '#f3e8ff', vi: 'bà nội', en: 'grandma', labelVi: 'Bà', labelEn: 'Grandma', art: ITEM_ART_SVGS.grandma },
  { id: 'dad', bg: '#dbeafe', vi: 'bố', en: 'dad', labelVi: 'Bố', labelEn: 'Dad', art: ITEM_ART_SVGS.dad },
  { id: 'mom', bg: '#fce7f3', vi: 'mẹ', en: 'mom', labelVi: 'Mẹ', labelEn: 'Mom', art: ITEM_ART_SVGS.mom },
  { id: 'brother', bg: '#d1fae5', vi: 'anh trai', en: 'brother', labelVi: 'Anh trai', labelEn: 'Brother', art: ITEM_ART_SVGS.brother },
  { id: 'baby', bg: '#e0f2fe', vi: 'em bé', en: 'baby', labelVi: 'Em bé', labelEn: 'Baby', art: ITEM_ART_SVGS.baby }
];

export const TOPIC_DECKS = {
  fruits: FRUITS_DECK,
  vehicles: VEHICLES_DECK,
  flowers: FLOWERS_DECK,
  items: ITEMS_DECK,
  body: BODY_DECK,
  family: FAMILY_DECK,
  numbers: NUMBERS_DECK,
  colors: COLORS_DECK,
  shapes: SHAPES_DECK
};

// === CHỦ ĐỀ THIẾT KẾ RIÊNG CHO TỪNG NHÓM TUỔI (0..5) ===
// Mỗi chủ đề mở ra màn hình Đọc theo / Chơi trực quan có thanh chuyển nhanh giữa các hoạt động trong cùng chủ đề

export const AGE_TOPICS = {
  // 1–2 tuổi: Thế giới quanh bé (Đọc theo + Tìm hình 2 đáp án khổng lồ)
  0: [
    {
      id: 't0_animals',
      titleVi: 'Động vật',
      titleEn: 'Animals',
      icon: 'animals',
      bg: '#ecfdf5',
      border: '#22c55e',
      pill: '#22c55e',
      activities: [
        { key: 'animalExplore', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'animalFind', labelVi: '🔎 Tìm con vật', labelEn: '🔎 Find' },
        { key: 'animalSound', labelVi: '🎵 Tiếng kêu', labelEn: '🎵 Sounds' }
      ]
    },
    {
      id: 't0_fruits',
      titleVi: 'Hoa quả',
      titleEn: 'Fruits',
      icon: 'fruits',
      bg: '#fff7ed',
      border: '#f97316',
      pill: '#f97316',
      activities: [
        { key: 'deck_fruits_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_fruits_quiz', labelVi: '🎮 Tìm quả', labelEn: '🎮 Find Fruit' }
      ]
    },
    {
      id: 't0_vehicles',
      titleVi: 'Phương tiện',
      titleEn: 'Vehicles',
      icon: 'vehicles',
      bg: '#f0f9ff',
      border: '#0ea5e9',
      pill: '#0ea5e9',
      activities: [
        { key: 'deck_vehicles_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_vehicles_quiz', labelVi: '🎮 Tìm xe', labelEn: '🎮 Find Vehicle' }
      ]
    },
    {
      id: 't0_colors',
      titleVi: 'Màu sắc',
      titleEn: 'Colors',
      icon: 'colors',
      bg: '#faf5ff',
      border: '#a855f7',
      pill: '#a855f7',
      activities: [
        { key: 'deck_colors_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'color', labelVi: '🎮 Tìm màu', labelEn: '🎮 Find Color' }
      ]
    },
    {
      id: 't0_flowers',
      titleVi: 'Loài hoa',
      titleEn: 'Flowers',
      icon: 'flowers',
      bg: '#fdf2f8',
      border: '#ec4899',
      pill: '#ec4899',
      activities: [
        { key: 'deck_flowers_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_flowers_quiz', labelVi: '🎮 Tìm hoa', labelEn: '🎮 Find Flower' }
      ]
    },
    {
      id: 't0_items',
      titleVi: 'Đồ dùng',
      titleEn: 'Everyday Items',
      icon: 'items',
      bg: '#f5f3ff',
      border: '#7c3aed',
      pill: '#7c3aed',
      activities: [
        { key: 'deck_items_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_items_quiz', labelVi: '🎮 Tìm đồ vật', labelEn: '🎮 Find Item' }
      ]
    },
    {
      id: 't0_body',
      titleVi: 'Cơ thể bé',
      titleEn: 'My Body',
      icon: 'body',
      bg: '#fefce8',
      border: '#eab308',
      pill: '#eab308',
      activities: [
        { key: 'deck_body_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_body_quiz', labelVi: '🎮 Tìm bộ phận', labelEn: '🎮 Find Part' }
      ]
    },
    {
      id: 't0_family',
      titleVi: 'Gia đình',
      titleEn: 'My Family',
      icon: 'family',
      bg: '#fff1f2',
      border: '#f43f5e',
      pill: '#f43f5e',
      activities: [
        { key: 'deck_family_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_family_quiz', labelVi: '🎮 Tìm người thân', labelEn: '🎮 Find Family' }
      ]
    }
  ],

  // 2–3 tuổi: Bảng chữ cái (+ Tập tô), Chữ số (+ Tập tô), Động vật, Hoa quả, ABC (+ Tập tô), Đồ dùng, Cơ thể, Gia đình
  1: [
    {
      id: 't1_alphabetVi',
      titleVi: 'Bảng chữ cái',
      titleEn: 'Vietnamese ABC',
      icon: 'alphabetVi',
      bg: '#fff1f2',
      border: '#f43f5e',
      pill: '#f43f5e',
      activities: [
        { key: 'learnVi', labelVi: '🔊 Đọc 29 chữ', labelEn: '🔊 29 Letters' },
        { key: 'traceVi', labelVi: '✍️ Tập tô chữ', labelEn: '✍️ Trace' },
        { key: 'findVi', labelVi: '🔎 Tìm chữ Việt', labelEn: '🔎 Find Letter' }
      ]
    },
    {
      id: 't1_numbers',
      titleVi: 'Chữ số',
      titleEn: 'Numbers 0–10',
      icon: 'numbers',
      bg: '#fefce8',
      border: '#f59e0b',
      pill: '#f59e0b',
      activities: [
        { key: 'deck_numbers_learn', labelVi: '🔊 Đọc số 0–10', labelEn: '🔊 Learn 0–10' },
        { key: 'traceNum', labelVi: '✍️ Tập tô số', labelEn: '✍️ Trace 0–9' },
        { key: 'count', labelVi: '🔢 Đếm số', labelEn: '🔢 Count' }
      ]
    },
    {
      id: 't1_animals',
      titleVi: 'Động vật',
      titleEn: 'Animals',
      icon: 'animals',
      bg: '#ecfdf5',
      border: '#22c55e',
      pill: '#22c55e',
      activities: [
        { key: 'animalExplore', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'animalFind', labelVi: '🔎 Tìm con vật', labelEn: '🔎 Find' },
        { key: 'animalSound', labelVi: '🎵 Tiếng kêu', labelEn: '🎵 Sounds' }
      ]
    },
    {
      id: 't1_fruits',
      titleVi: 'Hoa quả',
      titleEn: 'Fruits & Picnic',
      icon: 'fruits',
      bg: '#fff7ed',
      border: '#f97316',
      pill: '#f97316',
      activities: [
        { key: 'deck_fruits_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'picnic', labelVi: '🧺 Gấu đi picnic', labelEn: '🧺 Picnic' }
      ]
    },
    {
      id: 't1_alphabetEn',
      titleVi: 'Chữ cái ABC',
      titleEn: 'English ABC',
      icon: 'alphabetEn',
      bg: '#eef2ff',
      border: '#6366f1',
      pill: '#6366f1',
      activities: [
        { key: 'learn', labelVi: '🔊 Đọc A–Z', labelEn: '🔊 Learn A–Z' },
        { key: 'traceEn', labelVi: '✍️ Tập tô ABC', labelEn: '✍️ Trace ABC' },
        { key: 'find', labelVi: '🔍 Tìm chữ ABC', labelEn: '🔍 Find ABC' }
      ]
    },
    {
      id: 't1_items',
      titleVi: 'Đồ dùng',
      titleEn: 'Everyday Items',
      icon: 'items',
      bg: '#f5f3ff',
      border: '#7c3aed',
      pill: '#7c3aed',
      activities: [
        { key: 'deck_items_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_items_quiz', labelVi: '🎮 Tìm đồ vật', labelEn: '🎮 Find Item' }
      ]
    },
    {
      id: 't1_body',
      titleVi: 'Cơ thể bé',
      titleEn: 'My Body',
      icon: 'body',
      bg: '#f0f9ff',
      border: '#0ea5e9',
      pill: '#0ea5e9',
      activities: [
        { key: 'deck_body_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_body_quiz', labelVi: '🎮 Tìm bộ phận', labelEn: '🎮 Find Part' }
      ]
    },
    {
      id: 't1_family',
      titleVi: 'Gia đình',
      titleEn: 'My Family',
      icon: 'family',
      bg: '#fdf2f8',
      border: '#ec4899',
      pill: '#ec4899',
      activities: [
        { key: 'deck_family_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_family_quiz', labelVi: '🎮 Tìm người thân', labelEn: '🎮 Find Family' }
      ]
    }
  ],

  // 3–4 tuổi: Hình học, Màu sắc, Đếm & Tô số, Chữ cái Việt (+ Tập tô), Loài hoa, Trí nhớ
  2: [
    {
      id: 't2_shapes',
      titleVi: 'Hình học',
      titleEn: 'Shapes',
      icon: 'shapes',
      bg: '#eff6ff',
      border: '#3b82f6',
      pill: '#3b82f6',
      activities: [
        { key: 'deck_shapes_learn', labelVi: '🔊 Đọc hình', labelEn: '🔊 Learn Shapes' },
        { key: 'shape', labelVi: '🎮 Tìm hình', labelEn: '🎮 Find Shape' }
      ]
    },
    {
      id: 't2_colors',
      titleVi: 'Màu sắc',
      titleEn: 'Colors',
      icon: 'colors',
      bg: '#faf5ff',
      border: '#a855f7',
      pill: '#a855f7',
      activities: [
        { key: 'deck_colors_learn', labelVi: '🔊 Đọc màu', labelEn: '🔊 Learn Colors' },
        { key: 'color', labelVi: '🎮 Tìm màu', labelEn: '🎮 Find Color' }
      ]
    },
    {
      id: 't2_numbers',
      titleVi: 'Chữ số',
      titleEn: 'Numbers',
      icon: 'numbers',
      bg: '#fefce8',
      border: '#f59e0b',
      pill: '#f59e0b',
      activities: [
        { key: 'count', labelVi: '🔢 Đếm số', labelEn: '🔢 Count 1–10' },
        { key: 'traceNum', labelVi: '✍️ Tập tô số', labelEn: '✍️ Trace 0–9' },
        { key: 'deck_numbers_learn', labelVi: '🔊 Đọc số 0–10', labelEn: '🔊 Learn 0–10' }
      ]
    },
    {
      id: 't2_alphabetVi',
      titleVi: 'Chữ cái Việt',
      titleEn: 'Vietnamese Letters',
      icon: 'alphabetVi',
      bg: '#fff1f2',
      border: '#f43f5e',
      pill: '#f43f5e',
      activities: [
        { key: 'traceVi', labelVi: '✍️ Tập tô chữ', labelEn: '✍️ Trace' },
        { key: 'findVi', labelVi: '🔎 Tìm chữ khó', labelEn: '🔎 Find Letters' },
        { key: 'learnVi', labelVi: '🔊 Ôn 29 chữ', labelEn: '🔊 Review ABC' }
      ]
    },
    {
      id: 't2_flowers',
      titleVi: 'Loài hoa',
      titleEn: 'Flowers',
      icon: 'flowers',
      bg: '#fdf2f8',
      border: '#ec4899',
      pill: '#ec4899',
      activities: [
        { key: 'deck_flowers_learn', labelVi: '🔊 Đọc theo', labelEn: '🔊 Listen' },
        { key: 'deck_flowers_quiz', labelVi: '🎮 Tìm hoa', labelEn: '🎮 Find Flower' }
      ]
    },
    {
      id: 't2_memory',
      titleVi: 'Trí nhớ',
      titleEn: 'Memory',
      icon: 'memory',
      bg: '#f0fdfa',
      border: '#14b8a6',
      pill: '#14b8a6',
      activities: [
        { key: 'memory1', labelVi: '🃏 Lật thẻ', labelEn: '🃏 Match Pairs' }
      ]
    }
  ],

  // 5–6 tuổi: Hành trang vào Lớp 1 (Ghép vần, Dấu thanh, Toán 10, Ghép chữ Anh, Từ vựng, Siêu trí nhớ)
  3: [
    {
      id: 't3_syllables',
      titleVi: 'Ghép vần',
      titleEn: 'Phonics',
      icon: 'syllables',
      bg: '#ecfdf5',
      border: '#10b981',
      pill: '#10b981',
      activities: [{ key: 'ghepVan', labelVi: '🧩 Ghép vần', labelEn: '🧩 Syllables' }]
    },
    {
      id: 't3_tones',
      titleVi: '6 Dấu thanh',
      titleEn: '6 Tones',
      icon: 'tones',
      bg: '#fdf2f8',
      border: '#ec4899',
      pill: '#ec4899',
      activities: [{ key: 'dauThanh', labelVi: '🎵 Luyện dấu', labelEn: '🎵 Tones' }]
    },
    {
      id: 't3_math',
      titleVi: 'Toán cộng trừ',
      titleEn: 'Math +/- 10',
      icon: 'math',
      bg: '#fefce8',
      border: '#f59e0b',
      pill: '#f59e0b',
      activities: [{ key: 'add10', labelVi: '➕ Cộng trừ 10', labelEn: '➕ Add & Sub' }]
    },
    {
      id: 't3_spelling',
      titleVi: 'Ghép chữ Anh',
      titleEn: 'Spelling',
      icon: 'spelling',
      bg: '#eff6ff',
      border: '#3b82f6',
      pill: '#3b82f6',
      activities: [{ key: 'spell', labelVi: '🔠 Ghép chữ', labelEn: '🔠 Spell' }]
    },
    {
      id: 't3_vocab',
      titleVi: 'Từ vựng tranh',
      titleEn: 'Picture Words',
      icon: 'vocab',
      bg: '#fff7ed',
      border: '#f97316',
      pill: '#f97316',
      activities: [{ key: 'wordpic', labelVi: '🖼️ Đây là gì?', labelEn: '🖼️ What Is This?' }]
    },
    {
      id: 't3_memory',
      titleVi: 'Siêu trí nhớ',
      titleEn: 'Super Memory',
      icon: 'memory',
      bg: '#f5f3ff',
      border: '#8b5cf6',
      pill: '#8b5cf6',
      activities: [{ key: 'memory2', labelVi: '🧠 Lật thẻ', labelEn: '🧠 Super Match' }]
    },
    {
      id: 't3_trace',
      titleVi: 'Tập tô chữ & số',
      titleEn: 'Trace Letters & 0–9',
      icon: 'trace',
      bg: '#f0fdfa',
      border: '#14b8a6',
      pill: '#14b8a6',
      activities: [
        { key: 'traceVi', labelVi: '✍️ Tập tô 29 chữ', labelEn: '✍️ Trace VI' },
        { key: 'traceNum', labelVi: '✍️ Tập tô 0–9', labelEn: '✍️ Trace 0–9' },
        { key: 'traceEn', labelVi: '✍️ Tập tô ABC', labelEn: '✍️ Trace ABC' }
      ]
    }
  ],

  // 7–8 tuổi: Tư duy Tiểu học
  4: [
    {
      id: 't4_math',
      titleVi: 'Toán vui',
      titleEn: 'Fun Math',
      icon: 'math',
      bg: '#eff6ff',
      border: '#2563eb',
      pill: '#2563eb',
      activities: [{ key: 'math2', labelVi: '🧮 Tính nhanh', labelEn: '🧮 Fun Math' }]
    },
    {
      id: 't4_logic',
      titleVi: 'Quy luật số',
      titleEn: 'Number Logic',
      icon: 'logic',
      bg: '#faf5ff',
      border: '#9333ea',
      pill: '#9333ea',
      activities: [{ key: 'pat1', labelVi: '🔮 Dãy số bí ẩn', labelEn: '🔮 Patterns' }]
    },
    {
      id: 't4_spelling',
      titleVi: 'Chính tả Anh',
      titleEn: 'Spelling+',
      icon: 'spelling',
      bg: '#ecfdf5',
      border: '#059669',
      pill: '#059669',
      activities: [{ key: 'spell2', labelVi: '✍️ Ghép từ', labelEn: '✍️ Spell+' }]
    },
    {
      id: 't4_vocab',
      titleVi: 'Nghĩa của từ',
      titleEn: 'Word Match',
      icon: 'vocab',
      bg: '#fff7ed',
      border: '#ea580c',
      pill: '#ea580c',
      activities: [{ key: 'mean1', labelVi: '📖 Đoán nghĩa', labelEn: '📖 Vocab' }]
    }
  ],

  // 9–11 tuổi: Thử thách nâng cao
  5: [
    {
      id: 't5_math',
      titleVi: 'Toán nhanh',
      titleEn: 'Speed Math',
      icon: 'math',
      bg: '#eef2ff',
      border: '#4f46e5',
      pill: '#4f46e5',
      activities: [{ key: 'math3', labelVi: '⚡ Tính nhẩm', labelEn: '⚡ Speed Math' }]
    },
    {
      id: 't5_logic',
      titleVi: 'Quy luật khó',
      titleEn: 'Hard Logic',
      icon: 'logic',
      bg: '#f5f3ff',
      border: '#7c3aed',
      pill: '#7c3aed',
      activities: [{ key: 'pat2', labelVi: '🧩 Chuỗi số', labelEn: '🧩 Sequences' }]
    },
    {
      id: 't5_vocab',
      titleVi: 'Từ nâng cao',
      titleEn: 'Advanced Vocab',
      icon: 'vocab',
      bg: '#fff1f2',
      border: '#e11d48',
      pill: '#e11d48',
      activities: [{ key: 'mean2', labelVi: '📚 Từ học thuật', labelEn: '📚 Advanced' }]
    }
  ]
};
