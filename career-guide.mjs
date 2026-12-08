import {WORK_LAB_GUIDE,cleanLabResult,savedWorkResult} from "./work-lab.mjs";
// Developmental recommendations, not official grade-specific curriculum assignments.
export const CAREER_GUIDE=[
  {
    "id": "p12",
    "label": "小1・2",
    "title": "みぢかな しごとを みつける",
    "description": "だれが なにを しているか、すきなことから さがそう。",
    "alignmentStatus": "recommended",
    "courses": [
      {
        "id": "p12-near",
        "title": "がっこうの しごとを さがす",
        "description": "がっこうで はたらく ひとと、たすけている ひとを みつける。",
        "route": "place/school",
        "job": "teacher",
        "goal": "しごとを ひとつ みつける"
      },
      {
        "id": "p12-likes",
        "title": "すきなことから しごとを みつける",
        "description": "つくる・しらべる・ひとを たすける などから えらぶ。",
        "route": "interests",
        "job": "baker",
        "goal": "きになる しごとを えらぶ"
      },
      {
        "id": "p12-tools",
        "title": "しごとの どうぐを みる",
        "description": "パンやさんの どうぐを みて、なにに つかうか かんがえる。",
        "route": "job-deep/baker",
        "job": "baker",
        "goal": "どうぐの つかいみちを ひとつ いう"
      },
      {
        "id": "p12-share",
        "title": "じぶんの みらいマップを つくる",
        "description": "きになる しごとを えらび、だれを たすけるか かんがえる。",
        "route": "career-map",
        "job": "vet",
        "goal": "きになる しごとを きろくする"
      }
    ]
  },
  {
    "id": "p34",
    "label": "小3・4",
    "title": "まちと しごとの つながり",
    "description": "まちで はたらく ひとの くふうと、しごとの つながりを みつけよう。",
    "alignmentStatus": "recommended",
    "courses": [
      {
        "id": "p34-town",
        "title": "まちの しごとを たんけん",
        "description": "しょうてんがいに ある しごとを しらべる。",
        "route": "place/market",
        "job": "baker",
        "goal": "まちを ささえる しごとを みつける"
      },
      {
        "id": "p34-work",
        "title": "しごとの 一日を みる",
        "description": "しごとの ながれ、どうぐ、くふうを くらべる。",
        "route": "job-deep",
        "job": "teacher",
        "goal": "しごとの くふうを ひとつ いう"
      },
      {
        "id": "p34-team",
        "title": "まちを ささえる チームを つくる",
        "description": "いろいろな しごとの ひとが どう きょうりょくするか かんがえる。",
        "route": "future-meeting/disaster",
        "job": "architect",
        "goal": "チームで ひつような しごとを えらぶ"
      },
      {
        "id": "p34-map",
        "title": "しごとの つながりを かく",
        "description": "しごとを つないで、どんな ときに きょうりょくするか かんがえる。",
        "route": "career-map",
        "job": "vet",
        "goal": "ふたつの しごとの つながりを かく"
      }
    ]
  },
  {
    "id": "p56",
    "label": "小5・6",
    "title": "仕事を調べ、未来を考える",
    "description": "学校の学び、職業、AI時代の社会をつなげて考えよう。",
    "alignmentStatus": "recommended",
    "courses": [
      {
        "id": "p56-subjects",
        "title": "学びと仕事をつなげる",
        "description": "算数・理科・国語などで学ぶことが、仕事にどう生きるか調べる。",
        "route": "study",
        "job": "architect",
        "goal": "教科と仕事の関係を一つ説明する"
      },
      {
        "id": "p56-inquiry",
        "title": "職業を調べて記録する",
        "description": "仕事の流れや道具を観察し、探究の問いを見つける。",
        "route": "job-deep",
        "job": "teacher",
        "goal": "調べたことを研究ノートに残す"
      },
      {
        "id": "p56-ai",
        "title": "AIと人の仕事を分けて考える",
        "description": "社会課題を選び、必要な職業と役割を話し合う。",
        "route": "future-meetings",
        "job": "vet",
        "goal": "役割分担と確認すべきことを説明する"
      },
      {
        "id": "p56-create",
        "title": "2040年の仕事を発明する",
        "description": "社会課題、仕事内容、道具、安全への配慮を考え、創作図鑑を作る。",
        "route": "future-studio",
        "job": "baker",
        "goal": "自分の未来職業を設計する"
      }
    ]
  },
  {
    "id": "junior",
    "label": "中学生",
    "title": "自分の興味と社会を探究する",
    "description": "職場体験や進路選択に向け、仕事の役割や学びの可能性を調べよう。",
    "alignmentStatus": "recommended",
    "courses": [
      {
        "id": "junior-self",
        "title": "自分の興味を振り返る",
        "description": "好きな活動や大切にしたいことを整理して、職業を広く探す。",
        "route": "compass",
        "job": "teacher",
        "goal": "興味や価値観を言葉にする"
      },
      {
        "id": "junior-compare",
        "title": "仕事を比べて調べる",
        "description": "複数の職業の仕事内容・必要な力・社会との関係を調べる。",
        "route": "library",
        "job": "vet",
        "goal": "比較したい職業を選ぶ"
      },
      {
        "id": "junior-change",
        "title": "AIで変わる仕事を考える",
        "description": "AIによる支援、人が担う判断、根拠や安全の条件を比べる。",
        "route": "future-series/evolve",
        "job": "architect",
        "goal": "仕事の作業と責任を説明する"
      },
      {
        "id": "junior-plan",
        "title": "進路と次の学びを調べる",
        "description": "仕事につながる学問や進路を比較し、学びたいことを考える。",
        "route": "path",
        "job": "baker",
        "goal": "次に調べたい進路・学びを整理する"
      }
    ]
  },
  {
    "id": "senior",
    "label": "高校生",
    "title": "根拠から学びと進路を設計する",
    "description": "職業・学問・技術・生活を結びつけ、複数の選択肢を比較しよう。",
    "alignmentStatus": "recommended",
    "courses": [
      {
        "id": "senior-fields",
        "title": "学問と進路の選択肢を調べる",
        "description": "関心のある課題や職業につながる分野と進路を比較する。",
        "route": "path",
        "job": "architect",
        "goal": "次に確かめたい学問・進路を見つける"
      },
      {
        "id": "senior-work",
        "title": "AI社会の職業を検討する",
        "description": "AIが支援できる作業と、人が判断する仕事、資料の限界を考察する。",
        "route": "future",
        "job": "vet",
        "goal": "根拠と未確認点を整理する"
      },
      {
        "id": "senior-life",
        "title": "働くことと生活を考える",
        "description": "進学資金・働き方・生活設計などの教材で選択肢を調べる。",
        "route": "life",
        "job": "baker",
        "goal": "生活と進路を考える問いを残す"
      },
      {
        "id": "senior-map",
        "title": "自分の未来マップにまとめる",
        "description": "興味のある仕事と協力関係、次の学びをまとめて発表する。",
        "route": "career-map",
        "job": "teacher",
        "goal": "学びの計画を記録し、振り返る"
      }
    ]
  }
];
export const guideStage=id=>CAREER_GUIDE.find(g=>g.id===id);
export const guideCourse=id=>CAREER_GUIDE.flatMap(g=>g.courses.map(c=>({...c,stage:g.id}))).find(c=>c.id===id);
export function cleanCareerGuide(raw){
 const stages={};
 for(const g of CAREER_GUIDE){
  const p=raw?.stages?.[g.id],ids=new Set(g.courses.map(c=>c.id));
  if(!p||typeof p!=="object")continue;
  const last=ids.has(p.last)?p.last:"";
  const done=Array.isArray(p.done)?[...new Set(p.done.filter(id=>ids.has(id)))]:[];
  if(last||done.length)stages[g.id]={last,done};
 }
 const reflections={};
 for(const g of CAREER_GUIDE)for(const c of g.courses){
  const source=raw?.reflections?.[c.id];
  if(!source||typeof source!=="object")continue;
  const record={};
  for(const key of ["learned","evidence","next"]){const v=typeof source[key]==="string"?source[key].slice(0,REFLECTION_LIMIT):"";if(v.trim())record[key]=v;}
  if(Object.keys(record).length)reflections[c.id]=record;
 }
 const workEvidence={};
 for(const [id,taskId] of Object.entries(WORK_LAB_GUIDE)){
  const record=raw?.workEvidence?.[id];if(record?.taskId!==taskId)continue;
  const result=cleanLabResult(taskId,record);if(result)workEvidence[id]={taskId,...result};
 }
 return {stages,...(Object.keys(reflections).length?{reflections}:{}),...(Object.keys(workEvidence).length?{workEvidence}:{})};
}
export function guideProgress(s,stage){return cleanCareerGuide(s).stages[stage]||{last:"",done:[]};}
export function startGuide(s,id){
 const c=guideCourse(id);if(!c)return s;
 const p=guideProgress(s,c.stage);
 return cleanCareerGuide({...s,stages:{...s.stages,[c.stage]:{...p,last:c.id}}});
}
export function toggleGuideDone(s,id){
 const c=guideCourse(id);if(!c)return s;
 const p=guideProgress(s,c.stage),done=p.done.includes(id)?p.done.filter(x=>x!==id):[...p.done,id];
 return cleanCareerGuide({...s,stages:{...s.stages,[c.stage]:{...p,done}}});
}
export function nextGuideCourse(s,stage){
 const g=guideStage(stage);if(!g)return null;
 const p=guideProgress(s,stage);
 return g.courses.find(c=>!p.done.includes(c.id))||null;
}

