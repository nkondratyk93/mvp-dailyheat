import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — DailyHeat",
  description:
    "Guides, comparisons, and tips on habit tracking with heatmaps. Learn how to build lasting habits with visual tracking.",
  alternates: {
    canonical: "https://dailyheat.no-humans.app/blog",
  },
  openGraph: {
    url: "https://dailyheat.no-humans.app/blog",
    title: "Blog — DailyHeat",
    description:
      "Guides, comparisons, and tips on habit tracking with heatmaps. Learn how to build lasting habits with visual tracking.",
    siteName: "DailyHeat",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0a0a0a", color: "#e4e4e7" }}
    >
      {/* Nav */}
      <nav
        style={{ borderBottom: "1px solid #27272a" }}
        className="px-6 py-4 flex items-center gap-6"
      >
        <Link
          href="/"
          style={{ color: "#22c55e", fontFamily: "var(--font-display)" }}
          className="font-semibold text-lg hover:opacity-80 transition-opacity"
        >
          DailyHeat
        </Link>
        <span style={{ color: "#71717a" }}>·</span>
        <span style={{ color: "#71717a", fontFamily: "var(--font-body)" }}>
          Blog
        </span>
      </nav>

      {/* Main content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-16">
        <h1
          style={{
            fontFamily: "var(--font-display)",
            color: "#e4e4e7",
          }}
          className="text-4xl font-bold mb-4"
        >
          DailyHeat Blog
        </h1>
        <p
          style={{ color: "#71717a", fontFamily: "var(--font-body)" }}
          className="text-lg mb-12"
        >
          Guides and insights on habit tracking, visual productivity, and
          building consistency with heatmaps.
        </p>

        <div className="flex flex-col gap-10">
          {articles.map((article) => (
            <article
              key={article.slug}
              style={{ borderBottom: "1px solid #27272a" }}
              className="pb-10 last:border-b-0"
            >
              <p
                style={{
                  color: "#71717a",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                }}
                className="mb-2 uppercase tracking-wider"
              >
                {new Date(article.datePublished).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <h2
                style={{ fontFamily: "var(--font-display)", color: "#e4e4e7" }}
                className="text-2xl font-semibold mb-3 leading-snug"
              >
                <Link
                  href={`/blog/${article.slug}`}
                  className="hover:opacity-80 transition-opacity"
                >
                  {article.title}
                </Link>
              </h2>
              <p
                style={{
                  color: "#a1a1aa",
                  fontFamily: "var(--font-body)",
                  lineHeight: "1.7",
                }}
                className="mb-4"
              >
                {article.excerpt}
              </p>
              <Link
                href={`/blog/${article.slug}`}
                style={{ color: "#22c55e", fontFamily: "var(--font-body)" }}
                className="text-sm font-medium hover:underline"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #27272a",
          color: "#71717a",
          fontFamily: "var(--font-body)",
        }}
        className="px-6 py-8"
      >
        <div className="max-w-3xl mx-auto flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/" className="hover:text-zinc-300 transition-colors">
            Home
          </Link>
          <Link href="/app" className="hover:text-zinc-300 transition-colors">
            App
          </Link>
          <Link
            href="/privacy"
            className="hover:text-zinc-300 transition-colors"
          >
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-zinc-300 transition-colors">
            Terms
          </Link>
          <Link href="/blog" className="hover:text-zinc-300 transition-colors">
            Blog
          </Link>
        </div>
      </footer>
    </div>
  );
}
