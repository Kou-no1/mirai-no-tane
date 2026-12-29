// Only reviewed, local media with a verified asset record may be published.
export const CAREER_VIDEOS=[];
export const VIDEO_SPEC={minDuration:5,maxDuration:90,minWidth:960,minHeight:540,maxBytes:40000000,maxCaptionBytes:100000};
const validId=x=>typeof x==="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(x);
const textOK=(x,n)=>typeof x==="string"&&x.trim().length>0&&x.length<=n;
const hashOK=x=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
const bytesOK=(x,max)=>Number.isInteger(x)&&x>0&&x<=max;
export function videoMetadataValid(v,jobIds){
 if(!v||!validId(v.id)||!jobIds.has(v.job)||v.status!=="approved"||v.path!=="assets/videos/"+v.id+".mp4"||v.captions!=="assets/videos/"+v.id+".vtt")return false;
 if(!textOK(v.title,120)||!textOK(v.transcript,10000)||!textOK(v.credit,300)||!textOK(v.rights,300)||!textOK(v.reviewer,120)||!/^\d{4}-\d{2}-\d{2}$/.test(v.reviewedAt||"")||!["ai-illustration","animation","live-action"].includes(v.kind))return false;
 if(!Number.isFinite(v.duration)||v.duration<VIDEO_SPEC.minDuration||v.duration>VIDEO_SPEC.maxDuration)return false;
 const a=v.asset;if(!a||!hashOK(a.sha256)||!hashOK(a.captionSha256)||!bytesOK(a.bytes,VIDEO_SPEC.maxBytes)||!bytesOK(a.captionBytes,VIDEO_SPEC.maxCaptionBytes)||!Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<VIDEO_SPEC.minWidth||a.height<VIDEO_SPEC.minHeight||Math.abs(a.width*9-a.height*16)>16)return false;
 return v.review?.passed===true&&Array.isArray(v.review.checks)&&["content","rights","caption-sync","accessibility","safety","visual-quality"].every(k=>v.review?.checks?.includes(k));
}
export function approvedVideos(rows=CAREER_VIDEOS,jobIds=[]){
 const known=new Set(jobIds),seen=new Set(),hashes=new Set();
 return (Array.isArray(rows)?rows:[]).filter(v=>{
  if(!videoMetadataValid(v,known)||seen.has(v.id)||hashes.has(v.asset.sha256))return false;
  seen.add(v.id);hashes.add(v.asset.sha256);return true;
 });
}