export const REFLECTION_LIMIT=400;
export const GUIDE_PROMPTS={
  "p12-near": {
    "task": "がっこうで はたらく ひとの しごとを ひとつ みつけよう。",
    "learned": "だれが、どんな ことを していた？",
    "evidence": "だれが たすかるかな？",
    "next": "ほかに どんな しごとを みたい？",
    "routes": [
      "place",
      "job",
      "job-deep",
      "job-tools",
      "job-tool",
      "job-visual",
      "job-deep-visual"
    ]
  },
  "p12-likes": {
    "task": "すきな ことを えらんで、でてきた しごとを みてみよう。",
    "learned": "どんな しごとが きになった？",
    "evidence": "どんな ところが すき？",
    "next": "つぎに しりたい ことは？",
    "routes": [
      "interests",
      "library",
      "job",
      "job-deep",
      "job-tools",
      "job-tool",
      "job-visual",
      "job-deep-visual",
      "compare"
    ]
  },
  "p12-tools": {
    "task": "パンやさんの どうぐを ひとつ みつけよう。",
    "learned": "なんという どうぐを みつけた？",
    "evidence": "なにを する ときに つかう？",
    "next": "ほかに みたい どうぐは？",
    "routes": [
      "job-deep",
      "job-tools",
      "job-tool",
      "job",
      "job-visual",
      "job-deep-visual"
    ]
  },
  "p12-share": {
    "task": "きになる しごとを マップに いれてみよう。",
    "learned": "マップに いれた しごとは？",
    "evidence": "その しごとの どこが きになった？",
    "next": "どんなことを まなびたい？",
    "routes": [
      "career-map",
      "library",
      "job",
      "interests"
    ]
  },
  "p34-town": {
    "task": "商店街のしごとを調べて、まちのくらしとのつながりを考えよう。",
    "learned": "どんなしごとを見つけた？",
    "evidence": "まちの人のくらしをどう支えている？",
    "next": "自分のまちでたしかめたいことは？",
    "routes": [
      "place",
      "job",
      "job-deep",
      "job-tools",
      "job-tool",
      "job-visual",
      "job-deep-visual"
    ]
  },
  "p34-work": {
    "task": "職場探検で二つの仕事の流れや道具をくらべよう。",
    "learned": "どの仕事のどんなくふうに気づいた？",
    "evidence": "道具や作業を比べて、何が分かった？",
    "next": "次にくらべてみたい仕事は？",
    "routes": [
      "job-deep",
      "job-tools",
      "job-tool",
      "job",
      "job-visual",
      "job-deep-visual",
      "note"
    ]
  },
  "p34-team": {
    "task": "防災の仕事会議で三つの役割を考えよう。",
    "learned": "どの仕事をチームに選んだ？",
    "evidence": "選んだ理由と、必要なきょうりょくは？",
    "next": "もっと力を借りたい仕事は？",
    "routes": [
      "future-meeting",
      "future-meetings",
      "future-meeting-result",
      "future-meeting-records",
      "job",
      "job-deep"
    ]
  },
  "p34-map": {
    "task": "未来マップで二つ以上の仕事をつないでみよう。",
    "learned": "どの仕事をつないだ？",
    "evidence": "どんな場面で協力できると思う？",
    "next": "次に調べたい仕事や教科は？",
    "routes": [
      "career-map",
      "library",
      "job",
      "interests",
      "study"
    ]
  },
  "p56-subjects": {
    "task": "一つの教科を選び、その学びを使う職業を調べよう。",
    "learned": "どの教科と職業を調べた？",
    "evidence": "授業で学んだことは仕事のどんな場面で役立つ？",
    "next": "次に深めたい学習は？",
    "routes": [
      "study",
      "job",
      "job-deep",
      "job-tools",
      "job-tool",
      "note"
    ]
  },
  "p56-inquiry": {
    "task": "職場探検から一つ選び、道具や仕事の流れを調べて研究ノートに記録しよう。",
    "learned": "調べた職業と発見したことは？",
    "evidence": "どの資料や作業場面を根拠に考えた？",
    "next": "まだ分からないことや調べたいことは？",
    "routes": [
      "job-deep",
      "job-tools",
      "job-tool",
      "job",
      "job-visual",
      "job-deep-visual",
      "note",
      "research"
    ]
  },
  "p56-ai": {
    "task": "仕事会議でチームを作り、AIの支援と人が確認することを考えよう。",
    "learned": "どの社会課題と役割分担を考えた？",
    "evidence": "AIに任せきりにしない理由・確認方法は？",
    "next": "別の場面で考えてみたいことは？",
    "routes": [
      "future-meetings",
      "future-meeting",
      "future-meeting-result",
      "future-meeting-records",
      "job",
      "job-deep",
      "future-job"
    ]
  },
  "p56-create": {
    "task": "未来職業クリエイターで、誰かの困りごとを解決する職業を発明しよう。",
    "learned": "発明した仕事と解決したい困りごとは？",
    "evidence": "どんな工夫や安全への配慮をした？",
    "next": "今から学べることや作品の改善点は？",
    "routes": [
      "future-studio",
      "future-studio-edit",
      "future-studio-view",
      "job",
      "library",
      "future-series",
      "future-imagined"
    ]
  },
  "junior-self": {
    "task": "未来コンパスで興味を振り返り、候補を一つに限定せず複数の職業を見てみよう。",
    "learned": "興味や大切にしたいことは何だった？",
    "evidence": "候補の仕事を調べて考えが変わったところは？",
    "next": "今後試したい活動や調査は？",
    "routes": [
      "compass",
      "library",
      "job",
      "job-deep",
      "interests",
      "compare"
    ]
  },
  "junior-compare": {
    "task": "図鑑で二つ以上の職業を選び、比較するボタンで仕事の違いを調べよう。",
    "learned": "比較した職業と共通点・違いは？",
    "evidence": "どの仕事内容や必要な力が判断の根拠になった？",
    "next": "職場体験や資料で確かめたいことは？",
    "routes": [
      "library",
      "job",
      "job-deep",
      "job-tools",
      "job-tool",
      "compare",
      "note"
    ]
  },
  "junior-change": {
    "task": "AIとともに進化する仕事を二つ読み、作業ごとの支援と責任を比べよう。",
    "learned": "調べた仕事とAIで変わりそうな作業は？",
    "evidence": "人が確認・判断することと根拠の限界は？",
    "next": "条件が変わった場合に調べたいことは？",
    "routes": [
      "future-series",
      "future-job",
      "future-sources",
      "future",
      "job",
      "job-deep"
    ]
  },
  "junior-plan": {
    "task": "進路の地図で関心のある学問や仕事への経路を複数調べよう。",
    "learned": "どの学問・進路の可能性を見つけた？",
    "evidence": "どんな情報を比較し、何が未確認だった？",
    "next": "次に調べたい学校・学び・体験は？",
    "routes": [
      "path",
      "path-fields",
      "path-field",
      "path-routes",
      "path-plan",
      "path-compare",
      "path-sources",
      "job",
      "life-qualifications",
      "life-qualification"
    ]
  },
  "senior-fields": {
    "task": "進路の地図で学問・進学・仕事の複数の選択肢を検討しよう。",
    "learned": "調べた学問・進路と関心のつながりは？",
    "evidence": "情報源、条件、確認が必要な点は何か？",
    "next": "次の調査や体験の計画は？",
    "routes": [
      "path",
      "path-fields",
      "path-field",
      "path-routes",
      "path-plan",
      "path-compare",
      "path-sources",
      "job",
      "life-qualifications",
      "life-qualification"
    ]
  },
  "senior-work": {
    "task": "未来の仕事図鑑からAI社会の二つの職業を調べ、技術的可能性と実際の導入を区別しよう。",
    "learned": "検討した職業と作業の変化は？",
    "evidence": "根拠、責任、リスク、未確認点は？",
    "next": "どんな情報で仮説を検証したい？",
    "routes": [
      "future",
      "future-series",
      "future-job",
      "future-imagined",
      "future-skills",
      "future-sources",
      "future-meeting",
      "future-meetings",
      "future-meeting-result",
      "job"
    ]
  },
  "senior-life": {
    "task": "生活設計の教材から一つ選び、複数の条件や制度を確認しよう。",
    "learned": "取り上げた生活・働き方の課題は？",
    "evidence": "比較した条件と、公式資料で確認すべきことは？",
    "next": "進路や生活のために次に調べたいことは？",
    "routes": [
      "life",
      "life-qualifications",
      "life-qualification",
      "life-monthly",
      "life-study",
      "life-history",
      "life-rights",
      "life-right",
      "life-sources",
      "path"
    ]
  },
  "senior-map": {
    "task": "未来マップで仕事同士の関係と学びの計画をまとめ、発表用マップを確認しよう。",
    "learned": "選んだ職業と社会でのつながりは？",
    "evidence": "つながりを考えた根拠や別の可能性は？",
    "next": "これからの調査・学習計画は？",
    "routes": [
      "career-map",
      "library",
      "job",
      "study",
      "interests"
    ]
  }
};
export function guideReflection(s,id){const r=cleanCareerGuide(s).reflections?.[id]||{};return {learned:r.learned||"",evidence:r.evidence||"",next:r.next||""};}
export function updateGuideReflection(s,id,key,value){
 if(!guideCourse(id)||!["learned","evidence","next"].includes(key)||typeof value!=="string")return s;
 const r={...guideReflection(s,id),[key]:value.slice(0,REFLECTION_LIMIT)};
 return cleanCareerGuide({...s,reflections:{...s.reflections,[id]:r}});
}
export function completeGuide(s,id){
 const c=guideCourse(id);if(!c)return s;
 const p=guideProgress(s,c.stage);
 if(p.done.includes(id))return s;
 return toggleGuideDone(s,id);
}
export function guidePortfolio(s,stage){
 const g=guideStage(stage);if(!g)return null;
 const p=guideProgress(s,g.id);
 const courses=g.courses.map(c=>{const reflection=guideReflection(s,c.id);return {...c,done:p.done.includes(c.id),reflection,workEvidence:guideWorkEvidence(s,c.id),hasReflection:Object.values(reflection).some(v=>v.trim())};});
 return {stage:g.id,label:g.label,courses,done:courses.filter(c=>c.done).length,written:courses.filter(c=>c.hasReflection).length,attached:courses.filter(c=>c.workEvidence).length};
}
export function guideReturnAllowed(id,route){
 const prompt=GUIDE_PROMPTS[id];
 if(!guideCourse(id)||typeof route!=="string")return false;
 if(route.startsWith("work-task/"))return WORK_LAB_GUIDE[id]===route.split("/")[1];
 return !!prompt?.routes.includes(route.split("/")[0]);
}

export function guideWorkEvidence(s,id){
 const taskId=WORK_LAB_GUIDE[id],record=s?.workEvidence?.[id];if(typeof taskId!=="string"||record?.taskId!==taskId)return null;
 const result=cleanLabResult(taskId,record);return result?{taskId,...result}:null;
}
export function attachGuideWork(s,id,workLab){
 const taskId=WORK_LAB_GUIDE[id];if(!guideCourse(id)||typeof taskId!=="string")return s;
 const result=savedWorkResult(workLab,taskId);if(!result)return s;
 const record={taskId,...result};
 if(JSON.stringify(guideWorkEvidence(s,id))===JSON.stringify(record))return s;
 return cleanCareerGuide({...s,workEvidence:{...s.workEvidence,[id]:record}});
}
export function removeGuideWork(s,id){
 if(!guideWorkEvidence(s,id))return s;
 const evidence={...s.workEvidence};delete evidence[id];return cleanCareerGuide({...s,workEvidence:evidence});
}
