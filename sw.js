const CACHE_NAME = 'fsp-flashcards-v4';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './data/decks.js',
  './data/cards-physik.js',
  './data/cards-mathe.js',
  './data/cards-deutsch.js',
  './data/blitz-curated.js',
  './js/math-render.js',
  './js/storage.js',
  './js/blitz-generators.js',
  './js/modes-quizlet.js',
  './js/modes-blitz.js',
  './js/app.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.ok && e.request.url.startsWith(self.location.origin)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
