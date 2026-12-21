// Chú Gấu minh họa SVG nhiều cảm xúc & tự động thay trang phục vui nhộn theo từng nhóm tuổi!

import { getWorldId } from './worldScene.js';
import { store } from '../services/storage.js';
import { BEAR_ACCESSORIES } from '../data/wardrobe.js';

function equippedSvgLayer() {
  const eq = store.activeProfile?.equipped || {};
  const ids = [eq.neck, eq.face, eq.hat].filter(Boolean);
  if (!ids.length) return { hasCustomHat: false, hasCustomNeck: false, svg: '' };
  const map = new Map(BEAR_ACCESSORIES.map((a) => [a.id, a]));
  const svg = ids.map((id) => map.get(id)?.svg || '').join('');
  return { hasCustomHat: Boolean(eq.hat), hasCustomNeck: Boolean(eq.neck), svg };
}

function costumeForWorld(world) {
  switch (world) {
    case 'age-0':
      // 1–2 tuổi: Yếm em bé màu vàng có ngôi sao nhỏ
      return `
        <path d="M47,125 Q75,146 103,125 Q95,114 75,118 Q55,114 47,125 Z" fill="#ffd24a" stroke="#e59a1a" stroke-width="2.5"/>
        <text x="75" y="135" text-anchor="middle" font-size="13">⭐</text>
      `;
    case 'age-1':
      // 2–3 tuổi: Mũ tiệc chóp chấm bi vui tươi
      return `
        <polygon points="75,2 53,36 97,36" fill="#ff6b81" stroke="#c44569" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="75" cy="4" r="6" fill="#ffd24a"/>
        <circle cx="67" cy="24" r="3.2" fill="#fff"/>
        <circle cx="82" cy="28" r="3" fill="#ffd24a"/>
        <circle cx="76" cy="16" r="2.6" fill="#70a1ff"/>
      `;
    case 'age-2':
      // 3–4 tuổi: Mũ nồi họa sĩ màu đỏ rực rỡ
      return `
        <ellipse cx="75" cy="28" rx="34" ry="12" fill="#e8503a" stroke="#b93221" stroke-width="2.5" transform="rotate(-8 75 28)"/>
        <path d="M74,17 Q77,9 82,11" stroke="#b93221" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      `;
    case 'age-3':
      // 5–6 tuổi: Mũ lưỡi trai học sinh năng động
      return `
        <path d="M43,35 Q75,8 107,35 Z" fill="#10ac84" stroke="#0c8566" stroke-width="2.5"/>
        <path d="M88,33 Q118,30 120,39 Q100,42 84,38 Z" fill="#ffd24a" stroke="#d49b1a" stroke-width="2"/>
        <circle cx="75" cy="24" r="4" fill="#fff" opacity="0.85"/>
      `;
    case 'age-4':
      // 7–8 tuổi: Kính phi công thám hiểm đeo trên trán
      return `
        <rect x="36" y="34" width="78" height="10" rx="5" fill="#2e86de"/>
        <circle cx="57" cy="39" r="12" fill="#74b9ff" stroke="#1b4f9c" stroke-width="3.5"/>
        <circle cx="93" cy="39" r="12" fill="#74b9ff" stroke="#1b4f9c" stroke-width="3.5"/>
        <path d="M51,35 L58,32" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
        <path d="M87,35 L94,32" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      `;
    case 'age-5':
      // 9–11 tuổi: Mũ kính phi hành gia vũ trụ cực ngầu!
      return `
        <circle cx="75" cy="77" r="64" fill="rgba(147,197,253,0.16)" stroke="#e0e7ff" stroke-width="4"/>
        <path d="M35,44 A50,50 0 0,1 85,22" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <circle cx="131" cy="60" r="5" fill="#ffd24a"/>
      `;
    default:
      // Trang chủ: Nơ đỏ dễ thương dưới cổ
      return `
        <polygon points="75,127 58,119 58,135" fill="#e8503a" stroke="#b93221" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="75,127 92,119 92,135" fill="#e8503a" stroke="#b93221" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="75" cy="127" r="4.5" fill="#ffd24a"/>
      `;
  }
}

export function renderBear(mood = 'happy', size = 'md', worldOverride = null) {
  const world = worldOverride || getWorldId();
  const sizeClass = size === 'sm' ? 'bear sm' : size === 'lg' ? 'bear lg' : 'bear';

  let eyes = `
    <circle cx="55" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="95" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="57" cy="66" r="2.2" fill="#fff"/>
    <circle cx="97" cy="66" r="2.2" fill="#fff"/>
  `;
  let mouth = '<path d="M64 98 q11 10 22 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>';
  let cheeks = `
    <ellipse cx="43" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
    <ellipse cx="107" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
  `;
  let extras = '';

  if (mood === 'cheer') {
    eyes = `
      <path d="M47 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M87 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    `;
    mouth = '<path d="M62 96 q13 15 26 0 Z" fill="#e8503a" stroke="#3a2a1e" stroke-width="3" stroke-linejoin="round"/>';
    extras = `
      <text x="8" y="34" font-size="18">✨</text>
      <text x="124" y="34" font-size="18">✨</text>
    `;
  } else if (mood === 'think') {
    mouth = '<path d="M67 101 q8 -4 16 0" stroke="#3a2a1e" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  } else if (mood === 'sleep') {
    eyes = `
      <path d="M47 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <path d="M87 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `;
    mouth = '<circle cx="75" cy="100" r="4" fill="#3a2a1e" opacity="0.7"/>';
    extras = '<text x="114" y="28" font-size="18" font-weight="800" fill="#ffd24a">Zzz</text>';
  }

  const eqLayer = equippedSvgLayer();
  // Nếu bé đã tự đội phụ kiện từ Tủ đồ của Gấu, ưu tiên hiển thị phụ kiện bé chọn
  const worldCostume = eqLayer.hasCustomHat || eqLayer.hasCustomNeck ? '' : costumeForWorld(world);

  return `
    <svg class="${sizeClass}" data-bear="1" viewBox="0 0 150 150" role="img" aria-label="Chú gấu thân thiện">
      <circle cx="38" cy="38" r="21" fill="#b9783f"/>
      <circle cx="112" cy="38" r="21" fill="#b9783f"/>
      <circle cx="38" cy="38" r="11" fill="#ecc092"/>
      <circle cx="112" cy="38" r="11" fill="#ecc092"/>
      <circle cx="75" cy="80" r="52" fill="#b9783f"/>
      <ellipse cx="75" cy="96" rx="26" ry="20" fill="#ecc092"/>
      ${cheeks}
      ${eyes}
      <ellipse cx="75" cy="87" rx="8.5" ry="6.2" fill="#3a2a1e"/>
      <ellipse cx="73" cy="85" rx="2.2" ry="1.4" fill="#fff" opacity="0.65"/>
      ${mouth}
      ${worldCostume}
      ${eqLayer.svg}
      ${extras}
    </svg>
  `;
}

export function animateBear(container, animClass) {
  const b = container.querySelector('[data-bear="1"]');
  if (!b) return;
  b.classList.remove('dance', 'tilt');
  void b.getBoundingClientRect();
  b.classList.add(animClass);
}
