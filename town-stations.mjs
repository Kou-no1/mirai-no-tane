import {DISTRICTS,PLACES,MISSIONS} from "./adventure-data.mjs";
import {GAMES} from "./practice-games.mjs";
import {SIMULATIONS} from "./career-simulations.mjs";
import {WORK_TASKS,workGroup} from "./work-lab.mjs";
import {EXPERIENCE_SOURCES,sourceStatus,tourById,tourProgress} from "./career-tour.mjs";
const gamePlace={packing:"market",sorting:"factory","water-data":"cityhall"};
const labPlace={"library-sort":"library","delivery-plan":"market","lesson-plan":"school","animal-observation":"zoo","research-data":"factory","farm-plan":"farm"};
export const DISTRICT_COPY={
 life:{number:"01",short:"くらし",easy:"くらし",detail:"食べ物・健康・地域の安全を支える仕事"},
 learning:{number:"02",short:"学び・文化",easy:"まなび・ぶんか",detail:"学ぶ人や文化、作品づくりを支える仕事"},
 nature:{number:"03",short:"自然・生き物",easy:"しぜん・いきもの",detail:"食べ物や動物、自然環境を支える仕事"},
 industry:{number:"04",short:"交通・技術・スポーツ",easy:"のりもの・ぎじゅつ・うんどう",detail:"ものづくり、移動、運動を支える仕事"}
};
// Fictional learning stations, not assertions about actual workplaces.
export const STATION_ACTIVITIES=EXPERIENCE_SOURCES.map(s=>{
 let place="",description="";
 if(s.kind==="mission"){const m=MISSIONS.find(x=>x.id===s.id);place=m.place||(m.id==="architect-room"?"library":"");description=m.scenario;}
 else if(s.kind==="game"){const g=GAMES.find(x=>x.id===s.id);place=gamePlace[g.id];description=g.description;}
 else if(s.kind==="simulation"){const g=SIMULATIONS.find(x=>x.id===s.id);place=g.place;description=g.description;}
 else {const t=WORK_TASKS.find(x=>x.id===s.id),g=workGroup(t.group);place=labPlace[g.id];description=t.intro;}
 return {...s,place,description};
});
export const stationKindLabel=k=>({mission:"場面ミッション",game:"操作ミニゲーム",simulation:"設計ラボ",work:"職業体験ラボ"}[k]||"体験");
export function stationActivities(state,id){return STATION_ACTIVITIES.filter(a=>a.place===id).map(a=>({...a,...sourceStatus(state,a.route)}));}
export function stationOverview(state,id){
 const p=PLACES.find(p=>p.id===id);if(!p)return null;
 const activities=stationActivities(state,id),discovered=new Set((state?.adventure?.discovered||[]).map(x=>x.id));
 return {place:p,activities,done:activities.filter(a=>a.done).length,total:activities.length,visited:!!state?.adventure?.visited?.includes(id),found:p.jobs.filter(id=>discovered.has(id)).length};
}
export function townOverview(state){
 const zones=DISTRICTS.map(d=>({...d,copy:DISTRICT_COPY[d.id],stations:PLACES.filter(p=>p.district===d.id).map(p=>stationOverview(state,p.id))}));
 const stations=zones.flatMap(z=>z.stations);
 return {zones,visited:stations.filter(p=>p.visited).length,places:stations.length,checked:stations.reduce((n,p)=>n+p.done,0),total:stations.reduce((n,p)=>n+p.total,0)};
}
export function suggestedTour(state){
 const t=tourById(state?.careerTour?.active);if(!t)return null;
 const progress=tourProgress(state,t.id);
 return {tour:t,progress,next:progress.stops.find(p=>!p.done)||null,saved:!!state?.careerTour?.results?.[t.id]};
}

export const stationForRoute=route=>STATION_ACTIVITIES.find(a=>a.route===route)?.place||null;
const normalize=v=>String(v??"").normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
export function filterStationActivities(state,getJob,query="",district="all",status="all"){
 const words=normalize(query).trim().split(/\s+/).filter(Boolean);
 return STATION_ACTIVITIES.map(a=>{
  const p=PLACES.find(p=>p.id===a.place),job=getJob(a.job),progress=sourceStatus(state,a.route);
  return {...a,...progress,station:p,searchText:normalize([a.label,a.description,stationKindLabel(a.kind),job?.name,job?.kana,p?.name,p?.kana].join(" "))};
 }).filter(a=>(district==="all"||a.station?.district===district)&&(status==="all"||status==="new"&&!a.done||status==="recorded"&&a.done)&&words.every(w=>a.searchText.includes(w))).sort((a,b)=>Number(a.done)-Number(b.done));
}
