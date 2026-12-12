// Keep the v1 key; do not silently replace unreadable or externally changed records.
export const BACKUP_MAX_BYTES=5000000;
const obj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
export const backupBytes=text=>new TextEncoder().encode(text).length;
const arrays=["favorites","compare","compass","history"];
const objects=["notes","explorer","adventure","school","path","life","futureMeeting","futureStudio","careerMap","careerGuide","workLab","careerTour","projects","careerGrowth","workplaceObservation"];
export function inspectBackup(text,validate){
 if(typeof text!=="string"||backupBytes(text)>BACKUP_MAX_BYTES)return {ok:false,reason:"size"};
 try{
  const raw=JSON.parse(text);
  if(!obj(raw)||raw.version!==1)return {ok:false,reason:"version"};
  if(arrays.some(k=>raw[k]!==undefined&&!Array.isArray(raw[k]))||objects.some(k=>raw[k]!==undefined&&!obj(raw[k])))return {ok:false,reason:"structure"};
  const state=validate(raw);
  return {ok:true,state,normalized:JSON.stringify(state)!==JSON.stringify(raw),bytes:backupBytes(text),summary:backupSummary(state)};
 }catch{return {ok:false,reason:"invalid"};}
}
const count=v=>obj(v)?Object.keys(v).length:0;
export function backupSummary(s){
 return {favorites:s.favorites?.length||0,notes:count(s.notes),school:s.school?.records?.length||0,projects:count(s.projects?.results),observations:count(s.workplaceObservation?.results),reflections:Object.values(s.careerGrowth?.entries||{}).reduce((n,r)=>n+(Array.isArray(r)?r.length:0),0)};
}
export const STORAGE_MESSAGES={
 ok:"端末内保存を使用中",
 invalid:"保存済み記録を読み込めません。原本を保護して自動保存を停止しています。設定で原本をダウンロードしてください。",
 conflict:"別のタブで記録が変更されました。上書きを防ぐため自動保存を停止しています。現在の学習をダウンロードしてから再読み込みしてください。",
 unavailable:"端末内保存にアクセスできません。設定から現在の学習をダウンロードしてください。",
 write:"端末に保存できません。現在の学習をダウンロードしてください。",
 changed:"確認後に保存済み記録が変更されたため、置き換えを中止しました。"
};
export function createStorageSession({getStorage,key,validate,empty}){
 let expected=null,known=false,reason="unavailable",blocked=true;
 const current=()=>{try{return {ok:true,raw:getStorage().getItem(key)}}catch{return {ok:false,raw:null}}};
 function load(){
  const now=current();
  if(!now.ok){reason="unavailable";known=false;blocked=true;return {state:empty(),ok:false,reason};}
  expected=now.raw;known=true;
  if(now.raw===null){reason="ok";blocked=false;return {state:empty(),ok:true,reason};}
  const result=inspectBackup(now.raw,validate);
  if(!result.ok){reason="invalid";blocked=true;return {state:empty(),ok:false,reason};}
  reason="ok";blocked=false;return {state:result.state,ok:true,reason};
 }
 function check(){
  if(blocked)return {ok:false,reason};
  const now=current();if(!now.ok){reason="unavailable";return {ok:false,reason};}
  if(!known||now.raw!==expected){reason="conflict";blocked=true;return {ok:false,reason};}
  return {ok:true,reason};
 }
 function write(next,explicit=false,confirmedRaw=null){
  if(!explicit){const checked=check();if(!checked.ok)return checked;}
  else {const now=current();if(!now.ok){reason="unavailable";return {ok:false,reason};}if(now.raw!==confirmedRaw){reason="changed";blocked=true;return {ok:false,reason};}}
  try{
   const text=JSON.stringify(next);
   if(backupBytes(text)>BACKUP_MAX_BYTES)throw Error("size");
   // localStorage has no atomic compare-and-swap across tabs.
   const before=current();if(!before.ok)throw Error("storage");
   if(before.raw!==(explicit?confirmedRaw:expected)){reason="conflict";blocked=true;return {ok:false,reason};}
   getStorage().setItem(key,text);expected=text;known=true;blocked=false;reason="ok";return {ok:true,reason};
  }catch{reason="write";return {ok:false,reason};}
 }
 function clear(confirmedRaw){
  const now=current();if(!now.ok){reason="unavailable";return {ok:false,reason};}
  if(now.raw!==confirmedRaw){reason="changed";blocked=true;return {ok:false,reason};}
  try{getStorage().removeItem(key);expected=null;known=true;blocked=false;reason="ok";return {ok:true,reason};}
  catch{reason="write";return {ok:false,reason};}
 }
 return {load,check,inspect:current,save:next=>write(next),replace:(next,raw)=>write(next,true,raw),clear,status:()=>reason};
}
