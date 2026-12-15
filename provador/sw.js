// Service worker do app Joy Ótica.
// - Página principal: busca na rede primeiro (para ver sempre a versão nova) e usa o cache se estiver sem internet.
// - Bibliotecas do provador (three.js, MediaPipe) e ícones: usa o cache primeiro, para abrir rápido e funcionar offline.
const VERSAO = 'joy-otica-v1';
const ESSENCIAIS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ESSENCIAIS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

const BIBLIOTECAS = ['cdn.jsdelivr.net', 'storage.googleapis.com'];

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((resp) => { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put('./index.html', copia)); return resp; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  if (url.origin === self.location.origin || BIBLIOTECAS.includes(url.hostname)) {
    e.respondWith(
      caches.match(req).then((emCache) => emCache || fetch(req).then((resp) => {
        if (resp.ok || resp.type === 'opaque') { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(req, copia)); }
        return resp;
      }))
    );
  }
});
