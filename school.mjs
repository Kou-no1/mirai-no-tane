import {SCHOOL_STAGES,GRADES,PERIODS,WORK_TYPES,formFields,LESSONS} from "./school-data.mjs";
export const MAX_RECORDS=100,MAX_FIELD=2000;
const validStage=s=>SCHOOL_STAGES.some(g=>g.id===s);
const validType=t=>WORK_TYPES.some(w=>w.id===t);
const text=(v,max=MAX_FIELD)=>typeof v==="string"?v.slice(0,max):"";
const validId=id=>typeof id==="string"&&/^work-[0-9]+$/.test(id)&&id.length<=25;
export function cleanRecord(r,ids){
 if(!r||!validId(r.id)||!validType(r.type)||!validStage(r.stage))return null;
 const st=SCHOOL_STAGES.find(s=>s.id===r.stage),fields=formFields(r.type,r.stage),content={};
 for(const f of fields)if(typeof r.content?.[f.id]==="string")content[f.id]=text(r.content[f.id]);
 const grade=st.grades.includes(r.grade)?r.grade:st.grades[0];
 return {id:r.id,type:r.type,stage:r.stage,grade,period:PERIODS.some(p=>p[0]===r.period)?r.period:"event",year:Number.isInteger(r.year)&&r.year>=2000&&r.year<=2200?r.year:null,job:ids.has(r.job)?r.job:"",title:text(r.title,100),date:text(r.date,40),content};
}
export function cleanSchool(raw,jobIds){
 const ids=jobIds instanceof Set?jobIds:new Set(jobIds||[]),records=[],seen=new Set();
 if(Array.isArray(raw?.records))for(const r of raw.records){const item=cleanRecord(r,ids);if(item&&!seen.has(item.id)){seen.add(item.id);records.push(item);if(records.length===MAX_RECORDS)break;}}
 let next=1;for(const r of records){const n=Number(r.id.slice(5));if(Number.isSafeInteger(n)&&n<1e12)next=Math.max(next,n+1);}
 if(Number.isSafeInteger(raw?.next)&&raw.next>0&&raw.next<1e12)next=Math.max(next,raw.next);
 return {records,next};
}
export function createSchoolRecord(s,{type,stage,grade,period,year,job="",title="",date=""},ids){
 if(!validType(type)||!validStage(stage)||s.records.length>=MAX_RECORDS)return {school:s,record:null};
 let next=Math.max(1,s.next||1);while(s.records.some(r=>r.id==="work-"+next))next++;
 const record=cleanRecord({id:"work-"+next,type,stage,grade,period,year,job,title,date,content:{}},ids);
 return {school:{records:[...s.records,record],next:next+1},record};
}
export function editSchoolField(s,id,key,value){
 const r=s.records.find(x=>x.id===id);if(!r||!formFields(r.type,r.stage).some(f=>f.id===key)||typeof value!=="string")return s;
 return {...s,records:s.records.map(x=>x.id===id?{...x,content:{...x.content,[key]:text(value)}}:x)};
}
export function editSchoolMeta(s,id,key,value,ids){
 const r=s.records.find(x=>x.id===id);if(!r||!["title","job","grade","period","year"].includes(key))return s;
 const next=cleanRecord({...r,[key]:value},ids);return {...s,records:s.records.map(x=>x.id===id?next:x)};
}
export function removeSchoolRecord(s,id){return {...s,records:s.records.filter(r=>r.id!==id)};}
export function importNote(s,id,note){
 const r=s.records.find(x=>x.id===id);if(!r||!note||typeof note!=="object"||!r.job)return s;
 const content={...r.content};for(const f of formFields(r.type,r.stage))if(f.note&&typeof note[f.note]==="string"&&note[f.note].trim()&&!String(content[f.id]||"").trim())content[f.id]=text(note[f.note]);
 return {...s,records:s.records.map(x=>x.id===id?{...x,content}:x)};
}
export function schoolRecordTitle(r,job){return r.title.trim()||job?.name||WORK_TYPES.find(t=>t.id===r.type)?.name||"学習記録";}
export function recordFields(r,blank=false){return formFields(r.type,r.stage).map(f=>({...f,value:blank?"":text(r.content[f.id])}));}
export function slideCards(r){return recordFields(r).map((f,i)=>({number:i+1,title:f.label,body:f.value,prompt:f.prompt}));}
export function gradeLabel(r){return (r.year?r.year+"年度 ":"")+GRADES[r.grade]+" · "+(PERIODS.find(p=>p[0]===r.period)?.[1]||"活動");}
export function passportTimeline(s){return s.records.filter(r=>r.type==="passport").slice().sort((a,b)=>(b.year||0)-(a.year||0)||Object.keys(GRADES).indexOf(b.grade)-Object.keys(GRADES).indexOf(a.grade)||Number(b.id.slice(5))-Number(a.id.slice(5)));}
export function lessonMinutes(l){return l.steps.reduce((n,s)=>n+s.minutes,0);}
export const lessonForStage=stage=>LESSONS.filter(l=>l.stage===stage);
export function blankWorksheet(type,stage){if(!validType(type)||!validStage(stage))return null;return {type,stage,fields:formFields(type,stage).map(f=>({...f,value:""}))};}
