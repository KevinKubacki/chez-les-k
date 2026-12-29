/* Chez K : garde l'écran pour l'ouvrir sans réseau, prend la nouvelle version dès qu'il y en a une */
const V='chezk-2.21',F=['./','index.html','boot.js','app.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('chezk-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* document partagé depuis une autre appli : gardé sur le téléphone, l'appli demande où le ranger */
const pt=async r=>{try{const F=(await r.formData()).getAll('f').filter(f=>f&&f.size);await caches.delete('partage');const c=await caches.open('partage');for(let i=0;i<F.length;i++)await c.put('partage-'+i,new Response(F[i],{headers:{'Content-Type':F[i].type||'application/pdf','X-N':encodeURIComponent(F[i].name||'Document'),'X-T':String(Date.now())}}))}catch(x){}return Response.redirect('index.html?partage=1',303)};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method==='POST'&&u.origin===location.origin&&/\/partage$/.test(u.pathname))return e.respondWith(pt(e.request));if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const base=/\/(index\.html)?$|\/(boot|app)\.js$/.test(u.pathname);
 e.respondWith(caches.open(V).then(async c=>{const k=base?u.pathname.replace(/\/$/,'/index.html'):e.request;if(base){try{const r=await Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,3500))]);if(r.ok){c.put(k,r.clone());return r}}catch(x){}return(await c.match(k))||(await c.match(u.pathname.split('/').pop()||'index.html'))||fetch(e.request)}
  const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))});
