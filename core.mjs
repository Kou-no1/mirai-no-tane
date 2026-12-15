import {cleanObservations} from "./workplace-state.mjs";
import {cleanGrowth} from "./growth-state.mjs";
import {cleanProjects} from "./project-state.mjs";
import {cleanTours} from "./career-tour.mjs";
import {cleanWorkLab} from "./work-lab.mjs";
import {cleanCareerGuide} from "./career-guide.mjs";
import {cleanCareerMap} from "./career-map.mjs";
import {cleanStudio} from "./future-studio.mjs";
import {cleanMeeting} from "./future-meeting.mjs";
import {cleanLife} from "./life-state.mjs";
import {cleanPath} from "./path-state.mjs";
import {cleanSchool} from "./school.mjs";
import {cleanAdventure} from "./adventure.mjs";
import {cleanExplorer} from "./compass-v3.mjs";
export const STAGES=[{id:"p12",name:"小1・2",title:"はっけん",label:"しごとを みつけよう"},{id:"p34",name:"小3・4",title:"たんけん",label:"まちと しごとの つながり"},{id:"p56",name:"小5・6",title:"研究",label:"仕事を調べて自分を考える"},{id:"junior",name:"中学生",title:"キャリア探究",label:"価値観・職場体験・進路"},{id:"senior",name:"高校生",title:"未来設計",label:"学問・働き方・将来を考える"}];
export const TAGS=["作る","人を助ける","調べる","考える","表現する","話す","自然","体を動かす","観察する","正確に作業する","守る"];
const QUESTIONS=[
["どんなことをするのが好き？",["作る","人を助ける","調べる","体を動かす","自然","表現する"]],
["遊びや活動で楽しいことは？",["考える","話す","観察する","作る","体を動かす","守る"]],
["時間を忘れて取り組むことは？",["正確に作業する","調べる","表現する","考える","自然","人を助ける"]],
["だれかと活動するとき、何をしたい？",["話す","人を助ける","作る","守る","考える","観察する"]],
["もっと知りたいことは？",["自然","調べる","作る","表現する","正確に作業する","体を動かす"]],
["どんなことを大切にしたい？",["守る","人を助ける","話す","考える","正確に作業する","自然"]]];
const YOUNG=["なにを するのが すき？","あそぶとき、なにが たのしい？","もっと やってみたいことは？","ともだちと なにを したい？","なにを しりたい？","なにを たいせつに したい？"];
const OLDER=[["どんな活動に自分から取り組む？","困ったとき、どんな行動を取りたい？","得意を伸ばしたい活動は？","チームでどんな役割を担いたい？","学びを深めたい分野は？","仕事や生活で大切にしたいことは？"],["関心を持続できる活動は？","課題に直面したとき、どんな方法を好む？","これから育てたい力は？","組織や地域でどう貢献したい？","学問・技術をどんな活動に生かしたい？","働く上で大切にしたい行動は？"]];
export const tagKana={"作る":"つくる","人を助ける":"ひとを たすける","調べる":"しらべる","考える":"かんがえる","表現する":"えや おんがくなどで つたえる","話す":"はなす","自然":"しぜんと ふれあう","体を動かす":"からだを うごかす","観察する":"よく みる","正確に作業する":"ていねいに しごとをする","守る":"あんぜんを まもる"};
export function questions(stage){return QUESTIONS.map(([q,opts],i)=>({id:"q"+i,q:stage==="p12"?YOUNG[i]:stage==="junior"?OLDER[0][i]:stage==="senior"?OLDER[1][i]:q,opts}));}
export function normalize(s){return String(s??"").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).trim();}
export function searchJobs(jobs,q="",category="",tag=""){const words=normalize(q).split(/\s+/).filter(Boolean);return jobs.filter(j=>(!category||j.category===category)&&(!tag||j.tags.includes(tag))&&words.every(w=>normalize([j.name,j.kana,j.summary,j.subjects,j.workplace,j.tools,...(j.detail?.aliases||[]),...j.tags,...j.tasks].join(" ")).includes(w)));}
export function recommend(jobs,answers){const weights={};for(const a of answers)for(const t of new Set(a))if(TAGS.includes(t))weights[t]=(weights[t]||0)+1;return jobs.map(j=>({job:j,matched:j.tags.filter(t=>weights[t]),score:j.tags.reduce((s,t)=>s+(weights[t]||0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.job.id.localeCompare(b.job.id));}
export function emptyState(){return {version:1,stage:null,mono:false,favorites:[],compare:[],notes:{},compass:[],history:[],explorer:cleanExplorer(null),adventure:cleanAdventure(null),school:cleanSchool(null),path:cleanPath(null),life:cleanLife(null),futureMeeting:cleanMeeting(null),futureStudio:cleanStudio(null),careerMap:cleanCareerMap(null),careerGuide:cleanCareerGuide(null),workLab:cleanWorkLab(null),careerTour:cleanTours(null),projects:cleanProjects(null),careerGrowth:cleanGrowth(null),workplaceObservation:cleanObservations(null)};}
export function validateState(s,jobs){const base=emptyState(),ids=new Set(jobs.map(j=>j.id));if(!s||s.version!==1)return base;const arr=(a,max)=>Array.isArray(a)?[...new Set(a.filter(x=>ids.has(x)))].slice(0,max):[];const notes={};for(const [k,v] of Object.entries(s.notes||{}))if(ids.has(k)&&v&&typeof v==="object")notes[k]=Object.fromEntries(Object.entries(v).filter(([f,t])=>["reason","facts","challenge","question","future","sources"].includes(f)&&typeof t==="string").map(([f,t])=>[f,t.slice(0,5000)]));return {...base,stage:STAGES.some(x=>x.id===s.stage)?s.stage:null,mono:s.mono===true,favorites:arr(s.favorites,10000),compare:arr(s.compare,3),notes,explorer:cleanExplorer(s.explorer),adventure:cleanAdventure(s.adventure,ids),school:cleanSchool(s.school,ids),path:cleanPath(s.path,ids),life:cleanLife(s.life),futureMeeting:cleanMeeting(s.futureMeeting),futureStudio:cleanStudio(s.futureStudio,ids),careerMap:cleanCareerMap(s.careerMap,ids),careerGuide:cleanCareerGuide(s.careerGuide),workLab:cleanWorkLab(s.workLab),careerTour:cleanTours(s.careerTour),projects:cleanProjects(s.projects),careerGrowth:cleanGrowth(s.careerGrowth,ids),workplaceObservation:cleanObservations(s.workplaceObservation),compass:Array.isArray(s.compass)?s.compass.slice(0,6).map(a=>Array.isArray(a)?[...new Set(a.filter(x=>TAGS.includes(x)))]:[]):[],history:Array.isArray(s.history)?s.history.filter(x=>x&&typeof x.date==="string"&&STAGES.some(z=>z.id===x.stage)&&Array.isArray(x.tags)).slice(-100).map(x=>({date:x.date,stage:x.stage,tags:x.tags.filter(t=>TAGS.includes(t))})):[]};}
export function toggleId(list,id,max=Infinity){return list.includes(id)?list.filter(x=>x!==id):list.length<max?[...list,id]:list;}
export function researchFields(stage){const common=[["reason","興味をもった理由"],["facts","調べて分かったこと"],["challenge","大変なこと・必要な工夫"],["question","もっと知りたいこと"],["future","自分とのつながり・次の一歩"],["sources","調べた資料・出典"]];if(stage==="p12")return [["reason","きになった わけ"],["facts","わかった こと"],["question","もっと しりたい こと"]];if(stage==="p34")return [["reason","しらべたい わけ"],["facts","しごとと まちの つながり"],["challenge","しごとの くふう"],["question","もっと しりたい こと"],["sources","しらべた もの"]];if(stage==="senior")return [["reason","関心を持った背景"],["facts","仕事内容・働く環境"],["challenge","課題・必要な力・進路条件"],["question","比較・検証したい問い"],["future","価値観との関係・次の行動"],["sources","出典・確認日"]];return common;}

export const PAGE_SIZE=24;
export function paginate(items,page=0,size=PAGE_SIZE){const pageCount=Math.max(1,Math.ceil(items.length/size));const index=Math.max(0,Math.min(pageCount-1,Number.isInteger(page)?page:0));return {items:items.slice(index*size,(index+1)*size),page:index,pageCount,total:items.length};}
export function stageInquiry(stage,j){const question=j.detail?.question;switch(stage){case "p12":return {label:"かんがえて みよう",text:"この しごとは、だれを たすけているのかな？"};case "p34":return {label:"まちとの つながり",text:"この しごとの ひとが いなかったら、まちで どんなことが おきるかな？"};case "p56":return {label:"研究の問い",text:question||"この仕事で使う道具や工夫には、どんな理由があるのだろう？"};case "junior":return {label:"職場体験・インタビュー",text:question||"実際に働く人に、仕事で工夫していることや大変なことを聞くなら、どんな質問がよいだろう？"};default:return {label:"進路・キャリア探究",text:"この仕事と自分の関心・価値観を比較しよう。必要な学び、資格の有無、働く環境を資料で確認しよう。"};}}
export function taskExamples(j){return j.detail?.steps?.length?j.detail.steps:j.tasks.map(t=>["仕事の例",t]);}
export function toolExamples(j){return j.detail?.tools?.length?j.detail.tools:j.tools.split("・").map(t=>[t,"使い方や目的を調べてみよう。"]);}
export function adjacentJobs(jobs,id){const i=jobs.findIndex(j=>j.id===id);if(i<0)return {prev:null,next:null};return {prev:jobs[i-1]||null,next:jobs[i+1]||null};}
