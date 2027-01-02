const CACHE_NAME = "codev-grid-v7";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=7.8",
  "./script.js?v=7.7",
  "./firebase-table.js?v=7.0",
  "./images/logo.svg?v=7",
  "./images/codev-brand.png",
  "./images/favicon.png",
  "./images/HG.png"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        STATIC_ASSETS.map((url) =>
          fetch(new Request(url, { cache: "no-store" }))
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      )
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("codev-grid-") && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && (res.status === 200 || res.type === "opaque")) {
          caches.open(CACHE_NAME).then((c) => c.put(req, res.clone())).catch(() => {});
        }
        return res;
      }).catch(() => Response.error()))
    );
    return;
  }

  // Instant Cache-First + background refresh for splash/logo assets
  if (/\.(png|jpg|jpeg|svg|webp|ico)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        const net = fetch(req).then((res) => {
          if (res && res.ok) caches.open(CACHE_NAME).then((c) => c.put(req, res.clone())).catch(() => {});
          return res;
        }).catch(() => null);
        return cached || net;
      })
    );
    return;
  }

  event.respondWith(
    fetch(req, { cache: "no-store" })
      .then((res) => {
        if (res && res.ok) caches.open(CACHE_NAME).then((c) => c.put(req, res.clone())).catch(() => {});
        return res;
      })
      .catch(async () => (await caches.match(req, { ignoreSearch: true })) || (req.mode === "navigate" ? await caches.match("./index.html") : null) || Response.error())
  );
});
