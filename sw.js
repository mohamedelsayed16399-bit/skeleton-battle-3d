// service worker — skeleton-battle-3d
// Fully offline after install: Three.js + real KayKit CC0 GLB characters
// (stripped .glb.gz) are precached on install. No CDN.
// v9 (2026-12-25): dropped the missing GLB chunk files + CDN runtime cache
// (the old CORE list referenced 4 nonexistent files, so install always
// failed and the game never worked offline — or online).
const CACHE = 'skeleton-battle-3d-v10-glbchars';
const PREFIX = 'skeleton-battle-3d-';
const CORE = ['./', './index.html', './manifest.json', './icon.svg', './install.js', './three.min.js', './assets/glb-char.js',
  './assets/chars/knight.glb.gz', './assets/chars/barbarian.glb.gz', './assets/chars/rogue.glb.gz', './assets/chars/mage.glb.gz',
  './assets/chars/sk-minion.glb.gz', './assets/chars/sk-warrior.glb.gz', './assets/chars/sk-mage.glb.gz', './assets/chars/sk-rogue.glb.gz'];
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
