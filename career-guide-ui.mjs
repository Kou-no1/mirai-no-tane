import {TOUR_STAGE_RECOMMENDATIONS,tourById} from "./career-tour.mjs";
import {WORK_LAB_GUIDE,workTask,savedWorkResult,describeWorkResult} from "./work-lab.mjs";
import {CAREER_GUIDE,guideStage,guideCourse,guideProgress,nextGuideCourse,guideReflection,guidePortfolio,guideReturnAllowed,guideWorkEvidence,GUIDE_PROMPTS,REFLECTION_LIMIT} from "./career-guide.mjs";
export function createCareerGuideUI({main,esc,page,getState,getJob,art,missing,saveReflection,storageOK}){
 const low=stage=>["p12","p34"].includes(stage);
 const label=(stage,a,b)=>low(stage)?a:b;
 const link=(href,text,cls="")=>'<a class="'+cls+'" href="'+href+'">'+esc(text)+'</a>';
 const btn=(text,action,id,cls="",pressed)=>'<button type="button" class="'+cls+'" data-action="'+action+'" data-id="'+esc(id)+'"'+(pressed===undefined?"":' aria-pressed="'+pressed+'"')+'>'+esc(text)+'</button>';
 const gradeCards=selected=>'<div class="guide-grade-grid" role="group" aria-label="学年・発達段階">'+CAREER_GUIDE.map(g=>btn(g.label+(g.id===selected?" ✓":""),"guide-stage",g.id,"guide-grade",g.id===selected)).join("")+'</div>';
 const current=getStage=>guideStage(getStage);
 function homeMarkup(){
  const state=getState(),g=current(state.stage),p=g?guideProgress(state.careerGuide,g.id):null,c=p?.last&&guideCourse(p.last);
  return '<section class="guide-home"><div class="guide-home-title"><h2>'+(!g?"なんねんせい？":esc(g.label)+"向けの おすすめ")+'</h2><p>学年に合う学びを選ぼう。自由に探検してもいいよ。</p></div>'+gradeCards(state.stage)+(g?'<div class="guide-home-actions">'+(c&&!p.done.includes(c.id)?btn("つづきから："+c.title,"guide-start",c.id,"guide-primary"):link("#career-guide/"+g.id,p.done.length===g.courses.length?"おすすめをもう一度見る →":"おすすめコースを見る →","guide-primary"))+'</div>':"")+'<p class="guide-free">学年を選ばず、下の「今日、何をしてみたい？」から始められます。</p></section>';
 }
 function show(id){
  const state=getState(),g=guideStage(id||state.stage);
  if(id&&!g)return missing();
  if(!g){main.innerHTML=link("#home","← ホーム","future-back")+page("学年から学び方を選ぶ","学年は目安。自由な職業探究もできます。")+gradeCards(state.stage)+link("#home","学年を選ばず始める →","career-secondary");return;}
  const p=guideProgress(state.careerGuide,g.id),next=nextGuideCourse(state.careerGuide,g.id),portfolio=guidePortfolio(state.careerGuide,g.id);
  main.innerHTML=link("#home","← ホーム","future-back")+page(g.label+"のおすすめ探究",g.title)+'<p>'+esc(g.description)+'</p>'+gradeCards(state.stage)+'<p class="guide-caution">発達段階に合わせたおすすめで、正式な教科単元の配当や学校の今の学習内容を示すものではありません。好きな順番で学べます。</p><section class="guide-progress"><strong>'+p.done.length+' / '+g.courses.length+'件を振り返り済み</strong><p>発見・考えの記録 '+portfolio.written+'件。学力や適性の判定はしません。</p>'+link("#career-portfolio/"+g.id,"この学年の学習ポートフォリオ →","career-secondary")+'</section><div class="guide-course-grid">'+g.courses.map((c,i)=>{const j=getJob(c.job),done=p.done.includes(c.id),resuming=p.last===c.id&&!done,isNext=next?.id===c.id;return '<article class="guide-course '+(isNext?"guide-next":"")+'">'+(j?.image?.status==="approved"?art(j):"")+'<div class="guide-course-copy"><div class="eyebrow">STEP '+(i+1)+(isNext?" / おすすめ":done?" / 振り返り済み":"")+'</div><h2>'+esc(c.title)+'</h2><p>'+esc(c.description)+'</p><p class="guide-goal"><b>'+label(g.id,"できるように なりたいこと","学びの目標")+'</b><br>'+esc(c.goal)+'</p><p class="guide-task"><b>やってみよう</b><br>'+esc(GUIDE_PROMPTS[c.id].task)+'</p>'+btn(resuming?"つづきから →":done?"もう一度学ぶ →":"この学びを始める →","guide-start",c.id,isNext||resuming?"guide-primary":"career-secondary")+(WORK_LAB_GUIDE[c.id]?btn("体験："+workTask(WORK_LAB_GUIDE[c.id]).name+" →","guide-lab",c.id,"career-secondary"):"")+link("#career-reflect/"+c.id,portfolio.courses[i].hasReflection?"記録を見直す →":"発見したことを記録する →","career-secondary")+btn(done?"✓ 振り返り済み（取り消す）":"振り返り済みにする（記述なしでも可）","guide-done",c.id,"guide-done",done)+'</div></article>';}).join("")+'</div><section class="guide-other"><h2>自由に学ぶ・ほかの学び</h2><div class="row">'+link("#interests","好きなことから探す →","career-secondary")+link("#library","職業図鑑を調べる →","career-secondary")+link("#saved","自分の記録を見る →","career-secondary")+'</div></section><section class="card guide-other"><h2>学年別おすすめ周遊</h2><p>いくつかの仕事を体験して、協力を考えよう。学年は目安です。</p><div class="row">'+(TOUR_STAGE_RECOMMENDATIONS[g.id]||[]).map(id=>link("#career-tour/"+id,tourById(id).title+" →","career-secondary")).join("")+'</div></section>';
 }
 function returnMarkup(route){
  const s=getState(),g=guideStage(s.stage);if(!g)return "";
  const p=guideProgress(s.careerGuide,g.id),c=guideCourse(p.last);
  if(!c||p.done.includes(c.id)||!guideReturnAllowed(c.id,route))return "";
  return '<aside class="guide-return"><span>'+esc(g.label)+"おすすめ探究："+esc(c.title)+'</span>'+'<div class="row">'+btn("発見を記録する →","guide-reflect",c.id,"guide-primary")+link("#career-guide/"+g.id,"コースに戻る →","career-secondary")+'</div></aside>';
 }
 function evidenceMarkup(record,label="保存した体験作品"){
  if(!record)return "";
  const d=describeWorkResult(record.taskId,record);if(!d)return "";
  return '<div class="guide-evidence"><strong>'+esc(label)+'：'+esc(d.title)+'</strong><p>確認日：'+esc(d.date||"未記録")+'</p><p class="guide-evidence-plan">'+esc(d.plan)+'</p><p>'+esc(d.metric)+'</p><p class="guide-evidence-note">体験時の考え：'+esc(d.reflection||"未記入")+'</p><small>架空の学習条件で確認した計画です。</small></div>';
 }
 function evidenceEditor(id,s){
  const taskId=WORK_LAB_GUIDE[id];if(!taskId)return "";
  const attached=guideWorkEvidence(s.careerGuide,id),latest=savedWorkResult(s.workLab,taskId),same=!!attached&&!!latest&&JSON.stringify(attached)===JSON.stringify({taskId,...latest});
  return '<section class="card guide-evidence-editor" tabindex="-1"><h2>体験作品を残そう</h2><p>確認した計画を振り返りの文章とは別に保存できます。体験をやり直しても保存した作品は変わりません。</p>'+evidenceMarkup(attached)+(latest&&!same?evidenceMarkup({taskId,...latest},"最新の体験・保存候補"):!latest?"<p>この課題の確認結果はまだありません。</p>":"")+'<div class="row">'+(latest&&!same?btn(attached?"保存した作品を最新の体験に差し替える →":"最新の体験作品を保存する →","guide-attach-work",id,"guide-primary"):same?'<span class="guide-evidence-status">✓ 最新の体験を保存済み</span>':"")+(attached?btn("ポートフォリオから作品を外す","guide-remove-work",id,"career-secondary"):"")+link("#work-task/"+taskId,"体験をする・やり直す →","career-secondary")+(latest?link("#work-report/"+taskId,"最新の体験レポート →","career-secondary"):"")+'</div><p class="muted">作品を外しても元の体験記録や振り返りの文章は消えません。保存は任意です。</p></section>';
 }
 function reflection(id){
  const c=guideCourse(id);if(!c)return missing();
  const g=guideStage(c.stage),prompt=GUIDE_PROMPTS[id],s=getState(),r=guideReflection(s.careerGuide,id),p=guideProgress(s.careerGuide,g.id),done=p.done.includes(id);
  const fields=[["learned",label(g.id,"みつけた こと","分かったこと・発見"),prompt.learned],["evidence",label(g.id,"どうして そう おもった？","理由・根拠"),prompt.evidence],["next",label(g.id,"つぎに やりたいこと","次の学び"),prompt.next]];
  main.innerHTML=link("#career-guide/"+g.id,"← おすすめコース","future-back")+page(label(g.id,"しごと たんけんの きろく","探究の振り返り"),g.label+" / "+c.title)+'<section class="guide-reflect-task"><div class="eyebrow">MY DISCOVERY</div><h2>'+esc(c.title)+'</h2><p>'+esc(prompt.task)+'</p><p><strong>学びの目標：</strong>'+esc(c.goal)+'</p>'+btn("学習画面に戻る →","guide-start",id,"career-secondary")+'</section>'+evidenceEditor(id,s)+'<section class="card guide-reflect-editor"><h2>'+label(g.id,"きづいたことを かこう","自分の言葉で考えを残そう")+'</h2><p>短い言葉でも大丈夫。話して振り返るだけでも学べます。個人名、学校名、連絡先などは書かないでね。</p>'+fields.map(([key,title,question])=>'<div class="guide-reflect-field"><label for="guide-reflect-'+key+'">'+esc(title)+'</label><p id="guide-help-'+key+'">'+esc(question)+'</p><textarea id="guide-reflect-'+key+'" data-guide-field="'+key+'" aria-describedby="guide-help-'+key+'" maxlength="'+REFLECTION_LIMIT+'" rows="4">'+esc(r[key])+'</textarea></div>').join("")+'<p class="muted" id="guide-reflect-storage" role="status"></p>'+btn(done?"記録を確認して次の学びへ →":"振り返りを終えて次の学びへ →","guide-finish",id,"guide-primary")+'<p class="muted">振り返り済みは自分で記録する目印です。記述の有無・内容は成績や職業の適性の判定に使いません。</p><div class="row">'+link("#career-portfolio/"+g.id,"学習ポートフォリオを見る →","career-secondary")+'</div></section>';
  function status(){main.querySelector("#guide-reflect-storage").textContent=storageOK()?"入力内容は端末内に自動保存されます。":"端末に保存できません。設定からバックアップしてください。";}
  main.querySelectorAll("[data-guide-field]").forEach(el=>el.addEventListener("input",()=>{saveReflection(id,el.dataset.guideField,el.value);status();}));status();
 }
 function portfolioPanel(){
  const s=getState().careerGuide,all=CAREER_GUIDE.map(g=>guidePortfolio(s,g.id));
  return '<section class="card guide-portfolio-panel"><h2>探究の学習ポートフォリオ</h2><p>振り返り済み '+all.reduce((a,p)=>a+p.done,0)+'件 ／ 考えを記録したコース '+all.reduce((a,p)=>a+p.written,0)+'件 ／ 保存した体験作品 '+all.reduce((a,p)=>a+p.attached,0)+'件</p>'+link("#career-portfolio","学びの記録を見返す →","career-secondary")+'</section>';
 }
 function portfolio(id,print=false){
  const s=getState(),g=guideStage(id||s.stage||"p56");if(!g)return missing();
  const p=guidePortfolio(s.careerGuide,g.id);
  const fieldLabels=[["learned","分かったこと・発見"],["evidence","理由・根拠"],["next","次の学び"]];
  const entries=p.courses.map((c,i)=>'<article class="guide-portfolio-entry"><small>STEP '+(i+1)+' / '+(c.done?"振り返り済み":c.hasReflection||c.workEvidence?"記録途中":"これから")+'</small><h2>'+esc(c.title)+'</h2><p class="guide-portfolio-goal">学びの目標：'+esc(c.goal)+'</p>'+evidenceMarkup(c.workEvidence)+fieldLabels.map(([k,l])=>'<section class="guide-portfolio-field"><h3>'+esc(l)+'</h3><p>'+esc(c.reflection[k]||"未記入")+'</p></section>').join("")+(print?"":'<div class="row">'+link("#career-reflect/"+c.id,c.hasReflection?"記録を見直す →":"考えを記録する →","career-secondary")+'</div>')+'</article>').join("");
  const chooser='<div class="guide-grade-grid" aria-label="学年別の記録">'+CAREER_GUIDE.map(x=>'<a class="guide-grade" href="#career-portfolio/'+x.id+'" '+(x.id===g.id?'aria-current="page"':"")+'>'+esc(x.label)+(x.id===g.id?" ✓":"")+'</a>').join("")+'</div>';
  if(print){
   main.innerHTML='<div class="no-print guide-paper-toolbar">'+link("#career-portfolio/"+g.id,"← 学習ポートフォリオ","future-back")+page("A4印刷プレビュー","記録した文章が長い場合は複数ページになります。共有・印刷前に個人情報が含まれていないか確認してください。")+'<button class="primary guide-primary" id="guide-portfolio-print" type="button">印刷・PDF保存</button></div><article class="guide-portfolio-paper"><div class="guide-paper-heading"><div class="eyebrow">MANABITANE / CAREER LEARNING PORTFOLIO</div><h1>'+esc(g.label)+'の探究学習記録</h1><p>振り返り済み '+p.done+' / '+p.courses.length+'件 ・ 記述あり '+p.written+'件 ・ 体験作品 '+p.attached+'件</p><p>学習者自身の振り返りです。成績・適性の判定や公式の学習履歴ではありません。</p></div>'+entries+'<p class="guide-paper-foot">まなびたね｜みらいのたね</p></article>';
   main.querySelector("#guide-portfolio-print").addEventListener("click",()=>window.print());return;
  }
  main.innerHTML=link("#saved","← 未来の記録","future-back")+page("学習ポートフォリオ","学年別の記録を見返し、次に学ぶことを考えよう。")+chooser+'<section class="guide-progress"><strong>'+esc(g.label)+' / 振り返り済み '+p.done+'件 ・ 記述あり '+p.written+'件 ・ 体験作品 '+p.attached+'件</strong><p>記述がない振り返りも尊重します。学力や職業適性は判定しません。</p><div class="row">'+link("#career-portfolio-paper/"+g.id,"A4発表・印刷プレビュー →","guide-primary")+link("#career-guide/"+g.id,"おすすめコースへ →","career-secondary")+'</div></section>'+entries;
 }
 return {homeMarkup,show,returnMarkup,reflection,portfolio,portfolioPanel};
}
