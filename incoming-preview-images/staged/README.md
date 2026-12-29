# 開発版の画像入稿（v0.16.5）
このフォルダの ZIP は **開発ブランチ phase10h-career-tour-expansion のみ** に未承認素材として登録する。main・公開先への自動反映はしない。

## ZIPの作り方
既存の `tools/import-image-batch.mjs` 形式（ZIP直下に batch.json と images/visual/*.webp または images/job/*.webp）。20 MiB以下・100点以下。制作原版、コラージュ、参考画像、外側の制作パックZIPは入れない。前回の `mirai-baker-visual-staged.zip` が対象。すべて未承認として扱う。

## 入稿
1. GitHubで開発ブランチの `incoming-preview-images/staged/` を開く。
2. 正しいZIPを1ファイルだけアップロードする。他のファイルを同じコミットで変更しない。
3. Actions「Stage image ZIP on development branch」を確認する。ZIPの許可リスト、既存台帳、寸法・容量・ハッシュ・重複、Chromiumデコード、各テストが通った場合に限り、同じブランチへstaged登録のコミットを追加する。競合があれば通常のpushが失敗する（強制更新なし）。
4. `visual-manifest.mjs` または職業画像台帳の状態を確認する。stagedは表示しない。承認済みの別画像を自動置換しない。ZIPは履歴にも残るため、個人情報や非公開原版を入れない。
5. 教育内容・人体・道具・安全・文字・権利を実際の画像で確認した後、開発環境でレビュー記録を付けた別の承認操作を実施。公開承認とは別。

注意：既存の `image-inbox` ブランチはmain入稿用なので、開発中の素材には使わない。GitHub Actionsによるpushは通常のPR CIが自動起動しない場合があるため、当ワークフロー自体でユニット・主要ブラウザーテストを実行する。

2026-12-12 更新: 6枚版 `mirai-baker-visual-staged-6.zip` を用意した場合は、5枚版の代わりに6枚版を1ファイルだけアップロードする。参考画像・原版を同梱した制作パックは対象外。入稿候補の記録は `docs/visual-production/baker-local-candidates.json`。画像実体のアップロードはまだ確認していない。

## 画像の目視レビュー（端末内）
ZIPを展開後、リポジトリ外のフォルダに次のコマンドで確認画面を出力できます。

`node tools/export-image-review.mjs ../mirai-batch ../mirai-image-review.html`

元の入稿台帳とハッシュ・寸法を確認し、候補画像をHTMLに埋め込みます。ブラウザーで原寸表示し、各項目・確認者・日付・利用条件を手動確認します。途中の確認記録をJSON出力できます。全画像が読み込め、全項目と利用条件を確認した場合のみ、明示操作で承認用 batch.json を出力できます。自動承認・アップロードはしません。承認用JSONは別途レビュー記録として扱い、実画像に対応させて開発環境の承認手順を実施してください。生成されたHTMLは画像データを含むためリポジトリ外で管理してください。

2026-12-13 更新：パン職人6点と看護師1点をまとめた `mirai-workplace-visual-staged-7.zip` を準備。未入稿の場合は旧6枚版に代えてこのZIPを1点アップロードする。既に6点を登録済みでも同一ハッシュの既存素材を別画像に置換しない。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。実素材の承認・GitHub登録はまだ行っていない。

2026-12-13 第2便：最新の未入稿パックは `mirai-workplace-visual-staged-8.zip`（パン職人6点、看護師2点）。8点の候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。旧ZIPと同時にアップロードせず、最新1点だけを使用。目視承認と実入稿は未完了。

2026-12-13 第3便：最新の未入稿パックは `mirai-workplace-visual-staged-9.zip`（パン職人6点、看護師3点）。9点の候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPを1点だけアップロード。実画像の登録・目視承認は未完了。

2026-12-13 第4便：最新の未入稿パックは `mirai-workplace-visual-staged-10.zip`（パン職人6点、看護師4点）。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみアップロード。実画像登録・目視承認は未完了。

2026-12-13 第5便：最新の未入稿パックは `mirai-workplace-visual-staged-11.zip`（パン職人6点、看護師5点）。最新候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみアップロード。画像登録・目視承認は未完了。

2026-12-13 第6便：最新の未入稿パックは `mirai-workplace-visual-staged-12.zip`（パン職人6点、看護師6点）。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみアップロード。画像登録・目視承認は未完了。

2026-12-13 第7便：最新の未入稿パックは `mirai-workplace-visual-staged-13.zip`（パン職人6点、看護師7点）。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみ使用。実画像登録・目視承認は未完了。

2026-12-13 第8便：最新の未入稿パックは `mirai-workplace-visual-staged-14.zip`（パン職人6点、看護師8点）。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみ使用。実画像登録・目視承認は未完了。

2026-12-13 整備士第2便：最新の未入稿パックは `mirai-workplace-visual-staged-15.zip`（パン職人6点、看護師8点、自動車整備士1点）。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみ使用。実画像登録・目視承認は未完了。

2026-12-13 整備士第3便：最新の未入稿パックは `mirai-workplace-visual-staged-16.zip`（パン職人6点、看護師8点、自動車整備士2点）。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみ使用。実画像登録・目視承認は未完了。

2026-12-13 整備士第4便：最新の未入稿パックは `mirai-workplace-visual-staged-17.zip`（パン職人6点、看護師8点、自動車整備士3点）。候補台帳は `docs/visual-production/workplace-local-candidates-2026-12-13.json`。最新ZIPのみ使用。実画像登録・目視承認は未完了。

## 途中の確認を再開する

1. 画面下の「途中の確認記録を出力」で `review-report.json` を端末に保存します。自動保存はありません。
2. 同じ画像一式の確認画面を開き、「途中から再開」で自分が保存した記録を選びます。置き換えを確定すると、チェックとメモだけが復元されます。取り消した場合やエラーの場合は現在の入力が残ります。
3. 「最初の未確認画像へ」で残りの画像に移動できます。復元元の確認者と日付は参考表示です。復元するたびに確認日は今日に戻ります。
4. チェック済みの画像も自分で見直し、「復元したチェックを自分で確認した」にチェックします。確認者を入力し、日付と利用条件を再確認してください。途中の記録を再出力しても、この再確認は引き継がれません。

画像を1枚でも差し替えると、同じファイル名でも内容が変われば以前の記録は使えません。枚数・画像ID・ハッシュ・確認項目が一致しない場合は全体を読み込まず、部分的な復元もしません。差し替え後は新しい画像一式で確認をやり直してください。
