import Link from "next/link";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import Tag from "@/components/Tag";

// =====================================================================
// 記事ページ（/posts/[slug]）
// フォルダ名の [slug] は「動的ルート」の印。URLの /posts/○○ の ○○ 部分が
// slug という名前で受け取れる（例: /posts/hello-blog → slug = "hello-blog"）。
//
// 【generateStaticParams の役割】
// 動的ルートは本来「アクセスされた時にサーバーで slug を見てページを作る」もの。
// しかし静的サイト（output: "export"）にはサーバーが無いので、
// 「どの slug のページが存在するか」をビルド時に教えて、全ページ分の
// HTML を先に作っておく必要がある。その一覧を返すのがこの関数。
//
//   返り値の例: [{ slug: "hello-blog" }, { slug: "static-export-memo" }, ...]
//   → ビルド時に out/posts/hello-blog.html などが1つずつ作られる
//
// posts/ に記事を追加したら、再ビルドするだけで新しいページが増える。
// =====================================================================
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// generateStaticParams に無い slug は 404 にする
// （静的書き出しでは「あとから作る」ができないため false が必須）
export const dynamicParams = false;

// <title> などを記事ごとに設定する（これもビルド時に実行される）
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return { title: post.title, description: post.description };
}

export default async function PostPage({ params }) {
  // このバージョンの Next.js では params は Promise なので await で中身を取り出す
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return (
    <article>
      <header className="mb-12 border-b border-line pb-10">
        <time dateTime={post.date} className="font-display text-sm tracking-wide text-muted">
          {formatDate(post.date)}
        </time>
        <h1 className="mt-3 text-2xl font-bold leading-normal sm:text-3xl sm:leading-normal">{post.title}</h1>
        {post.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Tag key={tag} size="sm">
                {tag}
              </Tag>
            ))}
          </div>
        )}
      </header>

      {/*
        dangerouslySetInnerHTML: HTML文字列をそのまま描画するための React の書き方。
        名前が怖いのは「外部から来た HTML を入れると危険（XSS）」だから。
        ここでは自分で書いた Markdown を変換したものなので問題ない
        （さらに remark-html は既定で危険なタグを取り除いてくれる）。
      */}
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

      <div className="mt-20">
        <Link href="/" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
          <span className="transition-transform group-hover:-translate-x-1" aria-hidden="true">
            ←
          </span>
          記事一覧へ戻る
        </Link>
      </div>
    </article>
  );
}
