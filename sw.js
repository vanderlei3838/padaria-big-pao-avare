const CACHE='padaria-big-pao-v4-aba-administracao';
const ASSETS=['./','./index.html','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable-512.png','./assets/apple-touch-icon.png','./assets/fotos/bolo-calda.jpg','./assets/fotos/bolo-fresquinho.jpg','./assets/fotos/bolo-no-pote.jpg','./assets/fotos/bolo-recheado.jpg','./assets/fotos/bolos-caseiros.jpg','./assets/fotos/bomba-sonho.jpg','./assets/fotos/brigadeiro-morango.jpg','./assets/fotos/cafe-manha.jpg','./assets/fotos/cestas.jpg','./assets/fotos/cookies.jpg','./assets/fotos/doces-donuts-bombas.jpg','./assets/fotos/donuts-mms.jpg','./assets/fotos/enroladinho.jpg','./assets/fotos/mercearia.jpg','./assets/fotos/mini-donuts.jpg','./assets/fotos/morango-amor.jpg','./assets/fotos/natal-sobremesas.jpg','./assets/fotos/panetone.jpg','./assets/fotos/pao-frances.jpg','./assets/fotos/pizza-sexta.jpg','./assets/fotos/pudim.jpg','./assets/fotos/sonho.jpg','./assets/fotos/torta-banana.jpg','./assets/fotos/torta-maracuja.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
