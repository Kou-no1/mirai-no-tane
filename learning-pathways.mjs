import {guideStage,guideCourse,guidePortfolio} from "./career-guide.mjs";
import {sourceStatus,sourceByRoute,tourById,tourProgress} from "./career-tour.mjs";
import {projectById,projectSaved} from "./town-projects.mjs";
export const LEARNING_PATHWAYS=[
  {
    "id": "p12",
    "title": "みぢかな しごとを みつけよう",
    "summary": "見つける・やってみる・話す",
    "options": [
      {
        "id": "school",
        "name": "がっこうの せんせい",
        "job": "teacher",
        "steps": [
          [
            "みる",
            "place/school",
            3,
            "がっこうで はたらく ひとを みつける。"
          ],
          [
            "やってみる",
            "work-task/lesson-basic",
            7,
            "おとなと いっしょに、じゅぎょうの じかんを えらぶ。"
          ],
          [
            "はなす",
            "career-reflect/p12-near",
            5,
            "せんせいが だれを たすけているか はなそう。"
          ]
        ],
        "question": "がっこうで だれが、なにを してくれたかな？"
      },
      {
        "id": "food",
        "name": "パンやさんの しごと",
        "job": "baker",
        "steps": [
          [
            "みる",
            "job-deep/baker",
            3,
            "パンを つくる どうぐや しごとの ようすを みる。"
          ],
          [
            "やってみる",
            "game/packing",
            7,
            "パンを ちょうどの かずに いれてみる。"
          ],
          [
            "はなす",
            "career-reflect/p12-tools",
            5,
            "パンを つくる ひとに きいてみたい ことを はなそう。"
          ]
        ],
        "question": "パンを とどけるために、どんな くふうが いるかな？"
      }
    ]
  },
  {
    "id": "p34",
    "title": "まちの しごとを つなげよう",
    "summary": "体験・比較・仕事の関係",
    "options": [
      {
        "id": "food",
        "name": "食べ物がとどくまで",
        "job": "baker",
        "steps": [
          [
            "しらべる",
            "career-tour/food",
            5,
            "農家・パン職人・配達員の役割を見てみよう。"
          ],
          [
            "ためす",
            "work-task/route-basic",
            10,
            "とどける順番を変え、きょりをくらべる。"
          ],
          [
            "ふりかえる",
            "career-reflect/p34-town",
            5,
            "店や家にとどくまで、どんなじょうほうが必要か話す。"
          ]
        ],
        "question": "つくる人ととどける人が、何を伝え合うといい？"
      },
      {
        "id": "library",
        "name": "本をさがしやすい図書室",
        "job": "teacher",
        "steps": [
          [
            "しらべる",
            "place/library",
            5,
            "図書室を支える仕事を見てみる。"
          ],
          [
            "ためす",
            "work-task/shelf-basic",
            10,
            "本を番号順にならべて、さがしやすさを考える。"
          ],
          [
            "ふりかえる",
            "career-reflect/p34-work",
            5,
            "ならべ方のきまりが、だれの役に立つか考える。"
          ]
        ],
        "question": "同じきまりで本をならべると、どんなよさがある？"
      }
    ]
  },
  {
    "id": "p56",
    "title": "仕事を体験し、協力する方法を考えよう",
    "summary": "探究・条件変更・改善",
    "options": [
      {
        "id": "food",
        "name": "食の交流会を計画する",
        "job": "baker",
        "steps": [
          [
            "役割を調べる",
            "career-tour/food",
            5,
            "食材・商品・配達の仕事の関係を確認する。"
          ],
          [
            "計画する",
            "town-project/food-fair",
            20,
            "初案と条件変更後の案を考え、情報共有を確かめる。"
          ],
          [
            "振り返る",
            "town-project-report/food-fair",
            5,
            "保存した計画の違いと、変えた理由を説明する。"
          ]
        ],
        "question": "条件が変わったとき、誰と相談して計画を変えた？"
      },
      {
        "id": "learning",
        "name": "みんなが使える学びの広場",
        "job": "teacher",
        "steps": [
          [
            "役割を調べる",
            "career-tour/learning",
            5,
            "会場・資料・学習活動の関係を確認する。"
          ],
          [
            "計画する",
            "town-project/learning-plaza",
            20,
            "学ぶ人の希望に応じた初案・改善案を考える。"
          ],
          [
            "振り返る",
            "town-project-report/learning-plaza",
            5,
            "変えた案と、相手の立場を考えた理由をまとめる。"
          ]
        ],
        "question": "学びやすさが異なる人のため、どんな選択肢を用意した？"
      }
    ]
  },
  {
    "id": "junior",
    "title": "仕事の判断と根拠を比べよう",
    "summary": "観察・根拠・社会との関係",
    "options": [
      {
        "id": "nature",
        "name": "自然の観察から展示へ",
        "job": "vet",
        "steps": [
          [
            "観察を読む",
            "work-task/animal-advanced",
            8,
            "記録で確かめられることと、未確認の点を区別する。"
          ],
          [
            "協力して計画する",
            "town-project/nature-exhibit",
            20,
            "観察・研究・地域の取組・展示を結びつけ、条件の違いを比べる。"
          ],
          [
            "根拠を説明する",
            "town-project-report/nature-exhibit",
            7,
            "保存した案を見ながら、追加で確かめたい情報を説明する。"
          ]
        ],
        "question": "記録だけでは分からないことを、他の職業にどう伝える？"
      },
      {
        "id": "learning",
        "name": "相手の視点で学びの場を設計",
        "job": "architect",
        "steps": [
          [
            "設計を体験する",
            "simulation/architecture",
            10,
            "利用者が資料に届くよう架空の配置を考える。"
          ],
          [
            "協力して計画する",
            "town-project/learning-plaza",
            20,
            "会場・資料・活動・案内の情報共有を確認する。"
          ],
          [
            "根拠を説明する",
            "town-project-report/learning-plaza",
            5,
            "使いやすさと条件のバランスを考えて説明する。"
          ]
        ],
        "question": "同じ目的でも、利用する人によって必要な工夫はどう変わる？"
      }
    ]
  },
  {
    "id": "senior",
    "title": "社会課題を複数の視点で検討しよう",
    "summary": "資源配分・根拠の限界・進路",
    "options": [
      {
        "id": "nature",
        "name": "観測データを使って社会の計画を考える",
        "job": "vet",
        "steps": [
          [
            "データを比較する",
            "work-task/research-advanced",
            10,
            "欠測と平均値の扱い、結論の限界を確認する。"
          ],
          [
            "計画を比較する",
            "town-project/nature-exhibit",
            20,
            "予算・情報共有・複数の対策案を検討する。"
          ],
          [
            "次の学びにつなげる",
            "career-reflect/senior-work",
            10,
            "この課題に関わる学問や仕事、追加調査の問いを記録する。"
          ]
        ],
        "question": "どんなデータや専門性があれば、計画の根拠をさらに強められる？"
      },
      {
        "id": "food",
        "name": "供給・需要・利用者をつなぐ",
        "job": "baker",
        "steps": [
          [
            "モデルを比較する",
            "simulation/shop",
            10,
            "架空の仕入れ・需要・収支の関係を比べる。"
          ],
          [
            "計画を比較する",
            "town-project/food-fair",
            20,
            "4職業の案を組み合わせ、条件変更の影響を考える。"
          ],
          [
            "次の学びにつなげる",
            "career-reflect/senior-life",
            10,
            "モデルの限界、現実に確認する資料や学びを記録する。"
          ]
        ],
        "question": "費用・利用者の希望・関係する職業を、どのように両立させたい？"
      }
    ]
  }
];
export const pathwayStage=id=>LEARNING_PATHWAYS.find(p=>p.id===id)||null;
export function pathwayActivity(state,route){
 const [kind,id]=route.split("/");
 if(sourceByRoute(route))return sourceStatus(state,route).done?"体験記録あり":"これから";
 if(kind==="career-tour"&&tourById(id)){const p=tourProgress(state,id);return "体験 "+p.done+" / "+p.total+"件";}
 if((kind==="town-project"||kind==="town-project-report")&&projectById(id)){
  const a=!!projectSaved(state?.townProjects,id,"initial"),b=!!projectSaved(state?.townProjects,id,"revised");
  return b?"改善案の記録あり":a?"初案の記録あり":"計画の記録なし";
 }
 if(kind==="career-reflect"&&guideCourse(id)){
  const g=guideCourse(id),c=guidePortfolio(state?.careerGuide,g.stage)?.courses.find(c=>c.id===id);
  return c?.hasReflection?"記述あり":c?.done?"振り返り済み":"これから";
 }
 if(kind==="place")return state?.adventure?.visited?.includes(id)?"訪問済み":"自由に調べる";
 return "自由に調べる";
}
export function pathwayOverview(state,id){
 const g=pathwayStage(id);if(!g)return null;
 return {...g,label:guideStage(id).label,options:g.options.map(o=>({...o,minutes:o.steps.reduce((n,s)=>n+s[2],0),activities:o.steps.map(([name,route,minutes,task])=>({name,route,minutes,task,status:pathwayActivity(state,route)}))}))};
}
