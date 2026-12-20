// Dữ liệu học tập song ngữ Việt - Anh (đã loại bỏ trùng lặp, chuẩn hóa giọng en-US và vi-VN)

export const LETTERS = [
  { c: 'A', en: 'apple', vi: 'quả táo', e: '🍎', ph: 'A for apple', fx: 'Ah ah apple! Yum yum!' },
  { c: 'B', en: 'ball', vi: 'quả bóng', e: '⚽', ph: 'B for ball', fx: 'Buh buh ball! Bounce bounce!' },
  { c: 'C', en: 'cat', vi: 'con mèo', e: '🐱', ph: 'C for cat', fx: 'Kuh kuh cat! Meow meow!' },
  { c: 'D', en: 'dog', vi: 'con chó', e: '🐶', ph: 'D for dog', fx: 'Duh duh dog! Woof woof!' },
  { c: 'E', en: 'egg', vi: 'quả trứng', e: '🥚', ph: 'E for egg', fx: 'Eh eh egg! Crack, crack!' },
  { c: 'F', en: 'fish', vi: 'con cá', e: '🐟', ph: 'F for fish', fx: 'Fff fish! Blub blub!' },
  { c: 'G', en: 'grapes', vi: 'chùm nho', e: '🍇', ph: 'G for grapes', fx: 'Guh guh grapes! So yummy!' },
  { c: 'H', en: 'hat', vi: 'cái mũ', e: '👒', ph: 'H for hat', fx: 'Huh huh hat! Hat on my head!' },
  { c: 'I', en: 'ice cream', vi: 'cây kem', e: '🍦', ph: 'I for ice cream', fx: 'Ih ih ice cream! Brrr, so cold!' },
  { c: 'J', en: 'juice', vi: 'nước ép', e: '🧃', ph: 'J for juice', fx: 'Juh juh juice! Glug glug glug!' },
  { c: 'K', en: 'kite', vi: 'con diều', e: '🪁', ph: 'K for kite', fx: 'Kuh kuh kite! Fly up high!' },
  { c: 'L', en: 'lion', vi: 'sư tử', e: '🦁', ph: 'L for lion', fx: 'Lll lion! Roar!' },
  { c: 'M', en: 'moon', vi: 'mặt trăng', e: '🌙', ph: 'M for moon', fx: 'Mmm moon! Good night, moon!' },
  { c: 'N', en: 'nose', vi: 'cái mũi', e: '👃', ph: 'N for nose', fx: 'Nnn nose! Beep beep!' },
  { c: 'O', en: 'orange', vi: 'quả cam', e: '🍊', ph: 'O for orange', fx: 'Oh oh orange! So juicy!' },
  { c: 'P', en: 'pig', vi: 'con heo', e: '🐷', ph: 'P for pig', fx: 'Puh puh pig! Oink oink!' },
  { c: 'Q', en: 'queen', vi: 'nữ hoàng', e: '👸', ph: 'Q for queen', fx: 'Kwuh kwuh queen! Hello, your majesty!' },
  { c: 'R', en: 'rabbit', vi: 'con thỏ', e: '🐰', ph: 'R for rabbit', fx: 'Rrr rabbit! Hop hop hop!' },
  { c: 'S', en: 'sun', vi: 'mặt trời', e: '☀️', ph: 'S for sun', fx: 'Sss sun! Shine, shine, shine!' },
  { c: 'T', en: 'tree', vi: 'cái cây', e: '🌳', ph: 'T for tree', fx: 'Tuh tuh tree! Rustle rustle!' },
  { c: 'U', en: 'umbrella', vi: 'cái ô', e: '☂️', ph: 'U for umbrella', fx: 'Uh uh umbrella! Splash!' },
  { c: 'V', en: 'violin', vi: 'đàn vi-ô-lông', e: '🎻', ph: 'V for violin', fx: 'Vvv violin! La la la!' },
  { c: 'W', en: 'water', vi: 'nước', e: '💧', ph: 'W for water', fx: 'Wuh wuh water! Splash splash!' },
  { c: 'X', en: 'fox', vi: 'con cáo', e: '🦊', ph: 'X, like in fox', fx: 'Ks ks fox! Fox ends with x!' },
  { c: 'Y', en: 'yo-yo', vi: 'con quay yo-yo', e: '🪀', ph: 'Y for yo-yo', fx: 'Yuh yuh yo-yo! Up and down!' },
  { c: 'Z', en: 'zebra', vi: 'ngựa vằn', e: '🦓', ph: 'Z for zebra', fx: 'Zzz zebra! Zoom zoom!' }
];

