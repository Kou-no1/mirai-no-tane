import {workResultsForJob,describeWorkResult} from "./work-lab.mjs";
import {ENTRY_CARDS,INTEREST_CARDS} from "./career-entry-data.mjs";
import {MAP_LIMIT,mapPairs,changeMapJob,editMap,mapSummary} from "./career-map.mjs";
import {visualMarkup,hasVisual} from "./visuals.mjs";
export function createCareerEntryUI({main,esc,page,getJobs,getJob,getStage,getState,searchJobs,art,title,saveMap,say,openInterest,storageOK}){
 const low=()=>["p12","p34"].includes(getStage()),word=(a,b)=>low()?a:b;
 const ids=()=>new Set(getJobs().map(j=>j.id));
 const link=(href,label,cls="")=>'<a href="'+href+'" class="'+cls+'">'+label+'</a>';
 const exampleImage=id=>{const j=getJob(id);return j?.image?.status==="approved"?art(j):"";};
 function preview(c){
  if(hasVisual(c.visual))return visualMarkup(c.visual,{className:"career-preview-image"});
  if(c.preview==="interests")return '<div class="career-mini-interest"><span>'+word("つくる","作る")+'</span><span>'+word("ひとを たすける","人を助ける")+'</span><span>'+word("しらべる","調べる")+'</span><small>↓ '+word("しごとを みつける","関連する職業へ")+'</small></div>';
  if(c.preview==="workplace")return '<div class="career-mini-photo">'+exampleImage("teacher")+'<span>'+word("じゅぎょう・どうぐ","授業・道具・職場")+'</span></div>';
  if(c.preview==="mission")return '<div class="career-mini-photo">'+exampleImage("baker")+'<span>'+word("パンやさんの たいけん","パンの袋詰め体験")+'</span></div>';
  if(c.preview==="future")return '<div class="career-mini-future"><span>AI<br><b>'+word("あんを つくる","案をつくる")+'</b></span><strong aria-hidden="true">＋</strong><span>'+word("ひと","人")+'<br><b>'+word("たしかめる","確かめる")+'</b></span><small>2040 / '+word("みらいを そうぞう","未来を創造")+'</small></div>';
  return '<div class="career-mini-map"><span>'+word("パンやさん","パン職人")+'</span><b>↔</b><span>'+word("のうか","農家")+'</span><small>'+word("しごとの つながり","仕事のつながりを考える")+'</small></div>';
 }
 function homeMarkup(gradeGuide=""){
  const selected=getState().stage;
  return '<section class="hero career-hero"><div class="hero-copy"><div class="eyebrow">CAREER EXPLORER</div><h1>'+word("すきから ひろがる、<br>きみの みらい。","好きから広がる、まだ知らない未来。")+'</h1><p>'+word("しごとを みつけて、みらいを かんがえよう。","夢を決めつけない。仕事を知り、可能性を広げよう。")+'</p></div>'+visualMarkup("hero-career-town",{className:"career-hero-art",eager:true})+'</section>'+gradeGuide+'<section class="career-entry"><h2>'+word("なにを してみたい？","今日、何をしてみたい？")+'</h2><div class="career-entry-grid">'+ENTRY_CARDS.map(c=>'<a class="career-action career-'+c.theme+(c.id==="future"?" future-home-feature":"")+'" href="#'+c.id+'"><div class="career-preview" aria-hidden="true">'+preview(c)+'</div><div class="career-copy"><h3>'+esc(word(c.easy,c.title))+'</h3><p>'+esc(word(c.easyDesc,c.description))+'</p><span class="career-cta">'+esc(word(c.easyCta,c.cta))+' →</span></div></a>').join("")+'</div></section>'+
  '<section class="career-more"><h2>'+word("もっと まなぶ","もっと学ぶ・記録する")+'</h2><div class="career-secondary-grid">'+[["library","1,000職業の図鑑を検索"],["compass","未来コンパスで興味を振り返る"],["compare","職業を比べる"],["study","教科と仕事のつながりを調べる"],["research","研究ノートを書く"],["saved","保存した記録を見る"],["path","進路の選択肢を調べる"],...(["junior","senior"].includes(getStage())?[["life","未来の生活設計を考える"]]:[])].map(([r,l])=>link("#"+r,esc(l)+" →","career-secondary")).join("")+'</div></section><section class="card career-adults"><h2>先生・保護者の方へ</h2><p>職業研究、授業案、配布教材を使えます。学習者の興味や発達段階に合わせて選んでください。</p><div class="row">'+link("#school","学校・探究教材を使う →","career-secondary")+link("#school-future","未来のキャリア授業案を開く →","career-secondary")+link("#learning-support","家庭・授業での使い方 →","career-secondary")+'</div><p class="career-mode-note">'+(selected?"表示モードをいつでも変更できます。":"初回は小5・6相当の表示です。学年を選ばなくても始められます。")+'</p>'+link("#mode","学年・表示を選ぶ →","career-secondary")+'</section>';
 }
 function interests(){
  main.innerHTML=link("#home","← ホーム","future-back")+page(word("すきなことを えらぼう","好きな活動から仕事を探そう"),word("どれを えらんでも いいよ。しごとが きまる わけでは ないよ。","選んだ興味に関係する職業を表示します。適性や向き不向きの判定ではありません。"))+'<div class="interest-grid">'+INTEREST_CARDS.map(c=>{const sample=c.examples.find(id=>getJob(id)?.image?.status==="approved");const count=getJobs().filter(j=>j.tags.includes(c.tag)).length;return '<button class="interest-card" type="button" data-interest="'+esc(c.tag)+'">'+(sample?exampleImage(sample):"")+'<strong>'+esc(word(c.easy,c.tag))+'</strong><span>'+esc(c.desc)+'</span><small>'+c.examples.map(id=>esc(getJob(id).name)).join("・")+' など</small><span class="interest-count">'+count+'件の仕事をみる →</span></button>';}).join("")+'</div><div class="row career-section">'+link("#library","全部の仕事を検索する →","career-secondary")+link("#compass","自分の興味をさらに振り返る →","career-secondary")+'</div>';
  main.querySelectorAll("[data-interest]").forEach(b=>b.addEventListener("click",()=>openInterest(b.dataset.interest)));
 }
 function mapPanel(){
  const info=mapSummary(getState().careerMap);
  return '<section class="card career-section"><h2>'+word("じぶんの みらいマップ","自分の未来マップ")+'</h2><p>職業を最大4件選び、仕事同士のつながりと今からの学びを考えよう。</p><p>選んだ職業：'+info.jobs+'件 ／ 記録したつながり：'+info.connections+'件</p><div class="row">'+link("#career-map",info.jobs?"未来マップの続きを考える →":"未来マップをつくる →","career-secondary")+link("#career-map-paper","発表用マップを見る →","career-secondary")+link("#career-map-sheet","白紙ワークシート →","career-secondary")+'</div></section>';
 }
 function relatedWork(id,print=false){
  const items=workResultsForJob(getState().workLab,id);if(!items.length)return "";
  return '<div class="career-map-work"><strong>体験した仕事の記録（最新の確認結果）</strong>'+items.map(({task,result})=>{const d=describeWorkResult(task.id,result);return '<div class="career-map-work-item"><p>'+esc(d.title)+'</p><small>'+esc(d.metric)+'</small>'+(print?"":link("#work-report/"+task.id,"体験レポートを見る →","career-map-work-link"))+'</div>';}).join("")+'</div>';
 }
 function map(){
  const s=getState().careerMap;
  main.innerHTML=link("#home","← ホーム","future-back")+page(word("じぶんの みらいマップ","自分の未来マップ"),word("きになる しごとを つないでみよう。","職業をつなぎ、社会で協力する関係と自分の学びを考える。進路の判定ではありません。"))+
  '<section class="card career-map-section"><h2>1. '+word("しごとを えらぶ","気になる仕事を選ぶ")+'</h2><p id="career-map-count" aria-live="polite"></p><p id="career-map-limit" class="muted"></p><div id="career-map-selected"></div><label for="career-map-search">職業を検索</label><input id="career-map-search" class="search" type="search" placeholder="例：先生、農家、動物"><div id="career-map-options" class="career-map-options"></div><p class="muted">最大4件。選び直すと外した職業のつながりメモも消えます。</p></section><section class="card career-map-section"><h2>2. '+word("しごとを つなぐ","仕事同士をつなぐ")+'</h2><p>どんな場面で協力できそう？ 自分で考えた関係を記録しよう。</p><div id="career-map-pairs"></div></section><section class="card career-map-section"><h2>3. '+word("つぎに まなびたいこと","次の学びを考える")+'</h2><label for="career-map-reflection">今から調べたいこと・やってみたいこと</label><textarea id="career-map-reflection" rows="4" maxlength="1200" placeholder="個人情報を書かないでね。">'+esc(s.reflection)+'</textarea><p class="muted" id="career-map-storage" role="status"></p><div class="career-map-finish"><a class="primary career-primary-link" href="#career-map-paper">まとめ・発表用マップを見る →</a><a class="career-secondary" href="#career-map-sheet">白紙ワークシートを印刷する →</a></div><div class="row">'+link("#saved","保存した学習記録を振り返る →","career-secondary")+link("#study","教科と仕事のつながりを調べる →","career-secondary")+'</div></section>';
  const input=main.querySelector("#career-map-search");
  function showStorage(){main.querySelector("#career-map-storage").textContent=storageOK()?"この端末に自動保存します。設定からバックアップできます。":"端末に保存できません。設定からバックアップしてください。";}
  function draw(){
   const v=getState().careerMap,all=getJobs(),q=input.value.trim();
   const choices=q?searchJobs(all,q).slice(0,12):[...new Set([...getState().favorites.slice(0,8),"teacher","vet","baker","architect","farmer","developer"])].map(getJob).filter(Boolean).slice(0,12);
   main.querySelector("#career-map-count").textContent=v.jobs.length+" / "+MAP_LIMIT+"件";
   main.querySelector("#career-map-limit").textContent=v.jobs.length>=MAP_LIMIT?"4件選んでいます。新しい職業を加えるには一つ外してください。":"";showStorage();
   main.querySelector("#career-map-selected").innerHTML=v.jobs.length?'<div class="career-map-nodes">'+v.jobs.map(id=>'<article>'+exampleImage(id)+'<b>'+title(getJob(id))+'</b>'+link("#job/"+id,"図鑑を読む →")+relatedWork(id)+'<button type="button" data-map-job="'+esc(id)+'" aria-label="'+esc(getJob(id).name)+'を外す">外す ×</button></article>').join("")+'</div>':"<p>下の候補から好きな仕事を選ぼう。</p>";
   main.querySelector("#career-map-options").innerHTML=choices.map(j=>'<button type="button" data-map-job="'+esc(j.id)+'" aria-pressed="'+v.jobs.includes(j.id)+'" '+(!v.jobs.includes(j.id)&&v.jobs.length>=MAP_LIMIT?"disabled":"")+'>'+title(j)+'<small>'+(v.jobs.includes(j.id)?"選択済み":"＋ 選ぶ")+'</small></button>').join("")||"<p>別の言葉で探してみよう。</p>";
   main.querySelector("#career-map-pairs").innerHTML=mapPairs(v.jobs).map(p=>'<div class="career-map-pair"><label for="pair-'+esc(p.key)+'">'+title(getJob(p.a))+' ↔ '+title(getJob(p.b))+'</label><textarea id="pair-'+esc(p.key)+'" data-map-pair="'+esc(p.key)+'" rows="2" maxlength="240" placeholder="どう協力する？">'+esc(v.links[p.key]||"")+'</textarea></div>').join("")||"<p>2件以上選ぶと、つながりを書けます。</p>";
  }
  input.addEventListener("input",draw);
  for(const selector of ["#career-map-selected","#career-map-options"])main.querySelector(selector).addEventListener("click",e=>{const b=e.target.closest("[data-map-job]");if(!b)return;const v=getState().careerMap,id=b.dataset.mapJob;if(v.jobs.includes(id)&&mapPairs(v.jobs).some(p=>(p.a===id||p.b===id)&&v.links[p.key]?.trim())&&!confirm("この仕事と関連するつながりメモを外しますか？"))return;const next=changeMapJob(v,id,ids());if(next===v){say("最大4件です。");return;}saveMap(next);draw();const target=[...main.querySelectorAll("[data-map-job]")].find(x=>x.dataset.mapJob===id&&!x.disabled);(target||input).focus({preventScroll:true});});
  main.querySelector("#career-map-pairs").addEventListener("input",e=>{const t=e.target;if(t.dataset.mapPair){saveMap(editMap(getState().careerMap,t.dataset.mapPair,t.value,ids()));showStorage();}});
  main.querySelector("#career-map-reflection").addEventListener("input",e=>{saveMap(editMap(getState().careerMap,"reflection",e.target.value,ids()));showStorage();});draw();
 }
 function paper(blank=false){
  const v=getState().careerMap,info=mapSummary(v),pairs=mapPairs(v.jobs);
  const name=id=>title(getJob(id));
  const lines=(n=2)=>'<div class="career-paper-lines" aria-hidden="true">'+Array.from({length:n},()=>'<i></i>').join("")+'</div>';
  const fields=blank?Array.from({length:4},(_,i)=>'<article class="career-paper-job"><strong>しごと '+(i+1)+'</strong>'+lines(2)+'</article>').join(""):v.jobs.map(id=>'<article class="career-paper-job">'+exampleImage(id)+'<strong>'+name(id)+'</strong><p>'+esc(getJob(id).summary)+'</p>'+relatedWork(id,true)+'</article>').join("");
  const written=blank?Array.from({length:3},(_,i)=>'<article class="career-paper-link"><h3>つながり '+(i+1)+'： ＿＿＿＿＿＿ ↔ ＿＿＿＿＿＿</h3>'+lines(2)+'</article>').join(""):pairs.map(p=>'<article class="career-paper-link"><h3>'+name(p.a)+' ↔ '+name(p.b)+'</h3><p>'+esc(v.links[p.key]?.trim()||"これから考える")+'</p></article>').join("");
  main.innerHTML='<div class="no-print career-paper-toolbar">'+link("#career-map","← 未来マップに戻る","future-back")+'<h2>A4印刷プレビュー</h2><p>ブラウザーの印刷画面でPDF保存もできます。長い記録は複数ページになる場合があります。</p><div class="row"><button type="button" class="primary" id="career-map-print">印刷・PDF保存</button>'+link(blank?"#career-map-paper":"#career-map-sheet",blank?"自分のマップを見る →":"白紙を印刷する →","career-secondary")+'</div></div><article class="career-paper'+(blank?" career-paper-blank":"")+'"><div class="career-paper-heading"><div class="eyebrow">MANABITANE / CAREER EXPLORER</div><h1>'+ (blank?"わたしの未来マップ・ワークシート":"わたしの未来マップ")+'</h1><p>'+ (blank?"気になる仕事を選び、どんな場面でつながるか考えよう。":"気になる職業 "+info.jobs+"件 ／ 自分で考えたつながり "+info.connections+"件")+'</p><p>進路や適性を決めるものではありません。記録に名前・連絡先などは不要です。</p></div><section><h2>1. 気になる仕事</h2><div class="career-paper-jobs">'+(fields||"<p>まだ職業を選んでいません。未来マップで選びましょう。</p>")+'</div></section><section><h2>2. 仕事同士のつながり</h2><p>自分で考えた協力の場面・理由</p>'+ (written||"<p>2件以上の仕事を選ぶと、つながりを記録できます。</p>")+'</section><section><h2>3. 今からできる学び</h2><div class="career-paper-reflection">'+(blank?lines(4):'<p>'+esc(v.reflection.trim()||"これから考える")+'</p>')+'</div></section><p class="career-paper-foot">まなびたね｜みらいのたね。掲載画像はAI制作イラストです。仕事の関係は学習者の考察で、事実と区別して調べましょう。</p></article>';
  main.querySelector("#career-map-print").addEventListener("click",()=>window.print());
 }
 return {homeMarkup,interests,map,mapPanel,paper};
}
