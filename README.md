# isikoro.dev

アプリ・ゲーム・ツールの公開一覧。GitHub Pagesがmainを配信する。

公開 https://isikoro.dev/

## 変更箇所

- index.html — カテゴリごとの作品カードとタブ操作
- style.css — 既存のカード表示、テーマ色
- games/ — isikoro1/gamesへのGitサブモジュール
- CNAME — 既存ドメイン

Haskell Labは https://tools.isikoro.dev/haskell-lab/ を参照する。
そのソースはisikoro1/toolsのhaskell-lab/にあり、同リポジトリの既存の自動公開設定で公開する。

## ゲームの更新

ゲームの正本はisikoro1/games。初回取得時は以下を実行する。

    git submodule update --init --recursive

ゲームを修正・検証してgames側のmainへコミットしたら、このリポジトリでも
gamesサブモジュールをそのコミットへ更新して公開する。

    git -C games fetch origin main
    git -C games checkout <検証したコミットSHA>
    git add games
    git commit -m "Update published games"

GitHub Pagesはビルド時に公開サブモジュールを取得する。
特定コミットを参照するため、公開版を再現でき、古いポインターへ戻せる。
gamesへのpushだけでは本サイトの参照コミットは変わらない。

## ローカル確認

    python3 -m http.server 8000

http://localhost:8000/ で一覧・カテゴリ切り替え・公開先リンクを確認する。
ゲームは /games/echo-maze/、/games/signal-rush/、/games/ember-isle/。


## ギャラリー版（2026-11-24）

作品情報は works.json、表示処理は gallery.js、外観は gallery.css。
新しい作品は works.json の配列に追加する。categories は games / apps /
tools / websites。image が null の作品はタイトルイラストで表示する。
index.html はトップの注目作品と共通枠を担当する。ビルドや依存パッケージは不要。

### 比較と復元

以前の画面は /classic.html。旧版の style.css は変更していない。
変更前のコミットは 5ed00626d27e41e4459d46e54b26afaf57545a5c、
退避ブランチは backup/before-gallery-20261124。

サイトのトップを旧表示へ戻すには、最新mainで次を実行する。
以後の別の変更を巻き戻さず、トップページだけ復元する。

    git restore --source=5ed00626d27e41e4459d46e54b26afaf57545a5c -- index.html
    git add index.html
    git commit -m "Restore previous homepage design"
    git push origin main

GitHub Pagesの公開完了後にトップへ反映される。
classic.htmlからはデプロイを待たず旧表示を確認できる。


## 没案の管理

公開一覧から外す作品にはworks.jsonで`"status": "archived"`と`archiveReason`を設定する。
通常の「公開作品」・各カテゴリには表示せず、「没案」フィルターだけに表示する。
直接URLは https://isikoro.dev/#archive 。理由はカードに表示し、アプリ本体や公開URLは削除しない。
公開一覧へ戻す場合はstatusとarchiveReasonを外す。カテゴリは元のまま保持する。
classic.htmlはデザイン変更前の比較用スナップショットのため、現在の掲載状態とは異なる。
