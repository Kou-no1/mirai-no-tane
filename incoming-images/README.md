# 画像の受け入れ専用ブランチ

このディレクトリへの画像ZIPのアップロードは **image-inbox** ブランチで行ってください。mainにはZIPを直接置かないでください。

- reviewed/: 実画像と制作元・目視確認内容を確認し、掲載を承認したパックだけ。ここにZIPをアップロードすると、検証成功後に承認済み画像としてmainに反映します。
- staged/: 目視確認が未完了のパック。検証成功後にstagedとしてmainへ登録しますが、学習画面には表示されません。

ZIPは既存の一括登録形式。1回に1個、20MiB以下。ZIP内のbatch.json、WebPと任意のREADME以外は受け付けません。既存承認画像の別画像への自動置換は行いません。
アップロード前に内容を開いて確認し、公開リポジトリに置ける画像だけを使用してください。
Actionsの「Import reviewed GPT Images batch」で進捗・失敗理由を確認できます。失敗・競合時はmainを選択し、同ワークフローのRun workflowで対象ZIPのパスを指定して再実行してください。mainの更新が競合した場合は強制pushしません。
専用ブランチには生成画像ZIP以外のコード変更を加えないでください。今後ワークフローが更新されたときはmainの変更を専用ブランチにも取り込んでください。
この処理はmainへの登録を行うもので、GitHub Pagesの公開設定やデプロイ成功を保証しません。


Phase 9Bの `deep-*` 専用素材も `images/visual/<ID>.webp` として既存形式で入稿できます。承認済みとして入れる場合、review.checks に従来の4項目（subject, quality, text-and-logo, appropriateness）と tools, safety, anatomy, stereotypes をすべて true として記録する必要があります。実際の確認を行うこと。高精細原版は公開用ZIPに入れないでください。