export const PICNIC_ITEMS = [
  { en: 'apple', vi: 'quả táo', e: '🍎' },
  { en: 'ball', vi: 'quả bóng', e: '⚽' },
  { en: 'cup', vi: 'cái cốc', e: '☕' },
  { en: 'banana', vi: 'quả chuối', e: '🍌' },
  { en: 'bread', vi: 'bánh mì', e: '🍞' },
  { en: 'cake', vi: 'bánh ngọt', e: '🍰' },
  { en: 'milk', vi: 'hộp sữa', e: '🥛' },
  { en: 'strawberry', vi: 'quả dâu tây', e: '🍓' }
];

export const EXTRA_WORDS = [
  { en: 'cup', vi: 'cái cốc', e: '☕' },
  { en: 'banana', vi: 'quả chuối', e: '🍌' },
  { en: 'bread', vi: 'bánh mì', e: '🍞' },
  { en: 'cake', vi: 'bánh ngọt', e: '🍰' },
  { en: 'milk', vi: 'sữa', e: '🥛' },
  { en: 'bird', vi: 'con chim', e: '🐦' },
  { en: 'duck', vi: 'con vịt', e: '🦆' },
  { en: 'car', vi: 'ô tô', e: '🚗' },
  { en: 'book', vi: 'quyển sách', e: '📘' },
  { en: 'house', vi: 'ngôi nhà', e: '🏠' },
  { en: 'flower', vi: 'bông hoa', e: '🌸' },
  { en: 'star', vi: 'ngôi sao', e: '⭐' },
  { en: 'frog', vi: 'con ếch', e: '🐸' },
  { en: 'bear', vi: 'con gấu', e: '🐻' }
];

// Danh sách từ vựng cơ bản đã khử trùng lặp hoàn toàn
export const VOCAB_BASIC = (() => {
  const seen = new Set();
  const out = [];
  for (const item of [...LETTERS, ...EXTRA_WORDS]) {
    const key = item.en.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push({ en: item.en, vi: item.vi, e: item.e });
    }
  }
  return out;
})();

// Từ vựng nâng cao cho bé 9–11 tuổi (chuẩn US English khớp giọng đọc en-US)
export const VOCAB_HARD = [
  { en: 'library', vi: 'thư viện' },
  { en: 'elephant', vi: 'con voi' },
  { en: 'beautiful', vi: 'xinh đẹp' },
  { en: 'mountain', vi: 'ngọn núi' },
  { en: 'kitchen', vi: 'nhà bếp' },
  { en: 'hospital', vi: 'bệnh viện' },
  { en: 'weather', vi: 'thời tiết' },
  { en: 'breakfast', vi: 'bữa sáng' },
  { en: 'holiday', vi: 'kỳ nghỉ' },
  { en: 'neighbor', vi: 'hàng xóm' },
  { en: 'dangerous', vi: 'nguy hiểm' },
  { en: 'important', vi: 'quan trọng' },
  { en: 'adventure', vi: 'cuộc phiêu lưu' },
  { en: 'knowledge', vi: 'kiến thức' },
  { en: 'vegetable', vi: 'rau củ' },
  { en: 'strange', vi: 'kỳ lạ' },
  { en: 'science', vi: 'khoa học' },
  { en: 'planet', vi: 'hành tinh' },
  { en: 'bridge', vi: 'cây cầu' },
  { en: 'journey', vi: 'hành trình' },
  { en: 'recycle', vi: 'tái chế' },
  { en: 'friendly', vi: 'thân thiện' },
  { en: 'curious', vi: 'tò mò' },
  { en: 'universe', vi: 'vũ trụ' }
];

