const cacheName = 'take-a-break-v2';
const essential = [
  './', './style.css?v=2', './app.js?v=2', './products.js?v=2', './full-menu.js?v=2', './soundmotion.js?v=1',
  './receipt.js?v=2', './receipt.css?v=2',
  './assets/menu/mascarpone.webp', './assets/brand.webp',
  './assets/pancakes.webp', './assets/tartare.webp', './assets/latte.webp', './assets/burger.webp',
  './assets/berries.webp', './assets/raspberry.webp', './assets/avocado.webp', './assets/sprouts.webp',
  './assets/beet.webp', './assets/ginger.webp', './assets/icon-192.png', './assets/icon-512.png',
  './fonts/dm-sans-latin-wght-normal.woff2', './fonts/bodoni-moda-latin-wght-normal.woff2',
  './fonts/bodoni-moda-latin-wght-italic.woff2', './manifest.webmanifest'
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(essential)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((name) => name.startsWith('take-a-break-') && name !== cacheName)
    .map((name) => caches.delete(name)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match('./')));
    return;
  }
  event.respondWith(caches.open(cacheName).then(async (cache) => {
    const saved = await cache.match(event.request);
    if (saved) return saved;
    const response = await fetch(event.request);
    if (response.ok && event.request.url.startsWith(new URL('assets/menu/', self.registration.scope).href)) {
      // Cache the catalogue assets as they are viewed, without preloading the full menu.
      try { await cache.put(event.request, response.clone()); } catch {}
    }
    return response;
  }));
});
