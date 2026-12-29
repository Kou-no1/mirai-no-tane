import {careerVideoMarkup} from "./career-media-ui.mjs";
import {JOB_DEEP_PROFILES,jobDeep} from "./job-deep-data.mjs";
import {deepVisualCounts,deepArt} from "./job-deep-visuals.mjs";
import {hasVisual} from "./visuals.mjs";
import {approvedVideos} from "./career-video.mjs";
import {OBSERVATION_FIELDS} from "./workplace-data.mjs";
import {workplaceStops,observationDraft,editObservation,saveObservation,observationProgress,observationPaper} from "./workplace-state.mjs";
import {PROJECTS} from "./project-data.mjs";
import {EXPERIENCE_SOURCES} from "./career-tour.mjs";
import {INTERVIEWS} from "./journey-data.mjs";
export function createWorkplaceUI({main,esc,page,getState,setState,getJobs,getJob,title,art,missing,storageOK}){
 const state=()=>getState().workplaceObservation;
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const back=(r,l)=>link(r,"← "+l,"future-back");
 const counts=id=>deepVisualCounts(id);
 const videos=id=>approvedVideos(undefined,getJobs().map(j=>j.id)).filter(v=>!id||v.job===id);
 const videoMarkup=v=>careerVideoMarkup(v);
 const note='<p class="project-note">特定の職場の取材・実写ではなく、仕事を知るための場面例です。AI制作イラストは写真ではありません。未登録の場面は説明で学びます。専門機器の操作や安全手順を示す教材ではありません。</p>';
 function homePanel(){
  const c=counts("");
  return '<section class="workplace-home"><div class="eyebrow">LEARNING JOURNEY</div><h2>仕事を知って、考えて、未来へ</h2><p>やってみたいことから始めよう。</p><div class="workplace-home-grid">'+[["workplace-observations","01 / 観察","職場をじっくり観察","16職業・128の観察カード。専用画像 "+c.approved+"点掲載。"],["projects","02 / 探究","未来の課題に挑戦","12テーマの仕事体験・AI検証・作戦会議。"],["journeys","03 / 成果","自分の学びを残す","探究の記録・発表・次の学び。"]].map(([r,k,h,d])=>'<a class="workplace-home-card" href="#'+r+'"><small>'+esc(k)+'</small><h3>'+esc(h)+'</h3><p>'+esc(d)+'</p><span>開く →</span></a>').join("")+'</div></section>';
 }
 function panel(id){
  const p=jobDeep(id),j=getJob(id),v=videos(id);if(!j||!p&&!v.length)return "";
  const c=counts(id),pr=observationProgress(state(),id);
  return '<section class="card workplace-panel"><div class="eyebrow">WORKPLACE / OBSERVE</div><h2>仕事の場面をじっくり観察</h2>'+(p?'<p>職場全体・4つの仕事の場面・3つの道具。専用画像 '+c.approved+' / '+c.total+'点掲載。説明を読んだ記録 '+pr.read+' / '+pr.total+'件。</p>'+link("workplace-observe/"+id,"職場観察を始める →","guide-primary"):"")+(v.length?'<p>職業紹介動画 '+v.length+'本</p>'+v.map(videoMarkup).join(""):"")+'</section>';
 }
 function relatedPanel(id){
  const p=PROJECTS.filter(x=>x.jobs.includes(id)),i=INTERVIEWS.filter(x=>x.job===id),a=EXPERIENCE_SOURCES.filter(x=>x.job===id);
  if(!p.length&&!i.length&&!a.length)return "";
  return '<section class="card workplace-related"><h2>この仕事から学びを広げる</h2><div class="workplace-related-grid">'+a.map(x=>link(x.route,x.label+" →")).join("")+i.map(x=>link("interview/"+x.id,"会話例："+x.title+" →")).join("")+p.map(x=>link("project/"+x.id,"探究："+x.title+" →")).join("")+'</div></section>';
 }
 function hub(){
  const c=counts(""),v=videos("");let filter="all",query="";
  main.innerHTML=back("home","ホーム")+page("職場観察ミュージアム","仕事の一日や道具を1枚ずつ観察し、気づいたことを記録しよう。")+note+'<section class="card"><p>16職業 ／ 128観察カード ／ 専用画像 '+c.approved+' / '+c.total+'点 ／ 職場紹介動画 '+v.length+'本</p><p>画像と説明カードの件数は別です。</p></section><label class="project-field" for="workplace-search">職業・仕事の場所を検索<input type="search" id="workplace-search" placeholder="例：パン、学校、研究" autocomplete="off"></label><div class="project-filter" role="group" aria-label="職場観察を絞る">'+[["all","すべて"],["image","専用画像あり"],["record","保存記録あり"]].map(([k,l])=>'<button type="button" class="project-choice" data-workplace-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+esc(l)+'</button>').join("")+'</div><p id="workplace-count" aria-live="polite"></p><div id="workplace-grid" class="project-grid"></div><div class="row">'+link("project-media","画像・動画ギャラリー →")+link("job-deep","詳しい職場図鑑 →")+'</div>';
  function draw(){
   const q=query.normalize("NFKC").toLowerCase().trim();
   const list=JOB_DEEP_PROFILES.filter(p=>{const j=getJob(p.job);return (!q||[j?.name,j?.kana,p.title,p.context].some(v=>String(v||"").normalize("NFKC").toLowerCase().includes(q)))&&(filter==="all"||filter==="image"&&counts(p.job).approved>0||filter==="record"&&observationProgress(state(),p.job).saved>0);});
   main.querySelector("#workplace-count").textContent=list.length+" / "+JOB_DEEP_PROFILES.length+"職業";
   main.querySelector("#workplace-grid").innerHTML=list.map(p=>{const j=getJob(p.job),c=counts(p.job),pr=observationProgress(state(),p.job),overview=workplaceStops(p.job)[0];return '<article class="card workplace-card">'+(hasVisual(overview.visual)?deepArt(overview.visual):j?.image?.status==="approved"?art(j):"")+'<h2>'+title(j)+'</h2><p>'+esc(p.title)+'</p><p>専用画像 '+c.approved+' / '+c.total+'点 ／ 説明 '+pr.read+' / '+pr.total+'件確認</p>'+link("workplace-observe/"+p.job,pr.read?"続きを観察する →":"観察を始める →","guide-primary")+'</article>';}).join("")||"<p>この条件の職場はありません。</p>";
   main.querySelectorAll("[data-workplace-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.workplaceFilter===filter)));
  }
  main.querySelector("#workplace-search").addEventListener("input",e=>{query=e.target.value;draw();});main.querySelectorAll("[data-workplace-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.workplaceFilter;draw();}));draw();
 }
 function show(id,initialStop){
  const p=jobDeep(id),j=getJob(id);if(!p||!j)return missing();const stops=workplaceStops(id),v=videos(id),d=observationDraft(id,state().drafts[id]);
  const requested=stops.findIndex(s=>s.id===initialStop);
  let index=requested>=0?requested:Math.max(0,stops.findIndex(s=>!d.read.includes(s.id)));
  main.innerHTML=back("workplace-observations","職場観察一覧")+page(title(j),esc(p.title))+note+'<section class="card workplace-observer"><p id="workplace-progress" role="status"></p><progress id="workplace-meter" max="8" value="0" aria-label="説明を読んだカードの数"></progress><div class="workplace-stop-grid" role="group" aria-label="観察するカード">'+stops.map((s,i)=>'<button type="button" data-workplace-stop="'+i+'" aria-pressed="'+(index===i)+'"><span class="workplace-stop-number">'+String(i+1).padStart(2,"0")+'</span>'+(hasVisual(s.visual)?'<span class="workplace-stop-thumb">'+deepArt(s.visual,{className:"stop-thumb"})+'</span>':"")+'<span class="workplace-stop-title">'+esc(s.title)+'</span><small></small></button>').join("")+'</div><article id="workplace-current" class="workplace-current" tabindex="-1"></article><div class="workplace-controls"><button type="button" id="workplace-prev">← 前へ</button><button type="button" id="workplace-read" class="guide-primary" aria-pressed="false">説明を読んだ</button><button type="button" id="workplace-next">次へ →</button></div></section><section class="card workplace-notes"><h2>観察したことを残そう</h2><p>分かったことと、まだ確かめたいことを分けよう。氏名・学校名などは書かないでね。</p>'+OBSERVATION_FIELDS.map(([k,l])=>'<label class="project-field" for="workplace-'+k+'">'+esc(l)+'<textarea id="workplace-'+k+'" data-workplace-field="'+k+'" rows="4" maxlength="1000">'+esc(d[k])+'</textarea></label>').join("")+'<p id="workplace-storage" role="status"></p><button id="workplace-save" type="button" class="guide-primary">観察記録を保存する →</button><div id="workplace-result"></div></section><section class="card"><h2>職場紹介動画（'+v.length+'本）</h2>'+(v.length?v.map(videoMarkup).join(""):"<p>承認済み動画はまだありません。文章と掲載済みの画像で観察できます。</p>")+'</section><div class="row">'+link("workplace-sheet/"+id,"白紙観察シート →")+link("job/"+id,"職業図鑑 →")+link("job-history/"+id,"仕事の学習履歴 →")+'</div>'+relatedPanel(id);
  function status(){main.querySelector("#workplace-storage").textContent=storageOK()?"途中の選択と記述は端末内に保存されます。":"端末に保存できません。設定からバックアップしてください。";}
  function draw(){
   const d=observationDraft(id,state().drafts[id]),r=state().results[id],s=stops[index],read=d.read.includes(s.id),has=hasVisual(s.visual);
   main.querySelector("#workplace-meter").value=d.read.length;
   main.querySelector("#workplace-progress").textContent="カード "+(index+1)+" / "+stops.length+" ／ 説明を読んだ "+d.read.length+"件（自己申告）";
   main.querySelectorAll("[data-workplace-stop]").forEach(b=>{const i=Number(b.dataset.workplaceStop);b.setAttribute("aria-pressed",String(i===index));b.querySelector("small").textContent=(d.read.includes(stops[i].id)?"✓ 読んだ":"これから")+(hasVisual(stops[i].visual)?" ／ 画像あり":" ／ 説明のみ");});
   const illustration=has?'<figure>'+deepArt(s.visual,{eager:true})+'<figcaption>この場面のAI制作イラスト。写真ではありません。</figcaption>'+link("job-deep-visual/"+s.visual,"拡大して観察 →")+'</figure>':s.kind==="place"&&j.image?.status==="approved"?'<figure>'+art(j,true)+'<figcaption>職業全体のAI制作イラスト。専用の職場全景画像は未掲載です。</figcaption>'+link("job-visual/"+id,"職業イラストを拡大 →")+'</figure>':'<div class="workplace-reading"><span class="deep-reading-label">文章で観察</span><p>説明を読んで、どんな工夫や道具があるか想像してみよう。専用イラストは未掲載です。</p></div>';
   main.querySelector("#workplace-current").classList.toggle("has-scene-visual",has);main.querySelector("#workplace-current").innerHTML='<div class="workplace-card-heading"><span class="workplace-card-index">'+String(index+1).padStart(2,"0")+'</span><div><small>'+esc(s.kind==="place"?"職場全体":s.kind==="scene"?"仕事の場面例":"道具・設備")+'</small><h2>'+esc(s.title)+'</h2></div></div>'+illustration+'<p class="workplace-description">'+esc(s.text)+'</p><div class="workplace-prompt"><h3>観察のヒント</h3><p>'+esc(s.question)+'</p></div>'+(s.tool?link("job-tool/"+s.tool,"道具図鑑をもっと読む →"):"");
   main.querySelector("#workplace-prev").disabled=index===0;main.querySelector("#workplace-next").disabled=index===stops.length-1;
   const b=main.querySelector("#workplace-read");b.setAttribute("aria-pressed",String(read));b.textContent=read?"✓ 説明を読んだ（取り消す）":"説明を読んだ";
   main.querySelector("#workplace-save").disabled=!d.read.length;
   main.querySelector("#workplace-result").innerHTML=r?'<article class="workplace-snapshot"><h3>前回保存した観察記録</h3><p>'+esc(r.date||"日付未記録")+' ／ 説明を読んだ '+r.read.length+'件</p>'+OBSERVATION_FIELDS.map(([k,l])=>'<h4>'+esc(l)+'</h4><p class="project-output">'+esc(r[k]||"未記入")+'</p>').join("")+link("workplace-paper/"+id,"観察レポートを印刷する →","guide-primary")+'</article>':"";status();
  }
  function move(n){index=Math.max(0,Math.min(stops.length-1,n));draw();main.querySelector("#workplace-current").focus({preventScroll:true});}
  main.querySelectorAll("[data-workplace-stop]").forEach(b=>b.addEventListener("click",()=>move(Number(b.dataset.workplaceStop))));main.querySelector("#workplace-prev").addEventListener("click",()=>move(index-1));main.querySelector("#workplace-next").addEventListener("click",()=>move(index+1));main.querySelector("#workplace-read").addEventListener("click",()=>{setState(editObservation(state(),id,"read",stops[index].id));draw();});
  main.querySelectorAll("[data-workplace-field]").forEach(el=>el.addEventListener("input",()=>{setState(editObservation(state(),id,el.dataset.workplaceField,el.value));status();}));
  main.querySelector("#workplace-save").addEventListener("click",()=>{const next=saveObservation(state(),id,new Date().toLocaleDateString("ja-JP"));if(next===state())return;setState(next);draw();});draw();
 }
 function paper(id,blank){
  const m=observationPaper(state(),id,blank),j=getJob(id);if(!m||!j)return missing();
  main.innerHTML='<div class="row no-print">'+back("workplace-observe/"+id,"職場観察へ戻る")+'<button type="button" id="workplace-print" class="guide-primary">印刷・PDF保存</button></div><article class="project-paper workplace-paper"><div class="eyebrow">MIRAI / WORKPLACE OBSERVATION</div><h1>'+esc(j.name)+'</h1><p>'+esc(blank?"白紙観察シート":"保存した観察レポート ／ "+(m.record.date||"日付未記録"))+'</p><p>仕事の場面例。実際の取材や訪問の記録、専門作業の手順ではありません。</p><section><h2>職場・場面・道具</h2><ol>'+m.stops.map(s=>'<li><strong>'+esc(s.title)+'</strong> '+esc(blank?"":m.record.read.includes(s.id)?"（説明を読んだ）":"（未確認）")+'<p>'+esc(s.question)+'</p></li>').join("")+'</ol></section>'+OBSERVATION_FIELDS.map(([k,l])=>'<section class="project-paper-field"><h2>'+esc(l)+'</h2>'+(blank?'<div class="project-lines"></div>':'<p class="project-output">'+esc(m.record[k]||"未記入")+'</p>')+'</section>').join("")+'<small>個人情報の記入不要。職業適性や成績を判定しません。</small></article>';
  main.querySelector("#workplace-print").addEventListener("click",()=>window.print());
 }
 return {homePanel,panel,relatedPanel,hub,show,paper};
}
