// مسودة service worker محلية — دورة تطوير ثانية في حلقة 2026-11-30_1559 (مشتقة من قائمة ملفات المصدر الحقيقي، لم تُختبر بالتشغيل)
// المشروع: skeleton-battle-3d | الكاش: skeleton-battle-3d-v2 | CORE من لقطة المصدر الحقيقي (sources/skeleton-battle-3d/) فقط
const CACHE = 'skeleton-battle-3d-v2';
const CORE = ['./', './index.html', './19-warrior2.js', './21-warrior2.js', './23-kz1.js', './26-kz0.js', './3-knight2.js', './32-kz2.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
