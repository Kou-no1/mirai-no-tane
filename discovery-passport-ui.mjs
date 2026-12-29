import {passportEntries,passportSummary,passportFilter,PASSPORT_PAGE} from "./discovery-passport.mjs";
export function createPassportUI({main,esc,page,getState,getJobs,title,art}){
 const entries=()=>passportEntries(getState(),getJobs());
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const marks=r=>[["図鑑を読んだ",!!r.read],["職場観察",!!r.observation],["仕事体験",r.experienced>0],["話・探究・振り返り",!!(r.interviews.length||r.research.length||r.reflection)]];
 function panel(){
  const s=passportSummary(entries());return '<section class="card discovery-panel"><div class="eyebrow">MIRAI / DISCOVERY PASSPORT</div><h2>しごと発見パスポート</h2><p>発見した仕事 '+s.jobs+'種類 ／ 保存した職場観察 '+s.observationCards+'カード ／ 仕事体験 '+s.activities+'件</p>'+link("discovery-passport","発見したことを見に行く →","guide-primary")+'</section>';
 }
 function hub(){
  let filter="all",query="",index=0;const rows=entries(),s=passportSummary(rows);
  main.innerHTML=link("saved","← 未来の記録","future-back")+page("しごと発見パスポート","仕事を見つけて、観察して、体験した記録を集めよう。")+'<p class="project-note">今の保存記録から自動で表示します。図鑑を読んだことと体験は別の記録です。点数・順位・適性評価・報酬による制限はありません。観察は説明を読んだ自己申告の保存結果です。</p><div class="discovery-summary">'+[["見つけた仕事",s.jobs+"種類"],["図鑑を読んだ",s.read+"種類"],["職場観察",s.observationCards+"カード"],["仕事体験",s.activities+"件"]].map(([k,v])=>'<div><small>'+esc(k)+'</small><strong>'+esc(v)+'</strong></div>').join("")+'</div><div class="row discovery-links">'+link("library","図鑑で仕事を探す →")+link("workplace-observations","職場観察へ →")+link("games","仕事体験へ →")+'</div><label for="passport-search" class="project-field">発見した仕事を検索<input id="passport-search" type="search" autocomplete="off" placeholder="職業名・かな"></label><div class="project-filter" role="group" aria-label="発見記録を絞る">'+[["all","すべて"],["read","図鑑"],["observation","職場観察"],["experience","仕事体験"],["reflection","話・探究・振り返り"]].map(([k,v])=>'<button type="button" class="project-choice" data-passport-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+esc(v)+'</button>').join("")+'</div><p id="passport-count" aria-live="polite"></p><div class="project-grid" id="passport-grid"></div><div class="row discovery-pagination"><button id="passport-prev" type="button">← 前へ</button><span id="passport-page" aria-live="polite"></span><button id="passport-next" type="button">次へ →</button></div>';
  function draw(){
   const list=passportFilter(rows,filter,query),pages=Math.max(1,Math.ceil(list.length/PASSPORT_PAGE));index=Math.min(index,pages-1);
   main.querySelector("#passport-count").textContent=list.length+" / "+rows.length+"種類";
   main.querySelector("#passport-page").textContent=(index+1)+" / "+pages+"ページ";
   main.querySelector("#passport-prev").disabled=index===0;main.querySelector("#passport-next").disabled=index===pages-1;
   main.querySelector("#passport-grid").innerHTML=list.slice(index*PASSPORT_PAGE,(index+1)*PASSPORT_PAGE).map(r=>'<article class="card passport-card">'+(r.job.image?.status==="approved"?art(r.job):"")+'<h2>'+title(r.job)+'</h2><div class="passport-marks">'+marks(r).map(([l,yes])=>'<span class="passport-mark'+(yes?" passport-mark-on":"")+'">'+esc((yes?"✓ ":"○ ")+l)+'</span>').join("")+'</div><p>観察 '+(r.observation?.count||0)+'カード ／ 仕事体験 '+r.experienced+'件</p><div class="row">'+link("job-history/"+r.job.id,"学びの記録 →","guide-primary")+link("job/"+r.job.id,"職業図鑑 →")+(r.observation?link("workplace-paper/"+r.job.id,"観察レポート →"):"")+'</div></article>').join("")||"<p>まだ該当する発見はありません。好きな仕事を図鑑から調べてみよう。</p>";
   main.querySelectorAll("[data-passport-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.passportFilter===filter)));
  }
  main.querySelector("#passport-search").addEventListener("input",e=>{query=e.target.value;index=0;draw();});
  main.querySelectorAll("[data-passport-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.passportFilter;index=0;draw();}));
  main.querySelector("#passport-prev").addEventListener("click",()=>{index=Math.max(0,index-1);draw();});
  main.querySelector("#passport-next").addEventListener("click",()=>{index++;draw();});draw();
 }
 return {panel,hub};
}
