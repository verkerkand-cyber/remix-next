/* REMIX-NEXT-APP-1 wrapper cache. The games themselves are cached by /remix-games/next/sw.js */
const C='rnapp-1'; const URLS=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(URLS).catch(()=>{}))); });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rnapp-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put(new URL(r.url).pathname.endsWith('/')?'./':r,cp)); } return res; }).catch(()=>caches.match(new URL(r.url).pathname.endsWith('/')?'./':r))); });
