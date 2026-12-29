import {auditCases,VERDICTS} from "./project-audit-data.mjs";
import {auditDraft,editAudit,checkAudit,auditFeedback,auditProgress,auditPaper} from "./project-audit-state.mjs";
import {PROJECTS,projectById} from "./project-data.mjs";
export function createProjectAuditUI({main,esc,page,getState,setState,missing,storageOK}){
 const state=()=>getState().projects.audit;
 const save=v=>setState({...getState().projects,audit:v});
 const link=(r,l,cls="career-secondary")=>'<a class="'+cls+'" href="#'+r+'">'+esc(l)+'</a>';
 const label=v=>VERDICTS.find(x=>x[0]===v)?.[1]||"未選択";
 const btn=(id,k,v,l,sel)=>'<button type="button" class="project-choice audit-choice" data-audit-id="'+esc(id)+'" data-audit-key="'+k+'" data-audit-value="'+esc(v)+'" aria-pressed="'+sel+'">'+esc(l)+'</button>';
 function panel(id){
  const p=auditProgress(state(),id);
  return '<section class="card audit-panel"><h2>AIの回答を検証しよう</h2><p>架空の資料とAIの回答例を比べ、根拠を見つける2つの練習。'+p.checked+' / '+p.total+'件を確認済み。</p><div class="row">'+link("project-audit/"+id,"AI回答検証ラボ →","guide-primary")+link("project-audit-sheet/"+id,"白紙教材 →")+(p.checked?link("project-audit-paper/"+id,"確認レポート →"):"")+'</div></section>';
 }
 function hub(){
  main.innerHTML=link("projects","← 探究ラボ","future-back")+page("AI回答検証ラボ","AIの回答例を資料と比べて、根拠・矛盾・未確認を見分けよう。")+'<p class="project-note">24の架空の練習問題。回答例には意図的な誤りや根拠不足があります。実際のAI回答や実測値ではありません。外部AIは使いません。</p><div class="project-grid">'+PROJECTS.map(p=>{const a=auditProgress(state(),p.id);return '<article class="card audit-card"><h2>'+esc(p.title)+'</h2><p>'+a.checked+' / '+a.total+'件確認済み</p>'+link("project-audit/"+p.id,"検証する →","guide-primary")+'</article>';}).join("")+'</div>';
 }
 function show(id){
  const p=projectById(id);if(!p)return missing();const cases=auditCases(id);
  main.innerHTML=link("project/"+id,"← 探究に戻る","future-back")+page("AI回答検証： "+esc(p.title),"資料と回答例を比べ、判断と根拠を選ぼう。")+'<p class="project-note">すべて架空の記録です。AI回答例は正しいとは限りません。確認ボタンで理由を読み、何度でも考え直せます。点数・順位はありません。</p><p id="audit-progress" role="status"></p>'+cases.map((c,i)=>'<article class="card audit-case" id="audit-'+c.id+'"><h2>練習 '+(i+1)+'</h2><p class="audit-claim"><strong>検証するAI回答例（未確認）</strong><br>'+esc(c.claim)+'</p><fieldset><legend>1. この回答は資料と合っている？</legend><div class="project-filter">'+VERDICTS.map(([v,l])=>btn(c.id,"verdict",v,l,false)).join("")+'</div></fieldset><fieldset><legend>2. 判断に最も役立つ資料はどれ？</legend><div class="audit-evidence-grid">'+c.evidence.map((s,j)=>btn(c.id,"evidence",j,String.fromCharCode(65+j)+". "+s,false)).join("")+'</div></fieldset><button type="button" class="guide-primary audit-check" data-audit-check="'+c.id+'">根拠と理由を確認する →</button><div class="audit-feedback" data-audit-feedback="'+c.id+'" aria-live="polite"></div></article>').join("")+'<p id="audit-storage" role="status"></p><div class="row">'+link("project-audit-sheet/"+id,"白紙教材 →")+'<span id="audit-print-link"></span>'+link("project/"+id,"探究に戻る →","guide-primary")+'</div>';
  function draw(){
   for(const c of cases){
    const d=auditDraft(c,state().drafts[c.id]),r=state().results[c.id],feedback=auditFeedback(c.id,r);
    main.querySelectorAll('[data-audit-id="'+c.id+'"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.auditKey==="verdict"?d.verdict===b.dataset.auditValue:d.evidence===Number(b.dataset.auditValue))));
    main.querySelector('[data-audit-check="'+c.id+'"]').disabled=!d.verdict||d.evidence===null;
    main.querySelector('[data-audit-feedback="'+c.id+'"]').innerHTML=feedback?'<div class="audit-result"><h3>前回の確認結果</h3><p>あなたの判断：'+esc(label(r.verdict))+' ／ 資料 '+String.fromCharCode(65+r.evidence)+'</p><p>'+esc(feedback.verdictMatch&&feedback.evidenceMatch?"判断と根拠が一致したね。":"資料をもう一度比べてみよう。")+'</p><p><strong>考え方の例：</strong>'+esc(feedback.expectedVerdict)+'</p><p><strong>根拠：</strong>'+esc(feedback.expectedEvidence)+'</p><p>'+esc(feedback.reason)+'</p><small>再確認するまで前回の結果を保持します。</small></div>':"";
   }
   const p=auditProgress(state(),id);main.querySelector("#audit-progress").textContent=p.checked+" / "+p.total+"件を確認済み（正答数ではありません）";
   main.querySelector("#audit-storage").textContent=storageOK()?"選択と確認結果は端末内に保存されます。":"端末保存に失敗しました。設定からバックアップしてください。";
   main.querySelector("#audit-print-link").innerHTML=p.checked?link("project-audit-paper/"+id,"確認レポート →"):"";
  }
  main.querySelectorAll("[data-audit-id]").forEach(b=>b.addEventListener("click",()=>{save(editAudit(state(),b.dataset.auditId,b.dataset.auditKey,b.dataset.auditKey==="evidence"?Number(b.dataset.auditValue):b.dataset.auditValue));draw();}));
  main.querySelectorAll("[data-audit-check]").forEach(b=>b.addEventListener("click",()=>{const next=checkAudit(state(),b.dataset.auditCheck,new Date().toLocaleDateString("ja-JP"));if(next===state())return;save(next);draw();}));draw();
 }
 function paper(id,blank){
  const model=auditPaper(state(),id,blank),p=projectById(id);if(!model||!p)return missing();
  main.innerHTML='<div class="row no-print">'+link("project-audit/"+id,"← 検証ラボに戻る","future-back")+'<button type="button" class="guide-primary" id="audit-print">印刷・PDF保存</button></div><article class="project-paper audit-paper"><div class="eyebrow">MIRAI / EVIDENCE CHECK</div><h1>'+esc(p.title)+'：AI回答検証</h1><p>'+esc(blank?"白紙ワークシート":"保存した確認レポート")+'</p><p>架空の回答例と記録。未確認の回答をそのまま事実にしない。</p>'+model.cases.map((c,i)=>'<section class="project-paper-field"><h2>練習 '+(i+1)+'</h2><p>'+esc(c.claim)+'</p><ol type="A">'+c.evidence.map(e=>'<li>'+esc(e)+'</li>').join("")+'</ol>'+(blank?'<p>判断：一致・矛盾・資料不足　／　根拠の資料： A・B・C</p><div class="project-lines" aria-label="理由の記入欄"></div>':c.record?'<p>自分の判断：'+esc(label(c.record.verdict))+' ／ 資料 '+String.fromCharCode(65+c.record.evidence)+'</p><p>考え方の例：'+esc(label(c.verdict))+' ／ 資料 '+String.fromCharCode(65+c.key)+'</p><p>'+esc(c.reason)+'</p>':"<p>未確認</p>")+'</section>').join("")+'<small>氏名の記入は不要。職業適性や成績を判定しません。</small></article>';
  main.querySelector("#audit-print").addEventListener("click",()=>window.print());
 }
 return {panel,hub,show,paper};
}
