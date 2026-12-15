export const GAMES=[
 {id:"packing",job:"baker",name:"パンの袋詰め",kana:"パンを ふくろに いれよう",description:"3袋それぞれにパンを4個ずつ入れる。合計とまとまりを確認しよう。",type:"packing",target:[4,4,4],explanation:"4個ずつ3袋で12個。合計が12個でも、袋ごとの個数が違うと注文と一致しない。"},
 {id:"sorting",job:"quality",name:"部品の品質仕分け",kana:"ぶひんを わけよう",description:"架空の部品を、練習用の長さ9.8〜10.2cmに収まるか確認する。",type:"sorting",measurements:[10,10.4,9.9,9.7,10.2],min:9.8,max:10.2,explanation:"9.8〜10.2cmの範囲（両端を含む）に入るのはA・C・E。B・Dは担当者と再確認する。実際の製品の基準ではない。"},
 {id:"water-data",job:"water-plant",name:"水の測定データ調査",kana:"みずの きろくを しらべよう",description:"架空の観測値から、練習用の範囲2〜3を外れたものを全て選ぶ。",type:"water",measurements:[2,2,8,3,2,9],min:2,max:3,explanation:"Cの8とFの9が練習用の範囲外。異なる値を見つけたら担当者と測定や記録を確認する。実際の水質の安全性を示すデータではない。"}
,{"id":"packing-mixed","job":"baker","name":"パンの注文を袋ごとにそろえる","kana":"ふくろごとの ちゅうもん","description":"袋Aに3個、Bに5個、Cに4個。注文ごとに個数を確認しよう。","type":"packing","target":[3,5,4],"explanation":"Aは3個、Bは5個、Cは4個。合計は12個。同じ合計でも袋ごとの注文が合っているかが大切。","level":"advanced","base":"packing"},
{"id":"sorting-precision","job":"quality","name":"異なる基準で部品を仕分ける","kana":"ぶひんの はんいを くらべよう","description":"架空の部品を、練習用の長さ14.7〜15.3cmの範囲に入るか確認する。","type":"sorting","measurements":[14.7,15.4,15,14.6,15.3,15.1],"min":14.7,"max":15.3,"explanation":"練習用の範囲に両端も含めるとA・C・E・F。B・Dは再確認する。実際の製品の基準ではない。","level":"advanced","base":"sorting"},
{"id":"water-review","job":"water-plant","name":"別の観測範囲で記録を調べる","kana":"べつの はんいで きろくを みよう","description":"架空の観測値の練習用の範囲4〜6を外れたものを全て選ぶ。","type":"water","measurements":[4,7,6,3,5,6,8,4],"min":4,"max":6,"explanation":"Bの7、Dの3、Gの8が練習用の範囲外。範囲の端の4と6は含む。実際の水質・安全性を表すデータではない。","level":"advanced","base":"water-data"}
];
export const gameById=id=>GAMES.find(g=>g.id===id);
function defaults(g){return g.type==="packing"?g.target.map(()=>0):g.type==="sorting"?g.measurements.map(()=>null):g.measurements.map(()=>false);}
export function cleanGame(g,raw){
 const values=defaults(g).map((def,i)=>{const v=raw?.values?.[i];if(g.type==="packing")return Number.isInteger(v)?Math.max(0,Math.min(8,v)):0;if(g.type==="sorting")return v==="accept"||v==="review"?v:null;return v===true;});
 return {values,completedAt:typeof raw?.completedAt==="string"?raw.completedAt.slice(0,40):""};
}
export function cleanGames(raw){const out={};for(const g of GAMES)if(raw?.[g.id]&&typeof raw[g.id]==="object")out[g.id]=cleanGame(g,raw[g.id]);return out;}
export function gameState(records,id){const g=gameById(id);return g?cleanGame(g,records?.[id]):null;}
export function updateGame(records,id,index,action){
 const g=gameById(id),p=gameState(records,id);if(!g||!p||!Number.isInteger(index)||index<0||index>=p.values.length)return records;
 const values=[...p.values];
 if(g.type==="packing"&&(action==="add"||action==="remove"))values[index]=Math.max(0,Math.min(8,values[index]+(action==="add"?1:-1)));
 else if(g.type==="sorting"&&(action==="accept"||action==="review"))values[index]=action;
 else if(g.type==="water"&&action==="toggle")values[index]=!values[index];
 else return records;
 return {...records,[id]:{...p,values}};
}
export function evaluateGame(id,record){
 const g=gameById(id);if(!g)return {valid:false,ok:false,remaining:0};const p=cleanGame(g,record);
 if(g.type==="sorting"&&p.values.some(v=>v===null))return {valid:false,ok:false,remaining:p.values.filter(v=>v===null).length};
 const expected=g.type==="packing"?g.target:g.measurements.map(n=>g.type==="sorting"?(n>=g.min&&n<=g.max?"accept":"review"):(n<g.min||n>g.max));
 const remaining=p.values.filter((v,i)=>v!==expected[i]).length;
 return {valid:true,ok:remaining===0,remaining};
}
export function checkGame(records,id,date){const p=gameState(records,id),r=evaluateGame(id,p);return {...r,records:r.ok&&p?{...records,[id]:{...p,completedAt:p.completedAt||(typeof date==="string"?date.slice(0,40):"")}}:records};}
export function resetGame(records,id){const g=gameById(id),p=gameState(records,id);return g?{...records,[id]:{values:defaults(g),completedAt:p.completedAt}}:records;}

export function practicePlan(id,record){
 const g=gameById(id);if(!g)return null;
 const p=cleanGame(g,record),count=g.type==="packing"?p.values.filter((v,i)=>v===g.target[i]).length:g.type==="sorting"?p.values.filter(v=>v!==null).length:p.values.filter(Boolean).length;
 const total=p.values.length;
 const steps=g.type==="packing"?["袋ごとの注文を読む","各袋に必要な個数を入れる","合計だけでなく各袋を確認する"]:g.type==="sorting"?["練習用の範囲と両端を読む","全ての部品の長さを比べる","選んだ理由を振り返る"]:["練習用の範囲を読む","範囲を外れた記録を選ぶ","選んでいない記録も確認する"];
 const hint=g.type==="packing"?"合計が同じでも袋ごとの個数は違うことがあるよ。":g.type==="sorting"?"範囲の小さい方と大きい方の数字も範囲に含まれるよ。":"選ぶのは範囲より小さい値と大きい値。範囲の両端は含まれるよ。";
 return {count,total,label:g.type==="packing"?"注文どおりの袋":g.type==="sorting"?"選択した部品":"選択した記録",steps,hint};
}
export function relatedPractice(id){const g=gameById(id);if(!g)return null;return g.base?gameById(g.base):GAMES.find(x=>x.base===id)||null;}
