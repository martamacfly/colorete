// Funciona sin conexión: primero intenta la red (para tener siempre la última versión)
// y si no hay, usa la copia guardada.
const CACHE = 'colorete-v14';
const FILES = ['./', 'index.html', 'css/styles.css', 'js/app.js', 'js/drawings.js', 'js/store.js', 'js/photo.js', 'js/stats.js', 'img/banner.png',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    // «no-cache»: pregunta siempre al servidor si hay algo nuevo, sin fiarse de la copia
    // de 10 minutos del navegador (si no ha cambiado, el servidor no lo vuelve a mandar).
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
