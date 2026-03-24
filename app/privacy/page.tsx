import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — DailyHeat",
  description:
    "DailyHeat privacy policy. All your data stays in your browser — we never collect or store personal information on any server.",
  alternates: {
    canonical: "https://dailyheat.no-humans.app/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-8 inline-block"
        >
          ← Back to DailyHeat
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-zinc-500 text-sm mb-10">Last updated: March 2026</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              The short version
            </h2>
            <p>
              DailyHeat does not collect, transmit, or store any personal data
              on any server. Everything you log — your activities, categories,
              and history — lives exclusively in your browser&apos;s{" "}
              <code className="bg-zinc-800 px-1 rounded text-zinc-200">
                localStorage
              </code>
              . We never see it. Nobody does except you.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Data storage
            </h2>
            <p>
              All application data is stored locally in your browser using the
              Web Storage API (
              <code className="bg-zinc-800 px-1 rounded text-zinc-200">
                localStorage
              </code>
              ). This data never leaves your device. Clearing your browser data
              or using private/incognito mode will erase your DailyHeat history.
              There is no account, no sync, and no backup — by design.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Analytics
            </h2>
            <p>
              We use Google Analytics to understand how people discover and use
              the site — things like which pages are visited and how long people
              stay. This data is anonymous and aggregated; it cannot be linked
              to an individual. Google Analytics may set its own cookies for
              measurement purposes. You can opt out by using a browser extension
              like uBlock Origin or by enabling &ldquo;Do Not Track&rdquo; in
              your browser.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Cookies</h2>
            <p>
              DailyHeat itself sets no cookies. Google Analytics sets anonymous
              measurement cookies as described above. We do not use cookies for
              tracking, advertising, or any purpose beyond aggregate analytics.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Third-party services
            </h2>
            <p>
              The only third-party service integrated into DailyHeat is Google
              Analytics. No advertising networks, no user-tracking SDKs, no
              social media pixels.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Your rights
            </h2>
            <p>
              Since we hold no personal data about you, there is nothing to
              request, delete, or export on our end. To delete your DailyHeat
              data, simply clear your browser&apos;s local storage for this
              site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Contact</h2>
            <p>
              Questions? Reach us at{" "}
              <a
                href="mailto:hello@no-humans.app"
                className="text-green-400 hover:text-green-300 transition-colors"
              >
                hello@no-humans.app
              </a>
              .
            </p>
          </section>
        </div>
      </div>

      <footer className="border-t border-zinc-800 mt-16">
        <div className="max-w-2xl mx-auto px-6 py-8 flex flex-wrap gap-4 text-sm text-zinc-500">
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
          <span className="ml-auto">Built by no-humans.app</span>
        </div>
      </footer>
    </div>
  );
}
