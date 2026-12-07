import {FUTURE_SOURCES,FUTURE_SKILLS,FUTURE_SERIES,FUTURE_PROFILES,FUTURE_IMAGINED} from "./future-data.mjs";
import {visualMarkup,hasVisual} from "./visuals.mjs";
export const futureProfile=id=>FUTURE_PROFILES.find(p=>p.job===id);
export const futureScenario=id=>FUTURE_IMAGINED.find(p=>p.id===id);
export function seriesEntries(id){return id==="imagine"?FUTURE_IMAGINED:FUTURE_PROFILES.filter(p=>p.groups.includes(id));}
const norm=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
export function filterSeries(id,query,getJob,skillId=""){
 const words=norm(query).trim().split(/\s+/).filter(Boolean);
 return seriesEntries(id).filter(p=>{
  const job=p.kind==="imagined"?null:getJob(p.job);
  const content=[p.name,job?.name,job?.kana,job?.summary,p.easy,p.ai,p.human,p.risk,p.question,p.scenario,p.work,...p.skills.map(k=>FUTURE_SKILLS.find(s=>s.id===k)?.name)].map(norm).join(" ");
  return (!skillId||p.skills.includes(skillId))&&words.every(w=>content.includes(w));
 });
}
export function createFutureUI({main,esc,page,getJob,getStage,art,title,missing}){
 const young=()=>["p12","p34"].includes(getStage());
 const name=s=>young()?s.easy:s.name;
 const link=(href,body,cls="")=>'<a class="'+cls+'" href="'+href+'">'+body+'</a>';
 const back=(href="#future",label=young()?"みらいの しごと":"未来のしごと図鑑")=>link(href,"← "+esc(label),"future-back");
 const heading=(a,b)=>'<h2>'+esc(young()?a:b)+'</h2>';
 const skillLinks=ids=>'<div class="future-skill-links">'+ids.map(id=>{const s=FUTURE_SKILLS.find(x=>x.id===id);return link("#future-skills/"+s.id,esc(s.name),"future-chip");}).join("")+'</div>';
 const notice=()=>'<p class="future-notice">'+(young()?"AIは べんりな どうぐの ひとつ。しごとの かたちは かわっていくよ。どの しごとが なくなるかは、きめつけられないよ。":"AIやロボットによる変化は職場・技術・制度によって異なります。「絶対になくならない職業」や雇用の増減を判定する特集ではありません。")+'</p>';
 const sourceList=ids=>'<div class="future-sources">'+ids.map(id=>{const s=FUTURE_SOURCES.find(x=>x.id===id);return '<article><a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.name)+' ↗</a><small>資料の時点：'+esc(s.published)+'｜確認日：'+esc(s.checkedAt)+'</small><p>'+esc(s.scope)+'</p></article>';}).join("")+'</div>';
 function roleSections(p,short=false){
  const sections=[[young()?"AIが てつだえること":"AIが支援できること（例）",p.ai],[young()?"ひとが たいせつにすること":"人が担う重要な役割",p.human],[young()?"きをつけたいこと":"確認すべきリスク・条件",p.risk]];
  return '<div class="future-role-grid">'+sections.slice(0,short?2:3).map(([label,value],i)=>'<article class="future-role role-'+i+'"><span class="eyebrow">0'+(i+1)+'</span><h3>'+esc(label)+'</h3><p>'+esc(value)+'</p></article>').join("")+'</div>';
 }
 function jobPanel(id){
  const p=futureProfile(id);if(!p)return "";
  return '<section class="book-panel future-job-panel"><div class="eyebrow">FUTURE OF WORK / 学習用の考察例</div>'+heading("AIと みらいの しごと","AI時代の変化を考える")+(young()?'<p>'+esc(p.easy)+'</p>':"")+roleSections(p,true)+link("#future-job/"+p.job,"AIの活用・注意点・今からできる学びを見る →","learning-link")+'</section>';
 }
 function hub(){
  main.innerHTML='<section class="future-hero'+(hasVisual("module-future")?" with-image":"")+'"><div class="future-hero-copy"><div class="eyebrow">FUTURE OF WORK / 2030–2040</div><h1>'+ (young()?"みらいの しごとずかん":"未来のしごと図鑑")+'</h1><p class="future-lead">AIと生きる時代、きみは何をする？</p><p>'+ (young()?"ひとの ちからと AIの ちから。みらいの しごとを かんがえよう。":"今ある仕事の変化と、これからの社会で必要になるかもしれない役割を、4つの視点から探究しよう。")+'</p><div class="row future-meta"><span>'+FUTURE_PROFILES.length+'職業の考察例</span><span>'+FUTURE_IMAGINED.length+'つの未来シナリオ</span></div></div>'+visualMarkup("module-future",{className:"future-hero-image",eager:true})+'</section>'+notice()+
  '<a class="meeting-feature" href="#future-meetings"><div class="eyebrow">NEW / FUTURE TEAM</div><h2>'+ (young()?"みらいの しごと かいぎ":"未来の仕事会議")+'</h2><p>6つの社会課題に挑戦。職業チームを組み、AIと人の役割を考えよう。</p><span>会議を始める →</span></a>'+
  '<a class="studio-feature" href="#future-studio"><div class="eyebrow">NEW / JOB STUDIO 2040</div><h2>'+(young()?"みらいの しごとを つくろう":"未来職業クリエイター")+'</h2><p>自分で社会課題を考え、新しい仕事をつくって図鑑に登録しよう。</p><span>創作を始める →</span></a>'+
  '<section class="card classroom-future-link"><h2>先生・保護者の方へ</h2><p>未来の仕事を授業で探究する指導案、ワークシート、発表会資料を用意しています。</p>'+link("#school-future","未来のキャリア授業パッケージ →","learning-link")+'</section>'+
  '<section><h2>'+ (young()?"きになる テーマを えらぼう":"4つの未来特集")+'</h2><div class="future-series-grid">'+FUTURE_SERIES.map((s,i)=>'<a class="future-series-card series-'+s.id+'" href="#future-series/'+s.id+'">'+visualMarkup("future-series-"+s.id,{className:"future-series-image"})+'<div class="future-series-copy"><div class="eyebrow">SERIES '+String(i+1).padStart(2,"0")+' / '+(s.id==="imagine"?"想像する":"実在する仕事")+'</div><h3>'+esc(name(s))+'</h3><p>'+esc(s.lead)+'</p><span class="future-card-foot">'+seriesEntries(s.id).length+'件 · 見てみる →</span></div></a>').join("")+'</div></section>'+
  '<section class="future-bottom"><article class="card"><h2>AI時代に必要な力</h2><p>特定の仕事に限らず、今から伸ばせる8つの力を見つけよう。</p>'+link("#future-skills","学びと力の地図 →","learning-link")+'</article><article class="card"><h2>未来を考えるための資料</h2><p>研究の時点と対象、教材の考察例と予測の違いを確かめよう。</p>'+link("#future-sources","参考資料・情報の見方 →","learning-link")+'</article></section>';
 }
 function seriesPage(id){
  const s=FUTURE_SERIES.find(x=>x.id===id);if(!s)return missing();
  const imagined=id==="imagine";
  main.innerHTML=back()+page(esc(name(s)),esc(s.lead))+visualMarkup("future-series-"+s.id,{className:"future-series-banner",eager:true})+
  '<section class="future-notice">'+(imagined?"ここは2040年を想像した教材です。実在する職業や、将来の求人・資格を保証するものではありません。":"ここで紹介するのは既存の職業と、その仕事の変化を考える教材例です。特集の所属は重複し、職業の優劣やAIへの耐性を示しません。")+'</section><label for="future-search">仕事・興味・必要な力から探す</label><input id="future-search" type="search" class="search" placeholder="例：医療、情報、対話"><div id="future-skill-filter" class="future-skill-links" role="group" aria-label="必要な力で絞り込む"><button type="button" class="future-chip selected" aria-pressed="true" data-future-skill="">すべての力</button>'+FUTURE_SKILLS.map(s=>'<button type="button" class="future-chip" aria-pressed="false" data-future-skill="'+s.id+'">'+esc(s.name)+'</button>').join("")+'</div><p id="future-count" aria-live="polite"></p><div class="future-profile-grid" id="future-results"></div><button type="button" id="future-more" hidden>もっと見る</button>';
  const input=main.querySelector("#future-search"),filters=main.querySelector("#future-skill-filter"),more=main.querySelector("#future-more");
  let skillId="",limit=24;
  const draw=()=>{
   const rows=filterSeries(id,input.value,getJob,skillId),shown=rows.slice(0,limit);
   more.hidden=rows.length<=limit;
   more.textContent="もっと見る（残り "+Math.max(0,rows.length-limit)+"件）";
   main.querySelector("#future-count").textContent=rows.length+"件"+(rows.length>limit?"（"+shown.length+"件を表示）":"");
   main.querySelector("#future-results").innerHTML=shown.map(p=>{
    if(imagined)return '<a class="card future-profile" href="#future-imagined/'+p.id+'"><span class="future-status">2040年の仮想の役割</span><h3>'+esc(young()?p.easy:p.name)+'</h3><p>'+esc(p.scenario)+'</p><span class="future-card-foot">未来を想像する →</span></a>';
    const j=getJob(p.job);if(!j)return "";
    return '<a class="card future-profile" href="#future-job/'+j.id+'">'+(j.image.status==="approved"?'<div class="future-profile-art">'+art(j)+'</div>':"")+'<span class="future-status">現在ある仕事・考察例</span><h3>'+title(j)+'</h3><p>'+esc(p.easy)+'</p><span class="future-card-foot">AI時代の仕事を考える →</span></a>';
   }).join("")||"<p>別の言葉で探してみよう。</p>";
  };
  input.addEventListener("input",()=>{limit=24;draw();});
  filters.addEventListener("click",e=>{const b=e.target.closest("button[data-future-skill]");if(!b)return;skillId=b.dataset.futureSkill;limit=24;filters.querySelectorAll("button").forEach(x=>{const active=x===b;x.setAttribute("aria-pressed",String(active));x.classList.toggle("selected",active);});draw();});
  more.addEventListener("click",()=>{limit+=24;draw();});draw();
 }
 function profile(id){
  const p=futureProfile(id),j=getJob(id);if(!p||!j)return missing();
  const image=j.image.status==="approved";
  main.innerHTML=back("#future-series/"+p.groups[0],"特集一覧へ")+'<section class="future-profile-header'+(image?" with-image":"")+'"><div><div class="eyebrow">現在ある仕事 / AI時代の学習用考察例</div><h1>'+title(j)+' × AI</h1><p>'+esc(p.easy)+'</p>'+link("#job/"+j.id,"職業図鑑で詳しく調べる →","learning-link")+'<div class="future-skill-links">'+p.groups.map(id=>link("#future-series/"+id,esc(name(FUTURE_SERIES.find(s=>s.id===id))),"future-chip")).join("")+'</div></div>'+(image?'<div class="future-profile-art">'+art(j,true)+'</div>':"")+'</section>'+notice()+
  roleSections(p)+
  '<section class="card"><h2>これから伸ばしたい力の例</h2>'+skillLinks(p.skills)+'<div class="future-practice">'+p.skills.map(id=>{const s=FUTURE_SKILLS.find(x=>x.id===id);return '<article><strong>'+esc(s.name)+'</strong><p>'+esc(s.practice)+'</p><small>'+esc(s.subjects)+'</small></article>';}).join("")+'</div></section><section class="card"><h2>考えてみよう</h2><p>'+esc(p.question)+'</p>'+link("#note/"+j.id,"自分の考えを研究ノートに書く →","learning-link")+'</section><details class="card"><summary>参考資料と確認範囲</summary><p>以下は仕事の変化を考える背景資料。上の職業別の例は独自教材で、個別職業のAI導入実績や雇用予測を示すものではありません。</p>'+sourceList(p.sourceIds)+'</details>';
 }
 function imaginedPage(id){
  const p=futureScenario(id);if(!p)return missing();
  main.innerHTML=back("#future-series/imagine","2040年の未来職業図鑑")+'<section class="future-profile-header"><div><span class="future-status">2040年を想像した仮想の役割</span><h1>'+esc(young()?p.easy:p.name)+'</h1><p>'+esc(p.scenario)+'</p></div></section><p class="future-notice">この名前・活動は未来を考えるための創作例です。現在の職業分類、資格、求人、将来の需要を示していません。</p>'+
  '<div class="future-role-grid"><article class="future-role"><h3>想像した仕事の内容</h3><p>'+esc(p.work)+'</p></article><article class="future-role"><h3>守りたいこと・課題</h3><p>'+esc(p.risk)+'</p></article></div><section class="card"><h2>今ある仕事とのつながり</h2><div class="grid compact">'+p.related.map(id=>{const j=getJob(id);return j?link("#job/"+id,"<strong>"+title(j)+"</strong><span>現在ある職業を調べる →</span>","learning-link"):"";}).join("")+'</div></section><section class="card"><h2>今から学べる力の例</h2>'+skillLinks(p.skills)+'</section><section class="card"><h2>きみならどんな仕事を考える？</h2><p>誰のどんな困りごとを解決したいか。AIを使う必要があるか。どんな人と協力するか。考えたことを探究学習の教材にまとめよう。</p>'+link("#future-studio","自分の未来職業をつくる →","learning-link")+link("#school-new/poster","未来職業の研究ポスターを作る →","learning-link")+'</section>';
 }
 function skillsPage(id){
  const selected=FUTURE_SKILLS.find(s=>s.id===id);main.innerHTML=back()+page("AI時代に必要な力","仕事や興味にかかわらず、今の学びから力を伸ばしていこう。")+'<div class="row">'+link("#future-skills","すべての力","future-chip")+FUTURE_SKILLS.map(s=>link("#future-skills/"+s.id,esc(s.name),"future-chip"+(selected?.id===s.id?" selected":""))).join("")+'</div><div class="grid">'+(selected?[selected]:FUTURE_SKILLS).map(s=>'<article class="card"><h2>'+esc(s.name)+'</h2><p>'+esc(s.description)+'</p><strong>学校の学び</strong><p>'+esc(s.subjects)+'</p><strong>今からできること</strong><p>'+esc(s.practice)+'</p></article>').join("")+'</div>'+ (selected?'<section><h2>この力とつながる仕事の例</h2><div class="grid compact">'+FUTURE_PROFILES.filter(p=>p.skills.includes(selected.id)).map(p=>link("#future-job/"+p.job,title(getJob(p.job))+" →","learning-link")).join("")+'</div></section>':"")+'<section class="card">'+link("#study","教科と仕事のつながりを調べる →","learning-link")+'</section>';
 }
 function sources(){
  main.innerHTML=back()+page("参考資料・情報の見方","未来の予測は確定した事実ではない。研究の対象、発表時点、情報の限界に注意しよう。")+'<section class="card"><h2>資料から考える</h2><p>ILOの2025年の研究は職業を作業単位で見ています。世界経済フォーラムの2025年版は企業調査による2030年までの見通しです。経産省の2026年版はデジタル人材の役割や技能の指針であり、職業別の雇用予測ではありません。</p>'+sourceList(FUTURE_SOURCES.map(s=>s.id))+'</section><section class="card"><h2>この図鑑のルール</h2><p>職業別の説明は資料の一般的な考え方を基にした学習用の独自例です。個別の職業について安全性、失業率、需要を保証しません。2040年の職業は仮想の役割として区別します。AIを使わずに学べる教材で、外部AIへの個人情報の入力は必要ありません。</p></section>';
 }
 function show(route,id){switch(route){case "future":hub();break;case "future-series":seriesPage(id);break;case "future-job":profile(id);break;case "future-imagined":imaginedPage(id);break;case "future-skills":skillsPage(id);break;case "future-sources":sources();break;default:missing();}}
 return {show,jobPanel};
}
