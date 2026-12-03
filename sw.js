const CACHE="moji-no-tane-v1.1.0";
const ASSETS=["./","./index.html","./style.css","./data.js","./core.js","./plus.js","./app.js","./vendor/qrcode.js","./manifest.webmanifest","./favicon.svg","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("moji-no-tane-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request,url=new URL(req.url);if(req.method!=="GET"||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
if(req.mode==="navigate"){event.respondWith(fetch(req).catch(()=>caches.match("./index.html")));return}
event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok&&ASSETS.some(p=>new URL(p,self.registration.scope).href===url.href)){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res})))});
