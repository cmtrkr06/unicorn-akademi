// Internetsiz calisma (iPadOS 26 surumu). Once ag, olmazsa kayitli kopya: guncellemeler hemen gelir.
const KASA = 'nil-burce-v8';
const DOSYALAR = ['ipad26.html', 'ipad26.css', 'ipad26.js', 'sahne.js', 'ortak.js', 'dersler.js', 'dersler.css', 'bilsem.js', 'yeni-kayitlar.js', 'yeni-sesler.mp3', 'sayilar.mp3', 'manifest.webmanifest', 'apple-touch-icon.png', 'bg-kingdom.jpg', 'hero-unicorn.jpg', 'hero-knight.jpg', 'hero-princess.jpg', 'hero-fairy.jpg'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(KASA).then((c) => c.addAll(DOSYALAR))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('nil-burce') && x !== KASA).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.status === 200) { const k = r.clone(); e.waitUntil(caches.open(KASA).then((c) => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
