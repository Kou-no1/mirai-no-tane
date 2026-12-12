# GPT Images 職業イラスト制作・登録手順
## 制作順
優先1（20件）→優先2（旧150職種の残り）→優先3（Phase 3Bの追加150件）→優先4（Phase 4Bの追加200件）→優先5（Phase 5Bの追加200件）→優先6（Phase 6Bの追加300件）。各10件単位で生成、目視確認、登録する。画像実体を受領していない段階では pending と表示する。
## 画像仕様
- 写実寄りの精細な図鑑風イラスト。実在の人物・企業を特定する要素や文字は入れない。職業・使用する道具・作業姿勢・安全装備を確認する。
- WebP、横4:3、960×720以上、450KB以下。主な職務を一場面で描く。
- 自動検査はRIFFヘッダー・フレームの寸法・容量・SHA-256・台帳整合性・完全一致の重複を確認。画像のデコード成功、近似重複、職務の正確さ、人体・安全性の評価には別途画像閲覧が必要。
## 登録
1. data/illustration-queue.json の対象の prompt から新規画像を生成する。
2. 画像を確認して WebP に変換し、指定 output パスに保存する。
3. jobs.json の image.status と台帳の status を staged にそろえ、台帳に asset: {generator, sha256, width, height, bytes} を追加する。
4. 実際に画像を開いて、題材、道具、安全、人体、固定観念、文字、類似画像を目視確認し、visualReview: {status:"passed", reviewer, reviewedAt, checks:{subject:true,tools:true,safety:true,anatomy:true,stereotypes:true,text:true,similarity:true}} を記録する。
5. 問題のないもののみ双方を approved にする。node tools/audit-images.mjs と node --test tests/*.test.mjs を実行。未制作・未審査画像は公開図鑑に表示しない。
## 注意
画像生成の実体・目視審査を捏造しない。AI画像は写真ではないことを表示する。テスト用の疑似WebPヘッダーは一時ディレクトリ内のユニットテストにのみ使用し、図鑑の画像に使わない。

## Phase 7A 画面用イラスト
職業図鑑の画像とは別に `visual-manifest.mjs` で26件を管理する。すべてGPT Imagesで描く。UI文字・枠・メニューを含んだ生成モックは採用しない。実画像をWebP化した後、`node tools/register-visual.mjs <ID> <WebPファイル> --generation-id <生成ID>` で実体と寸法・ハッシュを登録する。目視で対象・品質・文字/ロゴ・児童生徒向けの適切性を確認した場合だけ `--approve --visual-checked --reviewer <確認者> --review-date YYYY-MM-DD` を追加する。`node tools/audit-visuals.mjs` で検査する。画像を公開可能な状態にした際はキャッシュを更新する。承認前の実画像は表示しない。

## Phase 7B 一括登録
ZIPを展開したフォルダに batch.json と images/job/<職業ID>.webp または images/visual/<画面素材ID>.webp を配置する。
- 検査のみ：`node tools/import-image-batch.mjs <展開先> --dry-run --approve`
- 目視審査の記録があり、確認済み画像として登録する場合：`node tools/import-image-batch.mjs <展開先> --approve`
- 未審査なら --approve を付けずに staged にする。既存承認済み画像を置換するには、別途 --replace と --approve が必要。
- SHA-256、サイズ、寸法、ID、制作元、重複、既存登録との整合性を全件検証してから更新する。検査失敗時は原稿と画像を維持する。キャッシュのリビジョンを自動更新し、承認済みホーム画像だけを初期キャッシュ対象に追加。その他は閲覧時に読み込む。
- 目視審査の記録は本物の生成画像を確認して作る。自動検査は職務・人体の正しさを保証しない。登録前に端末に保存されている素材を別途開き、誤りや生成元を確認する。

## Phase 7D GitHubの受け入れワークフロー
画像パックの実体を直接転送できない環境でも、リポジトリのimage-inboxブランチに1回ZIPをアップロードすれば登録処理を開始できる。20MiB以内のZIPを incoming-images/reviewed/（実画像を確認し掲載を承認した場合）または incoming-images/staged/（未審査）へ保存する。ZIP内のファイルを許可リストで検査し、台帳とハッシュを照合、Chromiumで全WebPを実デコードする。既存のテストを通過してからmainに登録する。既存の別画像は自動置換しない。競合や失敗時はmainを強制更新しない。詳細は incoming-images/README.md。自動実行後もActionsで結果を確認すること。

## Phase 9A 高精細原版と学習用画像の分離
重点16職業の詳細教材と48道具を画像制作の優先対象にする。制作時には原版を別保管し、実寸法と生成IDを記録、公開用WebPは既存台帳の規格で変換する。高精細版の教材販売用ファイル・権利・使用条件・掲載の承認は別管理。拡大観察は既存公開用の画像を表示し、未制作素材は掲載しない。道具用画像を登録する場合は専用の実ファイル台帳と審査ルールを追加してから公開する。


## Phase 9B 職場・場面・道具の128制作枠
`visual-manifest.mjs` の `deep-place-*`、`deep-scene-*`、`deep-tool-*` を使用する。専用の `deep` メタデータを持つ枠の承認は一括登録で行い、従来の目視チェックに加え tools / safety / anatomy / stereotypes を必須にする。`node tools/export-deep-art.mjs <repo外の出力先>` で制作指示と確認用TSVを出せる。非公開原版はリポジトリ外に保管し、公開用WebPのZIPに混入させない。詳しくは docs/phase9b-visual.md。

## 開発ブランチ専用入稿 v0.16.5
`phase10h-career-tour-expansion` の `incoming-preview-images/staged/` に正しいZIPを1つアップロードすると、検証後に開発ブランチへstaged登録する。既存main用image-inboxとは別。レビュー済みへの自動昇格はしない。詳細は当フォルダのREADME。
