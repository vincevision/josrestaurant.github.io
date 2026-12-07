/* Jo's menu PWA cache. Bump CACHE_VERSION when deploying changed assets. */
const CACHE_VERSION = "jos-menu-v4";
const BASE_PATH = new URL(self.registration.scope).pathname.replace(/\/$/, "");
const asset = (path) => `${BASE_PATH}${path}`;
const MENU_CACHE = `${CACHE_VERSION}-menu`;
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const IMAGE_CACHE = `${CACHE_VERSION}-images`;
const CORE = [asset("/menu/"), asset("/manifest.webmanifest"), asset("/icon.svg"), asset("/icons/icon-192.png"), asset("/icons/icon-512.png")];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const menuCache = await caches.open(MENU_CACHE);
      await Promise.allSettled(CORE.map((url) => menuCache.add(url)));

      try {
        const response = await fetch(asset("/menu/"), { cache: "reload" });
        if (response.ok) {
          await menuCache.put(asset("/menu/"), response.clone());
          const html = await response.text();
          const assets = [...html.matchAll(/(?:src|href)="([^"]*\/_next\/static\/[^"]+)"/g)].map((match) => match[1]);
          const staticCache = await caches.open(STATIC_CACHE);
          await Promise.allSettled([...new Set(assets)].map((url) => staticCache.add(new URL(url, self.location.origin).href)));
        }
      } catch {
        // The core shell is still useful when already cached.
      }

      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key.startsWith("jos-menu-") && !key.startsWith(CACHE_VERSION)).map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(`${BASE_PATH}/`)) return;
  if (url.pathname.startsWith(asset("/api/")) || url.pathname.startsWith(asset("/qr"))) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok && (url.pathname === asset("/menu/") || url.pathname === asset("/"))) {
            const cache = await caches.open(MENU_CACHE);
            await cache.put(url.pathname === asset("/") ? asset("/") : asset("/menu/"), response.clone());
          }
          return response;
        } catch {
          return (
            (await caches.match(request)) ||
            (await caches.match(asset("/menu/"))) ||
            new Response("Jo's menu is not available offline yet. Please reconnect and try again.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" },
            })
          );
        }
      })(),
    );
    return;
  }

  if (request.destination === "image" || url.pathname.startsWith(asset("/images/")) || url.pathname.startsWith(asset("/icons/"))) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(IMAGE_CACHE);
          await cache.put(request, response.clone());
        }
        return response;
      })(),
    );
    return;
  }

  if (url.pathname.includes("/_next/static/")) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(STATIC_CACHE);
          await cache.put(request, response.clone());
        }
        return response;
      })(),
    );
  }
});
