/* Speed Car Rental — service worker (offline support + installable app)
   Design & Developed by www.zvyii.com
   After changing any file, raise VERSION so phones pick up the new files. */
const VERSION = 'speed-v1.2.0';
const CORE = `${VERSION}-core`, PAGES = `${VERSION}-pages`, IMG = `${VERSION}-img`, API = `${VERSION}-api`;
const PRECACHE = [
  './', 'index.html', 'cars.html', 'booking.html', 'saved.html', 'contact.html', 'destinations.html', 'services.html',
  'about.html', 'reviews.html', 'faq.html', 'offline.html', 'style.css', 'app.js', 'manifest.webmanifest',
  'logo-box.jpg', 'favicon.ico', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trim(name, max) {
  const c = await caches.open(name), keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

/* pages: try network first (fresh prices), fall back to the saved copy, then the offline page */
async function page(req) {
  try {
    const res = await fetch(req);
    if (res.ok) { const c = await caches.open(PAGES); c.put(req, res.clone()); trim(PAGES, 80); }
    return res;
  } catch (err) {
    return (await caches.match(req, { ignoreSearch: true })) || (await caches.match('offline.html'));
  }
}

/* css / js / own images: show the saved copy at once, refresh it in the background */
async function staleWhileRevalidate(req, name, max) {
  const c = await caches.open(name), hit = await c.match(req);
  const net = fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { c.put(req, res.clone()); if (max) trim(name, max); }
    return res;
  }).catch(() => hit);
  return hit || net;
}

/* Wikipedia photo look-ups: network first, saved copy when offline */
async function networkFirst(req, name) {
  const c = await caches.open(name);
  try { const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }
  catch (err) { return (await c.match(req)) || Response.error(); }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') return e.respondWith(page(req));
  if (url.origin === location.origin) return e.respondWith(staleWhileRevalidate(req, CORE));
  if (/(^|\.)wikipedia\.org$/.test(url.hostname) && url.pathname.includes('/api.php')) return e.respondWith(networkFirst(req, API));
  if (/upload\.wikimedia\.org|commons\.wikimedia\.org|fonts\.(googleapis|gstatic)\.com/.test(url.hostname))
    return e.respondWith(staleWhileRevalidate(req, IMG, 150));
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
