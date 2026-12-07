export const PATH_SOURCES=[
  {
    "id": "high-school",
    "title": "文部科学省：総合学科について",
    "url": "https://www.mext.go.jp/a_menu/shotou/kaikaku/seido/04033101.htm",
    "scope": "高校の学科区分と総合学科の特徴",
    "checked": "2026-12-07"
  },
  {
    "id": "mext-directory",
    "title": "文部科学省：大学・短期大学・高等専門学校一覧",
    "url": "https://www.mext.go.jp/a_menu/koutou/ichiran/mext_01853.html",
    "scope": "学校・学部等を調べる入口",
    "checked": "2026-12-07"
  },
  {
    "id": "college",
    "title": "文部科学省：短期大学について",
    "url": "https://www.mext.go.jp/a_menu/koutou/tandai/",
    "scope": "短期大学の特色",
    "checked": "2026-12-07"
  },
  {
    "id": "kosen",
    "title": "国立高等専門学校機構：高専とは",
    "url": "https://www.kosen-k.go.jp/g-engineer/about/",
    "scope": "中学卒業後の学び・卒業後の進路",
    "checked": "2026-12-07"
  },
  {
    "id": "senmon",
    "title": "文部科学省：専門学校のことが知りたい",
    "url": "https://shirusen.mext.go.jp/senmon/",
    "scope": "専門学校の制度と学び",
    "checked": "2026-12-07"
  },
  {
    "id": "koto",
    "title": "文部科学省：高等専修学校のことが知りたい",
    "url": "https://shirusen.mext.go.jp/koto/",
    "scope": "中学卒業後の高等専修学校",
    "checked": "2026-12-07"
  },
  {
    "id": "professional",
    "title": "文部科学省：専門職大学等の概要・特色",
    "url": "https://www.mext.go.jp/a_menu/koutou/senmon/1387235.htm",
    "scope": "実践と理論を学ぶ大学制度",
    "checked": "2026-12-07"
  },
  {
    "id": "training",
    "title": "厚生労働省：ハロートレーニング",
    "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/hellotraining_top.html",
    "scope": "公的職業訓練を調べる入口",
    "checked": "2026-12-07"
  },
  {
    "id": "jobtag",
    "title": "厚生労働省：職業情報提供サイト job tag",
    "url": "https://shigoto.mhlw.go.jp/User/Home",
    "scope": "職業内容・就業経路・統計を確認する入口",
    "checked": "2026-12-07"
  },
  {
    "id": "jasso",
    "title": "日本学生支援機構：進学資金シミュレーター",
    "url": "https://www.jasso.go.jp/shogakukin/oyakudachi/simulator/shogakukin-simulator.html",
    "scope": "学費・奨学金の試算。実際の選考結果とは異なることがある",
    "checked": "2026-12-07"
  }
];
export const PATH_ROUTES=[
  {
    "id": "hs-general",
    "name": "高校・普通科",
    "stage": "中学校の後",
    "summary": "幅広い普通教科を中心に学ぶ。学校ごとに選択科目や特色がある。",
    "check": "履修科目・探究活動・卒業後の進路・学校生活",
    "source": "high-school"
  },
  {
    "id": "hs-special",
    "name": "高校・専門学科",
    "stage": "中学校の後",
    "summary": "工業、農業、商業などの専門科目を中心に学ぶ。進学・就職など複数の進路がある。",
    "check": "学科の内容・実習・設備・進学や就職の支援",
    "source": "high-school"
  },
  {
    "id": "hs-integrated",
    "name": "高校・総合学科",
    "stage": "中学校の後",
    "summary": "普通教育と専門教育の幅広い科目から選んで学ぶ。",
    "check": "科目の選び方・選択できる分野・進路学習",
    "source": "high-school"
  },
  {
    "id": "kosen",
    "name": "高等専門学校（高専）",
    "stage": "中学校の後",
    "summary": "一般科目と専門科目、実験や実習を通じて技術を学ぶ。卒業後は就職や進学の道もある。",
    "check": "学科・実験設備・寮や通学・編入学の条件",
    "source": "kosen"
  },
  {
    "id": "upper-vocational",
    "name": "高等専修学校",
    "stage": "中学校の後",
    "summary": "職業や生活に関わる実践的な教育を学ぶ学校の選択肢。",
    "check": "修業年限・大学入学資格の有無・卒業後の進路",
    "source": "koto"
  },
  {
    "id": "university",
    "name": "大学",
    "stage": "高校などの後",
    "summary": "学問を深め、演習や研究に取り組む。学部や課程によって学び方は異なる。",
    "check": "学部・カリキュラム・入試・学費・実習や研究",
    "source": "mext-directory"
  },
  {
    "id": "junior-college",
    "name": "短期大学",
    "stage": "高校などの後",
    "summary": "教養と専門的な学びを組み合わせる。卒業後の就職や編入学の道もある。",
    "check": "学科・修業年限・資格課程・編入学条件",
    "source": "college"
  },
  {
    "id": "vocational",
    "name": "専門学校",
    "stage": "高校などの後",
    "summary": "職業に必要な専門知識や技能を実践的に学ぶ。",
    "check": "認可・学科・修業年限・資格の受験条件・学費",
    "source": "senmon"
  },
  {
    "id": "professional-university",
    "name": "専門職大学・専門職短期大学",
    "stage": "高校などの後",
    "summary": "専門的な理論と実践を組み合わせる大学制度。",
    "check": "実習先・学位・学費・入試・学びの内容",
    "source": "professional"
  },
  {
    "id": "employment",
    "name": "就職して学ぶ",
    "stage": "高校などの後",
    "summary": "働きながら経験や技能を積む。企業や職種により採用条件や研修は異なる。",
    "check": "仕事内容・雇用条件・研修・必要資格・相談先",
    "source": "jobtag"
  },
  {
    "id": "training",
    "name": "公的職業訓練・学び直し",
    "stage": "条件に応じた学び",
    "summary": "対象者に応じた職業能力開発の制度。利用条件や費用はコース等によって異なる。",
    "check": "対象者・申込条件・期間・費用・修了後の支援",
    "source": "training"
  }
];
export const ACADEMIC_FIELDS=[
  {
    "id": "medicine",
    "name": "医学・医療",
    "summary": "病気や健康の仕組みと診療を学ぶ",
    "topics": [
      "人体",
      "病気",
      "医療倫理"
    ],
    "jobs": [
      "doctor",
      "pediatrician",
      "pathologist"
    ]
  },
  {
    "id": "nursing",
    "name": "看護学",
    "summary": "人の健康と生活を支える看護を学ぶ",
    "topics": [
      "健康観察",
      "看護",
      "地域医療"
    ],
    "jobs": [
      "nurse",
      "home-care-nurse",
      "public-health-nurse"
    ]
  },
  {
    "id": "pharmacy",
    "name": "薬学",
    "summary": "薬の性質と安全な利用を学ぶ",
    "topics": [
      "化学",
      "生体",
      "医薬品"
    ],
    "jobs": [
      "pharmacist",
      "chemist"
    ]
  },
  {
    "id": "rehab",
    "name": "リハビリテーション学",
    "summary": "生活や身体機能を支える方法を学ぶ",
    "topics": [
      "身体運動",
      "生活支援",
      "評価"
    ],
    "jobs": [
      "physio",
      "occupational-therapist",
      "speech-therapist"
    ]
  },
  {
    "id": "nutrition",
    "name": "栄養学・食物学",
    "summary": "食事と健康、食品の性質を学ぶ",
    "topics": [
      "栄養",
      "食品衛生",
      "調理"
    ],
    "jobs": [
      "dietitian",
      "food-developer",
      "school-lunch-educator"
    ]
  },
  {
    "id": "life-science",
    "name": "生命科学・生物学",
    "summary": "生命の仕組みと生物の多様性を研究する",
    "topics": [
      "細胞",
      "遺伝",
      "生態"
    ],
    "jobs": [
      "biologist",
      "genomics-researcher",
      "botanist"
    ]
  },
  {
    "id": "physics",
    "name": "物理学・宇宙科学",
    "summary": "物質・エネルギー・宇宙の法則を考える",
    "topics": [
      "力学",
      "光",
      "天体観測"
    ],
    "jobs": [
      "physicist",
      "astronomer",
      "space-engineer"
    ]
  },
  {
    "id": "chemistry",
    "name": "化学・材料科学",
    "summary": "物質の構造や変化、材料の性質を調べる",
    "topics": [
      "分子",
      "反応",
      "材料評価"
    ],
    "jobs": [
      "chemist",
      "materials-researcher",
      "battery-engineer"
    ]
  },
  {
    "id": "earth-science",
    "name": "地球科学・環境科学",
    "summary": "地球や自然環境の変化を調べる",
    "topics": [
      "地層",
      "気象",
      "水循環"
    ],
    "jobs": [
      "geologist",
      "climatologist",
      "environment"
    ]
  },
  {
    "id": "mathematics",
    "name": "数学・統計学",
    "summary": "数や構造、データから論理的に考える",
    "topics": [
      "証明",
      "確率",
      "統計"
    ],
    "jobs": [
      "mathematician",
      "data-analyst",
      "actuary"
    ]
  },
  {
    "id": "information",
    "name": "情報科学・情報工学",
    "summary": "情報処理やコンピューターの仕組みを学ぶ",
    "topics": [
      "プログラム",
      "データ",
      "ネットワーク"
    ],
    "jobs": [
      "developer",
      "ai-engineer",
      "network-engineer"
    ]
  },
  {
    "id": "mechanical",
    "name": "機械工学",
    "summary": "機械の動きや構造を設計・検証する",
    "topics": [
      "力学",
      "設計",
      "制御"
    ],
    "jobs": [
      "industrial-designer",
      "robotics",
      "mechanic"
    ]
  },
  {
    "id": "electrical",
    "name": "電気電子工学",
    "summary": "電気や電子機器、回路の仕組みを学ぶ",
    "topics": [
      "回路",
      "通信",
      "電力"
    ],
    "jobs": [
      "electronics",
      "electrician",
      "smart-grid"
    ]
  },
  {
    "id": "architecture",
    "name": "建築学・都市計画",
    "summary": "建物と地域の空間を設計する",
    "topics": [
      "構造",
      "環境",
      "空間設計"
    ],
    "jobs": [
      "architect",
      "urban-planner",
      "landscape-architect"
    ]
  },
  {
    "id": "civil",
    "name": "土木工学",
    "summary": "道路・橋・水などの社会基盤を考える",
    "topics": [
      "地盤",
      "構造",
      "水工学"
    ],
    "jobs": [
      "civil-engineer",
      "bridge-inspector",
      "geotechnical-engineer"
    ]
  },
  {
    "id": "agriculture",
    "name": "農学・森林科学",
    "summary": "農業、生産、森林と環境の関係を考える",
    "topics": [
      "栽培",
      "土壌",
      "森林管理"
    ],
    "jobs": [
      "farmer",
      "agri-researcher",
      "forester"
    ]
  },
  {
    "id": "veterinary",
    "name": "獣医学・動物科学",
    "summary": "動物の健康、生態、生産と福祉を学ぶ",
    "topics": [
      "動物の体",
      "疾病",
      "行動"
    ],
    "jobs": [
      "vet",
      "animal-nurse",
      "animal-behavior-researcher"
    ]
  },
  {
    "id": "education",
    "name": "教育学",
    "summary": "人が学び育つ過程と教育の方法を考える",
    "topics": [
      "学習",
      "授業",
      "発達"
    ],
    "jobs": [
      "teacher",
      "educational-researcher",
      "school-support"
    ]
  },
  {
    "id": "psychology",
    "name": "心理学",
    "summary": "人の心と行動を調査・実験などで考える",
    "topics": [
      "認知",
      "発達",
      "研究法"
    ],
    "jobs": [
      "psychology-researcher",
      "psychologist",
      "ux-researcher"
    ]
  },
  {
    "id": "welfare",
    "name": "社会福祉学",
    "summary": "生活上の課題と支援の仕組みを学ぶ",
    "topics": [
      "福祉制度",
      "地域",
      "相談支援"
    ],
    "jobs": [
      "social-worker",
      "caregiver",
      "job-coach"
    ]
  },
  {
    "id": "law",
    "name": "法学・政治学",
    "summary": "社会のルール、権利、公共の意思決定を学ぶ",
    "topics": [
      "法律",
      "制度",
      "公共政策"
    ],
    "jobs": [
      "lawyer",
      "municipal",
      "public-policy-researcher"
    ]
  },
  {
    "id": "economics",
    "name": "経済学・経営学",
    "summary": "資源やお金、組織の活動を考える",
    "topics": [
      "市場",
      "会計",
      "経営"
    ],
    "jobs": [
      "economics-researcher",
      "manager",
      "accountant"
    ]
  },
  {
    "id": "humanities",
    "name": "文学・歴史・言語学",
    "summary": "言葉、文化、歴史を資料から考える",
    "topics": [
      "文学",
      "史料",
      "言語"
    ],
    "jobs": [
      "writer",
      "historian",
      "linguist"
    ]
  },
  {
    "id": "design",
    "name": "美術・デザイン",
    "summary": "表現や使いやすさを形にする方法を学ぶ",
    "topics": [
      "造形",
      "色彩",
      "設計"
    ],
    "jobs": [
      "illustrator",
      "product-designer",
      "graphic-designer"
    ]
  },
  {
    "id": "music",
    "name": "音楽・舞台芸術",
    "summary": "音楽や舞台表現を研究し制作する",
    "topics": [
      "演奏",
      "作曲",
      "音響"
    ],
    "jobs": [
      "musician",
      "composer",
      "stage-lighting"
    ]
  },
  {
    "id": "international",
    "name": "国際関係・外国語",
    "summary": "異なる言語・文化と国際社会の関係を学ぶ",
    "topics": [
      "外国語",
      "地域研究",
      "協力"
    ],
    "jobs": [
      "interpreter",
      "diplomat",
      "international-aid"
    ]
  },
  {
    "id": "sports",
    "name": "体育学・スポーツ科学",
    "summary": "身体の動き、運動、競技と健康を学ぶ",
    "topics": [
      "運動生理",
      "動作",
      "指導"
    ],
    "jobs": [
      "sports-scientist",
      "trainer",
      "coach"
    ]
  },
  {
    "id": "media",
    "name": "メディア・情報表現",
    "summary": "情報を伝える方法や社会への影響を考える",
    "topics": [
      "報道",
      "映像",
      "表現"
    ],
    "jobs": [
      "journalist",
      "video-editor",
      "announcer"
    ]
  }
];
