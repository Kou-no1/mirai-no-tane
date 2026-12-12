# 職場紹介動画の登録仕様
career-video.mjs の CAREER_VIDEOS は現時点で空。生成・目視確認・権利確認・内容照合が済んだ素材のみ approved とする。外部埋め込みを用いず、assets/videos/ の同一オリジンのMP4と日本語WebVTT字幕を登録する。必須項目: id, job（既存職業ID）, status, path, captions, title, transcript（文字起こし）, credit, rights, reviewedAt, duration（秒）。自動再生なし、操作可能な標準動画プレイヤー、テキスト代替あり。登録時は実ファイル・字幕同期・再生・権利・端末別の動作を確認する。現在実ファイル0件。登録前に公開件数を増やさない。

## v0.15.2 追加仕様
承認済み行は reviewer、kind、asset（width、height、bytes、sha256、captionBytes、captionSha256）、review.passed=true、review.checks（content、rights、caption-sync、accessibility、safety、visual-quality）も必須。ファイル名は id.mp4 / id.vtt。5〜90秒、960×540以上の16:9、40MB以下、H.264/yuv420p、音声は任意でAAC。字幕はUTF-8 WEBVTT、100KB以下。`node tools/audit-career-videos.mjs` を実行（登録動画がある場合 ffprobe 必須）。自動検査で実際の字幕同期や教育的正確性を保証しない。`node tools/export-media-plan.mjs` で制作指示JSONを取得。現在動画0本。
