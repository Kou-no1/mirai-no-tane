import {passportOverview,savedTourReport} from "./town-passport.mjs";
import {tourById,sourceByRoute} from "./career-tour.mjs";
import {stationKindLabel} from "./town-stations.mjs";
export function createTownPassportUI({main,esc,page,getState,getJob,missing,projectRows=()=>""}){
 const link=(r,l,cls="career-secondary")=>'<a href="#'+r+'" class="'+cls+'">'+esc(l)+'</a>';
 const back=(r,l)=>link(r,"← "+l,"future-back");
 const jobName=id=>esc(getJob(id)?.name||id);
 const note="体験の確認記録です。成績・職業適性・資格を示すものではありません。";
 const dateLabel=date=>date?esc(date):"日付未記録";
 const head=(label,h)=>'<div class="passport-heading"><div class="eyebrow">MANABITANE / CAREER TOWN</div><small>'+esc(label)+'</small><h1>'+esc(h)+'</h1><p>'+esc(note)+'</p></div>';
 function panel(){
  const p=passportOverview(getState());
  return '<section class="card passport-entry"><div class="eyebrow">MY CAREER PASSPORT</div><h2>しごと探検パスポート</h2><p>訪ねた施設、体験した仕事、協力ミッションを一つにまとめよう。</p><div class="passport-metrics"><span>施設 <b>'+p.town.visited+' / '+p.town.places+'</b></span><span>体験 <b>'+p.town.checked+' / '+p.town.total+'</b></span><span>ツアー記録 <b>'+p.recordedTours+' / '+p.tours.length+'</b></span></div>'+link("town-passport","パスポートを開く →","guide-primary")+'</section>';
 }
 function zoneCards(p,print){
  return '<div class="passport-zones">'+p.town.zones.map(z=>'<section class="passport-zone"><h3>'+esc(z.name)+'</h3>'+z.stations.map(s=>'<div class="passport-place"><strong>'+esc(s.place.name)+'</strong><span>'+(s.visited?"訪問済み":"未訪問")+' ／ '+(s.total?s.done+" / "+s.total+"体験記録":"専用体験なし")+'</span>'+(print?"":link("place/"+s.place.id,"施設へ →","passport-small-link"))+'</div>').join("")+'</section>').join("")+'</div>';
 }
 function tourRows(p,print){
  return '<div class="passport-tours">'+p.tours.map(({tour:t,progress:r,saved})=>'<section class="passport-tour-row"><div><h3>'+esc(t.title)+'</h3><p>体験記録 '+r.done+' / '+r.total+'件 ／ '+(saved?"協力の記録あり":"協力の記録なし")+'</p></div>'+(print?"":'<div class="row">'+link("career-tour/"+t.id,"ツアーへ →")+(saved?link("career-tour-report/"+t.id,"保存レポート →"):"")+'</div>')+'</section>').join("")+'</div>';
 }
 function activityRows(p,print){
  const list=p.town.zones.flatMap(z=>z.stations.flatMap(s=>s.activities.filter(a=>a.done).map(a=>({...a,placeName:s.place.name}))));
  if(!list.length)return "<p>まだ体験記録がありません。気になる仕事から始めよう。</p>";
  return '<div class="passport-activities">'+list.map(a=>'<div class="passport-activity"><div><strong>'+jobName(a.job)+'</strong><p>'+esc(a.label)+'</p><small>'+esc(a.placeName)+' ／ '+esc(stationKindLabel(a.kind))+' ／ '+dateLabel(a.date)+'</small></div>'+(print?"":link(a.kind==="work"?"work-report/"+a.id:a.route,a.kind==="work"?"レポート →":"体験を見る →","passport-small-link"))+'</div>').join("")+'</div>';
 }
 function printToolbar(route,desc){return '<div class="no-print passport-toolbar">'+back(route,"もどる")+page("A4印刷プレビュー",esc(desc))+'<button type="button" class="guide-primary" id="passport-print">印刷・PDF保存</button></div>';}
 function printBind(){main.querySelector("#passport-print").addEventListener("click",()=>window.print());}
 function passport(print=false){
  const p=passportOverview(getState());
  const content='<div class="passport-metrics"><span>訪問施設 <b>'+p.town.visited+' / '+p.town.places+'</b></span><span>確認した体験 <b>'+p.town.checked+' / '+p.town.total+'</b></span><span>体験記録のある職業 <b>'+p.experienced+' / '+p.occupations+'</b></span><span>協力ミッションの記録 <b>'+p.recordedTours+' / '+p.tours.length+'</b></span></div><section class="passport-section"><h2>1. 訪問した施設</h2>'+zoneCards(p,print)+'</section><section class="passport-section"><h2>2. 周遊ツアーの記録</h2>'+tourRows(p,print)+'</section><section class="passport-section"><h2>3. 確認した体験</h2>'+activityRows(p,print)+'</section>'+projectRows(print);
  if(print){
   main.innerHTML=printToolbar("town-passport","現在の探検状況を印刷できます。個人の振り返り文章は含めません。記録が多い場合は複数ページになります。")+'<article class="passport-paper">'+head("探検記録の一覧","わたしのしごと探検パスポート")+content+'<p class="passport-foot">まなびたね｜みらいのたね</p></article>';printBind();return;
  }
  main.innerHTML=back("explore","しごと探検タウン")+page("しごと探検パスポート","いままでの探検を見返し、次に体験したい仕事を見つけよう。")+'<p class="passport-note">'+esc(note)+' 既存の保存記録を読み取って表示し、この画面から記録を書き換えません。</p><div class="row">'+link("town-passport-paper","A4パスポートを印刷 →","guide-primary")+link("town-tickets","次の体験を探す →")+link("career-collection","職業カードへ →")+'</div>'+content;
 }
 function roles(t){
  return '<div class="passport-role-grid">'+t.stops.map((s,i)=>{const activity=sourceByRoute(s.source);return '<section><small>ROLE '+(i+1)+'</small><h3>'+jobName(activity.job)+'</h3><p><strong>'+esc(s.role)+'</strong></p><p>'+esc(s.why)+'</p></section>';}).join("")+'</div>';
 }
 function report(id,blank=false){
  const t=tourById(id);if(!t)return missing();
  const saved=blank?null:savedTourReport(getState(),id);
  if(!blank&&!saved){main.innerHTML=back("career-tour/"+id,"ツアー")+page("協力ミッションの記録がまだありません","ツアーで体験し、協力の問いに答えて記録すると印刷できます。")+link("career-tour-sheet/"+id,"白紙ワークシートを印刷 →");return;}
  const lines='<div class="passport-writing-lines" aria-hidden="true"><i></i><i></i><i></i></div>';
  const questions=blank?t.questions.map((q,i)=>'<section class="passport-question"><h3>'+(i+1)+'. '+esc(q.label)+'</h3>'+lines+'</section>').join(""):saved.questions.map((q,i)=>'<section class="passport-question"><h3>'+(i+1)+'. '+esc(q.label)+'</h3><p>自分の選択：'+esc(q.chosen)+'</p><p><strong>考え方の例：</strong>'+esc(q.example)+'</p><p>'+esc(q.reason)+'</p></section>').join("");
  main.innerHTML=printToolbar("career-tour/"+id,blank?"端末を使わずにも考えられる白紙教材です。保存した文章や回答は転記しません。":"最後に保存した協力ミッションの回答・考えを出力します。印刷・共有前に個人情報がないか確認してください。")+'<article class="passport-paper'+(blank?" passport-blank":"")+'">'+head(blank?"白紙ワークシート":"保存した協力ミッション ／ "+(saved.result.date||"日付未記録"),t.title)+'<p>'+esc(t.intro)+'</p><section class="passport-section"><h2>3つの仕事</h2>'+roles(t)+'</section><section class="passport-section"><h2>仕事のつながりを考える</h2>'+questions+'</section><section class="passport-section"><h2>自分の考え</h2><p>'+esc(t.reflection)+'</p>'+(blank?lines:'<p class="passport-reflection">'+esc(saved.result.reflection||"未記入")+'</p>')+'</section><p class="passport-foot">架空の仕事体験・協力の考え方。実際の職業や専門業務の手順ではありません。まなびたね｜みらいのたね</p></article>';printBind();
 }
 return {panel,passport,report};
}
