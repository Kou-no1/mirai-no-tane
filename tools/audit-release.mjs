import {editorialIssues,editorialSummary} from "../editorial-status.mjs";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {LEARNING_GROUPS} from "../learning-hub-data.mjs";
import {EXPERIENCE_SOURCES} from "../career-tour.mjs";
import {VISUAL_ASSETS} from "../visual-manifest.mjs";
import {CAREER_VIDEOS,approvedVideos} from "../career-video.mjs";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
export function auditRelease(root=ROOT){
 const issues=[],read=p=>fs.readFileSync(path.join(root,p),"utf8"),app=read("app.mjs"),sw=read("sw.js"),index=read("index.html");
 const routes=new Set([...app.matchAll(/case "([^"]+)":/g)].map(m=>m[1]));
 const directory=LEARNING_GROUPS.flatMap(g=>g.items);
 for(const route of [...directory.map(x=>x.route),...EXPERIENCE_SOURCES.map(x=>x.route.split("/")[0])])if(!routes.has(route))issues.push("Missing route: "+route);
 if(new Set(directory.map(x=>x.route)).size!==directory.length)issues.push("Duplicate directory route");
 const assetsMatch=sw.match(/\bASSETS=(\[[^\]]*\])/);if(!assetsMatch)throw Error("Service worker precache list missing");
 const assets=JSON.parse(assetsMatch[1]).map(p=>p.replace(/^\.\//,"")),cache=new Set(assets);
 if(cache.size!==assets.length)issues.push("Duplicate precache path");
 for(const p of assets)if(p&&(!fs.existsSync(path.join(root,p))||p.includes("..")||path.isAbsolute(p)))issues.push("Invalid precache path: "+p);
 const visited=new Set();
 function visit(p){
  if(visited.has(p))return;visited.add(p);
  if(!cache.has(p))issues.push("Imported module not precached: "+p);
  if(!fs.existsSync(path.join(root,p))){issues.push("Missing imported module: "+p);return;}
  const source=read(p);
  for(const m of source.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)["'](\.\.?\/[^"']+\.mjs)["']/g)){
   const child=path.posix.normalize(path.posix.join(path.posix.dirname(p),m[1]));if(child.startsWith("../")||child===".."){issues.push("Module outside app: "+child);continue;}visit(child);
  }
 }
 visit("app.mjs");
 for(const p of ["index.html","styles.css","manifest.webmanifest","data/jobs.json"])if(!cache.has(p))issues.push("Core asset not precached: "+p);
 const version=index.match(/みらいのたね v([\d.]+)/)?.[1],cacheVersion=sw.match(/mirai-no-tane-v([\d.]+)/)?.[1];if(!version||version!==cacheVersion)issues.push("Version and cache mismatch");
 const {jobs}=JSON.parse(read("data/jobs.json")),ids=new Set(jobs.map(j=>j.id));if(ids.size!==jobs.length)issues.push("Duplicate job IDs");
 for(const e of EXPERIENCE_SOURCES)if(!ids.has(e.job))issues.push("Experience has unknown occupation: "+e.route);
 if(new Set(EXPERIENCE_SOURCES.map(x=>x.route)).size!==EXPERIENCE_SOURCES.length)issues.push("Duplicate experience route");
 const media={jobs:jobs.length,approvedJobImages:jobs.filter(j=>j.image?.status==="approved").length,deepImages:VISUAL_ASSETS.filter(v=>v.id.startsWith("deep-")).length,approvedDeepImages:VISUAL_ASSETS.filter(v=>v.id.startsWith("deep-")&&v.status==="approved").length,approvedVideos:approvedVideos(CAREER_VIDEOS,[...ids]).length};
 issues.push(...editorialIssues(jobs));
 return {version,directory:directory.length,experiences:EXPERIENCE_SOURCES.length,precachedModules:visited.size,media,editorial:editorialSummary(jobs),issues,manualGates:["個別職業情報の校閲","新規画像・動画の実制作と目視確認","iOS・Android・学校端末の実機確認","授業・家庭での利用実測と代替比較","公開設定と権利確認"]};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){const report=auditRelease();console.log(JSON.stringify(report,null,2));if(report.issues.length)process.exitCode=1;}
