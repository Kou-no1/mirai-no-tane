export const FUTURE_SOURCES = [
  {
    "id": "ilo",
    "name": "ILO：Generative AI and Jobs: A Refined Global Index of Occupational Exposure",
    "url": "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure",
    "published": "2025-05-20",
    "scope": "生成AIの影響を職務単位で分析した国際研究。影響を受けることと雇用の消失は同じではない。",
    "checkedAt": "2026-12-07"
  },
  {
    "id": "wef",
    "name": "世界経済フォーラム：Future of Jobs Report 2025 – Jobs Outlook",
    "url": "https://www.weforum.org/publications/the-future-of-jobs-report-2025/2-jobs-outlook",
    "published": "2025年版",
    "scope": "企業調査に基づく2030年までの世界の雇用動向予測。日本の個別職業の雇用保証ではない。",
    "checkedAt": "2026-12-07"
  },
  {
    "id": "meti",
    "name": "経済産業省：デジタルスキル標準 ver.2.0",
    "url": "https://www.meti.go.jp/policy/it_policy/jinzai/skill_standard/main.html",
    "published": "2026-04",
    "scope": "AI・データ活用を支えるデータマネジメントやデジタル変革の役割・スキル。",
    "checkedAt": "2026-12-07"
  },
  {
    "id": "mext",
    "name": "文部科学省：学校現場における生成AIの利用について",
    "url": "https://www.mext.go.jp/zyoukatsu/ai/about.html",
    "published": "ガイドラインVer.2.0：2024-12-26",
    "scope": "人間中心のAI活用、情報活用能力、発達段階・リスクへの配慮。",
    "checkedAt": "2026-12-07"
  }
];

export const FUTURE_SKILLS = [
  {
    "id": "dialogue",
    "name": "対話・共感",
    "description": "人の話を聞き、相手の事情や希望を理解する。",
    "subjects": "国語・特別活動",
    "practice": "相手が何を大切にしているか質問してみよう。"
  },
  {
    "id": "judgment",
    "name": "判断・責任",
    "description": "情報を確かめ、責任を持って選択する。",
    "subjects": "道徳・社会・総合",
    "practice": "違う考え方と根拠を比べ、自分の判断を説明しよう。"
  },
  {
    "id": "making",
    "name": "現場技能・ものづくり",
    "description": "道具や材料を適切に扱い、現場の条件に合わせて工夫する。",
    "subjects": "図工・技術・理科",
    "practice": "作った物の使いやすさを確かめ、改良してみよう。"
  },
  {
    "id": "evidence",
    "name": "情報を確かめる力",
    "description": "出典、観察結果、データの限界を確かめる。",
    "subjects": "国語・算数・理科・情報",
    "practice": "一つの情報を別の資料と照らし合わせてみよう。"
  },
  {
    "id": "digital",
    "name": "AI・データ活用",
    "description": "道具の仕組みと限界を知り、目的に合わせて利用する。",
    "subjects": "情報・算数・数学",
    "practice": "架空のデータを整理し、正しく伝える方法を考えよう。"
  },
  {
    "id": "creative",
    "name": "創造・設計",
    "description": "目的や利用する人を考え、複数の案を試す。",
    "subjects": "図工・美術・技術",
    "practice": "同じ課題に二つの解決案を作り、比べよう。"
  },
  {
    "id": "cooperate",
    "name": "協働・調整",
    "description": "異なる役割の人と協力し、共通の目標を考える。",
    "subjects": "特別活動・総合",
    "practice": "グループで役割を決め、互いの意見を取り入れよう。"
  },
  {
    "id": "ethics",
    "name": "安全・倫理",
    "description": "人の権利、安全、個人情報、公平さを守る。",
    "subjects": "道徳・社会・情報",
    "practice": "便利さだけでなく、誰が困る可能性があるか考えよう。"
  }
];

