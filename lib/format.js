// 表示用の小さな関数。
// lib/posts.js は fs（ブラウザでは動かない）を使うため、
// Client Component からも使う関数はこちらに分けておく。

// "2026-12-20" → "2026.12.20"
// （new Date() を通さないので、タイムゾーンで日付がズレる心配がない）
export function formatDate(date) {
  return date.replaceAll("-", ".");
}
