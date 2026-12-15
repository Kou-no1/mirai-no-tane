import {DECISIONS,DECISION_SLOTS,decisionById} from "./decision-data.mjs";
const clip=(v,n)=>typeof v==="string"?v.slice(0,n):"";
export function decisionDraft(s,v){
 return {choices:s.groups.map((g,i)=>g.options.some(o=>o.id===v?.choices?.[i])?v.choices[i]:""),note:clip(v?.note,800)};
}
export function decisionResult(s,v){
 const d=decisionDraft(s,v),chosen=s.groups.map((g,i)=>g.options.find(o=>o.id===d.choices[i])||null),opts=chosen.filter(Boolean);
 const cost=opts.reduce((n,o)=>n+o.cost,0),time=opts.reduce((n,o)=>n+o.time,0),benefits=opts.reduce((a,o)=>[a[0]+o.benefits[0],a[1]+o.benefits[1]],[0,0]);
 return {chosen,cost,time,benefits,complete:opts.length===s.groups.length,withinBudget:cost<=s.budget,withinTime:time<=s.time};
}
export function cleanDecisions(raw){
 const drafts={},results={};
 for(const s of DECISIONS){
  for(const slot of DECISION_SLOTS){
   const k=s.id+"/"+slot,d=raw?.drafts?.[k],r=raw?.results?.[k];
   if(d&&typeof d==="object")drafts[k]=decisionDraft(s,d);
   if(r&&typeof r==="object"){const clean=decisionDraft(s,r);if(decisionResult(s,clean).complete)results[k]={...clean,date:clip(r.date,40)};}
  }
 }
 return {drafts,results};
}
export function editDecision(state,id,slot,action,value,index){
 const s=decisionById(id);if(!s||!DECISION_SLOTS.includes(slot))return state;const key=id+"/"+slot,d=decisionDraft(s,state?.drafts?.[key]);
 if(action==="choice"){if(!Number.isInteger(index)||!s.groups[index]?.options.some(o=>o.id===value))return state;d.choices[index]=value;}
 else if(action==="note"){if(typeof value!=="string")return state;d.note=clip(value,800);}
 else return state;
 return {...state,drafts:{...state?.drafts,[key]:d}};
}
export function saveDecision(state,id,slot,date){
 const s=decisionById(id);if(!s||!DECISION_SLOTS.includes(slot))return state;const key=id+"/"+slot,d=decisionDraft(s,state?.drafts?.[key]);
 if(!decisionResult(s,d).complete)return state;
 return {...state,results:{...state?.results,[key]:{...d,date:clip(date,40)}}};
}
export function decisionCompare(state,id){
 const s=decisionById(id);if(!s)return null;
 return DECISION_SLOTS.map(slot=>{const r=state?.results?.[id+"/"+slot];return {slot,record:r||null,result:r?decisionResult(s,r):null};});
}
export function decisionProgress(state,id){
 const s=decisionById(id);if(!s)return 0;return decisionCompare(state,id).filter(p=>p.record).length;
}
export function decisionPaper(state,id,blank=false){
 const scenario=decisionById(id);if(!scenario)return null;
 const plans=blank?DECISION_SLOTS.map(slot=>({slot,record:null,result:null})):decisionCompare(state,id);
 if(!blank&&!plans.some(p=>p.record))return null;
 return {scenario,plans,blank};
}
