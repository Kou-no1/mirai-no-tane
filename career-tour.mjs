import {MISSIONS} from "./adventure-data.mjs";
import {GAMES} from "./practice-games.mjs";
import {SIMULATIONS} from "./career-simulations.mjs";
import {WORK_TASKS,workGroup,savedWorkResult} from "./work-lab.mjs";
export const CAREER_TOURS=[
  {
    "id": "food",
    "title": "食べ物が届くまで",
    "easy": "たべものが とどくまで",
    "theme": "くらしと食",
    "intro": "町の交流会で食べ物を届ける計画を考えよう。作物を育てる人、商品を準備する人、届ける人の工夫をつなげる。",
    "stops": [
      {
        "source": "work-task/farm-basic",
        "place": "farm",
        "role": "育てる",
        "why": "畑の条件を調べ、作物の計画を考える。"
      },
      {
        "source": "game/packing",
        "place": "market",
        "role": "準備する",
        "why": "注文どおりの個数を確認する。"
      },
      {
        "source": "work-task/route-basic",
        "place": "market",
        "role": "届ける",
        "why": "配達先と移動順を考える。"
      }
    ],
    "questions": [
      {
        "label": "育てた食材を使って商品を準備するとき、どんな情報を共有したい？",
        "options": [
          [
            "quantity",
            "種類・数量・受け渡し時期など"
          ],
          [
            "color",
            "好きな色だけ"
          ],
          [
            "none",
            "何も伝えない"
          ]
        ],
        "answer": "quantity",
        "reason": "必要な食材の情報や時期を共有すると、準備の計画を立てやすい。実際には衛生や品質などの確認も必要。"
      },
      {
        "label": "商品を届ける前に、準備した人と配達する人が確認したいことは？",
        "options": [
          [
            "fast",
            "早く届けることだけ"
          ],
          [
            "order",
            "注文内容・個数・届け先・受け渡し条件"
          ],
          [
            "guess",
            "届け先を想像して決める"
          ]
        ],
        "answer": "order",
        "reason": "注文と配送情報の確認が、間違いを減らし、相手の希望に沿った受け渡しにつながる。"
      }
    ],
    "reflection": "食べ物を届けるまでに、3つの仕事がどんな情報を伝え合うとよい？"
  },
  {
    "id": "learning",
    "title": "みんなが学べる図書室",
    "easy": "みんなの としょしつ",
    "theme": "学びと文化",
    "intro": "新しい図書室を考えよう。建物の使いやすさ、本の探しやすさ、子どもの学び方を、それぞれの職業から調べる。",
    "stops": [
      {
        "source": "simulation/architecture",
        "place": "library",
        "role": "空間を考える",
        "why": "本棚と通路、使う人の視点を考える。"
      },
      {
        "source": "work-task/shelf-basic",
        "place": "library",
        "role": "資料を整える",
        "why": "本を探しやすい順番に整理する。"
      },
      {
        "source": "work-task/lesson-basic",
        "place": "school",
        "role": "学びを支える",
        "why": "活動時間と学び方を組み合わせる。"
      }
    ],
    "questions": [
      {
        "label": "設計する人と司書が相談するなら、何を確かめるとよい？",
        "options": [
          [
            "shelves",
            "利用する人の動き、本の置き方、資料の探しやすさ"
          ],
          [
            "more",
            "本棚を増やすことだけ"
          ],
          [
            "ignore",
            "使う人の意見を聞かない"
          ]
        ],
        "answer": "shelves",
        "reason": "空間の使いやすさと資料の利用方法を合わせて考えると、異なる人の学びを支えやすい。"
      },
      {
        "label": "先生と司書が授業の準備をするとき、大切なことは？",
        "options": [
          [
            "same",
            "全員が同じ本を読むようにすることだけ"
          ],
          [
            "goals",
            "学習の目標・資料・子どもの使い方を相談する"
          ],
          [
            "unrelated",
            "学ぶ内容と関係なく本を選ぶ"
          ]
        ],
        "answer": "goals",
        "reason": "学ぶ目的に合う資料や利用方法を考え、子どもが調べ方を選べるようにする。"
      }
    ],
    "reflection": "図書室をもっと使いやすくするため、3つの仕事にどんな提案をしたい？"
  },
  {
    "id": "nature",
    "title": "生き物と自然を守る",
    "easy": "いきものと しぜんを まもる",
    "theme": "自然と科学",
    "intro": "町で自然を守る展示と取組を考えよう。動物の観察、研究データ、環境の計画を結びつけて、分かったことと分からないことを整理する。",
    "stops": [
      {
        "source": "work-task/animal-basic",
        "place": "zoo",
        "role": "様子を記録する",
        "why": "観察した事実と未確認のことを区別する。"
      },
      {
        "source": "work-task/research-basic",
        "place": "factory",
        "role": "根拠を比べる",
        "why": "条件とデータを比べ、結論の範囲を考える。"
      },
      {
        "source": "simulation/environment",
        "place": "park",
        "role": "地域の計画を考える",
        "why": "環境と地域の人、生き物への影響を考える。"
      }
    ],
    "questions": [
      {
        "label": "観察した人から研究者へ記録を渡すとき、大切なことは？",
        "options": [
          [
            "conclusion",
            "推測した原因だけを伝える"
          ],
          [
            "records",
            "観察した事実・条件・未確認の点を分けて伝える"
          ],
          [
            "fill",
            "見ていない記録を想像で埋める"
          ]
        ],
        "answer": "records",
        "reason": "事実と推測を分けると、研究でどこをさらに確かめるべきか考えやすい。"
      },
      {
        "label": "研究データを使って自然を守る計画を考えるときは？",
        "options": [
          [
            "one",
            "一つの数値だけで決める"
          ],
          [
            "all",
            "架空の結果を現実の自然にそのまま当てはめる"
          ],
          [
            "compare",
            "記録の限界を確かめ、地域や生き物への影響も比べる"
          ]
        ],
        "answer": "compare",
        "reason": "データは判断の材料の一つ。実際の条件や異なる人の視点も確かめて計画を検討する。"
      }
    ],
    "reflection": "観察・研究・環境の計画をつなげると、どんなことを新しく調べたくなる？"
  }
];
export const TOUR_NOTE_LIMIT=600;
export const tourById=id=>CAREER_TOURS.find(t=>t.id===id);
export const EXPERIENCE_SOURCES=[
 ...MISSIONS.map(m=>({route:"mission/"+m.id,id:m.id,job:m.job,label:m.name,kind:"mission"})),
 ...GAMES.map(g=>({route:"game/"+g.id,id:g.id,job:g.job,label:g.name,kind:"game"})),
 ...SIMULATIONS.map(s=>({route:"simulation/"+s.id,id:s.id,job:s.job,label:s.name,kind:"simulation"})),
 ...WORK_TASKS.map(t=>({route:"work-task/"+t.id,id:t.id,job:workGroup(t.group).job,label:t.name,kind:"work"}))
];
export const sourceByRoute=route=>EXPERIENCE_SOURCES.find(s=>s.route===route);
export function sourceStatus(state,route){
 const s=sourceByRoute(route);if(!s)return {done:false,date:""};
 const a=state?.adventure||{};
 let record=null;
 if(s.kind==="mission"){const m=a.missions?.[s.id];if(m?.complete)record=m;}
 else if(s.kind==="game"){const g=a.games?.[s.id];if(g?.completedAt)record={date:g.completedAt};}
 else if(s.kind==="simulation"){const history=a.simulations?.[s.id]?.history;if(Array.isArray(history)&&history.length)record=history[history.length-1];}
 else record=savedWorkResult(state?.workLab,s.id);
 return {done:!!record,date:typeof record?.date==="string"?record.date.slice(0,40):""};
}
export function collectionCards(state){
 const discovered=new Set((Array.isArray(state?.adventure?.discovered)?state.adventure.discovered:[]).map(x=>x.id));
 const byJob=new Map();
 for(const s of EXPERIENCE_SOURCES){
  const status=sourceStatus(state,s.route),item=byJob.get(s.job)||{job:s.job,discovered:discovered.has(s.job),activities:[],completed:0};
  item.activities.push({...s,...status});if(status.done)item.completed++;byJob.set(s.job,item);
 }
 return [...byJob.values()];
}
const clip=(v,max)=>typeof v==="string"?v.slice(0,max):"";
function cleanDraft(t,v){
 return {answers:t.questions.map((q,i)=>q.options.some(o=>o[0]===v?.answers?.[i])?v.answers[i]:""),reflection:clip(v?.reflection,TOUR_NOTE_LIMIT)};
}
export function cleanTours(raw){
 const drafts={},results={};
 for(const t of CAREER_TOURS){
  if(raw?.drafts?.[t.id]&&typeof raw.drafts[t.id]==="object")drafts[t.id]=cleanDraft(t,raw.drafts[t.id]);
  const r=raw?.results?.[t.id];if(r&&typeof r==="object"){
   const p=cleanDraft(t,r);
   if(p.answers.every(Boolean))results[t.id]={...p,date:clip(r.date,40)};
  }
 }
 return {active:tourById(raw?.active)?raw.active:"",drafts,results};
}
export function tourDraft(s,id){const t=tourById(id);return t?cleanDraft(t,s?.drafts?.[id]):null;}
export function tourProgress(state,id){
 const t=tourById(id);if(!t)return null;
 const stops=t.stops.map(p=>({...p,activity:sourceByRoute(p.source),...sourceStatus(state,p.source)}));
 return {stops,done:stops.filter(s=>s.done).length,total:stops.length,all:stops.every(s=>s.done)};
}
export function setActiveTour(s,id){if(id!==""&&!tourById(id))return s;return {...s,active:id};}
export function editTour(s,id,action,value,index){
 const t=tourById(id),p=tourDraft(s,id);if(!t)return s;
 if(action==="answer"){if(!Number.isInteger(index)||!t.questions[index]?.options.some(o=>o[0]===value))return s;p.answers[index]=value;}
 else if(action==="reflection"){if(typeof value!=="string")return s;p.reflection=clip(value,TOUR_NOTE_LIMIT);}
 else return s;
 return {...s,drafts:{...s.drafts,[id]:p}};
}
export function saveTour(state,id,date){
 const t=tourById(id),p=tourDraft(state?.careerTour,id);
 if(!t||!tourProgress(state,id).all||!p.answers.every(Boolean))return state.careerTour;
 return {...state.careerTour,results:{...state.careerTour.results,[id]:{...p,date:clip(date,40)}}};
}
export function activeReturn(state,route){
 const t=tourById(state?.careerTour?.active);
 return t?.stops.some(s=>s.source===route||(s.source.startsWith("work-task/")&&route==="work-report/"+s.source.split("/")[1]))?t:null;
}
