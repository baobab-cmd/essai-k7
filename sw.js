// Purpose: fait marcher l'app sans internet. app/ vient de la mémoire du téléphone, jamais du réseau. 2026-12-24
const COQ='k7-coquille',APP='k7-app',POL='k7-polices',R=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil(caches.open(COQ).then(c=>c.addAll(['./','manifest.webmanifest','icone-180.png','icone-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(POL).then(async c=>await c.match(e.request.url)||fetch(e.request).then(r=>{c.put(e.request.url,r.clone());return r})));
 if(u.origin!==R.origin||!u.pathname.startsWith(R.pathname))return;
 const f=u.pathname.slice(R.pathname.length);
 if(f.startsWith('app/'))return e.respondWith(caches.open(APP).then(c=>c.match(u.origin+u.pathname)).then(r=>r||(e.request.mode==='navigate'?Response.redirect(R.href):new Response('',{status:404}))));
 if(f==='version.json'||f==='app.bin')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(COQ).then(c=>c.put(e.request.url,k))}return r},()=>caches.open(COQ).then(c=>c.match(e.request.url,{ignoreSearch:true}))));
});
