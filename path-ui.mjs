import {PATH_ROUTES,PATH_SOURCES,ACADEMIC_FIELDS} from "./path-data.mjs";
import {PLAN_LIMIT,PLAN_FIELDS,addPlan,editPlan,removePlan,fieldsForJob,searchFields} from "./path-state.mjs";
export function createPathUI({main,esc,btn,page,getState,getJobs,getJob,searchJobs,savePath,go,render,say,missing}){
 const link=(href,body,cls="")=>'<a class="'+cls+'" href="'+href+'">'+body+'</a>';
 const getRoute=id=>PATH_ROUTES.find(r=>r.id===id),getField=id=>ACADEMIC_FIELDS.find(f=>f.id===id),getSource=id=>PATH_SOURCES.find(s=>s.id===id);
 const plans=()=>getState().path.plans,ids=()=>new Set(getJobs().map(j=>j.id)),find=id=>plans().find(p=>p.id===id);
 const title=p=>p.title.trim()||getRoute(p.route).name;
 const button=(label,action,attrs="",cls="")=>btn(label,"path-"+action,attrs,cls);
 const pressed=v=>' aria-pressed="'+Boolean(v)+'"';
 const back=(href="#path",label="進路の地図")=>link(href,"← "+esc(label),"path-back no-print");
 function sourceLink(s){return '<a class="path-source-link" href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+' ↗</a><p class="muted">'+esc(s.scope)+'｜確認日 '+esc(s.checked)+'</p>';}
 function addButton(route="",field="",job=""){return route?button("進路候補に追加","add",'data-id="'+esc(route)+'" data-field="'+esc(field)+'" data-job="'+esc(job)+'"',"primary"):link("#path-routes"+(field||job?"/"+esc(field)+":"+esc(job):""),"この学問に関わる進路を考える →","primary adv-action-link");}
 function planCard(p){return '<article class="card path-plan-card"><span class="eyebrow">'+esc(getRoute(p.route).name)+'</span><h3>'+esc(title(p))+'</h3>'+(p.field?'<p>'+esc(getField(p.field).name)+'</p>':"")+(p.job?'<p>関心のある仕事：'+esc(getJob(p.job)?.name||"")+'</p>':"")+link("#path-plan/"+p.id,"調べたことを記録する →","learning-link")+'</article>';}
 function hub(){
 main.innerHTML=page("進路の地図","将来を一つに決めるのではなく、いくつもの学び方や働き方を知り、自分で調べて比べよう。")+
 '<section class="path-hero"><div><div class="eyebrow">FUTURE PATH / LEARNING & CAREER</div><h2>どんな学び方があるだろう？</h2><p>学問・学校・仕事の関係から、次に調べたいことを見つけよう。</p><div class="row">'+link("#path-fields","学問を探す","primary adv-action-link")+link("#path-routes","進路の種類を見る","path-outline-link")+'</div></div><svg viewBox="0 0 180 120" class="path-hero-art" aria-hidden="true"><path d="M25 60h48m0 0V22h66M73 60h66M73 60v38h66" fill="none" stroke="#ebd5a7" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="60" r="12" fill="#f1d4a0"/><circle cx="140" cy="22" r="12" fill="#a4cad3"/><circle cx="140" cy="60" r="12" fill="#d5b5a0"/><circle cx="140" cy="98" r="12" fill="#a7c5a8"/></svg></section>'+
 '<div class="grid path-module-grid">'+[["fields","学問図鑑","28分野の学びから仕事を探す。","学"],["routes","進路の種類","中学・高校などの卒業後の選択肢を知る。","道"],["compare","進路比較","最大3候補を自分の観点で比べる。","比"],["sources","公式情報を調べる","学校・職業・進学資金の確認先。","本"]].map(([id,t,d,icon])=>'<a class="card path-module" href="#path-'+id+'"><span class="path-symbol" aria-hidden="true">'+icon+'</span><h3>'+t+'</h3><p>'+d+'</p></a>').join("")+'</div>'+
 '<section><div class="row space"><h2>自分の進路候補（'+plans().length+' / '+PLAN_LIMIT+'）</h2>'+link("#path-compare","比較表を見る →")+'</div><div class="grid">'+(plans().map(planCard).join("")||"<p>まだ候補はありません。進路の種類を調べ、気になる候補を追加しよう。</p>")+'</div></section><section class="card"><h2>進学資金・資格・働き方も調べよう</h2><p>進路を選ぶために必要な資格や費用、生活の条件を考える。</p>'+link("#life","未来の生活設計へ →","learning-link")+'</section><section class="card"><h2>進路を考えるときの大切なこと</h2><p>学問と職業のつながりは例です。資格や採用条件、入学条件、学費、支援の内容は学校・事業者・制度により異なります。職業図鑑の草案だけで判断せず、公式資料や先生・家族との相談を通じて確かめましょう。</p><p>職業や学校の種類の優劣を判定する機能ではありません。</p></section>';
 }
 function fields(){
 main.innerHTML=back()+page("学問図鑑","何を学ぶのか、どのような仕事の考え方と関係するのかを知ろう。学部・学科の名称と内容は学校によって異なります。")+'<label for="path-search">学問名・学ぶテーマ</label><input class="search" id="path-search" type="search" placeholder="例：心理、情報、環境、生命"><p id="path-field-count" aria-live="polite"></p><div id="path-field-grid" class="grid"></div>';
 const input=main.querySelector("#path-search");const draw=()=>{const found=searchFields(input.value);main.querySelector("#path-field-count").textContent=found.length+"分野";main.querySelector("#path-field-grid").innerHTML=found.map((f,i)=>'<a class="card path-field-card" href="#path-field/'+f.id+'"><span class="eyebrow">ACADEMIC FIELD</span><h2>'+esc(f.name)+'</h2><p>'+esc(f.summary)+'</p><span class="muted">'+esc(f.topics.join("・"))+'</span><span class="path-more">学びを見る →</span></a>').join("")||"<p>別の言葉で検索してみよう。</p>";};input.addEventListener("input",draw);draw();
 }
 function field(id){
 const f=getField(id);if(!f)return missing();
 main.innerHTML=back("#path-fields","学問図鑑")+page(esc(f.name),esc(f.summary))+'<section class="card"><h2>学ぶテーマの例</h2><div class="grid compact">'+f.topics.map(t=>'<div class="path-topic">'+esc(t)+'</div>').join("")+'</div><p class="muted">学びの内容は例であり、特定の学校のカリキュラムではありません。</p></section>'+
 '<section><h2>学びとつながる仕事の例</h2><div class="grid">'+f.jobs.map(id=>getJob(id)).filter(Boolean).map(j=>'<article class="card"><h3>'+link("#job/"+j.id,esc(j.name))+'</h3><p>'+esc(j.summary)+'</p>'+link("#job/"+j.id,"職業図鑑へ →","learning-link")+'</article>').join("")+'</div><p class="muted">関連職業の免許や資格が取得できることを保証するものではありません。必要な条件は個別に確認してください。</p></section>'+
 '<section class="card"><h2>進路探究を進める</h2><p>どの学校でどのように学べるか、公式資料で確認しよう。</p><div class="row">'+addButton("",id,"")+link("#study","教科と仕事のつながり →","learning-link")+'</div>'+sourceLink(getSource("mext-directory"))+'</section>';
 }
 function routes(id){
 const [fieldId,jobId]=String(id||"").split(":"),f=getField(fieldId),j=getJob(jobId);
 main.innerHTML=back()+page("進路の種類","学び方・学校の種類・働きながら学ぶ道など、複数の選択肢を比べよう。")+(f||j?'<div class="card"><p>関心：'+esc(f?.name||"")+(f&&j?" ／ ":"")+esc(j?.name||"")+'</p><p class="muted">以下は進路を調べるための一般的な選択肢。選んだ職業に必要な進路や資格を保証しません。</p></div>':"")+
 ["中学校の後","高校などの後","条件に応じた学び"].map(group=>'<section><h2>'+esc(group)+'</h2><div class="grid">'+PATH_ROUTES.filter(r=>r.stage===group).map(r=>'<article class="card path-route-card"><span class="eyebrow">'+esc(group)+'</span><h3>'+esc(r.name)+'</h3><p>'+esc(r.summary)+'</p><strong>確認すること</strong><p>'+esc(r.check)+'</p><details class="path-source"><summary>公式資料・確認範囲</summary>'+sourceLink(getSource(r.source))+'</details>'+addButton(r.id,f?.id||"",j?.id||"")+'</article>').join("")+'</div></section>').join("")+
 '<section class="card"><h2>学校の選び方</h2><p>高校の学科と全日制・定時制・通信制などの課程は別の観点です。学校ごとの履修内容、入試、生活環境や支援も確認してください。</p>'+link("#path-compare","進路候補の比較 →","learning-link")+'</section>';
 }
 function plan(id){
 const p=find(id);if(!p)return missing();const r=getRoute(p.route);
 main.innerHTML=back("#path-compare","進路比較")+page("進路候補の調査ノート",esc(r.name))+
 '<section class="card path-plan-editor"><label for="path-plan-title">候補の名前（任意）</label><input id="path-plan-title" class="search" maxlength="80" placeholder="例：情報系の大学で学ぶ" value="'+esc(p.title)+'">'+
 '<h2>学びたい分野（任意）</h2><p class="muted">学問を選ぶと、関連する仕事の例に移動できます。資格や進学先の保証ではありません。</p><div class="path-picker"><div class="row">'+button("指定しない","set-field",'data-id=""'+pressed(!p.field))+ACADEMIC_FIELDS.map(f=>button(esc(f.name),"set-field",'data-id="'+f.id+'"'+pressed(p.field===f.id))).join("")+'</div></div>'+
 '<h2>関心のある仕事（任意）</h2><div class="row space"><p id="path-job-current">'+(p.job?esc(getJob(p.job)?.name||""):"まだ指定していません")+'</p>'+button("指定しない","set-job",'data-id=""'+pressed(!p.job))+'</div><label for="path-job-search">職業を探す</label><input id="path-job-search" class="search" type="search" placeholder="職業名・興味・教科"><div id="path-job-options" class="grid compact path-job-options"></div>'+
 '<h2>自分で調べたこと</h2><p class="muted">未確認の項目は空欄で大丈夫。個人の連絡先や本人を特定できる情報は入力しないでください。</p>'+PLAN_FIELDS.map(([key,label])=>'<div class="path-note-field"><label for="path-note-'+key+'">'+esc(label)+'</label><textarea id="path-note-'+key+'" data-path-note="'+key+'" maxlength="1000" rows="3" placeholder="自分で確認した内容を書こう">'+esc(p.notes[key]||"")+'</textarea></div>').join("")+
 '<div class="row">'+link("#path-compare","比較表を見る","primary adv-action-link")+button("この候補を削除","remove",'data-id="'+id+'"')+'</div></section><section class="card"><h2>確認する資料</h2>'+sourceLink(getSource(r.source))+sourceLink(getSource("jobtag"))+sourceLink(getSource("jasso"))+'</section>';
 const titleInput=main.querySelector("#path-plan-title");titleInput.addEventListener("input",()=>savePath(editPlan(getState().path,id,"title",titleInput.value,ids())));
 main.querySelectorAll("[data-path-note]").forEach(el=>el.addEventListener("input",()=>savePath(editPlan(getState().path,id,el.dataset.pathNote,el.value,ids()))));
 const input=main.querySelector("#path-job-search");const draw=()=>{const found=searchJobs(getJobs(),input.value).slice(0,12);main.querySelector("#path-job-options").innerHTML=found.map(j=>button(esc(j.name),"set-job",'data-id="'+j.id+'"'+pressed(p.job===j.id))).join("")||"<p>見つかりませんでした。</p>";};input.addEventListener("input",draw);draw();
 }
 function compare(){
 const ps=plans();main.innerHTML=back()+page("進路候補を比べる","入試・費用だけでなく、自分が学びたいこと、生活環境、必要な支援や次に調べることも大切にしよう。")+'<div class="row space"><p>'+ps.length+' / '+PLAN_LIMIT+'候補</p>'+link("#path-routes","候補を追加する →","primary adv-action-link")+'</div>'+
 (ps.length?'<div class="path-compare-wrap" tabindex="0" role="region" aria-label="進路候補の比較表。横にスクロールできます。"><table class="path-compare-table"><thead><tr><th scope="col">比較すること</th>'+ps.map(p=>'<th scope="col">'+esc(title(p))+'<p>'+link("#path-plan/"+p.id,"記録を開く →")+'</p></th>').join("")+'</tr></thead><tbody>'+[["進路の種類",p=>getRoute(p.route).name],["関心のある学問",p=>getField(p.field)?.name],["関心のある仕事",p=>getJob(p.job)?.name],...PLAN_FIELDS.map(([key,label])=>[label,p=>p.notes[key]])].map(([label,value])=>'<tr><th scope="row">'+esc(label)+'</th>'+ps.map(p=>{const v=value(p);return '<td>'+(v&&v.trim()?esc(v):'<span class="muted">確認待ち</span>')+'</td>';}).join("")+'</tr>').join("")+'</tbody></table></div>':'<section class="card"><p>まだ候補がありません。進路の種類から興味のある道を追加してみよう。</p></section>')+
 '<section class="card"><h2>比較のあとで</h2><p>決められなかったことも大切な気づきです。先生や家族、進路相談の担当者と一緒に、分からない情報を確かめよう。自動で順位や合格可能性は表示しません。</p>'+link("#path-sources","公式資料を探す →","learning-link")+'</section>';
 }
 function sources(){main.innerHTML=back()+page("公式情報を調べる","学校・職業・支援制度の情報は変更されることがあります。出典と確認範囲を確かめ、最新の資料を使いましょう。")+'<div class="grid">'+PATH_SOURCES.map(s=>'<article class="card"><h2>公式情報</h2>'+sourceLink(s)+'</article>').join("")+'</div><p class="muted">外部サイトへ移動します。個人情報はみらいのたねから送信しませんが、外部サイトの利用条件を確認してください。</p>';}
 function action(a,el){const id=el.dataset.id,pid=location.hash.slice(1).split("/")[1];
  if(a==="path-add"){const r=addPlan(getState().path,id,el.dataset.field,el.dataset.job,ids());if(!r.plan){say("進路候補は3件までです。比較表で不要な候補を整理してください。");return;}savePath(r.state);go("path-plan/"+r.plan.id);return;}
  if(a==="path-set-field"||a==="path-set-job"){savePath(editPlan(getState().path,pid,a==="path-set-field"?"field":"job",id,ids()));render();return;}
  if(a==="path-remove"&&find(id)&&confirm("この進路候補を削除しますか？ 他の学習記録は残ります。")){savePath(removePlan(getState().path,id));go("path-compare");}
 }
 function show(route,id){switch(route){case "path":hub();break;case "path-fields":fields();break;case "path-field":field(id);break;case "path-routes":routes(id);break;case "path-plan":plan(id);break;case "path-compare":compare();break;case "path-sources":sources();break;default:missing();}}
 return {show,action};
}
