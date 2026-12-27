// service worker — skeleton-battle-3d
// Fully offline: Three.js is bundled locally (three.min.js) and all models
// are procedural, so the whole game is precached on install. No CDN.
// v9 (2026-12-25): dropped the missing GLB chunk files + CDN runtime cache
// (the old CORE list referenced 4 nonexistent files, so install always
// failed and the game never worked offline — or online).
const CACHE = 'skeleton-battle-3d-v9-66605984';
const PREFIX = 'skeleton-battle-3d-';
const CORE = ['./', './index.html', './manifest.json', './icon.svg', './install.js', './three.min.js'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => {
    if (hit) return hit;
    return fetch(e.request).then((res) => {
      if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html'));
  }));
});
