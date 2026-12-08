export const MAP_LIMIT=4;
const cleanText=(v,max)=>typeof v==="string"?v.slice(0,max):"";
export const pairKey=(a,b)=>[a,b].sort().join("~");
export function mapPairs(jobs){return jobs.flatMap((a,i)=>jobs.slice(i+1).map(b=>({a,b,key:pairKey(a,b)})));}
export function cleanCareerMap(raw,ids=new Set()){
 const jobs=Array.isArray(raw?.jobs)?[...new Set(raw.jobs.filter(id=>ids.has(id)))].slice(0,MAP_LIMIT):[];
 const links={};
 for(const p of mapPairs(jobs)){const text=cleanText(raw?.links?.[p.key],240);if(text)links[p.key]=text;}
 return {jobs,links,reflection:cleanText(raw?.reflection,1200)};
}
export function changeMapJob(s,id,ids){
 if(!ids.has(id))return s;
 const exists=s.jobs.includes(id);
 if(!exists&&s.jobs.length>=MAP_LIMIT)return s;
 return cleanCareerMap({...s,jobs:exists?s.jobs.filter(x=>x!==id):[...s.jobs,id]},ids);
}
export function editMap(s,key,value,ids){
 if(typeof value!=="string")return s;
 if(key==="reflection")return cleanCareerMap({...s,reflection:value},ids);
 if(!mapPairs(s.jobs).some(p=>p.key===key))return s;
 return cleanCareerMap({...s,links:{...s.links,[key]:value}},ids);
}

// A direct add is idempotent; it must never toggle off a selected occupation.
export function addMapJob(s,id,ids){
 if(!ids.has(id)||s.jobs.includes(id)||s.jobs.length>=MAP_LIMIT)return s;
 return changeMapJob(s,id,ids);
}
export function mapSummary(s){
 const pairs=mapPairs(s.jobs),written=pairs.filter(p=>String(s.links[p.key]||"").trim());
 return {jobs:s.jobs.length,connections:written.length,possible:pairs.length,hasReflection:!!s.reflection.trim()};
}
