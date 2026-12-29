import {cleanJourney} from "./journey-state.mjs";
import {cleanDecisions} from "./decision-state.mjs";
import {cleanAudit} from "./project-audit-state.mjs";
import {PROJECTS,PROJECT_ROLES,PROJECT_FIELDS,PROJECT_STAGES,projectById} from "./project-data.mjs";
const clip=(v,n)=>typeof v==="string"?v.slice(0,n):"";
const knownRole=v=>PROJECT_ROLES.some(r=>r[0]===v);
export function projectDraft(p,v){
 return {roles:p.tasks.map((_,i)=>knownRole(v?.roles?.[i])?v.roles[i]:""),reviewed:Array.isArray(v?.reviewed)?p.jobs.filter(j=>v.reviewed.includes(j)):[],...Object.fromEntries(PROJECT_FIELDS.map(([k])=>[k,clip(v?.[k],1200)]))};
}
export function cleanProjects(raw){
 const drafts={},results={};
 for(const p of PROJECTS){
  if(raw?.drafts?.[p.id]&&typeof raw.drafts[p.id]==="object")drafts[p.id]=projectDraft(p,raw.drafts[p.id]);
  const r=raw?.results?.[p.id];
  if(r&&typeof r==="object"){const d=projectDraft(p,r);if(d.roles.every(Boolean))results[p.id]={...d,date:clip(r.date,40)};}
 }
 return {drafts,results,audit:cleanAudit(raw?.audit),decisions:cleanDecisions(raw?.decisions),journey:cleanJourney(raw?.journey),active:projectById(raw?.active)?raw.active:""};
}
export function editProject(s,id,action,value,index){
 const p=projectById(id);if(!p)return s;
 const d=projectDraft(p,s?.drafts?.[id]);
 if(action==="role"){if(!Number.isInteger(index)||!p.tasks[index]||!knownRole(value))return s;d.roles[index]=value;}
 else if(action==="review"){if(!p.jobs.includes(value))return s;d.reviewed=d.reviewed.includes(value)?d.reviewed.filter(x=>x!==value):[...d.reviewed,value];}
 else if(PROJECT_FIELDS.some(x=>x[0]===action)){if(typeof value!=="string")return s;d[action]=clip(value,1200);}
 else return s;
 return {...s,drafts:{...s?.drafts,[id]:d}};
}
export function saveProject(s,id,date){
 const p=projectById(id);if(!p)return s;
 const d=projectDraft(p,s?.drafts?.[id]);if(!d.roles.every(Boolean))return s;
 return {...s,results:{...s?.results,[id]:{...d,date:clip(date,40)}}};
}
export function projectStatus(s,id){
 const p=projectById(id);if(!p)return "unknown";if(s?.results?.[id])return "saved";
 const d=projectDraft(p,s?.drafts?.[id]);return d.roles.some(Boolean)||d.reviewed.length||PROJECT_FIELDS.some(([k])=>d[k].trim())?"started":"new";
}
export function projectList(s,stage="",status="all"){
 return PROJECTS.filter(p=>(!PROJECT_STAGES.includes(stage)||p.stages.includes(stage))&&(status==="all"||projectStatus(s,p.id)===status));
}
export function projectPaper(s,id,blank=false){
 const p=projectById(id);if(!p)return null;const r=blank?null:s?.results?.[id];if(!blank&&!r)return null;
 return {project:p,record:r?{...projectDraft(p,r),date:clip(r.date,40)}:null};
}
export const STAGE_LABELS={p12:"小1・2",p34:"小3・4",p56:"小5・6",junior:"中学生",senior:"高校生"};
const supports={
 p12:["先生と場面を読む・身近な仕事を見つける","絵や言葉で3つの仕事を選ぶ","人が確かめたいことを一緒に話す","気づいたことを一言・絵で伝える"],
 p34:["地域の仕事と課題の関係を話す","職業図鑑で3つの仕事を調べる","役割の選択を比べ、伝え合う情報を考える","工夫を一つ紹介する"],
 p56:["課題と学習目標を共有する","図鑑・体験から根拠と未確認の点を探す","AIの補助と人の判断を比較して理由を考える","根拠と次の問いを発表する"],
 junior:["社会課題と関係する人の立場を確認する","複数の資料と職務の例を比較する","役割分担・リスク・検証方法を話し合う","根拠と調べ直す点を発表する"],
 senior:["社会課題と制約・関係者を整理する","資料の出典・技術・学問の関係を比較する","仮の選択肢の利点・限界・責任を検討する","進路・学び・追加検証の計画を共有する"]
};
export function projectLesson(id,stage){
 const p=projectById(id);if(!p||!PROJECT_STAGES.includes(stage))return null;
 const minutes=["junior","senior"].includes(stage)?[7,15,18,10]:[5,15,15,10];
 return {project:p,stage,label:STAGE_LABELS[stage],minutes:minutes.reduce((a,b)=>a+b,0),activities:supports[stage].map((text,i)=>({text,minutes:minutes[i]})),rubric:[["仕事を知る","職業名を挙げる","仕事内容と相手を説明する","複数の仕事のつながりを根拠とともに説明する"],["役割を考える","AIや人の役割に気づく","選んだ理由を説明する","利点・限界・人の確認を複数の立場から比較する"],["根拠を確かめる","気づいた事実を挙げる","事実・推測・未確認を分ける","資料の出どころと追加確認を説明する"],["次の学び","次に知りたいことを挙げる","次の学び方を具体化する","学習や進路の選択肢を根拠とともに見直す"]]};
}
