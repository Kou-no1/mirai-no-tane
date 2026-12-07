import {JOB_DEEP_PROFILES,ALL_DEEP_TOOLS} from "./job-deep-data.mjs";
import {visualAsset,hasVisual,visualMarkup} from "./visuals.mjs";
export const workplaceVisualId=job=>"deep-place-"+job;
export const sceneVisualId=(job,index)=>"deep-scene-"+job+"-"+(index+1);
export const toolVisualId=id=>"deep-tool-"+id.replace("~","-");
export const DEEP_VISUALS=JOB_DEEP_PROFILES.flatMap(p=>[{id:workplaceVisualId(p.job),job:p.job,kind:"place"},...p.day.map((_,i)=>({id:sceneVisualId(p.job,i),job:p.job,kind:"scene",index:i})),...p.tools.map(t=>({id:toolVisualId(t.id),job:p.job,kind:"tool",tool:t.id}))]);
export const deepVisual=id=>DEEP_VISUALS.find(a=>a.id===id);
export function deepVisualCounts(job=""){
 const all=DEEP_VISUALS.filter(a=>!job||a.job===job),counts={total:all.length,approved:0,staged:0,pending:0};
 for(const a of all){const status=visualAsset(a.id)?.status; if(status==="approved"||status==="staged"||status==="pending")counts[status]++;}
 return counts;
}
export const deepArt=(id,opts={})=>deepVisual(id)&&hasVisual(id)?visualMarkup(id,{decorative:false,...opts}):"";
