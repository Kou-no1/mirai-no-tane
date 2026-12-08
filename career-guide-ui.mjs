import {CAREER_GUIDE,guideStage,guideCourse,guideProgress,nextGuideCourse} from "./career-guide.mjs";
export function createCareerGuideUI({main,esc,page,getState,getJob,art,missing}){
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
  const p=guideProgress(state.careerGuide,g.id),next=nextGuideCourse(state.careerGuide,g.id);
  main.innerHTML=link("#home","← ホーム","future-back")+page(g.label+"のおすすめ探究",g.title)+'<p>'+esc(g.description)+'</p>'+gradeCards(state.stage)+'<p class="guide-caution">発達段階に合わせたおすすめで、正式な教科単元の配当や学校の今の学習内容を示すものではありません。好きな順番で学べます。</p><section class="guide-progress"><strong>'+p.done.length+' / '+g.courses.length+'件を振り返り済み</strong><p>できたと思ったら、自分で「振り返り済み」にしよう。学力や適性の判定はしません。</p></section><div class="guide-course-grid">'+g.courses.map((c,i)=>{const j=getJob(c.job),done=p.done.includes(c.id),resuming=p.last===c.id&&!done,isNext=next?.id===c.id;return '<article class="guide-course '+(isNext?"guide-next":"")+'">'+(j?.image?.status==="approved"?art(j):"")+'<div class="guide-course-copy"><div class="eyebrow">STEP '+(i+1)+(isNext?" / おすすめ":done?" / 振り返り済み":"")+'</div><h2>'+esc(c.title)+'</h2><p>'+esc(c.description)+'</p><p class="guide-goal"><b>'+label(g.id,"できるように なりたいこと","学びの目標")+'</b><br>'+esc(c.goal)+'</p>'+btn(resuming?"つづきから →":done?"もう一度学ぶ →":"この学びを始める →","guide-start",c.id,isNext||resuming?"guide-primary":"career-secondary")+btn(done?"✓ 振り返り済み（取り消す）":"振り返り済みにする","guide-done",c.id,"guide-done",done)+'</div></article>';}).join("")+'</div><section class="guide-other"><h2>自由に学ぶ・ほかの学び</h2><div class="row">'+link("#interests","好きなことから探す →","career-secondary")+link("#library","職業図鑑を調べる →","career-secondary")+link("#saved","自分の記録を見る →","career-secondary")+'</div></section>';
 }
 function returnMarkup(route){
  const s=getState(),g=guideStage(s.stage);if(!g)return "";
  const p=guideProgress(s.careerGuide,g.id),c=guideCourse(p.last);
  if(!c||c.route!==route)return "";
  return '<aside class="guide-return"><span>'+esc(g.label)+"おすすめ探究："+esc(c.title)+'</span>'+link("#career-guide/"+g.id,"コースに戻って振り返る →","career-secondary")+'</aside>';
 }
 return {homeMarkup,show,returnMarkup};
}
