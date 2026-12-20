// Chú Gấu minh họa SVG nhiều cảm xúc (happy, cheer, think, sleep) sắc nét ở mọi độ phân giải iPhone/iPad

export function renderBear(mood = 'happy', size = 'md') {
  const sizeClass = size === 'sm' ? 'bear sm' : size === 'lg' ? 'bear lg' : 'bear';

  let eyes = `
    <circle cx="55" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="95" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="57" cy="66" r="2.2" fill="#fff"/>
    <circle cx="97" cy="66" r="2.2" fill="#fff"/>
  `;
  let mouth = '<path d="M64 98 q11 10 22 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>';
  let cheeks = `
    <ellipse cx="43" cy="84" rx="7" ry="4.5" fill="#f58b7c" opacity="0.55"/>
    <ellipse cx="107" cy="84" rx="7" ry="4.5" fill="#f58b7c" opacity="0.55"/>
  `;
  let extras = '';

  if (mood === 'cheer') {
    eyes = `
      <path d="M47 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M87 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    `;
    mouth = '<path d="M62 96 q13 15 26 0 Z" fill="#e8503a" stroke="#3a2a1e" stroke-width="3" stroke-linejoin="round"/>';
    extras = `
      <text x="12" y="34" font-size="18">✨</text>
      <text x="122" y="34" font-size="18">✨</text>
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

  return `
    <svg class="${sizeClass}" data-bear="1" viewBox="0 0 150 150" role="img" aria-label="Chú gấu thân thiện">
      <circle cx="38" cy="36" r="21" fill="#b9783f"/>
      <circle cx="112" cy="36" r="21" fill="#b9783f"/>
      <circle cx="38" cy="36" r="11" fill="#ecc092"/>
      <circle cx="112" cy="36" r="11" fill="#ecc092"/>
      <circle cx="75" cy="79" r="53" fill="#b9783f"/>
      <ellipse cx="75" cy="95" rx="26" ry="20" fill="#ecc092"/>
      ${cheeks}
      ${eyes}
      <ellipse cx="75" cy="86" rx="8.5" ry="6.2" fill="#3a2a1e"/>
      <ellipse cx="73" cy="84" rx="2.2" ry="1.4" fill="#fff" opacity="0.6"/>
      ${mouth}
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
