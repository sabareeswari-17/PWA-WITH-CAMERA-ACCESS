self.addEventListener("install", e =>{
    e.waitUnstill(
        caches.open("static").then(cache => {
            return cache.addAll(["./","./src/style.css","./image/logo.png"]);
        })
    );
});
self.addEventListener("fetch" , e => {
    console.log(`Intercepting fetch reques for: ${e.request.url}`);
 });
 