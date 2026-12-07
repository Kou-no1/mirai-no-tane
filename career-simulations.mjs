export const SIMULATIONS=[
 {id:"architecture",job:"architect",name:"みんなの図書室を設計",kana:"としょしつを つくろう",description:"本棚・机・いすを配置し、予算と通れる場所を考えよう。",question:"どんな人が使うことを考えた？ どんな工夫をした？",place:"library"},
 {id:"product",job:"product-designer",name:"ボトルの商品開発",kana:"つかいやすい ボトルを つくろう",description:"使う人に合わせて材料やふたなどを選び、費用と特徴を比べよう。",question:"誰のために何を優先した？ 改良するなら何を変える？",place:"factory"},
 {id:"shop",job:"manager",name:"まちのお店を経営",kana:"おみせを ひらこう",description:"パンの販売価格と仕入れ数を決め、売上・費用・売れ残りを比べよう。",question:"利益だけでなく、買う人や食品ロスをどう考えた？",place:"market"},
 {id:"environment",job:"environment",name:"川と地域の未来計画",kana:"きれいな かわを まもろう",description:"限られた予算で、川を守る取り組みを組み合わせよう。",question:"どの課題を優先した？ 地域の人や生き物にどんな影響がある？",place:"park"}
];
export const SIM_BY_ID=id=>SIMULATIONS.find(s=>s.id===id);
export const ROOM_SIZE=5,ENTRY=22,ROOM_BUDGET=18;
export const ROOM_ITEMS=[
 {id:"empty",label:"通路",kana:"みち",cost:0,symbol:"·"},
 {id:"shelf",label:"本棚",kana:"ほんだな",cost:3,symbol:"本"},
 {id:"table",label:"机",kana:"つくえ",cost:4,symbol:"机"},
 {id:"seat",label:"いす",kana:"いす",cost:2,symbol:"椅"},
 {id:"plant",label:"植物",kana:"しょくぶつ",cost:1,symbol:"葉"}
];
const clamp=(x,a,b,def)=>Number.isInteger(x)?Math.max(a,Math.min(b,x)):def;
const pick=(x,list,def)=>list.some(v=>v.id===x)?x:def;
export const PRODUCT_TARGETS=[
 {id:"school",name:"学校で使う人",budget:10,goals:{carry:5,wash:4},detail:"持ち歩きやすさと洗いやすさを重視"},
 {id:"outdoor",name:"屋外で活動する人",budget:13,goals:{durability:5,thermal:4},detail:"丈夫さと保温・保冷を重視"},
 {id:"home",name:"家で使う人",budget:10,goals:{wash:6,carry:3},detail:"洗いやすさを重視"}
];
export const PRODUCT_METRICS={carry:"持ちやすさ",wash:"洗いやすさ",durability:"丈夫さ",thermal:"保温・保冷"};
export const PRODUCT_PARTS=[
 {id:"body",name:"本体",options:[
  {id:"light",name:"軽量タイプ",cost:3,carry:4,wash:2,durability:2,thermal:1},
  {id:"sturdy",name:"丈夫なタイプ",cost:5,carry:2,wash:3,durability:4,thermal:2},
  {id:"insulated",name:"保温・保冷タイプ",cost:7,carry:1,wash:2,durability:3,thermal:5}]},
 {id:"lid",name:"ふた",options:[
  {id:"screw",name:"ねじ式",cost:2,carry:1,wash:3,durability:2,thermal:1},
  {id:"flip",name:"開けやすいタイプ",cost:3,carry:3,wash:1,durability:1,thermal:0},
  {id:"wide",name:"広い口のタイプ",cost:3,carry:1,wash:4,durability:2,thermal:0}]},
 {id:"handle",name:"持ち手",options:[
  {id:"none",name:"なし",cost:0,carry:0,wash:1,durability:0,thermal:0},
  {id:"loop",name:"輪の持ち手",cost:1,carry:2,wash:1,durability:1,thermal:0},
  {id:"strap",name:"肩ひも",cost:3,carry:3,wash:0,durability:1,thermal:0}]}
];
export const SHOP={unitCost:80,fixed:800,prices:[120,140,160,180,200,220],quantities:[10,15,20,25,30,35,40,45,50]};
export const ENV_BUDGET=12,ENV_METRICS={water:"水環境",habitat:"生き物のすみか",community:"地域の参加"};
export const ENV_ACTIONS=[
 {id:"cleanup",name:"ごみ拾い・分別",cost:2,water:2,habitat:1,community:3},
 {id:"plants",name:"川辺の植物・生息地保全",cost:3,water:1,habitat:4,community:1},
 {id:"survey",name:"水や生き物の観察・調査",cost:2,water:1,habitat:1,community:2},
 {id:"education",name:"住民への学習・情報提供",cost:1,water:0,habitat:0,community:3},
 {id:"runoff",name:"雨水・排水対策の計画",cost:4,water:5,habitat:2,community:1}
];
function defaults(id){
 if(id==="architecture")return {cells:Array.from({length:25},(_,i)=>i===ENTRY?"entry":"empty")};
 if(id==="product")return {target:"school",body:"light",lid:"screw",handle:"none"};
 if(id==="shop")return {price:160,quantity:25};
 return {levels:Object.fromEntries(ENV_ACTIONS.map(a=>[a.id,0]))};
}
export function cleanInput(id,raw){
 if(id==="architecture"){return {cells:Array.from({length:25},(_,i)=>i===ENTRY?"entry":pick(raw?.cells?.[i],ROOM_ITEMS,"empty"))};}
 if(id==="product"){return {target:pick(raw?.target,PRODUCT_TARGETS,"school"),...Object.fromEntries(PRODUCT_PARTS.map(p=>[p.id,pick(raw?.[p.id],p.options,p.options[0].id)]))};}
 if(id==="shop")return {price:SHOP.prices.includes(raw?.price)?raw.price:160,quantity:SHOP.quantities.includes(raw?.quantity)?raw.quantity:25};
 return {levels:Object.fromEntries(ENV_ACTIONS.map(a=>[a.id,clamp(raw?.levels?.[a.id],0,3,0)]))};
}
const cleanText=x=>typeof x==="string"?x.slice(0,2000):"";
export function cleanSimulation(id,raw){
 return {input:cleanInput(id,raw?.input),reflection:cleanText(raw?.reflection),history:Array.isArray(raw?.history)?raw.history.filter(x=>x&&typeof x.date==="string"&&x.input&&typeof x.input==="object").slice(-8).map(x=>({date:x.date.slice(0,40),input:cleanInput(id,x.input),reflection:cleanText(x.reflection)})):[]};
}
export function cleanSimulations(raw){const out={};for(const s of SIMULATIONS)if(raw?.[s.id]&&typeof raw[s.id]==="object")out[s.id]=cleanSimulation(s.id,raw[s.id]);return out;}
export function simState(records,id){return SIM_BY_ID(id)?cleanSimulation(id,records?.[id]):null;}
export function updateSimulation(records,id,key,value){
 const s=simState(records,id);if(!s)return records;const next={...s.input};
 if(id==="architecture"){const i=Number(key);if(!Number.isInteger(i)||i<0||i>=25||i===ENTRY||!ROOM_ITEMS.some(x=>x.id===value))return records;next.cells=[...next.cells];next.cells[i]=value;}
 else if(id==="product"){const options=key==="target"?PRODUCT_TARGETS:PRODUCT_PARTS.find(p=>p.id===key)?.options;if(!options||!options.some(o=>o.id===value))return records;next[key]=value;}
 else if(id==="shop"){const n=Number(value),options=key==="price"?SHOP.prices:key==="quantity"?SHOP.quantities:null;if(!options?.includes(n))return records;next[key]=n;}
 else if(id==="environment"){if(!ENV_ACTIONS.some(a=>a.id===key)||![-1,1].includes(Number(value)))return records;next.levels={...next.levels,[key]:clamp(next.levels[key]+Number(value),0,3,0)};}
 return {...records,[id]:{...s,input:cleanInput(id,next)}};
}
export function writeReflection(records,id,text){const s=simState(records,id);return s?{...records,[id]:{...s,reflection:cleanText(text)}}:records;}
export function resetSimulation(records,id){const s=simState(records,id);return s?{...records,[id]:{...s,input:defaults(id),reflection:""}}:records;}
export function saveSimulation(records,id,date){const s=simState(records,id);if(!s)return records;const snap={date:String(date).slice(0,40),input:s.input,reflection:s.reflection},last=s.history.at(-1);if(last&&JSON.stringify(last)===JSON.stringify(snap))return records;return {...records,[id]:{...s,history:[...s.history,snap].slice(-8)}};}
function neighbors(i){const r=Math.floor(i/5),c=i%5;return [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([r,c])=>r>=0&&r<5&&c>=0&&c<5).map(([r,c])=>r*5+c);}
export function roomResult(raw){
 const {cells}=cleanInput("architecture",raw),counts=Object.fromEntries(ROOM_ITEMS.map(x=>[x.id,cells.filter(c=>c===x.id).length]));
 const reachable=new Set([ENTRY]),queue=[ENTRY];for(let i=0;i<queue.length;i++)for(const n of neighbors(queue[i]))if(cells[n]==="empty"&&!reachable.has(n)){reachable.add(n);queue.push(n);}
 const inaccessible=cells.flatMap((v,i)=>["shelf","table","seat"].includes(v)&&!neighbors(i).some(n=>reachable.has(n))?[i]:[]);
 const cost=ROOM_ITEMS.reduce((n,o)=>n+counts[o.id]*o.cost,0);
 return {counts,cost,remaining:ROOM_BUDGET-cost,reachable:[...reachable],inaccessible,checks:[{label:"本棚が2個以上",ok:counts.shelf>=2},{label:"机が1個以上",ok:counts.table>=1},{label:"いすが2個以上",ok:counts.seat>=2},{label:"予算18以内",ok:cost<=ROOM_BUDGET},{label:"家具のそばに入口から通れるマスがある",ok:inaccessible.length===0}]};
}
export function productResult(raw){
 const input=cleanInput("product",raw),target=PRODUCT_TARGETS.find(t=>t.id===input.target),parts=PRODUCT_PARTS.map(p=>p.options.find(o=>o.id===input[p.id]));
 const sum=k=>parts.reduce((a,p)=>a+p[k],0),cost=sum("cost"),metrics=Object.fromEntries(Object.keys(PRODUCT_METRICS).map(k=>[k,sum(k)]));
 return {target,cost,remaining:target.budget-cost,metrics,checks:[{label:"予算 "+target.budget+" 以内",ok:cost<=target.budget},...Object.entries(target.goals).map(([key,v])=>({label:PRODUCT_METRICS[key]+" "+v+" 以上",ok:metrics[key]>=v}))]};
}
export function shopResult(raw){
 const {price,quantity}=cleanInput("shop",raw),baseDemand=50-(price-120)/5,cost=quantity*SHOP.unitCost+SHOP.fixed;
 const cases=[["少なめ",Math.max(0,baseDemand-8)],["標準",baseDemand],["多め",baseDemand+8]].map(([label,demand])=>{const sold=Math.min(quantity,demand),revenue=sold*price;return {label,demand,sold,unsold:quantity-sold,unmet:Math.max(0,demand-sold),revenue,cost,profit:revenue-cost};});
 return {price,quantity,cost,cases,breakEven:Math.ceil(cost/price)};
}
export function environmentResult(raw){
 const {levels}=cleanInput("environment",raw),sum=k=>ENV_ACTIONS.reduce((n,a)=>n+a[k]*levels[a.id],0),cost=sum("cost"),metrics=Object.fromEntries(Object.keys(ENV_METRICS).map(k=>[k,sum(k)]));
 return {cost,remaining:ENV_BUDGET-cost,metrics,checks:[{label:"予算12以内",ok:cost<=ENV_BUDGET},{label:"水環境を改善する取り組み",ok:metrics.water>=5},{label:"生き物のすみかを守る取り組み",ok:metrics.habitat>=5},{label:"地域の参加を広げる取り組み",ok:metrics.community>=5}]};
}
export function savedSimulationCount(records){return SIMULATIONS.filter(s=>simState(records,s.id)?.history.length).length;}
