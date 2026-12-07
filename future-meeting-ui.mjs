import {MEETINGS} from "./future-meeting-data.mjs";
import {meetingById,meetingDraft,meetingResult,updateMeeting,saveMeeting,ROLE_CHOICES} from "./future-meeting.mjs";
import {visualMarkup} from "./visuals.mjs";
export function createMeetingUI({main,esc,page,getJob,getStage,art,title,missing,getState,setState,say}){
 const young=()=>["p12","p34"].includes(getStage());
 const word=(a,b)=>young()?a:b;
 const name=m=>esc(word(m.easy,m.name));
 const label=id=>esc(ROLE_CHOICES.find(x=>x[0]===id)?.[1]||"未選択");
 const back=(href,text)=>'<a class="future-back" href="'+href+'">← '+text+'</a>';
 const image=m=>m.visual?visualMarkup(m.visual,{className:"meeting-art"}):"";
 const notice=()=>'<p class="future-notice">'+word("これは みらいを かんがえる おはなしだよ。ほんとうの しごとの やりかたでは ないよ。","架空の学習シナリオです。実際の医療・防災・設備等の判断や職業の適性を示すものではありません。AIを使わずに考えられます。")+'</p>';
 function hub(){
  const state=getState();
  main.innerHTML=back("#future",word("みらいの しごと","未来のしごと図鑑"))+page(word("みらいの しごと かいぎ","未来の仕事会議"),word("3にんの チームを つくろう！","社会の課題を選び、3人の職業チームで未来を考えよう。"))+notice()+
  '<section class="meeting-intro"><div><b>01</b><span>'+word("しごとを えらぶ","職業チーム編成")+'</span></div><div><b>02</b><span>'+word("やくわりを かんがえる","AIと人の役割分担")+'</span></div><div><b>03</b><span>'+word("ふりかえる","会議の振り返り")+'</span></div></section>'+
  '<div class="meeting-grid">'+MEETINGS.map((m,i)=>'<a class="card meeting-card" href="#future-meeting/'+m.id+'">'+image(m)+'<div class="eyebrow">MISSION '+String(i+1).padStart(2,"0")+'</div><h2>'+name(m)+'</h2><p>'+esc(word(m.easyStory,m.story))+'</p><span class="meeting-status">'+(state.results[m.id]?"記録済み":state.drafts[m.id]?"途中から":"新しい会議")+' →</span></a>').join("")+'</div><p><a href="#future-meeting-records">会議の記録（'+Object.keys(state.results).length+'件）を見る →</a></p>';
 }
 function mission(id){
  const m=meetingById(id);if(!m)return missing();
  let d=meetingDraft(getState(),id);
  main.innerHTML=back("#future-meetings",word("かいぎを えらぶ","仕事会議一覧"))+'<header class="meeting-hero">'+image(m)+'<div class="eyebrow">FUTURE TEAM / MISSION</div><h1>'+name(m)+'</h1><p>'+esc(word(m.easyStory,m.story))+'</p></header>'+notice()+
  '<section class="card meeting-section"><div class="eyebrow">STEP 01</div><h2>'+word("3にんの チームを つくろう","職業チームを3人選ぼう")+'</h2><p>'+word("3つの やくわりを みて、しごとを えらぼう。","以下の3つの役割を考えよう。どの職業にも意味があり、チームの組み方は一つではありません。")+'</p><ol class="meeting-needs">'+m.needs.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol><p id="meeting-team-count" aria-live="polite"></p><div class="meeting-team">'+m.team.map(([job,_,why])=>{const j=getJob(job);return '<article class="meeting-job"><button type="button" class="meeting-select" data-meeting-job="'+job+'" aria-pressed="false">'+(j?.image?.status==="approved"?art(j):"")+'<strong>'+title(j)+'</strong><span>'+esc(why)+'</span><span class="meeting-selected"></span></button><a href="#job/'+job+'">職業図鑑で調べる →</a></article>';}).join("")+'</div></section>'+
  '<section class="card meeting-section"><div class="eyebrow">STEP 02</div><h2>'+word("AIと ひとで やくわりを きめよう","AIと人の役割を考えよう")+'</h2><p>どの方法でもAIの出力をそのまま信用せず、必要な確認を行うことが前提です。</p>'+m.tasks.map(([text],i)=>'<fieldset class="meeting-task"><legend>'+String(i+1)+'. '+esc(text)+'</legend><div class="meeting-choices">'+ROLE_CHOICES.map(([choice,l])=>'<button type="button" class="meeting-choice" data-meeting-task="'+i+'" data-meeting-answer="'+choice+'" aria-pressed="false">'+esc(l)+'</button>').join("")+'</div></fieldset>').join("")+'</section>'+
  '<section class="card meeting-section"><div class="eyebrow">STEP 03</div><h2>'+word("かんがえた こと","会議の振り返り")+'</h2><p>'+esc(m.prompt)+'</p><label for="meeting-reflection">考えたこと（任意・1200文字まで）</label><textarea id="meeting-reflection" rows="4" maxlength="1200" placeholder="名前や個人情報は書かないでね。">'+esc(d.reflection)+'</textarea><p class="muted" id="meeting-ready" aria-live="polite"></p><div class="row"><button type="button" class="meeting-submit" id="meeting-submit">会議の結果を保存して見る →</button><button type="button" id="meeting-reset">新しく考え直す</button></div><p class="muted">途中の選択はこの端末に保存されます。</p></section>';
  const update=()=>{
   d=meetingDraft(getState(),id);
   main.querySelector("#meeting-team-count").textContent=d.team.length+" / 3人 選択中";
   main.querySelectorAll("[data-meeting-job]").forEach(b=>{const selected=d.team.includes(b.dataset.meetingJob);b.setAttribute("aria-pressed",String(selected));b.querySelector(".meeting-selected").textContent=selected?"✓ チームに参加":"＋ 選ぶ";});
   main.querySelectorAll("[data-meeting-task]").forEach(b=>b.setAttribute("aria-pressed",String(d.answers[Number(b.dataset.meetingTask)]===b.dataset.meetingAnswer)));
   const ready=meetingResult(id,d).ready;main.querySelector("#meeting-submit").disabled=!ready;
   main.querySelector("#meeting-ready").textContent=ready?"会議の結果を見る準備ができたよ。":"職業を3人選び、3つの問いに答えよう。";
  };
  main.querySelectorAll("[data-meeting-job]").forEach(b=>b.addEventListener("click",()=>{const current=getState(),next=updateMeeting(current,id,"team",b.dataset.meetingJob);if(next===current){say("チームは3人まで。先に一人外そう。");return;}setState(next);update();}));
  main.querySelectorAll("[data-meeting-task]").forEach(b=>b.addEventListener("click",()=>{setState(updateMeeting(getState(),id,"answer",b.dataset.meetingAnswer,Number(b.dataset.meetingTask)));update();}));
  main.querySelector("#meeting-reflection").addEventListener("input",e=>setState(updateMeeting(getState(),id,"reflection",e.target.value)));
  main.querySelector("#meeting-submit").addEventListener("click",()=>{const current=getState(),next=saveMeeting(current,id,new Date().toLocaleDateString("ja-JP"));if(next!==current){setState(next);location.hash="future-meeting-result/"+id;}});
  main.querySelector("#meeting-reset").addEventListener("click",()=>{if(confirm("途中の回答を消して考え直す？ 前に保存した会議結果は残ります。")){setState(updateMeeting(getState(),id,"reset"));mission(id);}});
  update();
 }
 function result(id){
  const m=meetingById(id),r=getState().results[id];if(!m||!r)return missing();
  const data=meetingResult(id,r);
  main.innerHTML=back("#future-meetings","仕事会議一覧")+page(word("かいぎの きろく","未来の仕事会議レポート"),name(m))+notice()+
  '<section class="card meeting-section"><div class="eyebrow">TEAM / '+esc(r.date)+'</div><h2>選んだ職業チーム</h2><div class="meeting-result-team">'+r.team.map(j=>'<a class="future-chip" href="#job/'+j+'">'+title(getJob(j))+' →</a>').join("")+'</div><h3>役割を振り返ろう</h3><p>この教材の3つの観点とチームを照らし合わせた例です。職業の実際の役割はもっと広く、別の組み合わせも考えられます。</p>'+data.coverage.map(c=>'<article class="meeting-review"><strong>'+esc(c.label)+'</strong><p>'+(c.jobs.length?"担当の例： "+c.jobs.map(j=>title(getJob(j))).join("、"):"この役割を誰が担えるか、追加の協力者も考えてみよう。")+'</p></article>').join("")+'</section>'+
  '<section class="card meeting-section"><h2>AIと人の役割を振り返ろう</h2><p>教材で提案する分担例と比べよう。これ以外の考え方も、理由や安全への配慮を説明できれば話し合う価値があります。</p>'+data.tasks.map(t=>'<article class="meeting-review"><h3>'+esc(t.text)+'</h3><p>きみの考え： '+label(t.answer)+'</p><p><strong>教材の考え方の例： '+label(t.choice)+'</strong></p><p>'+esc(t.reason)+'</p></article>').join("")+'</section>'+
  '<section class="card meeting-section"><h2>自分の考え</h2><p>'+esc(m.prompt)+'</p><p class="meeting-reflection-output">'+esc(r.reflection||"まだ記述していません。会議に戻って書き足せます。")+'</p><div class="row"><a class="future-chip" href="#future-meeting/'+id+'">もう一度考える →</a><a class="future-chip" href="#future-meeting-records">会議の記録 →</a><a class="future-chip" href="#school-new/poster">探究ポスターを作る →</a></div></section>';
 }
 function records(){
  const state=getState();main.innerHTML=back("#future-meetings","仕事会議一覧")+page("仕事会議の記録","保存した各ミッションの最新の考えを振り返ろう。")+'<div class="meeting-grid">'+(MEETINGS.filter(m=>state.results[m.id]).map(m=>'<a class="card meeting-card" href="#future-meeting-result/'+m.id+'"><small>'+esc(state.results[m.id].date)+'</small><h2>'+name(m)+'</h2><p>'+state.results[m.id].team.map(j=>title(getJob(j))).join("、")+'</p><span>レポートを見る →</span></a>').join("")||"<p>まだ記録はありません。会議に挑戦しよう。</p>")+'</div>';
 }
 function show(route,id){switch(route){case "future-meetings":hub();break;case "future-meeting":mission(id);break;case "future-meeting-result":result(id);break;case "future-meeting-records":records();break;default:missing();}}
 return {show};
}
