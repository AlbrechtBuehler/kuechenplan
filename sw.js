/* Küchenplan – Service Worker
   Hält die App selbst (Seite, Icons, Schrift) auf dem Gerät, damit sie ohne Netz startet.
   Die Daten (plan.json, status.json) laufen NICHT hierüber: die App hält ihren letzten
   Stand selbst im localStorage und gleicht ihn mit dem privaten Daten-Repo ab.
   Strategie: aus dem Speicher ausliefern, im Hintergrund nachladen. Eine neue Version
   der App erscheint damit beim übernächsten Öffnen. Bei jeder Änderung an der App
   VERSION hochzählen, sonst bleiben alte Dateien liegen. */
const VERSION = 'kp-2026-11-29-2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  if (!own && !FONT_HOSTS.includes(url.hostname)) return; // GitHub-API und alles andere: nicht anfassen
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: own });
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => hit || (req.mode === 'navigate' ? cache.match('index.html') : undefined));
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
