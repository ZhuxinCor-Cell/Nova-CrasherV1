const CACHE_NAME = 'nova-crasher-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/auth.js',
  '/js/whatsapp-sender.js',
  '/js/bug-core.js',
  '/js/premium.js',
  '/js/dashboard.js',
  '/js/music.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});