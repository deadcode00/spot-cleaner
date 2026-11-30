// Page files: newest from the network, saved copy when offline.
// Libraries and models: saved copy first, since their addresses are versioned.
const CACHE='spot-cleaner-1';
const SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const LIBS=['cdn.jsdelivr.net','storage.googleapis.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);if(e.request.method!=='GET')return;
  const lib=LIBS.includes(url.hostname);if(!lib&&url.origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE),saved=await cache.match(e.request,{ignoreSearch:!lib});
    if(lib&&saved)return saved;
    try{const res=await fetch(e.request);if(res.ok)cache.put(e.request,res.clone());return res}
    catch(err){if(saved)return saved;throw err}
  })());
});
