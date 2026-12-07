import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath,pathToFileURL} from "node:url";
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
export function webpSize(buf){
 if(!Buffer.isBuffer(buf)||buf.length<30||buf.toString("ascii",0,4)!=="RIFF"||buf.toString("ascii",8,12)!=="WEBP"||buf.readUInt32LE(4)+8!==buf.length)throw Error("invalid WebP RIFF header");
 let dimensions=null,image=false;
 for(let p=12;p+8<=buf.length;){
  const id=buf.toString("ascii",p,p+4),n=buf.readUInt32LE(p+4),s=p+8,e=s+n;
  if(e>buf.length)throw Error("truncated WebP chunk");
  if(id==="ANIM"||id==="ANMF")throw Error("animation not allowed");
  if(id==="VP8X"&&n>=10)dimensions={width:buf.readUIntLE(s+4,3)+1,height:buf.readUIntLE(s+7,3)+1};
  if(id==="VP8 "&&n>=10){if(buf[s+3]!==0x9d||buf[s+4]!==1||buf[s+5]!==0x2a)throw Error("invalid VP8 frame");image=true;const frame={width:buf.readUInt16LE(s+6)&0x3fff,height:buf.readUInt16LE(s+8)&0x3fff};if(dimensions&&(dimensions.width!==frame.width||dimensions.height!==frame.height))throw Error("frame size mismatch");dimensions=frame;}
  if(id==="VP8L"&&n>=5){if(buf[s]!==0x2f)throw Error("invalid VP8L frame");image=true;const v=buf.readUInt32LE(s+1),frame={width:(v&0x3fff)+1,height:((v>>>14)&0x3fff)+1};if(dimensions&&(dimensions.width!==frame.width||dimensions.height!==frame.height))throw Error("frame size mismatch");dimensions=frame;}
  p=e+(n%2);
 }
 if(!dimensions||!image||!dimensions.width||!dimensions.height)throw Error("no static WebP image frame");
 return dimensions;
}
export function auditImages(root=ROOT){
 const {jobs}=JSON.parse(fs.readFileSync(path.join(root,"data/jobs.json"),"utf8")),queue=JSON.parse(fs.readFileSync(path.join(root,"data/illustration-queue.json"),"utf8"));
 const issues=[],hashes=new Map(),known=new Set(),byId=new Map(queue.map(q=>[q.id,q])),stats={total:jobs.length,pending:0,approved:0,staged:0};
 if(queue.length!==jobs.length||byId.size!==queue.length)issues.push("queue count or duplicate ID");
 for(const j of jobs){
  const q=byId.get(j.id),expected="assets/jobs/"+j.id+".webp";
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(j.id)||!q||j.image.path!==expected||q.output!==expected||q.status!==j.image.status){issues.push(j.id+": queue/path/status mismatch");continue;}
  known.add(expected);const file=path.join(root,expected);
  if(!["pending","staged","approved"].includes(q.status)){issues.push(j.id+": invalid status");continue;}
  stats[q.status]++;
  if(q.status==="pending"){if(fs.existsSync(file))issues.push(j.id+": image exists but is pending; register as staged");continue;}
  if(!fs.existsSync(file)){issues.push(j.id+": missing image file");continue;}
  try{
   const buf=fs.readFileSync(file),dim=webpSize(buf),hash=createHash("sha256").update(buf).digest("hex");
   if(dim.width<960||dim.height<720||Math.abs(dim.width/dim.height-4/3)>0.01||buf.length>450000)issues.push(j.id+": image size/ratio/bytes out of range");
   if(hashes.has(hash))issues.push(j.id+": identical file to "+hashes.get(hash));else hashes.set(hash,j.id);
   if(q.asset?.sha256!==hash||q.asset?.width!==dim.width||q.asset?.height!==dim.height||q.asset?.bytes!==buf.length)issues.push(j.id+": asset metadata mismatch");
   if(q.status==="approved"&&(!q.asset?.generator||q.visualReview?.status!=="passed"||!q.visualReview?.reviewedAt||!q.visualReview?.reviewer||!["subject","tools","safety","anatomy","stereotypes","text","similarity"].every(k=>q.visualReview?.checks?.[k]===true)))issues.push(j.id+": visual review not complete");
  }catch(e){issues.push(j.id+": "+e.message)}
 }
 const dir=path.join(root,"assets/jobs");
 if(fs.existsSync(dir))for(const ent of fs.readdirSync(dir,{withFileTypes:true}))if(ent.isFile()&&ent.name.endsWith(".webp")&&!known.has("assets/jobs/"+ent.name))issues.push("unregistered asset "+ent.name);
 return {stats,issues};
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const report=auditImages();console.log(JSON.stringify(report,null,2));if(report.issues.length)process.exitCode=1;
}
