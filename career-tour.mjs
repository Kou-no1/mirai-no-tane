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
    "id": "making",
    "title": "ものづくりとお店をつなぐ",
    "easy": "ものづくりと おみせ",
    "theme": "ものづくり・商業",
    "intro": "使う人の希望に合う商品を考え、製品を確かめ、お店で届ける工夫を考えよう。3つの体験は別々の架空の商品を題材にしているよ。共通する仕事の考え方を見つけよう。",
    "stops": [
      {
        "source": "simulation/product",
        "place": "factory",
        "role": "使う人を考える",
        "why": "ボトルの部品や材料を選び、使いやすさと費用を比べる。"
      },
      {
        "source": "game/sorting",
        "place": "factory",
        "role": "品質を確かめる",
        "why": "架空の部品の測定値を練習用の範囲と照らし合わせる。"
      },
      {
        "source": "simulation/shop",
        "place": "market",
        "role": "商品を届ける",
        "why": "販売する数と費用、売れ残りを考える。"
      }
    ],
    "questions": [
      {
        "label": "商品を企画する人と品質を確かめる人は、何を共有するとよい？",
        "options": [
          [
            "looks",
            "見た目の好みだけ"
          ],
          [
            "spec",
            "使う目的・必要な品質・確認する条件"
          ],
          [
            "guess",
            "確認結果を推測で決める"
          ]
        ],
        "answer": "spec",
        "reason": "目的と確認条件を共有すると、何を確かめ、どこを改善するか相談しやすい。実際の製品では用途に合う基準が必要。"
      },
      {
        "label": "お店から利用する人の声が届いたら、どう生かせる？",
        "options": [
          [
            "listen",
            "作る人や確認する人と共有して、必要な改善を考える"
          ],
          [
            "hide",
            "困った点は伝えない"
          ],
          [
            "all",
            "一人の意見だけで全ての仕様を決める"
          ]
        ],
        "answer": "listen",
        "reason": "利用者の声と他の根拠を比べながら、使いやすさや品質、費用のバランスを見直せる。"
      }
    ],
    "reflection": "商品をつくる人、品質を確かめる人、お店で働く人は、どんな情報を伝え合うとよい？"
  },
  {
    "id": "safe-town",
    "title": "安心して暮らせるまち",
    "easy": "あんしんして くらせる まち",
    "theme": "地域と公共サービス",
    "intro": "地域の人が安心して生活できるよう、防災の案内、駅の案内、水の記録を調べよう。架空の学習ミッションで、実際の防災や水質の判断には使わないよ。",
    "stops": [
      {
        "source": "mission/disaster-map",
        "place": "cityhall",
        "role": "地域の備えを考える",
        "why": "多様な住民に届く防災案内について考える。"
      },
      {
        "source": "mission/railway-guide",
        "place": "station",
        "role": "移動を支える",
        "why": "駅で必要な案内と利用する人の視点を考える。"
      },
      {
        "source": "game/water-data",
        "place": "cityhall",
        "role": "記録を確かめる",
        "why": "架空の観測値を確認し、再確認が必要な記録を見つける。"
      }
    ],
    "questions": [
      {
        "label": "地域の案内を作る人と駅で働く人が相談するとき、何を大切にする？",
        "options": [
          [
            "clear",
            "正確な情報、読みやすさ、利用者の違いを確かめる"
          ],
          [
            "one",
            "一つの伝え方だけで十分と決める"
          ],
          [
            "old",
            "情報が変わっても確かめない"
          ]
        ],
        "answer": "clear",
        "reason": "情報の正確さと、さまざまな人に伝わる方法を考えることが大切。実際の災害時は自治体などの公式情報に従う。"
      },
      {
        "label": "水の記録にいつもと違う値が見つかったら、どんな共有が役立つ？",
        "options": [
          [
            "safe",
            "一つの値だけで安全と決める"
          ],
          [
            "hide",
            "気になる記録を消す"
          ],
          [
            "verify",
            "測った条件と値を担当者に伝え、確認する"
          ]
        ],
        "answer": "verify",
        "reason": "異なる値が出た理由は記録だけでは決められない。専門の担当者が測定条件や基準を確かめる。"
      }
    ],
    "reflection": "町の人が安心して暮らすため、情報を正しく伝える仕事同士にどんな協力がある？"
  },
  {
    "id": "culture",
    "title": "文化や知識を未来に伝える",
    "easy": "たいせつな ことを みらいへ",
    "theme": "文化・情報",
    "intro": "町の資料を探し、展示の説明を考え、デジタルでも見つけやすくする。情報を集める人、意味を伝える人、仕組みをつくる人の協力を考えよう。",
    "stops": [
      {
        "source": "work-task/shelf-advanced",
        "place": "library",
        "role": "資料を整理する",
        "why": "番号と記号の練習用ルールで資料を探しやすくする。"
      },
      {
        "source": "mission/museum-display",
        "place": "library",
        "role": "資料の意味を伝える",
        "why": "展示物の名前、時代、使い方の説明を考える。"
      },
      {
        "source": "mission/software-bug",
        "place": "studio",
        "role": "情報を届ける仕組みを確かめる",
        "why": "図鑑アプリの検索で見つけた不具合を調べる。"
      }
    ],
    "questions": [
      {
        "label": "司書と展示を考える人が資料を共有するとき、何が役立つ？",
        "options": [
          [
            "origins",
            "資料名、分類、来歴、確認した出典など"
          ],
          [
            "looks",
            "資料の色だけ"
          ],
          [
            "madeup",
            "分からない来歴を想像で補う"
          ]
        ],
        "answer": "origins",
        "reason": "資料の意味と根拠を確認できる情報があると、利用者に伝える説明を考えやすい。"
      },
      {
        "label": "デジタルの図鑑で資料が見つからないとき、どう協力したらよい？",
        "options": [
          [
            "blame",
            "利用者の探し方だけが原因と決める"
          ],
          [
            "check",
            "検索の言葉・資料の登録・画面の動作を分けて確認する"
          ],
          [
            "delete",
            "見つからない資料を削除する"
          ]
        ],
        "answer": "check",
        "reason": "資料の分類、検索の仕組み、使う人の視点を合わせて確認すると、問題を切り分けやすい。"
      }
    ],
    "reflection": "未来に資料や文化を伝えるために、3つの仕事が確認し合うことは何だろう？"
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
