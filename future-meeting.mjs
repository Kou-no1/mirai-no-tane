import {MEETINGS} from "./future-meeting-data.mjs";
export const meetingById=id=>MEETINGS.find(m=>m.id===id);
export const ROLE_CHOICES=[["ai","AIで案をつくる"],["human","人が中心になって行う"],["together","AIと人が協力する"]];
const options=new Set(ROLE_CHOICES.map(x=>x[0]));
function cleanDraft(m,v){
 const candidates=new Set(m.team.map(t=>t[0]));
 const team=Array.isArray(v?.team)?[...new Set(v.team.filter(id=>candidates.has(id)))].slice(0,3):[];
 const answers=Array.from({length:m.tasks.length},(_,i)=>options.has(v?.answers?.[i])?v.answers[i]:"");
 const reflection=typeof v?.reflection==="string"?v.reflection.slice(0,1200):"";
 return {team,answers,reflection};
}
export function cleanMeeting(v){
 const drafts={},results={};
 for(const m of MEETINGS){
  if(v?.drafts?.[m.id])drafts[m.id]=cleanDraft(m,v.drafts[m.id]);
  if(v?.results?.[m.id]){
   const r=cleanDraft(m,v.results[m.id]);
   if(r.team.length===3&&r.answers.every(Boolean))results[m.id]={...r,date:typeof v.results[m.id].date==="string"?v.results[m.id].date.slice(0,40):""};
  }
 }
 return {drafts,results};
}
export function meetingDraft(s,id){
 const m=meetingById(id);return m?cleanDraft(m,s?.drafts?.[id]):null;
}
export function meetingResult(id,draft){
 const m=meetingById(id);if(!m)return null;
 const d=cleanDraft(m,draft);
 const coverage=m.needs.map((label,i)=>({label,jobs:m.team.filter(t=>d.team.includes(t[0])&&t[1].includes(i)).map(t=>t[0])}));
 const tasks=m.tasks.map(([text,choice,reason],i)=>({text,choice,reason,answer:d.answers[i],matches:d.answers[i]===choice}));
 return {coverage,tasks,ready:d.team.length===3&&d.answers.every(Boolean)};
}
export function updateMeeting(s,id,action,value,index){
 const m=meetingById(id);if(!m)return s;
 const d=meetingDraft(s,id);
 if(action==="team"){
  if(!m.team.some(t=>t[0]===value))return s;
  if(d.team.includes(value))d.team=d.team.filter(x=>x!==value);
  else if(d.team.length<3)d.team.push(value);else return s;
 }else if(action==="answer"){
  if(!Number.isInteger(index)||index<0||index>=m.tasks.length||!options.has(value))return s;
  d.answers[index]=value;
 }else if(action==="reflection"){
  if(typeof value!=="string")return s;d.reflection=value.slice(0,1200);
 }else if(action==="reset")return {...s,drafts:{...s.drafts,[id]:cleanDraft(m,null)}};
 else return s;
 return {...s,drafts:{...s.drafts,[id]:d}};
}
export function saveMeeting(s,id,date){
 const d=meetingDraft(s,id);if(!d||!meetingResult(id,d)?.ready)return s;
 return {...s,results:{...s.results,[id]:{...d,date:String(date??"").slice(0,40)}}};
}
