// Démo : rend la page installable, garde une copie pour l'ouvrir sans réseau, et ouvre la démo quand on touche une notification.
'use strict';
var CACHE = 'demo-v1';
var PAGE = new URL('./', self.location).href;

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (c) { return c.add(PAGE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// La page vient du réseau (et la copie est mise à jour) ; sans réseau, la dernière copie.
self.addEventListener('fetch', function (event) {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).then(function (r) {
    var copy = r.clone();
    caches.open(CACHE).then(function (c) { c.put(PAGE, copy); });
    return r;
  }).catch(function () { return caches.match(PAGE); }));
});
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if ('focus' in list[i]) return list[i].focus();
    return self.clients.openWindow(PAGE);
  }));
});
