/* Giu mot ban trong may de mo duoc khi khong co mang */
var KHO="sochibo4khong-v1";
var DS=["./","./index.html","./bieu-192.png","./bieu-512.png","./manifest.json"];
self.addEventListener("install",function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(KHO).then(function(c){
    return Promise.all(DS.map(function(u){return c.add(u).catch(function(){})}))
  }));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){if(k!==KHO)return caches.delete(k)}))
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  var q=e.request;
  if(q.method!=="GET")return;
  if(new URL(q.url).origin!==self.location.origin)return;
  e.respondWith(
    fetch(q).then(function(r){
      if(r&&r.status===200){var c=r.clone();caches.open(KHO).then(function(k){k.put(q,c)})}
      return r;
    }).catch(function(){
      return caches.match(q).then(function(m){
        return m||caches.match("./index.html")||caches.match("./");
      });
    })
  );
});