// Màu sắc vẽ bằng SVG sắc nét, đồng nhất trên mọi thiết bị iOS
export const COLORS = [
  { en: 'red', vi: 'đỏ', hex: '#ef4444', stroke: '#b91c1c' },
  { en: 'blue', vi: 'xanh dương', hex: '#3b82f6', stroke: '#1d4ed8' },
  { en: 'yellow', vi: 'vàng', hex: '#facc15', stroke: '#ca8a04' },
  { en: 'green', vi: 'xanh lá', hex: '#22c55e', stroke: '#15803d' },
  { en: 'purple', vi: 'tím', hex: '#a855f7', stroke: '#7e22ce' },
  { en: 'orange', vi: 'cam', hex: '#f97316', stroke: '#c2410c' },
  { en: 'pink', vi: 'hồng', hex: '#f472b6', stroke: '#be185d' },
  { en: 'brown', vi: 'nâu', hex: '#925c36', stroke: '#5c381f' }
];

// Hình dạng vẽ bằng SVG hình học chuẩn xác
export const SHAPES = [
  {
    en: 'circle',
    vi: 'hình tròn',
    svg: '<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="5"/></svg>'
  },
  {
    en: 'square',
    vi: 'hình vuông',
    svg: '<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="16" width="68" height="68" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/></svg>'
  },
  {
    en: 'triangle',
    vi: 'hình tam giác',
    svg: '<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,14 88,84 12,84" stroke-linejoin="round" fill="#22c55e" stroke="#15803d" stroke-width="5"/></svg>'
  },
  {
    en: 'star',
    vi: 'ngôi sao',
    svg: '<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" stroke-linejoin="round" fill="#facc15" stroke="#ca8a04" stroke-width="5"/></svg>'
  },
  {
    en: 'heart',
    vi: 'trái tim',
    svg: '<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 85 C20 65 10 46 10 31 C10 18 20 10 32 10 C40 10 46 15 50 22 C54 15 60 10 68 10 C80 10 90 18 90 31 C90 46 80 65 50 85 Z" fill="#f472b6" stroke="#be185d" stroke-width="5"/></svg>'
  },
  {
    en: 'diamond',
    vi: 'hình thoi',
    svg: '<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 86,50 50,90 14,50" stroke-linejoin="round" fill="#a855f7" stroke="#7e22ce" stroke-width="5"/></svg>'
  }
];

export const MEMORY_POOL = [
  { id: 'cat', e: '🐱', en: 'cat', vi: 'con mèo' },
  { id: 'dog', e: '🐶', en: 'dog', vi: 'con chó' },
  { id: 'rabbit', e: '🐰', en: 'rabbit', vi: 'con thỏ' },
  { id: 'lion', e: '🦁', en: 'lion', vi: 'sư tử' },
  { id: 'frog', e: '🐸', en: 'frog', vi: 'con ếch' },
  { id: 'duck', e: '🦆', en: 'duck', vi: 'con vịt' },
  { id: 'apple', e: '🍎', en: 'apple', vi: 'quả táo' },
  { id: 'banana', e: '🍌', en: 'banana', vi: 'quả chuối' },
  { id: 'sun', e: '☀️', en: 'sun', vi: 'mặt trời' },
  { id: 'moon', e: '🌙', en: 'moon', vi: 'mặt trăng' },
  { id: 'car', e: '🚗', en: 'car', vi: 'ô tô' },
  { id: 'flower', e: '🌸', en: 'flower', vi: 'bông hoa' }
];

export const CHEERS = [
  ['Hooray!', 'Hoan hô!'],
  ['Yay!', 'Hoan hô bé!'],
  ['Wow!', 'Giỏi quá!'],
  ['Super!', 'Tuyệt vời!'],
  ['Awesome!', 'Siêu quá!'],
  ['Great job!', 'Bé giỏi ghê!'],
  ['You did it!', 'Làm được rồi!']
];

