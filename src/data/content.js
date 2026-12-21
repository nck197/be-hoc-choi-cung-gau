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

// Từ vựng nâng cao cho bé 9–11 tuổi (có cả nghĩa tiếng Việt và gợi ý định nghĩa tiếng Anh ngắn)
export const VOCAB_HARD = [
  { en: 'library', vi: 'thư viện', clueEn: 'A quiet place full of books' },
  { en: 'elephant', vi: 'con voi', clueEn: 'Huge gray animal with a trunk' },
  { en: 'beautiful', vi: 'xinh đẹp', clueEn: 'Very lovely to look at' },
  { en: 'mountain', vi: 'ngọn núi', clueEn: 'Very tall rocky land' },
  { en: 'kitchen', vi: 'nhà bếp', clueEn: 'Room where we cook food' },
  { en: 'hospital', vi: 'bệnh viện', clueEn: 'Place where doctors help you' },
  { en: 'weather', vi: 'thời tiết', clueEn: 'Sunny, rainy, or windy outside' },
  { en: 'breakfast', vi: 'bữa sáng', clueEn: 'First meal of the morning' },
  { en: 'holiday', vi: 'kỳ nghỉ', clueEn: 'Special days off for fun' },
  { en: 'neighbor', vi: 'hàng xóm', clueEn: 'Person living next door' },
  { en: 'dangerous', vi: 'nguy hiểm', clueEn: 'Not safe; could hurt you' },
  { en: 'important', vi: 'quan trọng', clueEn: 'Matters a lot' },
  { en: 'adventure', vi: 'cuộc phiêu lưu', clueEn: 'An exciting journey' },
  { en: 'knowledge', vi: 'kiến thức', clueEn: 'What you learn and know' },
  { en: 'vegetable', vi: 'rau củ', clueEn: 'Healthy plant food like carrots' },
  { en: 'strange', vi: 'kỳ lạ', clueEn: 'Unusual or surprising' },
  { en: 'science', vi: 'khoa học', clueEn: 'Study of how nature works' },
  { en: 'planet', vi: 'hành tinh', clueEn: 'Large world orbiting a star' },
  { en: 'bridge', vi: 'cây cầu', clueEn: 'Path built across a river' },
  { en: 'journey', vi: 'hành trình', clueEn: 'A long trip to a new place' },
  { en: 'recycle', vi: 'tái chế', clueEn: 'Turn old items into new ones' },
  { en: 'friendly', vi: 'thân thiện', clueEn: 'Kind and nice to others' },
  { en: 'curious', vi: 'tò mò', clueEn: 'Eager to learn new things' },
  { en: 'universe', vi: 'vũ trụ', clueEn: 'All of space, stars & planets' }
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

// 6 nhóm tuổi tuân thủ danh mục Kids Category của Apple App Store (1–11 tuổi)
export const AGES = [
  {
    id: 0,
    emoji: '🍼',
    title: '1–2 tuổi',
    titleEn: 'Ages 1–2',
    subtitle: '8 chủ đề: Động vật, Hoa quả, Xe cộ, Màu sắc, Loài hoa, Đồ dùng, Cơ thể, Gia đình',
    subtitleEn: '8 topics: Animals, Fruits, Vehicles, Colors, Flowers, Items, Body & Family',
    color: '#ff6b81',
    games: ['animalExplore', 'animalFind', 'animalSound']
  },
  {
    id: 1,
    emoji: '🧸',
    title: '2–3 tuổi',
    titleEn: 'Ages 2–3',
    subtitle: '8 chủ đề: Chữ Việt (+ Tập tô), Chữ số, Động vật, Hoa quả, ABC, Đồ dùng, Cơ thể, Gia đình',
    subtitleEn: '8 topics: VI ABC (+ Tracing), Numbers, Animals, Fruits, ABC, Items, Body & Family',
    color: '#ff9f43',
    games: ['learnVi', 'learn', 'find', 'picnic']
  },
  {
    id: 2,
    emoji: '🎈',
    title: '3–4 tuổi',
    titleEn: 'Ages 3–4',
    subtitle: '6 chủ đề: Hình học, Màu sắc, Đếm & Tô số, Tô chữ Việt, Loài hoa, Trí nhớ',
    subtitleEn: '6 topics: Shapes, Colors, Counting & Tracing, Vietnamese, Flowers & Memory',
    color: '#ee5253',
    games: ['findVi', 'count', 'color', 'shape', 'memory1']
  },
  {
    id: 3,
    emoji: '🎒',
    title: '5–6 tuổi',
    titleEn: 'Ages 5–6',
    subtitle: '7 chủ đề: Ghép vần, 6 Dấu thanh, Toán +/- 10, Ghép chữ Anh, Tập tô chữ & số, Trí nhớ',
    subtitleEn: '7 topics: Phonics, Tones, Math 10, Spelling, Tracing, Words & Memory',
    color: '#10ac84',
    games: ['ghepVan', 'dauThanh', 'spell', 'wordpic', 'add10', 'memory2']
  },
  {
    id: 4,
    emoji: '🚀',
    title: '7–8 tuổi',
    titleEn: 'Ages 7–8',
    subtitle: 'Toán vui, dãy số, ghép từ, nghĩa từ',
    subtitleEn: 'Fun math, patterns, spelling & vocab',
    color: '#2e86de',
    games: ['math2', 'pat1', 'spell2', 'mean1']
  },
  {
    id: 5,
    emoji: '🔭',
    title: '9–11 tuổi',
    titleEn: 'Ages 9–11',
    subtitle: 'Toán nhanh, quy luật khó, từ nâng cao',
    subtitleEn: 'Fast math, hard patterns & vocabulary',
    color: '#8854d0',
    games: ['math3', 'pat2', 'mean2']
  }
];

export const GAME_META = {
  animalExplore: { emoji: '🐾', title: 'Làm quen 12 con vật', titleEn: 'Meet 12 Animals', skill: 'Con vật', skillEn: 'Animals' },
  animalFind: { emoji: '🐶', title: 'Tìm con vật', titleEn: 'Find the Animal', skill: 'Con vật', skillEn: 'Animals' },
  animalSound: { emoji: '🔊', title: 'Con nào kêu thế nhỉ?', titleEn: 'Who Says That?', skill: 'Âm thanh', skillEn: 'Animal Sounds' },
  learnVi: { emoji: '🇻🇳', title: '29 Chữ cái Tiếng Việt', titleEn: '29 Vietnamese Letters', skill: 'Tiếng Việt', skillEn: 'Vietnamese' },
  findVi: { emoji: '🔎', title: 'Tìm chữ Ă, Â, Đ, Ê...', titleEn: 'Find Vietnamese Letters', skill: 'Tiếng Việt', skillEn: 'Vietnamese' },
  ghepVan: { emoji: '🧩', title: 'Tập ghép vần & Đánh vần', titleEn: 'Vietnamese Syllables', skill: 'Tiền tiểu học', skillEn: 'Phonics' },
  dauThanh: { emoji: '🎵', title: 'Luyện 6 dấu thanh', titleEn: 'Vietnamese Tones', skill: 'Tiền tiểu học', skillEn: 'Tones' },
  learn: { emoji: '🔤', title: 'Học chữ cái A–Z', titleEn: 'Learn ABCs', skill: 'Chữ cái Anh', skillEn: 'Alphabet' },
  find: { emoji: '🔍', title: 'Tìm chữ cái A–Z', titleEn: 'Find the Letter', skill: 'Chữ cái Anh', skillEn: 'Alphabet' },
  picnic: { emoji: '🧺', title: 'Gấu đi picnic', titleEn: 'Bear’s Picnic', skill: 'Từ đầu tiên', skillEn: 'First Words' },
  count: { emoji: '🔢', title: 'Đếm số', titleEn: 'Counting 1–10', skill: 'Số học', skillEn: 'Numbers' },
  color: { emoji: '🎨', title: 'Màu sắc', titleEn: 'Colors', skill: 'Nhận biết', skillEn: 'Recognition' },
  shape: { emoji: '🔷', title: 'Hình dạng', titleEn: 'Shapes', skill: 'Nhận biết', skillEn: 'Recognition' },
  memory1: { emoji: '🃏', title: 'Lật thẻ trí nhớ', titleEn: 'Memory Match', skill: 'Trí nhớ', skillEn: 'Memory' },
  spell: { emoji: '🔠', title: 'Ghép chữ tiếng Anh', titleEn: 'Easy Spelling', skill: 'Đánh vần Anh', skillEn: 'Spelling' },
  wordpic: { emoji: '🖼️', title: 'Đây là gì?', titleEn: 'What Is This?', skill: 'Từ vựng', skillEn: 'Vocabulary' },
  add10: { emoji: '➕', title: 'Cộng trừ trong 10', titleEn: 'Add & Subtract 10', skill: 'Toán học', skillEn: 'Math' },
  memory2: { emoji: '🧠', title: 'Siêu trí nhớ', titleEn: 'Super Memory', skill: 'Trí nhớ', skillEn: 'Memory' },
  math2: { emoji: '🧮', title: 'Toán vui', titleEn: 'Fun Math', skill: 'Toán học', skillEn: 'Math' },
  pat1: { emoji: '🔮', title: 'Dãy số bí ẩn', titleEn: 'Number Patterns', skill: 'Tư duy', skillEn: 'Logic' },
  spell2: { emoji: '✍️', title: 'Ghép từ nâng cao', titleEn: 'Word Spelling+', skill: 'Đánh vần Anh', skillEn: 'Spelling' },
  mean1: { emoji: '📖', title: 'Nghĩa của từ', titleEn: 'Word Match', skill: 'Từ vựng', skillEn: 'Vocabulary' },
  math3: { emoji: '⚡', title: 'Toán nhanh', titleEn: 'Speed Math', skill: 'Toán học', skillEn: 'Math' },
  pat2: { emoji: '🧩', title: 'Quy luật khó', titleEn: 'Logic Sequences', skill: 'Tư duy', skillEn: 'Logic' },
  mean2: { emoji: '📚', title: 'Từ vựng nâng cao', titleEn: 'Advanced Vocab', skill: 'Từ vựng', skillEn: 'Vocabulary' }
};
