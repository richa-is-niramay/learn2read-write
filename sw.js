'use strict';
// Offline support for Akshar. Bump VERSION whenever any file below changes,
// so phones download the new version once and then work offline again.
const VERSION = 'akshar-v20';
const ASSETS = [
  './',
  'index.html',
  'privacy.html',
  'css/app.css',
  'css/doc.css',
  'js/cards.js',
  'js/app.js',
  'manifest.webmanifest',
  'fonts/baloo2-devanagari.woff2',
  'fonts/baloo2-latin.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  // All-or-nothing: if any file fails to download, the old version keeps working.
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' })))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('akshar-') && k !== VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// The page asks for this only while the learner is on the home screen.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // The quiet backup and the teacher's dashboard always go to the network, never to the saved copy.
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin')) return;

  // Cache first: the app opens instantly and never needs the network.
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === 'navigate') {
      const shell = await cache.match('index.html');
      if (shell) return shell;
    }
    return fetch(req);
  })());
});
