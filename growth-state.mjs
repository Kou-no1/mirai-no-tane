import {CAREER_CURRICULUM,GROWTH_STAGES,GROWTH_KINDS,GROWTH_JOB_LIMIT,GROWTH_ENTRY_LIMIT} from "./growth-data.mjs";
import {PROJECTS,projectById,PROJECT_ROLES} from "./project-data.mjs";
import {INTERVIEWS,interviewById,NEXT_ACTIONS} from "./journey-data.mjs";
import {journeyPortfolio} from "./journey-state.mjs";
import {EXPERIENCE_SOURCES,sourceStatus} from "./career-tour.mjs";
import {VERDICTS} from "./project-audit-data.mjs";
import {decisionById} from "./decision-data.mjs";
const clip=(s,n)=>typeof s==="string"?s.slice(0,n):"";
const kindOK=k=>GROWTH_KINDS.some(x=>x[0]===k);
const stageOK=s=>GROWTH_STAGES.includes(s);
function cleanEntry(r){
 const text=clip(r?.text,800).trim();
 return text&&kindOK(r?.kind)?{kind:r.kind,text,date:clip(r.date,40),stage:stageOK(r.stage)?r.stage:null}:null;
}
export function cleanGrowth(raw,ids=new Set()){
 const allowed=ids instanceof Set?ids:new Set(ids||[]),entries={};
 for(const id of allowed){
  const rows=raw?.entries?.[id];if(!Array.isArray(rows))continue;
  const valid=rows.map(cleanEntry).filter(Boolean).slice(-GROWTH_ENTRY_LIMIT);
  if(valid.length)entries[id]=valid;
  if(Object.keys(entries).length>=GROWTH_JOB_LIMIT)break;
 }
 return {entries};
}
export function addGrowth(state,job,kind,text,date,stage,ids){
 if(!(ids instanceof Set)||!ids.has(job))return state;
 const next=cleanEntry({kind,text,date,stage});if(!next)return state;
 const rows=state?.entries?.[job]||[];
 if(rows.length>=GROWTH_ENTRY_LIMIT||!rows.length&&Object.keys(state?.entries||{}).length>=GROWTH_JOB_LIMIT)return state;
 return {entries:{...state?.entries,[job]:[...rows,next]}};
}
export function removeGrowth(state,job,index){
 const rows=state?.entries?.[job];if(!Array.isArray(rows)||!Number.isInteger(index)||index<0||index>=rows.length)return state;
 const next=rows.filter((_,i)=>i!==index),entries={...state.entries};if(next.length)entries[job]=next;else delete entries[job];return {entries};
}
export function jobLearning(state,id){
 const discovered=state?.adventure?.discovered?.find(x=>x.id===id)||null;
 const activities=EXPERIENCE_SOURCES.filter(x=>x.job===id).map(x=>({...x,...sourceStatus(state,x.route)}));
 const note=state?.notes?.[id],hasNote=!!note&&Object.values(note).some(x=>typeof x==="string"&&x.trim());
 const related=PROJECTS.filter(p=>p.jobs.includes(id)).map(p=>({id:p.id,title:p.title,reviewed:state?.projects?.results?.[p.id]?.reviewed?.includes(id)===true,hasSaved:journeyPortfolio(state,p.id).hasSaved}));
 const interviews=INTERVIEWS.filter(i=>i.job===id).map(i=>({id:i.id,title:i.title,record:state?.projects?.journey?.interviewResults?.[i.id]||null}));
 const entries=state?.careerGrowth?.entries?.[id]||[],favorite=state?.favorites?.includes(id)===true;
 const experienced=activities.filter(x=>x.done).length;
 const observation=state?.workplaceObservation?.results?.[id]||null;
 const hasRecord=!!(discovered||hasNote||favorite||experienced||related.some(x=>x.reviewed)||interviews.some(x=>x.record)||entries.length||observation);
 return {id,discovered,activities,experienced,hasNote,favorite,related,interviews,entries,observation,hasRecord};
}
export function learningIndex(state,jobs){
 // Candidates are actual personal records; project associations alone do not imply learning.
 const candidates=new Set([...(state?.favorites||[]),...(state?.adventure?.discovered||[]).map(x=>x.id),...Object.keys(state?.notes||{}),...Object.keys(state?.careerGrowth?.entries||{}),...Object.keys(state?.workplaceObservation?.results||{})]);
 for(const a of EXPERIENCE_SOURCES)if(sourceStatus(state,a.route).done)candidates.add(a.job);
 for(const p of PROJECTS)for(const id of state?.projects?.results?.[p.id]?.reviewed||[])candidates.add(id);
 for(const i of INTERVIEWS)if(state?.projects?.journey?.interviewResults?.[i.id])candidates.add(i.job);
 return jobs.filter(j=>candidates.has(j.id)).map(j=>({job:j,...jobLearning(state,j.id)})).filter(x=>x.hasRecord);
}
const line=(label,text)=>({label,text:clip(text,5000)||"未記録"});
export function presentationCards(state,id){
 const m=journeyPortfolio(state,id);if(!m)return null;
 const {p,project:r,experience:e,auditRecords,decisions,interview,plan}=m,i=interviewById(id),s=decisionById(id);
 return [
 {title:"わたしの探究テーマ",lines:[line("テーマ",p.title),line("考えたいこと",p.intro),line("学びの目標例",p.goal)]},
 {title:"仕事とAIの役割",lines:r?[...p.tasks.map((t,k)=>line(t.label,PROJECT_ROLES.find(x=>x[0]===r.roles[k])?.[1])),line("考えた理由・発見",r.reflection)]:[line("保存した探究","まだ保存していません。")]},
 {title:"仕事を体験して",lines:[line("体験",e.label),line("保存した発見",e.done?e.summary||"体験記録あり（記述なし）":"まだ保存していません。")]},
 {title:"資料と根拠を確かめて",lines:auditRecords.length?auditRecords.flatMap(c=>[line(c.claim,VERDICTS.find(x=>x[0]===c.record.verdict)?.[1]),line("選んだ根拠",c.evidence[c.record.evidence])]):[line("AI回答検証","まだ確認結果を保存していません。")]},
 {title:"二つの案を比べて",lines:decisions.length?decisions.flatMap(d=>[line(d.slot==="a"?"案A":"案B",d.result.chosen.map(o=>o.label).join(" ／ ")),line("架空の条件","予算 "+d.result.cost+"/"+s.budget+"点、時間 "+d.result.time+"/"+s.time+"点。"+s.metrics[0]+" "+d.result.benefits[0]+"点／"+s.metrics[1]+" "+d.result.benefits[1]+"点"),line("理由",d.record.note)]):[line("作戦会議","まだ案を保存していません。")]},
 {title:"仕事の話から考えたこと",lines:interview?[line("架空の会話例で選んだ問い",i.questions.filter(q=>interview.read.includes(q.id)).map(q=>q.question).join(" ／ ")),line("発見",interview.note),line("もっと聞きたいこと",interview.next)]:[line("職場インタビュー","まだ記録を保存していません。")]},
 {title:"これからの学び",lines:plan?[line("目標",plan.goal),line("選んだ行動",plan.selected.map(id=>NEXT_ACTIONS.find(a=>a.id===id)?.label+(plan.done.includes(id)?"（振り返り済み）":"（これから）")).join(" ／ ")),line("振り返り",plan.reflection)]:[line("次に調べたいこと",r?.next),line("学習計画","まだ計画を保存していません。")]}
 ];
}
export function curriculumByStage(stage){return CAREER_CURRICULUM.find(c=>c.stage===stage)||null;}
export function curriculumRoute(p,kind){
 return ({interview:"interview/"+p.id,experience:p.route,project:"project/"+p.id,audit:"project-audit/"+p.id,decision:"decision/"+p.id,journey:"journey/"+p.id,roadmap:"roadmap/"+p.id,present:"journey-present/"+p.id})[kind]||"";
}
export function curriculumCourses(state,stage){
 const c=curriculumByStage(stage);if(!c)return [];
 return c.projects.map(id=>{const p=projectById(id),m=journeyPortfolio(state,id);return {p,steps:c.steps.map(([kind,label])=>({kind,label,route:curriculumRoute(p,kind),saved:({interview:!!m.interview,experience:m.experience.done,project:!!m.project,audit:m.audit.checked===m.audit.total&&m.audit.total>0,decision:m.decisions.length===2,journey:m.hasSaved,roadmap:!!m.plan,present:m.hasSaved})[kind],note:kind==="present"||kind==="journey"?"成果の記録あり（発表・閲覧を完了した意味ではない）":"保存記録あり"}))};});
}
