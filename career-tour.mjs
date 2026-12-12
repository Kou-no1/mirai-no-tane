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
  },
  {
    "id": "manufacturing",
    "title": "使いやすい商品を届けよう",
    "easy": "つかいやすい ものを とどけよう",
    "theme": "ものづくりと経済",
    "intro": "町の人が使いやすい商品を考えよう。設計、品質の確認、お店の計画をつなぎ、使う人の声も大切にする。別々の架空の商品や条件で練習し、共通する工夫を見つけよう。",
    "stops": [
      {
        "source": "simulation/product",
        "place": "factory",
        "role": "使う人に合わせる",
        "why": "材料やふたを選び、使いやすさと費用を比べる。"
      },
      {
        "source": "game/sorting",
        "place": "factory",
        "role": "品質を確かめる",
        "why": "練習用の測定値を比べ、確認が必要な部品を見つける。"
      },
      {
        "source": "simulation/shop",
        "place": "market",
        "role": "販売を計画する",
        "why": "架空のパン店で価格や仕入れ数、売れ残りを考える。"
      }
    ],
    "questions": [
      {
        "label": "設計する人と品質を確かめる人は、どんな情報を共有するとよい？",
        "options": [
          [
            "look",
            "商品の色だけ"
          ],
          [
            "criteria",
            "商品の目的・確認する項目・測定の条件"
          ],
          [
            "skip",
            "確認しなくてもよいという思い込み"
          ]
        ],
        "answer": "criteria",
        "reason": "何を確かめるのかを共有すると、同じ条件で記録を比べ、気づいた点を設計に生かしやすくなる。実際の商品には個別の基準がある。"
      },
      {
        "label": "お店で使う人の声を聞いたら、どう生かすとよい？",
        "options": [
          [
            "feedback",
            "困った点や希望を整理して、設計や品質の担当者に伝える"
          ],
          [
            "profit",
            "売上の数字だけを見て決める"
          ],
          [
            "promise",
            "確認していない性能を約束する"
          ]
        ],
        "answer": "feedback",
        "reason": "利用者の声と記録を伝えることで、設計や商品の案内を見直す材料になる。費用、使いやすさ、品質を合わせて考えよう。"
      }
    ],
    "reflection": "ものを作る人・確かめる人・販売する人が協力すると、どんなよいことがある？"
  },
  {
    "id": "resilience",
    "title": "安心して暮らせる町を考えよう",
    "easy": "あんしんして くらせる まち",
    "theme": "地域と防災",
    "intro": "町の安心を支える仕事を調べよう。水の観測、地域の防災、駅の案内から、情報の確かめ方と伝え方を考える。実際の災害時の行動を決める教材ではないよ。",
    "stops": [
      {
        "source": "game/water-data",
        "place": "cityhall",
        "role": "変化を見つける",
        "why": "架空の測定記録から確認が必要な値を見つける。"
      },
      {
        "source": "mission/disaster-map",
        "place": "cityhall",
        "role": "地域の課題を考える",
        "why": "防災を考えるときの地域情報や人への配慮を学ぶ。"
      },
      {
        "source": "mission/railway-guide",
        "place": "station",
        "role": "分かりやすく伝える",
        "why": "駅を利用する人の立場で案内の工夫を考える。"
      }
    ],
    "questions": [
      {
        "label": "いつもと異なる測定値を見つけたとき、他の仕事の人に何を伝える？",
        "options": [
          [
            "alarm",
            "確かめる前に危険だと断定する"
          ],
          [
            "omit",
            "違う値を記録から消す"
          ],
          [
            "evidence",
            "測定した時・条件・値と、まだ確認できていない点"
          ]
        ],
        "answer": "evidence",
        "reason": "条件や不確かな点を分けて伝えると、関係者が追加確認を考えやすい。学習用の値で実際の安全性は判断できない。"
      },
      {
        "label": "地域や駅の案内を考えるとき、どんな工夫が役立つ？",
        "options": [
          [
            "small",
            "小さい文字だけで説明する"
          ],
          [
            "access",
            "情報の出どころを確かめ、文字・音声など複数の方法を考える"
          ],
          [
            "guess",
            "確認していない情報も急いで伝える"
          ]
        ],
        "answer": "access",
        "reason": "利用する人によって必要な情報や伝わりやすい方法が違う。実際の緊急時には自治体や交通機関などの公式情報を確認する。"
      }
    ],
    "reflection": "町の人に大切な情報が伝わるために、3つの仕事はどんな協力ができる？"
  },
  {
    "id": "information",
    "title": "町の発見をみんなに伝えよう",
    "easy": "まちの はっけんを つたえよう",
    "theme": "情報と文化",
    "intro": "町の魅力を紹介する架空のデジタル展示を考えよう。資料を探す仕事、展示を考える仕事、アプリを改善する仕事の力を合わせる。",
    "stops": [
      {
        "source": "mission/library-search",
        "place": "library",
        "role": "資料を探す",
        "why": "目的に合う資料を探すための考え方を学ぶ。"
      },
      {
        "source": "mission/museum-display",
        "place": "library",
        "role": "展示を考える",
        "why": "見る人に分かりやすく情報を伝える工夫を考える。"
      },
      {
        "source": "mission/software-bug",
        "place": "studio",
        "role": "使いやすくする",
        "why": "アプリの不具合を調べて改善につなげる。"
      }
    ],
    "questions": [
      {
        "label": "資料を探す人から展示を考える人へ、どんな情報を渡すとよい？",
        "options": [
          [
            "source",
            "資料の名前・出どころ・分かったこと・まだ不明なこと"
          ],
          [
            "picture",
            "見た目がよい資料だけ"
          ],
          [
            "rumor",
            "うわさを確かめずにまとめたもの"
          ]
        ],
        "answer": "source",
        "reason": "資料の出どころと内容を一緒に整理すると、展示を作る人も根拠を確かめられる。使う資料の権利にも注意する。"
      },
      {
        "label": "デジタル展示の使いにくいところを見つけたら、どう伝える？",
        "options": [
          [
            "blame",
            "誰かのせいにする"
          ],
          [
            "delete",
            "理由を調べず展示を全部消す"
          ],
          [
            "reproduce",
            "どの画面で何をしたか、起きたことと期待したことを伝える"
          ]
        ],
        "answer": "reproduce",
        "reason": "操作と起きたことを具体的に伝えると、不具合や使いづらさを確認し、改善を考える助けになる。"
      }
    ],
    "reflection": "町の魅力を正確に、分かりやすく伝えるため、3つの仕事は何を共有したい？"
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

export const TOUR_STAGE_RECOMMENDATIONS={p12:["food","learning"],p34:["food","resilience","information"],p56:["nature","manufacturing","information"],junior:["manufacturing","resilience","nature"],senior:["manufacturing","information","resilience"]};
export function tourReport(state,id,blank=false){
 const t=tourById(id);if(!t)return null;
 const r=blank?null:state?.careerTour?.results?.[id];
 if(!blank&&!r)return null;
 return {id:t.id,title:t.title,intro:t.intro,stops:t.stops.map(s=>({role:s.role,why:s.why,job:sourceByRoute(s.source).job,activity:sourceByRoute(s.source).label})),questions:t.questions.map((q,i)=>({label:q.label,choices:q.options.map(o=>o[1]),selected:r?q.options.find(o=>o[0]===r.answers[i])?.[1]||"":""})),prompt:t.reflection,reflection:r?.reflection||"",date:r?.date||"",blank};
}
