/* Guarda en el equipo los archivos que no cambian para que la app abra al instante. */
const C='le-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const estatico=(u.origin===location.origin&&/\/(fx|logos)\//.test(u.pathname))||/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host);
 if(estatico){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&!r.headers.get('range'))c.put(r,res.clone());return res}))));return}
 if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith(fetch(r).then(res=>{caches.open(C).then(c=>c.put(r,res.clone()));return res}).catch(()=>caches.match(r)))}
});
