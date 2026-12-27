const C = 'pickbright-1';
// The first visit loads before this worker is in charge, so store the page and the files it names now.
async function shell() {
  const c = await caches.open(C), res = await fetch('/', { cache: 'no-cache' }); if (!res.ok) throw new Error('shell ' + res.status);
  const html = await res.clone().text(); await c.put('/', res);
  await c.addAll(['/data/meta.json', ...new Set(html.match(/\/assets\/[\w.-]+\.(?:js|css|webp)/g))]);
}
self.addEventListener('install', (e) => e.waitUntil(shell().then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('pickbright-') && k !== C && k !== I).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
const keep = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(C).then((c) => c.put(req, copy)).catch(() => {}); } return res; };
const I = 'pickbright-photos';
async function photo(req) {
  const c = await caches.open(I), hit = await c.match(req.url); if (hit) return hit;
  const res = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
  if (res.ok) { await c.put(req.url, res.clone()).catch(() => {}); const ks = await c.keys(); if (ks.length > 500) await Promise.all(ks.slice(0, 100).map((k) => c.delete(k))); }
  return res;
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (/^images\.open(food|beauty)facts\.org$/.test(u.hostname)) return e.respondWith(photo(e.request));
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname === '/geo') return;
  const fixed = /^\/(assets|wasm|ocr|cut)\//.test(u.pathname);
  e.respondWith(fixed ? caches.match(e.request, { ignoreVary: true }).then((r) => r || fetch(e.request).then((x) => keep(e.request, x))) : fetch(e.request).then((x) => keep(e.request, x)).catch(async () => (await caches.match(e.request, { ignoreVary: true })) || (e.request.mode === 'navigate' && (await caches.match('/'))) || Response.error()));
});
