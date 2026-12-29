/* Topo como app: siempre pide lo último a internet y solo usa la copia guardada si no hay conexión. */
const COPIA = 'topo-app-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('topo-app-') && k !== COPIA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || q.headers.has('range')) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(q);
      if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(COPIA).then(k => k.put(q, c)).catch(() => {})); }
      return r;
    } catch (err) {
      const g = await caches.match(q, {ignoreSearch: q.mode === 'navigate'});
      if (g) return g;
      throw err;
    }
  })());
});
