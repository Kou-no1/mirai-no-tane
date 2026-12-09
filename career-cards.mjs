import {collectionCards,CAREER_TOURS,sourceByRoute} from "./career-tour.mjs";
import {PLACES} from "./adventure-data.mjs";
import {stationForRoute,stationKindLabel} from "./town-stations.mjs";
import {MAP_LIMIT} from "./career-map.mjs";
const normalize=v=>String(v??"").normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
export function careerCards(state,getJob){
 return collectionCards(state).flatMap(c=>{
  const job=getJob(c.job);if(!job)return [];
  const activities=c.activities.map(a=>({...a,station:PLACES.find(p=>p.id===stationForRoute(a.route)),kindLabel:stationKindLabel(a.kind)}));
  const districts=[...new Set(activities.map(a=>a.station?.district).filter(Boolean))];
  const tours=CAREER_TOURS.filter(t=>t.stops.some(s=>sourceByRoute(s.source)?.job===c.job)).map(t=>({id:t.id,title:t.title,easy:t.easy,roles:t.stops.filter(s=>sourceByRoute(s.source)?.job===c.job).map(s=>s.role)}));
  const status=c.completed?"experienced":c.discovered?"discovered":"new";
  return [{...c,job,activities,districts,tours,status,onMap:!!state?.careerMap?.jobs?.includes(c.job),mapFull:(state?.careerMap?.jobs?.length||0)>=MAP_LIMIT,next:activities.find(a=>!a.done)||activities[0]||null}];
 });
}
export function careerCard(state,getJob,id){return careerCards(state,getJob).find(c=>c.job.id===id)||null;}
export function filterCareerCards(cards,query="",status="all",district="all"){
 const words=normalize(query).trim().split(/\s+/).filter(Boolean);
 return cards.filter(c=>{
  const hay=normalize([c.job.name,c.job.kana,c.job.summary,...(c.job.tags||[]),...c.activities.flatMap(a=>[a.label,a.station?.name,a.station?.kana]),...c.tours.map(t=>t.title)].join(" "));
  return (status==="all"||c.status===status)&&(district==="all"||c.districts.includes(district))&&words.every(w=>hay.includes(w));
 }).sort((a,b)=>Number(b.status==="experienced")-Number(a.status==="experienced")||Number(b.status==="discovered")-Number(a.status==="discovered"));
}
