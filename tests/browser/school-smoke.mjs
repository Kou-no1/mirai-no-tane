import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {chromium} from "playwright";
const origin="http://127.0.0.1:8765";
const server=spawn("python3",["-m","http.server","8765","--bind","127.0.0.1"],{stdio:"ignore"});
let browser;
async function ready(){for(let i=0;i<60;i++){try{if((await fetch(origin)).ok)return;}catch{}await new Promise(r=>setTimeout(r,200));}throw Error("HTTP server not ready");}
async function waitHeading(page,name){await page.getByRole("heading",{name,exact:true}).first().waitFor({state:"visible"});}
async function go(page,hash){await page.goto(origin+"/#"+hash);await page.locator("#main h1").first().waitFor({state:"visible"});}
async function noOverflow(page){const dims=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(dims.scroll<=dims.width+2,"horizontal overflow "+JSON.stringify(dims));}
try{
 await ready();browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1366,height:900}});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(()=>{if(!localStorage.getItem("mirai-no-tane:v1"))localStorage.setItem("mirai-no-tane:v1",JSON.stringify({version:1,stage:"p56",favorites:["teacher"],notes:{teacher:{reason:"既存の研究理由",facts:"旧ノートの事実",challenge:"旧ノートの工夫"}}}));});
 await go(page,"school");await waitHeading(page,"学校・探究学習");await noOverflow(page);
 await go(page,"school-new/poster:teacher");
 await page.getByRole("button",{name:"小学6年",exact:true}).click();
 await page.locator("#school-title").fill("学校の仕事を研究");
 await page.getByRole("button",{name:"教材を作る",exact:true}).click();
 await page.waitForURL(/#school-record\/work-1$/);
 await page.locator("#school-field-facts").fill("児童が自分で調べた事実");
 await page.getByRole("button",{name:"研究ノートから空欄に転記",exact:true}).click();
 assert.equal(await page.locator("#school-field-facts").inputValue(),"児童が自分で調べた事実");
 assert.equal(await page.locator("#school-field-reason").inputValue(),"既存の研究理由");
 await page.reload();await page.locator("#school-field-facts").waitFor();assert.equal(await page.locator("#school-field-facts").inputValue(),"児童が自分で調べた事実");
 await page.getByRole("link",{name:"印刷プレビューを見る",exact:true}).click();
 await page.locator(".school-paper").waitFor();assert.match(await page.locator(".school-paper").innerText(),/児童が自分で調べた事実/);
 const pdf=await page.pdf({preferCSSPageSize:true,printBackground:false});assert.equal(pdf.subarray(0,4).toString(),"%PDF");
 await go(page,"worksheet/poster-p56");await page.locator(".school-paper.paper-blank").waitFor();assert.doesNotMatch(await page.locator(".school-paper").innerText(),/児童が自分で調べた事実|既存の研究理由/);
 const blankPDF=await page.pdf({preferCSSPageSize:true});assert.ok(blankPDF.length>1000);
 await go(page,"school-new/slides:teacher");await page.getByRole("button",{name:"教材を作る",exact:true}).click();await page.waitForURL(/#school-record\/work-2$/);
 await page.locator("#school-field-reason").fill("発表の問い");
 await page.getByRole("link",{name:"発表を始める →",exact:true}).click();await page.locator("#slide-view").waitFor();assert.match(await page.locator("#slide-view").innerText(),/発表の問い/);
 await page.getByRole("button",{name:"次へ →",exact:true}).click();assert.match(await page.locator("#slide-view .slide-header").innerText(),/2 \/ 6/);
 await go(page,"school-new/passport");await page.getByRole("button",{name:"高校3年",exact:true}).click();await page.getByRole("button",{name:"教材を作る",exact:true}).click();await page.waitForURL(/#school-record\/work-3$/);
 await page.locator("#school-field-growth").fill("自分の変化");await go(page,"school-passport");await page.getByText("自分の変化",{exact:true}).waitFor();assert.match(await page.locator(".school-timeline").innerText(),/高校3年/);
 await go(page,"school-lesson/junior-before");await page.locator(".lesson-table").waitFor();assert.match(await page.locator(".school-paper").innerText(),/50分/);
 await page.setViewportSize({width:360,height:800});await go(page,"school");await noOverflow(page);
 await go(page,"school-new/interview");await page.locator("#school-title").waitFor();await noOverflow(page);
 await go(page,"worksheet/interview-p12");await page.locator(".school-paper").waitFor();await noOverflow(page);
 assert.deepEqual(errors,[]);
 console.log("School browser smoke: desktop + 360px viewport, old note import, record reload, blank print, PDF generation, presentation, passport, lesson view passed");
}finally{if(browser)await browser.close();server.kill();}
