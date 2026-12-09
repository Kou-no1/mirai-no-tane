import {visualMarkup,hasVisual} from "./visuals.mjs";
import {SCHOOL_STAGES,GRADES,PERIODS,WORK_TYPES,LESSONS,MEXT_PASSPORT,formFields} from "./school-data.mjs";
import {MAX_RECORDS,MAX_FIELD,createSchoolRecord,editSchoolField,editSchoolMeta,removeSchoolRecord,importNote,schoolRecordTitle,recordFields,slideCards,gradeLabel,passportTimeline,lessonMinutes,lessonForStage,blankWorksheet} from "./school.mjs";
const link=(href,body,cls="")=>'<a class="'+cls+'" href="'+href+'">'+body+'</a>';
const typeInfo=id=>WORK_TYPES.find(t=>t.id===id);
const stageOf=grade=>SCHOOL_STAGES.find(s=>s.grades.includes(grade));
const fiscalYear=()=>{const d=new Date();return d.getFullYear()-(d.getMonth()<3?1:0);};
const plainDate=()=>new Date().toLocaleDateString("ja-JP");
const lessonLinks={explore:"しごと探検",library:"職業図鑑",compass:"未来コンパス",chains:"仕事のつながり",school:"学校・探究",research:"研究ノート",simulations:"設計ラボ",study:"学びの地図",saved:"未来の記録",compare:"職業比較"};
export function createSchoolUI({main,esc,btn,page,getState,getJobs,getJob,getStage,searchJobs,saveSchool,go,render,say,storageOK,missing}){
 let draft=null,activeKey="",lessonStage=null,slideIndex=0;
 const ids=()=>new Set(getJobs().map(j=>j.id)),school=()=>getState().school;
 const find=id=>school().records.find(r=>r.id===id),stageLabel=s=>SCHOOL_STAGES.find(x=>x.id===s)?.name||"";
 const back=(href="#school",label="学校・探究")=>link(href,"← "+esc(label),"no-print school-back");
 const button=(label,action,attrs="",cls="")=>btn(label,"school-"+action,attrs,cls);
 const printButton=()=>btn("印刷・PDF保存","print","","primary");
 const selected=v=>' aria-pressed="'+Boolean(v)+'"';
 const infoTitle=(t,stage)=>stage==="p12"?t.kana:t.name;
 const recordCard=r=>'<article class="card school-record-card"><span class="eyebrow">'+esc(typeInfo(r.type).name)+'</span><h3>'+link("#school-record/"+r.id,esc(schoolRecordTitle(r,getJob(r.job))))+'</h3><p class="muted">'+esc(gradeLabel(r))+'</p><small>'+esc(r.date)+'</small>'+link("#school-record/"+r.id,"記録を開く →","learning-link")+'</article>';
 function routeChanged(route,id){const key=route+"/"+(id||"");if(key===activeKey)return;activeKey=key;draft=null;slideIndex=0;if(route==="school-lessons")lessonStage=SCHOOL_STAGES.some(s=>s.id===id)?id:getStage();}
 function gradeButtons(grade){return '<div class="school-grade-groups">'+SCHOOL_STAGES.map(s=>'<div class="school-grade-row"><span>'+esc(s.name)+'</span><div class="row">'+s.grades.map(g=>button(esc(GRADES[g]),"grade",'data-id="'+g+'"'+selected(grade===g))).join("")+'</div></div>').join("")+'</div>';}
 function hub(){
  const stage=getStage(),s=school();
  main.innerHTML=page(stage==="p12"?"がっこうで まなぶ":"学校・探究学習","調べる、聞く、体験する、発表する。自分の言葉で学びを記録しよう。")+
  '<section class="school-hero'+(hasVisual("module-school")?"":" school-hero-text-only")+'"><div><div class="eyebrow">CAREER LEARNING / SCHOOL</div><h2>探究の学びを、次の一歩へ。</h2><p>学年別の教材を選び、研究の結果や自分の変化をまとめよう。</p><div class="row">'+link("#school-passport","成長の記録を見る","primary adv-action-link")+link("#school-lessons","先生向け指導案","school-secondary-link")+'</div></div>'+visualMarkup("module-school",{className:"school-hero-visual"})+'</section>'+
  '<a class="classroom-school-feature" href="#school-future"><div class="eyebrow">TEACHER KIT / 2040</div><h2>未来のキャリア授業パッケージ</h2><p>5段階・指導案10本・白紙教材15種・見取り資料。AI時代の仕事と未来職業を探究しよう。</p><span>先生向け教材を開く →</span></a>'+ 
  '<a class="classroom-school-feature town-classroom-feature" href="#school-town"><div class="eyebrow">TEACHER KIT / TEAM PROJECT</div><h2>まちの協働学習パッケージ</h2><p>3題材の45分指導案・4人分の役割カード・投影・発表・個人振り返り。</p><span>協働学習の教材を開く →</span></a>'+
  '<section><h2>教材を選ぶ</h2><div class="grid school-tile-grid">'+WORK_TYPES.map(t=>'<a class="tile school-tile" href="#school-new/'+t.id+'"><div class="school-symbol" aria-hidden="true">'+esc(t.symbol)+'</div><div><h2>'+esc(infoTitle(t,stage))+'</h2><p>'+esc(t.description)+'</p></div></a>').join("")+'</div></section>'+
  '<section class="card"><div class="row space"><div><h2>配布教材・指導案</h2><p>学年別の白紙教材は記録を作らずにA4印刷できます。</p></div>'+link("#school-materials","白紙教材を選ぶ →","learning-link")+'</div>'+link("#school-lessons","45分・50分の授業案（10本） →","learning-link")+'</section>'+
  '<section><div class="row space"><h2>最近の学習記録（'+s.records.length+' / '+MAX_RECORDS+'）</h2>'+link("#school-records","すべて見る →")+'</div><div class="grid">'+(s.records.slice(-6).reverse().map(recordCard).join("")||'<p class="muted">まだ記録はありません。教材を選んで始めよう。</p>')+'</div></section>'+
  '<section class="card school-privacy"><h2>記録について</h2><p>記録はこの端末のブラウザーに保存されます。共有端末では他の人が見られることがあります。個人名・連絡先など、他者を特定できる情報は入力しないでください。学校のルールに従って保存・印刷しましょう。</p><p>キャリア・パスポートは独自の補助シートです。学校指定の様式を置き換えるものではありません。</p><a href="'+MEXT_PASSPORT+'" target="_blank" rel="noopener noreferrer">文部科学省：キャリア・パスポート例示資料（外部） ↗</a></section>';
 }
 function newRecord(id){
  const [type,prefill]=String(id||"").split(":"),t=typeInfo(type);if(!t)return missing();
  if(!draft){const g=SCHOOL_STAGES.find(x=>x.id===getStage())||SCHOOL_STAGES[2];draft={type,grade:g.grades[0],period:"event",year:fiscalYear(),job:getJob(prefill)?.id||"",title:"",query:""};}
  const d=draft,stage=stageOf(d.grade).id;
  main.innerHTML=back()+page(esc(infoTitle(t,stage)),esc(t.description))+
  '<section class="card school-builder"><h2>1. 学年を選ぶ</h2>'+gradeButtons(d.grade)+'<h2>2. 活動の時期</h2><div class="row">'+PERIODS.map(([id,label])=>button(esc(label),"period",'data-id="'+id+'"'+selected(d.period===id))).join("")+'</div><label for="school-year">年度（任意）</label><input id="school-year" class="school-year" type="number" inputmode="numeric" min="2000" max="2200" value="'+esc(d.year??"")+'" placeholder="例：2026"><h2>3. テーマを決める</h2><label for="school-title">題名（任意）</label><input id="school-title" class="search" type="text" maxlength="100" value="'+esc(d.title)+'" placeholder="例：地域の医療を支える仕事">'+
  (type==="passport"?"":'<div class="school-job-picker"><div class="row space"><label for="school-job-search">職業を選ぶ（任意）</label>'+button("職業を指定しない","job",'data-id=""'+selected(!d.job))+'</div><p id="school-job-selected">'+(d.job?"選択中："+esc(getJob(d.job)?.name||""):"職業を選ばず、自由なテーマでも作れます。")+'</p><input id="school-job-search" class="search" type="search" value="'+esc(d.query)+'" placeholder="例：先生、動物、建築"><div id="school-job-options" class="grid compact"></div></div>')+
  '<div class="school-safety"><p>個人名・住所・訪問先担当者の氏名などは入力しないでください。</p>'+(type==="passport"?'<p>年度を越えた自分の成長の記録として使い、必要に応じて学校の様式に転記しましょう。</p>':"")+'</div><div class="row">'+button("教材を作る","create","","primary")+link("#worksheet/"+type+"-"+stage,"この学年の白紙教材を見る","learning-link")+'</div></section>';
  const y=main.querySelector("#school-year");y.addEventListener("input",()=>{const n=Number(y.value);d.year=y.value!==""&&Number.isInteger(n)&&n>=2000&&n<=2200?n:null;});
  const title=main.querySelector("#school-title");title.addEventListener("input",()=>{d.title=title.value;});
  const q=main.querySelector("#school-job-search");if(q){const draw=()=>{const found=searchJobs(getJobs(),d.query).slice(0,12);main.querySelector("#school-job-options").innerHTML=found.map(j=>button(esc(j.name),"job",'data-id="'+esc(j.id)+'"'+selected(d.job===j.id),"school-job-option")).join("")||"<p>別の言葉で探してみよう。</p>";};q.addEventListener("input",()=>{d.query=q.value;draw();});draw();}
 }
 function record(id){
  const r=find(id);if(!r)return missing();const t=typeInfo(r.type),j=getJob(r.job),fields=recordFields(r);
  main.innerHTML=back("#school-records","学習記録一覧")+page(esc(infoTitle(t,r.stage)),esc(gradeLabel(r)))+
  '<section class="card school-editor"><div class="row space"><span class="eyebrow">'+esc(stageLabel(r.stage))+' / '+esc(r.date)+'</span><span class="muted">端末に自動保存</span></div><label for="school-record-title">題名</label><input id="school-record-title" class="search" maxlength="100" value="'+esc(r.title)+'" placeholder="'+esc(j?.name||t.name)+'">'+
  (j?'<div class="school-job-summary"><strong>研究する職業：'+esc(j.name)+'</strong> '+link("#job/"+j.id,"図鑑を見る →")+'</div>':"")+
  (j&&["poster","slides"].includes(r.type)&&getState().notes[j.id]?'<div class="school-import"><p>研究ノートの記述を空欄にだけ転記できます。自分の言葉で見直してから使いましょう。</p>'+button("研究ノートから空欄に転記","import-note",'data-id="'+r.id+'"')+'</div>':"")+
  (r.type==="interview"?'<p class="school-safety">取材・録音・撮影・発表は事前に許可を確認しましょう。相手の個人情報は記録しないようにしてください。</p>':"")+
  fields.map((f,i)=>'<div class="school-editor-field"><label for="school-field-'+f.id+'"><span class="eyebrow">'+String(i+1).padStart(2,"0")+'</span> '+esc(f.label)+'</label><p class="muted">'+esc(f.prompt)+'</p><textarea id="school-field-'+f.id+'" data-school-field="'+f.id+'" rows="'+(r.type==="slides"?3:4)+'" maxlength="'+MAX_FIELD+'" placeholder="'+esc(f.prompt)+'">'+esc(f.value)+'</textarea></div>').join("")+
  '<div class="row school-editor-actions">'+link("#school-paper/"+r.id,r.type==="slides"?"発表資料の印刷プレビュー":"印刷プレビューを見る","primary adv-action-link")+(r.type==="slides"?link("#school-present/"+r.id,"発表を始める →","learning-link"):"")+button("記録を削除","remove",'data-id="'+r.id+'"')+'</div></section>'+
  '<p class="muted">学校指定の形式がある場合は、必要な記述を転記してください。</p>';
  main.querySelector("#school-record-title").addEventListener("input",e=>saveSchool(editSchoolMeta(school(),id,"title",e.target.value,ids())));
  main.querySelectorAll("[data-school-field]").forEach(el=>el.addEventListener("input",()=>saveSchool(editSchoolField(school(),id,el.dataset.schoolField,el.value))));
 }
 function records(){
  const s=school();main.innerHTML=back()+page("学習記録一覧","作成した教材を開いて、続きから学習できます。")+
  '<div class="row space"><p>'+s.records.length+' / '+MAX_RECORDS+'件</p>'+link("#school","新しい教材を作る","primary adv-action-link")+'</div><div class="grid">'+(s.records.slice().reverse().map(recordCard).join("")||'<p>まだ記録はありません。</p>')+'</div>';
 }
 function passport(){
  const list=passportTimeline(school());main.innerHTML=back()+page("成長の記録","学年・年度を越えて、考えや関心、できるようになったことを振り返ろう。")+
  '<section class="card"><p>キャリア・パスポートの補助シートを年度・学年・活動時期ごとに残せます。記録が増えても、自分の夢を早く決める必要はありません。</p>'+link("#school-new/passport","成長の記録を作る","primary adv-action-link")+'</section>'+
  '<section class="school-timeline">'+(list.map(r=>'<article class="card timeline-card"><div class="eyebrow">'+esc(gradeLabel(r))+'</div><h2>'+link("#school-record/"+r.id,esc(schoolRecordTitle(r,getJob(r.job))))+'</h2>'+["goal","growth","next"].map(key=>{const f=recordFields(r).find(x=>x.id===key);return f.value?'<div><h3>'+esc(f.label)+'</h3><p class="reflection-text">'+esc(f.value)+'</p></div>':"";}).join("")+link("#school-paper/"+r.id,"印刷プレビュー →")+'</article>').join("")||'<p>まだ成長の記録はありません。</p>')+'</section><p class="muted">文部科学省の例示資料を参考にした独自補助教材です。学校の様式や対話を大切にしてください。</p>';
 }
 function paperMarkup(type,stage,heading,meta,fields,blank){
  const t=typeInfo(type);
  return '<article class="school-paper paper-'+type+(blank?' paper-blank':'')+'"><div class="paper-header"><span>みらいのたね / '+esc(stageLabel(stage))+'</span><h1>'+esc(heading)+'</h1><p>'+esc(t.name)+'　'+esc(meta||"")+'</p></div>'+
   (blank?'<div class="paper-name">学年・組：________________　名前：________________　日付：____________</div>':"")+
   '<div class="paper-fields">'+fields.map((f,i)=>'<section class="paper-field"><h2><span>'+String(i+1).padStart(2,"0")+'</span> '+esc(f.label)+'</h2>'+(f.value?'<div class="paper-answer">'+esc(f.value)+'</div>':'<p class="paper-prompt">'+esc(f.prompt)+'</p><div class="paper-lines" aria-hidden="true"></div>')+'</section>').join("")+'</div>'+
   (type==="passport"?'<p class="paper-footnote">独自のキャリア・パスポート補助シート。学校指定の様式がある場合はそちらを使用してください。</p>':'<p class="paper-footnote">まなびたね / みらいのたね　自分の言葉で学びを記録しよう。</p>')+'</article>';
 }
 function paper(id){
  const r=find(id);if(!r)return missing();const t=typeInfo(r.type);main.innerHTML='<div class="no-print school-print-toolbar">'+back("#school-record/"+r.id,"編集画面")+'<h2>印刷プレビュー（A4縦）</h2><p>ブラウザーの印刷画面からPDF保存もできます。長い記述は複数ページになることがあります。共有・印刷前に個人情報がないか確認してください。</p><div class="row">'+printButton()+(r.type==="slides"?link("#school-present/"+r.id,"発表モード","learning-link"):"")+'</div></div>'+paperMarkup(r.type,r.stage,schoolRecordTitle(r,getJob(r.job)),gradeLabel(r),recordFields(r),false);
 }
 function materials(){
  const stage=getStage();main.innerHTML=back()+page("A4白紙教材","印刷する学年を選び、配布したい教材を開きましょう。端末の記録は含めません。")+'<div class="grid">'+SCHOOL_STAGES.map(s=>'<article class="card"><h2>'+esc(s.name)+'</h2><div class="school-material-links">'+WORK_TYPES.map(t=>link("#worksheet/"+t.id+"-"+s.id,esc(infoTitle(t,s.id))+" →","learning-link")).join("")+'</div></article>').join("")+'</div>';
 }
 function worksheet(id){
  const [type,stage]=String(id||"").split("-"),w=blankWorksheet(type,stage);if(!w)return missing();const t=typeInfo(type);
  main.innerHTML='<div class="no-print school-print-toolbar">'+back("#school-materials","白紙教材一覧")+'<h2>白紙教材プレビュー</h2><p>A4縦の配布用教材です。記録内容や端末情報は入りません。必要に応じて学校で調整してください。</p>'+printButton()+'</div>'+paperMarkup(type,stage,infoTitle(t,stage),"",w.fields,true);
 }
 function present(id){
  const r=find(id);if(!r||r.type!=="slides")return missing();const cards=slideCards(r),c=cards[slideIndex]||cards[0],heading=schoolRecordTitle(r,getJob(r.job));
  const slide=(s,cls="")=>'<article class="presentation-slide '+cls+'"><div class="slide-header"><span>'+esc(heading)+'</span><span>'+s.number+' / '+cards.length+'</span></div><h2>'+esc(s.title)+'</h2><div class="slide-body">'+(s.body?esc(s.body):'<span class="muted">まだ記述していません。</span>')+'</div><div class="slide-foot">みらいのたね / 職業・探究発表</div></article>';
  main.innerHTML='<div id="presentation-shell" class="school-present-screen no-print">'+back("#school-record/"+r.id,"発表資料の編集")+'<div class="row space presentation-toolbar"><span>'+c.number+' / '+cards.length+'枚</span>'+button("全画面表示","fullscreen")+' '+printButton()+'</div><div id="slide-view" aria-live="polite">'+slide(c)+'</div><div class="row space presentation-toolbar">'+button("← 前へ","prev-slide",slideIndex===0?"disabled":"")+button("次へ →","next-slide",slideIndex===cards.length-1?"disabled":"","primary")+'</div><div class="row slide-dots">'+cards.map((x,i)=>button(String(i+1),"slide",'data-id="'+i+'"'+selected(slideIndex===i))).join("")+'</div></div><div class="slide-print">'+cards.map(s=>slide(s,"print-slide")).join("")+'</div>';
 }
 function lessonsPage(){
  const st=lessonStage||getStage();main.innerHTML=back()+page("先生向け｜授業案","生活科・社会科・総合・特別活動・探究などに活用できる授業例。児童生徒の実態に合わせて調整してください。")+
  '<div class="row school-stage-buttons">'+SCHOOL_STAGES.map(s=>button(esc(s.name),"lesson-stage",'data-id="'+s.id+'"'+selected(st===s.id))).join("")+'</div><div class="grid">'+lessonForStage(st).map(l=>'<article class="card"><span class="eyebrow">'+esc(stageLabel(l.stage))+' · '+lessonMinutes(l)+'分</span><h2>'+esc(l.title)+'</h2><p>'+esc(l.goal)+'</p>'+link("#school-lesson/"+l.id,"指導案を開く →","learning-link")+'</article>').join("")+'</div>'+
  '<section class="card"><h2>未来のキャリア授業</h2><p>仕事会議と未来職業クリエイターを使った2時間の単元。</p>'+link("#school-future/"+st,"学年別パッケージを開く →","learning-link")+'</section><section class="card"><h2>授業での配慮</h2><p>職業や興味を順位付けしない。アプリの回答数を評定に使わない。必要に応じて読み上げ、紙、ペア活動、選択式の回答などを用意する。共有端末や取材時の個人情報に配慮する。</p><a href="'+MEXT_PASSPORT+'" target="_blank" rel="noopener noreferrer">文部科学省の参考資料（外部） ↗</a></section>';
 }
 function lessonPage(id){
  const l=LESSONS.find(x=>x.id===id);if(!l)return missing();
  main.innerHTML='<div class="no-print school-print-toolbar">'+back("#school-lessons/"+l.stage,"指導案一覧")+'<div class="row">'+printButton()+link("#worksheet/"+l.material+"-"+l.stage,"配布教材を見る →","learning-link")+'</div><h3>授業で使うアプリ画面</h3><div class="row">'+l.paths.map(path=>link("#"+path,esc(lessonLinks[path])+" →","school-secondary-link")).join("")+'</div></div>'+
  '<article class="school-paper lesson-paper"><div class="paper-header"><span>みらいのたね / 指導案例</span><h1>'+esc(l.title)+'</h1><p>'+esc(stageLabel(l.stage))+'　'+lessonMinutes(l)+'分</p></div><section class="lesson-section"><h2>本時のねらい</h2><p>'+esc(l.goal)+'</p><p>使用画面：'+l.paths.map(p=>esc(lessonLinks[p])).join("・")+'</p><p>配布教材：'+esc(typeInfo(l.material).name)+'</p></section><section class="lesson-section"><h2>学習活動の流れ</h2><table class="lesson-table"><thead><tr><th>時間</th><th>教師の支援</th><th>児童生徒の活動</th></tr></thead><tbody>'+l.steps.map(s=>'<tr><td>'+s.minutes+'分</td><td>'+esc(s.teacher)+'</td><td>'+esc(s.student)+'</td></tr>').join("")+'</tbody></table></section><section class="lesson-section"><h2>振り返りの問い</h2><p>'+esc(l.reflection)+'</p><h2>見取り・対話の観点</h2><p>'+esc(l.assessment)+'</p><h2>配慮事項</h2><p>学校の教育課程や児童生徒の実態に応じて調整する。端末内の記録の扱い・外部資料の確認・取材先の許可に留意する。選択した職業やコンパスの回答数のみで評価しない。</p></section><p class="paper-footnote">独自の指導案例。学校の実情に合わせて活用してください。</p></article>';
 }
 function show(route,id){switch(route){case "school":hub();break;case "school-new":newRecord(id);break;case "school-record":record(id);break;case "school-records":records();break;case "school-passport":passport();break;case "school-paper":paper(id);break;case "school-materials":materials();break;case "worksheet":worksheet(id);break;case "school-present":present(id);break;case "school-lessons":lessonsPage();break;case "school-lesson":lessonPage(id);break;default:missing();}}
 function action(a,el){
  const id=el.dataset.id,rid=location.hash.slice(1).split("/")[1];
  switch(a){
   case "school-grade":if(draft&&GRADES[id]){draft.grade=id;render();}return;
   case "school-period":if(draft&&PERIODS.some(p=>p[0]===id)){draft.period=id;render();}return;
   case "school-job":if(draft&&(!id||getJob(id))){draft.job=id;render();}return;
   case "school-create":{
    if(!draft)return;const st=stageOf(draft.grade);if(!st)return;const result=createSchoolRecord(school(),{...draft,stage:st.id,date:plainDate()},ids());if(!result.record){say("これ以上記録を作成できません。不要な記録を整理してください。");return;}
    saveSchool(result.school);go("school-record/"+result.record.id);return;}
   case "school-import-note":{const r=find(id);if(!r)return;saveSchool(importNote(school(),id,getState().notes[r.job]));render();if(storageOK())say("研究ノートを空欄に転記しました");return;}
   case "school-remove":if(find(id)&&confirm("この教材の記録を削除しますか？ 研究ノートや他の記録は残ります。")){saveSchool(removeSchoolRecord(school(),id));go("school-records");}return;
   case "school-lesson-stage":if(SCHOOL_STAGES.some(s=>s.id===id)){lessonStage=id;go("school-lessons/"+id);}return;
   case "school-prev-slide":case "school-next-slide":case "school-slide":{const r=find(rid);if(!r||r.type!=="slides")return;const n=a==="school-prev-slide"?slideIndex-1:a==="school-next-slide"?slideIndex+1:Number(id);if(Number.isInteger(n)){slideIndex=Math.max(0,Math.min(slideCards(r).length-1,n));render();}return;}
   case "school-fullscreen":{const shell=main;if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>say("全画面を終了できませんでした"));return;}if(shell?.requestFullscreen){shell.requestFullscreen().catch(()=>say("この環境では全画面表示を利用できません"));}else say("この端末は全画面表示に対応していません。通常表示で発表できます。");return;}
  }
 }
 return {routeChanged,show,action};
}
