import {TOWN_PROJECTS,projectById} from "./town-projects.mjs";
import {TOWN_CLASSROOM_KITS,CLASSROOM_STEPS,CLASSROOM_OBSERVATIONS,classroomKit,classroomExample,classroomProjection,classroomShare} from "./town-classroom.mjs";
export function createTownClassroomUI({main,esc,page,getState,getJob,art,missing,say}){
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const job=id=>esc(getJob(id)?.name||id);
 const note="小学5・6年生を主な想定とした45分の授業例です。学年や授業時数に合わせて調整してください。正式な教科単元配当・評価基準を示すものではありません。";
 const safe="架空の仕事・条件で考える教材です。実際の専門業務や安全基準の判断には使いません。";
 const lines=(n=3)=>'<div class="passport-writing-lines" aria-hidden="true">'+Array.from({length:n},()=>"<i></i>").join("")+'</div>';
 const routes=id=>[["school-town-lesson/"+id,"45分の指導案"],["school-town-roles/"+id,"役割カード（4人分）"],["school-town-reflection/"+id,"個人振り返りシート"],["school-town-present/"+id,"授業進行を投影する"],["school-town-share/"+id,"保存した計画を発表する"]];
 function hub(){
  main.innerHTML=link("school","← 学校・探究学習","future-back")+page("まちの協働学習パッケージ","4人程度のグループで、役割・条件・情報共有を考える授業を始めよう。")+'<p class="project-notice">'+esc(note)+'</p><section class="card town-classroom-prep"><h2>授業の準備</h2><p>グループごとに端末1台と役割カード1組、個人用の振り返り用紙を準備する。端末がない場合は白紙ワークシートを使える。3人以下なら複数の役割を担当し、5人以上なら記録・発表を分担する。</p><p>複数端末の同期・名簿管理・提出機能はありません。共有端末の既存記録を上書きしないよう、学校のルールに従って利用してください。紙だけでも活動できます。</p></section><div class="project-grid">'+TOWN_CLASSROOM_KITS.map(k=>{const p=projectById(k.id);return '<article class="card town-kit-card"><div class="eyebrow">45 MIN / TEAM PROJECT</div><h2>'+esc(p.title)+'</h2><p>'+esc(k.goal)+'</p><p class="muted">'+esc(k.subjects)+'</p><div class="town-kit-links">'+routes(k.id).map(([r,l],i)=>link(r,l+" →",i===0?"guide-primary":"career-secondary")).join("")+link("town-project/"+k.id,"体験画面を開く →")+link("town-project-sheet/"+k.id,"既存の計画ワークシート →")+'</div></article>';}).join("")+'</div>';
 }
 function sample(id,phase){
  const e=classroomExample(id,phase);return '<div class="town-kit-example"><h3>'+(phase==="initial"?"初案の一例":"改善案の一例")+'（'+e.cost+' / '+e.budget+' pt）</h3><ul>'+e.selected.map(x=>'<li>'+job(x.role.job)+'：'+esc(x.option.label)+'</li>').join("")+'</ul><p>条件と情報共有の要件を満たす一例。児童の別の案も尊重します。</p></div>';
 }
 function lesson(k,p){
  return '<section><h2>ねらい</h2><p>'+esc(k.goal)+'</p><p>関連する学び：'+esc(k.subjects)+'</p><h2>準備・配慮</h2><p>4人程度のグループ、役割カード、グループ用ワークシート、振り返り用紙。端末は1グループ1台を想定。紙のみでも可。</p><p>'+esc(k.support)+'</p><p>他者の氏名・学校名・連絡先などは書かせず、発表時の共有範囲は学校で確認する。</p></section><section><h2>45分の授業展開</h2><div class="town-lesson-steps">'+classroomProjection(k.id).map(s=>'<section class="town-lesson-step"><h3>'+s.start+'〜'+(s.start+s.minutes)+'分 ／ '+esc(s.label)+'</h3><p><strong>教師：</strong>'+esc(s.teacher)+'</p><p><strong>児童：</strong>'+esc(s.student)+'</p><p><strong>発問・条件：</strong>'+esc(s.prompt)+'</p></section>').join("")+'</div></section><section><h2>計画例（教師用）</h2>'+sample(k.id,"initial")+sample(k.id,"revised")+'</section><section><h2>学習の見取り・支援</h2><p>自動採点や職業適性判定ではなく、話し合いや記述から学びの過程を見取るための例です。</p>'+CLASSROOM_OBSERVATIONS.map(o=>'<section class="town-lesson-step"><h3>'+esc(o.title)+'</h3><p>'+esc(o.evidence)+'</p><p>支援の問い：'+esc(o.support)+'</p></section>').join("")+'</section>';
 }
 function roles(k,p){
  return '<p>カードを4枚に切り分けて使います。初案と改善案で、案を選んだ理由をチームに伝えよう。全員で相談し、違う案でもよい。</p><div class="town-role-sheets">'+p.roles.map((r,i)=>'<section class="town-role-sheet"><div class="eyebrow">ROLE '+(i+1)+' / '+esc(p.title)+'</div><h2>'+job(r.job)+'</h2><p><strong>担当：</strong>'+esc(r.label)+'</p><p><strong>考えること：</strong>'+esc(k.roles[i][1])+'</p>'+r.options.map(o=>'<div class="town-role-option"><h3>'+esc(o.label)+' ／ '+o.cost+'pt</h3><p>'+esc(o.description)+'</p><p>渡す情報：'+esc(o.provides.map(t=>p.tags[t]).join("・"))+'</p><p>受け取る情報：'+esc(o.requires.map(([id,t])=>getJob(id)?.name+"の"+p.tags[t]).join("・")||"この案では不要")+'</p></div>').join("")+'<p><strong>相談する問い：</strong>'+esc(k.roles[i][2])+'</p><p>初案・改善案で選んだ案と理由：</p>'+lines(2)+'</section>').join("")+'</div>';
 }
 function reflection(k,p){
  return '<section><h2>今日の学び</h2><p>'+esc(k.goal)+'</p><p>担当した仕事：'+p.roles.map(r=>job(r.job)).join(" ／ ")+'</p><p>言葉・絵・口頭で振り返っても大丈夫です。氏名や連絡先などの記入は不要です。</p></section>'+[["仕事のつながり","自分の担当から、どの仕事に何を伝えた？ どの仕事の情報が役立った？"],["条件の変化","初案と改善案で変えたことは？ その理由は？"],["友達の工夫","ほかの案を聞いて、考えが変わったところは？"],["次の学び",p.reflection]].map(([h,q])=>'<section class="town-reflection-question"><h2>'+esc(h)+'</h2><p>'+esc(q)+'</p>'+lines(3)+'</section>').join("");
 }
 function paper(id,type){
  const k=classroomKit(id),p=projectById(id);if(!k||!p)return missing();
  const label={lesson:"45分の指導案・見取り資料",roles:"グループ用役割カード",reflection:"個人振り返りシート"}[type];if(!label)return missing();
  main.innerHTML='<div class="no-print town-kit-toolbar">'+link("school-town","← 協働学習パッケージ","future-back")+page("A4印刷プレビュー",esc(label+"。保存された児童の記録を使わない白紙教材です。"))+'<button class="guide-primary" id="town-kit-print" type="button">印刷・PDF保存</button></div><article class="town-kit-paper town-kit-'+type+'"><div class="passport-heading"><div class="eyebrow">MANABITANE / TEAM LEARNING</div><h1>'+esc(p.title)+'</h1><p><strong>'+esc(label)+'</strong></p><p>'+esc(note)+'</p></div>'+(type==="lesson"?lesson(k,p):type==="roles"?roles(k,p):reflection(k,p))+'<p class="passport-foot">'+esc(safe)+' まなびたね｜みらいのたね</p></article>';main.querySelector("#town-kit-print").addEventListener("click",()=>window.print());
 }
 function present(id){
  const k=classroomKit(id),p=projectById(id);if(!k||!p)return missing();
  const steps=classroomProjection(id);let index=0;
  main.innerHTML=link("school-town","← 協働学習パッケージ","future-back")+page("授業進行・投影モード",esc(p.title))+'<p class="project-notice">教師が手動で進める画面です。時間表示は目安で、タイマーや自動進行はありません。次の条件は該当する段階で表示します。</p><div class="town-projector" id="town-projector" tabindex="-1"></div><div class="town-projector-controls"><button type="button" data-classroom-step="prev" class="career-secondary">前の活動</button><button type="button" data-classroom-step="next" class="guide-primary">次の活動 →</button><button type="button" id="town-fullscreen" class="career-secondary">全画面表示</button></div><p class="muted">全画面に対応していない端末では通常表示で利用できます。</p><div class="row">'+link("town-project/"+id,"体験画面 →")+link("school-town-share/"+id,"保存した計画を発表 →")+'</div>';
  const root=main.querySelector("#town-projector");
  function draw(){
   const s=steps[index],condition=s.phase?p[s.phase]:null;
   root.innerHTML='<div class="town-projector-step">STEP '+(index+1)+' / '+steps.length+' ｜ '+s.start+'〜'+(s.start+s.minutes)+'分（目安）</div><h2>'+esc(s.label)+'</h2><p class="town-projector-prompt">'+esc(s.prompt)+'</p><p>'+esc(s.student)+'</p>'+(condition?'<div class="town-projector-condition"><h3>ポイント '+condition.budget+' pt</h3><ul>'+condition.needs.map(t=>'<li>'+esc(p.tags[t])+'</li>').join("")+'</ul></div>':"")+(index===0?'<div class="town-projector-roles">'+p.roles.map(r=>{const j=getJob(r.job);return '<div>'+(j?.image?.status==="approved"?art(j):"")+'<strong>'+job(r.job)+'</strong><span>'+esc(r.label)+'</span></div>';}).join("")+'</div>':"");
   main.querySelector('[data-classroom-step="prev"]').disabled=index===0;main.querySelector('[data-classroom-step="next"]').disabled=index===steps.length-1;
  }
  function move(delta){index=Math.max(0,Math.min(steps.length-1,index+delta));draw();root.focus({preventScroll:true});}
  main.querySelectorAll("[data-classroom-step]").forEach(b=>b.addEventListener("click",()=>move(b.dataset.classroomStep==="next"?1:-1)));
  root.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();move(e.key==="ArrowRight"?1:-1);}});
  main.querySelector("#town-fullscreen").addEventListener("click",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(main.requestFullscreen)await main.requestFullscreen();else say("この端末は全画面表示に対応していません");}catch{say("この端末では全画面表示を利用できません");}});
  draw();
 }
 function share(id){
  const p=projectById(id);if(!p)return missing();const v=classroomShare(getState(),id);
  const plan=(label,s)=>s?'<section class="town-share-plan"><h2>'+esc(label)+'</h2><p><strong>'+s.cost+' / '+s.budget+' pt</strong></p><ul>'+s.roles.map(r=>'<li>'+job(r.job)+'：'+esc(r.label)+'</li>').join("")+'</ul><h3>確認した条件</h3><ul>'+s.goals.map(g=>'<li>'+(g.met?"✓ ":"○ ")+esc(g.label)+'</li>').join("")+'</ul><h3>仕事同士の情報共有</h3><ul>'+s.handoffs.map(h=>'<li>'+(h.met?"✓ ":"○ ")+job(h.from)+' → '+job(h.to)+'：'+esc(h.label)+'</li>').join("")+'</ul></section>':"";
  main.innerHTML=link("school-town","← 協働学習パッケージ","future-back")+page("グループ発表用画面",esc(p.title))+'<p class="project-notice">最後に保存した計画だけを表示します。個人の記述・研究ノート・氏名などは自動表示しません。共有範囲は先生と確認しましょう。未記録の案は表示しません。</p><div class="town-share-content">'+(v?'<div class="town-share-grid">'+plan(v.usesSavedBaseline?"改善案を保存したときの初案":"保存した初案",v.initial)+plan("保存した改善案",v.revised)+'</div>'+(v.revised?'<section class="card"><h2>変えた仕事の計画</h2>'+(v.changes.length?'<ul>'+v.changes.map(r=>'<li>'+job(r.job)+'：'+esc(r.from)+' → '+esc(r.to)+'</li>').join("")+'</ul>':"<p>案の選択は同じです。</p>")+'</section>':"<p>改善案はまだ記録されていません。</p>"):'<p>保存した計画はまだありません。紙の計画を使って発表することもできます。</p>')+'<section class="card"><h2>発表するときの問い</h2><p>どこを変えた？ なぜ？ 誰とどんな情報を共有した？</p><p>ほかのグループの計画から何を学べた？</p></section></div>'+link("town-project/"+id,"計画を見直す →","guide-primary");
 }
 return {hub,paper,present,share};
}
