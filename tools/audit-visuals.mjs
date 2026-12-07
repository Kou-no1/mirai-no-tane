import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath,pathToFileURL} from "node:url";
import {webpSize} from "./audit-images.mjs";
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
export function readManifest(root=ROOT){
 const source=fs.readFileSync(path.join(root,"visual-manifest.mjs"),"utf8");
 const match=/^export const VISUAL_ASSETS = (\[[\s\S]*\]);\s*$/.exec(source);
 if(!match)throw Error("Invalid visual manifest");
 const rows=JSON.parse(match[1]);if(!Array.isArray(rows))throw Error("Manifest must be an array");return rows;
}
export function assetInfo(buffer,spec){
 const {width,height}=webpSize(buffer),[w,h]=spec.aspectRatio.split(":").map(Number);
 if(width<spec.minWidth||height<spec.minHeight||Math.abs(width*h-height*w)>Math.max(w,h))throw Error("Invalid dimensions or aspect ratio");
 if(buffer.length>spec.maxBytes)throw Error("Asset too large");
 return {width,height,bytes:buffer.length,sha256:createHash("sha256").update(buffer).digest("hex")};
}
export const BASE_VISUAL_CHECKS=["subject","quality","text-and-logo","appropriateness"];
export const DEEP_VISUAL_CHECKS=[...BASE_VISUAL_CHECKS,"tools","safety","anatomy","stereotypes"];
export const visualChecks=a=>a?.id?.startsWith("deep-")?DEEP_VISUAL_CHECKS:BASE_VISUAL_CHECKS;
export function auditVisuals(root=ROOT){
 const rows=readManifest(root),issues=[],seen=new Set(),hashes=new Set(),summary={total:rows.length,pending:0,staged:0,approved:0};
 for(const a of rows){
  if(!a||!/^[-a-z0-9]+$/.test(a.id)||seen.has(a.id)){issues.push("Invalid or duplicate visual id");continue;}seen.add(a.id);
  if(a.path!=="assets/visuals/"+a.id+".webp"||a.generator!=="GPT Images"||!["pending","staged","approved"].includes(a.status)||!a.prompt||!a.label||!a.spec||!["3:2","4:3"].includes(a.spec.aspectRatio)||!Number.isInteger(a.spec.minWidth)||!Number.isInteger(a.spec.minHeight)||!Number.isInteger(a.spec.maxBytes)){issues.push(a.id+": invalid metadata");continue;}
  summary[a.status]++;
  const filename=path.join(root,a.path);
  if(a.status==="pending"){if(fs.existsSync(filename))issues.push(a.id+": pending asset present; register it");continue;}
  try{
   const info=assetInfo(fs.readFileSync(filename),a.spec);
   if(!a.asset||Object.keys(info).some(k=>a.asset[k]!==info[k]))issues.push(a.id+": asset metadata mismatch");
   if(hashes.has(info.sha256))issues.push(a.id+": duplicate image bytes");hashes.add(info.sha256);
   if(!a.generationId)issues.push(a.id+": missing generation identifier");
   if(a.status==="approved"&&(!a.review?.reviewer||!a.review?.date||!a.review?.passed||!visualChecks(a).every(k=>Array.isArray(a.review?.checks)&&a.review.checks.includes(k))))issues.push(a.id+": missing documented human/visual review");
  }catch(e){issues.push(a.id+": "+e.message);}
 }
 return {summary,issues};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const result=auditVisuals();console.log(JSON.stringify(result,null,2));if(result.issues.length)process.exitCode=1;
}
