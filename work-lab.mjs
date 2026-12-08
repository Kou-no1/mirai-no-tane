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
  },
  {
    "id": "animal-observation",
    "job": "vet",
    "name": "獣医師の観察ノート",
    "easy": "どうぶつの ようすを しらべよう",
    "description": "架空の動物の記録を読み、確かめた事実とまだ分からないことを区別する。",
    "preview": "観察記録 → 事実と推測を分ける",
    "skills": "観察・記録・根拠の確認",
    "tasks": [
      "animal-basic",
      "animal-advanced"
    ]
  },
  {
    "id": "research-data",
    "job": "biologist",
    "name": "研究者のデータラボ",
    "easy": "じっけんの きろくを くらべよう",
    "description": "実験条件と観測値を比べ、何を根拠に考えられるかを見つける。",
    "preview": "条件をそろえる → 結果を比較",
    "skills": "条件制御・データ・仮説検証",
    "tasks": [
      "research-basic",
      "research-advanced"
    ]
  },
  {
    "id": "farm-plan",
    "job": "farmer",
    "name": "農家の畑づくりラボ",
    "easy": "はたけの けいかくを たてよう",
    "description": "架空の作物を畑の条件に合わせて選び、費用や種類を比べる。",
    "preview": "日当たり・費用・種類 → 畑の計画",
    "skills": "計画・資源配分・条件の比較",
    "tasks": [
      "farm-basic",
      "farm-advanced"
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
  },
  {
    "id": "animal-basic",
    "group": "animal-observation",
    "type": "observe",
    "level": "入門",
    "name": "犬の観察ノートを読み取る",
    "easy": "いぬの きろくを よもう",
    "intro": "架空の犬の観察記録です。書いてあることから確認できる事実、記録と違うこと、まだ分からないことを分けよう。病気や健康状態を判定する課題ではありません。",
    "table": {
      "headers": [
        "観察日",
        "食事の記録",
        "遊びの記録"
      ],
      "rows": [
        [
          "月曜日",
          "用意した分を食べた",
          "ボールで遊んだ"
        ],
        [
          "火曜日",
          "半分ほど残した",
          "ボールで遊んだ"
        ]
      ]
    },
    "phases": [
      {
        "label": "火曜日は食事を半分ほど残した。",
        "answer": "fact",
        "reason": "火曜日の食事欄にそう記録されています。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      },
      {
        "label": "月曜日はボールで遊ばなかった。",
        "answer": "conflict",
        "reason": "月曜日にもボールで遊んだ記録があります。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      },
      {
        "label": "火曜日に食事を残した理由が分かった。",
        "answer": "unknown",
        "reason": "理由は記録されていません。観察だけで原因は決められません。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      },
      {
        "label": "火曜日もボールで遊んだ。",
        "answer": "fact",
        "reason": "火曜日の遊びの欄に記録があります。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      }
    ],
    "question": "見たことと、まだ分からないことを分けて記録すると、何がよい？"
  },
  {
    "id": "animal-advanced",
    "group": "animal-observation",
    "type": "observe",
    "level": "発展",
    "name": "複数の観察記録を照合する",
    "easy": "ねこの きろくを くらべよう",
    "intro": "架空の猫の記録を時刻ごとに読み比べます。空欄は観察していないことを表し、変化がなかったという意味ではありません。診断や治療の方法は扱いません。",
    "table": {
      "headers": [
        "時刻",
        "居場所",
        "行動"
      ],
      "rows": [
        [
          "9時",
          "窓の近く",
          "横になっていた"
        ],
        [
          "12時",
          "棚の下",
          "観察していない"
        ],
        [
          "15時",
          "窓の近く",
          "毛づくろいをしていた"
        ]
      ]
    },
    "phases": [
      {
        "label": "9時と15時の居場所は同じだった。",
        "answer": "fact",
        "reason": "どちらも窓の近くと記録されています。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      },
      {
        "label": "12時に横になっていた。",
        "answer": "unknown",
        "reason": "12時の行動は観察していません。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      },
      {
        "label": "15時は棚の下にいた。",
        "answer": "conflict",
        "reason": "15時は窓の近くと記録されています。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      },
      {
        "label": "9時から15時までずっと同じ場所にいた。",
        "answer": "conflict",
        "reason": "12時は棚の下という記録があります。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      },
      {
        "label": "居場所を変えた理由が分かる。",
        "answer": "unknown",
        "reason": "移動の理由はこの記録からは分かりません。",
        "options": [
          {
            "id": "fact",
            "label": "記録で確認できる"
          },
          {
            "id": "unknown",
            "label": "記録だけでは分からない"
          },
          {
            "id": "conflict",
            "label": "記録と違う"
          }
        ]
      }
    ],
    "question": "観察していない時間や分からないことを、別の人にどう伝えたい？"
  },
  {
    "id": "research-basic",
    "group": "research-data",
    "type": "research",
    "level": "入門",
    "name": "実験条件をそろえて比べる",
    "easy": "じっけんの くらべかた",
    "intro": "架空の植物実験です。A〜Dは同じ種類・開始時の大きさ・観察日数の植物を表します。明るさの影響を考えるために、水の条件が同じ組を選ぼう。数値は練習用で、実際の植物の生育を示すものではありません。",
    "table": {
      "headers": [
        "記録",
        "明るさ",
        "水の条件",
        "高さの増加（cm）"
      ],
      "rows": [
        [
          "A",
          "明るい",
          "同じ量①",
          "4"
        ],
        [
          "B",
          "暗い",
          "同じ量①",
          "2"
        ],
        [
          "C",
          "明るい",
          "少ない量②",
          "1"
        ],
        [
          "D",
          "暗い",
          "少ない量②",
          "1"
        ]
      ]
    },
    "phases": [
      {
        "label": "水の条件①で、明るさだけが異なる組は？",
        "options": [
          {
            "id": "ab",
            "label": "A と B"
          },
          {
            "id": "ac",
            "label": "A と C"
          },
          {
            "id": "ad",
            "label": "A と D"
          }
        ],
        "answer": "ab",
        "reason": "AとBは水の条件①が同じで、明るさだけが異なります。"
      },
      {
        "label": "AとBの記録を比べると？",
        "options": [
          {
            "id": "a",
            "label": "Aの増加が2cm大きい"
          },
          {
            "id": "b",
            "label": "Bの増加が2cm大きい"
          },
          {
            "id": "same",
            "label": "同じ増加だった"
          }
        ],
        "answer": "a",
        "reason": "4−2＝2cmです。この二つの架空の記録についていえることです。"
      },
      {
        "label": "次に考えたいことは？",
        "options": [
          {
            "id": "repeat",
            "label": "同じ条件で繰り返し観察する"
          },
          {
            "id": "all",
            "label": "どんな植物も必ず同じと決める"
          },
          {
            "id": "ignore",
            "label": "違う条件の結果を区別しない"
          }
        ],
        "answer": "repeat",
        "reason": "結果の再現性や、条件による違いを確かめるためです。"
      }
    ],
    "question": "条件を一つだけ変えて比べると、何を考えやすくなる？"
  },
  {
    "id": "research-advanced",
    "group": "research-data",
    "type": "research",
    "level": "発展",
    "name": "繰り返した実験と未測定の記録",
    "easy": "いくつかの データを くらべよう",
    "intro": "架空の実験で、条件X・Yをそれぞれ3回観察しました。Yの3回目は未測定です。未測定を0とみなさず、測れた記録の範囲で考えよう。",
    "table": {
      "headers": [
        "回",
        "条件X（単位：点）",
        "条件Y（単位：点）"
      ],
      "rows": [
        [
          "1回目",
          "4",
          "3"
        ],
        [
          "2回目",
          "6",
          "5"
        ],
        [
          "3回目",
          "5",
          "未測定"
        ]
      ]
    },
    "phases": [
      {
        "label": "条件Xの測定値3つの平均は？",
        "options": [
          {
            "id": "four",
            "label": "4点"
          },
          {
            "id": "five",
            "label": "5点"
          },
          {
            "id": "six",
            "label": "6点"
          }
        ],
        "answer": "five",
        "reason": "(4＋6＋5)÷3＝5点です。"
      },
      {
        "label": "条件Yの測定済み2つの平均は？",
        "options": [
          {
            "id": "zero",
            "label": "(3＋5＋0)÷3"
          },
          {
            "id": "four",
            "label": "(3＋5)÷2＝4点"
          },
          {
            "id": "eight",
            "label": "3＋5＝8点"
          }
        ],
        "answer": "four",
        "reason": "未測定値は0ではありません。測定済み2件だけの平均は4点です。"
      },
      {
        "label": "今回のデータのまとめとして適切なのは？",
        "options": [
          {
            "id": "limited",
            "label": "測定済みの平均はXが5点、Yが4点。件数の違いに注意する"
          },
          {
            "id": "always",
            "label": "Xはどんな条件でも必ず高い"
          },
          {
            "id": "equal",
            "label": "未測定は平均に影響しないので考えなくてよい"
          }
        ],
        "answer": "limited",
        "reason": "観察したデータの範囲を明示し、未測定や条件の違いを考慮します。"
      },
      {
        "label": "結論を強めるための次の調査は？",
        "options": [
          {
            "id": "more",
            "label": "同じ測定条件で記録を追加し、結果のばらつきも確認する"
          },
          {
            "id": "delete",
            "label": "都合の悪い記録を除く"
          },
          {
            "id": "guess",
            "label": "未測定の値を推測で埋める"
          }
        ],
        "answer": "more",
        "reason": "追加の観察と記録の確認で、仮説を検討できます。"
      }
    ],
    "question": "AIや人がデータをまとめるとき、未測定の記録をどう扱うべき？"
  },
  {
    "id": "farm-basic",
    "group": "farm-plan",
    "type": "farm",
    "level": "入門",
    "name": "3つの畑に作物を選ぶ",
    "easy": "3つの はたけに えらぼう",
    "intro": "架空の作物と畑を使う計画ゲームです。各畑に一つの作物を選び、費用6ポイント以内、すべての畑に条件の合う作物、2種類以上を目指そう。実際の栽培条件・費用・収穫を示すものではありません。",
    "budget": 6,
    "minKinds": 2,
    "requiredCrop": "",
    "crops": [
      {
        "id": "leaf",
        "label": "ひなた菜",
        "cost": 2,
        "conditions": [
          "sun"
        ]
      },
      {
        "id": "bean",
        "label": "半日かげ豆",
        "cost": 2,
        "conditions": [
          "shade"
        ]
      },
      {
        "id": "flower",
        "label": "花の作物",
        "cost": 1,
        "conditions": [
          "sun",
          "shade"
        ]
      }
    ],
    "phases": [
      {
        "label": "畑 A：日当たりがよい",
        "condition": "sun",
        "options": [
          {
            "id": "leaf",
            "label": "ひなた菜",
            "cost": 2,
            "conditions": [
              "sun"
            ]
          },
          {
            "id": "bean",
            "label": "半日かげ豆",
            "cost": 2,
            "conditions": [
              "shade"
            ]
          },
          {
            "id": "flower",
            "label": "花の作物",
            "cost": 1,
            "conditions": [
              "sun",
              "shade"
            ]
          }
        ]
      },
      {
        "label": "畑 B：半日かげ",
        "condition": "shade",
        "options": [
          {
            "id": "leaf",
            "label": "ひなた菜",
            "cost": 2,
            "conditions": [
              "sun"
            ]
          },
          {
            "id": "bean",
            "label": "半日かげ豆",
            "cost": 2,
            "conditions": [
              "shade"
            ]
          },
          {
            "id": "flower",
            "label": "花の作物",
            "cost": 1,
            "conditions": [
              "sun",
              "shade"
            ]
          }
        ]
      },
      {
        "label": "畑 C：日当たりがよい",
        "condition": "sun",
        "options": [
          {
            "id": "leaf",
            "label": "ひなた菜",
            "cost": 2,
            "conditions": [
              "sun"
            ]
          },
          {
            "id": "bean",
            "label": "半日かげ豆",
            "cost": 2,
            "conditions": [
              "shade"
            ]
          },
          {
            "id": "flower",
            "label": "花の作物",
            "cost": 1,
            "conditions": [
              "sun",
              "shade"
            ]
          }
        ]
      }
    ],
    "question": "全部の畑に同じ作物を植える計画と、条件に合わせて選ぶ計画の違いは？"
  },
  {
    "id": "farm-advanced",
    "group": "farm-plan",
    "type": "farm",
    "level": "発展",
    "name": "費用と作物の多様さを考える",
    "easy": "いろいろな さくもつを えらぼう",
    "intro": "架空の4つの畑の計画です。各畑に条件の合う作物を選び、費用7ポイント以内、3種類以上、花の作物を1か所以上含めよう。このゲームの条件は学習用で、実際の農業の判断基準ではありません。",
    "budget": 7,
    "minKinds": 3,
    "requiredCrop": "flower",
    "crops": [
      {
        "id": "leaf",
        "label": "ひなた菜",
        "cost": 2,
        "conditions": [
          "sun"
        ]
      },
      {
        "id": "bean",
        "label": "半日かげ豆",
        "cost": 2,
        "conditions": [
          "shade"
        ]
      },
      {
        "id": "flower",
        "label": "花の作物",
        "cost": 1,
        "conditions": [
          "sun",
          "shade"
        ]
      },
      {
        "id": "fruit",
        "label": "みず実",
        "cost": 3,
        "conditions": [
          "wet"
        ]
      }
    ],
    "phases": [
      {
        "label": "畑 A：日当たりがよい",
        "condition": "sun",
        "options": [
          {
            "id": "leaf",
            "label": "ひなた菜",
            "cost": 2,
            "conditions": [
              "sun"
            ]
          },
          {
            "id": "bean",
            "label": "半日かげ豆",
            "cost": 2,
            "conditions": [
              "shade"
            ]
          },
          {
            "id": "flower",
            "label": "花の作物",
            "cost": 1,
            "conditions": [
              "sun",
              "shade"
            ]
          },
          {
            "id": "fruit",
            "label": "みず実",
            "cost": 3,
            "conditions": [
              "wet"
            ]
          }
        ]
      },
      {
        "label": "畑 B：半日かげ",
        "condition": "shade",
        "options": [
          {
            "id": "leaf",
            "label": "ひなた菜",
            "cost": 2,
            "conditions": [
              "sun"
            ]
          },
          {
            "id": "bean",
            "label": "半日かげ豆",
            "cost": 2,
            "conditions": [
              "shade"
            ]
          },
          {
            "id": "flower",
            "label": "花の作物",
            "cost": 1,
            "conditions": [
              "sun",
              "shade"
            ]
          },
          {
            "id": "fruit",
            "label": "みず実",
            "cost": 3,
            "conditions": [
              "wet"
            ]
          }
        ]
      },
      {
        "label": "畑 C：水分が多い",
        "condition": "wet",
        "options": [
          {
            "id": "leaf",
            "label": "ひなた菜",
            "cost": 2,
            "conditions": [
              "sun"
            ]
          },
          {
            "id": "bean",
            "label": "半日かげ豆",
            "cost": 2,
            "conditions": [
              "shade"
            ]
          },
          {
            "id": "flower",
            "label": "花の作物",
            "cost": 1,
            "conditions": [
              "sun",
              "shade"
            ]
          },
          {
            "id": "fruit",
            "label": "みず実",
            "cost": 3,
            "conditions": [
              "wet"
            ]
          }
        ]
      },
      {
        "label": "畑 D：日当たりがよい",
        "condition": "sun",
        "options": [
          {
            "id": "leaf",
            "label": "ひなた菜",
            "cost": 2,
            "conditions": [
              "sun"
            ]
          },
          {
            "id": "bean",
            "label": "半日かげ豆",
            "cost": 2,
            "conditions": [
              "shade"
            ]
          },
          {
            "id": "flower",
            "label": "花の作物",
            "cost": 1,
            "conditions": [
              "sun",
              "shade"
            ]
          },
          {
            "id": "fruit",
            "label": "みず実",
            "cost": 3,
            "conditions": [
              "wet"
            ]
          }
        ]
      }
    ],
    "question": "費用、畑の条件、作物の種類を同時に考えると、どんな工夫が必要？"
  }
];
export const WORK_LAB_GUIDE={"p12-near":"lesson-basic","p34-town":"route-basic","p34-work":"shelf-basic","p56-subjects":"lesson-advanced","p56-inquiry":"shelf-advanced","junior-plan":"route-advanced","p12-likes":"animal-basic","junior-compare":"animal-advanced","p56-create":"research-basic","senior-work":"research-advanced","p34-map":"farm-basic","senior-map":"farm-advanced"};
export const workTask=id=>WORK_TASKS.find(t=>t.id===id);
export const workGroup=id=>WORK_GROUPS.find(g=>g.id===id);
export const workGroupForJob=id=>WORK_GROUPS.find(g=>g.job===id);
export const LAB_NOTE_LIMIT=400;
export const LESSON_TAGS={hands:"実際に操作する",express:"自分の考えを表す",observe:"観察する",choice:"学び方・表し方を選ぶ"};
const text=(v,max)=>typeof v==="string"?v.slice(0,max):"";
function unique(a,allowed){return Array.isArray(a)?[...new Set(a.filter(v=>allowed.includes(v)))]:[];}
export function cleanLabDraft(t,raw){
 const selections=Array.isArray(t.phases)?t.phases.map((p,i)=>p.options.some(o=>o.id===raw?.selections?.[i])?raw.selections[i]:""):unique(raw?.selections,(t.type==="shelf"?t.items:t.stops).map(x=>x.id));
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
 if(t.type==="observe"||t.type==="research"){
  const ready=s.every(Boolean),checks=t.phases.map((phase,i)=>({label:phase.label,answer:phase.answer,selected:s[i],correct:s[i]===phase.answer,reason:phase.reason}));
  const correct=checks.filter(c=>c.correct).length;
  return {type:t.type,ready,met:ready&&correct===t.phases.length,correct,total:t.phases.length,checks};
 }
 if(t.type==="farm"){
  const plots=t.phases.map((p,i)=>{const crop=p.options.find(o=>o.id===s[i]);return {label:p.label,condition:p.condition,crop:crop?.id||"",name:crop?.label||"",cost:crop?.cost||0,match:!!crop&&crop.conditions.includes(p.condition)};});
  const ready=plots.every(p=>p.crop),cost=plots.reduce((n,p)=>n+p.cost,0),kinds=new Set(plots.map(p=>p.crop).filter(Boolean)).size,matched=plots.filter(p=>p.match).length,hasRequired=!t.requiredCrop||plots.some(p=>p.crop===t.requiredCrop),within=cost<=t.budget;
  return {type:t.type,ready,met:ready&&within&&matched===plots.length&&kinds>=t.minKinds&&hasRequired,cost,kinds,matched,total:plots.length,hasRequired,within,plots};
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
 if(action==="select"&&!t.phases){
  if(!(t.type==="shelf"?t.items:t.stops).some(o=>o.id===value)||p.selections.includes(value))return s;
  p.selections.push(value);
 }else if(action==="undo"&&!t.phases){if(!p.selections.length)return s;p.selections.pop();}
 else if(action==="choose"&&Array.isArray(t.phases)){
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
 }else if(t.type==="observe"||t.type==="research"){
  plan=t.phases.map((p,i)=>p.label+"："+p.options.find(x=>x.id===r.selections[i]).label).join("／");
  metric="教材の記録・根拠と一致 "+e.correct+" / "+e.total+"問";
 }else if(t.type==="farm"){
  plan=e.plots.map(p=>p.label+" → "+p.name+"（"+p.cost+"ポイント）").join("／");
  metric="費用 "+e.cost+" / "+t.budget+"ポイント、条件一致 "+e.matched+" / "+e.total+"区画、作物 "+e.kinds+"種類"+(t.requiredCrop?(e.hasRequired?"、花あり":"、花の作物なし"):"")+"／"+(e.met?"今回の条件を満たした":"条件を見直す");
 }else{
  plan=t.phases.map((p,i)=>{const o=p.options.find(x=>x.id===r.selections[i]);return p.label+"："+o.label+"（"+o.minutes+"分）";}).join(" → ");
  metric="活動時間 "+e.minutes+" / "+e.budget+"分／"+(e.met?"今回の学習条件を満たした":"時間・学び方の条件を見直す");
 }
 return {taskId:id,title:t.name,job:workGroup(t.group).job,plan,metric,reflection:r.reflection,date:r.date};
}
