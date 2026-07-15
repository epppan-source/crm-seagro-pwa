/* ── Service Worker — CRM SEAGRO PWA Shell ──────────────────────────── */
var CACHE = 'crm-seagro-v1';
var SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) { return c.addAll(SHELL); })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

/* Estratégia: shell sempre do cache; GAS sempre da rede */
self.addEventListener('fetch', function(e) {
  var url = e.request.url;
  if (url.indexOf('script.google.com') !== -1) return; /* GAS vai pela rede */
  e.respondWith(
    caches.match(e.request).then(function(hit) {
      return hit || fetch(e.request);
    })
  );
});
