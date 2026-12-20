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
