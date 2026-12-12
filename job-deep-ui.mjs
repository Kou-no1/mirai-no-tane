import {DEEP_VISUALS,deepVisual,deepVisualCounts,deepArt,workplaceVisualId,sceneVisualId,toolVisualId} from "./job-deep-visuals.mjs";
import {visualAsset,hasVisual} from "./visuals.mjs";
import {JOB_DEEP_PROFILES,ALL_DEEP_TOOLS,jobDeep,deepTool,filterDeepTools} from "./job-deep-data.mjs";
export function createJobDeepUI({main,esc,page,getJob,getStage,art,title,missing}){
 const low=()=>["p12","p34"].includes(getStage()),word=(a,b)=>low()?a:b;
 const link=(href,body,cls="")=>'<a href="'+href+'" class="'+cls+'">'+body+'</a>';
 const back=(href,label)=>link(href,"← "+esc(label),"future-back");
 const readingLabel=()=>'<span class="deep-reading-label">文章で観察</span>';
 const observeLink=(id,stop)=>link("#workplace-observe/"+id+"/"+stop,"観察カードへ →","deep-observe-link");
 const imageCaption=()=>'<small class="deep-ai-caption">AI制作のイラスト（写真ではありません）</small>';
 const artLink=(id,cls="deep-new-art")=>hasVisual(id)?'<figure class="'+cls+'">'+link("#job-deep-visual/"+id,deepArt(id,{className:"deep-raster"})+'<span class="deep-open-art">拡大観察する →</span>')+imageCaption()+'</figure>':"";
 const artPreview=id=>deepArt(id,{className:"deep-raster"})+(hasVisual(id)?imageCaption():"");
 const coverage=job=>{const c=deepVisualCounts(job);return '専用画像 '+c.approved+' / '+c.total+'件掲載';};
 const coverageMeter=job=>{const c=deepVisualCounts(job);return '<div class="deep-coverage-meter"><progress max="'+c.total+'" value="'+c.approved+'" aria-label="専用イラスト掲載数"></progress><small>'+(c.approved?"画像と文章で観察":"文章から観察できます")+'</small></div>';};
 const source=p=>p.source?'<section class="card deep-source"><h2>資料との照合範囲</h2><p>職務の一部を確認した資料です。下の一日の例・問いは独自教材で、勤務時間や手順の実測ではありません。</p><a target="_blank" rel="noopener noreferrer" href="'+esc(p.source.url)+'">'+esc(p.source.title)+' ↗</a><p class="muted">確認日：'+esc(p.source.checkedAt)+'</p><p>'+esc(p.source.scope)+'</p></section>':'<section class="card deep-source"><h2>情報の確認状況</h2><p>この詳しい図鑑は個別資料の照合前の教材例です。職業ページに既存の確認資料がある場合はそちらも確認できます。</p><a href="https://shigoto.mhlw.go.jp/User/" target="_blank" rel="noopener noreferrer">厚生労働省 job tag（調べ学習の入口） ↗</a></section>';
 const notice=()=>'<p class="future-notice">'+word("しごとの ようすの れいだよ。はたらく ばしょで ちがうよ。きけんな どうぐは さわらないでね。","特定の職場を取材した記録ではなく、学習用の仕事場面例です。担当・職場・勤務日によって内容や順番は異なります。専門作業の実施手順ではありません。")+'</p>';
 function panel(id){
  const p=jobDeep(id),j=getJob(id);if(!p||!j)return "";
  return '<section class="book-panel deep-feature"><div class="eyebrow">CLOSE UP / 職場探検</div><h2>'+word("しごとを もっと しろう","仕事の一日・道具をもっと詳しく")+'</h2><p>'+esc(low()?p.easy:p.title)+'</p><div class="row">'+link("#job-deep/"+id,word("しごとばを たんけんする →","職場探検を開く →"),"future-chip")+link("#job-tools/"+id,word("どうぐを みる →","道具図鑑を見る →"),"future-chip")+'</div></section>';
 }
 function hub(){
  main.innerHTML=back("#library","職業図鑑")+page(word("しごとば たんけん","仕事の一日・職場探検"),word("しごとを する ひとを もっと しろう。","重点職業の仕事の流れ、道具、観察ポイントを調べよう。"))+notice()+'<section class="deep-banner"><h2>16職業・48の道具</h2><p>働く場面を見つけ、道具の目的と人が担う工夫を考える。</p><p class="deep-coverage">'+coverage("")+'</p>'+link("#job-tools",word("どうぐ ずかん →","道具図鑑をすべて見る →"),"deep-banner-link")+'</section><div class="deep-grid">'+JOB_DEEP_PROFILES.map(p=>{const j=getJob(p.job);return '<a class="card deep-card" href="#job-deep/'+p.job+'">'+(hasVisual(workplaceVisualId(p.job))?artPreview(workplaceVisualId(p.job)):j.image.status==="approved"?art(j):"")+'<span class="eyebrow">WORKPLACE / '+(p.source?"資料一部照合":"教材例")+'</span><h2>'+title(j)+'</h2><p>'+esc(low()?p.easy:p.title)+'</p><small class="deep-coverage">'+coverage(p.job)+'</small>'+coverageMeter(p.job)+'<span>職場を調べる →</span></a>';}).join("")+'</div>';
 }
 function profile(id){
  const p=jobDeep(id),j=getJob(id);if(!p||!j)return missing();
  const placeId=workplaceVisualId(id),hasPlace=hasVisual(placeId),hasJob=j.image.status==="approved";
  main.innerHTML=back("#job-deep","職場探検一覧")+'<section class="deep-profile-head'+(hasPlace||hasJob?" with-image":"")+'"><div><span class="eyebrow">CLOSE UP / WORKPLACE</span><h1>'+title(j)+'</h1><p>'+esc(low()?p.easy:p.title)+'</p><p class="deep-coverage">'+coverage(id)+'</p>'+coverageMeter(id)+observeLink(id,"place")+link("#job/"+id,"職業図鑑に戻る →","future-chip")+'</div>'+(hasPlace?artLink(placeId,"deep-approved-art"):hasJob?'<div class="deep-approved-art">'+art(j,true)+link("#job-visual/"+id,"イラストを拡大観察する →","future-chip")+imageCaption()+'</div>':"")+'</section>'+notice()+
  '<section class="card deep-section"><div class="eyebrow">01 / WORK FLOW</div><h2>'+word("しごとの ながれ","仕事の一日の流れ")+'</h2><p>'+esc(p.context)+'</p><ol class="deep-timeline">'+p.day.map((s,i)=>'<li><div class="deep-step">'+String(i+1).padStart(2,"0")+'</div><div><h3>'+esc(s.label)+'</h3>'+(hasVisual(sceneVisualId(id,i))?"":readingLabel())+'<p>'+esc(s.description)+'</p>'+artLink(sceneVisualId(id,i))+observeLink(id,"scene-"+(i+1))+'</div></li>').join("")+'</ol></section>'+
  '<section class="card deep-section"><div class="eyebrow">02 / TOOL BOX</div><h2>'+word("しごとで つかう どうぐ","道具と設備を調べよう")+'</h2><div class="deep-grid">'+p.tools.map(t=>'<a class="deep-tool-card" href="#job-tool/'+t.id+'">'+artPreview(toolVisualId(t.id))+(hasVisual(toolVisualId(t.id))?"":readingLabel())+'<h3>'+esc(low()?t.kana:t.name)+'</h3><p>'+esc(t.purpose)+'</p><span>詳しく見る →</span></a>').join("")+'</div>'+link("#job-tools","ほかの職業の道具も調べる →","future-chip")+'</section>'+
  '<section class="card deep-section"><div class="eyebrow">03 / OBSERVATION</div><h2>'+word("よく みて みよう","職場観察のポイント")+'</h2><p>見学や資料で確かめたいこと。イラストは想像図なので、すべてが描かれているわけではありません。</p><ul>'+p.observe.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ul><h3>考えてみよう</h3><p>'+esc(p.question)+'</p><h3>今からできる探究</h3><p>'+esc(p.activity)+'</p>'+link("#note/"+id,"研究ノートに記録する →","future-chip")+'</section>'+
  '<section class="card deep-section"><h2>仕事のつながり</h2><div class="row">'+p.related.map(r=>link("#job/"+r,title(getJob(r))+" →","future-chip")).join("")+'</div></section>'+source(p);
 }
 function tools(id){
  if(id&&!jobDeep(id))return missing();
  main.innerHTML=back(id?"#job-deep/"+id:"#job-deep",id?"職場探検":"職場探検一覧")+page(word("どうぐ ずかん","仕事の道具・設備図鑑"),"道具の名前、使う目的、どんな仕事で使うかを調べよう。")+
  '<p class="future-notice">承認済みの道具イラストは写真ではありません。未登録の道具は説明のみ表示します。危険な道具や専門機器の操作方法を学ぶ教材ではありません。</p><div class="deep-filter"><label for="deep-tool-search">道具・仕事を検索</label><input type="search" class="search" id="deep-tool-search" placeholder="例：はかり、設計、体温計"><div class="row">'+link("#job-tools","すべての道具","future-chip"+(!id?" selected":""))+(id?link("#job-deep/"+id,title(getJob(id)),"future-chip"):"")+'</div><p id="deep-tool-count" aria-live="polite"></p></div><div id="deep-tool-results" class="deep-grid"></div>';
  const input=main.querySelector("#deep-tool-search"),draw=()=>{const entries=filterDeepTools(input.value,getJob,id||"");main.querySelector("#deep-tool-count").textContent=entries.length+"件";main.querySelector("#deep-tool-results").innerHTML=entries.map(t=>'<a class="card deep-card" href="#job-tool/'+t.id+'">'+artPreview(toolVisualId(t.id))+'<small>'+title(getJob(t.job))+'</small><h2>'+esc(low()?t.kana:t.name)+'</h2><p>'+esc(t.purpose)+'</p><span>観察ポイント →</span></a>').join("")||"<p>別の言葉で探してみよう。</p>";};input.addEventListener("input",draw);draw();
 }
 function tool(id){
  const t=deepTool(id),j=t&&getJob(t.job);if(!t||!j)return missing();
  main.innerHTML=back("#job-tools/"+t.job,"道具図鑑")+page(esc(low()?t.kana:t.name),esc(j.name+"で使われる道具・設備の例"))+artLink(toolVisualId(id),"deep-tool-figure")+'<section class="card deep-section"><h2>何のために使う？</h2><p>'+esc(t.purpose)+'</p><h2>どこに注目する？</h2><p>'+esc(t.observe)+'</p><p class="future-notice">操作や安全手順を示す教材ではありません。専門機器は触らず、許可された見学や資料で調べよう。</p><div class="row">'+observeLink(t.job,"tool-"+(jobDeep(t.job).tools.findIndex(x=>x.id===id)+1))+link("#job-deep/"+t.job,"職場探検へ →","future-chip")+link("#job/"+t.job,title(j)+"の図鑑 →","future-chip")+'</div></section>'+source(jobDeep(t.job));
 }
 function visual(id){
  const j=getJob(id);if(!j||j.image.status!=="approved")return missing();
  const p=jobDeep(id);
  main.innerHTML=back(p?"#job-deep/"+id:"#job/"+id,"仕事の図鑑")+page(title(j),word("えを おおきくして みてみよう。","イラストの細部を拡大して観察しよう。"))+
  '<p class="future-notice">GPT ImagesによるAI制作イラストです。実際の職場の写真ではなく、正確さを保証するものではありません。拡大は掲載画像の表示サイズを変えるもので、新たな細部を生成しません。</p><section class="card deep-section"><div class="row deep-zoom-controls"><button type="button" id="deep-zoom-out" aria-label="縮小">−</button><strong id="deep-zoom-value" aria-live="polite">100%</strong><button type="button" id="deep-zoom-in" aria-label="拡大">＋</button><button type="button" id="deep-zoom-reset">全体に戻す</button></div><p class="muted">拡大後は画像の領域を上下左右にスクロールして観察できます。</p><div class="deep-zoom-viewport" tabindex="0" aria-label="拡大画像のスクロール領域">'+art(j,true)+'</div></section>'+(p?'<section class="card"><h2>観察のヒント</h2><ul>'+p.observe.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul><p>絵にないことや正確さが分からないことは、資料で確認しよう。</p></section>':"");
  bindZoom();
 }
 function deepVisualPage(id){
  const a=deepVisual(id),v=visualAsset(id);if(!a||!v||v.status!=="approved")return missing();
  const p=jobDeep(a.job),t=a.kind==="tool"?deepTool(a.tool):null;
  const parent=t?"#job-tool/"+t.id:"#job-deep/"+a.job,stop=a.kind==="place"?"place":a.kind==="scene"?"scene-"+(a.index+1):"tool-"+(p.tools.findIndex(x=>x.id===a.tool)+1);
  main.innerHTML=back(parent,"図鑑へ戻る")+page(esc(v.label),"イラストの細部を拡大して観察しよう。")+'<p class="future-notice">GPT ImagesによるAI制作イラストです。実物の写真や操作手順ではありません。拡大しても新たな細部は生成されません。</p><section class="card deep-section"><div class="row deep-zoom-controls"><button type="button" id="deep-zoom-out" aria-label="縮小">−</button><strong id="deep-zoom-value" aria-live="polite">100%</strong><button type="button" id="deep-zoom-in" aria-label="拡大">＋</button><button type="button" id="deep-zoom-reset">全体に戻す</button></div><p class="muted">拡大後は画像内を上下左右にスクロールできます。</p><div class="deep-zoom-viewport" tabindex="0" aria-label="拡大画像のスクロール領域">'+deepArt(id,{className:"deep-raster",eager:true})+'</div></section><section class="card"><h2>観察のヒント</h2>'+(t?'<p>'+esc(t.observe)+'</p>':'<ul>'+p.observe.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>')+'<p>イラストだけで判断せず、資料や見学で確かめよう。</p>'+observeLink(a.job,stop)+'</section>';
  bindZoom();
 }
 function bindZoom(){
  const viewport=main.querySelector(".deep-zoom-viewport"),img=viewport.querySelector("img");let scale=1;
  const draw=()=>{img.style.width=String(scale*100)+"%";main.querySelector("#deep-zoom-value").textContent=Math.round(scale*100)+"%";main.querySelector("#deep-zoom-out").disabled=scale<=1;main.querySelector("#deep-zoom-in").disabled=scale>=3;if(scale===1){viewport.scrollLeft=0;viewport.scrollTop=0;}};
  main.querySelector("#deep-zoom-in").addEventListener("click",()=>{scale=Math.min(3,scale+.5);draw();});main.querySelector("#deep-zoom-out").addEventListener("click",()=>{scale=Math.max(1,scale-.5);draw();});main.querySelector("#deep-zoom-reset").addEventListener("click",()=>{scale=1;draw();});draw();
 }
 function show(route,id){switch(route){case "job-deep":id?profile(id):hub();break;case "job-tools":tools(id);break;case "job-tool":tool(id);break;case "job-visual":visual(id);break;case "job-deep-visual":deepVisualPage(id);break;default:missing();}}
 return {show,panel};
}
