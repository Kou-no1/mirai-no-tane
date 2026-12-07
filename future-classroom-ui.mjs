import {CLASSROOM_PACKS,CLASSROOM_SHEETS,classroomPack,classroomLesson,classroomSheet,lessonTotal} from "./future-classroom-data.mjs";
export function createClassroomUI({main,esc,page,getStage,missing}){
 const link=(href,label,cls="")=>'<a href="'+href+'" class="'+cls+'">'+esc(label)+'</a>';
 const back=(id,label)=>link("#"+id,"← "+label,"future-back no-print");
 const paths={"future-series/human":"人の力が求められる仕事","future-series/evolve":"AIとともに進化する仕事","future-meeting/disaster":"防災の仕事会議","future-meetings":"未来の仕事会議","future-studio":"未来職業クリエイター","future-sources":"未来の仕事・参考資料"};
 const disclaimer="独自の授業・教材例です。学校の教育課程や児童生徒の実態に合わせて調整してください。職業や興味の優劣、AIへの耐性、回答数を評定に使いません。";
 const privacy="共有端末では個人名・連絡先・他人の個人情報を書かせない。外部AI接続は不要。紙、読み上げ、選択、絵、代筆、ペアでの活動など、必要な配慮を選べるようにする。";
 function paperToolbar(p,extra=""){return '<div class="no-print classroom-toolbar">'+back("school-future/"+p.id,"授業パッケージ")+'<div class="row"><button type="button" id="classroom-print" class="primary">印刷・PDF保存（A4）</button>'+extra+'</div><p class="muted">ブラウザーの印刷画面でPDF保存を選べます。端末・印刷設定により改ページが異なります。</p></div>';}
 function bindPrint(){main.querySelector("#classroom-print")?.addEventListener("click",()=>window.print());}
 function paperHead(p,kind,title){return '<div class="classroom-paper-head"><div class="eyebrow">MANABITANE / FUTURE CAREER CLASSROOM</div><p>'+esc(p.name+" · "+kind)+'</p><h1>'+esc(title)+'</h1></div>';}
 function home(id){
  const p=classroomPack(id)||classroomPack(getStage())||CLASSROOM_PACKS[2];
  main.innerHTML=back("school","学校・探究")+page("先生向け｜未来のキャリア授業パッケージ","AI時代の仕事を調べ、話し合い、未来の職業を考える。学年に合わせた2時間の探究単元。")+
   '<section class="classroom-banner"><div class="eyebrow">TEACHER KIT / 2040</div><h2>調べる → 考える → つくる → 伝える</h2><p>5段階の指導案10本、白紙ワークシート15種、見取りルーブリック5種。端末を使わない授業にも対応できる教材例です。</p></section><h2>対象学年を選ぶ</h2><div class="classroom-stage-grid">'+CLASSROOM_PACKS.map(s=>'<a class="classroom-stage" href="#school-future/'+s.id+'" '+(s.id===p.id?'aria-current="page"':"")+'><strong>'+esc(s.name)+'</strong><small>'+s.minutes+'分 × 2時間</small></a>').join("")+'</div>'+
   '<section class="card classroom-unit"><div class="eyebrow">'+esc(p.name)+' / 2 LESSONS</div><h2>'+esc(p.unit)+'</h2><p>活用例：'+esc(p.subjects)+'</p><p>'+esc(p.group)+'</p><p class="muted">'+esc(p.support)+'</p><div class="classroom-grid">'+p.lessons.map((l,i)=>'<article class="classroom-resource"><small>第'+(i+1)+'時 / '+lessonTotal(l)+'分</small><h3>'+esc(l.title)+'</h3><p>'+esc(l.goal)+'</p>'+link("#school-future-lesson/"+l.id,"指導案・授業の流れ →","future-chip")+'</article>').join("")+'</div></section>'+
   '<section class="card classroom-unit"><h2>配布用ワークシート</h2><div class="classroom-grid">'+CLASSROOM_SHEETS.map(([type,name])=>'<article class="classroom-resource"><small>A4 / 記入前の白紙</small><h3>'+esc(name)+'</h3>'+link("#school-future-sheet/"+p.id+"-"+type,"印刷プレビュー →","future-chip")+'</article>').join("")+'</div><p>既存の教材： '+link("#future-studio-sheet","未来職業クリエイターの共通ワークシート →")+'</p></section>'+
   '<section class="card classroom-unit"><h2>見取りと発表会</h2><div class="classroom-grid"><article class="classroom-resource"><h3>4観点の見取りルーブリック</h3><p>考え方、協働、学びの変化を記述で見取ります。</p>'+link("#school-future-rubric/"+p.id,"教師用ルーブリック →","future-chip")+'</article><article class="classroom-resource"><h3>未来職業発表会</h3><p>班ごとの発表・相互質問・作品改善の進め方。</p>'+link("#school-future-presentation/"+p.id,"発表会ガイド →","future-chip")+'</article></div></section><section class="card"><h2>授業の準備と配慮</h2><p>アプリを初回オンラインで読み込む、または白紙教材を印刷する。ペア・班での活動や読み上げを選択可能にする。</p><p>'+esc(privacy)+'</p><p>'+esc(disclaimer)+'</p></section>';
 }
 function lesson(id){
  const l=classroomLesson(id),p=l&&classroomPack(l.stage);if(!p)return missing();
  main.innerHTML=paperToolbar(p,link("#school-future-sheet/"+p.id+"-"+l.sheet,"配布用シート →","future-chip")+link("#"+l.path,paths[l.path]+"を開く →","future-chip"))+
   '<article class="classroom-paper">'+paperHead(p,"指導案 / "+lessonTotal(l)+"分",l.title)+'<section><h2>本時のねらい</h2><p>'+esc(l.goal)+'</p><p>活用例：'+esc(p.subjects)+'</p><p>教材：'+esc(paths[l.path])+'・'+esc(CLASSROOM_SHEETS.find(s=>s[0]===l.sheet)[1])+'</p></section><section><h2>学習活動の流れ</h2><table class="classroom-table"><thead><tr><th scope="col">時間</th><th scope="col">教師の支援</th><th scope="col">児童生徒の活動</th></tr></thead><tbody>'+l.steps.map((s,i)=>'<tr><th scope="row">'+s.minutes+'分<br><small>'+["導入","探究","活動","交流","振り返り"][i]+'</small></th><td>'+esc(s.teacher)+'</td><td>'+esc(s.student)+'</td></tr>').join("")+'</tbody></table></section><section><h2>学習の問い</h2><p>'+esc(l.question)+'</p><h2>グループ活動・支援</h2><p>'+esc(p.group)+'</p><p>'+esc(p.support)+'</p><h2>見取りと次の学び</h2><p>ワークシート、話し合い、振り返りから、考えの根拠と変化を見取る。表現方法は一つに限定しない。</p><p>'+esc(privacy)+'</p></section><p class="classroom-foot">'+esc(disclaimer)+'</p></article>';
  bindPrint();
 }
 function sheet(id){
  const [stage,type]=String(id||"").split("-"),p=classroomPack(stage),s=classroomSheet(stage,type);if(!p||!s)return missing();
  main.innerHTML=paperToolbar(p,link("#school-future-rubric/"+p.id,"見取り資料 →","future-chip"))+
   '<article class="classroom-paper classroom-sheet">'+paperHead(p,"配布用 / 白紙",s.name)+'<p>日付：＿＿＿＿＿＿　グループ番号（任意）：＿＿＿＿</p><p>自分の名前や個人情報を書かなくても取り組めます。未来の仕事は想像したものです。</p><div class="classroom-sheet-fields">'+s.fields.map(([label,prompt],i)=>'<section class="classroom-field"><h2>'+String(i+1)+'. '+esc(label)+'</h2><p>'+esc(prompt)+'</p><div class="classroom-lines" aria-hidden="true"></div></section>').join("")+'</div><p class="classroom-foot">まなびたね · みらいのたね｜絵や言葉、口頭の説明などで考えを表そう。</p></article>';
  bindPrint();
 }
 function rubric(id){
  const p=classroomPack(id);if(!p)return missing();
  main.innerHTML=paperToolbar(p,link("#school-future-presentation/"+id,"発表会ガイド →","future-chip"))+
  '<article class="classroom-paper classroom-rubric">'+paperHead(p,"教師用 / 見取り", "未来キャリア探究・見取りルーブリック")+'<p>3段階は子どもを分類・順位付けするものではなく、今見られる学びと次に必要な支援を考えるための記述例です。話す、描く、書くなど、表現方法の違いを不利に扱いません。</p><table class="classroom-table rubric-table"><thead><tr><th scope="col">観点</th><th scope="col">支援を受けて考える段階</th><th scope="col">理由を表せる段階</th><th scope="col">考えを深める段階</th></tr></thead><tbody>'+p.rubric.map(r=>'<tr><th scope="row">'+esc(r[0])+'</th>'+r.slice(1).map(v=>'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table><section><h2>次の支援・見取った事実（記入例：どんな発言・作品があったか）</h2><div class="classroom-lines" aria-hidden="true"></div></section><p class="classroom-foot">'+esc(disclaimer)+'</p></article>';
  bindPrint();
 }
 function presentation(id){
  const p=classroomPack(id);if(!p)return missing();
  const young=p.id==="p12",timing=young?"30秒紹介 → 友達からひとこと":"1分紹介 → 1分質問 → 作品を改善";
  const schedule=[["5分","準備","作品や紙を用意。紹介・質問・記録の役を相談する。"],["20分","班内の発表・質問","人数に合わせて交代する。発表は口頭・作品提示・教師の代読などでもよい。"],["10分","考えの見直し","相互コメントから工夫や確認したいことを一つ選ぶ。"],[p.minutes===50?"10分":"5分","共有","希望する班の例を紹介。異なる発想を比べる。"],["5分","振り返り","何が変わったか、次に調べることを記録する。"]];
  main.innerHTML=paperToolbar(p,link("#school-future-sheet/"+id+"-reflect","相互コメントシート →","future-chip")+link("#future-studio","作品を開く →","future-chip"))+
  '<article class="classroom-paper">'+paperHead(p,"追加活動 / "+p.minutes+"分","未来職業発表会の進め方")+'<p>第2時の発表をさらに深めたいときの任意の追加授業です。班内での発表を基本にし、全員が全体の前で発表する必要はありません。</p><h2>準備物</h2><p>未来職業クリエイターの登録作品または紙の企画シート、相互コメントシート、筆記具。端末がなくても実施可能です。</p><h2>発表の約束</h2><p>'+esc(timing)+'。仕事の名前だけでなく、誰の困りごとをどう解決するか伝えよう。質問は人ではなく案に向け、考えを否定しない。</p><table class="classroom-table"><thead><tr><th>時間</th><th>活動</th><th>進め方</th></tr></thead><tbody>'+schedule.map(r=>'<tr><th scope="row">'+esc(r[0])+'</th><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>').join("")+'</tbody></table><h2>聞き手の問い</h2><p>'+esc(p.lessons[1].question)+'</p><p>よかった工夫・もっと知りたいこと・自分に生かせることを伝える。作品を競争や投票の対象にせず、本人の同意なく外部に公開しない。</p><p class="classroom-foot">'+esc(disclaimer)+'</p></article>';
  bindPrint();
 }
 function show(route,id){switch(route){case "school-future":home(id);break;case "school-future-lesson":lesson(id);break;case "school-future-sheet":sheet(id);break;case "school-future-rubric":rubric(id);break;case "school-future-presentation":presentation(id);break;default:missing();}}
 return {show};
}
