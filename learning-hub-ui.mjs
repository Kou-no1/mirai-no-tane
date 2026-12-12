import {LEARNING_GROUPS,EXPERIENCE_KINDS} from "./learning-hub-data.mjs";
import {directoryGroups,experienceRows,experienceInfo,nextExperiences} from "./learning-hub-state.mjs";
import {sourceStatus} from "./career-tour.mjs";
export function createLearningHubUI({main,esc,page,getState,getJob,getStage,title,art,missing}){
 const low=()=>["p12","p34"].includes(getStage()),word=(a,b)=>low()?a:b;
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const back=(r,l)=>link(r,"← "+l,"future-back");
 const chip=(key,v,l,selected)=>'<button type="button" class="project-choice" data-hub-'+key+'="'+esc(v)+'" aria-pressed="'+selected+'">'+esc(l)+'</button>';
 const search=(id,label)=>'<label class="project-field" for="'+id+'">'+esc(label)+'<input id="'+id+'" type="search" autocomplete="off" placeholder="仕事・学びの名前"></label>';
 const label=s=>word(s.easy||s.label,s.label);
 const note='<p class="project-note">架空の学習体験です。時間制限・順位はありません。保存の有無を表示し、職業の適性・成績・実際の職務能力は判定しません。</p>';
 function homePanel(){
  return '<section class="card learning-home-panel workplace-home"><div class="row space"><div><h2>'+word("なにを したい？","学びを選ぶ")+'</h2><p>'+word("すきな まなびから はじめよう。","目的からすべての学習機能を探せます。")+'</p></div>'+link("learning-directory","全機能を見る →","guide-primary")+'</div><div class="learning-home-links">'+[["experience-hub","しごとを たいけん","仕事体験センター"],["workplace-observations","しごとばを みる","職場観察"],["projects","みらいを かんがえる","未来探究"],["discovery-passport","はっけんを みる","発見パスポート"],["journeys","たんきゅうの きろく","探究ポートフォリオ"]].map(([r,a,b])=>link(r,word(a,b)+" →")).join("")+'</div></section>';
 }
 function directory(){
  let group="all",query="";
  main.innerHTML=back("home","ホーム")+page("学びの入口","目的や言葉から学習画面を探そう。")+'<p class="project-note">学びの順番は自由です。学年や興味で機能を制限しません。</p>'+search("directory-search","学びの名前で検索")+'<div class="project-filter" role="group" aria-label="学びの目的">'+chip("group","all","すべて",true)+LEARNING_GROUPS.map(g=>chip("group",g.id,word(g.easy,g.title),false)).join("")+'</div><p id="directory-count" aria-live="polite"></p><div id="directory-groups"></div>';
  function draw(){
   const groups=directoryGroups(group,query);
   main.querySelector("#directory-count").textContent=groups.reduce((n,g)=>n+g.items.length,0)+"件の入口";
   main.querySelector("#directory-groups").innerHTML=groups.map(g=>'<section class="learning-group"><h2>'+esc(word(g.easy,g.title))+'</h2><p>'+esc(g.desc)+'</p><div class="learning-directory-grid">'+g.items.map(i=>'<a class="learning-directory-card" href="#'+i.route+'"><h3>'+esc(word(i.easy,i.title))+'</h3><p>'+esc(i.description)+'</p><span>開く →</span></a>').join("")+'</div></section>').join("")||"<p>見つかりませんでした。別の言葉で探してみよう。</p>";
   main.querySelectorAll("[data-hub-group]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.hubGroup===group)));
  }
  main.querySelector("#directory-search").addEventListener("input",e=>{query=e.target.value;draw();});
  main.querySelectorAll("[data-hub-group]").forEach(b=>b.addEventListener("click",()=>{group=b.dataset.hubGroup;draw();}));draw();
 }
 function experiencePanel(){
  const rows=experienceRows(getState(),getJob);return '<section class="card learning-home-panel"><h2>仕事体験センター</h2><p>'+rows.length+'の体験を一か所から選ぼう。体験記録 '+rows.filter(x=>x.done).length+'件。</p>'+link("experience-hub","仕事体験を探す →","guide-primary")+'</section>';
 }
 function experiences(id){
  if(id&&!getJob(id))return missing();let kind="all",status="all",query="";
  const all=experienceRows(getState(),getJob,{job:id||""});
  main.innerHTML=back("learning-directory","学びの入口")+page(id?esc(getJob(id).name)+"の仕事体験":"仕事体験センター","仕事の場面、数やデータ、設計、職業体験ラボを探そう。")+note+(id?'<div class="row">'+link("experience-hub","すべての職業の体験 →")+link("job/"+id,"職業図鑑 →")+'</div>':"")+search("experience-search","仕事・体験を検索")+'<div class="project-filter" role="group" aria-label="体験の種類">'+chip("kind","all","すべて",true)+EXPERIENCE_KINDS.map(([k,l])=>chip("kind",k,l,false)).join("")+'</div><div class="project-filter" role="group" aria-label="体験記録">'+chip("status","all","すべて",true)+chip("status","new","記録なし",false)+chip("status","saved","記録あり",false)+'</div><p id="experience-count" aria-live="polite"></p><div id="experience-grid" class="project-grid"></div>';
  function draw(){
   const rows=experienceRows(getState(),getJob,{kind,status,query,job:id||""});main.querySelector("#experience-count").textContent=rows.length+" / "+all.length+"体験";
   main.querySelector("#experience-grid").innerHTML=rows.map(s=>'<article class="card experience-card">'+(s.occupation.image?.status==="approved"?art(s.occupation):"")+'<small>'+esc(s.kindLabel)+(s.level?" ／ "+esc(s.level):"")+'</small><h2>'+esc(label(s))+'</h2><p>'+title(s.occupation)+'</p><p>'+esc(s.description)+'</p><p class="experience-record">'+esc(s.done?"✓ 保存記録あり":"まだ保存記録なし")+'</p>'+link(s.route,s.done?"もう一度体験する →":"体験を始める →","guide-primary")+'</article>').join("")||"<p>この条件の体験はありません。</p>";
   main.querySelectorAll("[data-hub-kind]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.hubKind===kind)));main.querySelectorAll("[data-hub-status]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.hubStatus===status)));
  }
  main.querySelector("#experience-search").addEventListener("input",e=>{query=e.target.value;draw();});main.querySelectorAll("[data-hub-kind]").forEach(b=>b.addEventListener("click",()=>{kind=b.dataset.hubKind;draw();}));main.querySelectorAll("[data-hub-status]").forEach(b=>b.addEventListener("click",()=>{status=b.dataset.hubStatus;draw();}));draw();
 }
 function briefing(route){
  const s=experienceInfo(route),j=s&&getJob(s.job);if(!j)return "";
  const status=sourceStatus(getState(),route),others=nextExperiences(getState(),route,getJob);
  return '<section class="experience-brief"><div class="experience-brief-top">'+(j.image?.status==="approved"?'<div class="experience-brief-image">'+art(j)+'</div>':"")+'<div><div class="eyebrow">WORK / LEARN</div><h2>'+word("きょうの しごと","今日の仕事")+'：'+title(j)+'</h2><p>'+esc(s.kindLabel)+(s.level?" ／ "+esc(s.level):"")+' ／ '+esc(status.done?"保存記録あり":"保存記録なし")+'</p><p><strong>考えたいこと：</strong>'+esc(s.goal)+'</p></div></div><details><summary>関連する仕事体験・図鑑</summary><div class="row">'+link("job/"+j.id,"職業図鑑 →")+link("experience-hub/"+j.id,"この職業の体験を探す →")+link("experience-hub","すべての仕事体験 →")+others.map(x=>link(x.route,label(x)+" →")).join("")+'</div></details></section>';
 }
 return {homePanel,directory,experiencePanel,experiences,briefing};
}
