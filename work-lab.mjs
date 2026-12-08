export const WORK_GROUPS=[
  {
    "id": "library-sort",
    "job": "librarian",
    "name": "司書の本棚ラボ",
    "easy": "ほんを ならべよう",
    "description": "架空の棚番号を見て、本を探しやすい順番に整理する。",
    "preview": "棚番号 02 → 11 → 20",
    "skills": "数の順序・分類・情報整理",
    "tasks": [
      "shelf-basic",
      "shelf-advanced"
    ]
  },
  {
    "id": "delivery-plan",
    "job": "delivery-worker",
    "name": "配達ルート設計",
    "easy": "にもつを とどけよう",
    "description": "架空の町の地図で届ける順番を組み替え、移動距離や条件を比べる。",
    "preview": "出発 → A → B → 帰着",
    "skills": "数量関係・位置・計画",
    "tasks": [
      "route-basic",
      "route-advanced"
    ]
  },
  {
    "id": "lesson-plan",
    "job": "teacher",
    "name": "先生の授業づくり",
    "easy": "じゅぎょうを つくろう",
    "description": "学習活動を選び、時間と子どもの学びやすさを考える。",
    "preview": "導入 → 活動 → 振り返り",
    "skills": "時間・計画・相手の視点",
    "tasks": [
      "lesson-basic",
      "lesson-advanced"
    ]
  }
];
export const WORK_TASKS=[
  {
    "id": "shelf-basic",
    "group": "library-sort",
    "level": "入門",
    "type": "shelf",
    "name": "4冊を棚番号順に並べる",
    "easy": "4さつの ほんを ならべる",
    "intro": "この図書室では、練習用の棚番号が小さい本から順に並べます。下の本を選び、棚を完成させよう。",
    "items": [
      {
        "id": "b3",
        "label": "星を見つける",
        "code": 21,
        "section": ""
      },
      {
        "id": "b1",
        "label": "花の観察",
        "code": 3,
        "section": ""
      },
      {
        "id": "b4",
        "label": "昔のまち",
        "code": 32,
        "section": ""
      },
      {
        "id": "b2",
        "label": "生き物のくらし",
        "code": 12,
        "section": ""
      }
    ],
    "question": "本が同じルールで並んでいると、探す人にとってどんなよさがある？"
  },
  {
    "id": "shelf-advanced",
    "group": "library-sort",
    "level": "発展",
    "type": "shelf",
    "name": "番号と記号の2条件で整理する",
    "easy": "ばんごうと きごうで ならべる",
    "intro": "棚番号が小さい順。同じ棚番号のときは、練習用の記号 A → B → C の順に並べます。数字だけでなく記号にも注目しよう。",
    "items": [
      {
        "id": "b4",
        "label": "まちの仕事",
        "code": 20,
        "section": "B"
      },
      {
        "id": "b2",
        "label": "空の観察",
        "code": 8,
        "section": "C"
      },
      {
        "id": "b5",
        "label": "乗り物の本",
        "code": 20,
        "section": "C"
      },
      {
        "id": "b1",
        "label": "草花の本",
        "code": 8,
        "section": "A"
      },
      {
        "id": "b3",
        "label": "海の本",
        "code": 12,
        "section": "B"
      }
    ],
    "question": "同じ番号があるとき、もう一つのルールを決めておくとどう役立つ？"
  },
  {
    "id": "route-basic",
    "group": "delivery-plan",
    "level": "入門",
    "type": "route",
    "name": "3か所に荷物を届ける",
    "easy": "3かしょに にもつを とどける",
    "intro": "架空の町で、出発点SからA・B・Cに一度ずつ荷物を届け、Sへ戻ろう。上下左右に1マス進むと1ポイント。斜め移動はありません。",
    "size": 5,
    "base": {
      "x": 0,
      "y": 0
    },
    "stops": [
      {
        "id": "A",
        "label": "図書室",
        "x": 1,
        "y": 0
      },
      {
        "id": "B",
        "label": "商店",
        "x": 1,
        "y": 3
      },
      {
        "id": "C",
        "label": "公民館",
        "x": 4,
        "y": 3
      }
    ],
    "before": [],
    "question": "同じ場所に届ける場合でも、順番を変えると移動距離はどう変わる？"
  },
  {
    "id": "route-advanced",
    "group": "delivery-plan",
    "level": "発展",
    "type": "route",
    "name": "先に届ける条件も考える",
    "easy": "さきに とどける ばしょを かんがえる",
    "intro": "Sから4か所を一度ずつ訪ね、Sに戻ります。この架空の依頼ではBをDより先に届ける必要があります。距離だけでなく、依頼の条件も確認しよう。",
    "size": 5,
    "base": {
      "x": 2,
      "y": 2
    },
    "stops": [
      {
        "id": "A",
        "label": "文具店",
        "x": 0,
        "y": 2
      },
      {
        "id": "B",
        "label": "学校",
        "x": 0,
        "y": 0
      },
      {
        "id": "C",
        "label": "集会所",
        "x": 4,
        "y": 0
      },
      {
        "id": "D",
        "label": "商店",
        "x": 4,
        "y": 4
      }
    ],
    "before": [
      [
        "B",
        "D"
      ]
    ],
    "question": "最短の移動だけを考えず、依頼の条件や安全も大切にする理由は？"
  },
  {
    "id": "lesson-basic",
    "group": "lesson-plan",
    "level": "入門",
    "type": "lesson",
    "name": "図形を学ぶ25分の活動をつくる",
    "easy": "かたちを まなぶ じゅぎょう",
    "intro": "架空の25分の学習活動です。導入・活動・振り返りから一つずつ選ぼう。25分以内で、子どもが実際に図形を動かす活動と、自分の言葉や絵で考えを表す活動を入れてみよう。",
    "budget": 25,
    "required": [
      "hands",
      "express"
    ],
    "phases": [
      {
        "id": "intro",
        "label": "導入",
        "options": [
          {
            "id": "look",
            "label": "図形を見て特徴を話す",
            "minutes": 5,
            "tags": [
              "observe"
            ]
          },
          {
            "id": "long",
            "label": "例を詳しく説明する",
            "minutes": 10,
            "tags": [
              "observe"
            ]
          }
        ]
      },
      {
        "id": "activity",
        "label": "活動",
        "options": [
          {
            "id": "move",
            "label": "模型を動かして形をくらべる",
            "minutes": 15,
            "tags": [
              "hands",
              "observe"
            ]
          },
          {
            "id": "copy",
            "label": "見本の形をノートに写す",
            "minutes": 10,
            "tags": []
          },
          {
            "id": "make",
            "label": "模型を組み合わせて説明する",
            "minutes": 20,
            "tags": [
              "hands",
              "express"
            ]
          }
        ]
      },
      {
        "id": "review",
        "label": "振り返り",
        "options": [
          {
            "id": "tell",
            "label": "気づいたことを絵や言葉で表す",
            "minutes": 5,
            "tags": [
              "express"
            ]
          },
          {
            "id": "repeat",
            "label": "先生の説明を聞いて確認する",
            "minutes": 5,
            "tags": [
              "observe"
            ]
          }
        ]
      }
    ],
    "question": "同じ内容でも、説明・模型・絵を組み合わせると、どんな学び方ができる？"
  },
  {
    "id": "lesson-advanced",
    "group": "lesson-plan",
    "level": "発展",
    "type": "lesson",
    "name": "多様な学び方を選べる30分の活動",
    "easy": "みんなが まなびやすい じゅぎょう",
    "intro": "架空の30分の活動を組み立てます。導入・活動・振り返りから一つずつ選び、30分以内で、観察と、学び方や考えを表す方法を選べる場面の両方を入れよう。",
    "budget": 30,
    "required": [
      "observe",
      "choice"
    ],
    "phases": [
      {
        "id": "intro",
        "label": "導入",
        "options": [
          {
            "id": "images",
            "label": "写真や実物で観察の問いを示す",
            "minutes": 5,
            "tags": [
              "observe"
            ]
          },
          {
            "id": "lecture",
            "label": "文章の説明を詳しく聞く",
            "minutes": 10,
            "tags": []
          }
        ]
      },
      {
        "id": "activity",
        "label": "活動",
        "options": [
          {
            "id": "stations",
            "label": "実物・写真を選んで観察する",
            "minutes": 20,
            "tags": [
              "observe",
              "choice"
            ]
          },
          {
            "id": "pairs",
            "label": "二人組で観察結果を比べる",
            "minutes": 15,
            "tags": [
              "observe",
              "express"
            ]
          },
          {
            "id": "read",
            "label": "資料を黙読して要点を写す",
            "minutes": 10,
            "tags": []
          }
        ]
      },
      {
        "id": "review",
        "label": "振り返り",
        "options": [
          {
            "id": "choice",
            "label": "話す・描く・書くから選んで伝える",
            "minutes": 5,
            "tags": [
              "choice",
              "express"
            ]
          },
          {
            "id": "written",
            "label": "全員が文章だけで説明する",
            "minutes": 10,
            "tags": [
              "express"
            ]
          }
        ]
      }
    ],
    "question": "学ぶ目標を変えずに、学び方や表し方を選べるようにするには？"
  }
];
export const WORK_LAB_GUIDE={"p12-near":"lesson-basic","p34-town":"route-basic","p34-work":"shelf-basic","p56-subjects":"lesson-advanced","p56-inquiry":"shelf-advanced","junior-plan":"route-advanced"};
export const workTask=id=>WORK_TASKS.find(t=>t.id===id);
export const workGroup=id=>WORK_GROUPS.find(g=>g.id===id);
export const workGroupForJob=id=>WORK_GROUPS.find(g=>g.job===id);
export const LAB_NOTE_LIMIT=400;
export const LESSON_TAGS={hands:"実際に操作する",express:"自分の考えを表す",observe:"観察する",choice:"学び方・表し方を選ぶ"};
const text=(v,max)=>typeof v==="string"?v.slice(0,max):"";
function unique(a,allowed){return Array.isArray(a)?[...new Set(a.filter(v=>allowed.includes(v)))]:[];}
export function cleanLabDraft(t,raw){
 const selections=t.type==="lesson"?t.phases.map((p,i)=>p.options.some(o=>o.id===raw?.selections?.[i])?raw.selections[i]:""):unique(raw?.selections,(t.type==="shelf"?t.items:t.stops).map(x=>x.id));
 return {selections,reflection:text(raw?.reflection,LAB_NOTE_LIMIT)};
}
export const shelfAnswer=t=>[...t.items].sort((a,b)=>a.code-b.code||a.section.localeCompare(b.section)).map(b=>b.id);
function routeDistance(t,order){
 const byId=new Map(t.stops.map(s=>[s.id,s]));let pos=t.base,total=0;
 for(const id of order){const next=byId.get(id);if(!next)continue;total+=Math.abs(pos.x-next.x)+Math.abs(pos.y-next.y);pos=next;}
 return total+Math.abs(pos.x-t.base.x)+Math.abs(pos.y-t.base.y);
}
function respects(t,order){return t.before.every(([a,b])=>order.includes(a)&&order.includes(b)&&order.indexOf(a)<order.indexOf(b));}
function permute(a){return !a.length?[[]]:a.flatMap((id,i)=>permute(a.filter((_,k)=>k!==i)).map(p=>[id,...p]));}
export function bestRoute(t){
 const options=permute(t.stops.map(s=>s.id)).filter(order=>respects(t,order)).map(order=>({order,distance:routeDistance(t,order)}));
 return options.reduce((best,x)=>!best||x.distance<best.distance?x:best,null);
}
export function evaluateWork(id,raw){
 const t=workTask(id);if(!t)return null;
 const p=cleanLabDraft(t,raw),s=p.selections;
 if(t.type==="shelf"){
  const expected=shelfAnswer(t),ready=s.length===expected.length;
  const correct=s.filter((id,i)=>id===expected[i]).length;
  return {type:t.type,ready,met:ready&&correct===expected.length,correct,total:expected.length,expected};
 }
 if(t.type==="route"){
  const ready=s.length===t.stops.length,best=bestRoute(t),distance=routeDistance(t,s),conditions=ready&&respects(t,s);
  return {type:t.type,ready,met:conditions,distance,bestDistance:best.distance,bestOrder:best.order,conditions,optimal:conditions&&distance===best.distance};
 }
 const options=t.phases.map((phase,i)=>phase.options.find(o=>o.id===s[i])).filter(Boolean);
 const ready=options.length===t.phases.length,minutes=options.reduce((a,o)=>a+o.minutes,0),tags=[...new Set(options.flatMap(o=>o.tags))],missing=t.required.filter(x=>!tags.includes(x)),within=minutes<=t.budget;
 return {type:t.type,ready,met:ready&&within&&!missing.length,minutes,within,missing,tags,budget:t.budget};
}
export function cleanWorkLab(raw){
 const drafts={},results={};
 for(const t of WORK_TASKS){
  if(raw?.drafts?.[t.id]&&typeof raw.drafts[t.id]==="object")drafts[t.id]=cleanLabDraft(t,raw.drafts[t.id]);
  const r=raw?.results?.[t.id];
  if(r&&typeof r==="object"){
   const p=cleanLabDraft(t,r);
   if(evaluateWork(t.id,p).ready)results[t.id]={...p,date:text(r.date,40)};
  }
 }
 return {drafts,results};
}
export function labDraft(s,id){const t=workTask(id);return t?cleanLabDraft(t,s?.drafts?.[id]):null;}
export function updateLab(s,id,action,value,index){
 const t=workTask(id),p=labDraft(s,id);if(!p)return s;
 if(action==="select"&&t.type!=="lesson"){
  if(!(t.type==="shelf"?t.items:t.stops).some(o=>o.id===value)||p.selections.includes(value))return s;
  p.selections.push(value);
 }else if(action==="undo"&&t.type!=="lesson"){if(!p.selections.length)return s;p.selections.pop();}
 else if(action==="choose"&&t.type==="lesson"){
  if(!Number.isInteger(index)||!t.phases[index]?.options.some(o=>o.id===value))return s;
  p.selections[index]=value;
 }else if(action==="reflection"){if(typeof value!=="string")return s;p.reflection=text(value,LAB_NOTE_LIMIT);}
 else if(action==="reset"){p.selections=cleanLabDraft(t,null).selections;}
 else return s;
 return {...s,drafts:{...s.drafts,[id]:p}};
}
export function checkLab(s,id,date){
 const p=labDraft(s,id);if(!p||!evaluateWork(id,p).ready)return s;
 return {...s,results:{...s.results,[id]:{...p,date:text(date,40)}}};
}
export function labSummary(s){
 const clean=cleanWorkLab(s);
 return {checked:Object.keys(clean.results).length,met:WORK_TASKS.filter(t=>clean.results[t.id]&&evaluateWork(t.id,clean.results[t.id]).met).length,total:WORK_TASKS.length};
}

