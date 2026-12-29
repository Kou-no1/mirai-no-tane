const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const types={"ai-illustration":"AI制作のイラスト映像（実写ではありません）",animation:"学習用アニメーション（仕事の場面例）","live-action":"実写素材（撮影・利用許諾確認済み）"};
export function careerVideoMarkup(v,{jobLink=false}={}){
 return '<article class="card workplace-video media-video-card"><h3>'+esc(v.title)+'</h3><p class="media-kind">'+esc(types[v.kind]||"学習用映像")+' ／ '+esc(v.duration)+'秒</p><video controls playsinline preload="none" src="./'+esc(v.path)+'" aria-label="'+esc(v.title)+'" data-career-video><track kind="captions" srclang="ja" label="日本語" src="./'+esc(v.captions)+'" default></video><p class="media-playback-status" role="status" hidden></p><p class="media-credit">'+esc(v.credit)+' ／ '+esc(v.rights)+'</p><details class="media-transcript"><summary>文字で読む（映像の説明）</summary><p class="project-output">'+esc(v.transcript)+'</p></details>'+(jobLink?'<a class="career-secondary" href="#job/'+esc(v.job)+'">関連する職業図鑑 →</a>':"")+'</article>';
}
export function handleCareerMediaError(target){
 if(!target?.matches?.("video[data-career-video],video[data-career-video] track"))return false;
 const card=target.closest(".media-video-card");if(!card)return false;
 const status=card.querySelector(".media-playback-status"),transcript=card.querySelector(".media-transcript");
 status.hidden=false;status.textContent=target.tagName==="TRACK"?"字幕を読み込めませんでした。文字の説明で確認できます。":"動画を再生できませんでした。ネット接続を確認するか、文字の説明で学べます。";
 transcript.open=true;return true;
}
