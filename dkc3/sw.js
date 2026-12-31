const CACHE='dkc3-shell-11.0.0',BASE=new URL('./',self.location.href),core='/npm/@wasm-gaming/snes9x-wasm@0.3.1/dist/snes9x/';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(['./index.html','./manifest.webmanifest','./icon192.png','./icon512.png','./jogo.bin?v=4'].map(x=>new Request(new URL(x,BASE),{cache:'reload'})));
 await Promise.allSettled(['snes9x.js','snes9x.wasm'].map(f=>c.add('https://cdn.jsdelivr.net'+core+f)));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith('dkc3-shell-')&&k!==CACHE)await caches.delete(k)
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET')return;
 const local=u.href.startsWith(BASE.href),nav=local&&req.mode==='navigate';
 if(!local&&!(u.origin==='https://cdn.jsdelivr.net'&&u.pathname.startsWith(core)))return;
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 if(nav){try{const r=await fetch(req,{cache:'no-cache'});if(r.ok)return r}catch{}return await c.match('./index.html')||Response.error()}
 const key=local?req:new Request(u.href),old=await c.match(key);
 if(old)return old;
 const r=await fetch(req);if(r.ok&&r.type!=='opaque')await c.put(key,r.clone());return r
 })())
});
