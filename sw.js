// Little Fun Park service worker: plays offline after the first visit.
// Serves the saved copy right away and quietly fetches a fresh one for next time.
// Change CACHE when you publish a new version so old files are cleared.
const CACHE = 'fun-park-v2';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/favicon-64.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin && !FONT_HOSTS.includes(url.hostname)) return;

  const network = fetch(req);
  const refresh = network.then(res => {
    if (res.ok || res.type === 'opaque') {
      const copy = res.clone();
      return caches.open(CACHE).then(cache => cache.put(req, copy));
    }
  }).catch(() => {});
  event.waitUntil(refresh);

  event.respondWith(
    caches.match(req).then(hit => hit || network.catch(() =>
      req.mode === 'navigate' ? caches.match('./index.html') : Response.error()
    ))
  );
});
