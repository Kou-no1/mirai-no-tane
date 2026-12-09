import {townOverview,stationOverview,stationKindLabel,suggestedTour,stationForRoute,filterStationActivities} from "./town-stations.mjs";
import {DISTRICTS,PLACES} from "./adventure-data.mjs";
import {visualMarkup,hasVisual} from "./visuals.mjs";
export function createTownStationsUI({main,esc,page,getState,getJob,getStage,art,title}){
 const low=()=>["p12","p34"].includes(getStage());
 const link=(route,text,cls="")=>'<a href="#'+route+'" class="'+cls+'">'+esc(text)+'</a>';
 const approved=id=>{const j=getJob(id);return j?.image?.status==="approved"?art(j):"";};
 const image=p=>hasVisual("town-"+p.id)?visualMarkup("town-"+p.id,{className:"station-photo"}):"";
 function gate(){
  const state=getState(),t=townOverview(state),active=suggestedTour(state);
  const visual=visualMarkup(hasVisual("town-town")?"town-town":"hero-career-town",{className:"station-gate-art",eager:true});
  return '<section class="town-hero station-gate'+(visual?"":" town-hero-text-only")+'"><div><div class="eyebrow">MIRAI TOWN / CAREER ADVENTURE</div><h1>'+(low()?"しごと たんけんタウン":"しごと探検タウン")+'</h1><p>4つの地区、'+t.places+'の施設。気になる仕事を見つけて、自分のペースで体験しよう。</p><div class="station-gate-stats"><span>訪ねた施設 <strong>'+t.visited+' / '+t.places+'</strong></span><span>体験記録 <strong>'+t.checked+' / '+t.total+'</strong></span></div><div class="station-gate-actions">'+link("career-tours",low()?"ツアーを えらぶ →":"周遊ツアーを選ぶ →","station-gate-primary")+link("town-tickets",low()?"たいけんを さがす →":"体験から選ぶ →","station-gate-secondary")+link("career-collection",low()?"しごとカードを みる →":"職業カードを見る →","station-gate-secondary")+link("town-passport",low()?"たんけんパスポート →":"探検パスポートを見る →","station-gate-secondary")+link("town-projects",low()?"みんなで しごとを する →":"協力プロジェクト →","station-gate-secondary")+'</div></div>'+(visual?'<figure>'+visual+'<figcaption>架空の町を表すAI制作イラスト</figcaption></figure>':"")+'</section>'+(active?'<section class="station-resume"><div><div class="eyebrow">CONTINUE YOUR TOUR</div><h2>'+esc(low()?active.tour.easy:active.tour.title)+'</h2><p>体験 '+active.progress.done+' / '+active.progress.total+'件。'+esc(active.next?"次の候補："+active.next.activity.label:active.saved?"保存した協力の記録を見直せます。":"協力ミッションを考えよう。")+'</p></div>'+link("career-tour/"+active.tour.id,"ツアーの続きへ →","guide-primary")+'</section>':"");
 }
 function zones(){
  const t=townOverview(getState());
  return '<section class="station-zones"><div class="row space"><h2>どの地区へ行く？</h2><span class="muted">架空の町の案内</span></div><p>施設のカードから、そこで働く人や体験できる仕事へ進めます。</p><div class="station-zone-grid">'+t.zones.map(z=>'<section class="station-zone zone-'+z.id+'"><div class="station-zone-heading"><span class="station-zone-number">'+z.copy.number+'</span><div><h3>'+esc(low()?z.copy.easy:z.copy.short)+'</h3><p>'+esc(z.copy.detail)+'</p></div></div><div class="station-facilities">'+z.stations.map(s=>{
   const p=s.place,photo=image(p);
   return '<a class="station-facility place-card" href="#place/'+p.id+'">'+(photo?'<div class="station-photo-wrap">'+photo+'</div>':"")+'<div class="station-facility-copy"><h4>'+esc(low()?p.kana:p.name)+'</h4><p>'+esc(p.summary)+'</p><small>'+p.jobs.length+'職業の例'+(s.total?" ／ 体験 "+s.total+"件":"")+'</small><span class="station-visit">'+(s.visited?"✓ 訪問済み":"これから")+(s.total?" ・ "+s.done+"/"+s.total+"記録":"")+'</span><span class="station-facility-cta">施設へ入る →</span></div></a>';
  }).join("")+'</div></section>').join("")+'</div></section>';
 }
 function placePanel(id){
  const s=stationOverview(getState(),id);if(!s)return "";
  const rows=[...s.activities].sort((a,b)=>Number(a.done)-Number(b.done));
  return '<section class="station-experiences"><div class="row space"><h2>'+(low()?"ここで たいけんできる しごと":"この施設で体験できる仕事")+'</h2><span class="muted">'+s.done+' / '+s.total+'件の記録</span></div><p>この町の学習用体験です。実際の施設で働く職業や仕事の内容はさまざまです。</p><div class="station-activity-grid">'+(rows.map(a=>'<article class="card station-activity">'+approved(a.job)+'<div class="station-activity-content"><div class="eyebrow">'+esc(stationKindLabel(a.kind))+' / '+(a.done?"記録あり":"これから")+'</div><h3>'+esc(a.label)+'</h3><p>'+title(getJob(a.job))+'</p><p>'+esc(a.description)+'</p>'+link(a.route,a.done?"もう一度体験する →":"この仕事を体験する →","guide-primary")+link("job/"+a.job,"職業図鑑で調べる →","career-secondary")+'</div></article>').join("")||'<article class="card"><h3>仕事を調べてみよう</h3><p>この施設には専用の体験はまだありません。下の職業図鑑を開いて、どんな仕事があるか調べてみよう。</p></article>')+'</div></section>';
 }
 function tickets(){
  const state=getState();let district="all",status="all";
  const filter=(items,key,value)=>'<div class="ticket-filters" role="group" aria-label="'+(key==="district"?"地区":"記録の状態")+'">'+items.map(([id,label])=>'<button type="button" class="career-secondary ticket-filter" data-ticket-filter="'+key+'" data-ticket-value="'+esc(id)+'" aria-pressed="'+(value===id)+'">'+esc(label)+'</button>').join("")+'</div>';
  main.innerHTML=link("explore","← しごと探検タウン","future-back")+page(low()?"たいけんを さがそう":"体験チケット一覧","町の体験を、仕事や地区、記録の状態から選ぼう。")+'<section class="card ticket-search"><label for="ticket-query">仕事・体験を検索</label><input type="search" id="ticket-query" class="search" placeholder="例：パン、どうぶつ、図書室"><h2>地区を選ぶ</h2>'+filter([["all","すべて"],...DISTRICTS.map(d=>[d.id,d.name])],"district",district)+'<h2>記録の状態</h2>'+filter([["all","すべて"],["new","これから"],["recorded","記録あり"]],"status",status)+'<button type="button" id="ticket-reset" class="career-secondary">絞り込みを解除</button></section><p id="ticket-count" aria-live="polite"></p><div id="ticket-results" class="station-activity-grid"></div>';
  const input=main.querySelector("#ticket-query");
  function draw(){
   const rows=filterStationActivities(state,getJob,input.value,district,status);
   main.querySelector("#ticket-count").textContent=rows.length+"件の体験";
   main.querySelector("#ticket-results").innerHTML=rows.map(a=>'<article class="card ticket-card">'+approved(a.job)+'<div class="eyebrow">'+esc(stationKindLabel(a.kind))+' / '+(a.done?"記録あり":"これから")+'</div><h2>'+esc(a.label)+'</h2><p>'+title(getJob(a.job))+' ／ '+esc(low()?a.station.kana:a.station.name)+'</p><p>'+esc(a.description)+'</p>'+link(a.route,a.done?"もう一度体験する →":"体験を始める →","guide-primary")+link("place/"+a.place,"施設を見る →","career-secondary")+'</article>').join("")||"<p>この条件の体験はありません。別の言葉や地区で探そう。</p>";
   main.querySelectorAll("[data-ticket-filter]").forEach(b=>{const selected=(b.dataset.ticketFilter==="district"?district:status)===b.dataset.ticketValue;b.setAttribute("aria-pressed",String(selected));});
  }
  input.addEventListener("input",draw);
  main.querySelectorAll("[data-ticket-filter]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.ticketFilter==="district")district=b.dataset.ticketValue;else status=b.dataset.ticketValue;draw();}));
  main.querySelector("#ticket-reset").addEventListener("click",()=>{district="all";status="all";input.value="";draw();input.focus();});draw();
 }
 function returnMarkup(route){
  const id=stationForRoute(route),p=PLACES.find(x=>x.id===id);if(!p)return "";
  return '<aside class="station-return"><span>'+esc(low()?p.kana:p.name)+'の体験</span><div class="row">'+link("place/"+id,"施設へ戻る →","career-secondary")+link("town-tickets","ほかの体験を探す →","career-secondary")+'</div></aside>';
 }
 return {gate,zones,placePanel,tickets,returnMarkup};
}
