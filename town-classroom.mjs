import {TOWN_PROJECTS,projectById,evaluateProject,projectComparison} from "./town-projects.mjs";
// Teacher-authored learning proposals, not official grade/subject curriculum assignments.
export const TOWN_CLASSROOM_KITS=[
  {
    "id": "food-fair",
    "goal": "食材・商品・配達・案内の仕事をつなぎ、条件の変化に応じて互いに必要な情報を考える。",
    "subjects": "社会・総合的な学習の時間・算数（数量と条件）",
    "opening": "パンが手元に届くまで、誰が何を伝えているのかな？",
    "change": "開始時刻の変更と、案内方法についての新しい希望を伝える。",
    "support": "食材の種類表、商品数、到着予定、受け取り案内を短い語句で板書する。実際の食品の扱い方や安全基準は扱わない。",
    "roles": [
      [
        "farmer",
        "パン職人が商品を準備するために、何を伝える？",
        "種類が分からないと困る仕事は誰？"
      ],
      [
        "baker",
        "食材の種類や数を受け取り、何をまとめる？",
        "配達員や販売員が必要とする情報は？"
      ],
      [
        "delivery-worker",
        "開始時刻が変わったら、誰に何を連絡する？",
        "到着の予定が変わっても伝えられる方法は？"
      ],
      [
        "retail",
        "受け取る人の立場で、どんな案内が必要？",
        "文字以外の案内も考えられるかな？"
      ]
    ],
    "initial": [
      "b",
      "b",
      "a",
      "a"
    ],
    "revised": [
      "b",
      "b",
      "b",
      "b"
    ]
  },
  {
    "id": "learning-plaza",
    "goal": "会場、資料、学習活動、参加案内の関係を整理し、多様な学び方を支える計画を考える。",
    "subjects": "国語・社会・総合的な学習の時間（情報と相手意識）",
    "opening": "同じ場所でも、学びやすい方法はみんな同じかな？",
    "change": "端末を持たない参加者がいることを共有する。",
    "support": "配置・資料・活動・案内の順にカードを並べ、話す・描く・書くなど表現方法を選べるようにする。実際の建築基準の判定はしない。",
    "roles": [
      [
        "architect",
        "使う人の動きと資料の場所をどう考える？",
        "司書が資料を用意するために何を伝える？"
      ],
      [
        "librarian",
        "どんな資料を使えるようにする？",
        "先生に資料の形式や利用方法をどう知らせる？"
      ],
      [
        "teacher",
        "調べ方や表し方を選べる活動は？",
        "会場や資料の条件を誰に確認する？"
      ],
      [
        "event-planner",
        "参加する人に何を案内する？",
        "端末がない人にも情報を届ける方法は？"
      ]
    ],
    "initial": [
      "b",
      "b",
      "b",
      "a"
    ],
    "revised": [
      "b",
      "b",
      "b",
      "b"
    ]
  },
  {
    "id": "nature-exhibit",
    "goal": "観察事実・未確認情報・研究の限界を区別し、地域の取組や展示の説明を根拠とつなげる。",
    "subjects": "理科・国語・総合的な学習の時間（観察、比較、根拠）",
    "opening": "見たことと、まだ確かめていないことをどう伝える？",
    "change": "来場者が複数の取組案と説明の根拠も知りたいという希望を伝える。",
    "support": "事実・未確認・根拠を別の語句で書く。教材の記録を現実の診断や環境保全の判断に置き換えない。",
    "roles": [
      [
        "vet",
        "見たことと見ていないことをどう分ける？",
        "研究者に渡す情報で、まだ確認していないことは？"
      ],
      [
        "biologist",
        "比較表を見て、どこまで分かるといえる？",
        "結論の限界を地域の計画担当者にどう伝える？"
      ],
      [
        "environment",
        "一つの取組案だけでなく、何を比べる？",
        "展示担当者にどんな根拠を渡す？"
      ],
      [
        "curator",
        "展示を見る人が根拠を確かめるには？",
        "観察したことと考えたことをどう区別して伝える？"
      ]
    ],
    "initial": [
      "b",
      "b",
      "a",
      "a"
    ],
    "revised": [
      "b",
      "b",
      "b",
      "b"
    ]
  }
];
export const CLASSROOM_STEPS=[
 {id:"opening",minutes:5,label:"課題をつかむ",teacher:"課題と4つの仕事を示し、相手の立場に注目する。",student:"気になったことを話し、担当する仕事を選ぶ。"},
 {id:"initial",minutes:12,label:"役割を分け、初案をつくる",teacher:"役割カードを配り、案を選ぶ前に受け渡す情報を相談させる。",student:"担当の案を説明し、4つの案を合わせて条件と情報共有を確認する。"},
 {id:"change",minutes:5,label:"新しい条件を知る",teacher:"変更条件を示し、初案のどこに影響するか問いかける。",student:"変えたい案と、相談が必要な相手を見つける。"},
 {id:"revise",minutes:13,label:"改善案をつくる",teacher:"条件・費用・受け渡しを見比べ、理由を話し合えるよう支援する。",student:"役割をまたいで相談し、改善案とその理由をまとめる。"},
 {id:"share",minutes:7,label:"発表して比べる",teacher:"2〜3グループを例に、違う案や共通する工夫を共有する。",student:"変えた案・理由・役立つ情報を伝え、他の案と比べる。"},
 {id:"reflect",minutes:3,label:"自分の学びを振り返る",teacher:"個人の言葉・絵・口頭で振り返る機会をつくる。",student:"協力の工夫と、次に確かめたいことを一つ残す。"}
];
export const CLASSROOM_OBSERVATIONS=[
 {title:"仕事のつながり",evidence:"受け取る情報と渡す情報を説明し、関係する職業を挙げている。",support:"この案を選ぶために、誰から何を受け取る？"},
 {title:"条件の比較と改善",evidence:"変わった条件に着目し、初案と改善案の違いと理由を述べている。",support:"何が変わった？ 変えなくてよい計画はある？"},
 {title:"相手の視点と協働",evidence:"他者の意見や利用する人の希望を聞き、計画にどう反映するか考えている。",support:"別の人には、どんな伝え方・使い方が必要かな？"}
];
export const classroomKit=id=>TOWN_CLASSROOM_KITS.find(k=>k.id===id)||null;
export function classroomExample(id,phase){
 const k=classroomKit(id);if(!k||!["initial","revised"].includes(phase))return null;
 return evaluateProject(id,phase,{selections:k[phase]});
}
export function classroomProjection(id){
 const k=classroomKit(id),p=projectById(id);if(!k||!p)return [];
 return CLASSROOM_STEPS.map((s,i)=>({...s,index:i,start:CLASSROOM_STEPS.slice(0,i).reduce((n,x)=>n+x.minutes,0),prompt:[k.opening,p.initial.story,k.change,p.revised.story,"どこを変えた？ なぜ？ 誰と情報を共有した？",p.reflection][i],phase:i===1?"initial":i===2||i===3?"revised":null}));
}
export function classroomShare(state,id){
 const p=projectById(id);if(!p)return null;
 const c=projectComparison(state?.townProjects,id);if(!c)return null;
 const snapshot=e=>e?{cost:e.cost,budget:e.budget,goals:e.goals.map(g=>({label:g.label,met:g.met})),handoffs:e.handoffs.map(h=>({...h})),roles:e.selected.map(s=>({job:s.role.job,label:s.option.label})),met:e.met}:null;
 // Whitelist presentation fields. Free-form reflections, names and unrelated records never enter this view.
 return {title:p.title,initial:snapshot(c.initialEvaluation),revised:snapshot(c.revisedEvaluation),changes:c.changes.map(x=>({job:x.role.job,from:x.from.label,to:x.to.label})),usesSavedBaseline:!!c.revised};
}
