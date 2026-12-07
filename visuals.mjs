import {VISUAL_ASSETS} from "./visual-manifest.mjs";
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function visualAsset(id){return VISUAL_ASSETS.find(a=>a.id===id)||null;}
export function hasVisual(id){return visualAsset(id)?.status==="approved";}
export function visualMarkup(id,{className="",eager=false,decorative=true}={}){
 const a=visualAsset(id);if(!a||a.status!=="approved")return "";
 return '<img class="generated-visual '+esc(className)+'" src="./'+esc(a.path)+'" alt="'+(decorative?"":esc(a.label+"のイラスト"))+'" width="'+Number(a.asset.width)+'" height="'+Number(a.asset.height)+'" loading="'+(eager?"eager":"lazy")+'" decoding="async"'+(eager?' fetchpriority="high"':'')+' data-visual="'+esc(a.id)+'">';
}
