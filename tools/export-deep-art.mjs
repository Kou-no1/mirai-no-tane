import fs from "node:fs";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {ROOT,readManifest,visualChecks} from "./audit-visuals.mjs";
import {DEEP_VISUALS} from "../job-deep-visuals.mjs";
export function exportDeepPlan(rows,links=DEEP_VISUALS){
 const byId=new Map(rows.map(a=>[a.id,a]));
 return links.map(x=>{const a=byId.get(x.id);if(!a)throw Error("Missing visual "+x.id);return {id:x.id,job:x.job,kind:x.kind,label:a.label,status:a.status,generator:a.generator,prompt:a.prompt,publicWebP:{path:"images/visual/"+x.id+".webp",...a.spec},reviewChecks:visualChecks(a),privateOriginalRecord:{generationId:null,sha256:null,width:null,height:null,format:null,localFile:null,usageTerms:null}};});
}
export function writeDeepPlan(output,root=ROOT){
 const dest=path.resolve(output),repo=fs.realpathSync(root);
 if(dest===repo||dest.startsWith(repo+path.sep))throw Error("Output must be outside the public repository");
 fs.mkdirSync(dest,{recursive:true});const real=fs.realpathSync(dest);
 if(real===repo||real.startsWith(repo+path.sep))throw Error("Output must be outside the public repository");
 const plan=exportDeepPlan(readManifest(root)),pending=plan.filter(x=>x.status!=="approved");
 const json=JSON.stringify({schemaVersion:1,warning:"Production plan only; no image files, generated IDs or review claims. Keep original files outside the repository.",items:pending},null,2);
 const clean=s=>String(s).replace(/[\t\r\n]/g," ");
 const tsv=[["ID","職業","種別","題材","状態","制作プロンプト"],...pending.map(x=>[x.id,x.job,x.kind,x.label,x.status,x.prompt])].map(r=>r.map(clean).join("\t")).join("\n")+"\n";
 for(const [name,content] of [["deep-art-production.json",json+"\n"],["deep-art-production.tsv",tsv]])fs.writeFileSync(path.join(real,name),content,{flag:"wx"});
 return {total:plan.length,pending:pending.length,output:real};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){if(!process.argv[2])throw Error("Usage: node tools/export-deep-art.mjs <directory outside repo>");console.log(JSON.stringify(writeDeepPlan(process.argv[2]),null,2));}
