# 職場紹介動画の登録仕様
career-video.mjs の CAREER_VIDEOS は現時点で空。生成・目視確認・権利確認・内容照合が済んだ素材のみ approved とする。外部埋め込みを用いず、assets/videos/ の同一オリジンのMP4と日本語WebVTT字幕を登録する。必須項目: id, job（既存職業ID）, status, path, captions, title, transcript（文字起こし）, credit, rights, reviewedAt, duration（秒）。自動再生なし、操作可能な標準動画プレイヤー、テキスト代替あり。登録時は実ファイル・字幕同期・再生・権利・端末別の動作を確認する。現在実ファイル0件。登録前に公開件数を増やさない。
