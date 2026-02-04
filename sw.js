const CACHE_NAME = "fisica-iema-v1";

const FILES = [
  "index.html",
  "manifest.json",
  "jogos/jogo-memoria.html",
  "jogos/notacao-cientifica.html",
  "simulacoes/simulacao-mu.html"
];

self.addEventListener("install", e=>{
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache=>cache.addAll(FILES))
  );
});

self.addEventListener("fetch", e=>{
  e.respondWith(
    caches.match(e.request).then(res=>res || fetch(e.request))
  );
});
