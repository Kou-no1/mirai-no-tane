export const STUDIO_THEMES = [
  {
    "id": "health",
    "name": "医療・福祉",
    "easy": "けんこう・くらし",
    "prompt": "離れた場所に住む人も安心して医療や支援を受けられるには？",
    "jobs": [
      "doctor",
      "nurse",
      "caregiver",
      "social-worker",
      "accessibility",
      "privacy-engineer"
    ]
  },
  {
    "id": "education",
    "name": "教育・学び",
    "easy": "まなび",
    "prompt": "言葉や得意なことが違っても、誰もが自分らしく学べるには？",
    "jobs": [
      "teacher",
      "school-counselor",
      "librarian",
      "accessibility",
      "translator",
      "ai-evaluation"
    ]
  },
  {
    "id": "environment",
    "name": "環境・生き物",
    "easy": "しぜん・いきもの",
    "prompt": "地球の変化に気づき、生き物と暮らしを守るには？",
    "jobs": [
      "environment",
      "marine-researcher",
      "farmer",
      "wildlife",
      "data-analyst",
      "renewable"
    ]
  },
  {
    "id": "community",
    "name": "防災・地域",
    "easy": "まち・ぼうさい",
    "prompt": "災害に備え、地域の誰にも必要な情報が届くには？",
    "jobs": [
      "disaster-planner",
      "firefighter",
      "municipal",
      "social-worker",
      "translator",
      "accessibility"
    ]
  },
  {
    "id": "energy",
    "name": "エネルギー・交通",
    "easy": "でんき・のりもの",
    "prompt": "エネルギーを大切にしながら、暮らしや移動を便利にするには？",
    "jobs": [
      "renewable",
      "battery-engineer",
      "electrician",
      "train-driver",
      "civil-engineer",
      "maintenance"
    ]
  },
  {
    "id": "technology",
    "name": "AI・ロボット",
    "easy": "AI・ロボット",
    "prompt": "新しい技術を、誰もが安全に選んで使えるようにするには？",
    "jobs": [
      "ai-engineer",
      "robotics",
      "qa-software",
      "privacy-engineer",
      "security",
      "data-engineer"
    ]
  },
  {
    "id": "space",
    "name": "宇宙・科学",
    "easy": "うちゅう・かがく",
    "prompt": "宇宙や科学の発見を、地球の暮らしに役立てるには？",
    "jobs": [
      "space-engineer",
      "astronomer",
      "marine-researcher",
      "chemist",
      "robotics",
      "data-analyst"
    ]
  },
  {
    "id": "culture",
    "name": "文化・創造",
    "easy": "ぶんか・ものづくり",
    "prompt": "地域の文化や自分たちの表現を、未来に伝えるには？",
    "jobs": [
      "illustrator",
      "curator",
      "craftsperson",
      "video-editor",
      "writer",
      "graphic-designer"
    ]
  },
  {
    "id": "free",
    "name": "自由なテーマ",
    "easy": "じゆうな テーマ",
    "prompt": "自分が気づいた困りごとや、もっとよくしたいことを考えよう。",
    "jobs": []
  }
];
export const STUDIO_AI=[["none","AIを使わない","AIを つかわない"],["assist","AIに作業を手伝ってもらう","AIに てつだってもらう"],["together","AIと人で協力する","AIと ひとで きょうりょくする"],["undecided","これから考える","これから かんがえる"]];
export const STUDIO_STEPS=[["社会の課題","こまっていること"],["仕事の設計","しごとを つくる"],["必要な力と協力者","ひつような ちから"],["安全・振り返り","たいせつなこと"]];
export const STUDIO_FIELDS=[
 {id:"challenge",step:0,max:240,required:true,labels:["どんな こまりごと？","解決したい社会課題","解決したい課題・その背景"],prompts:["みらいで どんなことに こまるかな？","どんな場面を変えたいか、自分の言葉で書こう。","将来の仮定と今ある事実を区別し、何を解決したいか考えよう。"]},
 {id:"beneficiary",step:0,max:120,required:true,labels:["だれを たすけたい？","誰の役に立つ？","利用者・受益者"],prompts:["どんな ひとが たすかるかな。","誰がどんなときに助かるか考えよう。","恩恵を受ける人と取り残されやすい人を考えよう。"]},
 {id:"work",step:1,max:300,required:true,labels:["どんな しごとを する？","仕事の内容","仕事内容・仕組み"],prompts:["どんなことを する しごとかな。","いつ、どこで、どのように働くか考えよう。","具体的な活動、仕事の流れ、必要な協力を考えよう。"]},
 {id:"tools",step:1,max:180,required:false,labels:["つかう どうぐ","使う道具・技術","道具・技術・働く場所"],prompts:["どんな どうぐが あったら いい？","使う道具や工夫を想像しよう。AI以外でもよいよ。","現実の道具と仮想の技術を区別し、使う目的を説明しよう。"]},
 {id:"risk",step:3,max:240,required:true,labels:["まもりたい こと","安全・人への配慮","リスク・倫理・責任"],prompts:["だれも こまらないために なにを まもる？","失敗したとき、困る人を出さないための工夫は？","安全、個人情報、公平性、人が最終判断する場面を考えよう。"]},
 {id:"next",step:3,max:180,required:false,labels:["いまから できること","今からできる学び","今からの学び・検証したいこと"],prompts:["いま どんなことを まなびたい？","教科や生活の中で試してみたいことを書こう。","仮説を確かめるために必要な学び、取材、資料を考えよう。"]}
];
export const studioStageIndex=stage=>["p12","p34"].includes(stage)?0:stage==="p56"?1:2;
