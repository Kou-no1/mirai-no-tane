const CACHE="mirai-no-tane-v0.16.2",ASSETS=["./","./index.html","./styles.css","./app.mjs","./core.mjs","./compass-v3.mjs","./compass-bank.mjs","./learning-map.mjs","./adventure-data.mjs","./adventure.mjs","./town-art.mjs","./visuals.mjs","./visual-manifest.mjs","./practice-games.mjs","./career-simulations.mjs","./school-data.mjs","./school.mjs","./school-ui.mjs","./path-data.mjs","./path-state.mjs","./path-ui.mjs","./life-data.mjs","./life-state.mjs","./life-ui.mjs","./future-data.mjs","./future-ui.mjs","./future-meeting-data.mjs","./future-meeting.mjs","./future-meeting-ui.mjs","./future-studio-data.mjs","./future-studio.mjs","./future-studio-ui.mjs","./future-classroom-data.mjs","./future-classroom-ui.mjs","./job-deep-data.mjs","./job-deep-ui.mjs","./job-deep-visuals.mjs","./career-entry-data.mjs","./career-entry-ui.mjs","./career-map.mjs","./career-guide.mjs","./career-guide-ui.mjs","./work-lab.mjs","./work-lab-ui.mjs","./career-tour.mjs","./career-tour-ui.mjs","./project-data.mjs","./project-state.mjs","./project-ui.mjs","./career-video.mjs","./career-media-ui.mjs","./project-audit-data.mjs","./project-audit-state.mjs","./project-audit-ui.mjs","./decision-data.mjs","./decision-state.mjs","./decision-ui.mjs","./journey-data.mjs","./journey-state.mjs","./journey-ui.mjs","./growth-data.mjs","./growth-state.mjs","./growth-ui.mjs","./workplace-data.mjs","./workplace-state.mjs","./workplace-ui.mjs","./discovery-passport.mjs","./discovery-passport-ui.mjs","./learning-hub-data.mjs","./learning-hub-state.mjs","./learning-hub-ui.mjs","./storage-session.mjs","./usage-guide.mjs","./usage-guide-ui.mjs","./editorial-status.mjs","./editorial-ui.mjs","./data/jobs.json","./manifest.webmanifest","./assets/icon.svg","./assets/visuals/hero-career-town.webp"];
const scopedCache=CACHE+"@"+encodeURIComponent(self.registration.scope),scope=new URL(self.registration.scope);
// Install a complete version; do not take over an open tab mid-session.
self.addEventListener("install",event=>event.waitUntil((async()=>{const cache=await caches.open(scopedCache);try{await cache.addAll(ASSETS.map(p=>new Request(new URL(p,scope),{cache:"reload"})));}catch(error){await caches.delete(scopedCache);throw error;}})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{const suffix="@"+encodeURIComponent(self.registration.scope);await Promise.all((await caches.keys()).filter(k=>k.startsWith("mirai-no-tane-")&&k.endsWith(suffix)&&k!==scopedCache).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);if(req.method!=="GET"||url.origin!==scope.origin||!url.href.startsWith(scope.href)||req.headers.has("range")||/\.mp4$/i.test(url.pathname))return;
 const isShell=url.pathname===scope.pathname||url.pathname===new URL("index.html",scope).pathname;
 if(req.mode==="navigate"&&!isShell)return;
 event.respondWith((async()=>{
  const cache=await caches.open(scopedCache);
  if(req.mode==="navigate"){const shell=await cache.match(new URL("index.html",scope));return shell||fetch(req);}
  const hit=await cache.match(req);if(hit)return hit;
  const response=await fetch(req);
  if(response.ok&&response.status===200&&/\.(webp|vtt)$/i.test(url.pathname)&&!url.search){try{await cache.put(req,response.clone());}catch{}}
  return response;
 })());
});
