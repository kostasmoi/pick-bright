const C = 'pickbright-1';
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(['/', '/data/meta.json'])).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('pickbright-') && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
const keep = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(C).then((c) => c.put(req, copy)).catch(() => {}); } return res; };
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname === '/geo') return;
  const fixed = /^\/(assets|wasm|ocr)\//.test(u.pathname);
  e.respondWith(fixed ? caches.match(e.request).then((r) => r || fetch(e.request).then((x) => keep(e.request, x))) : fetch(e.request).then((x) => keep(e.request, x)).catch(async () => (await caches.match(e.request)) || (e.request.mode === 'navigate' && (await caches.match('/'))) || Response.error()));
});
