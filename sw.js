const C='cartes-v1';
const F=['./','index.html','styles.css','app.js','manifest.webmanifest','icon-180.png','icon-512.png','https://cdn.jsdelivr.net/npm/jszip@3.10.2/dist/jszip.min.js','https://cdn.jsdelivr.net/npm/fzstd@0.1.1/umd/index.js','https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/sql-wasm.js','https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/sql-wasm.wasm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cartes-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));