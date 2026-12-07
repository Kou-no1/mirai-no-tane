import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath,pathToFileURL} from "node:url";
import {assetInfo,readManifest,auditVisuals,visualChecks} from "./audit-visuals.mjs";
import {auditImages} from "./audit-images.mjs";

export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
export const JOB_CHECKS=["subject","tools","safety","anatomy","stereotypes","text","similarity"];
export const VISUAL_CHECKS=["subject","quality","text-and-logo","appropriateness"];
const validId=x=>typeof x==="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);
const validDate=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x);
const jobSpec={aspectRatio:"4:3",minWidth:960,minHeight:720,maxBytes:450000};
const compactJobs=d=>'{\n  "schemaVersion": '+d.schemaVersion+',\n  "categories": '+JSON.stringify(d.categories,null,2)+',\n  "jobs": [\n'+d.jobs.map(j=>"    "+JSON.stringify(j)).join(",\n")+'\n  ]\n}\n';
const compactQueue=q=>"[\n"+q.map(j=>"  "+JSON.stringify(j)).join(",\n")+"\n]";

function readSafe(root,relative){
 const p=path.resolve(root,relative),r=fs.realpathSync(root),real=fs.realpathSync(p);
 if(!real.startsWith(r+path.sep)||!fs.statSync(real).isFile())throw Error("Invalid file: "+relative);
 return fs.readFileSync(real);
}
function safeOutput(root,relative){
 const p=path.resolve(root,relative);
 if(!p.startsWith(path.resolve(root)+path.sep))throw Error("Invalid destination");
 // Disallow symlinks on a write path.
 for(let part=p;part!==path.resolve(root);part=path.dirname(part)){
  if(fs.existsSync(part)&&fs.lstatSync(part).isSymbolicLink())throw Error("Symlink destination: "+relative);
 }
 return p;
}
function checkReview(item,record){
 const r=item.review;
 if(!r||r.status!=="passed"||typeof r.reviewer!=="string"||!r.reviewer.trim()||!validDate(r.reviewedAt))throw Error(item.id+": documented visual review required for approval");
 const keys=item.kind==="job"?JOB_CHECKS:visualChecks(record);
 if(!keys.every(k=>r.checks?.[k]===true))throw Error(item.id+": incomplete review checklist");
 return {status:"passed",reviewer:r.reviewer.trim().slice(0,100),reviewedAt:r.reviewedAt,checks:Object.fromEntries(keys.map(k=>[k,true]))};
}
function verifyCurrent(root){
 const issues=[...auditImages(root).issues,...auditVisuals(root).issues];
 if(issues.length)throw Error("Existing assets failed validation: "+issues.slice(0,5).join("; "));
}
export function planImageBatch(root,batchDir,{approve=false,replace=false,verify=true}={}){
 root=path.resolve(root);batchDir=path.resolve(batchDir);
 if(verify)verifyCurrent(root);
 const batch=JSON.parse(readSafe(batchDir,"batch.json").toString("utf8"));
 if(batch.schemaVersion!==1||!Array.isArray(batch.items)||batch.items.length<1||batch.items.length>100)throw Error("Invalid batch schema or count (1–100)");
 const data=JSON.parse(readSafe(root,"data/jobs.json").toString("utf8")),queue=JSON.parse(readSafe(root,"data/illustration-queue.json").toString("utf8")),visuals=readManifest(root);
 const jobs=new Map(data.jobs.map(j=>[j.id,j])),qmap=new Map(queue.map(q=>[q.id,q])),vmap=new Map(visuals.map(v=>[v.id,v]));
 const hashes=new Map();
 for(const [kind,rows] of [["job",queue],["visual",visuals]])for(const r of rows)if(r.asset?.sha256){const hash=r.asset.sha256,key=kind+"/"+r.id;if(hashes.has(hash)&&hashes.get(hash)!==key)throw Error("Duplicate existing image: "+key);hashes.set(hash,key);}
 const seen=new Set(),writes=[],results=[];
 for(const item of batch.items){
  if(!item||!["job","visual"].includes(item.kind)||!validId(item.id)||item.generator!=="GPT Images"||typeof item.generationId!=="string"||!item.generationId.trim()||item.generationId.length>128)throw Error("Invalid image identity or generator");
  const key=item.kind+"/"+item.id;
  if(seen.has(key))throw Error("Duplicate item "+key);seen.add(key);
  const job=item.kind==="job"?jobs.get(item.id):null;
  const record=item.kind==="job"?qmap.get(item.id):vmap.get(item.id);
  if(!record||(item.kind==="job"&&!job))throw Error("Unknown asset "+key);
  const relative=item.kind==="job"?"assets/jobs/"+item.id+".webp":"assets/visuals/"+item.id+".webp";
  if((item.kind==="job"&&(job.image.path!==relative||record.output!==relative))||(item.kind==="visual"&&record.path!==relative))throw Error("Catalog path mismatch "+key);
  const content=readSafe(batchDir,"images/"+key+".webp"),spec=item.kind==="job"?jobSpec:record.spec,info=assetInfo(content,spec);
  if(!item.asset||Object.keys(info).some(k=>item.asset[k]!==info[k]))throw Error("Metadata or hash mismatch "+key);
  const existing=record.asset?.sha256,other=hashes.get(info.sha256);
  if(other&&other!==key)throw Error("Duplicate image "+key+" / "+other);
  if(existing&&existing!==info.sha256&&!replace)throw Error("Replacement needs --replace: "+key);
  if(record.status==="approved"&&existing!==info.sha256&&!approve)throw Error("Approved image replacement requires a new approval: "+key);
  const review=approve?checkReview(item,record):null;
  if(record.status==="approved"&&existing===info.sha256){results.push({kind:item.kind,id:item.id,status:"unchanged"});continue;}
  if(existing&&existing!==info.sha256)hashes.delete(existing);
  hashes.set(info.sha256,key);
  const status=approve?"approved":"staged";
  record.status=status;record.generationId=item.generationId;
  if(item.kind==="job"){
   record.asset={...info,generator:"GPT Images"};job.image={...job.image,status,width:info.width,height:info.height};
   if(review)record.visualReview=review;else delete record.visualReview;
  }else{
   record.asset=info;
   if(review)record.review={reviewer:review.reviewer,date:review.reviewedAt,passed:true,checks:Object.keys(review.checks)};else delete record.review;
  }
  writes.push({path:safeOutput(root,relative),content});
  results.push({kind:item.kind,id:item.id,status,...info});
 }
 if(writes.length){
  const jobsText=compactJobs(data),queueText=compactQueue(queue),visualText="export const VISUAL_ASSETS = "+JSON.stringify(visuals,null,2)+";\n";
  const revision=createHash("sha256").update(queueText).update(visualText).digest("hex").slice(0,12);
  const current=readSafe(root,"sw.js").toString("utf8");
  let serviceWorker=current.replace(/const CACHE="(mirai-no-tane-v[0-9.]+)(?:-art-[a-f0-9]+)?"/,(_,prefix)=>'const CACHE="'+prefix+"-art-"+revision+'"');
  if(!serviceWorker.includes("-art-"+revision))throw Error("Invalid service worker cache declaration");
  // Precache the home hero only when it has been approved; all other artwork is lazy-loaded and cached on use.
  const home=visuals.find(v=>v.id==="hero-career-town"&&v.status==="approved");
  serviceWorker=serviceWorker.replace(/,\s*"\.\/assets\/visuals\/hero-career-town\.webp"/g,"");
  if(home){const anchor='"./assets/icon.svg"]';if(!serviceWorker.includes(anchor))throw Error("Invalid service worker asset list");serviceWorker=serviceWorker.replace(anchor,'"./assets/icon.svg","./'+home.path+'"]');}
  for(const [p,c] of [["data/jobs.json",jobsText],["data/illustration-queue.json",queueText],["visual-manifest.mjs",visualText],["sw.js",serviceWorker]])writes.push({path:safeOutput(root,p),content:Buffer.from(c)});
 }
 return {results,writes};
}
export function applyImageBatch(root,batchDir,options={}){
 const plan=planImageBatch(root,batchDir,options);
 if(options.dryRun||!plan.writes.length)return {results:plan.results,changed:plan.writes.length,dryRun:!!options.dryRun};
 const originals=new Map(),tempFiles=[];
 try{
  // Complete validation precedes all writes. Retain originals for rollback if a write or final audit fails.
  for(const w of plan.writes){originals.set(w.path,fs.existsSync(w.path)?fs.readFileSync(w.path):null);fs.mkdirSync(path.dirname(w.path),{recursive:true});const tmp=w.path+".import-"+process.pid;fs.writeFileSync(tmp,w.content,{flag:"wx"});tempFiles.push([tmp,w.path]);}
  for(const [tmp,target] of tempFiles)fs.renameSync(tmp,target);
  verifyCurrent(root);
 }catch(e){
  for(const [tmp] of tempFiles)if(fs.existsSync(tmp))fs.unlinkSync(tmp);
  for(const [target,old] of originals){if(old===null){if(fs.existsSync(target))fs.unlinkSync(target);}else fs.writeFileSync(target,old);}
  throw e;
 }
 return {results:plan.results,changed:plan.writes.length,dryRun:false};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const [dir,...args]=process.argv.slice(2);
 if(!dir||args.some(x=>!["--approve","--replace","--dry-run"].includes(x))){console.error("Usage: node tools/import-image-batch.mjs <extracted batch directory> [--dry-run] [--approve] [--replace]");process.exitCode=1;}
 else try{console.log(JSON.stringify(applyImageBatch(ROOT,dir,{approve:args.includes("--approve"),replace:args.includes("--replace"),dryRun:args.includes("--dry-run")}),null,2));}
 catch(e){console.error(e.message);process.exitCode=1;}
}
