const prefix = 'potrebpedia-' + self.registration.scope + '-';
const cacheName = prefix + 'v6';
const files = [
  'index.html', 'catalog.css', 'catalog.js', 'offers.js', 'products.js', 'extended.js', 'drink_wines.js',
  'wine-drink.html', 'prompts.html', 'prompts.js', 'deep_research.html', 'ПотребПедия.html', 'offline.js',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  ...'aji2.webp gar.webp gr.jpg mil.webp mou.jpg r.png s.jpg set.jpg w.png d_arione.webp d_mossiere.webp d_riunite.webp'.split(' ').map(name => 'photos/' + name)
];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  await cache.addAll(files.map(file => new Request(new URL(file,self.registration.scope),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  url.search = url.hash = '';
  if (url.href === self.registration.scope) url.pathname += 'index.html';
  const cache = caches.open(cacheName);
  const network = fetch(request, {cache:'no-cache'});
  event.waitUntil(network.then(async response => {
    if (response.ok && !response.redirected && response.type === 'basic')
      { const copy = response.clone(); await (await cache).put(url.href, copy); }
  }).catch(() => {}));
  event.respondWith((async () => {
    const fallback = await (await cache).match(url.href);
    try {
      const result = await Promise.race([network, new Promise(resolve => setTimeout(resolve, 2500))]);
      return result?.ok ? result : fallback || result || await network;
    } catch {
      return fallback || Response.error();
    }
  })());
});
