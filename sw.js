const CACHE_NAME = 'caribori-v4';
const ASSETS = [
  'index.html',
  'hours.html',
  'menu.html',
  'order.html',
  'contact.html',
  'styles.css',
  'script.js',
  'img/espresso-menu.jpg',
  'img/croissant.jpg',
  'img/affogato.jpg',
  'img/avocado-toast.jpg',
  'img/frappuccino.jpg',
  'img/tiramisu.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((key) => key !== CACHE_NAME && caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const acceptHeader = req.headers.get('accept') || '';
  const isHTML = req.mode === 'navigate' || acceptHeader.includes('text/html');
  const isCSS = acceptHeader.includes('text/css') || req.destination === 'style';
  const isJS = acceptHeader.includes('application/javascript') || req.destination === 'script';

  if (isHTML) {
    // Network-first for pages to prevent stale HTML
    event.respondWith(
      fetch(req)
        .then((networkResponse) => {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          return networkResponse;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Network-first for CSS and JS to avoid stale styles/scripts
  if (isCSS || isJS) {
    event.respondWith(
      fetch(req)
        .then((networkResponse) => {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          return networkResponse;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Cache-first for static assets
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((networkResponse) => {
        const clone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        return networkResponse;
      });
    })
  );
});
