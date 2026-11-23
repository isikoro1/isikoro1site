# isikoro.dev

アプリ・ゲーム・ツールの公開一覧。GitHub Pagesがmainを配信する。

公開 https://isikoro.dev/

## 変更箇所

- index.html — カテゴリごとの作品カードとタブ操作
- style.css — 既存のカード表示、テーマ色
- games/ — isikoro1/gamesへのGitサブモジュール
- CNAME — 既存ドメイン

Haskell Labは https://tools.isikoro.dev/haskell-lab/ を参照する。
そのソースはisikoro1/toolsのhaskell-lab/にあり、同リポジトリの既存Cloudflare連携で公開する。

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
