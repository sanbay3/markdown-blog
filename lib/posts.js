// =====================================================================
// 記事（Markdownファイル）を読み込むための関数をまとめたファイル
//
// 【ビルド時にMarkdownを読み込んでページを作る仕組み】
// このファイルの関数は Server Component（"use client" を書いていない
// コンポーネント）から呼ばれます。output: "export" の設定では、
// Server Component は `npm run build` のときに1回だけ実行されます。
//
//   1. ビルド時に posts/ フォルダの .md ファイルを fs（Node.jsの
//      ファイル操作機能）で読む
//   2. gray-matter で先頭の「---」で囲まれた部分（frontmatter）を
//      title や date などのデータとして取り出す
//   3. remark + remark-html で本文の Markdown を HTML 文字列に変換する
//   4. その結果を埋め込んだ HTML ファイルが out/ フォルダに書き出される
//
// つまり公開後のサイトでは Markdown の読み込みは一切行われず、
// 完成済みの HTML を配るだけになります（＝静的サイト）。
// fs はブラウザでは使えませんが、ビルド時（Node.js上）に動くので問題ありません。
// =====================================================================

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

// process.cwd() は「コマンドを実行した場所」＝プロジェクトのルート
const postsDirectory = path.join(process.cwd(), "posts");

// ファイル名（＝URL）に使ってよい文字：英数字とハイフンのみ
const SLUG_PATTERN = /^[a-zA-Z0-9-]+$/;

// posts/ 内の .md ファイル名から slug（URLになる部分）の一覧を作る
// 例: "hello.md" → "hello"
export function getAllSlugs() {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""))
    .filter((slug) => {
      // ルール違反のファイル名はビルドログで気付けるよう警告して除外する
      if (!SLUG_PATTERN.test(slug)) {
        console.warn(`[posts] ファイル名は英数字とハイフンのみ: ${slug}.md をスキップしました`);
        return false;
      }
      return true;
    })
    // 下書き（frontmatter に draft: true）の記事は除外する。
    // ここで除外しておけば、一覧ページ（getAllPosts）にも、記事ページの
    // generateStaticParams にも出てこない＝HTML自体が作られず、URLを直接開いても404になる
    .filter((slug) => !readPostFile(slug).draft);
}

// 1つのファイルを読み、frontmatter（メタ情報）と本文に分ける
function readPostFile(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  // matter() は { data: frontmatterのオブジェクト, content: 本文 } を返す
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title ?? slug,
    // YAMLで date: 2026-12-20 のように "" なしで書くと Date 型になってしまうため、
    // 文字列に揃えておく（日付は YYYY-MM-DD 文字列で統一）
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    tags: Array.isArray(data.tags) ? data.tags : [],
    description: data.description ?? "",
    // draft: true と書いたときだけ下書き扱い（書いていない・false なら公開）
    draft: data.draft === true,
    content,
  };
}

// 一覧ページ用：全記事のメタ情報を新しい順で返す（本文は不要なので含めない）
export function getAllPosts() {
  return getAllSlugs()
    .map((slug) => {
      // 分割代入で content（本文）だけを取り除き、残り（meta）を返す
      const { content, ...meta } = readPostFile(slug);
      return meta;
    })
    // YYYY-MM-DD 形式の文字列は、文字列のまま比較しても日付順になる
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

// 記事ページ用：1記事分のメタ情報と、HTMLに変換した本文を返す
export async function getPostBySlug(slug) {
  const { content, ...meta } = readPostFile(slug);

  // remark() で Markdown を解析 → .use(html) で HTML に変換する設定 →
  // .process() で実行。変換は非同期なので await で完了を待つ
  const processed = await remark().use(html).process(content);

  return { ...meta, contentHtml: processed.toString() };
}

// 全記事からタグを重複なしで集める（絞り込みボタン用）
export function getAllTags(posts) {
  // Set は「重複を許さない集まり」。同じタグが何度出ても1つになる
  return [...new Set(posts.flatMap((post) => post.tags))];
}
