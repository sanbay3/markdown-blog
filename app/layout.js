import { Zen_Kaku_Gothic_New, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// 日本語用フォント
// Zen Kaku Gothic New には "japanese" サブセットが用意されていないため、
// preload（事前読み込み）を false にする（指定しないとビルドエラーになる）。
// 日本語の文字は、ページで使われた分だけ自動で読み込まれる。
const zenKaku = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  preload: false,
  variable: "--font-zen-kaku",
  display: "swap",
});

// 英字用フォント（可変フォントなので weight 指定は不要）
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Notes — さんべいのブログ",
    // 各記事ページで title を設定すると「記事タイトル | Notes」になる
    template: "%s | Notes",
  },
  description: "月に1つWebアプリを作りながら、調べたことやハマったことを書いているブログです。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={`${zenKaku.variable} ${spaceGrotesk.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <header className="mx-auto w-full max-w-2xl px-6 pt-12 sm:pt-16">
          <Link href="/" className="inline-flex items-baseline gap-2">
            <span className="font-display text-xl font-semibold tracking-tight">Notes</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </Link>
        </header>

        <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-14 sm:py-20">{children}</main>

        <footer className="mx-auto w-full max-w-2xl border-t border-line px-6 py-10 text-sm text-muted">
          <p>
            by <span className="brand">さんべい</span>
          </p>
        </footer>
      </body>
    </html>
  );
}
