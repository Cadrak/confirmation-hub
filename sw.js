/* Solea Confirmation Hub — autor y propietario: Andres F. © 2026 Andres F. */
/* Service worker mínimo para poder instalar el hub como app. No guarda nada en caché:
   el hub siempre se carga fresco desde GitHub Pages (cada publicación se ve al instante). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* red normal */ });
