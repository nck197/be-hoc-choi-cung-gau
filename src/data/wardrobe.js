// Tủ đồ hóa trang của bạn Gấu — Bé dùng sao tích lũy đổi phụ kiện cực xinh (100% miễn phí!)
// Các tọa độ SVG khớp chuẩn 150x150 của bear.js (đầu tâm 75,80; mắt 55,68 & 95,68; cổ 75,127)

export const BEAR_ACCESSORIES = [
  {
    id: 'crown',
    slot: 'hat',
    emoji: '👑',
    vi: 'Vương miện vàng',
    en: 'Golden Crown',
    cost: 4,
    svg: `
      <polygon points="48,34 54,10 66,24 75,6 84,24 96,10 102,34" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="54" cy="10" r="3.5" fill="#f43f5e"/><circle cx="75" cy="6" r="4" fill="#3b82f6"/><circle cx="96" cy="10" r="3.5" fill="#22c55e"/>
    `
  },
  {
    id: 'pink_bow',
    slot: 'hat',
    emoji: '🎀',
    vi: 'Nơ hồng xinh',
    en: 'Pink Bow',
    cost: 3,
    svg: `
      <g transform="translate(102,30) rotate(22)">
        <ellipse cx="-14" cy="0" rx="13" ry="9" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
        <ellipse cx="14" cy="0" rx="13" ry="9" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
        <circle cx="0" cy="0" r="6" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/>
      </g>
    `
  },
  {
    id: 'flower_hair',
    slot: 'hat',
    emoji: '🌸',
    vi: 'Bông hoa nhỏ',
    en: 'Cute Flower',
    cost: 5,
    svg: `
      <g transform="translate(46,30)">
        <circle cx="0" cy="-9" r="7" fill="#fb7185"/><circle cx="9" cy="-3" r="7" fill="#fb7185"/>
        <circle cx="5" cy="8" r="7" fill="#fb7185"/><circle cx="-5" cy="8" r="7" fill="#fb7185"/>
        <circle cx="-9" cy="-3" r="7" fill="#fb7185"/><circle cx="0" cy="0" r="6" fill="#fde047"/>
      </g>
    `
  },
  {
    id: 'wizard_hat',
    slot: 'hat',
    emoji: '🧙',
    vi: 'Mũ phù thủy',
    en: 'Wizard Hat',
    cost: 10,
    svg: `
      <ellipse cx="75" cy="34" rx="40" ry="9" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.5"/>
      <polygon points="48,33 78,2 102,33" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="74" y="27" text-anchor="middle" font-size="14" fill="#fde047">★</text>
    `
  },
  {
    id: 'sunglasses',
    slot: 'face',
    emoji: '🕶️',
    vi: 'Kính râm ngầu',
    en: 'Cool Shades',
    cost: 6,
    svg: `
      <rect x="38" y="57" width="32" height="21" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <rect x="80" y="57" width="32" height="21" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <line x1="70" y1="65" x2="80" y2="65" stroke="#0f172a" stroke-width="3.5"/>
      <line x1="44" y1="63" x2="54" y2="63" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
      <line x1="86" y1="63" x2="96" y2="63" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
    `
  },
  {
    id: 'star_glasses',
    slot: 'face',
    emoji: '⭐',
    vi: 'Kính ngôi sao',
    en: 'Star Glasses',
    cost: 9,
    svg: `
      <circle cx="55" cy="68" r="14" fill="rgba(253,224,71,0.35)" stroke="#f59e0b" stroke-width="3.5"/>
      <circle cx="95" cy="68" r="14" fill="rgba(253,224,71,0.35)" stroke="#f59e0b" stroke-width="3.5"/>
      <line x1="69" y1="68" x2="81" y2="68" stroke="#f59e0b" stroke-width="3.5"/>
    `
  },
  {
    id: 'scarf',
    slot: 'neck',
    emoji: '🧣',
    vi: 'Khăn choàng ấm',
    en: 'Cozy Scarf',
    cost: 7,
    svg: `
      <path d="M44,122 Q75,137 106,122 Q103,134 75,140 Q47,134 44,122 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <rect x="84" y="126" width="14" height="22" rx="5" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <line x1="86" y1="136" x2="96" y2="136" stroke="#fde047" stroke-width="3"/>
      <line x1="86" y1="143" x2="96" y2="143" stroke="#fde047" stroke-width="3"/>
    `
  },
  {
    id: 'super_cape',
    slot: 'neck',
    emoji: '🦸',
    vi: 'Khăn siêu nhân',
    en: 'Hero Cape',
    cost: 12,
    svg: `
      <path d="M36,122 L22,148 L128,148 L114,122 Q75,136 36,122 Z" fill="#2563eb" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="75,127 79,136 89,136 81,142 84,150 75,145 66,150 69,142 61,136 71,136" fill="#fde047"/>
    `
  }
];
