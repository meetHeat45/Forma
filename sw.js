const CACHE_PREFIX = 'forma-money-planner-';
const CACHE_NAME = `${CACHE_PREFIX}v12-motion-refinement`;
const BASE = new URL('./', self.registration.scope);
const url = path => new URL(path, BASE).href;
const APP_SHELL = [
  url('./'), url('index.html'), url('offline.html'), url('manifest.json'),
  url('icon-192.png'), url('icon-512.png'),
  url('icon-192-maskable.png'), url('icon-512-maskable.png'),
  url('og-preview.png')
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async asset => {
      try {
        const response = await fetch(asset, { cache: 'reload' });
        if (response.ok) await cache.put(asset, response);
      } catch (_) { /* Optional asset failure must not prevent install. */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const requestURL = new URL(request.url);
  if (requestURL.origin !== self.location.origin || !requestURL.href.startsWith(BASE.href)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, fresh.clone());
          await cache.put(url('index.html'), fresh.clone());
        }
        return fresh;
      } catch (_) {
        return (await caches.match(request)) || (await caches.match(url('index.html'))) || (await caches.match(url('offline.html'))) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, fresh.clone());
      }
      return fresh;
    } catch (_) { return Response.error(); }
  })());
});
