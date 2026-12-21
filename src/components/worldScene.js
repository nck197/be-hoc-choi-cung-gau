// Bối cảnh thế giới sống động theo từng nhóm tuổi (nhẹ 100% SVG/CSS, mượt 60fps, hỗ trợ Dark Mode)

const HILLS_SVG = `
  <svg class="scene-hills" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
    <path class="hill-back" d="M0,170 C240,70 520,220 820,130 C1080,55 1290,140 1440,110 L1440,360 L0,360 Z"/>
    <path class="hill-front" d="M0,220 C310,130 620,270 980,175 C1190,120 1350,185 1440,165 L1440,360 L0,360 Z"/>
  </svg>
`;

const WORLD_PROPS = {
  home: `
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✨</span>
    <span class="float-prop p2">🦋</span>
    <span class="float-prop p3">🌸</span>
    <span class="float-prop p4">⭐</span>
    ${HILLS_SVG}
  `,
  'age-0': `
    <svg class="scene-rainbow" viewBox="0 0 600 300" aria-hidden="true">
      <path d="M40,290 A260,260 0 0,1 560,290" fill="none" stroke="#ff7675" stroke-width="22" opacity="0.45"/>
      <path d="M62,290 A238,238 0 0,1 538,290" fill="none" stroke="#fdcb6e" stroke-width="22" opacity="0.5"/>
      <path d="M84,290 A216,216 0 0,1 516,290" fill="none" stroke="#55efc4" stroke-width="22" opacity="0.45"/>
      <path d="M106,290 A194,194 0 0,1 494,290" fill="none" stroke="#74b9ff" stroke-width="22" opacity="0.45"/>
    </svg>
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🌼</span>
    <span class="float-prop p2">🦋</span>
    <span class="float-prop p3">🐾</span>
    <span class="float-prop p4">🌻</span>
    ${HILLS_SVG}
  `,
  'age-1': `
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">🍬</span>
    <span class="float-prop p2">🧸</span>
    <span class="float-prop p3">🌟</span>
    <span class="float-prop p4">🍭</span>
    ${HILLS_SVG}
  `,
  'age-2': `
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🎨</span>
    <span class="float-prop p3">🫧</span>
    <span class="float-prop p4">🎈</span>
    ${HILLS_SVG}
  `,
  'age-3': `
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✏️</span>
    <span class="float-prop p2">✈️</span>
    <span class="float-prop p3">📚</span>
    <span class="float-prop p4">⭐</span>
    ${HILLS_SVG}
  `,
  'age-4': `
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🧭</span>
    <span class="float-prop p3">⚡</span>
    <span class="float-prop p4">✨</span>
    ${HILLS_SVG}
  `,
  'age-5': `
    <div class="space-stars" aria-hidden="true">
      <i style="top:10%;left:12%"></i><i style="top:18%;left:32%"></i><i style="top:8%;left:54%"></i>
      <i style="top:16%;left:78%"></i><i style="top:28%;left:88%"></i><i style="top:34%;left:16%"></i>
      <i style="top:42%;left:68%"></i><i style="top:24%;left:45%"></i><i style="top:52%;left:85%"></i>
      <i style="top:48%;left:8%"></i><i style="top:62%;left:26%"></i><i style="top:58%;left:72%"></i>
    </div>
    <div class="planet-saturn" aria-hidden="true"></div>
    <span class="float-prop p1">🪐</span>
    <span class="float-prop p2">🚀</span>
    <span class="float-prop p3">✨</span>
    <span class="float-prop p4">🌙</span>
    ${HILLS_SVG}
  `
};

let currentWorld = 'home';

export function getWorldId() {
  return currentWorld;
}

export function setWorldByAge(ageId) {
  const nextWorld = typeof ageId === 'number' ? `age-${ageId}` : 'home';
  currentWorld = nextWorld;
  if (typeof document !== 'undefined') {
    document.body.dataset.world = nextWorld;
    const host = document.getElementById('world-scene');
    if (host && host.dataset.rendered !== nextWorld) {
      host.dataset.rendered = nextWorld;
      host.innerHTML = WORLD_PROPS[nextWorld] || WORLD_PROPS.home;
    }
  }
}
