import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {ROOT,readManifest,assetInfo} from "./audit-visuals.mjs";
const [id,input,...args]=process.argv.slice(2);
const value=flag=>{const i=args.indexOf(flag);return i>=0?args[i+1]:"";};
const generationId=value("--generation-id"),reviewer=value("--reviewer"),date=value("--review-date");
const approve=args.includes("--approve");
if(!id||!input||!generationId||(approve&&(!reviewer||!date||!args.includes("--visual-checked")))){
 console.error("Usage: node tools/register-visual.mjs <asset-id> <image.webp> --generation-id <GPT Images ID> [--approve --visual-checked --reviewer <name> --review-date YYYY-MM-DD]");process.exit(1);
}
if(approve&&!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error("Invalid review date");
const rows=readManifest(),a=rows.find(r=>r.id===id);if(!a)throw Error("Unknown visual id");
if(a.id.startsWith("deep-"))throw Error("Deep visual assets require the batch importer and its complete review checklist.");
const data=fs.readFileSync(input),info=assetInfo(data,a.spec);
if(rows.some(r=>r.id!==id&&r.asset?.sha256===info.sha256))throw Error("Duplicate image bytes");
if(a.status==="approved"&&a.asset?.sha256!==info.sha256&&!args.includes("--replace"))throw Error("Use --replace after reviewing the new artwork");
if(a.status==="approved"&&!approve)throw Error("Approved artwork requires review before replacement");
const output=path.join(ROOT,a.path),manifestFile=path.join(ROOT,"visual-manifest.mjs"),swFile=path.join(ROOT,"sw.js");
a.status=approve?"approved":"staged";a.asset=info;a.generationId=generationId;
if(approve)a.review={reviewer,date,passed:true,checks:["subject","quality","text-and-logo","appropriateness"]};else delete a.review;
const manifest="export const VISUAL_ASSETS = "+JSON.stringify(rows,null,2)+";\n";
const revision=createHash("sha256").update(manifest).digest("hex").slice(0,12);
const sw=fs.readFileSync(swFile,"utf8"),next=sw.replace(/const CACHE="(mirai-no-tane-v[0-9.]+)(?:-art-[a-f0-9]+)?"/,(_,prefix)=>'const CACHE="'+prefix+"-art-"+revision+'"');
if(next===sw&&!sw.includes("-art-"+revision))throw Error("Cannot update service worker revision");
fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,data);
fs.writeFileSync(manifestFile,manifest);fs.writeFileSync(swFile,next);
console.log(JSON.stringify({id,status:a.status,path:a.path,...info,revision},null,2));
