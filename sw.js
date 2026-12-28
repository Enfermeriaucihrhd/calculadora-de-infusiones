const prefix='uci-infusions-'+self.registration.scope+'-', version=prefix+'3f1c4f493fca';
const files=['index.html','manifest.webmanifest','uci-192.png','uci-512.png','uci-180.png'].map(n=>new URL(n,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const path=new URL(e.request.url);path.search='';const url=path.href===self.registration.scope?files[0]:path.href;if(files.includes(url))e.respondWith(caches.open(version).then(async c=>(await c.match(url))||fetch(e.request)))});
