// Bộ 20 Sticker sưu tầm & mốc thành tích giúp bé có động lực học mỗi ngày

export const STICKERS = [
  {
    id: 'welcome_bear',
    emoji: '🧸',
    en: 'Teddy Bear',
    vi: 'Gấu bông chào bé',
    rule: 'Quà tặng làm quen',
    check: () => true
  },
  {
    id: 'first_game',
    emoji: '🌟',
    en: 'Rising Star',
    vi: 'Ngôi sao đầu tiên',
    rule: 'Hoàn thành 1 trò chơi bất kỳ',
    check: (p) => p.gamesPlayed >= 1
  },
  {
    id: 'stars_10',
    emoji: '🍎',
    en: 'Sweet Apple',
    vi: 'Táo đỏ chăm ngoan',
    rule: 'Đạt 10 ngôi sao',
    check: (p) => p.stars >= 10
  },
  {
    id: 'stars_25',
    emoji: '🦋',
    en: 'Butterfly',
    vi: 'Bướm xinh bay cao',
    rule: 'Đạt 25 ngôi sao',
    check: (p) => p.stars >= 25
  },
  {
    id: 'stars_50',
    emoji: '🌈',
    en: 'Rainbow',
    vi: 'Cầu vồng rực rỡ',
    rule: 'Đạt 50 ngôi sao',
    check: (p) => p.stars >= 50
  },
  {
    id: 'stars_100',
    emoji: '🚀',
    en: 'Space Rocket',
    vi: 'Tên lửa siêu sao',
    rule: 'Đạt 100 ngôi sao',
    check: (p) => p.stars >= 100
  },
  {
    id: 'stars_200',
    emoji: '👑',
    en: 'Golden Crown',
    vi: 'Vương miện học giỏi',
    rule: 'Đạt 200 ngôi sao',
    check: (p) => p.stars >= 200
  },
  {
    id: 'perfect_1',
    emoji: '💯',
    en: 'Perfect Score',
    vi: 'Điểm tuyệt đối',
    rule: 'Đạt 3 sao hoàn hảo trong 1 ván',
    check: (p) => Object.values(p.gameStats || {}).some((g) => g.bestStars >= 3)
  },
  {
    id: 'perfect_5',
    emoji: '🏆',
    en: 'Champion Trophy',
    vi: 'Cúp vô địch',
    rule: 'Đạt 3 sao ở 5 trò chơi khác nhau',
    check: (p) => Object.values(p.gameStats || {}).filter((g) => g.bestStars >= 3).length >= 5
  },
  {
    id: 'explorer_3',
    emoji: '🧭',
    en: 'Explorer',
    vi: 'Nhà thám hiểm nhí',
    rule: 'Thử 3 trò chơi khác nhau',
    check: (p) => Object.keys(p.gameStats || {}).length >= 3
  },
  {
    id: 'explorer_8',
    emoji: '🗺️',
    en: 'Adventurer',
    vi: 'Chinh phục bản đồ',
    rule: 'Thử 8 trò chơi khác nhau',
    check: (p) => Object.keys(p.gameStats || {}).length >= 8
  },
  {
    id: 'abc_fan',
    emoji: '🔤',
    en: 'Alphabet Friend',
    vi: 'Bạn của chữ cái',
    rule: 'Hoàn thành Học chữ hoặc Tìm chữ cái',
    check: (p) => Boolean(p.gameStats?.learn?.plays || p.gameStats?.find?.plays)
  },
  {
    id: 'picnic_chef',
    emoji: '🧺',
    en: 'Picnic Basket',
    vi: 'Chuyên gia picnic',
    rule: 'Hoàn thành Gấu đi picnic',
    check: (p) => Boolean(p.gameStats?.picnic?.plays)
  },
  {
    id: 'color_artist',
    emoji: '🎨',
    en: 'Little Artist',
    vi: 'Họa sĩ nhí',
    rule: 'Hoàn thành Màu sắc hoặc Hình dạng',
    check: (p) => Boolean(p.gameStats?.color?.plays || p.gameStats?.shape?.plays)
  },
  {
    id: 'memory_owl',
    emoji: '🦉',
    en: 'Wise Owl',
    vi: 'Cú mèo siêu trí nhớ',
    rule: 'Hoàn thành Lật thẻ trí nhớ',
    check: (p) => Boolean(p.gameStats?.memory1?.plays || p.gameStats?.memory2?.plays)
  },
  {
    id: 'spell_bee',
    emoji: '🐝',
    en: 'Spelling Bee',
    vi: 'Ong chăm đánh vần',
    rule: 'Hoàn thành Ghép chữ',
    check: (p) => Boolean(p.gameStats?.spell?.plays || p.gameStats?.spell2?.plays)
  },
  {
    id: 'math_wizard',
    emoji: '🧙',
    en: 'Math Wizard',
    vi: 'Phù thủy toán học',
    rule: 'Hoàn thành 1 trò Toán học',
    check: (p) => Boolean(p.gameStats?.add10?.plays || p.gameStats?.math2?.plays || p.gameStats?.math3?.plays)
  },
  {
    id: 'vocab_book',
    emoji: '📚',
    en: 'Word Master',
    vi: 'Kho từ vựng',
    rule: 'Hoàn thành trò Từ vựng',
    check: (p) => Boolean(p.gameStats?.wordpic?.plays || p.gameStats?.mean1?.plays || p.gameStats?.mean2?.plays)
  },
  {
    id: 'streak_3',
    emoji: '🔥',
    en: '3-Day Streak',
    vi: 'Chăm học 3 ngày liền',
    rule: 'Học 3 ngày liên tiếp',
    check: (p) => (p.streakDays || 1) >= 3
  },
  {
    id: 'games_15',
    emoji: '🦄',
    en: 'Magic Unicorn',
    vi: 'Kỳ lân diệu kỳ',
    rule: 'Hoàn thành tổng cộng 15 ván chơi',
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
