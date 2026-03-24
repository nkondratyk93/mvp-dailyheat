import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dailyheat.no-humans.app"),
  title: "DailyHeat",
  description:
    "Free daily activity heatmap tracker. Log coding, workouts, study and see GitHub-style contribution heatmaps for your entire productive life. No signup required.",
  alternates: {
    canonical: "https://dailyheat.no-humans.app",
  },
  openGraph: {
    url: "https://dailyheat.no-humans.app",
    title: "DailyHeat",
    description:
      "Free daily activity heatmap tracker. Log coding, workouts, study and see GitHub-style contribution heatmaps for your entire productive life. No signup required.",
    siteName: "DailyHeat",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "DailyHeat",
  description:
    "Free daily activity heatmap tracker. Log coding, workouts, study and see GitHub-style contribution heatmaps for your entire productive life. No signup required.",
  url: "https://dailyheat.no-humans.app",
  applicationCategory: "Utility",
  operatingSystem: "Web",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="DailyHeat Blog"
          href="/feed.xml"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
      <GoogleAnalytics gaId="G-XHZ6T0YRK0" />
    </html>
  );
}
