const version='eclipse-5-01',base=new URL('./',self.location).href
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','manifest.webmanifest','192.png','512.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eclipse-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url)
if(e.request.method!=='GET'||!['','index.html','192.png','512.png','manifest.webmanifest'].some(v=>base+v===u.origin+u.pathname))return
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request.mode==='navigate'?base:e.request,{ignoreSearch:true})))})
