// Keeps one complete copy of the game on the phone, so it opens without a connection. A new version is fetched whole and takes over the next time the app is opened.
const CACHE = 'neyshabur-406c343db0', FILES = ["./","city/city.json","city/tiles0.json","city/tiles1.json","city/tiles2.json","city/tiles3.json","city/tiles4.json","city/tiles5.json","fonts.css","fonts/vazirmatn-arabic-wght-normal.woff2","fonts/vazirmatn-extra-wght-normal.woff2","fonts/vazirmatn-latin-ext-wght-normal.woff2","fonts/vazirmatn-latin-wght-normal.woff2","game.js","icon-180.png","icon-192.png","icon-512.png","install.js","manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('neyshabur-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => e.request.mode === 'navigate' ? c.match('./') : c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
