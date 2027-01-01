/* Casino Academy - service worker.
   Deliberately does not cache: the app must always get the newest content.js.
   It exists so the app is installable and opens offline-ish (network only). */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { /* network only, no cache */ });
