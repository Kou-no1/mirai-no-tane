import test from "node:test";import assert from "node:assert/strict";
import {reviewHtml} from "../tools/export-image-review.mjs";
test("review page embeds only candidate metadata, never preapproves",()=>{const r={item:{kind:"visual",id:"deep-place-baker",generator:"GPT Images",generationId:"fixture",asset:{width:1200,height:800,bytes:10,sha256:"a".repeat(64)}},label:'<script>alert(1)</script>',keys:["subject","safety"],base64:"AAAA"};const html=reviewHtml([r]);assert.match(html,/data:image\/webp;base64,AAAA/);assert.match(html,/&lt;script&gt;alert\(1\)&lt;\/script&gt;/);assert.match(html,/id="approve" type="button" disabled/);assert.doesNotMatch(html,/type="checkbox"[^>]*\bchecked\b/);assert.doesNotMatch(html,/<script src=|<script>alert\(1\)/);assert.match(html,/img\.decode\(\)/);assert.throws(()=>reviewHtml([]));});

import {restoreDraft} from "../tools/export-image-review.mjs";
const current=["a","b"].map(id=>({id,sha256:id.repeat(64),checks:{subject:false},note:""}));
function fixture(){
 const items=structuredClone(current).reverse();
 items[0].note="後で確認";
 items[0].checks.subject=true;
 return {schemaVersion:1,kind:"image-review-report",items,rightsChecked:true};
}
test("restore by ID, excluding prior approval and decode fields",()=>{
 const report=fixture();
 Object.assign(report.items[0],{passed:true,decoded:true});
 assert.deepEqual(restoreDraft(report,current),[
  {checks:{subject:false},note:""},{checks:{subject:true},note:"後で確認"}
 ]);
});
test("reject the entire draft on incompatible or malformed input",()=>{
 for(const mutate of [
  r=>r.schemaVersion++,r=>r.kind="batch",r=>r.items.pop(),
  r=>r.items[1]=r.items[0],r=>r.items[1].sha256="different",
  r=>r.items[1].checks.subject="false",r=>r.items[1].checks.extra=true,
  r=>r.items[1].checks={},r=>r.items[1].note="長".repeat(1001)
 ]){
  const report=fixture();
  mutate(report);
  assert.throws(()=>restoreDraft(report,current));
 }
});

const formatError="確認記録の形式または枚数が違います。";
const fieldsError="確認項目またはメモの形式が違います。";
for(const [name,mutate,message] of [
 ["null report",()=>null,formatError],
 ["null item",r=>{r.items[1]=null;},formatError],
 ["array checks",r=>{r.items[1].checks=[];},fieldsError],
 ["numeric note",r=>{r.items[1].note=0;},fieldsError],
 ["1001 characters",r=>{r.items[1].note="字".repeat(1001);},fieldsError],
 ["renamed key",r=>{r.items[1].checks={other:true};},fieldsError],
 ["invalid reviewer",r=>{r.reviewer=[];},formatError],
 ["long reviewer",r=>{r.reviewer="名".repeat(101);},formatError],
 ["invalid date type",r=>{r.reviewedAt=0;},formatError],
 ["long date",r=>{r.reviewedAt="2026-01-011";},formatError],
 ["changed image",r=>{r.items[0].sha256="x";},"画像が違います（1件）。対象ID：b"],
 ["all changes",r=>{for(const row of r.items)row.sha256="x";},"画像が違います（2件）。対象ID：a、b"]
]){
 test("reject draft: "+name,()=>{
  const report=fixture();
  const input=mutate(report);
  assert.throws(()=>restoreDraft(input===undefined?report:input,current),{message});
 });
}
test("restore a 1000-character note",()=>{
 const report=fixture();
 report.items[0].note="字".repeat(1000);
 assert.equal(restoreDraft(report,current)[1].note,report.items[0].note);
});
