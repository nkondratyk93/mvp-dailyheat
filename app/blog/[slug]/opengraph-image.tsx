import { ImageResponse } from "next/og";
import { getArticle } from "@/lib/blog";

export const alt = "DailyHeat Blog";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  const title = article?.title ?? "DailyHeat Blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top: subtitle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#22c55e",
            }}
          />
          <span
            style={{
              color: "#71717a",
              fontSize: "20px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            DailyHeat Blog
          </span>
        </div>

        {/* Middle: title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              color: "#ffffff",
              fontSize: title.length > 60 ? "44px" : "52px",
              fontWeight: 700,
              lineHeight: 1.2,
              maxWidth: "900px",
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom: branding */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <span
            style={{
              color: "#22c55e",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            no-humans.app
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "6px",
                height: "6px",
                backgroundColor: "#22c55e",
                borderRadius: "1px",
              }}
            />
            <div
              style={{
                width: "6px",
                height: "12px",
                backgroundColor: "#16a34a",
                borderRadius: "1px",
              }}
            />
            <div
              style={{
                width: "6px",
                height: "18px",
                backgroundColor: "#15803d",
                borderRadius: "1px",
              }}
            />
            <div
              style={{
                width: "6px",
                height: "24px",
                backgroundColor: "#166534",
                borderRadius: "1px",
              }}
            />
            <div
              style={{
                width: "6px",
                height: "14px",
                backgroundColor: "#16a34a",
                borderRadius: "1px",
              }}
            />
            <div
              style={{
                width: "6px",
                height: "20px",
                backgroundColor: "#22c55e",
                borderRadius: "1px",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
