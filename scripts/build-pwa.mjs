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

// 2. Quét toàn bộ file tĩnh trong docs/app để precache 100% offline trên iPhone/iPad/Android Tablet
function walk(dir, base = '') {
  const list = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // File MP3 giọng đọc được lưu riêng vào AUDIO_CACHE khi phát để app mở tức thì (< 0.5s)
      if (rel === 'audio') continue;
      list.push(...walk(full, rel));
    } else if (entry.name !== 'sw.js') {
      list.push(`./${rel}`);
    }
  }
  return list;
}

const filesToCache = ['./', ...walk(outDir)];
const cacheVersion = `behocchoi-app-v4-${Date.now().toString(36)}`;
const audioCacheName = 'behocchoi-audio-v4';

const swCode = `// Service Worker offline-first tối ưu cho iPhone, iPad & máy tính bảng Android (v3)
// - Bỏ qua mọi request có header Range để không bao giờ phá vỡ HTTP 206 Partial Content của <audio> Safari iPadOS
// - Cache riêng tệp MP3 (fetch thường từ Web Audio API) vào AUDIO_CACHE, không bao giờ trả index.html thay cho MP3
const CACHE = ${JSON.stringify(cacheVersion)};
const AUDIO_CACHE = ${JSON.stringify(audioCacheName)};
const ASSETS = ${JSON.stringify(filesToCache, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE && k !== AUDIO_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // QUAN TRỌNG CHO IPAD/IOS SAFARI: Tuyệt đối không chặn các yêu cầu Range (bytes=...) của <audio>
  if (req.headers.has('range')) return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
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

  // Xử lý riêng tệp âm thanh .mp3 (fetch từ Web Audio API): cache bền vững & không bao giờ trả nhầm HTML
  if (url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached && cached.status === 200) {
            const ct = (cached.headers.get('content-type') || '').toLowerCase();
            if (!ct.includes('text/html')) return cached;
          }
          return fetch(req).then((resp) => {
            const ct = (resp.headers.get('content-type') || '').toLowerCase();
            if (resp && resp.status === 200 && resp.type === 'basic' && !ct.includes('text/html')) {
              cache.put(req, resp.clone());
            }
            return resp;
          });
        })
      )
    );
    return;
  }

  // Các tài nguyên tĩnh khác (JS/CSS/PNG/manifest)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return resp;
      });
    })
  );
});
`;

fs.writeFileSync(path.join(outDir, 'sw.js'), swCode, 'utf8');

// 3. Nhúng đoạn đăng ký & tự động cập nhật Service Worker riêng vào docs/app/index.html
const indexPath = path.join(outDir, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
const swRegisterTag = `<script>if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').then(function(reg){if(reg&&reg.update)reg.update().catch(function(){});}).catch(function(){});});}</script>`;
if (!html.includes('sw.js')) {
  html = html.replace('</body>', `  ${swRegisterTag}\n</body>`);
  fs.writeFileSync(indexPath, html, 'utf8');
}

// 4. Thêm file .nojekyll ở docs/ để GitHub Pages phục vụ mọi file tĩnh nhanh và nguyên vẹn
fs.writeFileSync(path.join(root, 'docs', '.nojekyll'), '', 'utf8');

console.log(`Built PWA to docs/app with ${filesToCache.length} precached offline assets (${cacheVersion}).`);
