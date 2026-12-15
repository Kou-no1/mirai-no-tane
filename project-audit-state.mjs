import {AUDIT_CASES,VERDICTS,auditCase,auditCases} from "./project-audit-data.mjs";
import {projectById} from "./project-data.mjs";
import {tourById} from "./career-tour.mjs";
const clip=(v,n)=>typeof v==="string"?v.slice(0,n):"";
const verdictOK=x=>VERDICTS.some(v=>v[0]===x);
export function auditDraft(c,v){
 return {verdict:verdictOK(v?.verdict)?v.verdict:"",evidence:Number.isInteger(v?.evidence)&&v.evidence>=0&&v.evidence<c.evidence.length?v.evidence:null};
}
export function cleanAudit(raw){
 const drafts={},results={};
 for(const c of AUDIT_CASES){
  if(raw?.drafts?.[c.id]&&typeof raw.drafts[c.id]==="object")drafts[c.id]=auditDraft(c,raw.drafts[c.id]);
  if(raw?.results?.[c.id]&&typeof raw.results[c.id]==="object"){const d=auditDraft(c,raw.results[c.id]);if(d.verdict&&d.evidence!==null)results[c.id]={...d,date:clip(raw.results[c.id].date,40)};}
 }
 return {drafts,results};
}
export function editAudit(s,id,key,value){
 const c=auditCase(id);if(!c)return s;
 const d=auditDraft(c,s?.drafts?.[id]);
 if(key==="verdict"&&verdictOK(value))d.verdict=value;
 else if(key==="evidence"&&Number.isInteger(value)&&value>=0&&value<c.evidence.length)d.evidence=value;
 else return s;
 return {...s,drafts:{...s?.drafts,[id]:d}};
}
export function checkAudit(s,id,date){
 const c=auditCase(id);if(!c)return s;
 const d=auditDraft(c,s?.drafts?.[id]);if(!d.verdict||d.evidence===null)return s;
 return {...s,results:{...s?.results,[id]:{...d,date:clip(date,40)}}};
}
export function auditFeedback(id,r){
 const c=auditCase(id);if(!c||!r)return null;
 return {verdictMatch:r.verdict===c.verdict,evidenceMatch:r.evidence===c.key,reason:c.reason,expectedVerdict:VERDICTS.find(v=>v[0]===c.verdict)[1],expectedEvidence:c.evidence[c.key]};
}
export function auditProgress(s,project){
 const list=auditCases(project);
 return {total:list.length,checked:list.filter(c=>!!s?.results?.[c.id]).length};
}
export function auditPaper(s,project,blank=false){
 if(!projectById(project))return null;
 const cases=auditCases(project).map(c=>({...c,record:blank?null:s?.results?.[c.id]||null}));
 if(!blank&&!cases.some(c=>c.record))return null;
 return {project,cases,blank};
}
export function setProjectGuide(s,id){
 if(id!==""&&!projectById(id))return s;
 return {...s,active:id};
}
export function projectReturn(state,route){
 const p=projectById(state?.projects?.active);if(!p)return null;
 const [key,id]=route.split("/");
 if(["job","job-deep","job-tools","note","future-job"].includes(key)&&p.jobs.includes(id))return p;
 if(route===p.route)return p;
 if(["study","path","career-map","future"].includes(route))return p;
 const [type,tid]=p.route.split("/");
 if(type==="career-tour"&&tourById(tid)?.stops.some(s=>s.source===route||(s.source.startsWith("work-task/")&&route==="work-report/"+s.source.split("/")[1])))return p;
 if(type==="work-task"&&route==="work-report/"+tid)return p;
 if(type==="future-meeting"&&route==="future-meeting-result/"+tid)return p;
 return null;
}
