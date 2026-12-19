// Gerado por scripts/web-pwa.mjs
const CACHE = 'otica-mxurqvwi';
const CASCA = ["./","./index.html","./manifest.webmanifest","./_expo/static/js/web/index-6b383c308ff9c8f031fb055fd544ef6f.js","./_expo/static/js/web/index-bfb73c5901c39e72c3d291ffd098dbfc.js","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./icones/favicon-32.png","./icones/icone-192.png","./icones/icone-512.png","./icones/icone-apple-180.png","./icones/icone-mascara-512.png"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CASCA)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // câmera, MediaPipe e leitor vêm de fora: não passam por aqui
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return res; })));
});