export const FUTURE_SERIES = [
  {
    "id": "human",
    "name": "AI時代にも人の力が求められる仕事",
    "easy": "ひとの ちからが たいせつな しごと",
    "lead": "信頼関係・現場の技能・安全への責任に注目する。AIやロボットの影響を受けないという意味ではありません。"
  },
  {
    "id": "build",
    "name": "AI社会をつくる仕事",
    "easy": "AIを ささえる しごと",
    "lead": "技術だけでなく、データ、電力、設備、安全性など、AIが使われる社会の土台に注目する。需要増加を保証する分類ではありません。"
  },
  {
    "id": "evolve",
    "name": "AIとともに進化する仕事",
    "easy": "AIと いっしょに くふうする しごと",
    "lead": "AIで作業を支援できる場面と、人が目的・品質・責任を担う場面を考える。実際の導入状況は職場によって異なります。"
  },
  {
    "id": "imagine",
    "name": "2040年の未来職業図鑑",
    "easy": "2040ねんの しごとを そうぞうしよう",
    "lead": "未来の社会課題から考えた仮想の役割。実在する職種の紹介や雇用・資格の予測ではありません。"
  }
];

export const FUTURE_PROFILES = [
  {
    "job": "nurse",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "患者の話を聞き、体調の変化を確かめる。",
    "ai": "承認された環境での記録整理や傾向の確認を支援することが考えられる。",
    "human": "患者の状態を観察し、希望や不安を聞き、安全な看護と連携を担う。",
    "risk": "誤った記録や個人情報の漏えいを防ぎ、出力は専門職が確認する。",
    "skills": [
      "dialogue",
      "judgment",
      "ethics"
    ],
    "question": "相手が不安なときに、どんな聞き方ができるかな？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "teacher",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "子どもの様子を見て、学び方を工夫する。",
    "ai": "教材や練習問題の原案、文書の下書きの作成を支援できる。",
    "human": "子ども一人一人を理解し、授業・生活指導・人間関係への対応を判断する。",
    "risk": "教材の誤りや偏りを確かめ、児童の個人情報を安易に入力しない。",
    "skills": [
      "dialogue",
      "creative",
      "judgment",
      "digital"
    ],
    "question": "同じ問題でも、友達によって分かりやすい説明は違うかな？",
    "sourceIds": [
      "ilo",
      "wef",
      "mext"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "caregiver",
    "groups": [
      "human"
    ],
    "easy": "生活する人の気持ちと希望を大切にする。",
    "ai": "記録の下書き、見守り機器の情報整理、予定管理などを支援する可能性がある。",
    "human": "本人の意思を尊重し、体調や生活環境に応じて介護を調整する。",
    "risk": "見守りを監視にしないよう同意やプライバシーに配慮する。",
    "skills": [
      "dialogue",
      "ethics",
      "cooperate"
    ],
    "question": "手伝ってほしいことを本人に確かめるには？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "carpenter",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "木材などを使い、現場に合わせて建物をつくる。",
    "ai": "図面情報や材料数の整理、工程計画の案を支援できる。",
    "human": "現場で寸法や材料を確認し、技能を使って安全・品質を確保する。",
    "risk": "図面案や自動計算が正しいか確認し、工事の安全を優先する。",
    "skills": [
      "making",
      "judgment",
      "cooperate"
    ],
    "question": "同じ図面でも材料が違うと、どんな工夫が必要？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "electrician",
    "groups": [
      "human"
    ],
    "easy": "電気を安全に使えるように設備を整える。",
    "ai": "設備資料の検索や点検記録の整理を支援する可能性がある。",
    "human": "資格・業務範囲を守り、現場の設備状態を確認して工事を担う。",
    "risk": "AIの説明を実際の電気工事の手順として使わず、法令と専門的な確認を優先する。",
    "skills": [
      "making",
      "judgment",
      "ethics"
    ],
    "question": "便利な電気を使うために、安全を確かめる理由は？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "firefighter",
    "groups": [
      "human"
    ],
    "easy": "人を助けるため、チームで備え、現場の安全を考える。",
    "ai": "訓練資料の整理、災害情報の要約などを支援できる場合がある。",
    "human": "現場の変化を確認し、訓練と指揮系統に基づいて安全な活動を担う。",
    "risk": "AIの未確認情報で救助や消火の判断をしない。",
    "skills": [
      "judgment",
      "cooperate",
      "ethics"
    ],
    "question": "緊急のときに、チームで正確な情報を伝えるには？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "social-worker",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "困っている人の希望を聞き、必要な支援につなぐ。",
    "ai": "公開制度資料の整理や匿名化した事例の検討を支援できる。",
    "human": "本人の意思や生活背景を理解し、関係機関と支援を調整する。",
    "risk": "相談者の情報を守り、AIで支援の要否を決めつけない。",
    "skills": [
      "dialogue",
      "ethics",
      "cooperate"
    ],
    "question": "同じ困りごとでも人によって必要な支援は違うかな？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "physio",
    "groups": [
      "human"
    ],
    "easy": "体の動きや生活の希望を確かめ、専門的な支援を行う。",
    "ai": "動作計測データや記録の整理を支援する技術が考えられる。",
    "human": "本人の状態や目標を評価し、専門性に基づいて安全な支援を調整する。",
    "risk": "計測値だけで状態を決めつけず、臨床上の判断は専門職が行う。",
    "skills": [
      "making",
      "dialogue",
      "evidence"
    ],
    "question": "同じ動きをする人でも、体の状態が違うことはある？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "mechanic",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "車の状態を見て、安全に走れるよう整備する。",
    "ai": "故障診断情報や過去の整備記録の確認を支援できる。",
    "human": "実際の部品や設備を確認し、定められた手順で整備・検査する。",
    "risk": "AIの推測だけで修理が終わったと判断しない。",
    "skills": [
      "making",
      "evidence",
      "judgment"
    ],
    "question": "画面の情報だけでは分からない車の状態とは？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "hairdresser",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "お客さんの希望を聞き、髪の状態に合わせて仕上げる。",
    "ai": "髪型の提案イメージや予約・資料の整理を支援できる。",
    "human": "希望を対話で確かめ、髪の状態に合わせて技能を使う。",
    "risk": "画像と実際の仕上がりの違い、衛生や同意に配慮する。",
    "skills": [
      "dialogue",
      "making",
      "creative"
    ],
    "question": "人によって「似合う」「好き」が違うとき、どう聞く？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "potter",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "土の性質を確かめ、手や道具で器をつくる。",
    "ai": "形や模様の案、制作記録の整理を支援できる。",
    "human": "土の状態や用途を見極め、成形・仕上げを工夫する。",
    "risk": "見た目の案と、材料の性質や実際の使いやすさは区別する。",
    "skills": [
      "making",
      "creative",
      "evidence"
    ],
    "question": "見た目がきれいで、使いやすい器とはどんな形？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "zookeeper",
    "groups": [
      "human",
      "evolve"
    ],
    "easy": "動物の様子を観察し、健康と暮らしを支える。",
    "ai": "観察記録の整理、センサーや画像による変化の検出を支援する可能性がある。",
    "human": "動物の個体差や行動を見て、飼育環境と福祉を考える。",
    "risk": "AIの検出だけで健康状態を判断せず、獣医師などと連携する。",
    "skills": [
      "evidence",
      "ethics",
      "cooperate"
    ],
    "question": "動物が安心して暮らしているか、何を観察する？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "ai-engineer",
    "groups": [
      "build"
    ],
    "easy": "目的に合うAIの仕組みをつくり、確かめる。",
    "ai": "プログラムの案、実験条件の整理、モデル評価の補助に利用できる。",
    "human": "課題を定義し、学習・評価方法を考え、性能と安全性を検証する。",
    "risk": "データの偏り、誤出力、権利、利用目的を検討する。",
    "skills": [
      "digital",
      "evidence",
      "ethics"
    ],
    "question": "AIの答えが正しいか、どんな問題で試す？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "ai-evaluation",
    "groups": [
      "build"
    ],
    "easy": "AIの答えを調べ、間違いや問題を見つける。",
    "ai": "評価候補や結果集計の案を作るためにAIを利用できる。",
    "human": "評価条件を決め、誤り・偏り・不適切な出力の影響を確認する。",
    "risk": "AI自身の評価をそのまま信用せず、独立した確認を行う。",
    "skills": [
      "evidence",
      "judgment",
      "ethics"
    ],
    "question": "一つのテストだけで安全だと決めてよい？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "data-engineer",
    "groups": [
      "build"
    ],
    "easy": "AIなどが使えるよう情報を集めて整える。",
    "ai": "変換プログラムの原案やデータ構造の説明を支援できる。",
    "human": "データの流れを設計し、欠損・誤り・安全性を確認する。",
    "risk": "機密情報の取り扱い、来歴や利用権を確かめる。",
    "skills": [
      "digital",
      "evidence",
      "ethics"
    ],
    "question": "表の数字が抜けていたら、どう扱う？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "data-quality-steward",
    "groups": [
      "build"
    ],
    "easy": "データの意味や正しさ、使うルールを整える。",
    "ai": "異常値候補や説明資料の下書きを支援できる。",
    "human": "データの定義・利用条件・品質基準を関係者と決める。",
    "risk": "誤ったデータを使った判断や無断利用を防ぐ。",
    "skills": [
      "evidence",
      "cooperate",
      "ethics"
    ],
    "question": "同じ「人数」でも集計の条件が違うとどうなる？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "security",
    "groups": [
      "build"
    ],
    "easy": "情報を守り、安心してシステムを使えるようにする。",
    "ai": "ログや注意情報の整理を支援する技術がある。",
    "human": "利用環境のリスクを判断し、防御や復旧の仕組みを設計する。",
    "risk": "AIが見つけた警告の誤りを確認し、権限や秘密を守る。",
    "skills": [
      "digital",
      "judgment",
      "ethics"
    ],
    "question": "人に見せてよい情報と、守る情報をどう分ける？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "privacy-engineer",
    "groups": [
      "build"
    ],
    "easy": "個人の情報を必要以上に集めない仕組みを考える。",
    "ai": "設計資料の整理やリスクの候補出しを支援できる。",
    "human": "利用目的、必要な情報、権限や削除方法を設計する。",
    "risk": "AIへの情報入力や保存が本人に与える影響を確かめる。",
    "skills": [
      "ethics",
      "digital",
      "judgment"
    ],
    "question": "学習アプリで名前を集めずにできることは？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "robotics",
    "groups": [
      "build"
    ],
    "easy": "人を助ける機械の動きや仕組みを考える。",
    "ai": "制御プログラムの案、設計の比較、試験情報整理を支援できる。",
    "human": "用途を決め、実機の動作と安全性を検証する。",
    "risk": "仮想試験と現実の動作の違いを確認する。",
    "skills": [
      "making",
      "creative",
      "digital"
    ],
    "question": "人の近くで動くロボットには、どんな工夫が必要？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "robot-maintenance",
    "groups": [
      "build"
    ],
    "easy": "ロボットが安全に動くよう点検する。",
    "ai": "故障記録の検索、異常候補の検出などを支援できる。",
    "human": "現場の状態を確かめ、整備や動作確認を担う。",
    "risk": "自動診断だけに頼らず、停止・点検の安全を守る。",
    "skills": [
      "making",
      "judgment",
      "digital"
    ],
    "question": "動きがいつもと違う機械を見つけたら何を確かめる？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "semiconductor-fab",
    "groups": [
      "build"
    ],
    "easy": "電子機器を支える小さな部品の製造工程を整える。",
    "ai": "検査画像や工程データの傾向を分析する技術を活用できる。",
    "human": "製造条件を検討し、実際の品質や設備の安全を確認する。",
    "risk": "データと現物を照合し、管理手順に従う。",
    "skills": [
      "making",
      "evidence",
      "digital"
    ],
    "question": "目に見えないほど小さな違いをどう確かめる？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "server-engineer",
    "groups": [
      "build"
    ],
    "easy": "多くの人が使うデジタルサービスを支える。",
    "ai": "運用記録の整理や障害候補の分析を支援できる。",
    "human": "設備やソフトの安定性、復旧計画、利用者への影響を考える。",
    "risk": "誤った自動操作を防ぎ、変更を検証する。",
    "skills": [
      "digital",
      "judgment",
      "cooperate"
    ],
    "question": "サービスが止まらないようにどんな備えができる？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "smart-grid",
    "groups": [
      "build"
    ],
    "easy": "電気を使う量と届ける量のバランスを考える。",
    "ai": "需要の予測やシミュレーションの補助にAIなどを使う可能性がある。",
    "human": "電力の安定供給、設備制約、安全性を踏まえた仕組みを設計する。",
    "risk": "予測の外れや設備の異常にも備える。",
    "skills": [
      "digital",
      "evidence",
      "judgment"
    ],
    "question": "みんなが同時に電気を使うとき、何が必要？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "energy-manager",
    "groups": [
      "build"
    ],
    "easy": "電気や熱の使い方を調べ、無駄を減らす。",
    "ai": "使用量データの整理や改善案の検討を支援できる。",
    "human": "設備の運転条件や利用者の快適さ、安全、費用を比較する。",
    "risk": "節約効果の予測は実測して確認する。",
    "skills": [
      "evidence",
      "judgment",
      "creative"
    ],
    "question": "コンピューターを使うにも電気が必要。どんな工夫ができる？",
    "sourceIds": [
      "ilo",
      "meti"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "doctor",
    "groups": [
      "evolve",
      "human"
    ],
    "easy": "病気や体の状態を確かめ、治療を考える。",
    "ai": "適切な医療用システムで、画像や診療情報の分析・整理を支援する技術がある。",
    "human": "診察や検査結果、本人の希望などを総合し、説明と診療の判断を担う。",
    "risk": "医療機器・システムの適用範囲、誤り、個人情報を確認する。",
    "skills": [
      "judgment",
      "evidence",
      "dialogue",
      "ethics"
    ],
    "question": "体調を数字だけで判断できないのはなぜ？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "architect",
    "groups": [
      "evolve",
      "human"
    ],
    "easy": "みんなが使いやすく安全な建物を考える。",
    "ai": "配置案や設計比較、資料整理の支援に利用できる。",
    "human": "利用者の要望を聞き、設計条件・法令・安全性を確認する。",
    "risk": "生成した図面や模型は現実の構造安全を保証しない。",
    "skills": [
      "creative",
      "judgment",
      "making"
    ],
    "question": "見た目と使いやすさの両方を満たす建物は？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "illustrator",
    "groups": [
      "evolve"
    ],
    "easy": "伝えたいことを絵にする。",
    "ai": "構図や色の試案、制作工程の補助に利用できる。",
    "human": "依頼目的や伝えたい意味を考え、表現を選び、完成作品に責任を持つ。",
    "risk": "著作権、利用許諾、事実の正確さ、制作過程の説明に配慮する。",
    "skills": [
      "creative",
      "ethics",
      "dialogue"
    ],
    "question": "同じ題材でも絵によって伝わり方が違うのはなぜ？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "developer",
    "groups": [
      "evolve",
      "build"
    ],
    "easy": "使う人が困らないよう、アプリをつくって確かめる。",
    "ai": "コードの原案、説明、テスト候補を支援できる。",
    "human": "課題を整理し、設計・検証・保守・安全性を担う。",
    "risk": "生成コードの誤りや脆弱性、権利を確認する。",
    "skills": [
      "digital",
      "creative",
      "evidence",
      "ethics"
    ],
    "question": "動くアプリでも、どんな確認が必要？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "farmer",
    "groups": [
      "evolve",
      "human"
    ],
    "easy": "作物を育て、天気や土の状態に合わせて工夫する。",
    "ai": "気象・画像・センサーのデータ分析や作業計画を支援する技術がある。",
    "human": "畑や作物の実際の状態を確認し、栽培や収穫を判断する。",
    "risk": "予測値の限界、費用や現場条件を考える。",
    "skills": [
      "making",
      "evidence",
      "judgment"
    ],
    "question": "同じ水やりでも、天気が違えばどう変わる？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "translator",
    "groups": [
      "evolve"
    ],
    "easy": "言葉や文化の違いを越えて意味を伝える。",
    "ai": "翻訳の原案や用語候補の作成を支援できる。",
    "human": "文脈、目的、文化的背景、専門用語を読み取り訳文を確認する。",
    "risk": "機密文書や著作権、原文との意味の違いに注意する。",
    "skills": [
      "dialogue",
      "evidence",
      "creative"
    ],
    "question": "言葉をそのまま置き換えても意味が伝わらない例は？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "accountant",
    "groups": [
      "evolve"
    ],
    "easy": "お金の記録を確かめ、信頼できる情報を支える。",
    "ai": "取引資料の整理や異常候補の抽出を支援する技術がある。",
    "human": "証拠を評価し、基準に照らして専門的な判断を行う。",
    "risk": "AIの結果を証拠そのものとみなさず、独立性や秘密保持に配慮する。",
    "skills": [
      "evidence",
      "judgment",
      "ethics"
    ],
    "question": "計算が合っていても、もとの資料が違ったら？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "pharmacist",
    "groups": [
      "evolve",
      "human"
    ],
    "easy": "薬の情報を確かめ、使う人の疑問に答える。",
    "ai": "許可された環境で資料検索や記録整理を支援する可能性がある。",
    "human": "処方内容や患者の事情を専門的に確認し、薬の安全な使用を支える。",
    "risk": "AIの回答を服薬・調剤の指示としてそのまま使わない。",
    "skills": [
      "evidence",
      "judgment",
      "dialogue"
    ],
    "question": "薬の情報を伝えるとき、何を確認する必要がある？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "environment",
    "groups": [
      "evolve"
    ],
    "easy": "自然や暮らしの環境を調べる。",
    "ai": "観測データや画像の分類、報告書の案作成を支援できる。",
    "human": "調査条件を決め、現地を確認し、根拠と限界を説明する。",
    "risk": "データ不足や地域の違いに注意し、現地の声も聞く。",
    "skills": [
      "evidence",
      "digital",
      "cooperate"
    ],
    "question": "地図の情報と実際の川の様子が違ったら？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "ux-researcher",
    "groups": [
      "evolve",
      "build"
    ],
    "easy": "使う人がどこで困るかを調べる。",
    "ai": "匿名化した回答の整理や試作品の案を支援できる。",
    "human": "利用者の観察や対話から課題を見つけ、改善案を検証する。",
    "risk": "AIが作った架空の意見を実際の利用者の声と混同しない。",
    "skills": [
      "dialogue",
      "evidence",
      "creative"
    ],
    "question": "自分には使いやすくても友達には違うことがある？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "retail",
    "groups": [
      "evolve"
    ],
    "easy": "商品を必要な人に届け、質問に答える。",
    "ai": "在庫や需要の予測、商品説明の案を支援できる。",
    "human": "利用者の希望を聞き、現場の商品状態や説明内容を確認する。",
    "risk": "自動提案の誤りや過度な個人情報利用に注意する。",
    "skills": [
      "dialogue",
      "judgment",
      "cooperate"
    ],
    "question": "買う人に必要な情報は、人によってどう違う？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  },
  {
    "job": "paleontologist",
    "groups": [
      "evolve"
    ],
    "easy": "化石から昔の生き物や環境を調べる。",
    "ai": "標本画像の分類候補や資料検索を支援する可能性がある。",
    "human": "化石や地層を観察し、比較と根拠に基づいて解釈する。",
    "risk": "AIが作った復元像を発見された事実と混同しない。",
    "skills": [
      "evidence",
      "creative",
      "digital"
    ],
    "question": "恐竜の姿を想像するとき、分かったことと想像をどう分ける？",
    "sourceIds": [
      "ilo",
      "wef"
    ],
    "kind": "editorial-example"
  }
];

export const FUTURE_IMAGINED = [
  {
    "id": "human-ai-workflow",
    "name": "人とAIの協働設計者",
    "easy": "ひとと AIの しごとの わけかたを かんがえる",
    "scenario": "AIを入れる職場で、人が判断すべき場面と機械に任せる場面を決める役割が増えるかもしれない。",
    "work": "作業の流れを整理し、利用者の声を聞き、試行後の改善を考える。",
    "risk": "判断の責任・働く人の権利を明確にする。",
    "related": [
      "developer",
      "ux-researcher",
      "ai-evaluation"
    ],
    "skills": [
      "dialogue",
      "creative",
      "judgment",
      "ethics"
    ],
    "kind": "imagined",
    "year": 2040
  },
  {
    "id": "home-robot-coordinator",
    "name": "家庭用ロボット生活支援コーディネーター",
    "easy": "いえの ロボットと くらしを つなぐ",
    "scenario": "生活支援ロボットが家庭で普及した社会を想像する。",
    "work": "利用者の希望を確認し、機器の使い方や保守担当者との連携を支える。",
    "risk": "本人が選べること、プライバシー、事故防止を大切にする。",
    "related": [
      "assistive-robotics",
      "robot-maintenance",
      "caregiver"
    ],
    "skills": [
      "dialogue",
      "ethics",
      "cooperate"
    ],
    "kind": "imagined",
    "year": 2040
  },
  {
    "id": "ai-learning-guide",
    "name": "AI学習体験設計者",
    "easy": "AIを つかう べんきょうを くふうする",
    "scenario": "AI教材が広がった学校で、子どもが自分で考え続けられる学習体験を設計する役割を想像する。",
    "work": "学習目標、教材、活動、教師による確認を組み合わせる。",
    "risk": "個人情報、情報の誤り、年齢に合う利用に配慮する。",
    "related": [
      "teacher",
      "learning-designer",
      "digital-learning-tech"
    ],
    "skills": [
      "creative",
      "digital",
      "ethics"
    ],
    "kind": "imagined",
    "year": 2040
  },
  {
    "id": "media-trust-guide",
    "name": "生成コンテンツ信頼性調査担当者",
    "easy": "ほんとうの じょうほうを たしかめる",
    "scenario": "画像や音声の生成がさらに普及した社会で、情報の由来を調べる活動を想像する。",
    "work": "出典、制作過程、文脈を確認し、不明な点を説明する。",
    "risk": "確実に判定できないものを断定せず、個人の権利を守る。",
    "related": [
      "ai-evaluation",
      "security",
      "illustrator"
    ],
    "skills": [
      "evidence",
      "judgment",
      "ethics"
    ],
    "kind": "imagined",
    "year": 2040
  },
  {
    "id": "community-ai-support",
    "name": "地域AI利用支援担当者",
    "easy": "まちの ひとが AIを つかえるように たすける",
    "scenario": "デジタル化が進む地域で、誰もが必要なサービスを使えるよう支援する役割を想像する。",
    "work": "利用者の困りごとを聞き、分かりやすい説明や代替手段を用意する。",
    "risk": "AIを使うことを強制せず、人による相談手段も確保する。",
    "related": [
      "accessibility",
      "social-worker",
      "school-ict-support"
    ],
    "skills": [
      "dialogue",
      "cooperate",
      "ethics"
    ],
    "kind": "imagined",
    "year": 2040
  },
  {
    "id": "green-compute-planner",
    "name": "環境配慮型AI基盤計画担当者",
    "easy": "AIの でんきや かんきょうを かんがえる",
    "scenario": "AI用の計算設備が増えた社会で、電力・水・設備利用のバランスを考える役割を想像する。",
    "work": "利用量や環境影響を調べ、複数の設備・運用案を比較する。",
    "risk": "地域の生活や不確かな予測、費用を考慮する。",
    "related": [
      "server-engineer",
      "energy-manager",
      "smart-grid"
    ],
    "skills": [
      "evidence",
      "digital",
      "judgment"
    ],
    "kind": "imagined",
    "year": 2040
  },
  {
    "id": "robot-access-design",
    "name": "人とロボットの共用空間設計者",
    "easy": "ひとと ロボットが つかう ばしょを つくる",
    "scenario": "施設で人とサービスロボットが共に活動する社会を想像する。",
    "work": "移動経路、案内、利用者の希望を整理し、安全な環境を検討する。",
    "risk": "障害のある人や子どもを含む利用者の安全と選択を尊重する。",
    "related": [
      "architect",
      "robotics",
      "accessibility"
    ],
    "skills": [
      "creative",
      "making",
      "ethics"
    ],
    "kind": "imagined",
    "year": 2040
  },
  {
    "id": "future-care-data",
    "name": "本人中心のケアデータ管理担当者",
    "easy": "くらしの きろくを たいせつに あつかう",
    "scenario": "医療や福祉のデータ活用が進んだ社会で、本人の意思を守りながら情報連携を支える役割を想像する。",
    "work": "本人の希望、利用範囲、データ品質を関係者と確認する。",
    "risk": "支援を受ける人の同意、秘密、利用を断る選択を尊重する。",
    "related": [
      "nurse",
      "data-quality-steward",
      "privacy-engineer"
    ],
    "skills": [
      "dialogue",
      "ethics",
      "evidence"
    ],
    "kind": "imagined",
    "year": 2040
  }
];
