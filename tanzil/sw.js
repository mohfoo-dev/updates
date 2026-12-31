// نسخة الصفحة تبقى على الهاتف فتفتح بلا إنترنت. البيانات لا تُخزَّن هنا.
const V="8",F=["./","index.html","app.js","jsqr.js","p-r.woff2","p-b.woff2","icon-192.png","icon-180.png","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&!x.startsWith("j")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.startsWith(new URL("./",location).pathname))return;
  e.respondWith((async()=>{const c=await caches.open(V),k=e.request.mode==="navigate"?"./":e.request;try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),4000),r=await fetch(e.request.mode==="navigate"?"./":e.request,{signal:ctl.signal,cache:"no-cache"});clearTimeout(t);if(r.ok)c.put(k,r.clone());return r}catch(x){return await c.match(k)||Response.error()}})())});
