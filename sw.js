// Service worker : l'app fonctionne hors-ligne (utile pendant les coupures).
// Fichiers de l'app : réseau d'abord, puis cache. Polices : cache d'abord. Tuiles de carte : réseau seulement.
const VERSION = 'ansanm-v4';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'css/tokens.css', 'css/journal.css', 'css/components.css', 'css/v2.css',
  'js/app.js', 'js/store.js', 'js/i18n.js', 'js/data.js', 'js/places-more.js', 'js/icons.js', 'js/art.js', 'js/ui.js', 'js/applepay.js', 'js/geo.js', 'js/photos.js',
  'js/views/discover.js', 'js/views/booking.js', 'js/views/map.js', 'js/views/myisland.js', 'js/views/cart.js', 'js/views/infos.js', 'js/views/resident.js', 'js/views/passport.js', 'js/views/onboard.js',
  'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css', 'icons/icon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('index.html'))),
    );
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      })),
    );
  }
});
