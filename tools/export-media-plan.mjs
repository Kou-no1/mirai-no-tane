import fs from "node:fs";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {ROOT,readManifest,visualChecks} from "./audit-visuals.mjs";
import {JOB_DEEP_PROFILES} from "../job-deep-data.mjs";
import {DEEP_VISUALS} from "../job-deep-visuals.mjs";
import {CAREER_VIDEOS,approvedVideos} from "../career-video.mjs";
export function mediaPlan(rows=readManifest(),videos=CAREER_VIDEOS){
 const byId=new Map(rows.map(a=>[a.id,a])),priority={place:0,scene:1,tool:2};
 const images=DEEP_VISUALS.map(x=>{const a=byId.get(x.id);if(!a)throw Error("Missing image slot "+x.id);return {id:x.id,job:x.job,kind:x.kind,status:a.status,prompt:a.prompt,publicPath:a.path,spec:a.spec,reviewChecks:visualChecks(a)};}).filter(x=>x.status!=="approved").sort((a,b)=>priority[a.kind]-priority[b.kind]||a.id.localeCompare(b.id));
 const approved=new Set(approvedVideos(videos,JOB_DEEP_PROFILES.map(p=>p.job)).map(v=>v.job));
 const videoQueue=JOB_DEEP_PROFILES.filter(p=>!approved.has(p.job)).map(p=>({id:p.job+"-intro",job:p.job,status:"production-planned",durationSeconds:24,format:"16:9, 1920x1080, H.264 MP4, yuv420p, optional AAC",kind:"ai-illustration",title:p.title,scenes:[{seconds:"0–4",brief:p.title+"。職場全体を見渡す。"},...p.day.map((s,i)=>({seconds:(4+i*4)+"–"+(8+i*4),brief:s.label+"："+s.description})),{seconds:"20–24",brief:"仕事を支える道具と人の協力を振り返る。"}],prompt:"上質な児童生徒向け職業図鑑の24秒のイラスト映像。題材："+p.title+"。"+p.day.map(s=>s.label+"（"+s.description+"）").join(" → ")+"。自然光、落ち着いた色、読みやすい構図、場面ごとに同じ人物と職場設定を維持。危険な機器の操作手順や専門判断を再現しない。実写と誤認させないイラスト表現。文字・ロゴ・透かしなし。激しい点滅・急激なズームなし。子どもの個人情報を含めない。日本語字幕と文字起こしは別納品。",required:["MP4","日本語WebVTT","文字起こし","素材の権利・生成記録","目視・内容・字幕同期確認"],originalOutsideRepo:true}));
 return {warning:"制作指示のみ。画像・動画を生成、承認、公開したことを示さない。",imageCount:images.length,videoCount:videoQueue.length,images,videos:videoQueue};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)console.log(JSON.stringify(mediaPlan(),null,2));
