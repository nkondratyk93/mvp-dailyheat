import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getAllArticles } from "@/lib/blog";

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return { title: "Not Found — DailyHeat Blog" };
  }

  const canonicalUrl = `https://dailyheat.no-humans.app/blog/${article.slug}`;

  return {
    title: `${article.title} — DailyHeat`,
    description: article.description,
    keywords: article.keyword,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      url: canonicalUrl,
      title: article.title,
      description: article.description,
      siteName: "DailyHeat",
      type: "article",
      publishedTime: article.datePublished,
      authors: ["no-humans.app"],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const canonicalUrl = `https://dailyheat.no-humans.app/blog/${article.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    author: {
      "@type": "Organization",
      name: "no-humans.app",
      url: "https://no-humans.app",
    },
    publisher: {
      "@type": "Organization",
      name: "DailyHeat",
      url: "https://dailyheat.no-humans.app",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const faqJsonLd =
    article.slug === "dailyheat-vs-habitica-vs-streaks"
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is DailyHeat really free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. DailyHeat is completely free to use with no premium tier, no ads, and no account required. Your data is stored locally in your browser.",
              },
            },
            {
              "@type": "Question",
              name: "Does DailyHeat have a mobile app?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "DailyHeat is a web app that works well on mobile browsers. There is no native iOS or Android app, but you can add it to your home screen for an app-like experience.",
              },
            },
            {
              "@type": "Question",
              name: "How does DailyHeat compare to Habitica?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "DailyHeat focuses on visual heatmap tracking with no signup required, while Habitica offers gamification and social features but requires an account. DailyHeat is better for long-term visual data; Habitica is better for game-based motivation.",
              },
            },
            {
              "@type": "Question",
              name: "Can I use DailyHeat without creating an account?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. DailyHeat requires no signup, no email, and no account of any kind. Simply open the app and start tracking immediately.",
              },
            },
            {
              "@type": "Question",
              name: "Which habit tracker is best for developers?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "DailyHeat is particularly popular with developers because its heatmap interface resembles the GitHub contribution graph. It runs in the browser, requires no app installation, and provides a year-long view of activity across multiple categories.",
              },
            },
          ],
        }
      : null;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0a0a0a", color: "#e4e4e7" }}
    >
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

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
        <Link
          href="/blog"
          style={{ color: "#71717a", fontFamily: "var(--font-body)" }}
          className="hover:text-zinc-300 transition-colors"
        >
          Blog
        </Link>
      </nav>

      {/* Article */}
      <main className="flex-1 w-full max-w-prose mx-auto px-6 py-16">
        {/* Meta */}
        <div className="mb-8">
          <p
            style={{
              color: "#71717a",
              fontFamily: "var(--font-mono)",
              fontSize: "0.8rem",
            }}
            className="mb-3 uppercase tracking-wider"
          >
            {new Date(article.datePublished).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              color: "#e4e4e7",
              lineHeight: "1.2",
            }}
            className="text-3xl sm:text-4xl font-bold mb-4"
          >
            {article.title}
          </h1>
          <p
            style={{
              color: "#a1a1aa",
              fontFamily: "var(--font-body)",
              lineHeight: "1.7",
              fontSize: "1.1rem",
            }}
          >
            {article.excerpt}
          </p>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #27272a" }} className="mb-10" />

        {/* Article content */}
        <div
          className="article-body"
          style={{
            fontFamily: "var(--font-body)",
            lineHeight: "1.8",
            color: "#d4d4d8",
          }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Cross-linking section */}
        <section className="mt-12 pt-8 border-t border-zinc-800">
          <h3
            style={{ fontFamily: "var(--font-display)", color: "#e4e4e7" }}
            className="text-lg font-semibold mb-4"
          >
            More free tools from no-humans.app
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="https://photosizer.no-humans.app"
              className="text-green-500 hover:underline"
            >
              📸 PhotoSizer — Bulk resize for e-commerce
            </a>
            <a
              href="https://punchclock.no-humans.app"
              className="text-green-500 hover:underline"
            >
              ⏱ PunchClock — Time tracker for freelancers
            </a>
            <a
              href="https://no-humans.app"
              className="text-green-500 hover:underline"
            >
              🔨 See all tools
            </a>
          </div>
        </section>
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
        <div className="max-w-prose mx-auto flex flex-wrap gap-x-6 gap-y-2 text-sm">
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

      {/* Article prose styles */}
      <style>{`
        .article-body h2 {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          color: #e4e4e7;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          line-height: 1.3;
        }
        .article-body p {
          margin-bottom: 1.25rem;
        }
        .article-body ul, .article-body ol {
          margin-bottom: 1.25rem;
          padding-left: 1.5rem;
        }
        .article-body li {
          margin-bottom: 0.5rem;
        }
        .article-body strong {
          color: #e4e4e7;
          font-weight: 600;
        }
        .article-body em {
          font-style: italic;
        }
        .article-body a {
          color: #22c55e;
          text-decoration: none;
        }
        .article-body a:hover {
          text-decoration: underline;
        }
        .article-body table {
          border-radius: 0.5rem;
          overflow: hidden;
        }
        @media (max-width: 640px) {
          .article-body table {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </div>
  );
}
