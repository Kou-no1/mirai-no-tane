import {entranceOverview,districtOverview,recordedExperience,recordedTour} from "./town-journey.mjs";
import {visualMarkup,hasVisual} from "./visuals.mjs";
export function createTownJourneyUI({main,esc,page,getState,getStage,getJob,art,missing,storageOK}){
 const low=()=>["p12","p34"].includes(getStage()),link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const word=(a,b)=>low()?a:b;
 const name=p=>low()?p.kana:p.name;
 function districtNav(){
  const ids=["life","learning","nature","industry"];
  return '<section class="journey-districts"><h2>'+word("どんな まちへ いこう？","エリアを選んで探検しよう")+'</h2><div class="journey-district-grid">'+ids.map(id=>{const z=districtOverview(getState(),id);return '<a class="journey-district journey-'+id+'" href="#town-zone/'+id+'"><span class="journey-number">'+esc(z.copy.number)+'</span><strong>'+esc(low()?z.copy.easy:z.copy.short)+'</strong><small>'+z.stations.length+'施設 ／ '+z.stations.reduce((n,s)=>n+s.total,0)+'体験</small><span>'+word("エリアへ →","地区へ入る →")+'</span></a>';}).join("")+'</div></section>';
 }
 function district(id){
  const z=districtOverview(getState(),id);if(!z)return missing();
  main.innerHTML=link("explore","← しごと探検タウン","future-back")+page(esc(low()?z.copy.easy:z.copy.short),esc(z.copy.detail))+'<p>この地区でできる仕事の体験を選ぼう。実際の町の配置ではなく、学習用のエリア案内です。</p><div class="journey-zone-grid">'+z.stations.map(s=>{const p=s.place,asset="town-"+p.id;return '<article class="card journey-zone-place">'+(hasVisual(asset)?visualMarkup(asset,{className:"journey-place-image"}):"")+'<div class="eyebrow">'+(s.visited?"訪問済み":"これから")+'</div><h2>'+esc(name(p))+'</h2><p>'+esc(p.summary)+'</p><p>'+s.done+' / '+s.total+'体験記録'+(s.total?"":"（専用体験なし）")+'</p>'+link("place/"+p.id,word("ここへ はいる →","施設へ入る →"),"guide-primary")+'</article>';}).join("")+'</div>'+districtNav();
 }
 function entrance(id){
  const s=entranceOverview(getState(),id);if(!s)return "";
  const [theme,question,easyTheme,easyQuestion]=s.copy;
  return '<section class="journey-arrival"><div class="journey-arrival-label"><span class="journey-stamp" aria-hidden="true">✓</span><div><small>STATION / '+esc(s.place.district.toUpperCase())+'</small><h2>'+esc(name(s.place))+word("へ ようこそ！","へようこそ！")+'</h2></div></div><div class="journey-arrival-body"><h3>'+esc(low()?easyTheme:theme)+'</h3><p>'+esc(low()?easyQuestion:question)+'</p>'+(s.next?'<div class="journey-entry-next"><p>'+word("おすすめの たいけん","体験の候補")+'：<strong>'+esc(s.next.label)+'</strong></p>'+link(s.next.route,s.next.done?word("もういちど やってみる →","もう一度体験する →"):word("たいけんする →","体験を始める →"),"guide-primary")+'</div>':'<p>下の職業図鑑で働く人を調べてみよう。</p>')+(s.tours.length?'<div class="journey-related"><strong>この施設を訪ねるツアー</strong><div class="row">'+s.tours.map(t=>link("career-tour/"+t.id,escText(low()?t.easy:t.title)+" →")).join("")+'</div></div>':"")+link("town-zone/"+s.place.district,"この地区のほかの施設 →")+'</div></section>';
 }
 const escText=v=>String(v??"");
 function receipt(route,fresh=false){
  const old=main.querySelector(".journey-receipt");if(old)old.remove();
  const isTour=route.startsWith("career-tour/"),id=route.split("/")[1];
  const r=isTour?recordedTour(getState(),id):recordedExperience(getState(),route);if(!r)return;
  const item=isTour?r.tour.title:r.activity.label,job=isTour?null:getJob(r.activity.job);
  const anchor=isTour?main.querySelector("#tour-result"):main.querySelector(route.startsWith("work-task/")?"#lab-result":route.startsWith("mission/")?".mission-complete":route.startsWith("game/")?".practice-panel":".sim-reflection");
  if(!anchor)return;
  const title=fresh?(storageOK()?word("きろくできたよ！","探検の記録が増えたよ！"):"結果を確認しました（端末保存不可）"):word("これまでの きろく","体験の記録");
  const artHtml=job?.image?.status==="approved"?art(job):"";
  const next=r.next;
  const text=fresh?(storageOK()?"考えて試したことが、探検の記録になりました。":"端末に保存できません。設定からバックアップしてください。"):"以前の確認記録があります。再挑戦して考えを深めても大丈夫。";
  const mark='<section class="journey-receipt no-print'+(fresh?" journey-receipt-fresh":"")+'" aria-label="体験記録と次の探検">'+(fresh?'<p class="journey-live" role="status">'+esc(title)+'</p>':'<h2>'+esc(title)+'</h2>')+'<div class="journey-receipt-body">'+artHtml+'<div><div class="eyebrow">CAREER PASSPORT / RECORD</div><h3>'+esc(item)+'</h3><p>'+esc(text)+'</p></div></div><div class="journey-next"><small>'+esc(next.reason)+'</small><strong>'+esc(next.label)+'</strong>'+link(next.route,word("つぎの たんけんへ →","次の探検へ →"),"guide-primary")+'</div><div class="row">'+link("town-passport",word("パスポートを みる →","探検パスポートを見る →"))+(isTour?link("career-tour-report/"+id,"協力レポート →"):link("career-collection","職業カードを見る →"))+'</div><p class="muted">記録は体験したことの目印です。成績や職業適性を示しません。</p></section>';
  anchor.insertAdjacentHTML("afterend",mark);
 }
 return {districtNav,district,entrance,receipt};
}
