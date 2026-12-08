import {MAP_LIMIT} from "./career-map.mjs";
import {WORK_GROUPS,WORK_TASKS,workTask,workGroup,workGroupForJob,labDraft,updateLab,checkLab,evaluateWork,labSummary,LESSON_TAGS,LAB_NOTE_LIMIT,guideCourseForTask,savedWorkResult} from "./work-lab.mjs";
export function createWorkLabUI({main,esc,page,getJob,getStage,getState,setState,art,title,missing,storageOK,say,onRecorded=()=>{}}){
 const low=()=>["p12","p34"].includes(getStage()),word=(a,b)=>low()?a:b;
 const link=(href,label,cls="")=>'<a href="'+href+'" class="'+cls+'">'+esc(label)+'</a>';
 const btn=(label,id,attrs="",cls="")=>'<button type="button" class="'+cls+'" data-lab-action="'+id+'" '+attrs+'>'+esc(label)+'</button>';
 const state=()=>getState().workLab;
 const getName=t=>low()?t.easy:t.name;
 const notice=()=>'<p class="lab-notice">練習用に作った架空の条件です。実際の分類法、道路、授業計画、動物の診断、栽培方法、仕事の適性を示すものではありません。正解や時間を競わず、何度でも考え直せます。</p>';
 const back=(r,l)=>link(r,"← "+l,"future-back");
 const image=g=>{const j=getJob(g.job);return j?.image?.status==="approved"?art(j):"";};
 const preview=g=>'<div class="lab-preview" aria-hidden="true">'+esc(g.preview)+'</div>';
 function panel(id=""){
  const list=id?WORK_GROUPS.filter(g=>g.job===id):WORK_GROUPS;if(!list.length)return "";
  return '<section class="card lab-panel"><div class="eyebrow">WORK LAB / 職業体験</div><h2>'+word("しごとを たいけんしよう","仕事の工夫を体験しよう")+'</h2><p>カードを並べたり、条件を変えたり、自分で考えた結果を確かめよう。</p><div class="lab-card-grid">'+list.map(g=>'<a class="lab-card" href="#work-lab/'+g.id+'">'+image(g)+preview(g)+'<div class="lab-card-copy"><h3>'+esc(low()?g.easy:g.name)+'</h3><p>'+esc(g.description)+'</p><span class="lab-card-cta">体験を始める →</span></div></a>').join("")+'</div>'+(!id?link("#work-lab",WORK_TASKS.length+"の課題から選ぶ →","career-secondary"):"")+'</section>';
 }
 function recordPanel(){
  const p=labSummary(state());return '<section class="card lab-panel"><h2>おしごとラボの記録</h2><p>結果を確認した課題 '+p.checked+' / '+p.total+'件</p><div class="row">'+link("#work-records","体験結果・振り返りを見る →","career-secondary")+link("#work-lab","仕事体験に挑戦する →","career-secondary")+'</div></section>';
 }
 function hub(id){
  const g=id?workGroup(id):null;if(id&&!g)return missing();
  const list=g?[g]:WORK_GROUPS,s=state();
  main.innerHTML=back(id?"#work-lab":"#games",id?"職業体験ラボ":"ミニゲーム一覧")+page(g?esc(low()?g.easy:g.name):word("おしごとラボ","おしごと体験ラボ"),g?esc(g.description):"本棚、配達、授業、動物観察、研究、農業。手を動かし、仕事で大切な考え方を見つけよう。")+notice()+list.map(g=>'<section class="card lab-group"><div class="lab-group-head">'+image(g)+'<div><div class="eyebrow">'+title(getJob(g.job))+'</div><h2>'+esc(low()?g.easy:g.name)+'</h2><p>'+esc(g.skills)+'</p></div></div><div class="lab-task-grid">'+g.tasks.map(id=>{const t=workTask(id),r=s.results[id],p=s.drafts[id];return '<a class="lab-task-card" href="#work-task/'+id+'"><small>'+esc(t.level)+' / '+(r?"結果確認済み":p?.selections.some(Boolean)?"途中から":"新しい課題")+'</small><h3>'+esc(getName(t))+'</h3><p>'+esc(t.intro)+'</p><span class="lab-card-cta">'+(r?"もう一度考える":p?.selections.some(Boolean)?"つづきから":"挑戦する")+' →</span></a>';}).join("")+'</div><p>'+link("#job/"+g.job,"この仕事を図鑑で調べる →","career-secondary")+'</p></section>').join("")+recordPanel();
 }
 function numberLabel(item){return String(item.code).padStart(2,"0")+(item.section?"-"+item.section:"");}
 function orderPreview(t,d){
  const count=t.type==="shelf"?t.items.length:t.stops.length;
  const lookup=id=>(t.type==="shelf"?t.items:t.stops).find(x=>x.id===id);
  const cell=(id,i)=>{const item=lookup(id);return '<li class="lab-order-cell '+(item?"filled":"empty")+'"><small>'+(i+1)+'</small>'+(item?'<strong>'+esc(t.type==="shelf"?numberLabel(item):item.id)+'</strong><span>'+esc(item.label)+'</span>':'<span>ここに えらぶ</span>')+'</li>';};
  return '<ol class="lab-order" aria-label="選んだ順番">'+Array.from({length:count},(_,i)=>cell(d.selections[i],i)).join("")+'</ol>';
 }
 function routeGrid(t,d){
  const cells=Array.from({length:t.size*t.size},(_,i)=>{
   const x=i%t.size,y=Math.floor(i/t.size),base=x===t.base.x&&y===t.base.y,stop=t.stops.find(s=>s.x===x&&s.y===y);
   return '<div class="lab-route-cell'+(base?" depot":stop?" stop":"")+'">'+(base?"S":stop?esc(stop.id)+(d.selections.includes(stop.id)?'<sup>'+(d.selections.indexOf(stop.id)+1)+'</sup>':""):"")+'</div>';
  }).join("");
  return '<div class="lab-route-map" aria-hidden="true" style="--lab-grid:'+t.size+'">'+cells+'</div><p class="muted">S＝出発・帰着。右にx、下にy（左上が0,0）。数字は選んだ訪問順。上・下・左・右に1マス＝1ポイント。</p><p>出発点S（'+t.base.x+', '+t.base.y+'）</p>';
 }
 function dataTable(t){
  const table=t.table;if(!table)return "";
  return '<div class="lab-data-table"><table><caption>架空の観察・実験記録</caption><thead><tr>'+table.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+table.rows.map(row=>'<tr>'+row.map((v,i)=>i===0?'<th scope="row">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
 }
 function newPhases(t,d){
  const e=evaluateWork(t.id,d),farm=t.type==="farm";
  const selected=d.selections.filter(Boolean).length;
  const progress=farm?'<div class="lab-live" aria-live="polite"><strong>費用 '+e.cost+' / '+t.budget+'ポイント</strong><span>条件に合う畑 '+e.matched+' / '+e.total+'区画 ・ 作物 '+e.kinds+'種類（目標 '+t.minKinds+'種類以上）</span>'+(t.requiredCrop?'<span>'+(e.hasRequired?"✓ 花の作物あり":"○ 花の作物を1か所以上")+'</span>':"")+'<span>'+(e.within?"費用の範囲内":"費用の上限を超えています")+'</span></div><div class="lab-crop-legend"><h3>架空の作物カード</h3>'+t.crops.map(c=>'<div><b>'+esc(c.label)+'</b><span>費用 '+c.cost+'点 / '+esc(c.conditions.map(k=>({sun:"日当たり",shade:"半日かげ",wet:"水分が多い"}[k])).join("・"))+'</span></div>').join("")+'</div>':dataTable(t)+'<p class="lab-live" aria-live="polite">選択済み '+selected+' / '+t.phases.length+'問</p>';
  return progress+'<div class="'+(farm?"lab-farm-grid":"lab-evidence-questions")+'">'+t.phases.map((p,i)=>'<fieldset class="lab-phase"><legend>'+String(i+1)+'. '+esc(p.label)+'</legend>'+(farm?'<p class="lab-plot-state">'+(e.plots[i].crop?(e.plots[i].match?"✓ 畑の条件に合う":"○ 条件を見直す")+" ／ "+esc(e.plots[i].name):"作物を選ぼう")+'</p>':"")+'<div class="lab-choice-grid">'+p.options.map(o=>btn(o.label+(farm?"（"+o.cost+"点）":"")+(d.selections[i]===o.id?" ✓":""),"choose",'data-index="'+i+'" data-value="'+esc(o.id)+'" aria-pressed="'+(d.selections[i]===o.id)+'"',"lab-choice")).join("")+'</div></fieldset>').join("")+'</div>';
 }
 function controls(t,d){
  const e=evaluateWork(t.id,d);
  if(["observe","research","farm"].includes(t.type))return newPhases(t,d);
  if(t.type!=="lesson"){
   const items=t.type==="shelf"?t.items:t.stops;
   return (t.type==="route"?routeGrid(t,d):"")+'<h2>'+word("えらんだ じゅんばん","選んだ順番")+'</h2>'+orderPreview(t,d)+(t.type==="route"?'<p class="lab-live" aria-live="polite">現在の順番で出発点に戻る距離：<strong>'+e.distance+'</strong> ポイント'+(!e.ready?"（途中の計画）":"")+'</p>':"")+'<h2>'+word("つぎを えらぼう","次のカードを選ぶ")+'</h2><div class="lab-choice-grid">'+items.map(item=>{const index=d.selections.indexOf(item.id),label=t.type==="shelf"?numberLabel(item)+"｜"+item.label:item.id+"｜"+item.label+"（"+item.x+", "+item.y+"）";return btn(label+(index>=0?" ／ "+(index+1)+"番目":""),"select",'data-value="'+esc(item.id)+'" '+(index>=0?'disabled aria-pressed="true"':'aria-pressed="false"'),"lab-choice");}).join("")+'</div><div class="row">'+btn("最後の選択を戻す","undo",d.selections.length?"":"disabled","career-secondary")+'</div>';
  }
  return '<p class="lab-live" aria-live="polite">活動時間：<strong>'+e.minutes+'</strong> / '+t.budget+'分 <span>'+(e.within?"時間内":"時間を超えています")+'</span></p><div class="lab-checks">'+t.required.map(tag=>'<span>'+(e.tags.includes(tag)?"✓ あり：":"○ まだ：")+esc(LESSON_TAGS[tag])+'</span>').join("")+'</div>'+t.phases.map((phase,i)=>'<fieldset class="lab-phase"><legend>'+esc(phase.label)+'：ひとつ選ぶ</legend><div class="lab-choice-grid">'+phase.options.map(o=>btn(o.label+"（"+o.minutes+"分）"+(d.selections[i]===o.id?" ✓":""),"choose",'data-index="'+i+'" data-value="'+esc(o.id)+'" aria-pressed="'+(d.selections[i]===o.id)+'"',"lab-choice")).join("")+'</div></fieldset>').join("");
 }
 function resultActions(t,printLink=true){
  const s=getState(),g=workGroup(t.group),course=guideCourseForTask(t.id),selected=s.careerMap.jobs.includes(g.job),full=s.careerMap.jobs.length>=MAP_LIMIT;
  const map=selected?link("#career-map","✓ 未来マップに追加済み・開く →","career-secondary"):full?link("#career-map","未来マップは上限・見直す →","career-secondary"):'<button type="button" class="career-secondary" data-action="map-add" data-id="'+esc(g.job)+'">この仕事を未来マップに追加 →</button>';
  return '<div class="lab-result-actions no-print"><h3>体験を次の学びにつなげる</h3><div class="row">'+(printLink?link("#work-report/"+t.id,"体験レポートを印刷する →","guide-primary"):"")+map+(course?link("#career-reflect/"+course,"学習ポートフォリオに結びつける →","career-secondary"):"")+'</div><p class="muted">振り返り画面で体験作品を保存できます。</p></div>';
 }
 function checkedPlan(t,result){
  if(t.type==="shelf")return '<div class="lab-snapshot"><strong>選んだ本の順番</strong>'+orderPreview(t,result)+'</div>';
  if(t.type==="route")return '<div class="lab-snapshot"><strong>選んだ訪問順</strong><p>S → '+result.selections.map(esc).join(" → ")+' → S</p>'+orderPreview(t,result)+'</div>';
  if(["observe","research","farm"].includes(t.type))return '<div class="lab-snapshot"><strong>'+(t.type==="farm"?"選んだ作物の計画":"自分の判断")+'</strong><ol>'+t.phases.map((p,i)=>{const o=p.options.find(x=>x.id===result.selections[i]);return '<li>'+esc(p.label)+'：'+esc(o.label)+(t.type==="farm"?"（"+o.cost+"点）":"")+'</li>';}).join("")+'</ol></div>';
  return '<div class="lab-snapshot"><strong>選んだ学習活動</strong><ol>'+t.phases.map((p,i)=>{const o=p.options.find(x=>x.id===result.selections[i]);return '<li>'+esc(p.label)+'：'+esc(o.label)+'（'+o.minutes+'分）</li>';}).join("")+'</ol></div>';
 }
 function explanation(t,result){
  const e=evaluateWork(t.id,result);
  if(t.type==="shelf")return '<h3>'+ (e.met?"✓ ルールどおりに並びました":"並べ方を見直してみよう")+'</h3><p>棚のルールと同じ位置にある本：'+e.correct+' / '+e.total+'冊</p><p>並べ方の例：'+e.expected.map(id=>esc(numberLabel(t.items.find(x=>x.id===id)))).join(" → ")+'</p><p>番号が小さい順に並べ、同じ番号ではA・B・Cの順を使うと、利用者が探しやすくなります。この番号は架空の練習用です。</p>';
  if(t.type==="route")return '<h3>'+ (e.met?"✓ 配達先と依頼の条件を確認できました":"依頼の順番をもう一度確認しよう")+'</h3><p>あなたの計画：'+e.distance+'ポイント。条件を満たす最短の例：'+e.bestDistance+'ポイント。</p><p>最短の一例：S → '+e.bestOrder.join(" → ")+' → S</p><p>'+(e.optimal?"この練習条件では最短の計画の一つです。":e.conditions?"ほかの順番も比べ、距離の違いを考えよう。":"BをDより先に訪ねるという依頼を見直そう。")+' 実際の配達では道路、交通、安全、時間帯なども考える必要があります。</p>';
  if(t.type==="observe"||t.type==="research")return '<h3>'+(e.met?"✓ 記録と根拠を確かめられました":"記録を見ながら考え直そう")+'</h3><p>教材の根拠と一致 '+e.correct+' / '+e.total+'問</p><div class="lab-evidence-review">'+e.checks.map((c,i)=>'<section><h4>'+esc(c.label)+'</h4><p>選んだ答え：'+esc(t.phases[i].options.find(o=>o.id===c.selected)?.label||"未選択")+'</p><p><strong>'+(c.correct?"✓ 根拠と一致":"見直す例")+': '+esc(t.phases[i].options.find(o=>o.id===c.answer).label)+'</strong></p><p>'+esc(c.reason)+'</p></section>').join("")+'</div><p>'+(t.type==="observe"?"動物の状態や原因はこの教材で判定できません。実際に心配なことがある場合は飼い主と獣医師に相談しましょう。":"この架空データだけで現実の自然現象を断定できません。")+'</p>';
  if(t.type==="farm")return '<h3>'+(e.met?"✓ 今回の畑の条件を満たしました":"畑の条件と計画を見直そう")+'</h3><p>費用 '+e.cost+' / '+t.budget+'ポイント ／ 条件に合う畑 '+e.matched+' / '+e.total+'区画 ／ 作物 '+e.kinds+'種類（目標 '+t.minKinds+'種類以上）</p>'+(t.requiredCrop?'<p>'+(e.hasRequired?"✓ 花の作物あり":"花の作物を追加する必要があります。")+'</p>':"")+'<ul>'+e.plots.map(p=>'<li>'+esc(p.label)+'：'+esc(p.name)+' — '+(p.match?"条件に合う":"条件を見直す")+'</li>').join("")+'</ul><p>このゲームには複数の計画があります。実際の農業では地域、品種、季節、土、水、労力なども考えます。</p>';
  return '<h3>'+(e.met?"✓ 今回の学習条件を満たしました":"活動の時間と学び方を見直そう")+'</h3><p>活動時間：'+e.minutes+' / '+e.budget+'分。</p><p>'+(e.missing.length?"まだ取り入れていない学び方： "+e.missing.map(x=>LESSON_TAGS[x]).join("、"):"必要な学び方を取り入れています。")+'</p><p>目標・時間・子どもの状況を考えた一つの計画です。ほかの計画も考えられ、実際の授業の良し悪しを判定するものではありません。</p>';
 }
 function task(id){
  const t=workTask(id);if(!t)return missing();
  const g=workGroup(t.group),d=labDraft(state(),id);
  main.innerHTML=back("#work-lab/"+g.id,"体験を選ぶ")+page(esc(getName(t)),esc(getJob(g.job).name+" / "+t.level))+notice()+'<section class="lab-instructions"><h2>'+word("こんかいの おしごと","今回の課題")+'</h2><p>'+esc(t.intro)+'</p></section><section class="card lab-workspace"><div id="lab-controls"></div><div class="lab-actions"><button type="button" id="lab-check" class="primary">結果を確かめて記録する →</button>'+btn("選び直す","reset","","career-secondary")+'</div><p id="lab-condition" aria-live="polite"></p></section><section class="card lab-reflection"><h2>仕事で見つけた工夫</h2><label for="lab-note">'+esc(t.question)+'</label><textarea id="lab-note" rows="4" maxlength="'+LAB_NOTE_LIMIT+'" placeholder="短い言葉でも大丈夫。個人情報は書かないでね。">'+esc(d.reflection)+'</textarea><p id="lab-storage" role="status" class="muted"></p><p class="muted">振り返りは任意です。結果確認ボタンで、今の計画と振り返りを記録します。</p></section><section id="lab-result" aria-live="polite"></section><div class="row lab-next-links">'+link("#job/"+g.job,"職業図鑑で調べる →","career-secondary")+link("#work-records","体験の記録を見る →","career-secondary")+link("#work-lab/"+g.id,"ほかの課題へ →","career-secondary")+'</div>';
  const $=q=>main.querySelector(q);
  function status(){$("#lab-storage").textContent=storageOK()?"途中の選択と記述はこの端末に保存されます。":"端末に保存できません。設定からバックアップしてください。";}
  function draw(){
   const p=labDraft(state(),id),e=evaluateWork(id,p),r=state().results[id],same=!!r&&JSON.stringify(r.selections)===JSON.stringify(p.selections)&&r.reflection===p.reflection;
   $("#lab-controls").innerHTML=controls(t,p);
   $("#lab-check").disabled=!e.ready;
   $("#lab-condition").textContent=e.ready?"結果を確認できます。条件が合わない場合も考え直せます。":t.phases?"すべての項目で一つずつ選ぶと結果を確認できます。":"すべてのカードを選ぶと結果を確認できます。";
   $("#lab-result").innerHTML=r?'<article class="card lab-feedback"><div class="eyebrow">LAST CHECK / '+esc(r.date||"確認日未記録")+'</div><h2>前回確認した結果'+(same?"（今の計画）":"（編集前の計画）")+'</h2>'+checkedPlan(t,r)+explanation(t,r)+'<p class="lab-saved-note">記録した考え： '+esc(r.reflection||"未記入")+'</p>'+resultActions(t)+'</article>':"";
   status();
  }
  main.querySelector(".lab-workspace").addEventListener("click",e=>{
   const b=e.target.closest("[data-lab-action]");if(!b)return;
   const action=b.dataset.labAction,value=b.dataset.value,index=b.dataset.index===undefined?undefined:Number(b.dataset.index);
   setState(updateLab(state(),id,action,value,index));draw();
   const target=action==="choose"?[...main.querySelectorAll('[data-lab-action="choose"]')].find(x=>x.dataset.index===String(index)&&x.dataset.value===value):main.querySelector('[data-lab-action="select"]:not([disabled])')||(!$("#lab-check").disabled?$("#lab-check"):main.querySelector('[data-lab-action="undo"]:not([disabled])'));
   target?.focus({preventScroll:true});
  });
  $("#lab-note").addEventListener("input",e=>{setState(updateLab(state(),id,"reflection",e.target.value));const heading=$("#lab-result h2");if(heading)heading.textContent="前回確認した結果（記録前の編集あり）";status();});
  $("#lab-check").addEventListener("click",()=>{const current=state(),next=checkLab(current,id,new Date().toLocaleDateString("ja-JP"));if(next===current)return;setState(next);draw();onRecorded(id);const result=$("#lab-result");result.setAttribute("tabindex","-1");result.focus({preventScroll:true});result.scrollIntoView({block:"nearest",behavior:"instant"});});
  draw();
 }
 function records(){
  const s=state(),entries=WORK_TASKS.filter(t=>s.results[t.id]);
  main.innerHTML=back("#work-lab","おしごと体験ラボ")+page("おしごとラボの記録","最後に確認した計画と振り返り。仕事の適性や成績を表すものではありません。")+(entries.map(t=>{const r=s.results[t.id],g=workGroup(t.group);return '<article class="card lab-feedback"><small>'+esc(r.date)+' / '+title(getJob(g.job))+'</small><h2>'+esc(getName(t))+'</h2>'+checkedPlan(t,r)+explanation(t,r)+'<p class="lab-saved-note">自分の考え： '+esc(r.reflection||"未記入")+'</p>'+link("#work-task/"+t.id,"もう一度考える →","career-secondary")+resultActions(t)+'</article>';}).join("")||'<p>まだ確認した結果はありません。仕事体験を始めてみよう。</p>')+link("#work-lab","課題を選ぶ →","guide-primary");
 }
 function report(id){
  const t=workTask(id),r=savedWorkResult(state(),id);if(!t||!r)return missing();
  const g=workGroup(t.group);
  main.innerHTML='<div class="no-print lab-report-toolbar">'+back("#work-records","体験の記録")+page("A4体験レポート","最後に確認した計画を印刷・PDF保存できます。編集途中の内容ではありません。印刷前に個人情報の有無を確認してください。")+'<button id="lab-report-print" type="button" class="guide-primary">印刷・PDF保存</button></div><article class="lab-report-paper"><div class="lab-report-heading"><div class="eyebrow">MANABITANE / WORK LAB</div><h1>'+esc(t.name)+'</h1><p>職業：'+title(getJob(g.job))+' ／ '+esc(t.level)+' ／ 確認日：'+esc(r.date||"未記録")+'</p><p>架空の学習条件に基づく体験レポート。実際の仕事の手順・成績・適性を示すものではありません。</p></div><section><h2>今回の課題</h2><p>'+esc(t.intro)+'</p>'+dataTable(t)+'</section><section><h2>自分で考えた計画</h2>'+checkedPlan(t,r)+'</section><section><h2>結果と考え方</h2>'+explanation(t,r)+'</section><section><h2>自分の振り返り</h2><p>'+esc(t.question)+'</p><p class="lab-saved-note">'+esc(r.reflection||"未記入")+'</p></section><p class="lab-report-foot">まなびたね｜みらいのたね</p></article>'+resultActions(t,false);
  main.querySelector("#lab-report-print").addEventListener("click",()=>window.print());
 }
 return {hub,task,records,panel,recordPanel,report};
}
