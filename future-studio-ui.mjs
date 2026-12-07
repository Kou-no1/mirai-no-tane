import {STUDIO_THEMES,STUDIO_FIELDS,STUDIO_AI,STUDIO_STEPS,studioStageIndex} from "./future-studio-data.mjs";
import {FUTURE_SKILLS} from "./future-data.mjs";
import {MAX_STUDIO_RECORDS,findStudioRecord,createStudioRecord,editStudio,registerStudio,removeStudioRecord,studioMissing} from "./future-studio.mjs";
const easySkills={dialogue:"はなしを きく",judgment:"よく かんがえて きめる",making:"ものを つくる",evidence:"ただしいか たしかめる",digital:"AI・データを つかう",creative:"あたらしい くふう",cooperate:"きょうりょくする",ethics:"あんぜん・やくそく"};
export function createStudioUI({main,esc,page,getJobs,getJob,getStage,searchJobs,title,missing,getState,setState,say}){
 const ids=()=>new Set(getJobs().map(j=>j.id)),now=()=>new Date().toLocaleDateString("ja-JP");
 const low=()=>studioStageIndex(getStage())===0,word=(a,b)=>low()?a:b;
 const link=(href,text,cls="")=>'<a class="'+cls+'" href="'+href+'">'+text+'</a>';
 const back=(href,label)=>link(href,"← "+esc(label),"future-back no-print");
 const themeName=t=>esc(t?(low()?t.easy:t.name):"テーマ未選択");
 const display=r=>esc(r.title.trim()||word("なまえの ない しごと","名前のない職業"));
 const fieldLabel=(f,stage)=>f.labels[studioStageIndex(stage)];
 const skillName=s=>esc(low()?easySkills[s.id]:s.name);
 const stateRecord=id=>findStudioRecord(getState(),id);
 const intro=()=>'<p class="future-notice">'+word("これは きみが そうぞうした 2040ねんの しごとだよ。ほんとうの しごととは わけて きろくするよ。","2040年を想像する創作教材です。実在する職業や将来の求人・資格を示すものではありません。AIを使う必要はなく、外部AIへの送信もありません。")+'</p>';
 function hub(){
  const records=getState().records;
  const count=records.filter(r=>r.status==="registered").length;
  main.innerHTML=back("#future","未来のしごと図鑑")+page(word("みらいの しごとを つくろう","未来職業クリエイター"),word("2040ねんの しごとを そうぞうして、きみの ずかんに いれよう！","2040年の社会課題から、まだない仕事をデザインしよう。"))+intro()+
  '<section class="studio-hero"><div class="eyebrow">FUTURE JOB STUDIO / 2040</div><h2>'+word("きみなら どんな しごとを つくる？","未来の仕事を発明する研究室")+'</h2><p>課題 → 仕事内容 → 学びと協力 → 安全・振り返り</p><div class="row"><button type="button" class="primary studio-start" id="studio-new" '+(records.length>=MAX_STUDIO_RECORDS?"disabled":"")+'>'+word("＋ あたらしい しごと","＋ 新しい職業をつくる")+'</button>'+link("#future-series/imagine","8つの創作例を見る →","studio-hero-link")+'</div><p class="studio-limit">'+records.length+' / '+MAX_STUDIO_RECORDS+'件を保存中</p></section>'+
  '<section><div class="studio-section-heading"><h2>'+word("じぶんの みらいずかん","自分の未来職業図鑑")+'</h2><span>図鑑登録 '+count+'件 / 下書き '+(records.length-count)+'件</span></div><div class="studio-grid">'+([...records].reverse().map(r=>'<article class="card studio-card"><span class="future-status">'+(r.status==="registered"?"創作図鑑・登録済み":"下書き")+'</span><h3>'+display(r)+'</h3><small>'+themeName(STUDIO_THEMES.find(t=>t.id===r.theme))+' / 2040</small><p>'+esc(r.fields.challenge||"これから考える")+'</p><div class="row">'+link("#future-studio-edit/"+r.id,"編集する →","future-chip")+(r.status==="registered"?link("#future-studio-view/"+r.id,"図鑑を見る →","future-chip"):"")+'</div></article>').join("")||'<article class="card"><p>まだ職業がありません。新しい職業をつくってみよう。</p></article>')+'</div></section><section class="card studio-section"><h2>学校でも使おう</h2><p>紙で考えたいときは、白紙のワークシートを印刷できます。</p>'+link("#future-studio-sheet","A4白紙ワークシート →","future-chip")+'</section><p class="muted">この端末だけに保存されます。共有端末では個人名・連絡先などを書かないでください。</p>';
  main.querySelector("#studio-new").addEventListener("click",e=>{const res=createStudioRecord(getState(),getStage(),now(),ids());if(!res.record){say("保存できる職業は30件までです。");return;}e.currentTarget.disabled=true;setState(res.studio);location.hash="future-studio-edit/"+res.record.id;});
 }
 function fieldMarkup(f,r){
  const stage=r.stage,idx=studioStageIndex(stage);
  return '<div class="studio-field"><label for="studio-field-'+f.id+'">'+esc(fieldLabel(f,stage))+(f.required?' <span class="studio-required">必須</span>':"")+'</label><p id="studio-help-'+f.id+'" class="muted">'+esc(f.prompts[idx])+'</p><textarea id="studio-field-'+f.id+'" data-studio-field="'+f.id+'" aria-describedby="studio-help-'+f.id+'" maxlength="'+f.max+'" rows="3">'+esc(r.fields[f.id])+'</textarea></div>';
 }
 function edit(id,focus=false){
  const r=stateRecord(id);if(!r)return missing();
  const step=r.step,idx=studioStageIndex(r.stage),young=idx===0;
  const stepName=s=>esc(s[young?1:0]);
  const fieldNames={title:"職業の名前",theme:"テーマ",aiMode:"AIの使い方",...Object.fromEntries(STUDIO_FIELDS.map(f=>[f.id,fieldLabel(f,r.stage)]))};
  const sectionFields=STUDIO_FIELDS.filter(f=>f.step===step).map(f=>fieldMarkup(f,r)).join("");
  let body="";
  if(step===0)body='<h3>テーマを選ぼう</h3><div class="studio-choices studio-themes" role="group" aria-label="テーマ">'+STUDIO_THEMES.map(t=>'<button type="button" data-studio-theme="'+t.id+'" aria-pressed="'+(r.theme===t.id)+'"><strong>'+themeName(t)+'</strong></button>').join("")+'</div><p id="studio-theme-hint" class="studio-hint"></p>'+sectionFields;
  if(step===1)body='<div class="studio-field"><label for="studio-title">'+(young?"しごとの なまえ":"職業の名前")+' <span class="studio-required">必須</span></label><input id="studio-title" data-studio-field="title" maxlength="70" value="'+esc(r.title)+'" placeholder="オリジナルの仕事の名前"></div>'+sectionFields+'<h3>AIを使う？</h3><p>AIを使わない仕事も大切です。選んだ理由を説明できるように考えよう。</p><div class="studio-choices" role="group" aria-label="AIの使い方">'+STUDIO_AI.map(([key,label,easy])=>'<button type="button" data-studio-ai="'+key+'" aria-pressed="'+(r.aiMode===key)+'">'+esc(young?easy:label)+'</button>').join("")+'</div>';
  if(step===2)body='<h3>必要だと思う力（任意・4つまで）</h3><div class="studio-choices" role="group" aria-label="必要な力">'+FUTURE_SKILLS.map(s=>'<button type="button" data-studio-skill="'+s.id+'" aria-pressed="'+r.skills.includes(s.id)+'">'+skillName(s)+'</button>').join("")+'</div><p id="studio-skill-count" aria-live="polite"></p><h3>協力できそうな今ある職業（任意・3つまで）</h3><p>今ある仕事を調べ、どんな協力ができるか想像しよう。</p><div id="studio-related-selected" class="studio-related"></div><label for="studio-job-search">職業名・キーワード</label><input id="studio-job-search" type="search" placeholder="例：教員、ロボット、環境"><p id="studio-job-count" class="muted" aria-live="polite"></p><div class="studio-job-grid" id="studio-job-results"></div>';
  if(step===3)body=sectionFields+'<div class="studio-summary"><h3>登録前に確認しよう</h3><p id="studio-remaining" aria-live="polite"></p><button type="button" class="primary" id="studio-register">自分の未来職業図鑑に登録する →</button><p class="muted">登録先は自分の端末の創作図鑑だけです。外部への公開・送信はしません。</p></div>';
  main.innerHTML=back("#future-studio","自分の未来職業図鑑")+'<section class="studio-edit-head"><div class="eyebrow">JOB STUDIO / 2040</div><h1 id="studio-step-title" tabindex="-1">'+stepName(STUDIO_STEPS[step])+'</h1><p id="studio-record-title">'+display(r)+'</p><p id="studio-draft-status" role="status"></p></section>'+intro()+
  '<div class="studio-steps" role="group" aria-label="創作のステップ">'+STUDIO_STEPS.map((s,i)=>'<button type="button" data-studio-step="'+i+'" aria-current="'+(step===i?"step":"false")+'"><small>STEP '+(i+1)+'</small><strong>'+stepName(s)+'</strong></button>').join("")+'</div><section class="card studio-editor">'+body+'<div class="studio-actions"><button type="button" id="studio-prev" '+(step===0?"disabled":"")+'>← もどる</button>'+(step<3?'<button class="primary" type="button" id="studio-next">つぎへ →</button>':link("#future-studio","図鑑一覧へ","future-chip"))+'</div><div class="row">'+link("#future-studio","途中でやめる・一覧へ","future-chip")+'<button type="button" id="studio-delete">この作品を削除</button></div></section>';
  function update(key,v){
   const s=getState(),next=editStudio(s,id,key,v,ids());
   if(next!==s)setState(next);
   return next!==s;
  }
  const all=(q,fn)=>main.querySelectorAll(q).forEach(fn);
  const bindToggle=(selector,key,dataset)=>all(selector,b=>b.addEventListener("click",()=>{if(!update(key,b.dataset[dataset])&&key==="skill"&&!stateRecord(id).skills.includes(b.dataset[dataset]))say("必要な力は4つまで選べます。");refresh();}));
  function syncButtons(selector,values,dataset){all(selector,b=>b.setAttribute("aria-pressed",String(values.includes(b.dataset[dataset]))));}
  function drawJobs(){
   const current=stateRecord(id),input=main.querySelector("#studio-job-search");if(!input)return;
   const query=input.value.trim(),theme=STUDIO_THEMES.find(t=>t.id===current.theme);
   const results=query?searchJobs(getJobs(),query):((theme?.jobs?.length?theme.jobs:["teacher","nurse","farmer","robotics","environment","accessibility"]).map(getJob).filter(Boolean));
   main.querySelector("#studio-job-count").textContent=query?results.length+"件（最大12件を表示）":"協力する職業の例";
   main.querySelector("#studio-job-results").innerHTML=results.slice(0,12).map(j=>'<article class="studio-job"><button type="button" data-studio-related="'+j.id+'" aria-pressed="'+current.related.includes(j.id)+'">'+title(j)+'</button>'+link("#job/"+j.id,"図鑑で調べる →")+'</article>').join("")||"<p>別の言葉で探してみよう。</p>";
   main.querySelector("#studio-related-selected").innerHTML='<p>'+current.related.length+' / 3件 選択中</p><div class="row">'+current.related.map(j=>'<button type="button" data-studio-related="'+j+'" aria-label="'+esc(getJob(j)?.name||j)+'を外す">'+title(getJob(j))+' ×</button>').join("")+'</div>';
  }
  function refresh(){
   const current=stateRecord(id);
   main.querySelector("#studio-record-title").textContent=current.title.trim()||"名前のない職業";
   main.querySelector("#studio-draft-status").textContent=current.status==="registered"?"図鑑登録済み":"下書き・入力内容を端末に保存";
   syncButtons("[data-studio-theme]",[current.theme],"studioTheme");
   syncButtons("[data-studio-ai]",[current.aiMode],"studioAi");
   syncButtons("[data-studio-skill]",current.skills,"studioSkill");
   const hint=main.querySelector("#studio-theme-hint");
   if(hint)hint.textContent=STUDIO_THEMES.find(t=>t.id===current.theme)?.prompt||"好きなテーマを選ぼう。";
   const skillCount=main.querySelector("#studio-skill-count");if(skillCount)skillCount.textContent=current.skills.length+" / 4つ 選択中";
   const register=main.querySelector("#studio-register");
   if(register){const todo=studioMissing(current);register.disabled=todo.length>0;main.querySelector("#studio-remaining").textContent=todo.length?"あとで書き足す項目： "+todo.map(k=>fieldNames[k]||k).join("、"):"登録できます。どんな考えも大切な作品です。";}
  }
  all("[data-studio-field]",el=>el.addEventListener("input",()=>{update(el.dataset.studioField,el.value);refresh();}));
  bindToggle("[data-studio-theme]","theme","studioTheme");
  bindToggle("[data-studio-ai]","aiMode","studioAi");
  bindToggle("[data-studio-skill]","skill","studioSkill");
  function move(i){if(i<0||i>=STUDIO_STEPS.length)return;update("step",i);edit(id,true);}
  all("[data-studio-step]",b=>b.addEventListener("click",()=>move(Number(b.dataset.studioStep))));
  main.querySelector("#studio-prev").addEventListener("click",()=>move(step-1));main.querySelector("#studio-next")?.addEventListener("click",()=>move(step+1));
  const search=main.querySelector("#studio-job-search");
  if(search){
   search.addEventListener("input",drawJobs);
   for(const el of [main.querySelector("#studio-job-results"),main.querySelector("#studio-related-selected")])el.addEventListener("click",e=>{const b=e.target.closest("[data-studio-related]");if(!b)return;const value=b.dataset.studioRelated;if(!update("related",value)){say("協力する職業は3つまで選べます。");return;}drawJobs();const target=[...main.querySelectorAll("[data-studio-related]")].find(x=>x.dataset.studioRelated===value);(target||search).focus({preventScroll:true});});
   drawJobs();
  }
  main.querySelector("#studio-register")?.addEventListener("click",()=>{const s=getState(),next=registerStudio(s,id,now(),ids());if(next===s&&stateRecord(id).status!=="registered")return;setState(next);location.hash="future-studio-view/"+id;});
  main.querySelector("#studio-delete").addEventListener("click",()=>{if(confirm("この作品を削除しますか？ 削除すると元に戻せません。")){setState(removeStudioRecord(getState(),id));location.hash="future-studio";}});
  refresh();if(focus)main.querySelector("#studio-step-title").focus();
 }
 function fieldsFor(r,blank=false){
  const fields=STUDIO_FIELDS.map(f=>[fieldLabel(f,r?.stage||getStage()),blank?"":r.fields[f.id]]);
  fields.splice(2,0,["職業の名前",blank?"":r.title]);
  fields.splice(5,0,["AIの使い方",blank?"":STUDIO_AI.find(a=>a[0]===r.aiMode)?.[1]||""]);
  fields.splice(6,0,["必要な力",blank?"":r.skills.map(id=>FUTURE_SKILLS.find(s=>s.id===id)?.name).filter(Boolean).join("、")],["協力する今ある職業",blank?"":r.related.map(j=>getJob(j)?.name).filter(Boolean).join("、")]);
  return fields;
 }
 function view(id){
  const r=stateRecord(id);if(!r)return missing();
  if(r.status!=="registered"){main.innerHTML=back("#future-studio","図鑑一覧")+page("まだ下書きです","編集画面で必要な項目を記入して図鑑に登録しよう。")+link("#future-studio-edit/"+id,"編集する →","future-chip");return;}
  main.innerHTML=back("#future-studio","自分の未来職業図鑑")+'<section class="studio-hero"><span class="studio-fiction">2040 / 自分で考えた仮想の職業</span><h1>'+display(r)+'</h1><p>'+themeName(STUDIO_THEMES.find(t=>t.id===r.theme))+'</p><small>登録日 '+esc(r.registeredDate)+'</small></section>'+intro()+'<div class="studio-grid">'+fieldsFor(r).filter(([label])=>label!=="職業の名前").map(([label,value])=>'<article class="card studio-view-field"><h2>'+esc(label)+'</h2><p>'+esc(value||"未記入")+'</p></article>').join("")+'</div><div class="row studio-section">'+link("#future-studio-paper/"+r.id,"発表用A4ポスター →","future-chip")+link("#future-studio-edit/"+r.id,"編集する →","future-chip")+link("#future-studio","ほかの作品を見る →","future-chip")+'</div>';
 }
 function paper(id,blank=false){
  const r=blank?null:stateRecord(id);if(!blank&&(!r||r.status!=="registered"))return missing();
  const caption=blank?"未来職業を考えるワークシート":display(r);
  main.innerHTML='<div class="no-print studio-print-controls">'+back(blank?"#future-studio":"#future-studio-view/"+id,blank?"創作図鑑":"図鑑の作品へ")+'<h2>A4印刷プレビュー</h2><p>印刷画面でプリンターまたは「PDFに保存」を選べます。長い文章は複数ページになる場合があります。</p><button type="button" class="primary" id="studio-print">印刷・PDF保存</button></div><article class="studio-paper'+(blank?" studio-blank":"")+'"><div class="studio-paper-heading"><div class="eyebrow">MANABITANE / FUTURE JOB STUDIO / 2040</div><h1>'+caption+'</h1><p>未来を想像した創作教材・実在する職業の情報ではありません。</p>'+(blank?"":'<p>テーマ：'+themeName(STUDIO_THEMES.find(t=>t.id===r.theme))+'</p>')+'</div><div class="studio-paper-fields">'+fieldsFor(r,blank).filter(([label])=>blank||label!=="職業の名前").map(([label,value])=>'<section class="studio-paper-field"><h2>'+esc(label)+'</h2>'+(blank?'<div class="studio-lines" aria-hidden="true"></div>':'<p>'+esc(value||"未記入")+'</p>')+'</section>').join("")+'</div><p class="studio-paper-foot">まなびたね · みらいのたね｜個人情報の記入・外部公開は不要です。</p></article>';
  main.querySelector("#studio-print").addEventListener("click",()=>window.print());
 }
 function show(route,id){switch(route){case "future-studio":hub();break;case "future-studio-edit":edit(id);break;case "future-studio-view":view(id);break;case "future-studio-paper":paper(id);break;case "future-studio-sheet":paper(null,true);break;default:missing();}}
 return {show};
}
