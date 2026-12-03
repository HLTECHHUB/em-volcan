// Emerson Mendoza panel – service worker
// Network first for the app files (always get the newest version), cached copy when offline.
// Supabase/data requests are never cached.
const CACHE = "em-panel-v3";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/logo.svg", "/logo-horizontal-white.svg", "/icon-192.png", "/icon-512.png", "/pipeline.js", "/business.js", "/pdf-lib.min.js", "/logo-horizontal.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("/index.html")))
  );
});
