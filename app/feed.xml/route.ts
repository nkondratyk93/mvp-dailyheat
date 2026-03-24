import { articles } from "@/lib/blog";

const BASE_URL = "https://dailyheat.no-humans.app";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const items = articles
    .map(
      (article) => `
  <item>
    <title>${escapeXml(article.title)}</title>
    <link>${BASE_URL}/blog/${article.slug}</link>
    <guid isPermaLink="true">${BASE_URL}/blog/${article.slug}</guid>
    <description>${escapeXml(article.description)}</description>
    <pubDate>${new Date(article.datePublished).toUTCString()}</pubDate>
  </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>DailyHeat Blog</title>
    <link>${BASE_URL}</link>
    <description>Habit tracking, heatmaps, and building a productive life — from the team at DailyHeat.</description>
    <language>en</language>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
