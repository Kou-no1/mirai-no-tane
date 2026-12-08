import assert from "node:assert/strict";
import fs from "node:fs/promises";import path from "node:path";import {spawn} from "node:child_process";import {chromium} from "playwright";
const out=path.resolve(process.env.MIRAI_JOURNEY_EVIDENCE||"/tmp/mirai-journey-evidence"),origin="http://127.0.0.1:8792";
const server=spawn("python3",["-m","http.server","8792","--bind","127.0.0.1"],{stdio:"ignore"});let browser;const stats=[];
const widths=[320,375,390,768,1024,1440];
const seed={version:1,stage:"p34",notes:{teacher:{facts:"合成テスト用の旧記録"}},careerTour:{active:"food"},adventure:{games:{packing:{values:[4,4,4],completedAt:"2026/12/08"}},visited:["market"]},workLab:{results:{"farm-basic":{selections:["leaf","bean","flower"],date:"2026/12/08",reflection:"合成テスト"}}}};
async function capture(p,route,label,selector,w,h){
 await p.setViewportSize({width:w,height:h});await p.goto(origin+"/#"+route);await p.locator(selector).first().waitFor();
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(img=>img.getBoundingClientRect().top<innerHeight).map(img=>img.decode().catch(()=>{})));});
 const detail=await p.evaluate(selector=>{const el=document.querySelector(selector),r=el.getBoundingClientRect();const links=[...el.querySelectorAll("a[href],button:not([disabled])")].map(a=>{const b=a.getBoundingClientRect();return {text:a.textContent.trim(),width:Math.round(b.width),height:Math.round(b.height)};});return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,top:Math.round(r.top),links};},selector);
 stats.push({route,label,width:w,height:h,...detail});assert.ok(detail.overflow<=2,label);assert.ok(detail.links.every(l=>l.width>=44&&l.height>=44),label+" touch targets");
 if([375,1440].includes(w))await p.screenshot({path:path.join(out,label+"-"+w+".png"),fullPage:true,animations:"disabled"});
}
try{
 await fs.mkdir(out,{recursive:true});for(let i=0;i<60;i++){try{if((await fetch(origin)).ok)break;}catch{}await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch();const p=await browser.newPage({viewport:{width:375,height:812},reducedMotion:"reduce",serviceWorkers:"block"}),errors=[];p.on("pageerror",e=>errors.push(e.message));
 await p.addInitScript(seed=>{if(!localStorage.getItem("mirai-no-tane:v1"))localStorage.setItem("mirai-no-tane:v1",JSON.stringify(seed));},seed);
 for(const w of widths){await capture(p,"explore","gate",".journey-district-grid",w,812);await capture(p,"town-zone/nature","nature-zone",".journey-zone-grid",w,812);await capture(p,"place/zoo","zoo-arrival",".journey-arrival",w,812);await capture(p,"game/packing","previous-record",".journey-receipt",w,812);}
 await capture(p,"explore","landscape-gate",".journey-district-grid",844,390);
 await p.goto(origin+"/#game/packing");await p.locator(".journey-receipt").waitFor();assert.equal(await p.locator(".journey-receipt-fresh").count(),0);await p.locator('[data-action="practice-check"]').click();await p.locator(".journey-receipt-fresh").waitFor();assert.match(await p.locator(".journey-live").innerText(),/きろくを たしかめたよ|体験の記録を確認したよ/);assert.equal(await p.locator(".journey-live").evaluate(el=>getComputedStyle(el).animationName),"none");await p.setViewportSize({width:375,height:812});await p.screenshot({path:path.join(out,"confirmed-record-mobile.png"),fullPage:true,animations:"disabled"});
 await p.reload();await p.locator(".journey-receipt").waitFor();assert.equal(await p.locator(".journey-receipt-fresh").count(),0);
 // Monochrome and image failure: no user data, a new isolated browser context.
 const mono=await browser.newPage({viewport:{width:375,height:812},reducedMotion:"reduce",serviceWorkers:"block"});mono.on("pageerror",e=>errors.push(e.message));await mono.addInitScript(seed=>localStorage.setItem("mirai-no-tane:v1",JSON.stringify({...seed,mono:true})),seed);await mono.route("**/*.webp",r=>r.abort());await mono.goto(origin+"/#explore");await mono.locator(".journey-district").first().waitFor();assert.ok(await mono.locator("body").evaluate(el=>el.classList.contains("mono")));await mono.screenshot({path:path.join(out,"mono-image-failure.png"),fullPage:true,animations:"disabled"});await mono.locator('.journey-district[href="#town-zone/nature"]').focus();await mono.keyboard.press("Enter");await mono.locator(".journey-zone-place").first().waitFor();
 assert.deepEqual(errors,[]);
 await fs.writeFile(path.join(out,"measurements.json"),JSON.stringify({scope:"Synthetic Chromium tests only. No real user records. Human visual review and device testing remain separate.",states:stats},null,2));console.log("Town evidence: "+stats.length+" measured states; synthetic screenshots, monochrome, image-failure, keyboard and reduced motion.");
}finally{if(browser)await browser.close();server.kill();}
