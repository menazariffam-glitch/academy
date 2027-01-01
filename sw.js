/* Casino Academy - service worker.
   Goal: the app opens with no network, and gets fresh files as soon as the
   network is back.

   Strategy
   - App shell (same origin): network first, cached copy as the offline fallback.
     Network first on purpose: a new content.js or app.js must win immediately
     when the device is online. The cache is only for when the network fails.
   - Lessons API (script.google.com): network first, last good answer cached,
     served back offline. Cached under a key without the cache-buster and
     without the JSONP callback name, so one entry serves every call; when it is
     served to a JSONP <script> the callback name is rewritten to the one asked for.
   - Anything else: straight to the network.

   Test hook: the page can postMessage {type:'ca-test-offline', on:true} to make
   the worker behave as if the network is gone. It only ever turns the network
   off for the worker; it never writes anything.
*/

var CACHE = 'ca-shell-v2';
var SHELL = ['./', './index.html', './app.js', './content.js', './config.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
var TEST_OFFLINE = false;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () { });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'ca-test-offline') TEST_OFFLINE = !!d.on;
});

function offline() { return TEST_OFFLINE; }

function canonical(u) { var x = new URL(u); return x.origin + x.pathname; }

function isApi(url) { return /(^|\.)script\.google\.com$/.test(url.host); }

function normalize(url) {
  var u = new URL(url);
  u.searchParams.delete('_');
  u.searchParams.delete('callback');
  return u.toString();
}

function callbackOf(url) {
  try { return new URL(url).searchParams.get('callback') || ''; } catch (e) { return ''; }
}

function rewriteCallback(text, cb) {
  if (!cb) return text;
  return String(text).replace(/^[\s\S]*?\(/, cb + '(');
}

function networkFirstShell(req) {
  if (offline()) return fromCache(req);
  return fetch(req).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(canonical(req.url), copy); }).catch(function () { });
    }
    return res;
  }).catch(function () { return fromCache(req); });
}

function fromCache(req) {
  return caches.match(canonical(req.url)).then(function (hit) {
    if (hit) return hit;
    return caches.match(req, { ignoreSearch: true });
  }).then(function (hit) {
    if (hit) return hit;
    if (req.mode === 'navigate') {
      return caches.match('./index.html', { ignoreSearch: true }).then(function (page) {
        return page || caches.match('./', { ignoreSearch: true });
      }).then(function (page) { return page || offlinePage(); });
    }
    return Promise.reject(new Error('offline'));
  });
}

function offlinePage() {
  return new Response('<!doctype html><meta charset="utf-8"><title>Casino Academy</title>' +
    '<body style="background:#0f1216;color:#e8edf2;font:16px Tahoma,Arial,sans-serif;padding:40px;text-align:center">' +
    '<h2 style="color:#d4af37">أكاديمية الكازينو</h2><p>مفيش نت، والصفحة مش محفوظة على الجهاز لسه.</p>' +
    '<p>افتح التطبيق مرة واحدة والنت شغال، وبعدها هيفتح من غيره.</p></body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

function networkFirstApi(req) {
  var key = normalize(req.url);
  var cb = callbackOf(req.url);
  if (offline()) return fromApiCache(key, cb);
  return fetch(req).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(key, copy); }).catch(function () { });
    }
    return res;
  }).catch(function () { return fromApiCache(key, cb); });
}

function fromApiCache(key, cb) {
  return caches.match(key).then(function (hit) {
    if (!hit) return Promise.reject(new Error('offline'));
    if (!cb) return hit;
    return hit.text().then(function (t) {
      return new Response(rewriteCallback(t, cb), { headers: { 'Content-Type': 'application/javascript; charset=utf-8' } });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin === self.location.origin) { e.respondWith(networkFirstShell(req)); return; }
  if (isApi(url)) { e.respondWith(networkFirstApi(req)); return; }
});
