import { readdirSync, writeFileSync } from "node:fs";
const files = [
	"./",
	"index.html",
	"book.svg",
	"hills.svg",
	"manifest.webmanifest",
	...readdirSync("dist/assets").map((x) => "assets/" + x),
];
writeFileSync(
	"dist/sw.js",
	`const name='ilmraah-shell-${Date.now()}',files=${JSON.stringify(files)}
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(async()=>{const c=await caches.open('ilmraah-lessons');if(await c.match('pack.json')){await c.add('pack.json?v=2');await c.delete('pack.json')}await self.skipWaiting()}))
self.onactivate=e=>e.waitUntil(Promise.all([clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ilmraah-shell-')&&k!==name).map(k=>caches.delete(k))))]))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request.mode==='navigate'?new URL('./index.html',self.registration.scope).href:e.request,{ignoreVary:true}).then(r=>r||fetch(e.request)))}`,
);


