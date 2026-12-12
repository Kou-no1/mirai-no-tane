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
