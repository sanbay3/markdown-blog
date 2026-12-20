"use client";
// ↑ "use client" を書くと Client Component になり、ブラウザ上でも動く。
//   ボタンを押して表示を切り替える（useState を使う）にはこれが必要。
//   ビルド時には初期状態（全記事表示）の HTML も作られるので、
//   JavaScript の読み込み前でも一覧はちゃんと表示される。

import { useState } from "react";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import Tag from "@/components/Tag";

export default function PostList({ posts, tags }) {
  // 選択中のタグ。null のときは「すべて」
  const [selectedTag, setSelectedTag] = useState(null);

  // 選択中のタグがあれば、そのタグを持つ記事だけに絞る
  // （state から計算できる値は state にせず、毎回ここで計算する）
  const visiblePosts = selectedTag ? posts.filter((post) => post.tags.includes(selectedTag)) : posts;

  // 同じタグをもう一度押したら解除する
  function toggleTag(tag) {
    setSelectedTag((current) => (current === tag ? null : tag));
  }

  return (
    <div>
      {/* タグ絞り込みバー */}
      <div className="mb-10 flex flex-wrap items-center gap-2" role="group" aria-label="タグで絞り込む">
        <Tag as="button" active={selectedTag === null} onClick={() => setSelectedTag(null)}>
          すべて
        </Tag>
        {tags.map((tag) => (
          <Tag key={tag} as="button" active={selectedTag === tag} onClick={() => toggleTag(tag)}>
            {tag}
          </Tag>
        ))}
      </div>

      {/* aria-live: 絞り込みで件数が変わったことを読み上げソフトに伝える */}
      <p className="mb-4 font-display text-xs tracking-widest text-muted uppercase" aria-live="polite">
        {selectedTag ? `#${selectedTag} — ` : ""}
        {visiblePosts.length} posts
      </p>

      <ul className="border-t border-line">
        {visiblePosts.map((post) => (
          <li key={post.slug} className="border-b border-line">
            <article className="py-8">
              <time dateTime={post.date} className="font-display text-sm tracking-wide text-muted">
                {formatDate(post.date)}
              </time>
              <h2 className="mt-2 text-lg font-bold leading-relaxed sm:text-xl">
                <Link
                  href={`/posts/${post.slug}`}
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {post.title}
                </Link>
              </h2>
              {post.description && <p className="mt-2 text-sm leading-7 text-muted">{post.description}</p>}
              {post.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    // 記事カード内のタグを押しても絞り込める
                    <Tag key={tag} as="button" size="sm" active={selectedTag === tag} onClick={() => toggleTag(tag)}>
                      {tag}
                    </Tag>
                  ))}
                </div>
              )}
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
