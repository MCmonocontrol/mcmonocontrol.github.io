// MC Monocontrol: guarda la app en el celular para que abra al instante y sin internet. Lo genera preparar-web.js.
const CACHE = "monocontrol-1.0.78-a8d1cfc8d4";
const ARCHIVOS = ["./","app-06359e5dc0.js","logo.jpg","iconos.woff2","gf-1.woff2","gf-2.woff2","gf-3.woff2","gf-4.woff2","gf-5.woff2","gf-6.woff2","gf-7.woff2","gf-8.woff2","gf-9.woff2","apple-touch-icon.png","icon-192.png","icon-512.png","icon-maskable-512.png","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('monocontrol-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Solo archivos de la propia app (GET del mismo sitio). La sincronización (Google) nunca pasa por acá.
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // La página se pide primero a internet (siempre la última versión publicada) y solo si no hay conexión, o
  // tarda más de 3 s, se usa la guardada. Antes se abría siempre la guardada y un iPhone quedó trabado en
  // una versión vieja sin tomar las nuevas.
  if (req.mode === 'navigate') {
    const guardada = () => caches.match('./', { cacheName: CACHE }).then((r) => r || caches.match('./'));
    e.respondWith(new Promise((listo) => {
      let resuelto = false;
      const usar = (r) => { if (!resuelto && r) { resuelto = true; listo(r); } };
      const t = setTimeout(() => guardada().then(usar), 3000);
      fetch(req, { cache: 'no-cache' }).then((r) => { if (r && r.ok) { clearTimeout(t); usar(r); } else throw new Error(); })
        .catch(() => { clearTimeout(t); guardada().then((r) => usar(r || Response.error())); });
    }));
    return;
  }
  e.respondWith(caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then((r) => r || fetch(req)));
});
