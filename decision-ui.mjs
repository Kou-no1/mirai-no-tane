import {DECISIONS,DECISION_SLOTS,decisionById} from "./decision-data.mjs";
import {decisionDraft,decisionResult,editDecision,saveDecision,decisionCompare,decisionProgress,decisionPaper} from "./decision-state.mjs";
import {projectById} from "./project-data.mjs";
export function createDecisionUI({main,esc,page,getState,setState,getJob,title,missing,storageOK}){
 const state=()=>getState().projects.decisions;
 const save=v=>setState({...getState().projects,decisions:v});
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const back=(r,l)=>link(r,"← "+l,"future-back");
 const label=slot=>slot==="a"?"案A":"案B";
 const btn=(text,action,value,pressed=false,index=null)=>'<button type="button" class="project-choice decision-choice" data-decision-action="'+action+'" data-value="'+esc(value)+'"'+(index===null?"":' data-index="'+index+'"')+' aria-pressed="'+pressed+'">'+esc(text)+'</button>';
 const limits=(s,r)=>'<div class="decision-metrics"><div><strong>予算</strong><span>'+r.cost+' / '+s.budget+'点</span><small>'+ (r.withinBudget?"予算内":"予算を超えている")+'</small></div><div><strong>時間</strong><span>'+r.time+' / '+s.time+'点</span><small>'+(r.withinTime?"時間内":"時間を超えている")+'</small></div>'+s.metrics.map((m,i)=>'<div><strong>'+esc(m)+'</strong><span>'+r.benefits[i]+'点</span><small>架空の工夫ポイント</small></div>').join("")+'</div>';
 const disclaimer='<p class="project-note">教材内だけの架空の点数です。実際の費用、時間、性能、安全性、効果を予測しません。工夫の点数を足し合わせて職業の適性や成績を判定することはありません。</p>';
 function panel(id){
  if(!decisionById(id))return "";
  const n=decisionProgress(state(),id);
  return '<section class="card decision-panel"><h2>仕事の作戦会議</h2><p>予算・時間・2種類の工夫を比べながら2つの計画をつくろう。保存済み '+n+' / 2案。</p><div class="row">'+link("decision/"+id,"計画をつくる →","guide-primary")+link("decision-sheet/"+id,"白紙教材 →")+(n?link("decision-paper/"+id,"比較レポート →"):"")+'</div></section>';
 }
 function hub(){
  main.innerHTML=back("projects","未来社会の探究ラボ")+page("仕事の作戦会議","限られた条件の中で工夫を選び、別の案と比較して考えよう。")+disclaimer+'<div class="project-grid">'+DECISIONS.map(s=>'<article class="card decision-card"><h2>'+esc(s.title)+'</h2><p>'+esc(s.intro)+'</p><p>保存済み '+decisionProgress(state(),s.id)+' / 2案</p>'+link("decision/"+s.id,"作戦会議を始める →","guide-primary")+'</article>').join("")+'</div>';
 }
 function show(id){
  const s=decisionById(id),p=projectById(id);if(!s||!p)return missing();let slot="a";
  main.innerHTML=back("project/"+id,"未来探究に戻る")+page(esc(s.title),esc(s.intro))+disclaimer+'<section class="card"><h2>この計画に関わる仕事</h2><div class="row">'+p.jobs.map(id=>link("job/"+id,getJob(id)?.name||id)).join("")+'</div><p>予算 '+s.budget+'点、時間 '+s.time+'点まで。3つの項目から1つずつ選び、何を大切にするか考えよう。案Aと案Bは別々に編集できます。</p></section><div class="project-filter" role="group" aria-label="編集する案">'+DECISION_SLOTS.map(v=>btn(label(v),"slot",v,v===slot)).join("")+'</div><section id="decision-editor"></section><section class="card decision-comparison"><h2>保存した2つの案を比べる</h2><p>合計点で順位はつけません。予算・時間の条件、2つの工夫の違いを比較しましょう。</p><div id="decision-compare"></div></section><div class="row">'+link("decision-sheet/"+id,"白紙教材 →")+'<span id="decision-report-link"></span>'+link("project/"+id,"探究に戻る →")+'</div>';
  function drawCompare(){
   const records=decisionCompare(state(),id);
   main.querySelector("#decision-compare").innerHTML='<div class="decision-plan-grid">'+records.map(({slot,record,result})=>'<article class="card decision-plan"><h3>'+label(slot)+'</h3>'+(record?'<p>保存日 '+esc(record.date||"未記録")+'</p>'+limits(s,result)+'<ol>'+result.chosen.map(o=>'<li>'+esc(o.label)+'</li>').join("")+'</ol><h4>選んだ理由</h4><p class="project-output">'+esc(record.note||"未記入")+'</p>':'<p>まだ保存していません。</p>')+'</article>').join("")+'</div>'+(records.every(r=>r.record)?'<p>どちらの工夫を優先した？ 条件を変えると別の選択が必要になる？</p>':"");
   main.querySelector("#decision-report-link").innerHTML=records.some(r=>r.record)?link("decision-paper/"+id,"比較レポート →","guide-primary"):"";
  }
  function editor(){
   const d=decisionDraft(s,state().drafts[id+"/"+slot]);
   main.querySelector("#decision-editor").innerHTML='<section class="card decision-editor"><h2>'+label(slot)+'をつくる</h2>'+s.groups.map((g,i)=>'<fieldset class="decision-group"><legend>'+String(i+1)+'. '+esc(g.title)+'</legend><div class="decision-option-grid">'+g.options.map(o=>'<button type="button" class="decision-option" data-decision-action="choice" data-index="'+i+'" data-value="'+o.id+'" aria-pressed="'+(d.choices[i]===o.id)+'"><strong>'+esc(o.label)+'</strong><small>予算 '+o.cost+' ／ 時間 '+o.time+'</small><small>'+esc(s.metrics[0])+' '+o.benefits[0]+' ／ '+esc(s.metrics[1])+' '+o.benefits[1]+'</small></button>').join("")+'</div></fieldset>').join("")+'<div id="decision-metrics" aria-live="polite"></div><label class="project-field" for="decision-note">選んだ理由・改良したいこと（任意）<textarea id="decision-note" rows="4" maxlength="800" placeholder="名前や学校名などは書かないでね。">'+esc(d.note)+'</textarea></label><p id="decision-storage" role="status"></p><button type="button" class="guide-primary" id="decision-save">この案を保存する →</button></section>';
   main.querySelectorAll('[data-decision-action="choice"]').forEach(b=>b.addEventListener("click",()=>{save(editDecision(state(),id,slot,"choice",b.dataset.value,Number(b.dataset.index)));update();}));
   main.querySelector("#decision-note").addEventListener("input",e=>{save(editDecision(state(),id,slot,"note",e.target.value));status();});
   main.querySelector("#decision-save").addEventListener("click",()=>{const next=saveDecision(state(),id,slot,new Date().toLocaleDateString("ja-JP"));if(next===state())return;save(next);drawCompare();status("案を保存しました。");});
   update();
  }
  function status(prefix=""){main.querySelector("#decision-storage").textContent=(prefix?prefix+" ":"")+(storageOK()?"途中の記録は端末内に保存されます。":"端末に保存できません。設定からバックアップしてください。");}
  function update(){
   const d=decisionDraft(s,state().drafts[id+"/"+slot]),r=decisionResult(s,d);
   main.querySelectorAll('[data-decision-action="choice"]').forEach(b=>b.setAttribute("aria-pressed",String(d.choices[Number(b.dataset.index)]===b.dataset.value)));
   main.querySelector("#decision-metrics").innerHTML=limits(s,r)+'<p>'+esc(!r.complete?"3項目を選ぶと保存できます。":r.withinBudget&&r.withinTime?"教材の予算と時間の条件に収まっています。":"条件を超えています。比較や振り返りのために保存し、どこを変えるか考えよう。")+'</p>';
   main.querySelector("#decision-save").disabled=!r.complete;status();
  }
  main.querySelectorAll('[data-decision-action="slot"]').forEach(b=>b.addEventListener("click",()=>{slot=b.dataset.value;main.querySelectorAll('[data-decision-action="slot"]').forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.value===slot)));editor();}));editor();drawCompare();
 }
 function paper(id,blank){
  const model=decisionPaper(state(),id,blank);if(!model)return missing();const {scenario:s,plans}=model;
  main.innerHTML='<div class="row no-print">'+back("decision/"+id,"作戦会議に戻る")+'<button type="button" class="guide-primary" id="decision-print">印刷・PDF保存</button></div><article class="project-paper decision-paper"><div class="eyebrow">MIRAI / DECISION LAB</div><h1>'+esc(s.title)+'</h1><p>'+esc(blank?"白紙ワークシート":"保存した案の比較レポート")+'</p><p>'+esc(s.intro)+'</p><p>架空の予算 '+s.budget+'点・時間 '+s.time+'点。現実の費用や効果を示さない。</p>'+(blank?s.groups.map(g=>'<section class="project-paper-field"><h2>'+esc(g.title)+'</h2><ul>'+g.options.map(o=>'<li>'+esc(o.label)+'（予算 '+o.cost+'・時間 '+o.time+'・'+esc(s.metrics[0])+' '+o.benefits[0]+'・'+esc(s.metrics[1])+' '+o.benefits[1]+'）</li>').join("")+'</ul></section>').join(""):"")+plans.map(({slot,record,result})=>'<section class="project-paper-field"><h2>'+label(slot)+'</h2>'+(blank?'<p>選んだ方法・予算・時間・工夫の点数・理由</p><div class="project-lines"></div>':record?limits(s,result)+'<ol>'+result.chosen.map(o=>'<li>'+esc(o.label)+'</li>').join("")+'</ol><p>理由：'+esc(record.note||"未記入")+'</p>':"<p>未保存</p>")+'</section>').join("")+'<p>何を優先したか、どんな条件を確認し直したいかを考えよう。</p><small>個人情報は不要。順位や適性の判定ではありません。</small></article>';
  main.querySelector("#decision-print").addEventListener("click",()=>window.print());
 }
 return {panel,hub,show,paper};
}
