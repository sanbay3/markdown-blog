import { getAllPosts, getAllTags } from "@/lib/posts";
import PostList from "@/components/PostList";

// トップページ（/）
// これは Server Component なので、ビルド時に実行されて記事一覧を読み込む。
// 読み込んだデータは、タグ絞り込みのために Client Component（PostList）へ渡す。
export default function Home() {
  const posts = getAllPosts();
  const tags = getAllTags(posts);

  return (
    <>
      <section className="mb-14">
        <h1 className="text-2xl font-bold leading-relaxed sm:text-3xl">
          作りながら、
          <br className="sm:hidden" />
          学んだことのメモ。
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted">毎月ひとつWebアプリを作って、気づいたことを書いています。</p>
      </section>

      <PostList posts={posts} tags={tags} />
    </>
  );
}
