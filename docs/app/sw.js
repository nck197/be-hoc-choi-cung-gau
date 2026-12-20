// Service Worker offline-first cho Bé học chơi cùng Gấu (Web/PWA trên iPhone & iPad)
const CACHE = "behocchoi-pwa-v2-mxvwrllf";
const ASSETS = [
  "./",
  "./assets/index-CCcGNYGA.css",
  "./assets/index-cJL37zbF.js",
  "./assets/web-1QpKY6Ht.js",
  "./assets/web-CU0hD5dO.js",
  "./assets/web-DnPQor09.js",
  "./assets/web-mdvotVC9.js",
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
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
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
