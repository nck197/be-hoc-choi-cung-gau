// Service Worker offline-first tối ưu cho iPhone, iPad & máy tính bảng Android (v3)
// - Bỏ qua mọi request có header Range để không bao giờ phá vỡ HTTP 206 Partial Content của <audio> Safari iPadOS
// - Cache riêng tệp MP3 (fetch thường từ Web Audio API) vào AUDIO_CACHE, không bao giờ trả index.html thay cho MP3
const CACHE = "behocchoi-app-v3-mybij7ug";
const AUDIO_CACHE = "behocchoi-audio-v3";
const ASSETS = [
  "./",
  "./assets/index-BfZ--t2V.css",
  "./assets/index-Dtrd6LSO.js",
  "./assets/web-BnJax0hY.js",
  "./assets/web-BSGtmEBo.js",
  "./assets/web-D7WNk4tT.js",
  "./assets/web-Dbb7nQvk.js",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest"
];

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
