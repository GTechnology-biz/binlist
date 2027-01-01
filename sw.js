'use strict';
const NAME='binlist-pages-static-1';
const ASSETS=['./index.html','./app.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const store=await caches.open(NAME);
  await store.addAll(ASSETS);
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('binlist-pages-static-')&&k!==NAME)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const cache=await caches.open(NAME);
    if(req.url===new URL('./binlist-offline-check',self.registration.scope).href){
      const present=await Promise.all(ASSETS.map(asset=>cache.match(asset)));
      return new Response(present.every(Boolean)?'binlist-ready':'incomplete');
    }
    const local=await cache.match(req.mode==='navigate'?'./index.html':req,{ignoreSearch:true});
    return local||fetch(req);
  })());
});
