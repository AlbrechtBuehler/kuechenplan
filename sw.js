/* Küchenplan ist umgezogen in den Meal Planner (29.11.2026).
   Dieser Service Worker räumt nur noch auf: den eigenen Speicher (kp-…) löschen und sich abmelden.
   Nur kp-Speicher: die anderen Apps unter albrechtbuehler.github.io teilen sich den Speicher. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kp-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate(c.url))));
});
