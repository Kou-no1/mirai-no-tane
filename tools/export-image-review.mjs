// Build a local, self-contained image review page. Never uploads or approves assets itself.
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {ROOT,planImageBatch,JOB_CHECKS} from "./import-image-batch.mjs";
import {readManifest,visualChecks,assetInfo} from "./audit-visuals.mjs";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const labels={subject:"題材と一致",quality:"構図・画質",text:"不要な文字なし","text-and-logo":"不要な文字・ロゴなし",appropriateness:"教材に適切",tools:"道具・機器の描写",safety:"安全・衛生",anatomy:"人体・手指・形状",stereotypes:"固定観念なし",similarity:"類似・重複なし"};
export function reviewRows(root,batchDir){
 // Use the same technical validation as intake. This call does not write anything.
 planImageBatch(root,batchDir);
 const batch=JSON.parse(fs.readFileSync(path.join(batchDir,"batch.json"),"utf8"));
 const jobs=new Map(JSON.parse(fs.readFileSync(path.join(root,"data/jobs.json"),"utf8")).jobs.map(j=>[j.id,j]));
 const visuals=new Map(readManifest(root).map(v=>[v.id,v]));
 return batch.items.map(item=>{
  const rec=item.kind==="visual"?visuals.get(item.id):jobs.get(item.id);
  const spec=item.kind==="visual"?rec.spec:{aspectRatio:"4:3",minWidth:960,minHeight:720,maxBytes:450000};
  const rel=path.join("images",item.kind,item.id+".webp"),filename=fs.realpathSync(path.join(batchDir,rel));
  if(!filename.startsWith(fs.realpathSync(batchDir)+path.sep))throw Error("Invalid image path");
  const b=fs.readFileSync(filename),info=assetInfo(b,spec);
  if(Object.keys(info).some(k=>item.asset[k]!==info[k]))throw Error("Image changed after validation");
  const clean={kind:item.kind,id:item.id,generator:item.generator,generationId:item.generationId,asset:info};
  return {item:clean,label:rec.label||rec.name,keys:item.kind==="job"?JOB_CHECKS:visualChecks(rec),base64:b.toString("base64")};
 });
}
// Embedded in the offline page. Return only editable fields, in current card order.
export function restoreDraft(report,current){
 if(report?.schemaVersion!==1 || report.kind!=="image-review-report" ||
    !Array.isArray(report.items) || report.items.length!==current.length)
  throw Error("確認記録の形式または枚数が違います。");
 const remaining=new Map(report.items.map(row=>[row?.id,row]));
 return current.map(({id,sha256,checks})=>{
  const row=remaining.get(id);
  if(!row || !remaining.delete(id) || row.sha256!==sha256)
   throw Error("画像のIDまたは内容が違います。");
  const keys=Object.keys(checks);
  if(!row.checks || Array.isArray(row.checks) || Object.keys(row.checks).length!==keys.length ||
    !keys.every(k=>Object.hasOwn(row.checks,k)&&typeof row.checks[k]==="boolean") ||
    typeof row.note!=="string" || row.note.length>1000)
   throw Error("確認項目またはメモの形式が違います。");
  return {checks:row.checks,note:row.note};
 });
}
export function reviewHtml(rows){
 if(!Array.isArray(rows)||!rows.length)throw Error("No review candidates");
 const batch=JSON.stringify({schemaVersion:1,items:rows.map(r=>r.item)}).replace(/</g,"\\u003c");
 const cards=rows.map((r,i)=>'<article data-index="'+i+'"><header><small>'+esc(r.item.id)+'</small><h2>'+esc(r.label)+'</h2><strong class="state">未確認</strong></header><button class="image" type="button" aria-label="原寸画像を開く：'+esc(r.label)+'"><img src="data:image/webp;base64,'+r.base64+'" alt="'+esc(r.label)+'のAI制作イラスト" width="'+r.item.asset.width+'" height="'+r.item.asset.height+'"></button><p class="decode">画像の読み込みを確認中</p><p>'+r.item.asset.width+'×'+r.item.asset.height+'px / '+r.item.asset.bytes+' bytes</p><div class="checks">'+r.keys.map(k=>'<label><input type="checkbox" data-check="'+esc(k)+'">'+esc(labels[k]||k)+'</label>').join("")+'</div><label>確認メモ（任意）<textarea maxlength="1000" rows="2"></textarea></label><details><summary>識別情報</summary><p>生成ID：'+esc(r.item.generationId)+'</p><p>SHA-256：'+esc(r.item.asset.sha256)+'</p></details></article>').join("");
 const js=String.raw`${restoreDraft.toString()}
const batch=JSON.parse(document.querySelector('#batch').textContent),cards=[...document.querySelectorAll('article[data-index]')],decoded=Array(cards.length).fill(false),$=s=>document.querySelector(s),approve=$('#approve'),reviewer=$('#reviewer'),date=$('#date'),rights=$('#rights');
const now=new Date();date.value=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
function records(){return cards.map((c,i)=>{const checks=Object.fromEntries([...c.querySelectorAll('[data-check]')].map(b=>[b.dataset.check,b.checked]));return {id:batch.items[i].id,sha256:batch.items[i].asset.sha256,decoded:decoded[i],checks,passed:decoded[i]&&Object.values(checks).every(Boolean),note:c.querySelector('textarea').value};});}
function update(){const r=records(),n=r.filter(x=>x.passed).length;cards.forEach((c,i)=>c.querySelector('.state').textContent=r[i].passed?'確認項目完了':'未確認');$('#status').textContent='確認項目完了 '+n+' / '+cards.length+'枚';$('#meter').value=n;approve.disabled=n!==cards.length||!reviewer.value.trim()||!date.value||!rights.checked;}
function output(data,name){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
cards.forEach((c,i)=>{const img=c.querySelector('img');img.decode().then(()=>{const a=batch.items[i].asset;decoded[i]=img.naturalWidth===a.width&&img.naturalHeight===a.height;c.querySelector('.decode').textContent=decoded[i]?'読み込み・寸法確認済み':'寸法不一致';update();}).catch(()=>{c.querySelector('.decode').textContent='画像読み込み失敗';update();});c.addEventListener('change',update);c.querySelector('.image').addEventListener('click',()=>{const full=$('#full');full.src=img.src;full.alt=img.alt;full.style.width=batch.items[i].asset.width+'px';$('#zoom').showModal();});});
for(const el of [reviewer,date,rights]){el.addEventListener('input',update);el.addEventListener('change',update);}
const resume=$('#resume'),message=$('#message');
resume.addEventListener('change',async()=>{
 const file=resume.files[0];
 if(!file)return;
 resume.disabled=true;
 try{
  if(file.size>4*1024*1024)throw Error();
  const report=JSON.parse(await file.text());
  const draft=restoreDraft(report,records());
  if(!confirm('今のチェックとメモを選んだ記録に置き換えます。確認者と利用条件は再確認が必要です。続けますか？')){
   message.textContent='読み込みを取り消しました。';return;
  }
  rights.checked=false;
  reviewer.value='';
  cards.forEach((card,i)=>{
   for(const box of card.querySelectorAll('[data-check]'))box.checked=draft[i].checks[box.dataset.check];
   card.querySelector('textarea').value=draft[i].note;
  });
  update();
  message.textContent='チェックとメモを復元しました。確認者・日付・利用条件を確認してください。';
 }catch{
  message.textContent='読み込めません。同じ画像・同じ確認項目の review-report.json を選んでください。';
 }finally{resume.disabled=false;resume.value='';}
});
$('#next').addEventListener('click',()=>{
 const first=records().findIndex(row=>!row.passed);
 if(first<0){message.textContent='全画像の確認項目が完了しています。';return;}
 const card=cards[first];
 (card.querySelector('[data-check]:not(:checked)')||card.querySelector('.image')).focus();
 card.scrollIntoView({block:'center'});
});
$('#close').addEventListener('click',()=>$('#zoom').close());
$('#report').addEventListener('click',()=>output({schemaVersion:1,kind:'image-review-report',reviewer:reviewer.value.trim(),reviewedAt:date.value,rightsChecked:rights.checked,items:records()},'review-report.json'));
approve.addEventListener('click',()=>{update();if(approve.disabled||!confirm('全件の内容と権利を実際に確認しましたか？ 承認記録の出力のみで公開はしません。'))return;const r=records();output({schemaVersion:1,items:batch.items.map((i,n)=>({...i,review:{status:'passed',reviewer:reviewer.value.trim(),reviewedAt:date.value,checks:r[n].checks}}))},'batch.json');});update();`;
 return '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>まなびたね｜画像レビュー</title><style>*{box-sizing:border-box}body{font-family:system-ui,sans-serif;color:#173a48;background:#eef3f4;margin:0;padding:clamp(12px,3vw,28px)}main{max-width:1200px;margin:auto}h1{font-size:clamp(24px,4vw,36px)}h2{margin:4px 0;font-size:20px}p{line-height:1.6}article,.controls{background:#fff;border:1px solid #acbdc5;border-radius:12px;padding:14px;min-width:0;overflow-wrap:anywhere}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:14px}.checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}label{display:block;margin:8px 0}input[type=checkbox]{width:19px;height:19px;vertical-align:middle;margin-right:6px;accent-color:#176e67}.checks label{border:1px solid #bdcbd0;border-radius:8px;padding:8px;min-height:44px}textarea,input[type=text],input[type=date]{display:block;width:100%;padding:8px;border:1px solid #9dafb8;border-radius:7px;font:inherit}button{min-height:46px;font:inherit;color:#173a48;background:#fff;border:1px solid #426879;border-radius:8px;padding:8px 12px;cursor:pointer}button:disabled{opacity:.45;cursor:not-allowed}.image{width:100%;padding:0;background:#f6f7f4;cursor:zoom-in}.image img{display:block;width:100%;height:auto;max-height:500px;object-fit:contain}input,button,textarea{max-width:100%}progress{width:100%;accent-color:#176e67}#approve{background:#145e59;color:#fff}dialog{width:95vw;height:94vh;max-width:none;overflow:auto;border:0;border-radius:10px}dialog::backdrop{background:#173a48b0}#close{position:sticky;top:0;display:block;margin:0 0 12px}#full{display:block;max-width:none;height:auto}details{overflow-wrap:anywhere}summary{cursor:pointer}@media(max-width:720px){.grid,.checks{grid-template-columns:1fr}}</style></head><body><main><h1>画像入稿レビュー</h1><p>未確認の画像です。実物と資料・利用条件を確認してください。このページは端末内だけで動作し、GitHubや本番を変更しません。</p><section class="controls"><strong id="status" role="status">未確認</strong><progress id="meter" value="0" max="'+rows.length+'"></progress><label>確認者（役割名可）<input id="reviewer" type="text" maxlength="100"></label><label>確認日<input id="date" type="date"></label><label><input id="rights" type="checkbox">生成元・利用条件を確認した</label><button id="report" type="button">途中の確認記録を出力</button> <button id="approve" type="button" disabled>全件確認後：承認用 batch.json を出力</button><p>自動保存はありません。途中の確認記録を出力すると、次回チェックとメモを復元できます。自分で保存した記録だけを使ってください。自動検査は職務・安全・権利の保証ではありません。</p><label>途中から再開（review-report.json）<input id="resume" type="file" accept=".json"></label><button type="button" id="next">最初の未確認画像へ</button><p role="status" id="message"></p></section><div class="grid">'+cards+'</div></main><dialog id="zoom"><button id="close" type="button">閉じる</button><img id="full" alt=""></dialog><script type="application/json" id="batch">'+batch+'</script><script>'+js+'</script></body></html>';
}
export function exportReview(root,batchDir,output){
 const dest=path.resolve(output),repo=fs.realpathSync(root),parent=fs.realpathSync(path.dirname(dest));
 if(parent===repo||parent.startsWith(repo+path.sep)||dest===repo||dest.startsWith(repo+path.sep))throw Error("Output must be outside the public repository");
 const rows=reviewRows(root,batchDir);fs.writeFileSync(dest,reviewHtml(rows),{flag:"wx"});return {items:rows.length,output:dest};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const [batchDir,output]=process.argv.slice(2);if(!batchDir||!output)throw Error("Usage: node tools/export-image-review.mjs <extracted batch dir> <outside-repo review.html>");
 console.log(JSON.stringify(exportReview(ROOT,batchDir,output),null,2));
}
