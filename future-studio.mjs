import {STUDIO_THEMES,STUDIO_FIELDS,STUDIO_AI,STUDIO_STEPS} from "./future-studio-data.mjs";
import {FUTURE_SKILLS} from "./future-data.mjs";
export const MAX_STUDIO_RECORDS=30;
const stageIds=new Set(["p12","p34","p56","junior","senior"]),themeIds=new Set(STUDIO_THEMES.map(t=>t.id)),skillIds=new Set(FUTURE_SKILLS.map(s=>s.id)),aiIds=new Set(STUDIO_AI.map(a=>a[0]));
const str=(v,max)=>typeof v==="string"?v.slice(0,max):"";
const validId=id=>typeof id==="string"&&/^idea-[1-9][0-9]{0,8}$/.test(id);
const unique=(arr,valid,max)=>Array.isArray(arr)?[...new Set(arr.filter(x=>valid.has(x)))].slice(0,max):[];
export function studioMissing(r){
 return [...(!r?.title?.trim()?["title"]:[]),...(!themeIds.has(r?.theme)?["theme"]:[]),...STUDIO_FIELDS.filter(f=>f.required&&!r?.fields?.[f.id]?.trim()).map(f=>f.id),...(!aiIds.has(r?.aiMode)?["aiMode"]:[])];
}
export function cleanStudioRecord(r,jobIds=new Set()){
 if(!r||!validId(r.id))return null;
 const fields=Object.fromEntries(STUDIO_FIELDS.map(f=>[f.id,str(r.fields?.[f.id],f.max)]));
 const record={id:r.id,stage:stageIds.has(r.stage)?r.stage:"p56",theme:themeIds.has(r.theme)?r.theme:"",title:str(r.title,70),fields,aiMode:aiIds.has(r.aiMode)?r.aiMode:"",skills:unique(r.skills,skillIds,4),related:unique(r.related,jobIds,3),step:Number.isInteger(r.step)?Math.max(0,Math.min(STUDIO_STEPS.length-1,r.step)):0,created:str(r.created,40),registeredDate:str(r.registeredDate,40),status:"draft"};
 if(r.status==="registered"&&studioMissing(record).length===0)record.status="registered";else record.registeredDate="";
 return record;
}
export function cleanStudio(raw,jobIds=new Set()){
 const ids=jobIds instanceof Set?jobIds:new Set(jobIds||[]),records=[],seen=new Set();
 if(Array.isArray(raw?.records))for(const r of raw.records){const item=cleanStudioRecord(r,ids);if(!item||seen.has(item.id))continue;seen.add(item.id);records.push(item);if(records.length>=MAX_STUDIO_RECORDS)break;}
 let next=Number.isSafeInteger(raw?.next)&&raw.next>=1&&raw.next<=999999999?raw.next:1;
 while(seen.has("idea-"+next))next=next===999999999?1:next+1;
 return {records,next};
}
export function createStudioRecord(s,stage,date,jobIds){
 if(s.records.length>=MAX_STUDIO_RECORDS)return {studio:s,record:null};
 const cleaned=cleanStudio(s,jobIds),next=cleaned.next,record=cleanStudioRecord({id:"idea-"+next,stage,created:date},jobIds);
 const studio=cleanStudio({records:[...cleaned.records,record],next:next===999999999?1:next+1},jobIds);
 return {studio,record};
}
export const findStudioRecord=(s,id)=>s?.records?.find(r=>r.id===id);
export function editStudio(s,id,key,value,jobIds){
 const r=findStudioRecord(s,id);if(!r)return s;
 let changes={};
 if(key==="title"){if(typeof value!=="string")return s;changes.title=str(value,70);}
 else if(key==="theme"){if(!themeIds.has(value))return s;changes.theme=value;}
 else if(key==="aiMode"){if(!aiIds.has(value))return s;changes.aiMode=value;}
 else if(key==="step"){if(!Number.isInteger(value)||value<0||value>=STUDIO_STEPS.length)return s;changes.step=value;}
 else if(key==="skill"||key==="related"){
  const field=key==="skill"?"skills":"related",valid=key==="skill"?skillIds:jobIds,limit=key==="skill"?4:3,arr=r[field];
  if(!valid.has(value)||(!arr.includes(value)&&arr.length>=limit))return s;
  changes[field]=arr.includes(value)?arr.filter(x=>x!==value):[...arr,value];
 }else{
  const f=STUDIO_FIELDS.find(x=>x.id===key);if(!f||typeof value!=="string")return s;
  changes.fields={...r.fields,[key]:str(value,f.max)};
 }
 if(Object.keys(changes).every(k=>JSON.stringify(changes[k])===JSON.stringify(r[k])))return s;
 if(key!=="step"){changes.status="draft";changes.registeredDate="";}
 const record=cleanStudioRecord({...r,...changes},jobIds);
 return {...s,records:s.records.map(x=>x.id===id?record:x)};
}
export function registerStudio(s,id,date,jobIds){
 const r=findStudioRecord(s,id);if(!r||studioMissing(r).length)return s;
 if(r.status==="registered")return s;
 const record=cleanStudioRecord({...r,status:"registered",registeredDate:str(date,40)},jobIds);
 return {...s,records:s.records.map(x=>x.id===id?record:x)};
}
export function removeStudioRecord(s,id){return findStudioRecord(s,id)?{...s,records:s.records.filter(r=>r.id!==id)}:s;}
