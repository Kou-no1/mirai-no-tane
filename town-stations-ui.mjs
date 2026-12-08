import {townOverview,stationOverview,stationKindLabel,suggestedTour} from "./town-stations.mjs";
import {visualMarkup,hasVisual} from "./visuals.mjs";
export function createTownStationsUI({esc,getState,getJob,getStage,art,title}){
 const low=()=>["p12","p34"].includes(getStage());
 const link=(route,text,cls="")=>'<a href="#'+route+'" class="'+cls+'">'+esc(text)+'</a>';
 const approved=id=>{const j=getJob(id);return j?.image?.status==="approved"?art(j):"";};
 const image=p=>hasVisual("town-"+p.id)?visualMarkup("town-"+p.id,{className:"station-photo"}):"";
 function gate(){
  const state=getState(),t=townOverview(state),active=suggestedTour(state);
  const visual=visualMarkup(hasVisual("town-town")?"town-town":"hero-career-town",{className:"station-gate-art",eager:true});
  return '<section class="town-hero station-gate'+(visual?"":" town-hero-text-only")+'"><div><div class="eyebrow">MIRAI TOWN / CAREER ADVENTURE</div><h1>'+(low()?"しごと たんけんタウン":"しごと探検タウン")+'</h1><p>4つの地区、'+t.places+'の施設。気になる仕事を見つけて、自分のペースで体験しよう。</p><div class="station-gate-stats"><span>訪ねた施設 <strong>'+t.visited+' / '+t.places+'</strong></span><span>体験記録 <strong>'+t.checked+' / '+t.total+'</strong></span></div><div class="station-gate-actions">'+link("career-tours",low()?"ツアーを えらぶ →":"周遊ツアーを選ぶ →","station-gate-primary")+link("career-collection",low()?"しごとカードを みる →":"職業カードを見る →","station-gate-secondary")+'</div></div>'+(visual?'<figure>'+visual+'<figcaption>架空の町を表すAI制作イラスト</figcaption></figure>':"")+'</section>'+(active?'<section class="station-resume"><div><div class="eyebrow">CONTINUE YOUR TOUR</div><h2>'+esc(low()?active.tour.easy:active.tour.title)+'</h2><p>体験 '+active.progress.done+' / '+active.progress.total+'件。'+esc(active.next?"次の候補："+active.next.activity.label:active.saved?"保存した協力の記録を見直せます。":"協力ミッションを考えよう。")+'</p></div>'+link("career-tour/"+active.tour.id,"ツアーの続きへ →","guide-primary")+'</section>':"");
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
 return {gate,zones,placePanel};
}
