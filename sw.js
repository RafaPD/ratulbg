/* Offline support for Rulebook Shelf.
   Pages and scripts: network first (so new rules show up right away), cached copy when offline.
   Photos and fonts: cache first. The app asks for every game file and photo to be cached after the first visit. */
const VERSION = "shelf-v2";
const CORE = [
  "./", "index.html", "manifest.webmanifest", "assets/styles.css", "assets/markdown.js", "assets/i18n.js", "assets/figures.js",
  "assets/icons.js", "assets/qr.js", "assets/img/credits.js", "assets/img/photos.js", "games/intros.js", "assets/glossary.js",
  "assets/features.js", "assets/app.js", "games/manifest.js", "assets/app-icons/icon-192.png",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", e => {
  if (!e.data || e.data.type !== "precache" || !Array.isArray(e.data.urls)) return;
  e.waitUntil(caches.open(VERSION).then(async c => {
    for (const u of e.data.urls) { try { if (!(await c.match(u))) await c.add(u); } catch (err) {} }
  }));
});
const isStatic = url => /\.(webp|png|jpe?g|svg|woff2?)$/i.test(url.pathname) || url.hostname.endsWith("gstatic.com") || url.hostname === "fonts.googleapis.com";
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  if (!same && !isStatic(url)) return;
  if (isStatic(url)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  // "no-cache" revalidates with the server (a cheap 304 when nothing changed), so edits show up on the next reload.
  e.respondWith(fetch(req, { cache: "no-cache" }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
