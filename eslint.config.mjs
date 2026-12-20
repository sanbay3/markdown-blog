// ESLint（コードの書き方の問題を見つけるツール）の設定ファイル
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  // Next.js 推奨のチェックルールを読み込む
  ...nextVitals,
  // eslint-config-next が初期設定で持っている「チェックしないファイル」を上書きする
  globalIgnores([
    // 以下は eslint-config-next の初期設定と同じ（自動生成されるファイル）
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
