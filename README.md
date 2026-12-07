# みらいのたね — しごと図鑑と未来探究

まなびたねの総合キャリア教育アプリ。小1〜高3を対象に、夢を決めつけず可能性を広げる。

## v0.1.0 Phase 1 開発プレビュー
- 5つの学年モード、20分野・60職種の初期草案、キーワード・分野・興味検索
- 6問の興味探索（適性検査ではない）、理由付き職業候補、別分野の発見
- 3職種比較、4つの仕事のつながり、職業研究ノート、興味の履歴
- 端末内保存、JSONバックアップ、印刷/PDF、音声読み上げ、白黒モード
- 初回オンライン読み込み後の基本オフライン対応を意図したサービスワーカー

## 起動
Node等のビルド不要の静的ESモジュール版。ルートをHTTPサーバーで配信する。
例: python -m http.server 8000 → http://localhost:8000/

テスト: node --test tests/core.test.mjs
構文確認: node --check app.mjs && node --check core.mjs && node --check sw.js

GitHub Pages: Settings → Pages → Deploy from a branch → main / (root)。公開設定の変更は別途必要。
初期版は依存関係を増やさず静的配信を優先。将来のReact/TypeScript移行はデータ/API境界を維持して行う。

## 教材品質
- data/jobs.json: 職業ID・カテゴリ・情報・出典検証状態。
- data/illustration-queue.json: GPT Imagesの60職種制作台帳。画像は未制作。未確認の画像を表示しない。
- docs/editorial-policy.md: 出典確認・画像品質・プライバシー方針。
- docs/roadmap.md: 1,000職種までの計画。
- 個別資料照合、年収・資格・進路の詳細、全面ルビ、実機検証、イラスト制作は次段階。
- localStorageを利用するためブラウザーのデータ削除で記録が消える。バックアップ推奨。
