// Bộ 20 Sticker sưu tầm & mốc thành tích giúp bé có động lực học mỗi ngày

export const STICKERS = [
  {
    id: 'welcome_bear',
    emoji: '🧸',
    en: 'Teddy Bear',
    vi: 'Gấu bông chào bé',
    rule: 'Quà tặng làm quen',
    ruleEn: 'Welcome gift',
    check: () => true
  },
  {
    id: 'first_game',
    emoji: '🌟',
    en: 'Rising Star',
    vi: 'Ngôi sao đầu tiên',
    rule: 'Hoàn thành 1 trò chơi bất kỳ',
    ruleEn: 'Finish your 1st game',
    check: (p) => p.gamesPlayed >= 1
  },
  {
    id: 'stars_10',
    emoji: '🍎',
    en: 'Sweet Apple',
    vi: 'Táo đỏ chăm ngoan',
    rule: 'Đạt 10 ngôi sao',
    ruleEn: 'Earn 10 stars',
    check: (p) => p.stars >= 10
  },
  {
    id: 'stars_25',
    emoji: '🦋',
    en: 'Butterfly',
    vi: 'Bướm xinh bay cao',
    rule: 'Đạt 25 ngôi sao',
    ruleEn: 'Earn 25 stars',
    check: (p) => p.stars >= 25
  },
  {
    id: 'stars_50',
    emoji: '🌈',
    en: 'Rainbow',
    vi: 'Cầu vồng rực rỡ',
    rule: 'Đạt 50 ngôi sao',
    ruleEn: 'Earn 50 stars',
    check: (p) => p.stars >= 50
  },
  {
    id: 'stars_100',
    emoji: '🚀',
    en: 'Space Rocket',
    vi: 'Tên lửa siêu sao',
    rule: 'Đạt 100 ngôi sao',
    ruleEn: 'Earn 100 stars',
    check: (p) => p.stars >= 100
  },
  {
    id: 'stars_200',
    emoji: '👑',
    en: 'Golden Crown',
    vi: 'Vương miện học giỏi',
    rule: 'Đạt 200 ngôi sao',
    ruleEn: 'Earn 200 stars',
    check: (p) => p.stars >= 200
  },
  {
    id: 'perfect_1',
    emoji: '💯',
    en: 'Perfect Score',
    vi: 'Điểm tuyệt đối',
    rule: 'Đạt 3 sao hoàn hảo trong 1 ván',
    ruleEn: 'Get 3 stars in a game',
    check: (p) => Object.values(p.gameStats || {}).some((g) => g.bestStars >= 3)
  },
  {
    id: 'perfect_5',
    emoji: '🏆',
    en: 'Champion Trophy',
    vi: 'Cúp vô địch',
    rule: 'Đạt 3 sao ở 5 trò chơi khác nhau',
    ruleEn: 'Get 3 stars in 5 games',
    check: (p) => Object.values(p.gameStats || {}).filter((g) => g.bestStars >= 3).length >= 5
  },
  {
    id: 'explorer_3',
    emoji: '🧭',
    en: 'Explorer',
    vi: 'Nhà thám hiểm nhí',
    rule: 'Thử 3 trò chơi khác nhau',
    ruleEn: 'Try 3 different games',
    check: (p) => Object.keys(p.gameStats || {}).length >= 3
  },
  {
    id: 'explorer_8',
    emoji: '🗺️',
    en: 'Adventurer',
    vi: 'Chinh phục bản đồ',
    rule: 'Thử 8 trò chơi khác nhau',
    ruleEn: 'Try 8 different games',
    check: (p) => Object.keys(p.gameStats || {}).length >= 8
  },
  {
    id: 'abc_fan',
    emoji: '🔤',
    en: 'Alphabet Friend',
    vi: 'Bạn của chữ cái',
    rule: 'Hoàn thành Học chữ hoặc Tìm chữ cái',
    ruleEn: 'Play Learn or Find ABCs',
    check: (p) => Boolean(p.gameStats?.learn?.plays || p.gameStats?.find?.plays)
  },
  {
    id: 'picnic_chef',
    emoji: '🧺',
    en: 'Picnic Basket',
    vi: 'Chuyên gia picnic',
    rule: 'Hoàn thành Gấu đi picnic',
    ruleEn: 'Finish Bear’s Picnic',
    check: (p) => Boolean(p.gameStats?.picnic?.plays)
  },
  {
    id: 'color_artist',
    emoji: '🎨',
    en: 'Little Artist',
    vi: 'Họa sĩ nhí',
    rule: 'Hoàn thành Màu sắc hoặc Hình dạng',
    ruleEn: 'Play Colors or Shapes',
    check: (p) => Boolean(p.gameStats?.color?.plays || p.gameStats?.shape?.plays)
  },
  {
    id: 'memory_owl',
    emoji: '🦉',
    en: 'Wise Owl',
    vi: 'Cú mèo siêu trí nhớ',
    rule: 'Hoàn thành Lật thẻ trí nhớ',
    ruleEn: 'Finish Memory Match',
    check: (p) => Boolean(p.gameStats?.memory1?.plays || p.gameStats?.memory2?.plays)
  },
  {
    id: 'spell_bee',
    emoji: '🐝',
    en: 'Spelling Bee',
    vi: 'Ong chăm đánh vần',
    rule: 'Hoàn thành Ghép chữ',
    ruleEn: 'Finish a Spelling game',
    check: (p) => Boolean(p.gameStats?.spell?.plays || p.gameStats?.spell2?.plays)
  },
  {
    id: 'math_wizard',
    emoji: '🧙',
    en: 'Math Wizard',
    vi: 'Phù thủy toán học',
    rule: 'Hoàn thành 1 trò Toán học',
    ruleEn: 'Finish any Math game',
    check: (p) => Boolean(p.gameStats?.add10?.plays || p.gameStats?.math2?.plays || p.gameStats?.math3?.plays)
  },
  {
    id: 'vocab_book',
    emoji: '📚',
    en: 'Word Master',
    vi: 'Kho từ vựng',
    rule: 'Hoàn thành trò Từ vựng',
    ruleEn: 'Finish a Vocabulary game',
    check: (p) => Boolean(p.gameStats?.wordpic?.plays || p.gameStats?.mean1?.plays || p.gameStats?.mean2?.plays)
  },
  {
    id: 'streak_3',
    emoji: '🔥',
    en: '3-Day Streak',
    vi: 'Chăm học 3 ngày liền',
    rule: 'Học 3 ngày liên tiếp',
    ruleEn: 'Play 3 days in a row',
    check: (p) => (p.streakDays || 1) >= 3
  },
  {
    id: 'animal_friend',
    emoji: '🐾',
    en: 'Animal Friend',
    vi: 'Bạn nhỏ của thú cưng',
    rule: 'Chơi Làm quen hoặc Tìm con vật (1–2 tuổi)',
    ruleEn: 'Meet or Find Animals (Ages 1–2)',
    check: (p) => Boolean(p.gameStats?.animalExplore?.plays || p.gameStats?.animalFind?.plays)
  },
  {
    id: 'animal_ear',
    emoji: '🦁',
    en: 'Sound Detective',
    vi: 'Tai thính nghe tiếng kêu',
    rule: 'Hoàn thành Con nào kêu thế nhỉ?',
    ruleEn: 'Finish Who Says That?',
    check: (p) => Boolean(p.gameStats?.animalSound?.plays)
  },
  {
    id: 'vi_abc',
    emoji: '🪷',
    en: 'Lotus Learner',
    vi: 'Bé yêu Tiếng Việt',
    rule: 'Chơi 29 Chữ cái hoặc Tìm chữ Việt',
    ruleEn: 'Play Vietnamese Letters',
    check: (p) => Boolean(p.gameStats?.learnVi?.plays || p.gameStats?.findVi?.plays)
  },
  {
    id: 'vi_van',
    emoji: '🎓',
    en: 'Phonics Scholar',
    vi: 'Trạng nguyên ghép vần',
    rule: 'Hoàn thành Tập ghép vần hoặc Luyện dấu thanh',
    ruleEn: 'Finish Syllables or Tones',
    check: (p) => Boolean(p.gameStats?.ghepVan?.plays || p.gameStats?.dauThanh?.plays)
  },
  {
    id: 'games_15',
    emoji: '🦄',
    en: 'Magic Unicorn',
    vi: 'Kỳ lân diệu kỳ',
    rule: 'Hoàn thành tổng cộng 15 ván chơi',
    ruleEn: 'Complete 15 total games',
    check: (p) => (p.gamesPlayed || 0) >= 15
  }
];

export function evaluateNewStickers(profile) {
  const owned = new Set(profile.unlockedStickers || ['welcome_bear']);
  const newlyUnlocked = [];
  for (const s of STICKERS) {
    if (!owned.has(s.id) && s.check(profile)) {
      owned.add(s.id);
      newlyUnlocked.push(s);
    }
  }
  profile.unlockedStickers = Array.from(owned);
  return newlyUnlocked;
}
