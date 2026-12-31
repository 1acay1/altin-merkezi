// Çevrimdışı açılış + bildirim. Sayfa önce ağdan alınır, ağ yoksa saklanan sürüm açılır.
const AD = 'altin-2', D = ['./', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(D)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const ag = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); } return r; }), sakli = () => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : undefined));
  // zayıf şebekede 4 saniyeden fazla bekletme, saklanan sürümü aç
  e.respondWith(new Promise((tamam, olmadi) => { const z = setTimeout(() => sakli().then(r => r && tamam(r)), 4000); ag.then(r => { clearTimeout(z); tamam(r); }, h => { clearTimeout(z); sakli().then(r => r ? tamam(r) : olmadi(h)); }); }));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
