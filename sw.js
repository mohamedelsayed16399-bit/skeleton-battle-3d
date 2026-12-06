// مسودة service worker محلية — دورة تطوير ثانية في حلقة 2026-11-30_1559 (مشتقة من قائمة ملفات المصدر الحقيقي، لم تُختبر بالتشغيل)
// المشروع: skeleton-battle-3d | الكاش: skeleton-battle-3d-v3 | CORE من لقطة المصدر الحقيقي (sources/skeleton-battle-3d/) فقط
// إصلاح 2026-12-06: إعادة بناء CORE من وسوم <script> الفعلية في index.html — كان يخزّن 19-warrior2.js غير المُحمَّل (نسخة ميتة مكررة بايت-ببايت من 21-warrior2.js، أُبقي الملف وحُذف من التخزين فقط) ويفتقد 31-knight1.js و9-warrior0.js و35-warrior1.js و21-m3.js + manifest.json/icon.svg/install.js
const CACHE = 'skeleton-battle-3d-v3';
const CORE = ['./', './index.html', './manifest.json', './icon.svg', './install.js', './26-kz0.js', './23-kz1.js', './32-kz2.js', './31-knight1.js', './3-knight2.js', './9-warrior0.js', './35-warrior1.js', './21-warrior2.js', './21-m3.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
