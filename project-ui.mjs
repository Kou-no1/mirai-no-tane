import {careerVideoMarkup} from "./career-media-ui.mjs";
import {setProjectGuide,projectReturn,auditProgress} from "./project-audit-state.mjs";
import {approvedVideos} from "./career-video.mjs";
import {PROJECTS,PROJECT_ROLES,PROJECT_FIELDS,PROJECT_STAGES,projectById} from "./project-data.mjs";
import {projectDraft,editProject,saveProject,projectStatus,projectList,projectPaper,projectLesson,STAGE_LABELS} from "./project-state.mjs";
import {JOB_DEEP_PROFILES} from "./job-deep-data.mjs";
import {deepVisualCounts,DEEP_VISUALS,deepArt} from "./job-deep-visuals.mjs";
import {visualAsset,hasVisual} from "./visuals.mjs";
export function createProjectUI({main,esc,page,getState,setState,getJob,getJobs,getStage,art,title,missing,storageOK,say}){
 const state=()=>getState().projects;
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const back=(r,l)=>link(r,"← "+l,"future-back");
 const button=(l,action,v,pressed=false,index=null)=>'<button type="button" class="project-choice" data-project-action="'+action+'" data-value="'+esc(v)+'"'+(index===null?"":' data-index="'+index+'"')+' aria-pressed="'+pressed+'">'+esc(l)+'</button>';
 const low=()=>["p12","p34"].includes(getStage()),name=p=>low()?p.easy:p.title;
 const jobs=p=>p.jobs.map(getJob).filter(Boolean);
 const deep=id=>JOB_DEEP_PROFILES.some(p=>p.job===id);
 const media=j=>j?.image?.status==="approved"?art(j):"";
 const statusLabel={new:"これから",started:"途中から",saved:"記録あり"};
 const savedCount=()=>PROJECTS.filter(p=>projectStatus(state(),p.id)==="saved").length;
 function panel(kind=""){
  return '<section class="card project-panel"><div class="eyebrow">MIRAI / FUTURE PROJECT</div><h2>'+esc(kind==="school"?"未来探究・授業パック":"未来社会の探究ラボ")+'</h2><p>'+esc(kind==="school"?"12テーマを学年別の指導案・白紙ワークシートに。":"仕事を調べ、AIと人の協力を考え、自分の未来の学びへつなげよう。")+'</p><div class="row">'+link("projects",kind==="school"?"探究テーマを見る →":"12の未来ミッション →","guide-primary")+link("project-teachers","先生・保護者向け →")+link("project-media","職場イラストを探す →")+link("project-records","保存した記録 "+savedCount()+"件 →")+link("project-audits","AI回答検証ラボ →")+link("decisions","仕事の作戦会議 →")+link("interviews","職場インタビュー →")+link("roadmaps","未来学習ロードマップ →")+link("journeys","探究ポートフォリオ →")+link("career-curriculum","学年別探究ナビ →")+'</div></section>';
 }
 function hub(){
  let grade=PROJECT_STAGES.includes(getStage())?getStage():"",filter="all";
  main.innerHTML=back("home","ホーム")+page("未来社会の探究ラボ","12の架空の課題から、仕事・AI・自分の学びをつなごう。")+'<p class="project-note">AIの利用実績や将来の雇用を保証するものではありません。人の確認が必要な場面を考える、外部AIを使わない学習教材です。学年は目安。自由に選べます。</p><div class="project-filter" role="group" aria-label="学年で絞る">'+[["","すべての学年"],...PROJECT_STAGES.map(s=>[s,STAGE_LABELS[s]])].map(([v,l])=>button(l,"grade",v,v===grade)).join("")+'</div><div class="project-filter" role="group" aria-label="記録で絞る">'+[["all","すべて"],...Object.entries(statusLabel)].map(([v,l])=>button(l,"filter",v,v===filter)).join("")+'</div><p id="project-count" aria-live="polite"></p><div class="project-grid" id="project-grid"></div><div class="row">'+link("project-records","自分の記録を見る →")+link("project-teachers","先生・保護者向け教材 →")+'</div>';
  function draw(){
   const list=projectList(state(),grade,filter);
   main.querySelector("#project-count").textContent=list.length+" / "+PROJECTS.length+"テーマ";
   main.querySelector("#project-grid").innerHTML=list.map(p=>'<article class="card project-card">'+media(jobs(p).find(j=>j.image?.status==="approved"))+'<small>'+esc(p.category)+' ／ '+statusLabel[projectStatus(state(),p.id)]+'</small><h2>'+esc(name(p))+'</h2><p>'+esc(p.intro)+'</p><div class="project-roles">'+jobs(p).map(j=>'<span>'+title(j)+'</span>').join("")+'</div>'+link("project/"+p.id,"探究を始める →","guide-primary")+'</article>').join("")||"<p>この条件のテーマはありません。</p>";
   main.querySelectorAll('[data-project-action="grade"],[data-project-action="filter"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===(b.dataset.projectAction==="grade"?grade:filter))));
  }
  main.querySelectorAll("[data-project-action]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.projectAction==="grade")grade=b.dataset.value;else filter=b.dataset.value;draw();}));draw();
 }
 function task(id){
  const p=projectById(id);if(!p)return missing();const d=projectDraft(p,state().drafts[id]);
  const cards=jobs(p).map(j=>'<article class="card project-job">'+media(j)+'<h3>'+title(j)+'</h3>'+link("job/"+j.id,"図鑑で調べる →")+(deep(j.id)?link("job-deep/"+j.id,"職場を探検する →"):"")+button("調べた", "review",j.id,d.reviewed.includes(j.id))+'</article>').join("");
  main.innerHTML=back("projects","探究ラボ")+page(esc(name(p)),esc(p.intro))+'<p class="project-note">架空の学習課題です。実際の専門判断やAIの利用可否を示しません。役割の選択に点数や適性判定はありません。</p><section class="project-section"><h2>1. 仕事を調べる</h2><p>3つの仕事を図鑑で見て、分かったことを考えよう。</p><div class="project-job-grid">'+cards+'</div>'+link(p.route,"関連する仕事を体験する →","guide-primary")+'</section><section class="project-section"><h2>2. AIと人の役割を考える</h2><p>作業ごとに中心になる役割を選ぼう。どの選択でも人の確認や責任が大切です。</p>'+p.tasks.map((t,i)=>'<fieldset class="project-task"><legend>'+String(i+1)+'. '+esc(t.label)+'</legend><div class="project-filter">'+PROJECT_ROLES.map(([v,l])=>button(l,"role",v,d.roles[i]===v,i)).join("")+'</div><div class="project-feedback" id="project-feedback-'+i+'"></div></fieldset>').join("")+'</section><section class="project-section"><h2>3. 自分の学びにつなげる</h2><p>調べた資料や、自分の考え、次にしたいことを残そう。名前・学校・住所などの個人情報は書かないでね。</p><div class="row">'+link("study","学びの地図 →")+link("path","進路の地図 →")+link("future","未来の仕事図鑑 →")+link("career-map","未来マップ →")+'</div>'+PROJECT_FIELDS.map(([k,l])=>'<label class="project-field" for="project-'+k+'">'+esc(l)+'<textarea id="project-'+k+'" rows="4" maxlength="1200" data-project-field="'+k+'">'+esc(d[k])+'</textarea></label>').join("")+'<p id="project-storage" role="status"></p><p id="project-ready" aria-live="polite"></p><button type="button" id="project-save" class="guide-primary">考えを記録する →</button></section><section id="project-result"></section><div class="row">'+link("project-sheet/"+id,"白紙ワークシート →")+link("project-lesson/"+id,"先生用指導案 →")+'</div>';
  main.insertAdjacentHTML("afterbegin",'<aside class="card project-guide no-print"><p>図鑑や体験を調べた後、この探究へ戻る案内を表示できます。</p><button type="button" class="project-choice" id="project-guide-toggle"></button></aside>');
  const guide=main.querySelector("#project-guide-toggle");
  const showGuide=()=>{const active=state().active===id;guide.setAttribute("aria-pressed",String(active));guide.textContent=active?"案内中 ✓（終了する）":"この探究の案内をオンにする";};
  guide.addEventListener("click",()=>{setState(setProjectGuide(state(),state().active===id?"":id));showGuide();});showGuide();
  function draw(){
   const v=projectDraft(p,state().drafts[id]),r=state().results[id];
   main.querySelectorAll('[data-project-action="review"]').forEach(b=>{const yes=v.reviewed.includes(b.dataset.value);b.setAttribute("aria-pressed",String(yes));b.textContent=yes?"✓ 調べた（取り消す）":"調べた";});
   main.querySelectorAll('[data-project-action="role"]').forEach(b=>b.setAttribute("aria-pressed",String(v.roles[Number(b.dataset.index)]===b.dataset.value)));
   p.tasks.forEach((t,i)=>{const box=main.querySelector("#project-feedback-"+i);box.innerHTML=v.roles[i]?'<p><b>AIが補助できること：</b>'+esc(t.ai)+'</p><p><b>人が確認すること：</b>'+esc(t.human)+'</p>':"";});
   const count=v.roles.filter(Boolean).length;
   main.querySelector("#project-save").disabled=count!==p.tasks.length;
   main.querySelector("#project-ready").textContent=count+" / "+p.tasks.length+"場面を選択済み。"+(count===p.tasks.length?"記録できます。":"あと "+(p.tasks.length-count)+"場面。");
   main.querySelector("#project-storage").textContent=storageOK()?"途中の選択はこの端末に保存されます。":"端末に保存できません。設定からバックアップしてください。";
   main.querySelector("#project-result").innerHTML=r?'<article class="card project-saved"><h2>前回保存した探究</h2><p>'+esc(r.date||"日付未記録")+'</p><p>役割の選択 '+r.roles.length+'件・調べた職業 '+r.reviewed.length+'件</p>'+PROJECT_FIELDS.map(([k,l])=>'<h3>'+esc(l)+'</h3><p class="project-output">'+esc(r[k]||"未記入")+'</p>').join("")+link("project-paper/"+id,"保存レポートを印刷する →","guide-primary")+link("project-records","記録一覧へ →")+'<p>再度保存するまで、前回の記録は変わりません。</p></article>':"";
  }
  main.querySelectorAll("[data-project-action]").forEach(b=>b.addEventListener("click",()=>{setState(editProject(state(),id,b.dataset.projectAction,b.dataset.value,b.dataset.index===undefined?undefined:Number(b.dataset.index)));draw();}));
  main.querySelectorAll("[data-project-field]").forEach(el=>el.addEventListener("input",()=>{setState(editProject(state(),id,el.dataset.projectField,el.value));main.querySelector("#project-storage").textContent=storageOK()?"途中の記述はこの端末に保存されます。":"端末に保存できません。設定からバックアップしてください。";}));
  main.querySelector("#project-save").addEventListener("click",()=>{const next=saveProject(state(),id,new Date().toLocaleDateString("ja-JP"));if(next===state())return;setState(next);draw();const result=main.querySelector("#project-result");result.setAttribute("tabindex","-1");result.focus({preventScroll:true});result.scrollIntoView({block:"nearest"});});draw();
 }
 function records(){
  const list=PROJECTS.filter(p=>projectStatus(state(),p.id)!=="new");
  main.innerHTML=back("saved","未来の記録")+page("探究の記録","保存した考えや下書きを見返そう。")+'<div class="project-grid">'+list.map(p=>'<article class="card project-card"><small>'+statusLabel[projectStatus(state(),p.id)]+'</small><h2>'+esc(name(p))+'</h2>'+link("project/"+p.id,"記録を見直す →","guide-primary")+(state().results[p.id]?link("project-paper/"+p.id,"保存レポート →"):"")+'</article>').join("")+'</div>'+(list.length?"":"<p>まだ記録がありません。</p>")+link("projects","探究テーマを選ぶ →","guide-primary");
 }
 const field=(l,v,blank=false)=>'<section class="project-paper-field"><h2>'+esc(l)+'</h2>'+(blank?'<div class="project-lines" aria-label="記入欄"></div>':'<p class="project-output">'+esc(v||"未記入")+'</p>')+'</section>';
 const printBar=(r,l)=>'<div class="row no-print">'+back(r,l)+'<button type="button" class="guide-primary" id="project-print">印刷・PDF保存</button></div>';
 const bindPrint=()=>main.querySelector("#project-print").addEventListener("click",()=>window.print());
 function paper(id,blank){
  const model=projectPaper(state(),id,blank);if(!model)return missing();const {project:p,record:r}=model;
  main.innerHTML=printBar("project/"+id,"探究に戻る")+'<article class="project-paper"><div class="eyebrow">MIRAI / FUTURE PROJECT</div><h1>'+esc(p.title)+'</h1><p>'+esc(blank?"白紙ワークシート":"保存した探究レポート ／ "+(r.date||"日付未記録"))+'</p><p>'+esc(p.intro)+'</p><section><h2>関連する仕事</h2><p>'+jobs(p).map(j=>esc(j.name)+(r?.reviewed.includes(j.id)?"（調べた）":"")).join(" ／ ")+'</p></section>'+p.tasks.map((t,i)=>field(t.label, r?PROJECT_ROLES.find(x=>x[0]===r.roles[i])?.[1]:"",blank)).join("")+PROJECT_FIELDS.map(([k,l])=>field(l,r?.[k],blank)).join("")+'<small>架空の教材。氏名や学校名を記入する必要はありません。学習者の適性や成績を判定しません。</small></article>';bindPrint();
 }
 function teachers(){
  main.innerHTML=back("school","学校・探究")+page("先生・保護者向け 未来探究教材","授業準備・家庭学習に使える12テーマ。学年を選んで印刷できます。")+'<section class="card"><h2>授業・家庭での使い方</h2><p>児童の興味に合わせて課題を選択 → 図鑑・体験で調査 → 役割を考える → 振り返りと発表。紙だけでも取り組めます。家庭では短い会話と一つの仕事調べから始められます。</p><p>指導案は独自の提案で正式な教科配当ではありません。児童の名前を入力させず、共有端末では保存の扱いに注意してください。ブラウザーの印刷からPDF保存できます。</p></section><div class="project-grid">'+PROJECTS.map(p=>'<article class="card project-card"><small>'+esc(p.subjects)+'</small><h2>'+esc(p.title)+'</h2><p>'+esc(p.goal)+'</p><div class="row">'+link("project-lesson/"+p.id,"学年別指導案・見取り →","guide-primary")+link("project-sheet/"+p.id,"白紙教材 →")+link("project/"+p.id,"学習画面 →")+'</div></article>').join("")+'</div>';
 }
 function lesson(id,initialStage){
  const p=projectById(id);if(!p)return missing();let grade=PROJECT_STAGES.includes(initialStage)?initialStage:PROJECT_STAGES.includes(getStage())?getStage():"p56";
  main.innerHTML=printBar("project-teachers","教材一覧")+'<div class="project-filter no-print" role="group" aria-label="指導案の学年">'+PROJECT_STAGES.map(s=>button(STAGE_LABELS[s],"lesson-stage",s,grade===s)).join("")+'</div><article class="project-paper" id="project-lesson-paper"></article>';bindPrint();
  function draw(){
   const l=projectLesson(id,grade);
   main.querySelector("#project-lesson-paper").innerHTML='<div class="eyebrow">MIRAI / TEACHER PACK</div><h1>'+esc(p.title)+'</h1><p>'+esc(l.label)+' ／ '+l.minutes+'分の指導案例 ／ '+esc(p.subjects)+'</p><h2>目標</h2><p>'+esc(p.goal)+'</p><h2>教材・準備</h2><p>職業図鑑・関連体験・白紙ワークシート。端末がない場合は紙に3つの職業と役割を書いて話し合う。資料は出どころを確かめる。</p><h2>学習の流れ</h2><ol>'+l.activities.map(a=>'<li>'+a.minutes+'分：'+esc(a.text)+'</li>').join("")+'</ol><h2>問いの例</h2><ul>'+p.tasks.map(t=>'<li>'+esc(t.label)+'：人は何を確かめるとよいか？</li>').join("")+'</ul><h2>見取りの観点（評定ではない）</h2>'+l.rubric.map(([label,a,b,c])=>'<section class="project-rubric"><h3>'+esc(label)+'</h3><p>気づき：'+esc(a)+'</p><p>説明：'+esc(b)+'</p><p>深める：'+esc(c)+'</p></section>').join("")+'<h2>家庭での対話</h2><p>どの仕事が気になった？ その人は誰を支えている？ 次に何を調べたい？</p><small>発達段階別の独自教材例。学習状況に合わせて調整し、正式な単元配当や評定に用いない。</small>';
   main.querySelectorAll('[data-project-action="lesson-stage"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===grade)));
  }
  main.querySelectorAll('[data-project-action="lesson-stage"]').forEach(b=>b.addEventListener("click",()=>{grade=b.dataset.value;draw();}));draw();
 }
 function gallery(){
  const all=getJobs(),approved=all.filter(j=>j.image?.status==="approved"),deepCount=deepVisualCounts(),videos=approvedVideos(undefined,all.map(j=>j.id)),assets=DEEP_VISUALS.filter(x=>hasVisual(x.id));let selected="all",kind="all",query="";
  main.innerHTML=back("projects","探究ラボ")+page("職場イラスト・観察ギャラリー","仕事をする場所、場面、道具の細部を調べよう。AI制作イラストは写真ではありません。")+'<p class="project-note">職業イラスト '+approved.length+' / '+all.length+'件 ／ 職場・場面・道具の専用画像 '+deepCount.approved+' / '+deepCount.total+'件。審査前・未登録の素材は表示しません。</p><section class="card visual-gallery-panel"><div class="eyebrow">01 / WORKPLACE GALLERY</div><h2>職場・場面・道具のイラスト</h2><label for="visual-gallery-search" class="project-field">職業・場面・道具名を検索<input type="search" id="visual-gallery-search" placeholder="パン、教室、道具など" autocomplete="off"></label><div class="project-filter" role="group" aria-label="画像の種類">'+[["all","すべて"],["place","職場全体"],["scene","仕事の場面"],["tool","道具"]].map(([k,l])=>'<button type="button" class="project-choice" data-visual-kind="'+k+'" aria-pressed="'+(kind===k)+'">'+esc(l)+'</button>').join("")+'</div><details class="visual-job-filter"><summary>職業で絞り込む</summary><div class="project-filter">'+[["all","すべての職業"],...JOB_DEEP_PROFILES.map(p=>[p.job,getJob(p.job).name])].map(([id,l])=>'<button type="button" class="project-choice" data-visual-job="'+id+'" aria-pressed="'+(selected===id)+'">'+esc(l)+'</button>').join("")+'</div></details><p id="visual-gallery-count" role="status"></p><div id="visual-gallery-results" class="project-grid"></div></section><section class="card"><div class="eyebrow">02 / JOB PORTRAITS</div><h2>職業イラスト</h2><div class="project-grid">'+(approved.map(j=>'<article class="card project-card">'+art(j)+'<h3>'+title(j)+'</h3>'+link("job/"+j.id,"職業図鑑 →")+link("job-visual/"+j.id,"拡大して観察 →")+(deep(j.id)?link("job-deep/"+j.id,"職場を観察する →"):"")+'</article>').join("")||"<p>承認済み職業イラストはまだありません。</p>")+'</div></section><section class="card"><div class="eyebrow">03 / CAREER VIDEO</div><h2>職場紹介動画（'+videos.length+'件）</h2><div class="project-grid project-video-grid">'+(videos.map(v=>careerVideoMarkup(v,{jobLink:true})).join("")||"<p>承認済みの動画はまだありません。職場図鑑やイラストから学べます。</p>")+'</div></section><section class="card"><h2>画像が未掲載の職場も、文章で観察できる</h2><div class="project-grid">'+JOB_DEEP_PROFILES.map(p=>{const j=getJob(p.job),c=deepVisualCounts(p.job);return '<article class="card project-card"><h3>'+title(j)+'</h3><p>専用画像 '+c.approved+' / '+c.total+'件掲載</p>'+link("workplace-observe/"+p.job,"観察する →","guide-primary")+link("job-deep/"+p.job,"職場探検 →")+'</article>';}).join("")+'</div></section>';
  function draw(){
   const q=query.normalize("NFKC").toLowerCase().trim();
   const rows=assets.filter(x=>{const j=getJob(x.job),a=visualAsset(x.id);return (selected==="all"||x.job===selected)&&(kind==="all"||x.kind===kind)&&(!q||[j?.name,j?.kana,a.label].some(v=>String(v||"").normalize("NFKC").toLowerCase().includes(q)));});
   main.querySelector("#visual-gallery-count").textContent=rows.length+" / "+assets.length+"点の承認済み専用画像";
   main.querySelector("#visual-gallery-results").innerHTML=rows.map(x=>{const a=visualAsset(x.id),j=getJob(x.job),profile=JOB_DEEP_PROFILES.find(p=>p.job===x.job),stop=x.kind==="place"?"place":x.kind==="scene"?"scene-"+(x.index+1):"tool-"+(profile.tools.findIndex(t=>t.id===x.tool)+1);return '<article class="card visual-gallery-card"><a href="#job-deep-visual/'+x.id+'" class="visual-gallery-art">'+deepArt(x.id)+'</a><h3>'+esc(a.label)+'</h3><p>'+title(j)+' ／ '+esc(x.kind==="place"?"職場全体":x.kind==="scene"?"仕事の場面":"道具")+'</p>'+link("job-deep-visual/"+x.id,"拡大して観察 →","guide-primary")+link("workplace-observe/"+x.job+"/"+stop,"観察カードへ →")+'</article>';}).join("")||'<div class="visual-gallery-empty"><strong>'+(assets.length?"この条件の画像はありません。":"専用イラストはまだ掲載されていません。")+'</strong><p>画像がなくても、職場や道具の説明を読んで観察できます。</p>'+link("workplace-observations","職場観察へ →","guide-primary")+'</div>';
   main.querySelectorAll("[data-visual-kind]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.visualKind===kind)));
   main.querySelectorAll("[data-visual-job]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.visualJob===selected)));
  }
  main.querySelector("#visual-gallery-search").addEventListener("input",e=>{query=e.target.value;draw();});
  main.querySelectorAll("[data-visual-kind]").forEach(b=>b.addEventListener("click",()=>{kind=b.dataset.visualKind;draw();}));
  main.querySelectorAll("[data-visual-job]").forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.visualJob;draw();}));draw();
 }
 function returnMarkup(route){
  const p=projectReturn(getState(),route);
  return p?'<aside class="tour-return project-return no-print"><span>探究中：'+esc(name(p))+'</span>'+link("project/"+p.id,"探究に戻る →","guide-primary")+'</aside>':"";
 }
 return {panel,hub,task,records,paper,teachers,lesson,gallery,returnMarkup};
}
