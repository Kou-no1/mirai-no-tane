import {PROJECT_STAGES} from "./project-data.mjs";
import {STAGE_LABELS} from "./project-state.mjs";
import {usageThemes,usagePlan} from "./usage-guide.mjs";
export function createUsageGuideUI({main,esc,page,getStage}){
 const link=(route,label,cls="career-secondary")=>'<a class="'+cls+'" href="#'+route+'">'+esc(label)+'</a>';
 function panel(){return '<section class="card use-guide-panel"><h2>先生・保護者の方へ</h2><p>授業45/50分・家庭10分の使い方、印刷教材と端末内保存の注意点をまとめました。</p>'+link("use-guide","使い方を確認する →","guide-primary")+'</section>';}
 function show(){
  let stage=PROJECT_STAGES.includes(getStage())?getStage():"p56",project="";
  main.innerHTML=link("home","← ホーム","future-back")+page("学校・家庭での使い方","時間や興味に合わせて、既存の教材を組み合わせよう。")+'<p class="project-note">独自の学習例で、正式な教科配当ではありません。学年・テーマを選んでもアプリの学年設定は変わりません。</p><section class="card"><h2>学年・テーマを選ぶ</h2><div class="project-filter" role="group" aria-label="学年">'+PROJECT_STAGES.map(s=>'<button type="button" class="project-choice" data-use-stage="'+s+'" aria-pressed="'+(s===stage)+'">'+esc(STAGE_LABELS[s])+'</button>').join("")+'</div><div id="use-themes" class="use-theme-grid"></div></section><div id="use-plan"></div><section class="card"><h2>端末と記録の準備</h2><p>授業前にオンラインでアプリを開き、基本教材が読み込めることを確認します。学校の端末・ネットワークのルールに従ってください。動画・未取得の画像・外部資料はオンラインが必要です。</p><p>端末内の記録は利用者別に自動分離されません。共有端末では氏名などを書かず、必要な記録をダウンロードしてから先生や保護者と整理してください。</p>'+link("settings","オフライン・記録管理を確認 →")+'</section>';
  function draw(){
   const themes=usageThemes(stage);
   if(!themes.some(p=>p.id===project))project=themes[0]?.id||"";
   main.querySelector("#use-themes").innerHTML=themes.map(p=>'<button type="button" class="project-choice use-theme" data-use-project="'+p.id+'" aria-pressed="'+(p.id===project)+'">'+esc(p.title)+'</button>').join("");
   main.querySelectorAll("[data-use-stage]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.useStage===stage)));
   const plan=usagePlan(project,stage);if(!plan)return;
   const p=plan.project;
   const steps=rows=>'<ol class="use-steps">'+rows.map(x=>'<li><strong>'+x.minutes+'分：'+esc(x.text)+'</strong>'+link(x.route,"教材を開く →")+'</li>').join("")+'</ol>';
   main.querySelector("#use-plan").innerHTML='<section class="card use-guide-plan"><h2>学校：'+plan.minutes+'分の授業例</h2><p>'+esc(p.title)+' ／ '+esc(plan.label)+'</p>'+steps(plan.school)+'<p>時間は目安です。すべての体験の完了を求めず、学習者の状況に合わせて活動を選んでください。</p><div class="row">'+link(plan.lessonRoute,"この学年の指導案 →","guide-primary")+link(plan.sheetRoute,"白紙ワークシート →")+'</div></section><section class="card use-guide-plan"><h2>家庭：10分の親子探究例</h2>'+steps(plan.family)+'<h3>身近なチャレンジ</h3><p>'+esc(plan.challenge)+'</p><p>問いかけの例：「どんな仕事だった？」「どんな人を支えている？」「次は何を調べたい？」</p><div class="row">'+link("journey/"+project,"保存した成果を見る →")+link("roadmap/"+project,"次の学びを考える →")+'</div></section>';
  }
  main.querySelectorAll("[data-use-stage]").forEach(b=>b.addEventListener("click",()=>{stage=b.dataset.useStage;draw();}));
  main.querySelector("#use-themes").addEventListener("click",e=>{const b=e.target.closest("[data-use-project]");if(!b)return;project=b.dataset.useProject;draw();main.querySelector('[data-use-project="'+project+'"]')?.focus({preventScroll:true});});
  draw();
 }
 return {panel,show};
}
