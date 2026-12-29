import {INTERVIEWS,interviewById,NEXT_ACTIONS} from "./journey-data.mjs";
import {PROJECTS,projectById} from "./project-data.mjs";
import {auditProgress,auditPaper} from "./project-audit-state.mjs";
import {decisionCompare} from "./decision-state.mjs";
import {tourProgress,sourceStatus,tourById} from "./career-tour.mjs";
import {savedWorkResult,describeWorkResult} from "./work-lab.mjs";
const clip=(v,n)=>typeof v==="string"?v.slice(0,n):"";
const ids=(rows,allowed)=>Array.isArray(rows)?allowed.filter(id=>rows.includes(id)):[];
export function interviewDraft(i,v){return {read:ids(v?.read,i.questions.map(q=>q.id)),note:clip(v?.note,800),next:clip(v?.next,800)};}
export function roadmapDraft(v){return {goal:clip(v?.goal,800),selected:ids(v?.selected,NEXT_ACTIONS.map(a=>a.id)),done:ids(v?.done,NEXT_ACTIONS.map(a=>a.id)).filter(x=>Array.isArray(v?.selected)&&v.selected.includes(x)),reflection:clip(v?.reflection,800)};}
export function cleanJourney(raw){
 const interviews={},interviewResults={},plans={},planResults={};
 for(const i of INTERVIEWS){
  if(raw?.interviews?.[i.id]&&typeof raw.interviews[i.id]==="object")interviews[i.id]=interviewDraft(i,raw.interviews[i.id]);
  const ir=raw?.interviewResults?.[i.id];if(ir&&typeof ir==="object"){const d=interviewDraft(i,ir);if(d.read.length)interviewResults[i.id]={...d,date:clip(ir.date,40)};}
  if(raw?.plans?.[i.id]&&typeof raw.plans[i.id]==="object")plans[i.id]=roadmapDraft(raw.plans[i.id]);
  const pr=raw?.planResults?.[i.id];if(pr&&typeof pr==="object"){const d=roadmapDraft(pr);if(d.selected.length)planResults[i.id]={...d,date:clip(pr.date,40)};}
 }
 return {interviews,interviewResults,plans,planResults};
}
export function editInterview(s,id,action,value){
 const i=interviewById(id);if(!i)return s;
 const d=interviewDraft(i,s?.interviews?.[id]);
 if(action==="read"&&i.questions.some(q=>q.id===value)){if(!d.read.includes(value))d.read=[...d.read,value];else return s;}
 else if((action==="note"||action==="next")&&typeof value==="string")d[action]=clip(value,800);
 else return s;
 return {...s,interviews:{...s?.interviews,[id]:d}};
}
export function saveInterview(s,id,date){
 const i=interviewById(id);if(!i)return s;
 const d=interviewDraft(i,s?.interviews?.[id]);if(!d.read.length)return s;
 return {...s,interviewResults:{...s?.interviewResults,[id]:{...d,date:clip(date,40)}}};
}
export function editRoadmap(s,id,action,value){
 if(!projectById(id))return s;const d=roadmapDraft(s?.plans?.[id]);
 if(action==="select"&&NEXT_ACTIONS.some(a=>a.id===value)){if(d.selected.includes(value)){d.selected=d.selected.filter(x=>x!==value);d.done=d.done.filter(x=>x!==value);}else d.selected=[...d.selected,value];}
 else if(action==="done"&&d.selected.includes(value)){d.done=d.done.includes(value)?d.done.filter(x=>x!==value):[...d.done,value];}
 else if((action==="goal"||action==="reflection")&&typeof value==="string")d[action]=clip(value,800);
 else return s;
 return {...s,plans:{...s?.plans,[id]:roadmapDraft(d)}};
}
export function saveRoadmap(s,id,date){
 if(!projectById(id))return s;const d=roadmapDraft(s?.plans?.[id]);if(!d.selected.length)return s;
 return {...s,planResults:{...s?.planResults,[id]:{...d,date:clip(date,40)}}};
}
export function projectExperience(state,p){
 const [type,id]=p.route.split("/");
 if(type==="career-tour"){
  const tour=tourById(id),progress=tourProgress(state,id),record=state?.careerTour?.results?.[id];
  return {type,label:tour?.title||"周遊",route:record?"career-tour-paper/"+id:p.route,done:!!record,progress:progress?progress.done+" / "+progress.total+"体験": "",date:record?.date||"",summary:record?.reflection||""};
 }
 if(type==="work-task"){
  const record=savedWorkResult(state?.workLab,id),detail=record?describeWorkResult(id,record):null;
  return {type,label:detail?.title||"職業体験",route:record?"work-report/"+id:p.route,done:!!record,progress:"",date:detail?.date||"",summary:detail?[detail.plan,detail.metric,detail.reflection].filter(Boolean).join("／"):""};
 }
 const record=type==="future-meeting"?state?.futureMeeting?.results?.[id]:null;
 return {type,label:"未来の仕事会議",route:record?"future-meeting-result/"+id:p.route,done:!!record,progress:"",date:record?.date||"",summary:record?.reflection||""};
}
export function journeyPortfolio(state,id){
 const p=projectById(id);if(!p)return null;
 const s=state?.projects||{},j=s.journey||{},project=s.results?.[id]||null;
 const audit=auditProgress(s.audit,id),auditRecords=auditPaper(s.audit,id)?.cases.filter(c=>c.record)||[];
 const decisions=decisionCompare(s.decisions,id).filter(x=>x.record);
 const experience=projectExperience(state,p),interview=j.interviewResults?.[id]||null,plan=j.planResults?.[id]||null;
 return {p,project,audit,auditRecords,decisions,experience,interview,plan,hasSaved:!!(project||audit.checked||decisions.length||experience.done||interview||plan)};
}
export function portfolioList(state){return PROJECTS.map(p=>journeyPortfolio(state,p.id));}
export function roadmapRoute(p,id){
 return ({research:"project/"+p.id,experience:p.route,evidence:"project-audit/"+p.id,plan:"decision/"+p.id,interview:"interview/"+p.id,learn:"study"})[id]||"";
}
