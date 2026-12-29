import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {chromium} from "playwright";
import {reviewHtml} from "../../tools/export-image-review.mjs";
import {JOB_CHECKS} from "../../tools/import-image-batch.mjs";

const browser=await chromium.launch();
try{
 const page=await browser.newPage({offline:true});
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 const base64=await page.evaluate(()=>{
  const c=document.createElement("canvas");
  c.width=160;c.height=120;
  return c.toDataURL("image/webp").split(",")[1];
 });
 const rows=Array.from({length:35},(_,i)=>({
  item:{id:"job-"+(i+1),asset:{width:160,height:120,bytes:Buffer.from(base64,"base64").length,sha256:i.toString(16).padStart(64,"0")}},
  label:"パン職人 "+(i+1),keys:JOB_CHECKS,base64
 }));
 const report={schemaVersion:1,kind:"image-review-report",reviewer:"<b>前任</b>",reviewedAt:"2000-01-01",rightsChecked:true,
  items:rows.map(({item,keys})=>({id:item.id,sha256:item.asset.sha256,checks:Object.fromEntries(keys.map(k=>[k,true])),note:"確認中",decoded:true,passed:true}))};
 const el=s=>page.locator(s);
 const upload=async(data,accept=true)=>{
  if(accept!==null)page.once("dialog",d=>accept?d.accept():d.dismiss());
  await el("#resume").setInputFiles({name:"review-report.json",mimeType:"application/json",buffer:Buffer.from(typeof data==="string"?data:JSON.stringify(data))});
  await page.waitForFunction(()=>!document.querySelector("#resume").disabled);
 };
 const enter=async()=>{
  await el("#reviewer").fill("担当");
  await el("#rights").check();
 };
 const ready=()=>page.waitForFunction(()=>![...document.querySelectorAll(".decode")].some(e=>e.textContent.includes("確認中")));
 const open=async data=>{
  await page.goto("about:blank");
  await page.setContent(reviewHtml(data));
  await ready();
 };
 const blocked=()=>el("#approve").isDisabled();
 await open(rows);
 assert.ok(await el("#restored").isHidden());
 await enter();
 await el("#date").fill("2001-01-01");
 await el("textarea").first().fill("保持");
 await el("[data-check]").first().check();
 for(const [data,accept,expected] of [
  [report,false,/取り消し/],
  ["{",null,/形式または枚数/],
  [{...report,items:report.items.with(34,{...report.items[34],sha256:"x"})},null,/1件.*job-35/],
  [{...report,items:report.items.with(34,{...report.items[34],note:42})},null,/確認項目またはメモ/]
 ]){
  await upload(data,accept);
  assert.match(await el("#message").innerText(),expected);
  assert.equal(await el("#reviewer").inputValue(),"担当");
  assert.equal(await el("#date").inputValue(),"2001-01-01");
  assert.ok(await el("#rights").isChecked());
  assert.equal(await el("textarea").first().inputValue(),"保持");
  assert.equal(await el("[data-check]:checked").count(),1);
  assert.ok(await el("#restored").isHidden());
 }
 for(let i=0;i<2;i++){
  await upload({...report,reconfirm:true});
  assert.equal(await el("#reviewer").inputValue(),"");
  assert.equal(await el("#date").inputValue(),await page.evaluate(()=>new Date().toLocaleDateString("sv-SE")));
  assert.equal(await el("#rights").isChecked(),false);
  assert.equal(await el("#reconfirm").isChecked(),false);
  assert.match(await el("#reference").innerText(),/<b>前任<\/b>.*2000-01-01/);
  assert.equal(await el("#reference b").count(),0);
  assert.equal(await el("textarea").last().inputValue(),"確認中");
  await enter();
  assert.ok(await blocked());
  await el("#reconfirm").check();
  assert.equal(await blocked(),false);
  await el("#date").fill("2002-02-02");
 }
 const download=page.waitForEvent("download");
 await el("#report").click();
 const saved=JSON.parse(await readFile(await (await download).path(),"utf8"));
 assert.deepEqual(Object.keys(saved).sort(),Object.keys(report).sort());
 assert.deepEqual(saved.items,report.items);
 await upload(saved);
 assert.equal(await el("#reconfirm").isChecked(),false);
 const last=el("article").last();
 const box=last.locator("[data-check]").first();
 for(const width of [320,390,768,1366]){
  await page.setViewportSize({width,height:width===320?720:844});
  await box.uncheck();
  await el("article").first().locator("[data-check]").first().uncheck();
  await el("#next").click();
  assert.match(await el("#message").innerText(),/^1枚目「パン職人 1」/);
  await page.keyboard.press("Space");
  await el("#next").click();
  assert.equal(await el("#message").innerText(),"35枚目「パン職人 35」");
  assert.ok(await box.evaluate(b=>b===document.activeElement));
  assert.equal(await last.getByRole("group",{name:"パン職人 35の確認項目"}).count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
   [...document.querySelectorAll("#bar button")].every(b=>b.offsetHeight>=44 && b.getBoundingClientRect().bottom<=innerHeight)));
  const visible=target=>target.evaluate(e=>{
   const r=e.getBoundingClientRect();
   return r.top>=0 && r.bottom<=document.querySelector("#bar").getBoundingClientRect().top;
  });
  assert.ok(await visible(box));
  const note=last.locator("textarea");
  await note.evaluate(e=>e.scrollIntoView({block:"center"}));
  assert.ok(await visible(note));
  if(process.env.REVIEW_SHOTS && width<=390)
   await page.screenshot({path:process.env.REVIEW_SHOTS+"/review-"+width+".png"});
  await box.check();
  await el("#next").click();
  assert.match(await el("#message").innerText(),/^全画像/);
 }
 await open([{...rows[0],base64:"AAAA"}]);
 await upload({...report,items:report.items.slice(0,1)});
 await enter();
 await el("#reconfirm").check();
 assert.ok(await blocked());
 await el("#next").click();
 assert.match(await el("#message").innerText(),/1枚目.*読み込み失敗/);
 // Hold decoding until after navigation to check both the pending and resolved notice.
 await page.goto("about:blank");
 await page.evaluate(()=>{
  const decode=HTMLImageElement.prototype.decode;
  const pending=new Promise(resolve=>{window.finishLoading=resolve;});
  HTMLImageElement.prototype.decode=function(){return pending.then(()=>decode.call(this));};
 });
 await page.setContent(reviewHtml([rows[0]]));
 await el("#next").click();
 assert.match(await el("#message").innerText(),/1枚目.*読み込みを確認中/);
 await page.evaluate(()=>window.finishLoading());
 await ready();
 assert.equal(await el("#message").innerText(),"1枚目「パン職人 1」");
 await enter();
 for(const field of await el("[data-check]").all())await field.check();
 assert.equal(await blocked(),false);
 assert.deepEqual(errors,[]);
 console.log("Offline image review passed: restore, guards, navigation and four widths");
}finally{await browser.close();}
