import {LEARNING_PATHWAYS,pathwayOverview} from "./learning-pathways.mjs";
import {TOWN_CLASSROOM_KITS} from "./town-classroom.mjs";
import {projectById} from "./town-projects.mjs";
export function createLearningPathwaysUI({main,esc,page,getState,getJob,art,missing}){
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const note="発達段階を目安にした学び方の提案です。正式な教科単元の配当ではありません。時間は目安で、全部終える必要はなく、順番を変えたり何日かに分けたりできます。";
 const current=()=>getState().stage;
 function shortPanel(stage){
  const v=pathwayOverview(getState(),stage);if(!v)return "";
  return '<section class="pathway-entry"><div><div class="eyebrow">CAREER LEARNING / MINI COURSE</div><h2>'+esc(v.title)+'</h2><p>'+esc(v.summary)+'。体験を組み合わせた2つの追加コース。</p></div>'+link("learning-pathways/"+stage,"体験をつなぐ追加コースを見る →","guide-primary")+'</section>';
 }
 function hub(id){
  const selected=id||current()||"p56",v=pathwayOverview(getState(),selected);if(!v)return missing();
  main.innerHTML=link("career-guide/"+selected,"← 学年別おすすめ","future-back")+page(v.label+"の体験コース",v.title)+'<div class="pathway-grade-grid" aria-label="表示する学年">'+LEARNING_PATHWAYS.map(g=>{const o=pathwayOverview(getState(),g.id);return '<a class="pathway-grade" href="#learning-pathways/'+g.id+'" '+(g.id===selected?'aria-current="page"':"")+'>'+esc(o.label)+(g.id===selected?" ✓":"")+'</a>';}).join("")+'</div><p class="guide-caution">'+esc(note)+' 学年の表示を切り替えても、保存された学年設定や記録は変えません。</p><div class="pathway-options">'+v.options.map(o=>{const j=getJob(o.job);return '<article class="card pathway-option">'+(j?.image?.status==="approved"?'<div class="pathway-image">'+art(j)+'<small>'+esc(j.name)+'のAI制作イラスト</small></div>':"")+'<div class="pathway-option-body"><div class="eyebrow">MINI COURSE / 約'+o.minutes+'分</div><h2>'+esc(o.name)+'</h2><ol class="pathway-steps">'+o.activities.map((a,i)=>'<li><div class="pathway-step-heading"><b>'+String(i+1).padStart(2,"0")+' '+esc(a.name)+'</b><small>約'+a.minutes+'分</small></div><p>'+esc(a.task)+'</p><p class="pathway-state">'+esc(a.status)+'</p>'+link(a.route,i===2?"振り返る・記録を見る →":"この活動を始める →",i===0?"guide-primary":"career-secondary")+'</li>').join("")+'</ol><p class="pathway-question"><strong>学びの問い</strong><br>'+esc(o.question)+'</p></div></article>';}).join("")+'</div><div class="row">'+link("career-guide/"+selected,"もとの学年別コース →")+link("town-tickets","自由に体験を選ぶ →")+link("town-passport","探検パスポート →")+'</div><p class="muted">体験済み表示は既存の記録を読み取ったものです。コースの達成度、適性、成績を自動判定しません。</p>';
 }
 function adults(){
  const stage=current()||"p56",v=pathwayOverview(getState(),stage);
  main.innerHTML=link("home","← ホーム","future-back")+page("先生・保護者の学習サポート","仕事を知る、体験する、考えを残す。家庭や授業で使い方を選べます。")+'<section class="card pathway-adult-notice"><h2>端末の記録について</h2><p>学習記録は端末内に保存されます。共有端末の利用・印刷・発表時は、学校や家庭で記録の扱いを確認してください。児童の氏名や連絡先などの入力は不要です。</p></section><div class="pathway-adult-grid"><section class="card"><div class="eyebrow">HOME LEARNING</div><h2>家庭で一緒に学ぶ</h2><p>まず15〜40分程度の活動例を選びます。低学年は大人が読み上げたり、一緒に操作したりしてください。記述は任意で、話したり絵を描いたりしてもかまいません。</p>'+link("learning-pathways/"+stage,v.label+"の体験コースを選ぶ →","guide-primary")+link("town-passport","体験の記録を一緒に見る →")+'<p class="muted">自分の興味や問いを大切にし、職業を一つに決めつけないようにします。</p></section><section class="card"><div class="eyebrow">CLASSROOM</div><h2>授業・協働学習で使う</h2><p>発達段階別の授業案や、4人程度で町の課題を考える45分の協働学習教材。</p>'+link("school-town","協働学習パッケージ →","guide-primary")+link("school-future","未来のキャリア授業教材 →")+link("school","学校・探究教材 →")+'</section></div><section class="card pathway-classroom-resources"><h2>紙で使える協働学習教材</h2><p>指導案・役割カード・個人振り返りは、保存された学習記録を使わない白紙教材です。</p>'+TOWN_CLASSROOM_KITS.map(k=>'<article><h3>'+esc(projectById(k.id).title)+'</h3><div class="row">'+link("school-town-lesson/"+k.id,"指導案 →")+link("school-town-roles/"+k.id,"役割カード →")+link("school-town-reflection/"+k.id,"振り返り →")+'</div></article>').join("")+'</section><section class="card"><h2>学習内容・教材の確認</h2><p>職業図鑑には個別の資料確認状況が表示されます。架空の体験や数値は、実際の職務手順・安全基準・適性判定ではありません。配布教材は用途と児童の実態に合わせて確認してから利用してください。</p><p>有料商品へのリンクや決済は追加していません。</p>'+link("library","職業情報を確認する →")+'</section>';
 }
 return {shortPanel,hub,adults};
}
