// Ne World service worker: makes the site installable as an app.
// Network first (news must always be fresh); the cached copy is only a fallback when offline.
const CACHE = 'ne-world-v47';
const SHELL = ['./', './index.html', './i18n.js', './app.js', './app.css', './d3.min.js', './topojson-client.min.js', './world-110m.json', './manifest.webmanifest', './icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;   // TfL, fonts, Telegram: straight to the network
  // pages, app code and data: always ask the server (no stale copy from the browser's HTTP cache)
  const fresh = req.mode === 'navigate' || /\/(index\.html|app\.js|app\.css|sw\.js)?(\?|$)/.test(new URL(req.url).pathname + '?') || req.url.includes('/data/');
  e.respondWith(fetch(fresh ? req.url : req, fresh ? { cache: 'no-cache', credentials: 'same-origin' } : undefined).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
