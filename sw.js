// =========================================================================
// 雪嶺藍冰・新疆冬春家族手帳 V6.0 — Offline-First Service Worker (sw.js)
// Ensures itinerary, checklists, and SOS emergency numbers work completely
// offline in remote Xinjiang areas (Hemu / Kanas / Taxkorgan).
// =========================================================================

const CACHE_NAME = "xinjiang-techo-v6-2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./og-cover.jpg",
  "./js/v5_data.js",
  "./js/v5_engine.js",
  "./js/v5_views.js",
  "./src/config/affiliate.js",
  "./src/services/priceProvider.js",
  "./src/data/xinjiang_winter.js",
  "./src/data/pov_route_data.json",
  "./src/data/pov_loader.js",
  "./js/v6_app.js",
  "./js/v6_pov_upgrade.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  // Network-first for same-origin app assets with seamless offline cache fallback
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((m) => m || caches.match("./index.html")))
    );
  }
});