export function cleanLabResult(id,raw){
 const t=workTask(id);if(!t||!raw||typeof raw!=="object")return null;
 const p=cleanLabDraft(t,raw);return evaluateWork(id,p).ready?{...p,date:text(raw.date,40)}:null;
}
export function savedWorkResult(s,id){return cleanLabResult(id,s?.results?.[id]);}
export function guideCourseForTask(taskId){return Object.keys(WORK_LAB_GUIDE).find(id=>WORK_LAB_GUIDE[id]===taskId)||null;}
export function workResultsForJob(s,job){
 return WORK_TASKS.filter(t=>workGroup(t.group)?.job===job).flatMap(t=>{const result=savedWorkResult(s,t.id);return result?[{task:t,result}]:[];});
}
export function describeWorkResult(id,raw){
 const t=workTask(id),r=cleanLabResult(id,raw);if(!t||!r)return null;
 const e=evaluateWork(id,r);let plan="",metric="";
 if(t.type==="shelf"){
  plan=r.selections.map(id=>{const b=t.items.find(x=>x.id===id);return String(b.code).padStart(2,"0")+(b.section?"-"+b.section:"")+" "+b.label;}).join(" → ");
  metric="棚のルールと同じ位置にある本 "+e.correct+" / "+e.total+"冊";
 }else if(t.type==="route"){
  plan="S → "+r.selections.join(" → ")+" → S";
  metric="移動距離 "+e.distance+"ポイント（条件を満たす最短例 "+e.bestDistance+"ポイント）／"+(e.conditions?"依頼条件を満たした":"依頼条件を見直す");
 }else{
  plan=t.phases.map((p,i)=>{const o=p.options.find(x=>x.id===r.selections[i]);return p.label+"："+o.label+"（"+o.minutes+"分）";}).join(" → ");
  metric="活動時間 "+e.minutes+" / "+e.budget+"分／"+(e.met?"今回の学習条件を満たした":"時間・学び方の条件を見直す");
 }
 return {taskId:id,title:t.name,job:workGroup(t.group).job,plan,metric,reflection:r.reflection,date:r.date};
}
