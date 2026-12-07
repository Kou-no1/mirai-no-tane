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
