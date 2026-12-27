const C='qaleen-v1';
const LIB=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap'];
const keep=async(req,res)=>{if(res.ok||res.type==='opaque'){const c=await caches.open(C);await c.put(req,res.clone())}return res};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./',...LIB])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith(fetch(r).then(x=>keep(r,x)).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||caches.match('./')));return}
 if(['cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>keep(r,x))))});
