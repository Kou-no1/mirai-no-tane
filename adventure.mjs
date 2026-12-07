import {cleanSimulations,savedSimulationCount} from "./career-simulations.mjs";
import {cleanGames,GAMES} from "./practice-games.mjs";
import {PLACES,MISSIONS,TOOL_QUESTIONS,CHAINS} from "./adventure-data.mjs";
const unique=(a,allowed)=>Array.isArray(a)?[...new Set(a.filter(x=>allowed.has(x)))]:[];
const validDate=d=>typeof d==="string"?d.slice(0,40):"";
const cleanList=(a,allowed)=>Array.isArray(a)?a.filter(x=>x&&allowed.has(x.id)).reduce((out,x)=>{if(!out.some(v=>v.id===x.id))out.push({id:x.id,date:validDate(x.date)});return out;},[]):[];
export function cleanAdventure(raw,jobIds){
 const ids=jobIds instanceof Set?jobIds:new Set(jobIds||[]);
 const progress={};for(const m of MISSIONS){const a=raw?.missions?.[m.id];if(!a||typeof a!=="object")continue;const step=Number.isInteger(a.step)?Math.max(0,Math.min(m.steps.length-1,a.step)):0;const correct=a.correct===true;const complete=a.complete===true&&step===m.steps.length-1&&correct;progress[m.id]={step,correct,complete,reflection:typeof a.reflection==="string"?a.reflection.slice(0,2000):"",date:complete?validDate(a.date):""};}
 return {visited:unique(raw?.visited,new Set(PLACES.map(p=>p.id))),discovered:cleanList(raw?.discovered,ids),missions:progress,tools:cleanList(raw?.tools,new Set(TOOL_QUESTIONS.map(q=>q.id))),chains:cleanList(raw?.chains,new Set(CHAINS.map(c=>c.id))),games:cleanGames(raw?.games),simulations:cleanSimulations(raw?.simulations)};
}
export function markVisited(a,id){return PLACES.some(p=>p.id===id)&&!a.visited.includes(id)?{...a,visited:[...a.visited,id]}:a;}
function addUnique(a,id,date){return a.some(x=>x.id===id)?a:[...a,{id,date:validDate(date)}];}
export function markDiscovered(a,id,jobIds,date){return jobIds.has(id)?{...a,discovered:addUnique(a.discovered,id,date)}:a;}
export function missionProgress(a,id){return a.missions[id]||{step:0,correct:false,complete:false,reflection:"",date:""};}
export function answerMission(a,id,index,date){
 const m=MISSIONS.find(x=>x.id===id);if(!m)return {state:a,ok:false,valid:false};const p=missionProgress(a,id);const step=m.steps[p.step];if(p.complete||p.correct||!Number.isInteger(index)||!step.options[index])return {state:a,ok:false,valid:false};
 if(index!==step.correct)return {state:a,ok:false,valid:true};
 const complete=p.step===m.steps.length-1;
 return {state:{...a,missions:{...a.missions,[id]:{...p,correct:true,complete,date:complete?validDate(date):""}}},ok:true,valid:true};
}
export function nextMission(a,id){const m=MISSIONS.find(x=>x.id===id),p=missionProgress(a,id);if(!m||p.complete||!p.correct||p.step>=m.steps.length-1)return a;return {...a,missions:{...a.missions,[id]:{...p,step:p.step+1,correct:false}}};}
export function restartMission(a,id){if(!MISSIONS.some(m=>m.id===id))return a;const old=missionProgress(a,id);if(!old.complete)return a;const copy={...a.missions};delete copy[id];return {...a,missions:copy};}
export function reflectMission(a,id,text){const p=missionProgress(a,id);if(!p.complete||typeof text!=="string")return a;return {...a,missions:{...a.missions,[id]:{...p,reflection:text.slice(0,2000)}}};}
export function answerTool(a,id,job,date){const q=TOOL_QUESTIONS.find(x=>x.id===id);if(!q||!q.options.includes(job))return {state:a,valid:false,ok:false};const ok=job===q.answer;return {state:ok?{...a,tools:addUnique(a.tools,id,date)}:a,valid:true,ok};}
export function answerChain(a,id,position,job,date){const c=CHAINS.find(x=>x.id===id);if(!c||!Number.isInteger(position)||!c.steps[position]||!c.steps.slice(position).some(s=>s.job===job))return {state:a,valid:false,ok:false,done:false};const ok=c.steps[position].job===job,done=ok&&position===c.steps.length-1;return {state:done?{...a,chains:addUnique(a.chains,id,date)}:a,valid:true,ok,done};}
export function adventureStats(a){return {visited:a.visited.length,discovered:a.discovered.length,missions:MISSIONS.filter(m=>a.missions[m.id]?.complete).length,tools:a.tools.length,chains:a.chains.length,games:GAMES.filter(g=>a.games?.[g.id]?.completedAt).length,simulations:savedSimulationCount(a.simulations)};}
