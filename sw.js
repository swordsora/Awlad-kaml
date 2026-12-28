const C='ak-84cd8027',P=["/","/index.html","/app.js","/app.css","/manifest.webmanifest","/apple-touch-icon.png","/icon.svg","/pwa-192x192.png","/pwa-512x512.png","/pwa-maskable-512x512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(P)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ak-')&&n!==C&&n!=='ak-fonts').map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open('ak-fonts').then(async c=>await c.match(r)||fetch(r).then(s=>(c.put(r,s.clone()),s))));
if(u.origin!==location.origin)return;
if(r.mode==='navigate')return e.respondWith(fetch(r).catch(()=>caches.match('/index.html')));
e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