export const AVATARS = [
  { id: 'bear', emoji: '🐻', label: 'Gấu con' },
  { id: 'rabbit', emoji: '🐰', label: 'Thỏ trắng' },
  { id: 'cat', emoji: '🐱', label: 'Mèo con' },
  { id: 'dog', emoji: '🐶', label: 'Cún con' },
  { id: 'fox', emoji: '🦊', label: 'Cáo nhỏ' },
  { id: 'panda', emoji: '🐼', label: 'Gấu trúc' }
];

// 5 nhóm tuổi tuân thủ danh mục Kids Category của Apple App Store (≤ 11 tuổi)
export const AGES = [
  {
    id: 0,
    emoji: '🧸',
    title: '2–3 tuổi',
    subtitle: 'Chữ cái & từ đầu tiên',
    color: '#ff9f43',
    games: ['learn', 'find', 'picnic']
  },
  {
    id: 1,
    emoji: '🎈',
    title: '3–4 tuổi',
    subtitle: 'Số đếm, màu sắc, hình dạng, trí nhớ',
    color: '#ee5253',
    games: ['count', 'color', 'shape', 'memory1']
  },
  {
    id: 2,
    emoji: '🎒',
    title: '5–6 tuổi',
    subtitle: 'Ghép chữ, từ vựng, cộng trừ, trí nhớ',
    color: '#10ac84',
    games: ['spell', 'wordpic', 'add10', 'memory2']
  },
  {
    id: 3,
    emoji: '🚀',
    title: '7–8 tuổi',
    subtitle: 'Toán vui, dãy số, ghép từ, nghĩa từ',
    color: '#2e86de',
    games: ['math2', 'pat1', 'spell2', 'mean1']
  },
  {
    id: 4,
    emoji: '🔭',
    title: '9–11 tuổi',
    subtitle: 'Toán nhanh, quy luật khó, từ nâng cao',
    color: '#8854d0',
    games: ['math3', 'pat2', 'mean2']
  }
];

export const GAME_META = {
  learn: { emoji: '🔤', title: 'Học chữ cái', skill: 'Chữ cái' },
  find: { emoji: '🔍', title: 'Tìm chữ cái', skill: 'Chữ cái' },
  picnic: { emoji: '🧺', title: 'Gấu đi picnic', skill: 'Từ đầu tiên' },
  count: { emoji: '🔢', title: 'Đếm số', skill: 'Số học' },
  color: { emoji: '🎨', title: 'Màu sắc', skill: 'Nhận biết' },
  shape: { emoji: '🔷', title: 'Hình dạng', skill: 'Nhận biết' },
  memory1: { emoji: '🃏', title: 'Lật thẻ trí nhớ', skill: 'Trí nhớ' },
  spell: { emoji: '🔠', title: 'Ghép chữ cơ bản', skill: 'Đánh vần' },
  wordpic: { emoji: '🖼️', title: 'Đây là gì?', skill: 'Từ vựng' },
  add10: { emoji: '➕', title: 'Cộng trừ trong 10', skill: 'Toán học' },
  memory2: { emoji: '🧠', title: 'Siêu trí nhớ', skill: 'Trí nhớ' },
  math2: { emoji: '🧮', title: 'Toán vui', skill: 'Toán học' },
  pat1: { emoji: '🔮', title: 'Dãy số bí ẩn', skill: 'Tư duy' },
  spell2: { emoji: '✍️', title: 'Ghép từ nâng cao', skill: 'Đánh vần' },
  mean1: { emoji: '📖', title: 'Nghĩa của từ', skill: 'Từ vựng' },
  math3: { emoji: '⚡', title: 'Toán nhanh', skill: 'Toán học' },
  pat2: { emoji: '🧩', title: 'Quy luật khó', skill: 'Tư duy' },
  mean2: { emoji: '📚', title: 'Từ vựng nâng cao', skill: 'Từ vựng' }
};
