---
title: "【サンプル】Cloudflare Pagesに公開するまでの手順メモ"
date: "2026-11-28"
tags: ["Next.js", "Cloudflare"]
description: "output: \"export\" の設定と、Cloudflare Pages側で入力した内容のメモです。"
---

このブログはCloudflare Pagesで公開しています。10月のポモドーロタイマーでも同じことをしたはずなのに、手順をすっかり忘れていたので、今回はメモしておきます。

## Next.js側の設定

`next.config.mjs` に `output: "export"` を追加します。

```js
const nextConfig = {
  output: "export",
};
```

これで `npm run build` を実行すると、`out` フォルダにHTMLなどが書き出されます。Cloudflare Pagesに置くのはこのフォルダです。

## 記事ページで気をつけること

記事ページは `/posts/[slug]` という動的ルートにしています。Next.jsのドキュメントにある「静的書き出しでは使えない機能」の一覧に、次の1行がありました。

> Dynamic Routes with `dynamicParams: true`

これは「ビルド時に作っていないページを、アクセスされてから作る」設定のことです。静的サイトにはそれを作るサーバーがないので、`generateStaticParams` で全記事の一覧を返して、`dynamicParams` は `false` にしておきます。

## Cloudflare Pages側の設定

1. GitHubのリポジトリをつなぐ
2. ビルドコマンドに `npm run build` を入力する
3. 出力ディレクトリに `out` を入力する
4. 保存してデプロイする

あとはGitHubにpushするたびに、自動でビルドし直してくれます。

---

記事を増やすときも、`posts` フォルダにMarkdownを足してpushするだけで済みます。
