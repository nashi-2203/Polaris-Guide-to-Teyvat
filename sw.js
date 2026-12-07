const CACHE_NAME = "polaris-teyvat-shell-v19";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./builds.html",
  "./lore.html",
  "./lore-topic.html",
  "./lore-characters.html",
  "./lore-world-atlas.html",
  "./lore-topics.js",
  "./entry.html",
  "./build-entry.html",
  "./styles.css",
  "./app.js",
  "./atlas.js",
  "./build-data.js",
  "./character-data.js",
  "./character-lore.js",
  "./world-lore.js",
  "./entry.js",
  "./manifest.webmanifest",
  "./assets/polaris-app-icon.svg",
  "./assets/daylight-sky.svg",
  "./paimon.js",
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("polaris-teyvat-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(request)) || (await cache.match("./index.html")) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const network = fetch(request).then(response => {
      if (response && response.ok && response.type === "basic") cache.put(request, response.clone());
      return response;
    }).catch(() => cached);
    return cached || await network;
  })());
});
