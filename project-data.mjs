// Original fictional educational scenarios. No predictions, professional instructions or external AI.
export const PROJECTS=[
  {
    "id": "food-loss",
    "title": "食べ物をむだにしない町",
    "easy": "たべものを たいせつに",
    "theme": "food",
    "category": "くらしと食",
    "stages": [
      "p12",
      "p34",
      "p56"
    ],
    "intro": "交流会で食材の余りを減らしたい。必要な量と、実際に使った量の違いを考えよう。",
    "jobs": [
      "farmer",
      "baker",
      "delivery-worker"
    ],
    "route": "career-tour/food",
    "subjects": "算数・社会",
    "goal": "使った量と余った量の違いを説明する",
    "tasks": [
      {
        "label": "注文数と在庫の表を比べる",
        "ai": "表の整理・差の候補を示す",
        "human": "入力ミスや数え方が合っているか確認する"
      },
      {
        "label": "参加者の希望と食材の条件を相談する",
        "ai": "希望の分類を補助する",
        "human": "実際の人の希望・食物アレルギー等への配慮を担当者と確認する"
      },
      {
        "label": "次回の準備量を提案する",
        "ai": "複数の仮案を比べる",
        "human": "食品の安全や地域の条件を含め、担当者が判断する"
      }
    ]
  },
  {
    "id": "library-all",
    "title": "だれでも使える図書室",
    "easy": "みんなの としょしつ",
    "theme": "learning",
    "category": "学びと文化",
    "stages": [
      "p12",
      "p34",
      "p56"
    ],
    "intro": "初めて来た人も、読み方の違う人も本を探せる図書室を考えよう。",
    "jobs": [
      "architect",
      "librarian",
      "teacher"
    ],
    "route": "career-tour/learning",
    "subjects": "国語・算数・総合",
    "goal": "利用者の視点から改善案を説明する",
    "tasks": [
      {
        "label": "本の分類や案内の候補をつくる",
        "ai": "分類・案内文の下書きを作る",
        "human": "誤った分類がないか資料を確かめる"
      },
      {
        "label": "利用者に困っていることを聞く",
        "ai": "質問の案を考える",
        "human": "本人の希望を聞き、個人情報に配慮する"
      },
      {
        "label": "通路と表示を見直す案を比べる",
        "ai": "仮の配置案を比較する",
        "human": "実際の使いやすさや安全性を利用者・専門家と確認する"
      }
    ]
  },
  {
    "id": "river-life",
    "title": "川と生き物の未来",
    "easy": "かわと いきもの",
    "theme": "nature",
    "category": "自然と科学",
    "stages": [
      "p34",
      "p56",
      "junior"
    ],
    "intro": "川の観察記録をもとに、生き物と地域の暮らしを大切にする提案をつくろう。",
    "jobs": [
      "biologist",
      "environment",
      "water-plant"
    ],
    "route": "career-tour/nature",
    "subjects": "理科・社会",
    "goal": "観察事実と推測を区別して説明する",
    "tasks": [
      {
        "label": "観察した値の違いを調べる",
        "ai": "表やグラフで変化の候補を示す",
        "human": "測定条件や未測定の点を確かめる"
      },
      {
        "label": "川辺の利用者の考えを聞く",
        "ai": "意見を分類する補助をする",
        "human": "異なる立場の意見を本人の言葉で確認する"
      },
      {
        "label": "調べ直したい点と提案をまとめる",
        "ai": "追加の調査案を出す",
        "human": "限られた記録から実際の環境を断定しない"
      }
    ]
  },
  {
    "id": "better-product",
    "title": "もっと使いやすい商品",
    "easy": "つかいやすい もの",
    "theme": "manufacturing",
    "category": "ものづくり",
    "stages": [
      "p34",
      "p56",
      "junior",
      "senior"
    ],
    "intro": "学校で使う架空の商品を考える。使いやすさ、費用、品質を比べよう。",
    "jobs": [
      "product-designer",
      "quality",
      "robotics"
    ],
    "route": "career-tour/manufacturing",
    "subjects": "算数・技術・家庭",
    "goal": "異なる条件を比較して設計の理由を伝える",
    "tasks": [
      {
        "label": "使う人に合わせて案を出す",
        "ai": "異なる案の下書きをつくる",
        "human": "誰のどんな困りごとを解決するか確かめる"
      },
      {
        "label": "練習用の測定結果を比較する",
        "ai": "条件外の候補を抽出する",
        "human": "実際の製品基準とは異なる学習用数値だと区別する"
      },
      {
        "label": "改良の優先順位を決める",
        "ai": "費用や特徴の比較表をつくる",
        "human": "安全性や使う人の意見を含め人が判断する"
      }
    ]
  },
  {
    "id": "safe-information",
    "title": "安心につながる情報",
    "easy": "あんしんの おしらせ",
    "theme": "resilience",
    "category": "地域と防災",
    "stages": [
      "p34",
      "p56",
      "junior",
      "senior"
    ],
    "intro": "架空の町で情報が伝わりにくい場面を考え、正確で分かりやすい知らせを提案しよう。",
    "jobs": [
      "disaster-planner",
      "station-staff",
      "developer"
    ],
    "route": "career-tour/resilience",
    "subjects": "社会・国語・情報",
    "goal": "情報の出どころと伝え方を区別する",
    "tasks": [
      {
        "label": "複数のお知らせの出どころを整理する",
        "ai": "時刻や発信元の一覧を整える",
        "human": "公式情報か、更新時刻が新しいか確かめる"
      },
      {
        "label": "伝わりにくい案内を見直す",
        "ai": "やさしい言葉の案をつくる",
        "human": "誤訳や意味の変化を人が確認する"
      },
      {
        "label": "町の案内方法を考える",
        "ai": "異なる表示方法を提案する",
        "human": "実際の緊急時には公式の指示に従う。教材で避難判断をしない"
      }
    ]
  },
  {
    "id": "museum-access",
    "title": "発見を伝える博物館",
    "easy": "はっけんを つたえる",
    "theme": "information",
    "category": "情報と文化",
    "stages": [
      "p12",
      "p34",
      "p56",
      "junior"
    ],
    "intro": "展示を見る人が自分で調べられるよう、根拠のある分かりやすい展示をつくろう。",
    "jobs": [
      "curator",
      "librarian",
      "developer"
    ],
    "route": "career-tour/information",
    "subjects": "国語・社会・情報",
    "goal": "出典と展示の工夫を説明する",
    "tasks": [
      {
        "label": "展示する資料を整理する",
        "ai": "資料候補の要約を補助する",
        "human": "原資料・権利・誤りを確かめる"
      },
      {
        "label": "説明文の長さや表現を比べる",
        "ai": "複数の短い説明案を作る",
        "human": "資料の意味を変えていないか読む人と確認する"
      },
      {
        "label": "デジタル展示の使い方を確認する",
        "ai": "不具合の再現手順を整理する",
        "human": "利用者と実際に操作し、改善点を考える"
      }
    ]
  },
  {
    "id": "animal-care",
    "title": "動物のくらしを観察",
    "easy": "いきものを よくみよう",
    "theme": "nature",
    "category": "自然と科学",
    "stages": [
      "p12",
      "p34",
      "p56"
    ],
    "intro": "動物の様子を見て、観察したこととまだ分からないことを分けよう。",
    "jobs": [
      "vet",
      "zookeeper",
      "biologist"
    ],
    "route": "work-task/animal-basic",
    "subjects": "理科・生活",
    "goal": "事実・推測・未確認を区別する",
    "tasks": [
      {
        "label": "観察した記録を日付順に整理する",
        "ai": "記録の分類や要約を補助する",
        "human": "見ていない事実を補わない"
      },
      {
        "label": "いつもとの違いを担当者に伝える",
        "ai": "報告の書き方を提案する",
        "human": "診断はしない。実際は専門家が確認する"
      },
      {
        "label": "次に観察したいことを決める",
        "ai": "観察項目の候補を示す",
        "human": "動物の負担や施設のルールを担当者と確認する"
      }
    ]
  },
  {
    "id": "hospital-team",
    "title": "病院で支え合う仕事",
    "easy": "びょういんの チーム",
    "theme": "health",
    "category": "人を支える",
    "stages": [
      "p34",
      "p56",
      "junior",
      "senior"
    ],
    "intro": "架空の病院で案内や記録の整理が必要な場面を考え、患者を支えるチームの役割を学ぼう。",
    "jobs": [
      "nurse",
      "developer",
      "ai-engineer"
    ],
    "route": "future-meeting/hospital",
    "subjects": "保健・国語・情報",
    "goal": "便利さと個人情報・専門判断を区別する",
    "tasks": [
      {
        "label": "案内表示の下書きを作る",
        "ai": "質問に合わせた説明候補を作る",
        "human": "正確性、読みやすさ、院内のルールを確認する"
      },
      {
        "label": "架空の待ち時間の表を整理する",
        "ai": "数字の整理と仮の比較を補助する",
        "human": "個人情報を入れず、実際の医療判断と区別する"
      },
      {
        "label": "困っている人に対応する",
        "ai": "案内方法の候補を提案する",
        "human": "本人の気持ちを聞き、専門判断は医療職に任せる"
      }
    ]
  },
  {
    "id": "learning-choice",
    "title": "みんなが学びやすい授業",
    "easy": "まなびかたを えらぼう",
    "theme": "learning",
    "category": "学びと文化",
    "stages": [
      "p12",
      "p34",
      "p56",
      "junior"
    ],
    "intro": "読む・話す・作るなどいろいろな学び方を組み合わせ、分かりやすい活動を考えよう。",
    "jobs": [
      "teacher",
      "librarian",
      "developer"
    ],
    "route": "work-task/lesson-advanced",
    "subjects": "国語・総合",
    "goal": "学習目標と学び方の関係を説明する",
    "tasks": [
      {
        "label": "授業の活動案を考える",
        "ai": "活動の候補を複数出す",
        "human": "学習目標・児童の様子に合うか確認する"
      },
      {
        "label": "使う資料を探す",
        "ai": "検索の語句や比較項目を提案する",
        "human": "出典・内容・著作権を確認する"
      },
      {
        "label": "授業後に工夫を振り返る",
        "ai": "匿名の意見を整理する補助をする",
        "human": "一人ひとりの学びを人が理解し、点数で決めつけない"
      }
    ]
  },
  {
    "id": "energy-town",
    "title": "エネルギーを考える町",
    "easy": "でんきを たいせつに",
    "theme": "energy",
    "category": "未来の技術",
    "stages": [
      "p56",
      "junior",
      "senior"
    ],
    "intro": "架空の地域の電力利用を考え、省エネルギーと使いやすさの両方を大切にする提案を作ろう。",
    "jobs": [
      "architect",
      "robotics",
      "environment"
    ],
    "route": "future-meeting/energy",
    "subjects": "理科・数学・技術",
    "goal": "条件と複数の提案の違いを説明する",
    "tasks": [
      {
        "label": "架空の利用データを比べる",
        "ai": "グラフや傾向の候補を作る",
        "human": "季節や測定条件が違わないか確認する"
      },
      {
        "label": "設備や使い方の案を比べる",
        "ai": "条件別の仮案を並べる",
        "human": "実際の費用・安全・設備条件は専門家と確認する"
      },
      {
        "label": "地域の人に提案する",
        "ai": "説明文や比較表の下書きを作る",
        "human": "住民の希望や公平さも考え、人が判断する"
      }
    ]
  },
  {
    "id": "ocean-watch",
    "title": "海の変化を調べよう",
    "easy": "うみの へんかを しらべよう",
    "theme": "nature",
    "category": "自然と科学",
    "stages": [
      "p56",
      "junior",
      "senior"
    ],
    "intro": "架空の海洋観測計画を考え、測定する人、データを調べる人、機器をつくる人の協力を学ぼう。",
    "jobs": [
      "biologist",
      "robotics",
      "environment"
    ],
    "route": "future-meeting/ocean",
    "subjects": "理科・数学・情報",
    "goal": "測定条件と不確かさを説明する",
    "tasks": [
      {
        "label": "観測したい項目を考える",
        "ai": "観測項目と比較の候補を提案する",
        "human": "目的・測定できる範囲を専門家が確認する"
      },
      {
        "label": "架空のデータの欠測を見つける",
        "ai": "欠測や異常値の候補を示す",
        "human": "欠測を勝手に埋めず、観測の条件を確認する"
      },
      {
        "label": "追加観測の計画を考える",
        "ai": "複数の計画の比較を補助する",
        "human": "人や環境への安全、予算、観測条件を担当者と確認する"
      }
    ]
  },
  {
    "id": "space-observe",
    "title": "宇宙のなぞを追うチーム",
    "easy": "うちゅうを しらべよう",
    "theme": "energy",
    "category": "未来の技術",
    "stages": [
      "p56",
      "junior",
      "senior"
    ],
    "intro": "架空の観測プロジェクトで、宇宙を調べる仕事と機器・情報を支える仕事のつながりを考えよう。",
    "jobs": [
      "astronomer",
      "robotics",
      "ai-engineer"
    ],
    "route": "future-meeting/space",
    "subjects": "理科・数学・情報",
    "goal": "観測結果と仮説を区別して説明する",
    "tasks": [
      {
        "label": "観測記録の候補を比較する",
        "ai": "大量の記録の整理と特徴抽出を補助する",
        "human": "測定の誤差や条件を確認する"
      },
      {
        "label": "予想と違う記録を見つける",
        "ai": "追加で調べる仮説の候補を示す",
        "human": "仮説を発見と断定せず、別の観測と照合する"
      },
      {
        "label": "研究発表の説明をつくる",
        "ai": "図表や説明の下書きを提案する",
        "human": "出典と不確かさを示し、研究者が内容を確認する"
      }
    ]
  }
];
export const PROJECT_STAGES=["p12","p34","p56","junior","senior"];
export const PROJECT_ROLES=[["ai","AIが補助する"],["human","人が中心に行う"],["together","AIと人が協力する"]];
export const PROJECT_FIELDS=[["evidence","確かめたこと・根拠"],["reflection","考えた理由・発見"],["next","次に調べたいこと・学びたいこと"]];
export const projectById=id=>PROJECTS.find(p=>p.id===id);
