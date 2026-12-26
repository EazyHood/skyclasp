const cachePrefix='skyclasp-v1-'+new URL(self.registration.scope).pathname+'-';
const id=cachePrefix+'38b8daf39efdc9';
const names=["index.html","app.css","bird.svg","basin.png","barlow.woff2","grotesk.woff2","mono.woff2","app.js","encoder.js","credits.txt"];
const urls=names.map(s=>new URL(s,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(id);
  await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(cachePrefix)&&k!==id)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const scope=new URL(self.registration.scope);
  if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
  const file=u.pathname===scope.pathname?'index.html':u.pathname.slice(scope.pathname.length);
  if(!names.includes(file))return;
  e.respondWith(caches.open(id).then(c=>c.match(new URL(file,scope))).then(r=>r||fetch(e.request)));
});
