import fs from "node:fs";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {CAREER_VIDEOS,VIDEO_SPEC,videoMetadataValid} from "../career-video.mjs";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const sha=b=>createHash("sha256").update(b).digest("hex");
const timestamp=s=>{const m=/^(?:(\d{2,}):)?([0-5]\d):([0-5]\d)\.(\d{3})$/.exec(s);return m?Number(m[1]||0)*3600+Number(m[2])*60+Number(m[3])+Number(m[4])/1000:NaN;};
export function captionIssues(text,duration){
 const normalized=text.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n"),blocks=normalized.trim().split(/\n[ \t]*\n/);
 const issues=[];if(!/^WEBVTT(?:[ \t].*)?$/.test(blocks[0]?.split("\n")[0]||""))return ["WEBVTT header missing"];
 let count=0,last=-1;
 for(const block of blocks.slice(1)){const lines=block.split("\n");if(/^NOTE(?:\s|$)/.test(lines[0]))continue;
  const pos=lines.findIndex(l=>l.includes("-->"));if(pos<0||pos>1){issues.push("Invalid cue block");continue;}
  const m=/^([^\s]+)\s+-->\s+([^\s]+)(?:\s+.*)?$/.exec(lines[pos]);const start=timestamp(m?.[1]||""),end=timestamp(m?.[2]||"");
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start||start<last||end>duration+.25||!lines.slice(pos+1).join("").trim()){issues.push("Invalid cue time or text");continue;}last=start;count++;
 }
 if(!count)issues.push("No valid caption cues");return issues;
}
function readLocal(root,rel,max){
 const filename=path.resolve(root,rel),base=fs.realpathSync(root),real=fs.realpathSync(filename);
 if(!real.startsWith(base+path.sep)||real!==filename)throw Error("Media file must not be a symlink or outside repository");
 const stat=fs.statSync(real);if(!stat.isFile()||stat.size<=0||stat.size>max)throw Error("Invalid media file size");
 return {filename:real,buffer:fs.readFileSync(real)};
}
export function probeVideo(filename){
 return JSON.parse(execFileSync("ffprobe",["-v","error","-show_streams","-show_format","-of","json",filename],{encoding:"utf8",timeout:20000,maxBuffer:2000000}));
}
export function auditVideos(root=ROOT,rows=CAREER_VIDEOS,jobIds=null,probe=probeVideo){
 const ids=jobIds||new Set(JSON.parse(fs.readFileSync(path.join(root,"data/jobs.json"),"utf8")).jobs.map(j=>j.id));
 const issues=[],seen=new Set(),hashes=new Set(),expected=new Set();let approved=0;
 for(const v of rows){
  const id=v?.id||"(unknown)";
  if(!videoMetadataValid(v,ids)||seen.has(id)){issues.push(id+": invalid/duplicate approval metadata");continue;}seen.add(id);expected.add(v.path);expected.add(v.captions);
  try{
   const file=readLocal(root,v.path,VIDEO_SPEC.maxBytes),caption=readLocal(root,v.captions,VIDEO_SPEC.maxCaptionBytes);
   if(file.buffer.length!==v.asset.bytes||sha(file.buffer)!==v.asset.sha256||caption.buffer.length!==v.asset.captionBytes||sha(caption.buffer)!==v.asset.captionSha256)throw Error("File hash or byte count differs from approval record");
   if(hashes.has(v.asset.sha256))throw Error("Duplicate video bytes");hashes.add(v.asset.sha256);
   const info=probe(file.filename),streams=info.streams||[],vs=streams.filter(s=>s.codec_type==="video"),audio=streams.filter(s=>s.codec_type==="audio"),dur=Number(info.format?.duration);
   if(!String(info.format?.format_name||"").split(",").includes("mp4")||vs.length!==1||vs[0].codec_name!=="h264"||vs[0].pix_fmt!=="yuv420p"||vs[0].width!==v.asset.width||vs[0].height!==v.asset.height||audio.length>1||audio.some(a=>a.codec_name!=="aac")||!Number.isFinite(dur)||Math.abs(dur-v.duration)>.25)throw Error("MP4 codec, duration or dimensions differ from specification");
   const errs=captionIssues(new TextDecoder("utf-8",{fatal:true}).decode(caption.buffer),dur);if(errs.length)throw Error(errs.join("; "));
   approved++;
  }catch(e){issues.push(id+": "+e.message);}
 }
 const dir=path.join(root,"assets/videos");
 if(fs.existsSync(dir))for(const name of fs.readdirSync(dir)){if(/\.(mp4|vtt)$/i.test(name)&&!expected.has("assets/videos/"+name))issues.push(name+": unregistered public media");}
 return {registered:rows.length,approved,issues};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){const result=auditVideos();console.log(JSON.stringify(result,null,2));if(result.issues.length)process.exitCode=1;}
