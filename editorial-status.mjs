import {JOB_DEEP_PROFILES} from "./job-deep-data.mjs";
import {VISUAL_ASSETS} from "./visual-manifest.mjs";
import {approvedVideos,CAREER_VIDEOS} from "./career-video.mjs";
const nonempty=v=>typeof v==="string"&&v.trim().length>0;
const https=v=>{try{return typeof v==="string"&&new URL(v).protocol==="https:"&&!new URL(v).username&&!new URL(v).password;}catch{return false;}};
const dateOK=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
export function sourceRecordValid(s,deep=false){
 return !!s&&nonempty(s.title)&&https(s.url)&&dateOK(s.checkedAt)&&(deep?nonempty(s.scope):Array.isArray(s.fields)&&s.fields.length>0&&s.fields.every(nonempty)&&nonempty(s.note));
}
export function editorialIssues(jobs,profiles=JOB_DEEP_PROFILES){
 const issues=[],ids=new Set(jobs.map(j=>j.id));
 for(const j of jobs){
  const r=j.review;
  if(!r||!["draft","partially-checked"].includes(r.status)||!Array.isArray(r.sources)||!Array.isArray(r.researchLinks)||!r.researchLinks.every(https)){issues.push(j.id+": invalid review metadata");continue;}
  if((r.status==="draft"&&r.sources.length)||(r.status==="partially-checked"&&!r.sources.length)||!r.sources.every(s=>sourceRecordValid(s)))issues.push(j.id+": invalid source scope");
 }
 for(const p of profiles)if(!ids.has(p.job)||p.source&&!sourceRecordValid(p.source,true))issues.push(p.job+": invalid workplace source");
 return issues;
}
export function editorialSummary(jobs,profiles=JOB_DEEP_PROFILES,visuals=VISUAL_ASSETS,videos=CAREER_VIDEOS){
 const partial=jobs.filter(j=>j.review?.status==="partially-checked"&&j.review.sources?.length&&j.review.sources.every(s=>sourceRecordValid(s)));
 return {total:jobs.length,partial:partial.length,draft:jobs.filter(j=>j.review?.status==="draft").length,deepTotal:profiles.length,deepPartial:profiles.filter(p=>p.source&&sourceRecordValid(p.source,true)).length,jobImages:jobs.filter(j=>j.image?.status==="approved").length,deepImages:visuals.filter(v=>v.id.startsWith("deep-")&&v.status==="approved").length,deepSlots:visuals.filter(v=>v.id.startsWith("deep-")).length,videos:approvedVideos(videos,jobs.map(j=>j.id)).length};
}
export function editorialRows(jobs,profiles=JOB_DEEP_PROFILES){
 const byJob=new Map(jobs.map(j=>[j.id,j]));
 return {basic:jobs.filter(j=>j.review?.status==="partially-checked"&&j.review.sources?.length&&j.review.sources.every(s=>sourceRecordValid(s))).map(j=>({id:j.id,name:j.name,sources:j.review.sources})),deep:profiles.filter(p=>p.source&&sourceRecordValid(p.source,true)&&byJob.has(p.job)).map(p=>({id:p.job,name:byJob.get(p.job).name,sources:[p.source]}))};
}
export const PILOT_TASKS=[
 {id:"learner",title:"児童生徒：仕事を知って比べる",minutes:"目安10〜15分",start:"learning-directory",task:"気になる仕事を2つ調べ、一つの体験を選び、仕事の共通点・違いと次の問いを記録する。",evidence:"2職業の比較、体験の選択、自分の言葉による発見。"},
 {id:"school",title:"先生：授業準備と実践",minutes:"準備時間を実測・授業45/50分",start:"use-guide",task:"学年・テーマを選び、指導案と白紙教材を用意。授業で児童が根拠を説明できるか観察する。",evidence:"準備時間、教材の修正点、匿名の学習成果の特徴。"},
 {id:"family",title:"家庭：親子で探究",minutes:"目安10分",start:"use-guide",task:"親子で仕事の話を読み、気になる仕事を調べ、次に知りたいことを話す。",evidence:"親子の対話、次の問い、操作のつまずき。"}
];
