/* ============================================================
   VERSAO DO JOGO — troque este numero sempre que atualizar
   o index.html (ex.: 'v1' -> 'v2'). E o que faz os celulares
   baixarem a versao nova em vez da guardada em cache.
   ============================================================ */
const CACHE = 'rei-e-rainha-3-v2';

const ARQUIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ARQUIVOS); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(nomes){
      return Promise.all(nomes.map(function(n){
        if(n !== CACHE) return caches.delete(n);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  e.respondWith(
    caches.match(e.request).then(function(resp){
      return resp || fetch(e.request);
    })
  );
});
