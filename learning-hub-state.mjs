import {LEARNING_GROUPS,EXPERIENCE_KINDS} from "./learning-hub-data.mjs";
import {EXPERIENCE_SOURCES,sourceByRoute,sourceStatus} from "./career-tour.mjs";
import {MISSIONS} from "./adventure-data.mjs";
import {gameById} from "./practice-games.mjs";
import {SIM_BY_ID} from "./career-simulations.mjs";
import {workTask,workGroup} from "./work-lab.mjs";
const norm=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).trim();
const matches=(query,fields)=>norm(query).split(/\s+/).filter(Boolean).every(w=>fields.some(f=>norm(f).includes(w)));
export function directoryGroups(group="all",query=""){
 return LEARNING_GROUPS.filter(g=>group==="all"||g.id===group).map(g=>({...g,items:g.items.filter(i=>matches(query,[g.title,g.easy,i.title,i.easy,i.description,i.keywords]))})).filter(g=>g.items.length);
}
export function experienceInfo(route){
 const s=sourceByRoute(route);if(!s)return null;let description="",easy=s.label,goal="",level="";
 if(s.kind==="mission"){const m=MISSIONS.find(x=>x.id===s.id);description=m.scenario;easy=m.kana;goal=m.reflection;}
 else if(s.kind==="game"){const g=gameById(s.id);description=g.description;easy=g.kana;goal="条件と操作した結果を比べて、理由を考えよう。";level=g.level==="advanced"?"発展":"基本";}
 else if(s.kind==="simulation"){const m=SIM_BY_ID(s.id);description=m.description;easy=m.kana;goal=m.question;}
 else {const t=workTask(s.id),g=workGroup(t.group);description=t.intro;easy=t.easy;goal=t.question||g.skills;level=t.level;}
 return {...s,easy,description,goal,level,kindLabel:EXPERIENCE_KINDS.find(k=>k[0]===s.kind)[1]};
}
export function experienceRows(state,getJob,{kind="all",status="all",query="",job=""}={}){
 return EXPERIENCE_SOURCES.map(s=>({...experienceInfo(s.route),...sourceStatus(state,s.route),occupation:getJob(s.job)})).filter(s=>s.occupation&&(!job||s.job===job)&&(kind==="all"||kind===s.kind)&&(status==="all"||status==="saved"&&s.done||status==="new"&&!s.done)&&matches(query,[s.label,s.easy,s.description,s.occupation.name,s.occupation.kana,s.kindLabel]));
}
export function nextExperiences(state,route,getJob){
 const s=experienceInfo(route);if(!s)return [];
 return experienceRows(state,getJob,{job:s.job}).filter(x=>x.route!==route).sort((a,b)=>Number(a.done)-Number(b.done)).slice(0,3);
}
