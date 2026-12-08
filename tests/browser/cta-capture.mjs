import fs from "node:fs/promises";import assert from "node:assert/strict";import path from "node:path";import {spawn} from "node:child_process";import {chromium} from "playwright";
const [baselineDir,outArg]=process.argv.slice(2);if(!baselineDir||!outArg)throw Error("Usage: node tests/browser/cta-capture.mjs <baseline directory> <output directory>");
const out=path.resolve(outArg),origins=["http://127.0.0.1:8780","http://127.0.0.1:8781"];
const servers=[baselineDir,process.cwd()].map((dir,i)=>spawn("python3",["-m","http.server",String(8780+i),"--bind","127.0.0.1","--directory",dir],{stdio:"ignore"}));let browser;
const sizes=[[320,740],[375,812],[390,844],[768,1024],[1024,768],[1440,900],[844,390]];
const results=[];
async function ready(origin){for(let i=0;i<60;i++){try{if((await fetch(origin)).ok)return;}catch{}await new Promise(r=>setTimeout(r,150));}throw Error("HTTP server failed");}
try{await fs.mkdir(out,{recursive:true});await Promise.all(origins.map(ready));browser=await chromium.launch();for(const [i,origin] of origins.entries()){
 const label=i?"after":"before";
 for(const [w,h] of sizes){
  const p=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,reducedMotion:"reduce"});
  await p.addInitScript(()=>{localStorage.setItem("mirai-no-tane:v1",JSON.stringify({version:1,stage:"p12"}));});
  const errors=[];p.on("pageerror",e=>errors.push(e.message));await p.goto(origin+"/#home");
  await p.locator(i?".career-action":".tile").first().waitFor();await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(el=>el.getBoundingClientRect().top<innerHeight).map(el=>el.decode().catch(()=>{})));});
  const stats=await p.evaluate(i=>{const ratio=(fg,bg)=>{const lum=s=>{const [r,g,b]=s.match(/[\d.]+/g).slice(0,3).map(x=>{const v=Number(x)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*r+.7152*g+.0722*b;};let a=lum(fg),b=lum(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);};const cards=[...document.querySelectorAll(i?".career-action":".tile")],ctas=i?[...document.querySelectorAll(".career-cta")]:[document.querySelector(".hero a.primary")].filter(Boolean);return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,viewportHeight:innerHeight,firstActionTop:Math.round(ctas[0].getBoundingClientRect().top),cards:cards.length,actions:ctas.map(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {label:el.textContent.trim(),width:Math.round(r.width),height:Math.round(r.height),contrast:Number(ratio(s.color,s.backgroundColor).toFixed(2))};})};},i);
  results.push({label,width:w,height:h,...stats,errors});
  await p.screenshot({path:path.join(out,label+"-"+w+"x"+h+".png"),fullPage:true,animations:"disabled"});await p.close();
  if(i){assert.equal(stats.cards,5);assert.ok(stats.overflow<=2);assert.ok(stats.actions.every(x=>x.width>=48&&x.height>=48&&x.contrast>=4.5));assert.deepEqual(errors,[]);}
 }
 }
 const p=await browser.newPage({viewport:{width:375,height:812},reducedMotion:"reduce"});await p.addInitScript(()=>localStorage.setItem("mirai-no-tane:v1",JSON.stringify({version:1,stage:"p12",mono:true})));await p.route("**/*.webp",r=>r.abort());await p.goto(origins[1]+"/#home");await p.locator(".career-action").first().waitFor();await p.locator(".career-action").first().focus();await p.screenshot({path:path.join(out,"after-mono-image-failure.png"),fullPage:true,animations:"disabled"});await p.keyboard.press("Enter");await p.locator(".interest-card").first().waitFor();await p.close();
 await fs.writeFile(path.join(out,"measurements.json"),JSON.stringify({scope:"Chromium internal automated checks only; visual review and real user testing remain separate.",results},null,2));console.log("Captured "+results.length+" before/after viewport states.");
}finally{if(browser)await browser.close();for(const s of servers)s.kill();}
