/* Funciona sin cobertura: sirve la copia guardada y la renueva cuando hay internet. */
const C='mi-jornada-a29e485cd9',F=['./','index.html','manifest.json','icono-180.png','icono-512.png','inter.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^(ligera|mi-jornada)-/.test(k)&&k!=C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
