// Service worker: cache-first agar game bisa dimainkan offline.
// Naikkan CACHE_VERSION setiap kali file game diubah agar pemain mendapat versi baru.
const CACHE_VERSION = 'kedai-gupuh-v1';

const PRECACHE = [
  "./",
  "index.html",
  "manifest.json",
  "assets/images/branding/icon-192.png",
  "assets/images/branding/icon-512.png",
  "assets/images/branding/icon.svg",
  "css/animations.css",
  "css/base.css",
  "css/components.css",
  "css/layout.css",
  "js/app.js",
  "js/art/common.js",
  "js/art/customers.js",
  "js/art/equipment.js",
  "js/art/food.js",
  "js/audio.js",
  "js/config.js",
  "js/day.js",
  "js/difficulty.js",
  "js/drag-drop.js",
  "js/game-clock.js",
  "js/menu.js",
  "js/orders.js",
  "js/queue.js",
  "js/state.js",
  "js/stations/burger.js",
  "js/stations/common.js",
  "js/stations/dessert.js",
  "js/stations/drinks.js",
  "js/stations/fried-food.js",
  "js/stations/hotdog.js",
  "js/stations/index.js",
  "js/stations/pizza.js",
  "js/storage.js",
  "js/ui/dialogs.js",
  "js/ui/fx.js",
  "js/ui/hud.js",
  "js/ui/menu.js",
  "js/ui/queue-view.js",
  "js/ui/station-navigation.js",
  "js/ui/stations-view.js",
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first; file lain yang berhasil diambil (mis. BGM di assets/audio/) ikut disimpan
// sehingga tersedia offline setelah pertama kali dimuat.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res.ok && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error()));
    })
  );
});
