import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {chromium} from "playwright";
const origin="http://127.0.0.1:8769",server=spawn("python3",["-m","http.server","8769","--bind","127.0.0.1"],{stdio:"ignore"});let browser;
try{
 for(let i=0;i<60;i++){try{if((await fetch(origin)).ok)break;}catch{}await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch({headless:true});const p=await browser.newPage({viewport:{width:1366,height:900}});const errors=[];p.on("pageerror",e=>errors.push(e.message));await p.addInitScript(()=>{if(!localStorage.getItem("mirai-no-tane:v1"))localStorage.setItem("mirai-no-tane:v1",JSON.stringify({version:1,stage:"senior"}));});
 for(const [route,selector] of [["home",".hero"],["explore",".town-hero"],["place/school",".place-hero"],["path",".path-hero"],["life",".path-hero"],["school",".school-hero"]]){
  await p.goto(origin+"/#"+route);await p.locator(selector).waitFor();assert.equal(await p.locator("#main svg").count(),0);
  for(const img of await p.locator("#main img.generated-visual").all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert.ok(await img.evaluate(el=>el.naturalWidth>0));}
 }
 await p.goto(origin+"/#library");await p.locator("#search").waitFor();await p.getByRole("button",{name:"イラスト掲載済み",exact:true}).click();await p.locator("#results").waitFor();for(const img of await p.locator("#results img[data-image]").all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert.ok(await img.evaluate(el=>el.naturalWidth>=960));}assert.equal(await p.locator("#results .placeholder").count(),0);await p.locator('[data-action="illustrated"][data-id="all"]').click();
 await p.setViewportSize({width:360,height:800});await p.goto(origin+"/#home");await p.locator(".hero").waitFor();assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));assert.deepEqual(errors,[]);
 console.log("Raster visual smoke passed: six routes, no SVG art, visible registered images and responsive home");
}finally{if(browser)await browser.close();server.kill();}

// The CI visual suite also covers the standalone offline review page.
await import("./image-review-smoke.mjs");
