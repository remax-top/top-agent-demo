// REMAX TOP — апп-ын бүрхүүлийг хадгална. Өгөгдөл (Supabase) кэшлэхгүй, үргэлж шинээр татна.
const CACHE = 'top-crm-v1';  // remax-top.github.io домэйныг бусад хуудастай хуваалцдаг тул нэрийг ялгав
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase, CDN — шууд сүлжээгээр
  // HTML: эхлээд сүлжээ (шинэ хувилбар), сүлжээгүй бол хадгалсныг
  if (e.request.mode === 'navigate' || u.pathname.endsWith('.html')) {
    e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put('./index.html', c)); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request)));
});
