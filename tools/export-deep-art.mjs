import fs from "node:fs";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {ROOT,readManifest,visualChecks} from "./audit-visuals.mjs";
import {DEEP_VISUALS} from "../job-deep-visuals.mjs";
export function exportDeepPlan(rows,links=DEEP_VISUALS){
 const byId=new Map(rows.map(a=>[a.id,a]));
 return links.map(x=>{const a=byId.get(x.id);if(!a)throw Error("Missing visual "+x.id);return {id:x.id,job:x.job,kind:x.kind,label:a.label,status:a.status,generator:a.generator,prompt:a.prompt,publicWebP:{path:"images/visual/"+x.id+".webp",...a.spec},reviewChecks:visualChecks(a),privateOriginalRecord:{generationId:null,sha256:null,width:null,height:null,format:null,localFile:null,usageTerms:null}};});
}
export function writeDeepPlan(output,root=ROOT,{jobs=[]}={}){
 const dest=path.resolve(output),repo=fs.realpathSync(root);
 if(dest===repo||dest.startsWith(repo+path.sep))throw Error("Output must be outside the public repository");
 fs.mkdirSync(dest,{recursive:true});const real=fs.realpathSync(dest);
 if(real===repo||real.startsWith(repo+path.sep))throw Error("Output must be outside the public repository");
 const known=new Set(DEEP_VISUALS.map(x=>x.job));if(!Array.isArray(jobs)||jobs.some(j=>!known.has(j)))throw Error("Unknown occupation for production plan");
 const plan=exportDeepPlan(readManifest(root)).filter(x=>!jobs.length||jobs.includes(x.job)),pending=plan.filter(x=>x.status!=="approved");
 const json=JSON.stringify({schemaVersion:1,warning:"Production plan only; no image files, generated IDs or review claims. Keep original files outside the repository.",items:pending},null,2);
 const clean=s=>String(s).replace(/[\t\r\n]/g," ");
 const tsv=[["ID","職業","種別","題材","状態","制作プロンプト"],...pending.map(x=>[x.id,x.job,x.kind,x.label,x.status,x.prompt])].map(r=>r.map(clean).join("\t")).join("\n")+"\n";
 const markdown="# 職場図鑑：画像制作指示\n\n未承認の制作枠です。1素材につき1枚の独立画像を生成。コラージュ・文字入り一覧・アップスケールでの解像度補填は不可。全景3:2、場面・道具4:3。画像の生成・承認は別工程。\n\n"+pending.map(x=>"## "+x.id+"｜"+x.label+"\n\n"+x.prompt+"\n\n出力寸法：最低 "+x.publicWebP.minWidth+"×"+x.publicWebP.minHeight+"、比率 "+x.publicWebP.aspectRatio+"、WebP "+x.publicWebP.maxBytes+" B以内。\n確認項目："+x.reviewChecks.join(" / ")+"\n").join("\n");
 for(const [name,content] of [["deep-art-production.json",json+"\n"],["deep-art-production.tsv",tsv],["deep-art-prompts.md",markdown]])fs.writeFileSync(path.join(real,name),content,{flag:"wx"});
 return {total:plan.length,pending:pending.length,output:real};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){const [output,...jobs]=process.argv.slice(2);if(!output)throw Error("Usage: node tools/export-deep-art.mjs <directory outside repo> [job-id ...]");console.log(JSON.stringify(writeDeepPlan(output,ROOT,{jobs}),null,2));}
