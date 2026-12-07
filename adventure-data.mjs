export const DISTRICTS=[
  {
    "id": "life",
    "name": "くらしの地区",
    "en": "LIFE"
  },
  {
    "id": "learning",
    "name": "学び・文化の地区",
    "en": "LEARNING"
  },
  {
    "id": "nature",
    "name": "自然の地区",
    "en": "NATURE"
  },
  {
    "id": "industry",
    "name": "交通・技術・スポーツの地区",
    "en": "INDUSTRY"
  }
];
export const PLACES=[
  {
    "id": "school",
    "name": "学校",
    "kana": "がっこう",
    "district": "learning",
    "summary": "学びを支える人たち。",
    "jobs": [
      "teacher",
      "school-health-teacher",
      "school-lunch-educator",
      "cleaner",
      "school-counselor",
      "special-ed-teacher",
      "educational-materials",
      "after-school"
    ]
  },
  {
    "id": "hospital",
    "name": "病院",
    "kana": "びょういん",
    "district": "life",
    "summary": "健康を支える人たち。",
    "jobs": [
      "doctor",
      "nurse",
      "pharmacist",
      "lab-tech",
      "radiology-tech",
      "clinical-engineer",
      "medical-clerk",
      "physio",
      "dietitian"
    ]
  },
  {
    "id": "library",
    "name": "図書館・博物館",
    "kana": "としょかん・はくぶつかん",
    "district": "learning",
    "summary": "本や文化、調べ学習を支える人たち。",
    "jobs": [
      "librarian",
      "curator",
      "conservator",
      "archaeologist",
      "proofreader",
      "braille-transcriber",
      "editor"
    ]
  },
  {
    "id": "market",
    "name": "商店街",
    "kana": "しょうてんがい",
    "district": "life",
    "summary": "商品やサービスを届ける人たち。",
    "jobs": [
      "retail",
      "baker",
      "florist",
      "hairdresser",
      "restaurant-manager",
      "barista",
      "shoe-repair",
      "delivery-worker"
    ]
  },
  {
    "id": "farm",
    "name": "農場・牧場",
    "kana": "のうじょう・ぼくじょう",
    "district": "nature",
    "summary": "食べ物と生き物を育てる人たち。",
    "jobs": [
      "farmer",
      "livestock",
      "agri-advisor",
      "soil-technician",
      "beekeeping",
      "plant-factory",
      "vet",
      "animal-feed"
    ]
  },
  {
    "id": "park",
    "name": "公園・自然公園",
    "kana": "こうえん",
    "district": "nature",
    "summary": "自然と安心して過ごせる場所を守る人たち。",
    "jobs": [
      "landscaper",
      "park-ranger",
      "wildlife",
      "environment",
      "forest-survey",
      "outdoor-guide",
      "wildlife-rehab"
    ]
  },
  {
    "id": "zoo",
    "name": "動物園・水族館",
    "kana": "どうぶつえん・すいぞくかん",
    "district": "nature",
    "summary": "生き物の暮らしと健康を支える人たち。",
    "jobs": [
      "zookeeper",
      "aquarist",
      "vet",
      "animal-nurse",
      "marine-researcher",
      "animal-shelter"
    ]
  },
  {
    "id": "station",
    "name": "駅・空港・港",
    "kana": "えき・くうこう・みなと",
    "district": "industry",
    "summary": "人と荷物の移動を支える人たち。",
    "jobs": [
      "train-driver",
      "railway-conductor",
      "station-staff",
      "pilot",
      "air-maintenance",
      "air-traffic",
      "airport-ground",
      "port-worker",
      "ship-captain"
    ]
  },
  {
    "id": "factory",
    "name": "工場・研究所",
    "kana": "こうじょう・けんきゅうじょ",
    "district": "industry",
    "summary": "製品や技術を作り、確かめる人たち。",
    "jobs": [
      "machinist",
      "quality",
      "industrial-designer",
      "maintenance",
      "semiconductor-fab",
      "robotics",
      "materials-researcher",
      "food-developer",
      "industrial-robot-operator"
    ]
  },
  {
    "id": "cityhall",
    "name": "市役所・消防署",
    "kana": "しやくしょ・しょうぼうしょ",
    "district": "life",
    "summary": "地域の安全と暮らしを支える人たち。",
    "jobs": [
      "municipal",
      "firefighter",
      "disaster-planner",
      "emergency-dispatch",
      "social-worker",
      "consumer-adviser",
      "public-health-nurse",
      "water-plant"
    ]
  },
  {
    "id": "studio",
    "name": "制作スタジオ",
    "kana": "せいさくスタジオ",
    "district": "learning",
    "summary": "作品・情報・デジタル技術を届ける人たち。",
    "jobs": [
      "illustrator",
      "animator",
      "voice-actor",
      "sound-engineer",
      "stage-lighting",
      "game-programmer",
      "developer",
      "web-designer",
      "video-editor"
    ]
  },
  {
    "id": "sports",
    "name": "運動施設",
    "kana": "うんどうしせつ",
    "district": "industry",
    "summary": "運動と競技を支える人たち。",
    "jobs": [
      "trainer",
      "coach",
      "referee",
      "sports-scientist",
      "groundskeeper",
      "sports-event",
      "fitness-instructor",
      "sports-analyst"
    ]
  }
];
export const MISSIONS=[
  {
    "id": "teacher-lesson",
    "job": "teacher",
    "place": "school",
    "name": "分かりやすい授業を考えよう",
    "kana": "わかりやすい じゅぎょうを つくろう",
    "scenario": "かけ算の意味を初めて学ぶ子に、3×4を説明する授業を考える。",
    "young": "3この おはじきを 4くみ つくる べんきょうを おしえよう。",
    "steps": [
      {
        "prompt": "3×4の意味を初めて伝えるとき、どんな教材が役立つ？",
        "easy": "どんな どうぐが あると わかりやすい？",
        "options": [
          "答えだけを書いた紙",
          "3個ずつ4組に並べられるおはじき",
          "関係のない写真"
        ],
        "correct": 1,
        "explanation": "実物を3個ずつ4組に並べると、数のまとまりが見える。"
      },
      {
        "prompt": "説明のあと、理解したか確かめるには？",
        "easy": "わかったか どうやって たしかめる？",
        "options": [
          "自分の言葉や図で説明してもらう",
          "全員の答えを決めつける",
          "すぐ別の単元に進む"
        ],
        "correct": 0,
        "explanation": "説明してもらうと、答えだけでなく考え方やつまずきも見つけられる。"
      }
    ],
    "reflection": "同じ内容でも、人によって分かりやすい説明が違うのはなぜだろう？"
  },
  {
    "id": "architect-room",
    "job": "architect",
    "place": null,
    "name": "使いやすい部屋を設計しよう",
    "kana": "つかいやすい へやを かんがえよう",
    "scenario": "架空の図書室の設計。車いすを使う人や小さな子も本を手に取れるようにする。",
    "young": "みんなが つかいやすい としょしつを つくろう。",
    "steps": [
      {
        "prompt": "本棚の間の通路を計画するときは？",
        "easy": "ほんだなの あいだは どうする？",
        "options": [
          "通路に箱を並べる",
          "本棚をできるだけ詰め込む",
          "利用者の動きと通路の広さを確かめる"
        ],
        "correct": 2,
        "explanation": "使う人が移動できる空間を考え、必要な寸法や基準を確認する。"
      },
      {
        "prompt": "設計案ができたら、次にするとよいことは？",
        "easy": "へやの えが できたら？",
        "options": [
          "利用する人に意見を聞く",
          "自分だけで決める",
          "利用者の違いを考えない"
        ],
        "correct": 0,
        "explanation": "実際に使う人の意見を取り入れると、気づかなかった不便を見つけやすい。"
      }
    ],
    "reflection": "ほかにどんな人の使いやすさを考えられるかな？"
  },
  {
    "id": "bakery-order",
    "job": "baker",
    "place": "market",
    "name": "パン屋さんの注文を準備しよう",
    "kana": "パンの ちゅうもんを じゅんびしよう",
    "scenario": "架空のパン店で、3袋に4個ずつパンを入れる注文を受けた。",
    "young": "パンを 1ふくろに 4こずつ、3ふくろ いれよう。",
    "steps": [
      {
        "prompt": "必要なパンの数は？",
        "easy": "パンは ぜんぶで なんこ？",
        "options": [
          "7個",
          "12個",
          "16個"
        ],
        "correct": 1,
        "explanation": "4個×3袋で12個。注文を正確に確認することも仕事の一部。"
      },
      {
        "prompt": "注文を渡す前に確認することは？",
        "easy": "わたす まえに なにを たしかめる？",
        "options": [
          "見た目だけで判断する",
          "袋の数だけ見る",
          "注文内容・個数・食品表示などを確認する"
        ],
        "correct": 2,
        "explanation": "個数だけでなく、商品名や必要な情報も正確に確認することが大切。"
      }
    ],
    "reflection": "パンの大きさや種類が違う注文なら、どう整理すると間違いを減らせる？"
  },
  {
    "id": "wildlife-observe",
    "job": "wildlife",
    "place": "park",
    "name": "生き物の観察記録を作ろう",
    "kana": "いきものを しらべよう",
    "scenario": "公園で鳥を観察する架空の調査。遠くから、同じ条件で数を記録する。",
    "young": "こうえんの とりを そっと かんさつしよう。",
    "steps": [
      {
        "prompt": "鳥を観察するとき、どの方法がよい？",
        "easy": "とりを どうやって みる？",
        "options": [
          "離れた場所から双眼鏡で見る",
          "追いかけて近づく",
          "巣を動かして確認する"
        ],
        "correct": 0,
        "explanation": "生き物を驚かせない距離から観察する。巣や生き物をむやみに触らない。"
      },
      {
        "prompt": "別の日の数と比較するために何を記録する？",
        "easy": "あとで くらべるには なにを かく？",
        "options": [
          "鳥の好き嫌いだけ",
          "観察した場所・時刻・数・条件",
          "覚えていることだけ"
        ],
        "correct": 1,
        "explanation": "同じ条件で調べ、場所や時刻なども残すと比較しやすい。"
      }
    ],
    "reflection": "観察する時間や天候が変わると、結果はどう変わるだろう？"
  },
  {
    "id": "library-search",
    "job": "librarian",
    "place": "library",
    "name": "読みたい資料を見つけよう",
    "kana": "ほんを さがす おてつだい",
    "scenario": "利用者が地震の仕組みを調べたいと相談してきた。",
    "young": "じしんを しらべたい ひとが きたよ。",
    "steps": [
      {
        "prompt": "最初に何を確認する？",
        "easy": "さいしょに なにを きく？",
        "options": [
          "本の色だけ聞く",
          "どんな地震のことを知りたいか聞く",
          "一番厚い本を渡す"
        ],
        "correct": 1,
        "explanation": "調べたい内容や読む人の学習段階を確認すると、合う資料を探しやすい。"
      },
      {
        "prompt": "本の内容を調べ学習に使うときは？",
        "easy": "ほんで わかったことを どうする？",
        "options": [
          "題名・著者・出版年などを記録する",
          "資料名は書かない",
          "一冊だけで全て正しいと決める"
        ],
        "correct": 0,
        "explanation": "出典を記録し、必要なら別の資料とも比べる。情報の確かさを確認する習慣につながる。"
      }
    ],
    "reflection": "図書館には、本を貸す以外にどんな役割があるだろう？"
  },
  {
    "id": "water-check",
    "job": "water-plant",
    "place": "cityhall",
    "name": "水の記録を読み取ろう",
    "kana": "みずの きろくを くらべよう",
    "scenario": "架空の水処理施設の練習用データ。測定値A=2、B=2、C=8。値が変わった箇所を探す（実際の水質基準ではない）。",
    "young": "れんしゅうの きろく。Aは2、Bは2、Cは8。ちがう ところを さがそう。",
    "steps": [
      {
        "prompt": "他と大きく違う値は？",
        "easy": "ほかと ちがう かずは？",
        "options": [
          "Aの2",
          "Bの2",
          "Cの8"
        ],
        "correct": 2,
        "explanation": "Cだけ大きく異なる。記録から変化を見つけることが第一歩。"
      },
      {
        "prompt": "違う値を見つけたあと、施設の担当者が考えるのは？",
        "easy": "ちがいを みつけたら？",
        "options": [
          "記録を隠す",
          "手順に従って確認し担当者と共有する",
          "理由を調べず安全だと決める"
        ],
        "correct": 1,
        "explanation": "観測値だけで結論を出さず、測定方法や設備の状態を担当者と確認する。"
      }
    ],
    "reflection": "測定する仕事では、なぜ記録を残す必要があるのだろう？"
  },
  {
    "id": "software-bug",
    "job": "developer",
    "place": "studio",
    "name": "アプリの不具合を見つけよう",
    "kana": "アプリの まちがいを さがそう",
    "scenario": "図鑑アプリを試験中。検索欄に「いぬ」と入れると表示されるが、「ねこ」と入れると画面が空になる。",
    "young": "アプリで「いぬ」は みつかるけど、「ねこ」は なにも でないよ。",
    "steps": [
      {
        "prompt": "不具合を調べる最初の行動は？",
        "easy": "さいしょに なにを する？",
        "options": [
          "同じ入力・操作で起きるか試し記録する",
          "端末を捨てる",
          "問題がないことにする"
        ],
        "correct": 0,
        "explanation": "再現できる条件を記録すると、不具合の原因を調べやすくなる。"
      },
      {
        "prompt": "修正できたらどうする？",
        "easy": "なおったら なにを する？",
        "options": [
          "何も試さず終える",
          "他の入力や元の機能もテストする",
          "前の学習記録を消す"
        ],
        "correct": 1,
        "explanation": "修正後は元の機能に問題が起きていないかも確認する。"
      }
    ],
    "reflection": "小さな画面や文字の読みやすさについて、どんなテストができる？"
  },
  {
    "id": "sports-data",
    "job": "sports-analyst",
    "place": "sports",
    "name": "練習のデータを比べよう",
    "kana": "うんどうの きろくを くらべよう",
    "scenario": "架空の同じ条件での練習記録。Aさん：5、6、7回。Bさん：8、8、8回。回数の増え方を見る。",
    "young": "Aさんは 5、6、7かい。Bさんは 8、8、8かい。ふえた かずを くらべよう。",
    "steps": [
      {
        "prompt": "最初と最後を比べて回数が増えたのは？",
        "easy": "さいしょより ふえたのは？",
        "options": [
          "Aさん",
          "Bさん",
          "どちらも同じだけ増えた"
        ],
        "correct": 0,
        "explanation": "Aさんは2回増え、Bさんは変化していない。最終回数と伸びは別の見方。"
      },
      {
        "prompt": "この記録から言えることは？",
        "easy": "この きろくだけで わかることは？",
        "options": [
          "Aさんがどんな競技にも向いている",
          "Bさんは努力していない",
          "この3回の条件での回数の変化"
        ],
        "correct": 2,
        "explanation": "短い記録だけで能力や努力を決めつけない。条件や体調なども考慮する。"
      }
    ],
    "reflection": "選手の成長を知るには、ほかにどんなデータが役立つ？"
  },
  {
    "id": "museum-display",
    "job": "curator",
    "place": "library",
    "name": "展示の説明を考えよう",
    "kana": "てんじの せつめいを つくろう",
    "scenario": "昔の道具を展示する。名前だけでなく、使われた時代や目的を伝えたい。",
    "young": "むかしの どうぐを みんなに しょうかいしよう。",
    "steps": [
      {
        "prompt": "説明を作る前に何をする？",
        "easy": "せつめいを つくる まえに？",
        "options": [
          "名前を想像して決める",
          "資料や記録から来歴と用途を調べる",
          "見た目だけで時代を決める"
        ],
        "correct": 1,
        "explanation": "資料の根拠を確認し、分かっていることと不明なことを区別する。"
      },
      {
        "prompt": "子どもにも分かりやすい展示にするには？",
        "easy": "みんなに わかりやすく するには？",
        "options": [
          "短い説明や図を用意する",
          "難しい用語だけで説明する",
          "読めないほど小さい字にする"
        ],
        "correct": 0,
        "explanation": "図や短い言葉など、複数の伝え方を考えると学びやすくなる。"
      }
    ],
    "reflection": "展示を見る人によって、どんな工夫があると分かりやすい？"
  },
  {
    "id": "disaster-map",
    "job": "disaster-planner",
    "place": "cityhall",
    "name": "地域の防災を考えよう",
    "kana": "まちの あんぜんを かんがえよう",
    "scenario": "架空の地域で、住民向けの防災案内を作る。実際の避難行動は自治体などの公式情報に従う。",
    "young": "まちの ひとに、そなえを しってもらう おしらせを つくろう。",
    "steps": [
      {
        "prompt": "案内に使う情報として適切なのは？",
        "easy": "どんな じょうほうを つかう？",
        "options": [
          "誰が書いたか分からないうわさ",
          "昔の地図だけ",
          "自治体の最新ハザードマップや避難情報"
        ],
        "correct": 2,
        "explanation": "公式資料の更新日と内容を確認する。状況ごとに必要な情報は異なる。"
      },
      {
        "prompt": "案内を多くの住民に伝えるために？",
        "easy": "みんなに つたえるには？",
        "options": [
          "やさしい言葉・図・多言語などを考える",
          "難しい文章だけにする",
          "一つの伝え方に限定する"
        ],
        "correct": 0,
        "explanation": "年齢・言語・障害などに応じて複数の伝え方を考える。"
      }
    ],
    "reflection": "普段から地域でどんな備えができるか、公式資料を使って調べよう。"
  },
  {
    "id": "railway-guide",
    "job": "station-staff",
    "place": "station",
    "name": "駅の案内を改善しよう",
    "kana": "えきの あんないを つくろう",
    "scenario": "駅の利用者が出口とエレベーターの場所を探している。案内の見やすさを考える。",
    "young": "えきで でぐちと エレベーターを さがしている ひとが いるよ。",
    "steps": [
      {
        "prompt": "案内で大切なことは？",
        "easy": "どんな あんないが いい？",
        "options": [
          "出口の方向だけを小さな文字で書く",
          "方向・場所・利用できる経路を分かりやすく示す",
          "人によって案内を変えない"
        ],
        "correct": 1,
        "explanation": "方向、場所、移動経路を利用者に合わせて分かりやすく伝える。"
      },
      {
        "prompt": "案内を作ったあとに確認することは？",
        "easy": "あんないが できたら？",
        "options": [
          "実際の経路や表示が合っているか確かめる",
          "誰にも試してもらわない",
          "間違いがあっても直さない"
        ],
        "correct": 0,
        "explanation": "現地の情報と案内が一致しているか確認し、利用者の意見も生かす。"
      }
    ],
    "reflection": "初めて来た人や言葉が違う人に伝えるには、どうするとよい？"
  },
  {
    "id": "factory-quality",
    "job": "quality",
    "place": "factory",
    "name": "製品の品質を確かめよう",
    "kana": "せいひんを たしかめよう",
    "scenario": "架空の部品の長さは目標10cm、練習用の許容範囲9.8〜10.2cm。A=10.0、B=10.4、C=9.9cm。",
    "young": "れんしゅうでは 9.8〜10.2cm が ちょうどよい。Aは10.0、Bは10.4、Cは9.9cm。",
    "steps": [
      {
        "prompt": "練習用の範囲を外れている部品は？",
        "easy": "はんいを はずれた ものは？",
        "options": [
          "A",
          "C",
          "B"
        ],
        "correct": 2,
        "explanation": "Bの10.4cmは10.2cmを超えている。目標と範囲を確認して判断する。"
      },
      {
        "prompt": "範囲を外れたものを見つけたら？",
        "easy": "はんいを はずれたら？",
        "options": [
          "担当者と共有し測定や工程を確認する",
          "何も言わず出荷する",
          "記録を書き換える"
        ],
        "correct": 0,
        "explanation": "品質管理では問題を隠さず、担当者と原因を調べて再発を防ぐことが大切。"
      }
    ],
    "reflection": "同じ製品を正確に作るために、どんな道具や工夫が必要だろう？"
  }
];
export const TOOL_QUESTIONS=[
  {
    "id": "stethoscope",
    "name": "聴診器",
    "kana": "ちょうしんき",
    "hint": "体の中の音を聞く道具。",
    "easy": "からだの なかの おとを きく どうぐ。",
    "answer": "doctor",
    "options": [
      "doctor",
      "architect",
      "baker"
    ]
  },
  {
    "id": "telescope",
    "name": "望遠鏡",
    "kana": "ぼうえんきょう",
    "hint": "遠くの天体を観測する道具。",
    "easy": "とおくの ほしを みる どうぐ。",
    "answer": "astronomer",
    "options": [
      "bookkeeper",
      "astronomer",
      "hairdresser"
    ]
  },
  {
    "id": "cad",
    "name": "CAD",
    "kana": "きゃど",
    "hint": "コンピューターで設計図を作るための仕組み。",
    "easy": "コンピューターで せっけいずを つくる。",
    "answer": "architect",
    "options": [
      "nurse",
      "announcer",
      "architect"
    ]
  },
  {
    "id": "microscope",
    "name": "顕微鏡",
    "kana": "けんびきょう",
    "hint": "小さなものを拡大して観察する。",
    "easy": "ちいさな ものを おおきく みる。",
    "answer": "lab-tech",
    "options": [
      "lab-tech",
      "truck",
      "voice-actor"
    ]
  },
  {
    "id": "oven",
    "name": "オーブン",
    "kana": "おーぶん",
    "hint": "温度を管理してパンなどを焼く。",
    "easy": "パンなどを やく どうぐ。",
    "answer": "baker",
    "options": [
      "surveyor",
      "baker",
      "librarian"
    ]
  },
  {
    "id": "survey",
    "name": "測量機",
    "kana": "そくりょうき",
    "hint": "土地の位置や高さを測る。",
    "easy": "とちの ばしょや たかさを はかる。",
    "answer": "surveyor",
    "options": [
      "hotel",
      "musician",
      "surveyor"
    ]
  },
  {
    "id": "welding",
    "name": "溶接用保護面",
    "kana": "ようせつよう ほごめん",
    "hint": "溶接作業時の目や顔を守るための装備。",
    "easy": "きんぞくを つなぐ ときに めや かおを まもる。",
    "answer": "welder",
    "options": [
      "welder",
      "translator",
      "dietitian"
    ]
  },
  {
    "id": "score",
    "name": "楽譜",
    "kana": "がくふ",
    "hint": "音の高さやリズムなどを記したもの。",
    "easy": "おんがくの おとや リズムが かいてある。",
    "answer": "musician",
    "options": [
      "plumber",
      "musician",
      "customs"
    ]
  },
  {
    "id": "mixing",
    "name": "音響ミキサー",
    "kana": "おんきょう みきさー",
    "hint": "複数の音を調整する設備。",
    "easy": "いろいろな おとの おおきさを ととのえる。",
    "answer": "sound-engineer",
    "options": [
      "fisher",
      "social-worker",
      "sound-engineer"
    ]
  },
  {
    "id": "binoculars",
    "name": "双眼鏡",
    "kana": "そうがんきょう",
    "hint": "遠くの生き物などを観察する道具。",
    "easy": "とおくの いきものを みる どうぐ。",
    "answer": "wildlife",
    "options": [
      "wildlife",
      "tax-accountant",
      "pastry"
    ]
  },
  {
    "id": "water",
    "name": "水質測定器",
    "kana": "すいしつ そくていき",
    "hint": "水の性質を測り管理のための情報を得る。",
    "easy": "みずの せいしつを しらべる。",
    "answer": "water-plant",
    "options": [
      "graphic-designer",
      "water-plant",
      "actor"
    ]
  },
  {
    "id": "caliper",
    "name": "ノギス",
    "kana": "のぎす",
    "hint": "部品などの長さや厚さを細かく測る。",
    "easy": "ものの ながさや あつさを はかる。",
    "answer": "machinist",
    "options": [
      "school-counselor",
      "tour-guide",
      "machinist"
    ]
  },
  {
    "id": "camera",
    "name": "カメラ",
    "kana": "かめら",
    "hint": "光を使って写真や映像を記録する。",
    "easy": "しゃしんや えいぞうを とる。",
    "answer": "photographer",
    "options": [
      "photographer",
      "judge",
      "banker"
    ]
  },
  {
    "id": "sewing",
    "name": "ミシン",
    "kana": "みしん",
    "hint": "布を縫い合わせて衣服などを作る。",
    "easy": "ぬのを ぬいあわせる。",
    "answer": "costume-maker",
    "options": [
      "fire-inspector",
      "costume-maker",
      "air-traffic"
    ]
  },
  {
    "id": "navchart",
    "name": "海図",
    "kana": "かいず",
    "hint": "海の深さや航行に必要な情報などを記した図。",
    "easy": "うみを すすむ ときに つかう ちず。",
    "answer": "ship-captain",
    "options": [
      "manga-artist",
      "barista",
      "ship-captain"
    ]
  },
  {
    "id": "thermometer",
    "name": "温度計",
    "kana": "おんどけい",
    "hint": "温度を確かめ、食品の衛生管理にも役立てる。",
    "easy": "おんどを はかる。",
    "answer": "school-cook",
    "options": [
      "school-cook",
      "patent-attorney",
      "station-staff"
    ]
  },
  {
    "id": "catalog",
    "name": "蔵書検索システム",
    "kana": "ぞうしょ けんさく しすてむ",
    "hint": "図書館が持つ資料の情報や所在を探す。",
    "easy": "としょかんの ほんを さがす。",
    "answer": "librarian",
    "options": [
      "pilot",
      "librarian",
      "roofer"
    ]
  },
  {
    "id": "weather",
    "name": "天気図",
    "kana": "てんきず",
    "hint": "気圧や前線などの情報を地図にまとめた資料。",
    "easy": "てんきの じょうほうが のった ちず。",
    "answer": "meteorologist",
    "options": [
      "dental-technician",
      "referee",
      "meteorologist"
    ]
  },
  {
    "id": "pattern",
    "name": "型紙",
    "kana": "かたがみ",
    "hint": "衣服を作るため布を切る形や寸法を示す。",
    "easy": "ふくを つくる ときの かたちを しめす。",
    "answer": "pattern-maker",
    "options": [
      "pattern-maker",
      "seismologist",
      "railway-conductor"
    ]
  },
  {
    "id": "braille",
    "name": "点訳ソフト",
    "kana": "てんやく そふと",
    "hint": "文字情報を点字資料として整えるためのソフト。",
    "easy": "もじを てんじの しりょうに する。",
    "answer": "braille-transcriber",
    "options": [
      "sushi-chef",
      "braille-transcriber",
      "electrician"
    ]
  }
];
export const CHAINS=[
  {
    "id": "bread",
    "name": "パンが食卓に届くまで",
    "kana": "パンが とどくまで",
    "summary": "小麦からパンを作り、販売する代表的な流れ。製粉など、ここにない工程もある。",
    "steps": [
      {
        "job": "farmer",
        "clue": "原料となる小麦を育てる。"
      },
      {
        "job": "truck",
        "clue": "原料や材料を運ぶ。"
      },
      {
        "job": "baker",
        "clue": "材料からパンを作る。"
      },
      {
        "job": "retail",
        "clue": "商品を選ぶ人に届ける。"
      }
    ]
  },
  {
    "id": "book",
    "name": "本が読者に届くまで",
    "kana": "ほんが とどくまで",
    "summary": "一冊の本を作って届ける流れの一例。",
    "steps": [
      {
        "job": "writer",
        "clue": "文章や物語を書く。"
      },
      {
        "job": "editor",
        "clue": "企画や原稿を整える。"
      },
      {
        "job": "proofreader",
        "clue": "誤字などを確かめる。"
      },
      {
        "job": "publishing-sales",
        "clue": "書店などへ本を届けるために調整する。"
      },
      {
        "job": "librarian",
        "clue": "資料を整理し、読者が利用できるようにする。"
      }
    ]
  },
  {
    "id": "schoolmeal",
    "name": "給食が届くまで",
    "kana": "きゅうしょくが とどくまで",
    "summary": "栄養・調理・衛生・食育をつなぐ例。実際の作業は並行して行われることもある。",
    "steps": [
      {
        "job": "school-lunch-educator",
        "clue": "献立や食に関する学びを考える。"
      },
      {
        "job": "farmer",
        "clue": "食材となる作物を育てる。"
      },
      {
        "job": "school-cook",
        "clue": "食材を衛生的に扱い調理する。"
      },
      {
        "job": "teacher",
        "clue": "教室で食事や食育の活動を支える。"
      }
    ]
  },
  {
    "id": "house",
    "name": "家が建つまで",
    "kana": "いえが できるまで",
    "summary": "設計から施工へ進む代表的な仕事の例。",
    "steps": [
      {
        "job": "surveyor",
        "clue": "土地の位置や高さを測る。"
      },
      {
        "job": "architect",
        "clue": "建物を設計する。"
      },
      {
        "job": "carpenter",
        "clue": "木材などを使って建物を作る。"
      },
      {
        "job": "electrician",
        "clue": "電気設備を設置する。"
      },
      {
        "job": "building-inspector",
        "clue": "建物や書類などを確認する。"
      }
    ]
  },
  {
    "id": "rail",
    "name": "安全な鉄道の利用",
    "kana": "でんしゃに のるまで",
    "summary": "鉄道を利用するために協力する仕事の一例。",
    "steps": [
      {
        "job": "maintenance",
        "clue": "設備の点検や整備をする。"
      },
      {
        "job": "station-staff",
        "clue": "駅で案内や安全確認をする。"
      },
      {
        "job": "railway-conductor",
        "clue": "乗降確認や案内などを行う。"
      },
      {
        "job": "train-driver",
        "clue": "安全に列車を運転する。"
      }
    ]
  },
  {
    "id": "water",
    "name": "水が暮らしを支える",
    "kana": "みずと くらし",
    "summary": "水の利用と処理に関わる代表的な仕事の例。",
    "steps": [
      {
        "job": "water-plant",
        "clue": "水質や浄水設備を管理する。"
      },
      {
        "job": "plumber",
        "clue": "建物などの水を通す設備を整える。"
      },
      {
        "job": "sewage-operator",
        "clue": "使った水などを処理する施設を管理する。"
      },
      {
        "job": "environment",
        "clue": "水や環境の状態を調べる。"
      }
    ]
  },
  {
    "id": "animation",
    "name": "アニメができるまで",
    "kana": "アニメが できるまで",
    "summary": "作品づくりの代表的な役割。実際の制作では工程が重なることもある。",
    "steps": [
      {
        "job": "scriptwriter",
        "clue": "物語や会話を脚本にする。"
      },
      {
        "job": "animator",
        "clue": "登場人物や物の動きを作る。"
      },
      {
        "job": "voice-actor",
        "clue": "役の声を表現する。"
      },
      {
        "job": "sound-engineer",
        "clue": "音を整える。"
      },
      {
        "job": "video-editor",
        "clue": "映像や素材を編集する。"
      }
    ]
  },
  {
    "id": "medicine",
    "name": "医療を支える連携",
    "kana": "びょういんの しごとの つながり",
    "summary": "診療を支える連携の例。実際の診療の順序・内容は患者や施設によって異なる。",
    "steps": [
      {
        "job": "medical-clerk",
        "clue": "受付などの事務を支える。"
      },
      {
        "job": "doctor",
        "clue": "診察し必要な判断をする。"
      },
      {
        "job": "lab-tech",
        "clue": "検査から診療を支える。"
      },
      {
        "job": "pharmacist",
        "clue": "薬の適切な使用を支える。"
      },
      {
        "job": "nurse",
        "clue": "患者の観察やケアを支える。"
      }
    ]
  }
];
