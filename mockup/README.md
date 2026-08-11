# Wine Study — Mobile Web Mockup

ワイン勉強会向けの、スマホ縦長Web資料モックアップです。ビルド作業や外部ライブラリは不要です。

## ファイル構成

```text
wine-study-mockup/
├── index.html
├── style.css
├── script.js
└── README.md
```

## ローカルで見る

`index.html` をブラウザで開くだけでも確認できます。ローカルサーバーを使う場合は、このフォルダ内で任意の静的サーバーを起動してください。

## GitHub Pagesで公開する

1. このフォルダの中身をGitHubリポジトリへ追加してPushします。
2. リポジトリの **Settings → Pages** を開きます。
3. **Build and deployment** で **Deploy from a branch** を選びます。
4. 対象ブランチの `/ (root)` を選んで保存します。

数分後、Pages欄に公開URLが表示されます。

## カスタマイズ

- ワイン名・ヴィンテージ・説明: `index.html`
- 色・余白・書体: `style.css` 冒頭の `:root`
- 回答・クイズ判定: `script.js`

Google Fontsを読み込んでいます。オフラインでも本文は代替フォントで表示されます。
