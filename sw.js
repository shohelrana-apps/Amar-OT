var C='amar-ot-v1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','manifest.json','icon-192.png'].concat(['app','auth','firestore'].map(function(n){return new Request('https://www.gstatic.com/firebasejs/10.12.2/firebase-'+n+'-compat.js',{mode:'no-cors'})})))}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);
if(e.request.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='www.gstatic.com'))return;
e.respondWith(fetch(e.request).then(function(r){if(r.ok||r.type==='opaque'){var x=r.clone();caches.open(C).then(function(c){c.put(e.request,x)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
