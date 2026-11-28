// Saját fájlok: mindig a hálózatról jön a legfrissebb verzió, offline a tárolt példány.
// Hangminták és könyvtárak (CDN): egyszer letöltjük, utána a tárból jönnek.
const CACHE = 'zongora-tanulo';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.includes('/api/')) return; // keresési találatok: mindig frissen a hálózatról
  const own = url.origin === location.origin;
  const save = r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); } return r; };
  e.respondWith(own
    ? fetch(e.request, { cache: 'no-cache' }).then(save).catch(() => caches.match(e.request))
    : caches.match(e.request).then(m => m || fetch(e.request).then(save)));
});
