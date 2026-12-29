import {JOB_DEEP_PROFILES,jobDeep} from "./job-deep-data.mjs";
import {workplaceVisualId,sceneVisualId,toolVisualId} from "./job-deep-visuals.mjs";
import {SCENE_QUESTIONS,OBSERVATION_FIELDS} from "./workplace-data.mjs";
const clip=(v,n)=>typeof v==="string"?v.slice(0,n):"";
export function workplaceStops(id){
 const p=jobDeep(id);if(!p)return [];
 return [{id:"place",kind:"place",title:"職場全体",text:p.title+"。"+p.context,question:p.question,visual:workplaceVisualId(id)},...p.day.map((s,i)=>({id:"scene-"+(i+1),kind:"scene",title:s.label,text:s.description,question:SCENE_QUESTIONS[id][i],visual:sceneVisualId(id,i)})),...p.tools.map((t,i)=>({id:"tool-"+(i+1),kind:"tool",title:t.name,text:t.purpose,question:t.observe,tool:t.id,visual:toolVisualId(t.id)}))];
}
export function observationDraft(id,v){
 const ids=workplaceStops(id).map(s=>s.id);
 return {read:Array.isArray(v?.read)?ids.filter(x=>v.read.includes(x)):[],...Object.fromEntries(OBSERVATION_FIELDS.map(([k])=>[k,clip(v?.[k],1000)]))};
}
export function cleanObservations(raw){
 const drafts={},results={};
 for(const p of JOB_DEEP_PROFILES){const id=p.job,d=raw?.drafts?.[id],r=raw?.results?.[id];
  if(d&&typeof d==="object")drafts[id]=observationDraft(id,d);
  if(r&&typeof r==="object"){const clean=observationDraft(id,r);if(clean.read.length)results[id]={...clean,date:clip(r.date,40)};}
 }
 return {drafts,results};
}
export function editObservation(state,id,action,value){
 if(!jobDeep(id))return state;const d=observationDraft(id,state?.drafts?.[id]);
 if(action==="read"){if(!workplaceStops(id).some(s=>s.id===value))return state;d.read=d.read.includes(value)?d.read.filter(x=>x!==value):[...d.read,value];}
 else if(OBSERVATION_FIELDS.some(([k])=>k===action)&&typeof value==="string")d[action]=clip(value,1000);
 else return state;
 return {...state,drafts:{...state?.drafts,[id]:observationDraft(id,d)}};
}
export function saveObservation(state,id,date){
 if(!jobDeep(id))return state;const d=observationDraft(id,state?.drafts?.[id]);if(!d.read.length)return state;
 return {...state,results:{...state?.results,[id]:{...d,date:clip(date,40)}}};
}
export function observationProgress(state,id){
 const stops=workplaceStops(id),d=observationDraft(id,state?.drafts?.[id]),r=state?.results?.[id]||null;
 return {total:stops.length,read:d.read.length,saved:r?.read.length||0,record:r};
}
export function observationPaper(state,id,blank=false){
 const profile=jobDeep(id);if(!profile)return null;
 const record=blank?null:state?.results?.[id]||null;if(!blank&&!record)return null;
 return {profile,stops:workplaceStops(id),record,blank};
}
