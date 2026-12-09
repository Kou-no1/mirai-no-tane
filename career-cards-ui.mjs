import {careerCards,careerCard,filterCareerCards} from "./career-cards.mjs";
import {DISTRICT_COPY} from "./town-stations.mjs";
import {MAP_LIMIT} from "./career-map.mjs";
export function createCareerCardsUI({main,esc,page,getState,getJob,getStage,art,title,missing,projectPanel=()=>""}){
 const low=()=>["p12","p34"].includes(getStage()),word=(a,b)=>low()?a:b;
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const status=c=>c.status==="experienced"?word("✓ たいけんの きろくあり","✓ 体験記録あり"):c.status==="discovered"?word("ずかんを よんだ","図鑑を読んだ"):word("これから","これから");
 const districtName=id=>low()?DISTRICT_COPY[id]?.easy:DISTRICT_COPY[id]?.short;
 const description=j=>low()?(j.detail?.easy||j.summary):j.summary;
 function image(c){
  const j=c.job;
  if(j.image?.status==="approved")return '<div class="career-card-image">'+art(j)+'<small>職業のAI制作イラスト</small></div>';
  return '<div class="career-card-text-preview"><small>'+word("しごとの たいけん","体験の内容")+'</small><strong>'+esc(c.next?.label||j.summary)+'</strong><span>'+esc(c.next?.kindLabel||"職業図鑑")+'</span></div>';
 }
 const districtTags=c=>'<div class="career-card-districts">'+c.districts.map(id=>'<span>'+esc(districtName(id))+'</span>').join("")+'</div>';
 const meter=c=>'<div class="career-card-meter"><span>'+c.completed+' / '+c.activities.length+' '+word("たいけんの きろく","体験記録")+'</span><div class="career-card-cells" aria-hidden="true">'+c.activities.map(a=>'<span class="'+(a.done?"recorded":"")+'">'+(a.done?"✓":"○")+'</span>').join("")+'</div></div>';
 const actionRow=c=>c.activities.map(a=>'<a class="career-secondary" href="#'+a.route+'">'+esc((a.done?"✓ ":"＋ ")+a.label+" →")+'</a>').join("");
 function collection(){
  const cards=careerCards(getState(),getJob),experienced=cards.filter(c=>c.completed).length;let filter="all",district="all";
  const filters=(items,key)=>'<div class="career-card-filters" role="group" aria-label="'+(key==="status"?"体験の記録":"地区")+'">'+items.map(([id,label])=>'<button type="button" class="career-secondary" '+(key==="status"?'data-tour-action="filter"':'data-card-district="filter"')+' data-value="'+id+'" aria-pressed="'+(id==="all")+'">'+esc(label)+'</button>').join("")+'</div>';
  main.innerHTML=link("explore","← しごと探検タウン","future-back")+page(word("しごとカードを あつめよう","職業カードコレクション"),"体験できる仕事のカード。気になる仕事を開いて、自分の記録や次の体験を見よう。")+'<section class="career-collection-intro"><div class="career-collection-count"><strong>'+experienced+' / '+cards.length+'</strong><span>体験記録のある職業</span></div><div><p>体験していない仕事も、すべて自由に調べられます。図鑑を読んだだけでは体験済みになりません。</p>'+link("town-passport","探検パスポートを開く →")+'</div></section><section class="card career-card-search"><label for="career-card-query">'+word("しごとを さがす","職業・体験を検索")+'</label><input id="career-card-query" class="search" type="search" placeholder="例：パン、どうぶつ、図書室"><h2>記録から選ぶ</h2>'+filters([["all","すべて"],["experienced","体験記録あり"],["discovered","図鑑を読んだ・未体験"],["new","これから"]],"status")+'<h2>地区から選ぶ</h2>'+filters([["all","全地区"],...Object.keys(DISTRICT_COPY).map(id=>[id,districtName(id)])],"district")+'<button type="button" class="career-secondary" id="career-card-clear">絞り込みを解除</button></section><p id="tour-collection-count" aria-live="polite"></p><div class="career-card-grid" id="tour-collection-grid"></div><p class="tour-note">記録は体験したことの目印です。成績・職業適性・資格を示しません。</p>';
  const input=main.querySelector("#career-card-query");
  function draw(){
   const list=filterCareerCards(cards,input.value,filter,district);
   main.querySelector("#tour-collection-count").textContent=list.length+"種類の職業カード";
   main.querySelector("#tour-collection-grid").innerHTML=list.map(c=>'<article class="tour-collection-card career-collect-card card"><a class="career-collect-open" href="#career-card/'+c.job.id+'">'+image(c)+'<div class="career-collect-copy"><span class="career-card-status status-'+c.status+'">'+esc(status(c))+'</span><h2>'+title(c.job)+'</h2>'+districtTags(c)+meter(c)+'<span class="career-collect-cta">'+word("カードを ひらく →","職業カードを開く →")+'</span></div></a><details class="career-card-direct"><summary>体験・図鑑へ直接進む</summary><div class="tour-activity-list">'+actionRow(c)+link("job/"+c.job.id,"職業図鑑を見る →")+'</div></details></article>').join("")||'<p>この条件のカードはありません。違う言葉や地区で探そう。</p>';
   main.querySelectorAll('[data-tour-action="filter"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===filter)));
   main.querySelectorAll('[data-card-district="filter"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===district)));
  }
  input.addEventListener("input",draw);
  main.querySelectorAll('[data-tour-action="filter"]').forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.value;draw();}));
  main.querySelectorAll('[data-card-district="filter"]').forEach(b=>b.addEventListener("click",()=>{district=b.dataset.value;draw();}));
  main.querySelector("#career-card-clear").addEventListener("click",()=>{filter=district="all";input.value="";draw();input.focus();});draw();
 }
 function detail(id){
  const c=careerCard(getState(),getJob,id);if(!c)return missing();const j=c.job;
  const mapAction=c.onMap?link("career-map","✓ 未来マップに追加済み・開く →"):c.mapFull?link("career-map","未来マップは"+MAP_LIMIT+"件・見直す →"):'<button type="button" class="career-secondary" data-action="map-add" data-id="'+esc(id)+'">この仕事を未来マップに追加 →</button>';
  main.innerHTML=link("career-collection","← 職業カード一覧","future-back")+'<section class="career-card-detail">'+image(c)+'<div class="career-card-detail-copy"><div class="eyebrow">CAREER COLLECTION</div><span class="career-card-status status-'+c.status+'">'+esc(status(c))+'</span><h1>'+title(j)+'</h1><p>'+esc(description(j))+'</p>'+districtTags(c)+meter(c)+'<div class="career-card-keywords">'+(j.tags||[]).map(t=>'<span>'+esc(t)+'</span>').join("")+'</div>'+(c.next?'<div class="career-card-next"><small>'+word("つぎの たいけん","次の体験候補")+'</small><strong>'+esc(c.next.label)+'</strong>'+link(c.next.route,c.next.done?"もう一度体験する →":"体験を始める →","guide-primary")+'</div>':"")+'<div class="row">'+link("job/"+id,"職業図鑑で調べる →")+mapAction+'</div></div></section><section class="career-card-experiences"><h2>'+word("たいけんの きろく","この仕事の体験・記録")+'</h2><p>確認した体験と、これからの体験を見返そう。</p>'+c.activities.map(a=>'<article class="card career-card-activity"><div><div class="eyebrow">'+esc(a.kindLabel)+'</div><h3>'+esc(a.label)+'</h3><p>'+(a.done?"✓ 体験記録あり":"これから")+ (a.done&&a.date?" ／ "+esc(a.date):"")+'</p>'+(a.station?'<p>施設：'+esc(low()?a.station.kana:a.station.name)+'</p>':"")+'</div><div class="row">'+link(a.route,a.done?"もう一度体験 →":"体験する →","guide-primary")+(a.done&&a.kind==="work"?link("work-report/"+a.id,"体験レポート →"):"")+(a.station?link("place/"+a.station.id,"施設へ →"):"")+'</div></article>').join("")+'</section><section class="card career-card-tours"><h2>この仕事とつながるツアー</h2>'+(c.tours.length?c.tours.map(t=>'<article><h3>'+esc(low()?t.easy:t.title)+'</h3><p>'+esc(t.roles.join("・"))+'</p>'+link("career-tour/"+t.id,"ツアーへ →")+'</article>').join(""):"<p>この仕事が登場する専用ツアーはまだありません。ほかのツアーも自由に探検できます。</p>")+link("career-tours","すべてのツアーを見る →")+'</section>'+projectPanel(id)+'<p class="tour-note">カードを開くだけでは学習記録を変更しません。体験の記録は適性・成績ではありません。職業図鑑に情報の確認状況を表示しています。</p>';
 }
 return {collection,detail};
}
