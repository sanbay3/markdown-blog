// Next.js の設定ファイル
// 下の1行は JSDoc という書き方の「型の注釈」。英語だがコメントではなく、
// エディタに「これは Next.js の設定だよ」と伝えて入力補完を効かせるためのもの。
/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的書き出し：npm run build で out/ フォルダにHTML等を出力する
  // （Cloudflare Pages に静的サイトとして置くため）
  output: "export",
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
