const CACHE_NAME = "v1_cache_geopwa_mco";

const appShellFiles = [
    "./",
    "./index.html",
    "./app.js",
    '/image/icon-192.png',
    '/image/icon-512.png',
    './manifest.webmanifest'
]


self.addEventListener("install", (event) => {
  console.log("SW: instalado");
  event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(appShellFiles);
        })
    .then(() => self.skipWaiting()) 
    );
});

self.addEventListener("activate", (event) => {
  console.log("SW: activado");
  return self.clients.claim();
});
