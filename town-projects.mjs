// Fictional collaboration projects. Credits are learning-model resources, not money or professional standards.
export const TOWN_PROJECTS=[
  {
    "id": "food-fair",
    "title": "まちの食の交流会",
    "easy": "たべものの こうりゅうかい",
    "theme": "食・流通・くらし",
    "relatedTour": "food",
    "intro": "町の交流会で、食材、商品、配達、受け取りの案内をつなげよう。4つの仕事の選択が互いの計画に影響します。食品の安全や実際の販売手順を判断する教材ではありません。",
    "tags": {
      "quantity": "食材の数量表",
      "variety": "食材の種類表",
      "reserve": "予備の食材案",
      "batch": "準備する商品の個数表",
      "ingredients": "商品の原材料情報",
      "arrival": "到着予定",
      "flex": "到着時刻を変更できる案",
      "signs": "受け取り案内",
      "support": "複数の方法の案内"
    },
    "initial": {
      "budget": 8,
      "story": "交流会の準備。数量、原材料情報、到着予定、受け取り案内をチームでそろえよう。",
      "needs": [
        "quantity",
        "batch",
        "ingredients",
        "arrival",
        "signs"
      ]
    },
    "revised": {
      "budget": 9,
      "story": "交流会の開始時刻が変わり、案内を読む方法も人によって違うと分かった。時間変更に対応し、複数の案内方法も用意しよう。",
      "needs": [
        "quantity",
        "batch",
        "ingredients",
        "arrival",
        "signs",
        "flex",
        "support"
      ]
    },
    "roles": [
      {
        "id": "farmer",
        "job": "farmer",
        "label": "食材の準備",
        "options": [
          {
            "id": "a",
            "label": "数量をまとめる",
            "cost": 1,
            "description": "使える食材の数を伝える。",
            "provides": [
              "quantity"
            ],
            "requires": []
          },
          {
            "id": "b",
            "label": "数量と種類をまとめる",
            "cost": 2,
            "description": "数に加え、食材の種類を記録する。",
            "provides": [
              "quantity",
              "variety"
            ],
            "requires": []
          },
          {
            "id": "c",
            "label": "数量・種類・予備案をまとめる",
            "cost": 3,
            "description": "追加依頼の可能性も考えた予備案。",
            "provides": [
              "quantity",
              "variety",
              "reserve"
            ],
            "requires": []
          }
        ]
      },
      {
        "id": "baker",
        "job": "baker",
        "label": "商品を準備する",
        "options": [
          {
            "id": "a",
            "label": "個数表を作る",
            "cost": 1,
            "description": "数量表を受け取り、商品の個数を整理。",
            "provides": [
              "batch"
            ],
            "requires": [
              [
                "farmer",
                "quantity"
              ]
            ]
          },
          {
            "id": "b",
            "label": "個数と原材料情報を整理",
            "cost": 2,
            "description": "食材の種類表を確認し、商品の原材料情報も記録する。",
            "provides": [
              "batch",
              "ingredients"
            ],
            "requires": [
              [
                "farmer",
                "quantity"
              ],
              [
                "farmer",
                "variety"
              ]
            ]
          }
        ]
      },
      {
        "id": "delivery-worker",
        "job": "delivery-worker",
        "label": "受け渡しの計画",
        "options": [
          {
            "id": "a",
            "label": "到着予定を作る",
            "cost": 1,
            "description": "商品の個数表から受け渡しの予定を考える。",
            "provides": [
              "arrival"
            ],
            "requires": [
              [
                "baker",
                "batch"
              ]
            ]
          },
          {
            "id": "b",
            "label": "変更できる到着予定を考える",
            "cost": 2,
            "description": "時間変更時の連絡・受け渡し案を用意する。",
            "provides": [
              "arrival",
              "flex"
            ],
            "requires": [
              [
                "baker",
                "batch"
              ]
            ]
          }
        ]
      },
      {
        "id": "retail",
        "job": "retail",
        "label": "受け取る人に伝える",
        "options": [
          {
            "id": "a",
            "label": "受け取り案内を作る",
            "cost": 1,
            "description": "到着予定を確認して基本の案内を作る。",
            "provides": [
              "signs"
            ],
            "requires": [
              [
                "delivery-worker",
                "arrival"
              ]
            ]
          },
          {
            "id": "b",
            "label": "文字・口頭など複数の案内",
            "cost": 2,
            "description": "到着予定と原材料情報を確認し、伝え方を選べるようにする。",
            "provides": [
              "signs",
              "support"
            ],
            "requires": [
              [
                "delivery-worker",
                "arrival"
              ],
              [
                "baker",
                "ingredients"
              ]
            ]
          }
        ]
      }
    ],
    "reflection": "条件が変わったとき、どの仕事の計画を変え、誰に情報を伝えるとよい？"
  },
  {
    "id": "learning-plaza",
    "title": "みんなが使える学びの広場",
    "easy": "みんなの まなびの ひろば",
    "theme": "学び・文化・地域",
    "relatedTour": "learning",
    "intro": "町の図書室で学びのイベントを開こう。会場の使い方、資料、学習活動、参加案内をつなげる、架空の計画ゲームです。実際の施設の安全・建築基準や支援方法は別途専門家と確かめます。",
    "tags": {
      "map": "会場の配置案",
      "access": "使う人の動きを考えた配置案",
      "extra": "休める場所の案",
      "list": "資料の一覧",
      "formats": "資料の複数の形式",
      "activity": "学習活動案",
      "choices": "学び方を選べる活動案",
      "guide": "参加案内",
      "offline": "紙でも確認できる案内"
    },
    "initial": {
      "budget": 8,
      "story": "参加する人が資料を探し、学び方を選べるイベントを考えよう。",
      "needs": [
        "map",
        "list",
        "activity",
        "choices",
        "guide"
      ]
    },
    "revised": {
      "budget": 9,
      "story": "端末を持たない参加者もいると分かった。最初の希望に加えて、紙でも確認できる参加案内を用意しよう。",
      "needs": [
        "map",
        "list",
        "activity",
        "choices",
        "guide",
        "offline"
      ]
    },
    "roles": [
      {
        "id": "architect",
        "job": "architect",
        "label": "会場の使い方",
        "options": [
          {
            "id": "a",
            "label": "会場の基本配置",
            "cost": 1,
            "description": "机と本棚の配置の下書きを作る。",
            "provides": [
              "map"
            ],
            "requires": []
          },
          {
            "id": "b",
            "label": "動きやすさを考えた配置",
            "cost": 2,
            "description": "利用する人の動きや資料の探し方を考える。",
            "provides": [
              "map",
              "access"
            ],
            "requires": []
          },
          {
            "id": "c",
            "label": "配置と休める場所の案",
            "cost": 3,
            "description": "動きやすさに加え、休める場所も検討する。",
            "provides": [
              "map",
              "access",
              "extra"
            ],
            "requires": []
          }
        ]
      },
      {
        "id": "librarian",
        "job": "librarian",
        "label": "資料の準備",
        "options": [
          {
            "id": "a",
            "label": "本の一覧を用意する",
            "cost": 1,
            "description": "配置案を確認し、資料の一覧を用意する。",
            "provides": [
              "list"
            ],
            "requires": [
              [
                "architect",
                "map"
              ]
            ]
          },
          {
            "id": "b",
            "label": "本・写真などの資料を用意",
            "cost": 2,
            "description": "利用者の動きを考えた配置案に合わせて資料の使い方を検討。",
            "provides": [
              "list",
              "formats"
            ],
            "requires": [
              [
                "architect",
                "access"
              ]
            ]
          }
        ]
      },
      {
        "id": "teacher",
        "job": "teacher",
        "label": "学びの活動",
        "options": [
          {
            "id": "a",
            "label": "資料を読む活動",
            "cost": 1,
            "description": "一覧を見ながら資料を読む活動を考える。",
            "provides": [
              "activity"
            ],
            "requires": [
              [
                "librarian",
                "list"
              ]
            ]
          },
          {
            "id": "b",
            "label": "調べ方・表し方を選べる活動",
            "cost": 2,
            "description": "複数の資料形式を使い、話す・書く・描く等の活動を考える。",
            "provides": [
              "activity",
              "choices"
            ],
            "requires": [
              [
                "librarian",
                "formats"
              ]
            ]
          }
        ]
      },
      {
        "id": "event-planner",
        "job": "event-planner",
        "label": "参加する人への案内",
        "options": [
          {
            "id": "a",
            "label": "デジタル案内を作る",
            "cost": 1,
            "description": "会場と学習活動の情報を案内する。",
            "provides": [
              "guide"
            ],
            "requires": [
              [
                "architect",
                "map"
              ],
              [
                "teacher",
                "activity"
              ]
            ]
          },
          {
            "id": "b",
            "label": "紙とデジタルの案内を用意",
            "cost": 2,
            "description": "会場の動きや活動を確かめ、紙でも確認できる案内を考える。",
            "provides": [
              "guide",
              "offline"
            ],
            "requires": [
              [
                "architect",
                "access"
              ],
              [
                "teacher",
                "activity"
              ]
            ]
          }
        ]
      }
    ],
    "reflection": "参加する人の希望を新たに知ったとき、どの職業と相談して計画を変えたい？"
  },
  {
    "id": "nature-exhibit",
    "title": "自然の観察展示会",
    "easy": "しぜんの かんさつ てんじかい",
    "theme": "自然・科学・情報",
    "relatedTour": "nature",
    "intro": "動物の観察記録、研究データ、地域の取組、展示の説明をつなげる。数値や観察記録は架空の教材。診断や治療、実際の環境保全の判断をするものではありません。",
    "tags": {
      "notes": "観察した事実",
      "unknown": "未観察・未確認の点",
      "context": "観察条件",
      "table": "比較表",
      "limits": "結論の範囲・限界",
      "plan": "地域の取組案",
      "alternatives": "複数の取組案",
      "display": "展示の説明",
      "sources": "根拠・出典の表示"
    },
    "initial": {
      "budget": 8,
      "story": "分かったことと未確認の点を区別し、観察・研究・地域の計画を展示で伝えよう。",
      "needs": [
        "notes",
        "table",
        "limits",
        "plan",
        "display"
      ]
    },
    "revised": {
      "budget": 9,
      "story": "来場者から、ほかの取組や説明の根拠も知りたいという希望が出た。比較できる複数案と出典表示を追加しよう。",
      "needs": [
        "notes",
        "table",
        "limits",
        "plan",
        "display",
        "alternatives",
        "sources"
      ]
    },
    "roles": [
      {
        "id": "vet",
        "job": "vet",
        "label": "観察記録を整理する",
        "options": [
          {
            "id": "a",
            "label": "観察した事実をまとめる",
            "cost": 1,
            "description": "見たことを記録する。",
            "provides": [
              "notes"
            ],
            "requires": []
          },
          {
            "id": "b",
            "label": "事実と未確認を分ける",
            "cost": 2,
            "description": "見たことと、見ていないことを区別する。",
            "provides": [
              "notes",
              "unknown"
            ],
            "requires": []
          },
          {
            "id": "c",
            "label": "事実・未確認・条件を記録",
            "cost": 3,
            "description": "観察時の条件も記録する。",
            "provides": [
              "notes",
              "unknown",
              "context"
            ],
            "requires": []
          }
        ]
      },
      {
        "id": "biologist",
        "job": "biologist",
        "label": "研究の記録を比べる",
        "options": [
          {
            "id": "a",
            "label": "比較表を作る",
            "cost": 1,
            "description": "観察した事実を表にまとめる。",
            "provides": [
              "table"
            ],
            "requires": [
              [
                "vet",
                "notes"
              ]
            ]
          },
          {
            "id": "b",
            "label": "比較表と結論の限界を示す",
            "cost": 2,
            "description": "未確認の点も受け取り、どこまで分かるかを考える。",
            "provides": [
              "table",
              "limits"
            ],
            "requires": [
              [
                "vet",
                "notes"
              ],
              [
                "vet",
                "unknown"
              ]
            ]
          }
        ]
      },
      {
        "id": "environment",
        "job": "environment",
        "label": "地域の取組を考える",
        "options": [
          {
            "id": "a",
            "label": "一つの取組案を作る",
            "cost": 1,
            "description": "比較表をもとに案を考える。",
            "provides": [
              "plan"
            ],
            "requires": [
              [
                "biologist",
                "table"
              ]
            ]
          },
          {
            "id": "b",
            "label": "複数の取組案を比べる",
            "cost": 2,
            "description": "比較表と結論の限界を受け取り、複数案を検討する。",
            "provides": [
              "plan",
              "alternatives"
            ],
            "requires": [
              [
                "biologist",
                "table"
              ],
              [
                "biologist",
                "limits"
              ]
            ]
          }
        ]
      },
      {
        "id": "curator",
        "job": "curator",
        "label": "展示の説明を考える",
        "options": [
          {
            "id": "a",
            "label": "展示の説明文を作る",
            "cost": 1,
            "description": "取組案を読み、展示する内容を考える。",
            "provides": [
              "display"
            ],
            "requires": [
              [
                "environment",
                "plan"
              ]
            ]
          },
          {
            "id": "b",
            "label": "根拠も確認できる展示を作る",
            "cost": 2,
            "description": "取組案と研究の限界を確認し、根拠・出典を示す。",
            "provides": [
              "display",
              "sources"
            ],
            "requires": [
              [
                "environment",
                "plan"
              ],
              [
                "biologist",
                "limits"
              ]
            ]
          }
        ]
      }
    ],
    "reflection": "観察の事実、研究の根拠、地域の人の希望を、どうやって展示につなげる？"
  }
];
export const PROJECT_PHASES=["initial","revised"];
export const PROJECT_NOTE_LIMIT=600;
export const projectById=id=>TOWN_PROJECTS.find(p=>p.id===id);
const clip=(v,max)=>typeof v==="string"?v.slice(0,max):"";
function validPhase(phase){return PROJECT_PHASES.includes(phase);}
function cleanPlan(p,v){
 const selections=p.roles.map((role,i)=>role.options.some(o=>o.id===v?.selections?.[i])?v.selections[i]:"");
 return {selections,reflection:clip(v?.reflection,PROJECT_NOTE_LIMIT)};
}
function cleanResult(p,v){
 if(!v||typeof v!=="object")return null;const r=cleanPlan(p,v);
 return r.selections.every(Boolean)?{...r,date:clip(v.date,40)}:null;
}
export function cleanTownProjects(raw){
 const drafts={},results={};
 for(const p of TOWN_PROJECTS){
  const draft=raw?.drafts?.[p.id],record=raw?.results?.[p.id],a={},b={};
  for(const phase of PROJECT_PHASES)if(draft?.[phase]&&typeof draft[phase]==="object")a[phase]=cleanPlan(p,draft[phase]);
  const initial=cleanResult(p,record?.initial);if(initial)b.initial=initial;
  const revised=cleanResult(p,record?.revised),baseline=cleanResult(p,record?.revised?.baseline);
  if(revised&&baseline)b.revised={...revised,baseline};
  if(Object.keys(a).length)drafts[p.id]=a;
  if(Object.keys(b).length)results[p.id]=b;
 }
 return {drafts,results};
}
export function projectDraft(s,id,phase){
 const p=projectById(id);return p&&validPhase(phase)?cleanPlan(p,s?.drafts?.[id]?.[phase]):null;
}
export function projectSaved(s,id,phase){
 if(!projectById(id)||!validPhase(phase))return null;
 return cleanTownProjects(s).results[id]?.[phase]||null;
}
export function evaluateProject(id,phase,raw){
 const p=projectById(id);if(!p||!validPhase(phase))return null;
 const plan=cleanPlan(p,raw),condition=p[phase];
 const selected=p.roles.map((r,i)=>({role:r,option:r.options.find(o=>o.id===plan.selections[i])||null}));
 const byRole=Object.fromEntries(selected.map(r=>[r.role.id,r.option]));
 const provided=new Set(selected.flatMap(s=>s.option?.provides||[]));
 const goals=condition.needs.map(tag=>({tag,label:p.tags[tag],met:provided.has(tag)}));
 const handoffs=selected.flatMap(s=>(s.option?.requires||[]).map(([from,tag])=>({from,to:s.role.id,tag,label:p.tags[tag],met:!!byRole[from]?.provides.includes(tag)})));
 const cost=selected.reduce((n,s)=>n+(s.option?.cost||0),0),ready=selected.every(s=>s.option),within=cost<=condition.budget;
 return {selected,goals,handoffs,cost,budget:condition.budget,ready,within,met:ready&&within&&goals.every(g=>g.met)&&handoffs.every(h=>h.met)};
}
export function editProject(s,id,phase,action,value,index){
 const p=projectById(id),v=projectDraft(s,id,phase);if(!p||!v)return s;
 if(action==="choose"){
  if(!Number.isInteger(index)||!p.roles[index]?.options.some(o=>o.id===value))return s;v.selections[index]=value;
 }else if(action==="reflection"){if(typeof value!=="string")return s;v.reflection=clip(value,PROJECT_NOTE_LIMIT);}
 else if(action==="copy"){
  const saved=projectSaved(s,id,"initial");
  if(phase!=="revised"||!saved||v.selections.some(Boolean)||v.reflection.trim())return s;
  v.selections=[...saved.selections];
 }else return s;
 return {...s,drafts:{...s.drafts,[id]:{...s.drafts[id],[phase]:v}}};
}
export function saveProject(s,id,phase,date){
 const v=projectDraft(s,id,phase);if(!v||!evaluateProject(id,phase,v).ready)return s;
 const baseline=phase==="revised"?projectSaved(s,id,"initial"):null;
 if(phase==="revised"&&!baseline)return s;
 const r={...v,date:clip(date,40),...(baseline?{baseline}:{})};
 return {...s,results:{...s.results,[id]:{...s.results[id],[phase]:r}}};
}
export function projectOverview(s){
 return TOWN_PROJECTS.map(p=>({project:p,initial:!!projectSaved(s,p.id,"initial"),revised:!!projectSaved(s,p.id,"revised"),started:PROJECT_PHASES.some(phase=>{const d=projectDraft(s,p.id,phase);return d.selections.some(Boolean)||!!d.reflection.trim();})}));
}
export function projectComparison(s,id){
 const latestInitial=projectSaved(s,id,"initial"),revised=projectSaved(s,id,"revised");
 if(!latestInitial&&!revised)return null;
 const initial=revised?.baseline||latestInitial;
 const a=initial?evaluateProject(id,"initial",initial):null,b=revised?evaluateProject(id,"revised",revised):null;
 const changes=b&&a?a.selected.map((x,i)=>({role:x.role,from:x.option,to:b.selected[i].option})).filter(x=>x.from?.id!==x.to?.id):[];
 return {initial,revised,latestInitial,initialEvaluation:a,revisedEvaluation:b,changes};
}
