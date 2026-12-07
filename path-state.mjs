import {PATH_ROUTES,ACADEMIC_FIELDS} from "./path-data.mjs";
export const PLAN_LIMIT=3;
export const PLAN_FIELDS=[["school","学校・訓練・勤務先の候補"],["learning","学びたいこと・活動内容"],["requirements","入試・採用・資格などの確認事項"],["cost","学費・通学・生活費など"],["support","相談先・支援や配慮"],["source","公式資料・調べた日"],["next","次に調べること・行動"]];
const cleanText=(v,max=1000)=>typeof v==="string"?v.slice(0,max):"";
export function cleanPlan(p,ids){
 if(!p||typeof p!=="object"||!/^plan-[1-9][0-9]{0,10}$/.test(p.id)||!PATH_ROUTES.some(r=>r.id===p.route))return null;
 return {id:p.id,route:p.route,field:ACADEMIC_FIELDS.some(f=>f.id===p.field)?p.field:"",job:ids.has(p.job)?p.job:"",title:cleanText(p.title,80),notes:Object.fromEntries(PLAN_FIELDS.filter(([k])=>typeof p.notes?.[k]==="string").map(([k])=>[k,cleanText(p.notes[k])]))};
}
export function cleanPath(raw,jobIds){const ids=jobIds instanceof Set?jobIds:new Set(jobIds||[]),plans=[];if(Array.isArray(raw?.plans))for(const p of raw.plans){const v=cleanPlan(p,ids);if(v&&!plans.some(x=>x.id===v.id))plans.push(v);if(plans.length>=PLAN_LIMIT)break;}let next=1;for(const p of plans)next=Math.max(next,Number(p.id.slice(5))+1);if(Number.isSafeInteger(raw?.next)&&raw.next>0&&raw.next<1e11)next=Math.max(next,raw.next);return {plans,next};}
export function addPlan(state,route,field,job,ids){if(state.plans.length>=PLAN_LIMIT)return {state,plan:null};const n=state.next||1,p=cleanPlan({id:"plan-"+n,route,field,job,title:"",notes:{}},ids);return p?{state:{plans:[...state.plans,p],next:n+1},plan:p}:{state,plan:null};}
export function editPlan(state,id,key,value,ids){const p=state.plans.find(x=>x.id===id);if(!p||typeof value!=="string")return state;let next;if(PLAN_FIELDS.some(([k])=>k===key))next=cleanPlan({...p,notes:{...p.notes,[key]:value}},ids);else if(["title","field","job","route"].includes(key))next=cleanPlan({...p,[key]:value},ids);if(!next)return state;return {...state,plans:state.plans.map(x=>x.id===id?next:x)};}
export function removePlan(state,id){return {...state,plans:state.plans.filter(p=>p.id!==id)};}
export function fieldsForJob(id){return ACADEMIC_FIELDS.filter(f=>f.jobs.includes(id));}
export function searchFields(q){const words=String(q||"").normalize("NFKC").trim().toLowerCase().split(/\s+/).filter(Boolean);return ACADEMIC_FIELDS.filter(f=>words.every(w=>[f.name,f.summary,...f.topics].join(" ").normalize("NFKC").toLowerCase().includes(w)));}
