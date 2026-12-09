import {TOWN_PROJECTS,PROJECT_PHASES,PROJECT_NOTE_LIMIT,projectById,projectDraft,projectSaved,evaluateProject,editProject,saveProject,projectOverview,projectComparison} from "./town-projects.mjs";
export function createTownProjectsUI({main,esc,page,getState,setState,getJob,getStage,art,title,missing,storageOK,say}){
 const low=()=>["p12","p34"].includes(getStage()),name=p=>low()?p.easy:p.title;
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const button=(l,action,attrs="",cls="career-secondary")=>'<button type="button" data-project-action="'+action+'" class="'+cls+'" '+attrs+'>'+esc(l)+'</button>';
 const store=()=>getState().townProjects,phaseLabel=p=>p==="initial"?"最初の計画":"条件が変わった後の計画";
 const jobName=id=>esc(getJob(id)?.name||id);
 const note="架空の学習用プロジェクトです。費用ポイント、仕事の条件、評価は実務の基準・職業適性・成績ではありません。";
 const cardImage=id=>{const j=getJob(id);return j?.image?.status==="approved"?art(j):"";};
 function panel(){
  const rows=projectOverview(store());return '<section class="project-entry"><div class="eyebrow">MIRAI TOWN / TEAM PROJECT</div><h2>みんなで まちの課題を解決しよう</h2><p>4つの仕事をつなげて計画し、変化に合わせて工夫する3つの大型ミッション。</p><div class="project-entry-count">初案の記録 '+rows.filter(r=>r.initial).length+' / '+rows.length+'件 ／ 改善案の記録 '+rows.filter(r=>r.revised).length+' / '+rows.length+'件</div>'+link("town-projects","協力プロジェクトを選ぶ →","guide-primary")+'</section>';
 }
 function related(jobId){
  const list=TOWN_PROJECTS.filter(p=>p.roles.some(r=>r.job===jobId));if(!list.length)return "";
  return '<section class="card project-related"><h2>この仕事で協力プロジェクトに挑戦</h2>'+list.map(p=>'<p>'+link("town-project/"+p.id,p.title+" →")+'</p>').join("")+'</section>';
 }
 function hub(){
  const rows=projectOverview(store());main.innerHTML=link("explore","← しごと探検タウン","future-back")+page("まちの協力プロジェクト","4人分の計画を組み合わせ、情報がつながるか確かめよう。周遊ツアーを終えていなくても始められます。")+'<p class="project-notice">'+esc(note)+'</p><div class="project-grid">'+rows.map(({project:p,initial,revised,started})=>'<article class="card project-card"><div class="eyebrow">'+esc(p.theme)+'</div><h2>'+esc(name(p))+'</h2><div class="project-role-preview">'+p.roles.map(r=>'<div>'+cardImage(r.job)+'<strong>'+jobName(r.job)+'</strong><small>'+esc(r.label)+'</small></div>').join("")+'</div><p>'+esc(p.intro)+'</p><p>最初の計画：'+(initial?"✓ 記録あり":"これから")+' ／ 改善案：'+(revised?"✓ 記録あり":"これから")+'</p>'+link("town-project/"+p.id,started||initial?"続きを考える →":"プロジェクトを始める →","guide-primary")+link("town-project-sheet/"+p.id,"白紙ワークシート →")+link("school-town-lesson/"+p.id,"45分指導案 →")+'</article>').join("")+'</div>'+link("town-passport","探検パスポート →")+link("school-town","学校で協働学習する →");
 }
 function evaluation(p,phase,v){
  const e=evaluateProject(p.id,phase,v),goals=e.goals.map(g=>'<li><span>'+(g.met?"✓":"○")+'</span> '+esc(g.label)+(g.met?"：用意する案あり":"：まだない")+'</li>').join("");
  const handoffs=e.handoffs.map(h=>'<li><span>'+(h.met?"✓":"○")+'</span> '+jobName(h.from)+' → '+jobName(h.to)+'<br>'+esc(h.label)+'：'+(h.met?"つながる":"受け取りたい情報がまだない")+'</li>').join("");
  return '<div class="project-evaluation"><h3>計画の確認</h3><div class="project-budget"><strong>'+e.cost+' / '+e.budget+' pt</strong><span>'+(e.within?"ポイントの範囲内":"上限を超えています")+'</span><div class="project-budget-track" aria-hidden="true"><span style="width:'+Math.min(100,e.cost/e.budget*100)+'%"></span></div></div><div class="project-check-grid"><section><h4>必要なもの</h4><ul>'+goals+'</ul></section><section><h4>仕事同士の情報共有</h4>'+(handoffs?'<ul>'+handoffs+'</ul>':'<p>計画を選ぶと必要な情報が見えます。</p>')+'</section></div><p class="project-feedback">'+(e.ready?(e.met?"✓ 今回の学習条件に合う一つの計画です。別の案も考えられます。":"見直す条件があります。情報共有やポイントを比べてみよう。"):"4つの仕事から案を一つずつ選ぼう。")+'</p></div>';
 }
 function optionMarkup(p,r,o,selected,i){
  const supplies=o.provides.map(t=>p.tags[t]).join("・"),requires=o.requires.map(([job,tag])=>getJob(job).name+"から："+p.tags[tag]).join("／");
  return '<button type="button" class="project-option" data-project-action="choose" data-index="'+i+'" data-value="'+esc(o.id)+'" aria-pressed="'+selected+'"><strong>'+esc(o.label)+(selected?" ✓":"")+'</strong><span class="project-cost">'+o.cost+' pt</span><span>'+esc(o.description)+'</span><small>渡す情報：'+esc(supplies)+'</small><small>受け取る情報：'+esc(requires||"この案では前の仕事からの情報を必要としない")+'</small></button>';
 }
 function compareMarkup(p,c,print=false){
  if(!c)return "<p>まだ記録した計画がありません。</p>";
  const snapshot=(label,v,e)=>v?'<section class="project-compare-plan"><h3>'+esc(label)+'</h3><small>記録日：'+esc(v.date||"未記録")+'</small><ol>'+e.selected.map(s=>'<li><strong>'+jobName(s.role.job)+'</strong>：'+esc(s.option.label)+'（'+s.option.cost+'pt）</li>').join("")+'</ol><p><strong>'+e.cost+' / '+e.budget+' pt</strong> ／ '+e.goals.filter(g=>g.met).length+' / '+e.goals.length+'条件 ／ '+e.handoffs.filter(h=>h.met).length+' / '+e.handoffs.length+'情報共有</p><p>'+ (e.met?"今回の条件に合う計画":"見直す条件がある計画")+'</p><p class="project-snapshot-note">自分の考え：'+esc(v.reflection||"未記入")+'</p></section>':"";
  return '<div class="project-compare-grid">'+snapshot(c.revised?"改善案を記録したときの初案":"最初の計画（保存済み）",c.initial,c.initialEvaluation)+snapshot("条件変更後の計画（保存済み）",c.revised,c.revisedEvaluation)+'</div>'+(c.revised?'<section class="project-changes"><h3>変えた仕事の計画</h3>'+(c.changes.length?'<ul>'+c.changes.map(x=>'<li>'+jobName(x.role.job)+'：'+esc(x.from.label)+' → '+esc(x.to.label)+'</li>').join("")+'</ul>':'<p>選んだ案は同じです。変えなかった理由も考えてみよう。</p>')+'<p>比較は改善案の保存時点の初案を使っています。その後の初案編集では変わりません。</p></section>':"")+(print?"":link("town-project-report/"+p.id,"保存した比較レポート →","guide-primary"));
 }
 function project(id){
  const p=projectById(id);if(!p)return missing();let phase=projectSaved(store(),id,"initial")?"revised":"initial",message="";
  main.innerHTML=link("town-projects","← プロジェクト一覧","future-back")+page(esc(name(p)),esc(p.intro))+'<p class="project-notice">'+esc(note)+' 順位や制限時間はありません。条件に合わない案も記録して比べられます。</p><div id="project-workspace"></div><div class="row project-extra">'+link("career-tour/"+p.relatedTour,"関連する周遊ツアー →")+link("town-project-sheet/"+id,"白紙ワークシート →")+link("school-town-share/"+id,"グループ発表 →")+link("school-town","先生用教材 →")+link("town-passport","探検パスポート →")+'</div>';
  const root=main.querySelector("#project-workspace");
  function status(){const el=root.querySelector("#project-storage");if(el)el.textContent=storageOK()?"途中の選択と文章は端末内に保存します。":"端末に保存できません。設定からバックアップしてください。";}
  function draw(){
   const v=projectDraft(store(),id,phase),initial=projectSaved(store(),id,"initial"),saved=projectSaved(store(),id,phase),e=evaluateProject(id,phase,v),c=projectComparison(store(),id),same=!!saved&&JSON.stringify(v.selections)===JSON.stringify(saved.selections)&&v.reflection===saved.reflection;
   root.innerHTML='<div class="project-phase-tabs" role="group" aria-label="計画段階">'+PROJECT_PHASES.map(k=>button(phaseLabel(k),"phase",'data-value="'+k+'" aria-pressed="'+(phase===k)+'"',"project-phase-tab")).join("")+'</div><section class="project-brief"><div class="eyebrow">'+(phase==="initial"?"MISSION 01":"MISSION 02 / 条件変更")+'</div><h2>'+phaseLabel(phase)+'</h2><p>'+esc(p[phase].story)+'</p><p>使えるポイント：<strong>'+p[phase].budget+' pt</strong></p>'+(phase==="revised"&&!initial?"<p>最初の計画を記録すると、改善案も保存できます。</p>":"")+(phase==="revised"&&initial&&!v.selections.some(Boolean)&&!v.reflection.trim()?button("記録した初案を使って考える →","copy"):"")+'</section><section class="project-team"><h2>4つの仕事の計画を選ぶ</h2><div class="project-team-grid">'+p.roles.map((r,i)=>'<fieldset class="project-role"><legend>'+String(i+1)+'. '+title(getJob(r.job))+'</legend>'+cardImage(r.job)+'<p>'+esc(r.label)+'</p>'+r.options.map(o=>optionMarkup(p,r,o,v.selections[i]===o.id,i)).join("")+'</fieldset>').join("")+'</div></section>'+evaluation(p,phase,v)+'<section class="card project-reflection"><label for="project-reflection">'+esc(p.reflection)+'</label><textarea id="project-reflection" rows="4" maxlength="'+PROJECT_NOTE_LIMIT+'" placeholder="短い言葉でも大丈夫。名前や連絡先などは書かないでね。">'+esc(v.reflection)+'</textarea><p class="muted" id="project-storage"></p><p id="project-save-state" aria-live="polite">'+(same?"現在の案は記録済みです。":!e.ready?"4つの仕事の案を選ぶと記録できます。":phase==="revised"&&!initial?"初案の記録が必要です。":"条件に合わない案も含めて記録できます。")+'</p>'+button(phase==="initial"?"この初案を記録する →":"この改善案を記録する →","save",e.ready&&(phase==="initial"||initial)?"":"disabled","guide-primary")+'<p id="project-save-feedback" role="status">'+esc(message)+'</p></section><section class="card project-saved" tabindex="-1"><h2>保存した計画を比べる</h2>'+compareMarkup(p,c)+'</section>';
   status();
  }
  root.addEventListener("click",e=>{
   const b=e.target.closest("[data-project-action]");if(!b||b.disabled)return;const action=b.dataset.projectAction,value=b.dataset.value,index=Number(b.dataset.index);
   message="";
   if(action==="phase"){if(!PROJECT_PHASES.includes(value))return;phase=value;draw();root.querySelector('[data-project-action="phase"][data-value="'+phase+'"]')?.focus();return;}
   if(action==="save"){
    const prev=store(),next=saveProject(prev,id,phase,new Date().toLocaleDateString("ja-JP"));if(next===prev)return;
    const prior=projectSaved(prev,id,phase);
    if(prior&&!window.confirm("この段階の保存済み計画を現在の案に差し替えますか？ ほかの段階の記録は残ります。"))return;
    setState(next);message=storageOK()?"計画を記録しました。比較して次の学びへ。":"端末に保存できません。設定からバックアップしてください。";draw();root.querySelector(".project-saved")?.focus();return;
   }
   if(action==="choose"||action==="copy"){const next=editProject(store(),id,phase,action,value,index);setState(next);draw();const focus=action==="choose"?root.querySelector('[data-project-action="choose"][data-index="'+index+'"][data-value="'+value+'"]'):root.querySelector('[data-project-action="choose"]');focus?.focus({preventScroll:true});}
  });
  root.addEventListener("input",e=>{if(e.target.id!=="project-reflection")return;setState(editProject(store(),id,phase,"reflection",e.target.value));status();root.querySelector("#project-save-state").textContent="文章を編集中。計画を記録すると保存済みレポートに反映されます。";});
  draw();
 }
 function report(id,blank=false){
  const p=projectById(id);if(!p)return missing();const c=blank?null:projectComparison(store(),id);
  if(!blank&&!c){main.innerHTML=link("town-project/"+id,"← プロジェクトへ","future-back")+page("保存した計画はまだありません","計画を選び、記録するとレポートを印刷できます。")+link("town-project-sheet/"+id,"白紙ワークシート →");return;}
  const lines='<div class="passport-writing-lines" aria-hidden="true"><i></i><i></i><i></i></div>';
  const worksheet=()=>'<section><h2>条件とポイント</h2>'+PROJECT_PHASES.map(k=>'<h3>'+phaseLabel(k)+'（'+p[k].budget+'pt）</h3><p>'+esc(p[k].story)+'</p><p>必要なもの：'+esc(p[k].needs.map(t=>p.tags[t]).join("、"))+'</p>').join("")+'</section><section><h2>4つの仕事の候補</h2>'+p.roles.map(r=>'<section class="project-sheet-role"><h3>'+jobName(r.job)+' / '+esc(r.label)+'</h3>'+r.options.map(o=>'<p><strong>'+esc(o.label)+'（'+o.cost+'pt）</strong>：'+esc(o.description)+'<br>渡す情報：'+esc(o.provides.map(t=>p.tags[t]).join("・"))+'<br>必要な情報：'+esc(o.requires.map(([j,t])=>getJob(j).name+"の"+p.tags[t]).join("・")||"なし")+'</p>').join("")+'</section>').join("")+'</section><section><h2>初案・改善案を比べる</h2><p>最初の計画：選んだ案と理由</p>'+lines+'<p>条件が変わった後：変えた案と理由</p>'+lines+'<p>'+esc(p.reflection)+'</p>'+lines+'</section>';
  main.innerHTML='<div class="no-print">'+link("town-project/"+id,"← プロジェクトへ","future-back")+page("A4印刷プレビュー",blank?"白紙教材。既存の学習記録を含みません。":"保存した計画を印刷します。共有前に個人情報の有無を確認してください。")+'<button class="guide-primary" type="button" id="project-print">印刷・PDF保存</button></div><article class="project-paper'+(blank?" project-blank":"")+'"><div class="passport-heading"><div class="eyebrow">MANABITANE / TEAM PROJECT</div><h1>'+esc(p.title)+'</h1><p>'+ (blank?"白紙ワークシート":"初案・改善案の比較レポート")+'</p><p>'+esc(note)+'</p></div><p>'+esc(p.intro)+'</p>'+(blank?worksheet():compareMarkup(p,c,true))+'<p class="passport-foot">まなびたね｜みらいのたね。架空の条件で考えた学習記録。</p></article>';main.querySelector("#project-print").addEventListener("click",()=>window.print());
 }
 function passportRows(print=false){
  const rows=projectOverview(store());
  return '<section class="passport-section project-passport"><h2>4. 協力プロジェクト</h2><div class="passport-tours">'+rows.map(r=>'<section class="project-passport-row"><div><h3>'+esc(r.project.title)+'</h3><p>初案 '+(r.initial?"記録あり":"これから")+' ／ 改善案 '+(r.revised?"記録あり":"これから")+'</p></div>'+(print?"":'<div class="row">'+link("town-project/"+r.project.id,"プロジェクトへ →")+(r.initial||r.revised?link("town-project-report/"+r.project.id,"比較レポート →"):"")+'</div>')+'</section>').join("")+'</div></section>';
 }
 return {panel,related,hub,project,report,passportRows};
}
