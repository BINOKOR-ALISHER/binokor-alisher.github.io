// Табель Бинокор — служебный скрипт приложения (нужен, чтобы Chrome предлагал «Установить»).
// Ничего не хранит: данные всегда с сервера. Только страница — на случай плохой связи.
const C = 'vaqtida-v1';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png']))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C).map((x) => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // сервер табеля — всегда напрямую
  e.respondWith(fetch(e.request).then((r) => { const x = r.clone(); caches.open(C).then((c) => c.put(e.request, x)); return r; }).catch(() => caches.match(e.request)));
});
