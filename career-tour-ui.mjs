import {tourReport} from "./career-tour.mjs";
import {CAREER_TOURS,collectionCards,tourById,tourProgress,tourDraft,setActiveTour,editTour,saveTour,activeReturn,TOUR_NOTE_LIMIT} from "./career-tour.mjs";
import {PLACES} from "./adventure-data.mjs";
export function createCareerTourUI({main,esc,page,getState,setState,getJob,getStage,art,title,missing,storageOK,say}){
 const low=()=>["p12","p34"].includes(getStage()),name=t=>low()?t.easy:t.title;
 const link=(r,l,cls="")=>'<a href="#'+r+'" class="'+cls+'">'+esc(l)+'</a>';
 const button=(l,action,attrs="",cls="")=>'<button type="button" class="'+cls+'" data-tour-action="'+action+'" '+attrs+'>'+esc(l)+'</button>';
 const back=(r,l)=>link(r,"← "+l,"future-back");
 const state=()=>getState(),store=()=>state().careerTour;
 const pic=id=>{const j=getJob(id);return j?.image?.status==="approved"?art(j):"";};
 const summary=()=>{const cards=collectionCards(state());return {count:cards.filter(c=>c.completed).length,total:cards.length,tours:Object.keys(store().results).length};};
 function panel(){
  const s=summary();return '<section class="tour-entry"><div class="eyebrow">MIRAI TOWN / CAREER TOUR</div><h2>仕事をつないで、まちをめぐろう</h2><p>3つの仕事を体験して、みんなが協力する仕組みを考えよう。</p><div class="tour-entry-stats"><span>体験した仕事 '+s.count+' / '+s.total+'種類</span><span>周遊の記録 '+s.tours+' / '+CAREER_TOURS.length+'件</span></div><div class="row">'+link("career-tours","周遊ミッションを選ぶ →","guide-primary")+link("career-collection","職業カードコレクション →","career-secondary")+'</div></section>';
 }
 function hub(){
  let filter="all";
  main.innerHTML=back("explore","しごと探検タウン")+page("しごと探検ツアー","3つの仕事をつないで、町の課題を考えよう。順番は自由。過去に保存した体験も使えます。")+'<p class="tour-note">架空の町の学習ミッションです。順位や制限時間はありません。体験の確認結果を記録したことを進み具合に使い、職業の適性・習熟度は判定しません。</p><div class="row tour-filter" role="group" aria-label="ツアーを絞り込む">'+[["all","すべて"],["started","途中から"],["new","これから"],["saved","記録あり"]].map(([v,l])=>button(l,"hub-filter",'data-value="'+v+'" aria-pressed="'+(filter===v)+'"',"career-secondary")).join("")+'</div><p id="tour-hub-count" aria-live="polite"></p><div class="tour-grid" id="tour-hub-grid"></div>'+link("career-collection","集めた職業カードを見る →","career-secondary");
  function draw(){
   const list=CAREER_TOURS.filter(t=>{const p=tourProgress(state(),t.id),d=tourDraft(store(),t.id),saved=!!store().results[t.id],started=p.done>0||d.answers.some(Boolean)||!!d.reflection.trim()||store().active===t.id;return filter==="all"||filter==="saved"&&saved||filter==="started"&&!saved&&started||filter==="new"&&!saved&&!started;});
   main.querySelector("#tour-hub-count").textContent=list.length+" / "+CAREER_TOURS.length+"コース";
   main.querySelector("#tour-hub-grid").innerHTML=list.map(t=>{
   const p=tourProgress(state(),t.id),r=store().results[t.id];
   return '<article class="card tour-card"><div class="eyebrow">'+esc(t.theme)+'</div><h2>'+esc(name(t))+'</h2><p>'+esc(t.intro)+'</p><div class="tour-mini-steps">'+p.stops.map((s,i)=>'<div>'+pic(s.activity.job)+'<span>'+String(i+1).padStart(2,"0")+' / '+esc(s.role)+'</span><strong>'+title(getJob(s.activity.job))+'</strong><small>'+(s.done?"✓ 体験記録あり":"これから")+'</small></div>').join("")+'</div><p class="tour-progress-label">体験 '+p.done+' / '+p.total+'件'+(r?" ／ 周遊の記録あり":"")+'</p>'+link("career-tour/"+t.id,r?"記録を見直す →":p.done?"つづきから →":"ツアーを見る →","guide-primary")+'</article>';
  }).join("")||"<p>この条件のツアーはまだありません。</p>";
   main.querySelectorAll('[data-tour-action="hub-filter"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===filter)));
  }
  main.querySelectorAll('[data-tour-action="hub-filter"]').forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.value;draw();}));draw();
 }
 function tour(id){
  const t=tourById(id);if(!t)return missing();
  const p=tourProgress(state(),id),d=tourDraft(store(),id),active=store().active===id;
  main.innerHTML=back("career-tours","ツアー一覧")+page(esc(name(t)),esc(t.intro))+'<section class="tour-activation"><p>自由な順番で進めよう。案内をオンにすると、体験の画面からこのツアーへ戻れます。</p>'+button(active?"案内中 ✓（案内を終了）":"このツアーの案内をオンにする","active",'aria-pressed="'+active+'"',"guide-primary")+'</section><p class="tour-progress-label">体験記録 '+p.done+' / '+p.total+'件</p><div class="tour-stops">'+p.stops.map((s,i)=>{const j=getJob(s.activity.job),place=PLACES.find(x=>x.id===s.place);return '<article class="card tour-stop"><div class="tour-stop-head"><span class="tour-stop-number">'+String(i+1).padStart(2,"0")+'</span><div><small>'+esc(place?.name||"町の仕事")+' ／ '+esc(s.role)+'</small><h2>'+title(j)+'</h2><p>'+(s.done?"✓ 体験記録あり":"まだ体験していない")+'</p></div>'+pic(j.id)+'</div><p>'+esc(s.why)+'</p><h3>'+esc(s.activity.label)+'</h3><div class="row">'+link(s.source,s.done?"もう一度体験する →":"体験を始める →","guide-primary")+link("job/"+j.id,"職業図鑑 →","career-secondary")+link("place/"+s.place,"施設を見る →","career-secondary")+'</div></article>';}).join("")+'</div><section class="card tour-cooperate"><h2>3つの仕事をつなごう</h2><p>それぞれの体験を思い出し、協力する方法を考えよう。体験前でも考え始められます。</p>'+t.questions.map((q,i)=>'<fieldset class="tour-question"><legend>'+String(i+1)+'. '+esc(q.label)+'</legend><div class="tour-choices">'+q.options.map(([v,l])=>button(l+(d.answers[i]===v?" ✓":""),"answer",'data-index="'+i+'" data-value="'+esc(v)+'" aria-pressed="'+(d.answers[i]===v)+'"',"tour-choice")).join("")+'</div></fieldset>').join("")+'<label for="tour-reflection">'+esc(t.reflection)+'</label><textarea id="tour-reflection" rows="4" maxlength="'+TOUR_NOTE_LIMIT+'" placeholder="短い言葉でも大丈夫。個人情報は書かないでね。">'+esc(d.reflection)+'</textarea><p id="tour-storage" class="muted" role="status"></p><p id="tour-ready" aria-live="polite"></p><button type="button" class="guide-primary" id="tour-save">協力ミッションを記録する →</button></section><section id="tour-result"></section>';
  main.querySelector("#tour-result").insertAdjacentHTML("beforebegin",'<div class="row no-print">'+link("career-tour-sheet/"+id,"白紙ワークシート →","career-secondary")+'</div>');
  const status=()=>{main.querySelector("#tour-storage").textContent=storageOK()?"途中の選択と記述はこの端末に保存されます。":"端末に保存できません。設定からバックアップしてください。";};
  function draw(){
   const d=tourDraft(store(),id),r=store().results[id],p=tourProgress(state(),id);
   main.querySelectorAll('[data-tour-action="answer"]').forEach(b=>{const q=t.questions[Number(b.dataset.index)],o=q.options.find(x=>x[0]===b.dataset.value),selected=d.answers[Number(b.dataset.index)]===b.dataset.value;b.setAttribute("aria-pressed",String(selected));b.textContent=o[1]+(selected?" ✓":"");});
   const ready=p.all&&d.answers.every(Boolean);main.querySelector("#tour-save").disabled=!ready;
   main.querySelector("#tour-ready").textContent=ready?"記録できます。どの考えも、理由を確認して振り返ろう。":(!p.all?"3つの体験記録をそろえよう。あと "+(p.total-p.done)+"件。":"2つの協力の問いに答えよう。");
   main.querySelector("#tour-result").innerHTML=r?'<article class="card tour-saved"><div class="eyebrow">SAVED TOUR / '+esc(r.date||"未記録")+'</div><h2>前回保存した協力ミッション</h2>'+t.questions.map((q,i)=>'<section><h3>'+esc(q.label)+'</h3><p>自分の選択：'+esc(q.options.find(o=>o[0]===r.answers[i])?.[1])+'</p><p><strong>考え方の例：'+esc(q.options.find(o=>o[0]===q.answer)?.[1])+'</strong></p><p>'+esc(q.reason)+'</p></section>').join("")+'<h3>自分の考え</h3><p class="tour-reflection-output">'+esc(r.reflection||"未記入")+'</p><div class="row">'+link("career-collection","職業カードを見返す →","guide-primary")+link("career-map","未来マップに進む →","career-secondary")+'</div><p class="muted">以前の結果は、再度記録するまで変更されません。</p></article>':"";
   if(r)main.querySelector(".tour-saved .row")?.insertAdjacentHTML("beforeend",link("career-tour-paper/"+id,"レポートを印刷する →","career-secondary"));
   status();
  }
  main.querySelector('[data-tour-action="active"]').addEventListener("click",()=>{setState(setActiveTour(store(),store().active===id?"":id));tour(id);main.querySelector('[data-tour-action="active"]')?.focus();});
  main.querySelectorAll('[data-tour-action="answer"]').forEach(b=>b.addEventListener("click",()=>{setState(editTour(store(),id,"answer",b.dataset.value,Number(b.dataset.index)));draw();}));
  main.querySelector("#tour-reflection").addEventListener("input",e=>{setState(editTour(store(),id,"reflection",e.target.value));status();});
  main.querySelector("#tour-save").addEventListener("click",()=>{const s=state(),next=saveTour(s,id,new Date().toLocaleDateString("ja-JP"));if(next===s.careerTour)return;setState(next);draw();const result=main.querySelector("#tour-result");result.setAttribute("tabindex","-1");result.focus({preventScroll:true});result.scrollIntoView({block:"nearest",behavior:"instant"});});
  draw();
 }
 function collection(){
  const all=collectionCards(state()),s=summary();let filter="all";
  main.innerHTML=back("explore","しごと探検タウン")+page("職業カードコレクション","体験できる仕事を集めたカード図鑑。職業図鑑の閲覧と、体験の記録を区別して表示します。")+'<p class="tour-progress-label">体験記録のある職業 '+s.count+' / '+s.total+'種類</p><p class="tour-note">既存のミッション・操作ゲーム・設計ラボ・職業体験の保存記録を引き継ぎます。図鑑を読んだだけでは体験済みになりません。体験の記録は正解・適性・成績を示しません。</p><div class="row tour-filter" role="group" aria-label="職業カードを絞り込む">'+[["all","すべて"],["experienced","体験記録あり"],["discovered","図鑑を読んだ・未体験"],["new","これから"]].map(([v,l])=>button(l,"filter",'data-value="'+v+'" aria-pressed="'+(filter===v)+'"',"career-secondary")).join("")+'</div><p id="tour-collection-count" aria-live="polite"></p><div class="tour-collection-grid" id="tour-collection-grid"></div>';
  function draw(){
   const list=all.filter(c=>filter==="all"||filter==="experienced"&&c.completed||filter==="discovered"&&c.discovered&&!c.completed||filter==="new"&&!c.discovered&&!c.completed).sort((a,b)=>Number(!!b.completed)-Number(!!a.completed)||Number(b.discovered)-Number(a.discovered));
   main.querySelector("#tour-collection-count").textContent=list.length+"種類";
   main.querySelector("#tour-collection-grid").innerHTML=list.map(c=>{const j=getJob(c.job);return '<article class="card tour-collection-card">'+pic(j.id)+'<span class="tour-card-status">'+(c.completed?"✓ 体験記録あり":c.discovered?"図鑑を読んだ":"これから")+'</span><h2>'+title(j)+'</h2><p>体験記録 '+c.completed+' / '+c.activities.length+'件</p><div class="tour-activity-list">'+c.activities.map(a=>link(a.route,(a.done?"✓ ":"＋ ")+a.label+" →","career-secondary")).join("")+'</div>'+link("job/"+j.id,"職業図鑑を見る →","career-secondary")+'</article>';}).join("")||"<p>この条件のカードはまだありません。</p>";
   main.querySelectorAll('[data-tour-action="filter"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===filter)));
  }
  main.querySelectorAll('[data-tour-action="filter"]').forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.value;draw();}));draw();
 }
 function returnMarkup(route){
  const t=activeReturn(state(),route);return t?'<aside class="tour-return"><span>周遊中：'+esc(name(t))+'</span>'+link("career-tour/"+t.id,"ツアーに戻る →","career-secondary")+'</aside>':"";
 }

 function paper(id,blank=false){
  const r=tourReport(state(),id,blank);if(!r)return missing();
  const field=(label,value)=>'<section class="tour-paper-field"><h2>'+esc(label)+'</h2>'+(blank?'<div class="tour-paper-lines" aria-label="記入欄"></div>':'<p>'+esc(value||"未記入")+'</p>')+'</section>';
  main.innerHTML='<div class="row no-print">'+back("career-tour/"+id,"ツアーに戻る")+'<button type="button" class="guide-primary" id="tour-print">印刷・PDF保存</button></div><article class="tour-paper"><div class="eyebrow">MIRAI / CAREER TOUR</div><h1>'+esc(r.title)+'</h1><p>'+esc(blank?"白紙ワークシート":"協力ミッションの保存レポート"+(r.date?" ／ "+r.date:""))+'</p><p>'+esc(r.intro)+'</p><section><h2>3つの仕事と体験</h2><ol>'+r.stops.map(s=>'<li><strong>'+title(getJob(s.job))+' ／ '+esc(s.role)+'</strong><p>'+esc(s.activity)+'：'+esc(s.why)+'</p></li>').join("")+'</ol></section>'+r.questions.map(q=>field(q.label,q.selected)).join("")+field(r.prompt,r.reflection)+'<small>架空の学習課題です。職業適性・成績を示しません。氏名や個人情報を記入する必要はありません。</small></article>';
  main.querySelector("#tour-print").addEventListener("click",()=>window.print());
 }
 return {panel,hub,tour,collection,returnMarkup,paper};
}
