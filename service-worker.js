/*
 * Gorlaeus Rooms service worker.
 * - App shell (page, config, icons): served from cache for a fast start, refreshed in the background.
 * - Room data (Apps Script JSON): network first; if offline or slow, the last saved copy.
 * Bump VERSION when you change files, so phones pick up the new version.
 * Set APP_VERSION in index.html to the same value (shown in the app header).
 */
const VERSION = 'v16';
const SHELL_CACHE = 'rooms-shell-' + VERSION;
const DATA_CACHE = 'rooms-data';          // kept across versions: it's the offline copy
const SHELL = [
  './',
  './index.html',
  './config.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
const NETWORK_TIMEOUT_MS = 10000;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(k => k.startsWith('rooms-shell-') && k !== SHELL_CACHE)
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Room data from Apps Script
  if (url.searchParams.get('format') === 'json' && url.pathname.endsWith('/exec')) {
    event.respondWith(dataNetworkFirst(req));
    return;
  }

  // Own files (app shell)
  if (url.origin === self.location.origin) {
    event.respondWith(shellStaleWhileRevalidate(req, event));
  }
});

async function dataNetworkFirst(req) {
  const cache = await caches.open(DATA_CACHE);
  const key = req.url;
  try {
    const res = await withTimeout(fetch(req), NETWORK_TIMEOUT_MS);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const body = await res.text();
    // Store a plain copy (Apps Script answers via a redirect; keep only the JSON).
    await cache.put(key, new Response(body, { headers: { 'Content-Type': 'application/json' } }));
    return new Response(body, { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    const saved = await cache.match(key);
    if (saved) {
      return new Response(await saved.text(), {
        headers: { 'Content-Type': 'application/json', 'X-From-Cache': '1' }
      });
    }
    return new Response(JSON.stringify({ error: 'Offline and no saved data yet.' }), {
      status: 503, headers: { 'Content-Type': 'application/json' }
    });
  }
}

async function shellStaleWhileRevalidate(req, event) {
  const cache = await caches.open(SHELL_CACHE);
  // Navigations (opening the app) always map to the cached index page.
  const key = req.mode === 'navigate' ? './index.html' : req;
  const cached = await cache.match(key, { ignoreSearch: true });
  const update = fetch(req)
    .then(res => { if (res.ok && res.type === 'basic') cache.put(key, res.clone()); return res; })
    .catch(() => null);
  if (cached) { event.waitUntil(update); return cached; }
  return (await update) || new Response('Offline', { status: 503 });
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(v => { clearTimeout(t); resolve(v); }, e => { clearTimeout(t); reject(e); });
  });
}
