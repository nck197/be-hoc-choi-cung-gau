// Build bản Web App (PWA) chạy offline 100% vào thư mục docs/app/ cho GitHub Pages
// Không ảnh hưởng tới bản iOS Capacitor trong dist/ và ios/

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'docs', 'app');

// 1. Build Vite vào docs/app
execSync('npx vite build --outDir docs/app --emptyOutDir', {
  cwd: root,
  stdio: 'inherit'
});

// 2. Quét toàn bộ file tĩnh trong docs/app để precache 100% offline trên iPhone/iPad
function walk(dir, base = '') {
  const list = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Giọng đọc MP3 được cache tự động ngay khi phát để trang mở tức thì (< 0.5s)
      if (rel === 'audio') continue;
      list.push(...walk(full, rel));
    } else if (entry.name !== 'sw.js') {
      list.push(`./${rel}`);
    }
  }
  return list;
}

const filesToCache = ['./', ...walk(outDir)];
const cacheVersion = `behocchoi-pwa-v2-${Date.now().toString(36)}`;

const swCode = `// Service Worker offline-first cho Bé học chơi cùng Gấu (Web/PWA trên iPhone & iPad)
const CACHE = ${JSON.stringify(cacheVersion)};
const ASSETS = ${JSON.stringify(filesToCache, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
          }
          return resp;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
`;

fs.writeFileSync(path.join(outDir, 'sw.js'), swCode, 'utf8');

// 3. Nhúng đoạn đăng ký Service Worker riêng vào docs/app/index.html
const indexPath = path.join(outDir, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
const swRegisterTag = `<script>if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){});});}</script>`;
if (!html.includes('sw.js')) {
  html = html.replace('</body>', `  ${swRegisterTag}\n</body>`);
  fs.writeFileSync(indexPath, html, 'utf8');
}

// 4. Thêm file .nojekyll ở docs/ để GitHub Pages phục vụ mọi file tĩnh nhanh và nguyên vẹn
fs.writeFileSync(path.join(root, 'docs', '.nojekyll'), '', 'utf8');

console.log(`Built PWA to docs/app with ${filesToCache.length} precached offline assets (${cacheVersion}).`);
