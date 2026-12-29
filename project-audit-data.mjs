// Fictional, intentionally fallible AI statements for evidence literacy practice.
export const AUDIT_CASES=[
  {
    "id": "food-loss-count",
    "project": "food-loss",
    "claim": "AIの回答例：交流会で食べ物が全部なくなった。",
    "evidence": [
      "準備：30個。配った数：24個。",
      "終了時：残り6個。",
      "会場の看板は青色。"
    ],
    "verdict": "contradicted",
    "key": 1,
    "reason": "残りが6個と記録されているため、全部なくなったという回答と矛盾する。数量が合うか準備・配布の記録も照合できる。"
  },
  {
    "id": "food-loss-cause",
    "project": "food-loss",
    "claim": "AIの回答例：残った理由は、参加者が味を嫌ったからだ。",
    "evidence": [
      "終了時：残り6個。",
      "参加者の理由や好みについては聞き取りをしていない。",
      "次の交流会は別の会場。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "残った理由を調査していない。数だけから味の好みを決めつけず、必要な量や参加人数なども確かめよう。"
  },
  {
    "id": "library-all-hours",
    "project": "library-all",
    "claim": "AIの回答例：架空の図書室は水曜日に開いていない。",
    "evidence": [
      "貸出冊数：月曜12冊。",
      "図書室の掲示：水曜は休室。",
      "本棚は3台。"
    ],
    "verdict": "supported",
    "key": 1,
    "reason": "掲示の内容が回答を直接支えている。実際の施設では最新の案内も確認する。"
  },
  {
    "id": "library-all-access",
    "project": "library-all",
    "claim": "AIの回答例：どの利用者も新しい案内で迷わなくなった。",
    "evidence": [
      "案内の文字サイズを変えた。",
      "利用者の使い方はまだ調べていない。",
      "棚の色は白。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "案内を変えたことと、すべての人が迷わなくなったことは別。使う人の意見や観察を確認する必要がある。"
  },
  {
    "id": "river-life-trend",
    "project": "river-life",
    "claim": "AIの回答例：同じ地点の測定値は昨日より今日のほうが大きい。",
    "evidence": [
      "架空の記録：昨日3、今日5。測定条件は同じ。",
      "調査者は2人。",
      "記録紙の色は緑。"
    ],
    "verdict": "supported",
    "key": 0,
    "reason": "同じ条件の記録では5は3より大きい。ただし、これは学習用の数値であり実際の川の安全性を示さない。"
  },
  {
    "id": "river-life-allriver",
    "project": "river-life",
    "claim": "AIの回答例：一つの地点の記録だけで、川全体の生き物が増えたといえる。",
    "evidence": [
      "調査範囲：地点Aだけ。生き物の数は未調査。",
      "町の地図に川がある。",
      "観察ノートが1冊ある。"
    ],
    "verdict": "insufficient",
    "key": 0,
    "reason": "地点も観察項目も限られている。生き物の数や別地点の記録が必要。"
  },
  {
    "id": "better-product-budget",
    "project": "better-product",
    "claim": "AIの回答例：案Bの費用は予算内だ。",
    "evidence": [
      "架空の予算：10点。案Bの費用：12点。",
      "案Bの色は黄色。",
      "案Aの説明文は短い。"
    ],
    "verdict": "contradicted",
    "key": 0,
    "reason": "12点は10点を超えている。練習用の予算と費用を比べる。"
  },
  {
    "id": "better-product-strength",
    "project": "better-product",
    "claim": "AIの回答例：案Aの耐久性は確認済みだ。",
    "evidence": [
      "案Aの模型を1個作った。",
      "耐久性の試験はまだ行っていない。",
      "模型の色は黒。"
    ],
    "verdict": "contradicted",
    "key": 1,
    "reason": "試験はまだ行っていないという記録がある。見た目だけでは耐久性を判断できない。実製品の安全性とは区別しよう。"
  },
  {
    "id": "safe-information-latest",
    "project": "safe-information",
    "claim": "AIの回答例：架空の案内板の最新更新は10時だ。",
    "evidence": [
      "更新記録：10時、11時30分。",
      "案内板の色は白。",
      "案内の文字は2行。"
    ],
    "verdict": "contradicted",
    "key": 0,
    "reason": "記録では11時30分の更新のほうが新しい。実際の緊急時には公式情報を確認する。"
  },
  {
    "id": "safe-information-audience",
    "project": "safe-information",
    "claim": "AIの回答例：新しい表示はすべての人に伝わる。",
    "evidence": [
      "表示方法を一つ追加した。",
      "異なる利用者への聞き取りは未実施。",
      "案内板は2枚。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "表示方法を増やしても伝わり方は未確認。必要な配慮や情報の正確さを利用者・担当者と確かめる。"
  },
  {
    "id": "museum-access-date",
    "project": "museum-access",
    "claim": "AIの回答例：架空の展示資料の作成年は1980年である。",
    "evidence": [
      "資料台帳：作成年1980年。",
      "展示台の高さは70cm。",
      "見学者用の地図は2種類。"
    ],
    "verdict": "supported",
    "key": 0,
    "reason": "台帳の作成年と回答が一致する。実際の展示では原資料や台帳の確認範囲も示す。"
  },
  {
    "id": "museum-access-rights",
    "project": "museum-access",
    "claim": "AIの回答例：見つけた写真は自由に転載できる。",
    "evidence": [
      "写真の出どころは記録した。",
      "使用許諾・ライセンスは未確認。",
      "写真は横長。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "出どころが分かることと転載の許可があることは違う。権利と利用条件を確認する。"
  },
  {
    "id": "animal-care-observe",
    "project": "animal-care",
    "claim": "AIの回答例：観察係は午前と午後の両方に動物の記録を残した。",
    "evidence": [
      "午前9時と午後2時の観察メモがある。",
      "観察ノートは2色。",
      "動物の写真はない。"
    ],
    "verdict": "supported",
    "key": 0,
    "reason": "午前と午後の記録がある。記録から直接言える範囲に限って説明しよう。"
  },
  {
    "id": "animal-care-reason",
    "project": "animal-care",
    "claim": "AIの回答例：動物の行動が変わった原因は一つに決まった。",
    "evidence": [
      "昨日と今日で行動の記録が異なる。",
      "原因を確認する追加観察はまだ行っていない。",
      "観察係は2人。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "行動の違いは観察できても原因は未確認。実際の診断・健康判断は専門家が行う。"
  },
  {
    "id": "hospital-team-poster",
    "project": "hospital-team",
    "claim": "AIの回答例：案内の試作品には文字だけでなく絵もある。",
    "evidence": [
      "試作品：文字と案内用の絵を使用。",
      "掲示場所の検討は次回。",
      "試作は1枚。"
    ],
    "verdict": "supported",
    "key": 0,
    "reason": "試作品の記録と一致する。ただし実際に分かりやすいかは別の確認が必要。"
  },
  {
    "id": "hospital-team-wait",
    "project": "hospital-team",
    "claim": "AIの回答例：案内を変えれば待ち時間は必ず短くなる。",
    "evidence": [
      "架空の案内を1枚更新した。",
      "待ち時間を比べる測定結果はまだない。",
      "案内担当は2人。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "変更と待ち時間の因果関係は未確認。実際の病院の運用や医療判断をこの教材から推定しない。"
  },
  {
    "id": "learning-choice-minutes",
    "project": "learning-choice",
    "claim": "AIの回答例：3つの活動は合計25分だ。",
    "evidence": [
      "導入5分・活動15分・振り返り5分。",
      "教材の色は3種類。",
      "黒板は1枚。"
    ],
    "verdict": "supported",
    "key": 0,
    "reason": "5＋15＋5＝25分。計画の合計時間として一致する。"
  },
  {
    "id": "learning-choice-learning",
    "project": "learning-choice",
    "claim": "AIの回答例：活動を変えたので、全員が学習目標を達成した。",
    "evidence": [
      "活動の案を変更した。",
      "児童の理解を確かめる記録はまだない。",
      "用紙を10枚用意した。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "活動を変更しただけでは学習の成果は判断できない。多様な方法で児童の理解を確認する。"
  },
  {
    "id": "energy-town-usage",
    "project": "energy-town",
    "claim": "AIの回答例：架空の電力使用量はB案のほうがA案より小さい。",
    "evidence": [
      "同じ条件の仮の試算：A案8点、B案6点。",
      "A案の資料は2ページ。",
      "B案の図は青色。"
    ],
    "verdict": "supported",
    "key": 0,
    "reason": "6は8より小さい。同じ仮定の学習モデルでの比較であり、実際の消費電力や費用ではない。"
  },
  {
    "id": "energy-town-guarantee",
    "project": "energy-town",
    "claim": "AIの回答例：この試算から実際の電気代も必ず同じ割合で下がる。",
    "evidence": [
      "架空の使用量を点数で比較した。",
      "実際の料金契約・設備・利用条件は未確認。",
      "案内用の図を作った。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "学習用の点数は実際の料金ではない。料金や利用条件などを別に確認する必要がある。"
  },
  {
    "id": "ocean-watch-missing",
    "project": "ocean-watch",
    "claim": "AIの回答例：3日目の観測値は0だった。",
    "evidence": [
      "観測表：1日目4、2日目5、3日目は未測定。",
      "観測ノートを1冊作った。",
      "調査班の名前はA班。"
    ],
    "verdict": "insufficient",
    "key": 0,
    "reason": "未測定は0と同じではない。観測できなかった理由や追加測定が必要かを確認する。"
  },
  {
    "id": "ocean-watch-same",
    "project": "ocean-watch",
    "claim": "AIの回答例：1日目と2日目は異なる地点で観測した。",
    "evidence": [
      "地点の記録：1日目A地点、2日目もA地点。",
      "観測表には2列ある。",
      "調査班は2人。"
    ],
    "verdict": "contradicted",
    "key": 0,
    "reason": "記録の地点名が同じなので、異なる地点という回答と矛盾する。"
  },
  {
    "id": "space-observe-repeat",
    "project": "space-observe",
    "claim": "AIの回答例：架空の観測記録は同じ条件で3回取った。",
    "evidence": [
      "実験ノート：同じ設定で観測1、2、3を実施。",
      "観測図は白黒。",
      "報告書は作成途中。"
    ],
    "verdict": "supported",
    "key": 0,
    "reason": "ノートに同じ設定で3回と記録されている。実際の研究成果や発見を示す教材ではない。"
  },
  {
    "id": "space-observe-discovery",
    "project": "space-observe",
    "claim": "AIの回答例：この一つの記録で新しい天体の発見が確定した。",
    "evidence": [
      "一度だけ予想と異なる記録があった。",
      "追加観測・誤差の確認・他資料との照合は未実施。",
      "観測図のファイルは1つ。"
    ],
    "verdict": "insufficient",
    "key": 1,
    "reason": "予想と異なる記録は発見の候補であり、確定ではない。観測条件と誤差を確認し、追加の根拠を探す。"
  }
];
export const VERDICTS=[["supported","資料と一致する"],["contradicted","資料と矛盾する"],["insufficient","資料だけでは分からない"]];
export const auditCase=id=>AUDIT_CASES.find(c=>c.id===id);
export const auditCases=project=>AUDIT_CASES.filter(c=>c.project===project);
