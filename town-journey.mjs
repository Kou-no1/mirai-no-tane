import {PLACES,DISTRICTS} from "./adventure-data.mjs";
import {CAREER_TOURS,sourceByRoute,sourceStatus,tourById,tourProgress,cleanTours} from "./career-tour.mjs";
import {stationOverview,townOverview,STATION_ACTIVITIES,stationForRoute} from "./town-stations.mjs";
export const ENTRANCE_COPY={
  "school": [
    "学ぶ人を支える",
    "どうすれば、みんなが自分に合った方法で学べるかな？",
    "まなびを たすける",
    "どうしたら みんなが まなびやすいかな？"
  ],
  "hospital": [
    "健康と生活を支える",
    "人の安心や生活を支えるため、どんな仕事が協力している？",
    "けんこうを まもる",
    "びょうきや けがの ひとを だれが たすける？"
  ],
  "library": [
    "知りたいことに出会う",
    "本や資料を、どんな工夫で探しやすくできる？",
    "しりたいことを さがす",
    "ほんを さがしやすく するには？"
  ],
  "market": [
    "食べ物や商品を届ける",
    "つくる人、売る人、届ける人は何を確かめ合う？",
    "ものを とどける",
    "ものが おうちに とどくまで、だれが はたらく？"
  ],
  "farm": [
    "食と生き物を育てる",
    "育つ条件を観察し、どんな計画を立てる？",
    "たべものを そだてる",
    "なにを よく みて そだてる？"
  ],
  "park": [
    "自然と暮らしを守る",
    "人と生き物が安心して過ごせる場所には、どんな工夫が必要？",
    "しぜんを まもる",
    "みんなが あんしんできる ばしょは？"
  ],
  "zoo": [
    "生き物の様子を知る",
    "見たことと、まだ分からないことをどう区別する？",
    "いきものを よくみる",
    "みたことと わからないことを わけよう。"
  ],
  "station": [
    "人と荷物の移動を支える",
    "さまざまな人に分かりやすく案内するには？",
    "いどうを たすける",
    "みんなに わかりやすい あんないは？"
  ],
  "factory": [
    "ものづくりと科学を考える",
    "使う目的に合わせ、何を作り、何を確かめる？",
    "ものを つくる",
    "つくった ものを どう たしかめる？"
  ],
  "cityhall": [
    "地域の安心を支える",
    "正しい情報を、必要な人へ届けるためにどんな協力がある？",
    "まちの あんしんを まもる",
    "たいせつな ことを どう つたえる？"
  ],
  "studio": [
    "作品と情報を伝える",
    "見る人・使う人に分かりやすく伝えるには？",
    "えや ことばで つたえる",
    "みる ひとに どう つたえる？"
  ],
  "sports": [
    "運動する人を支える",
    "練習の記録や環境を見て、どんな工夫を考える？",
    "うんどうを たすける",
    "れんしゅうで どんな くふうを する？"
  ]
};
export function entranceOverview(state,id){
 const s=stationOverview(state,id),copy=ENTRANCE_COPY[id];if(!s||!copy)return null;
 const next=s.activities.find(a=>!a.done)||s.activities[0]||null;
 return {...s,copy,next,tours:CAREER_TOURS.filter(t=>t.stops.some(x=>x.place===id))};
}
export function districtOverview(state,id){
 return townOverview(state).zones.find(z=>z.id===id)||null;
}
export function nextExperience(state,route){
 const current=sourceByRoute(route),place=PLACES.find(p=>p.id===stationForRoute(route));if(!current||!place)return null;
 const active=tourById(state?.careerTour?.active);
 if(active?.stops.some(s=>s.source===route)){
  const p=tourProgress(state,active.id),next=p.stops.find(s=>!s.done&&s.source!==route);
  if(next)return {route:next.source,label:next.activity.label,reason:"案内中のツアーの次の体験",kind:"tour"};
  return {route:"career-tour/"+active.id,label:active.title,reason:p.all?"3つの仕事の協力を振り返ろう":"ツアーの進み具合を確認しよう",kind:"tour"};
 }
 const remaining=STATION_ACTIVITIES.filter(a=>a.route!==route&&!sourceStatus(state,a.route).done);
 const same=remaining.find(a=>a.place===place.id);
 if(same)return {route:same.route,label:same.label,reason:"同じ施設で別の仕事を体験",kind:"station"};
 const district=remaining.find(a=>PLACES.find(p=>p.id===a.place)?.district===place.district);
 if(district)return {route:district.route,label:district.label,reason:"同じ地区で次の施設を探検",kind:"district"};
 const other=remaining[0];if(other)return {route:other.route,label:other.label,reason:"別の地区の仕事も見つけよう",kind:"town"};
 return {route:"town-passport",label:"探検パスポート",reason:"体験記録を振り返ろう",kind:"passport"};
}
export function recordedExperience(state,route){
 const s=sourceByRoute(route);if(!s||!sourceStatus(state,route).done)return null;
 const place=stationForRoute(route);
 return {activity:s,place,next:nextExperience(state,route)};
}
export function recordedTour(state,id){
 const t=tourById(id),r=cleanTours(state?.careerTour).results[id];if(!t||!r)return null;
 const next=CAREER_TOURS.find(x=>x.id!==id&&!cleanTours(state?.careerTour).results[x.id]);
 return {tour:t,result:r,next:next?{route:"career-tour/"+next.id,label:next.title,reason:"別の仕事のつながりを探検しよう"}:{route:"town-passport",label:"探検パスポート",reason:"これまでの探検を振り返ろう"}};
}
