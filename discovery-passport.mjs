import {EXPERIENCE_SOURCES,sourceStatus} from "./career-tour.mjs";
import {JOB_DEEP_PROFILES} from "./job-deep-data.mjs";
import {workplaceStops,observationDraft} from "./workplace-state.mjs";
import {PROJECTS} from "./project-data.mjs";
import {INTERVIEWS} from "./journey-data.mjs";
export const PASSPORT_PAGE=24;
export function passportEntries(state,jobs){
 const rows=new Map(jobs.map(job=>[job.id,{job,read:null,observation:null,experiences:[],interviews:[],research:[],reflection:0}]));
 for(const d of state?.adventure?.discovered||[]){const row=rows.get(d.id);if(row)row.read=d;}
 for(const p of JOB_DEEP_PROFILES){const row=rows.get(p.job),r=state?.workplaceObservation?.results?.[p.job];if(!row||!r)continue;const read=observationDraft(p.job,r).read;if(read.length)row.observation={count:read.length,total:workplaceStops(p.job).length,date:r.date||""};}
 for(const a of EXPERIENCE_SOURCES){const row=rows.get(a.job);if(row)row.experiences.push({...a,...sourceStatus(state,a.route)});}
 for(const i of INTERVIEWS){const r=state?.projects?.journey?.interviewResults?.[i.id],row=rows.get(i.job);if(row&&r)row.interviews.push({id:i.id,date:r.date||""});}
 for(const p of PROJECTS){const r=state?.projects?.results?.[p.id];for(const id of r?.reviewed||[]){const row=rows.get(id);if(row&&p.jobs.includes(id))row.research.push({id:p.id,date:r.date||""});}}
 for(const [id,entries] of Object.entries(state?.careerGrowth?.entries||{})){const row=rows.get(id);if(row&&Array.isArray(entries))row.reflection=entries.length;}
 return [...rows.values()].map(r=>({...r,experienced:r.experiences.filter(a=>a.done).length})).filter(r=>r.read||r.observation||r.experienced||r.interviews.length||r.research.length||r.reflection);
}
export function passportSummary(rows){
 return {jobs:rows.length,read:rows.filter(r=>r.read).length,observed:rows.filter(r=>r.observation).length,observationCards:rows.reduce((n,r)=>n+(r.observation?.count||0),0),experienced:rows.filter(r=>r.experienced).length,activities:rows.reduce((n,r)=>n+r.experienced,0),interviewed:rows.filter(r=>r.interviews.length).length,research:rows.filter(r=>r.research.length).length,reflected:rows.filter(r=>r.reflection).length};
}
const normalize=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).trim();
export function passportFilter(rows,filter="all",query=""){
 const q=normalize(query);return rows.filter(r=>(!q||[r.job.name,r.job.kana].some(s=>normalize(s).includes(q)))&&(filter==="all"||filter==="read"&&r.read||filter==="observation"&&r.observation||filter==="experience"&&r.experienced||filter==="reflection"&&(r.reflection||r.interviews.length||r.research.length)));
}
