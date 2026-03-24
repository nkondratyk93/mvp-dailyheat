import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — DailyHeat",
  description:
    "DailyHeat terms of service. Free to use, no warranty, provided as-is.",
  alternates: {
    canonical: "https://dailyheat.no-humans.app/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-8 inline-block"
        >
          ← Back to DailyHeat
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-zinc-500 text-sm mb-10">Last updated: March 2026</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Acceptance
            </h2>
            <p>
              By using DailyHeat at dailyheat.no-humans.app, you agree to these
              terms. If you do not agree, please do not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Use of the service
            </h2>
            <p>
              DailyHeat is a free, browser-based productivity heatmap tool. You
              may use it for personal, non-commercial habit tracking. You agree
              not to attempt to reverse-engineer, scrape, or otherwise misuse
              the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              No warranty
            </h2>
            <p>
              DailyHeat is provided <strong>&ldquo;as is&rdquo;</strong> and{" "}
              <strong>&ldquo;as available&rdquo;</strong> without warranty of
              any kind, express or implied. We do not warrant that the service
              will be uninterrupted, error-free, or fit for any particular
              purpose. Your use of the service is entirely at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Limitation of liability
            </h2>
            <p>
              To the fullest extent permitted by law, no-humans.app and its
              operators shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages, including but not
              limited to loss of data, arising from your use of or inability to
              use DailyHeat. Since all data is stored locally in your browser,
              we are not responsible for any data loss resulting from clearing
              browser storage, device failure, or any other cause.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              Data and privacy
            </h2>
            <p>
              Your activity data is stored locally in your browser and never
              transmitted to our servers. See our{" "}
              <Link
                href="/privacy"
                className="text-green-400 hover:text-green-300 transition-colors"
              >
                Privacy Policy
              </Link>{" "}
              for full details.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Changes</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued
              use of DailyHeat after changes are posted constitutes acceptance
              of the revised terms.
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
