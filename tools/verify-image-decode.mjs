import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import {chromium} from "playwright";
const root=process.argv[2];
if(!root)throw Error("Usage: node tools/verify-image-decode.mjs <unpacked batch>");
const batch=JSON.parse(await fs.readFile(path.join(root,"batch.json"),"utf8"));
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({offline:true});
 for(const item of batch.items){
  const b=await fs.readFile(path.join(root,"images",item.kind,item.id+".webp"));
  const size=await page.evaluate(async src=>{const im=new Image();im.src=src;await im.decode();return [im.naturalWidth,im.naturalHeight];},"data:image/webp;base64,"+b.toString("base64"));
  assert.deepEqual(size,[item.asset.width,item.asset.height],item.id+" decoded dimensions");
  console.log("Decoded "+item.kind+"/"+item.id+": "+size.join("x"));
 }
}finally{await browser.close();}
