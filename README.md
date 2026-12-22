# Notes — Markdownブログ

## 概要

Markdownファイルで記事を書ける、シンプルな個人ブログです。
`posts/` フォルダに置いたMarkdownをビルド時にHTMLへ変換し、静的サイトとして Cloudflare Pages で公開します。

## 機能

- 記事一覧（新しい順）：タイトル・日付・タグ・説明を表示
- 記事ページ（`/posts/[slug]`）：Markdown本文をHTMLで表示（見出し・リスト・コード・引用に対応）
- タグ絞り込み：一覧ページでタグを押すとその場で絞り込み（もう一度押すと解除）
- モバイル対応のミニマルなデザイン

### 記事の追加方法

`posts/` に `英数字とハイフン.md` のファイルを作り、先頭に以下を書きます。ファイル名がそのままURLになります（例：`posts/hello.md` → `/posts/hello`）。

```md
---
title: "記事タイトル"
date: "2026-12-20"
tags: ["JavaScript", "Next.js"]
description: "一覧に出す短い説明"
---

ここから本文
```

先頭に `draft: true` を足すと下書き扱いになり、サイトには表示されません（記事ページも作られません）。公開するときはこの行を消します。

## 使用技術

- Next.js 16（App Router / `output: "export"` による静的書き出し / `generateStaticParams`）
- React 19
- JavaScript
- Tailwind CSS 4
- gray-matter（frontmatterの読み込み）
- remark / remark-html（MarkdownをHTMLに変換）
- next/font（Zen Kaku Gothic New / Space Grotesk）
- Cloudflare Pages
