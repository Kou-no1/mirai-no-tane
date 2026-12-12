// No media files have been submitted for approval. Add only reviewed local assets.
export const CAREER_VIDEOS=[];
const validId=x=>typeof x==="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(x);
const pathOK=(p,ext)=>typeof p==="string"&&p.startsWith("assets/videos/")&&p.split("/").length===3&&new RegExp("^[a-z0-9][a-z0-9-]*[.]"+ext+"$").test(p.split("/").pop());
const textOK=(x,n)=>typeof x==="string"&&x.trim().length>0&&x.length<=n;
export function approvedVideos(rows=CAREER_VIDEOS,jobIds=[]){
 const known=new Set(jobIds),seen=new Set();
 return (Array.isArray(rows)?rows:[]).filter(v=>{
  if(!v||v.status!=="approved"||!validId(v.id)||seen.has(v.id)||!known.has(v.job)||!pathOK(v.path,"mp4")||!pathOK(v.captions,"vtt")||!textOK(v.title,120)||!textOK(v.transcript,10000)||!textOK(v.credit,300)||!textOK(v.reviewedAt,40)||!textOK(v.rights,300)||!Number.isFinite(v.duration)||v.duration<=0)return false;
  seen.add(v.id);return true;
 });
}
