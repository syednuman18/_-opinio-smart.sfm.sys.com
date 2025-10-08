self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("opinio-cache").then(cache => {
      return cache.addAll([
        "/_opinio-smart.sfm.sys.com/",
        "/_opinio-smart.sfm.sys.com/index.html",
        "/_opinio-smart.sfm.sys.com/admin.html",
        "/_opinio-smart.sfm.sys.com/result.html",
        "/_opinio-smart.sfm.sys.com/manifest.json",
        "/_opinio-smart.sfm.sys.com/icons/icon-192.png",
        "/_opinio-smart.sfm.sys.com/icons/icon-512.png"
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});