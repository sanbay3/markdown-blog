---
title: "【サンプル】Next.jsを静的サイトとして公開するメモ"
date: "2026-11-28"
tags: ["Next.js", "Cloudflare"]
description: "output: \"export\" で静的書き出しして、Cloudflare Pagesに置くまでの手順メモ。"
---

Next.jsのアプリは、サーバーなしの **静的サイト** としても公開できます。

## 設定

`next.config.mjs` に1行足すだけです。

```js
const nextConfig = {
  output: "export",
};
```

`npm run build` を実行すると、`out/` フォルダにHTML・CSS・JSが書き出されます。

## Cloudflare Pagesの設定

- ビルドコマンド：`npm run build`
- 出力ディレクトリ：`out`

## 気をつけること

静的サイトなので、リクエストのたびにサーバーで処理する機能は使えません。

- 動的なルートは `generateStaticParams` で **ビルド時に全ページ分** を作っておく
- `next/image` の画像最適化はそのままでは使えない

---

記事を追加したら、もう一度ビルドすれば新しいページが作られます。
