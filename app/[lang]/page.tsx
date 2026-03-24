import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://dailyheat.no-humans.app";

const SUPPORTED_LANGS = ["es", "de", "fr", "pt", "ja"] as const;
type Lang = (typeof SUPPORTED_LANGS)[number];

interface Translation {
  headline: string;
  subtitle: string;
  cta: string;
  features: { title: string; description: string }[];
  quote: string;
  metaDescription: string;
}

const translations: Record<Lang, Translation> = {
  es: {
    headline: "Toda tu vida productiva en un solo mapa de calor",
    subtitle:
      "Registra tus hábitos diarios — ejercicio, estudio, código — y visualiza tu progreso con mapas de calor al estilo GitHub. Sin registro, sin cuenta. Todo guardado en tu navegador.",
    cta: "Empezar gratis",
    features: [
      {
        title: "Múltiples categorías",
        description:
          "Crea categorías personalizadas para cada área de tu vida: deporte, lectura, programación y más.",
      },
      {
        title: "Rachas y estadísticas",
        description:
          "Descubre tu racha actual, tu récord personal y cuántos días activos llevas este año.",
      },
      {
        title: "Privacidad total",
        description:
          "Tus datos nunca salen de tu dispositivo. Sin servidores, sin nubes, sin sorpresas.",
      },
      {
        title: "Sin barreras de entrada",
        description:
          "Abre la app y empieza a registrar. Sin formularios, sin contraseñas, sin esperas.",
      },
    ],
    quote:
      "\"Por fin un tracker que no me pide crear una cuenta para ver cuánto he corrido esta semana.\"",
    metaDescription:
      "Visualiza tus hábitos diarios con mapas de calor al estilo GitHub. Registra ejercicio, estudio y programación sin crear cuenta. Todo en tu navegador, gratis.",
  },
  de: {
    headline: "Dein gesamtes produktives Leben — ein Heatmap auf einen Blick",
    subtitle:
      "Verfolge deine täglichen Gewohnheiten — Sport, Lernen, Programmieren — mit GitHub-ähnlichen Heatmaps. Kein Account nötig, keine Registrierung. Alle Daten bleiben in deinem Browser.",
    cta: "Kostenlos starten",
    features: [
      {
        title: "Eigene Kategorien",
        description:
          "Leg selbst fest, was du verfolgen möchtest: Laufen, Lesen, Meditieren — unbegrenzt viele Kategorien.",
      },
      {
        title: "Streaks und Auswertungen",
        description:
          "Sieh auf einen Blick, wie lange dein aktueller Streak läuft und wie dein bestes Jahr aussah.",
      },
      {
        title: "Vollständige Datenkontrolle",
        description:
          "Deine Daten verlassen niemals dein Gerät. Kein Server, keine Cloud — du hast die volle Kontrolle.",
      },
      {
        title: "Sofort loslegen",
        description:
          "App öffnen, Aktivität eintragen, fertig. Keine Anmeldung, kein Onboarding, keine Ablenkung.",
      },
    ],
    quote:
      "\"Endlich ein Habit-Tracker, der einfach funktioniert — ohne meine E-Mail-Adresse zu wollen.\"",
    metaDescription:
      "Verfolge deine Gewohnheiten mit GitHub-Heatmaps kostenlos im Browser. Kein Account, keine Registrierung — Sport, Lernen und mehr auf einen Blick.",
  },
  fr: {
    headline: "Toute ta vie productive, visualisée en un seul coup d'œil",
    subtitle:
      "Suis tes habitudes quotidiennes — sport, révisions, code — avec des heatmaps façon GitHub. Aucun compte requis. Tout reste dans ton navigateur.",
    cta: "Commencer gratuitement",
    features: [
      {
        title: "Catégories personnalisées",
        description:
          "Crée les catégories qui te correspondent : musculation, lecture, méditation, écriture — sans limite.",
      },
      {
        title: "Séries et statistiques",
        description:
          "Visualise ta série en cours, ton record personnel et ton activité mois par mois sur toute l'année.",
      },
      {
        title: "Vie privée garantie",
        description:
          "Tes données restent sur ton appareil. Pas de serveur, pas de cloud, pas de partage avec des tiers.",
      },
      {
        title: "Zéro friction",
        description:
          "Ouvre l'application et c'est parti. Pas de formulaire, pas de mot de passe, pas de pub.",
      },
    ],
    quote:
      "\"J'ai essayé des dizaines d'applis de suivi. DailyHeat est la seule que j'utilise encore après 3 mois.\"",
    metaDescription:
      "Suis tes habitudes avec des heatmaps façon GitHub, gratuitement et sans compte. Sport, révisions, programmation — tout dans ton navigateur.",
  },
  pt: {
    headline: "Toda a sua vida produtiva em um único mapa de calor",
    subtitle:
      "Acompanhe seus hábitos diários — treinos, estudos, código — com mapas de calor no estilo GitHub. Sem cadastro, sem conta. Tudo salvo no seu navegador.",
    cta: "Começar de graça",
    features: [
      {
        title: "Categorias personalizadas",
        description:
          "Crie quantas categorias quiser: corrida, leitura, meditação, música — você decide o que rastrear.",
      },
      {
        title: "Sequências e estatísticas",
        description:
          "Veja sua sequência atual, seu recorde pessoal e quantos dias ativos você teve em cada mês.",
      },
      {
        title: "Privacidade de verdade",
        description:
          "Seus dados nunca saem do seu dispositivo. Sem servidores, sem nuvem, sem anúncios.",
      },
      {
        title: "Sem burocracia",
        description:
          "Abra o app e comece. Sem formulário, sem senha, sem tutoriais intermináveis.",
      },
    ],
    quote:
      "\"Simples, rápido e os meus dados ficam só comigo. Exatamente o que eu precisava.\"",
    metaDescription:
      "Acompanhe seus hábitos com mapas de calor no estilo GitHub. Grátis, sem cadastro, sem conta. Tudo no seu navegador.",
  },
  ja: {
    headline: "あなたの生産的な毎日を、ひとつのヒートマップで",
    subtitle:
      "運動・勉強・コーディングなど、日々の習慣をGitHubスタイルのヒートマップで記録・可視化。アカウント不要、データはブラウザに保存。",
    cta: "無料で始める",
    features: [
      {
        title: "自由にカテゴリを設定",
        description:
          "ランニング、読書、瞑想など、追跡したい習慣を自由に追加できます。",
      },
      {
        title: "ストリークと統計",
        description:
          "現在の連続記録、自己ベスト、月ごとのアクティブ日数を一目で確認。",
      },
      {
        title: "完全なプライバシー",
        description:
          "データはデバイス上にのみ保存。サーバーやクラウドには一切送信されません。",
      },
      {
        title: "すぐに使える",
        description:
          "アプリを開いて記録するだけ。登録不要、パスワード不要。",
      },
    ],
    quote:
      "「アカウント登録なしでここまで使えるとは思っていませんでした。毎日続けられています。」",
    metaDescription:
      "GitHubスタイルのヒートマップで習慣を記録。無料・アカウント不要。データはブラウザに保存されます。",
  },
};

// Heatmap demo — static grid of colored cells representing a year of activity
function HeatmapDemo() {
  // Generate 52 weeks × 7 days = 364 cells with pseudo-random intensities
  const cells: number[] = [];
  let seed = 42;
  for (let i = 0; i < 364; i++) {
    // Simple deterministic pseudo-random
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    const rand = (seed >>> 0) / 0xffffffff;
    if (rand < 0.35) cells.push(0);
    else if (rand < 0.6) cells.push(1);
    else if (rand < 0.78) cells.push(2);
    else if (rand < 0.9) cells.push(3);
    else cells.push(4);
  }

  const colors = [
    "#1a1a1a",
    "#14532d",
    "#166534",
    "#16a34a",
    "#22c55e",
  ];

  const weeks: number[][] = [];
  for (let w = 0; w < 52; w++) {
    weeks.push(cells.slice(w * 7, w * 7 + 7));
  }

  return (
    <div className="hidden lg:flex flex-col gap-1 select-none" aria-hidden="true">
      <div className="flex gap-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((level, di) => (
              <div
                key={di}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 2,
                  backgroundColor: colors[level],
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang as Lang];

  if (!t) return {};

  const hreflangs: Record<string, string> = { en: BASE_URL };
  for (const l of SUPPORTED_LANGS) {
    hreflangs[l] = `${BASE_URL}/${l}`;
  }

  return {
    title: `DailyHeat — ${t.headline}`,
    description: t.metaDescription,
    alternates: {
      canonical: `${BASE_URL}/${lang}`,
      languages: hreflangs,
    },
    openGraph: {
      url: `${BASE_URL}/${lang}`,
      title: `DailyHeat — ${t.headline}`,
      description: t.metaDescription,
      siteName: "DailyHeat",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function LangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = translations[lang as Lang];

  if (!t) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <p>Language not supported.</p>
      </div>
    );
  }

  const allLangs: { code: string; label: string }[] = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "de", label: "Deutsch" },
    { code: "fr", label: "Français" },
    { code: "pt", label: "Português" },
    { code: "ja", label: "日本語" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Hreflang links rendered in head via generateMetadata; also add as hidden links for crawlers */}
      <div className="sr-only">
        <Link href={BASE_URL} hrefLang="en">English</Link>
        {SUPPORTED_LANGS.map((l) => (
          <Link key={l} href={`${BASE_URL}/${l}`} hrefLang={l}>{l}</Link>
        ))}
      </div>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left: text */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
              <span>🔥</span>
              <span>DailyHeat</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              {t.headline}
            </h1>
            <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
              {t.subtitle}
            </p>
            <div>
              <Link
                href="/app"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-lg transition-colors text-base"
              >
                {t.cta} →
              </Link>
            </div>
          </div>

          {/* Right: heatmap demo */}
          <div className="flex-shrink-0 flex flex-col items-center gap-3">
            <HeatmapDemo />
            <p className="hidden lg:block text-xs text-zinc-600">
              364 days of activity
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-zinc-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.features.map((feature, i) => (
            <div
              key={i}
              className="bg-zinc-900 rounded-xl p-6 flex flex-col gap-3 border border-zinc-800"
            >
              <h3 className="text-white font-semibold text-base">
                {feature.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-zinc-800">
        <blockquote className="text-xl text-zinc-300 italic text-center max-w-2xl mx-auto">
          {t.quote}
        </blockquote>
      </section>

      {/* CTA bottom */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-zinc-800 flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl font-bold text-white">{t.cta}</h2>
        <Link
          href="/app"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
        >
          {t.cta} →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-8">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
          {/* Language switcher */}
          <div className="flex flex-wrap gap-3 text-sm">
            {allLangs.map(({ code, label }) => (
              <Link
                key={code}
                href={code === "en" ? "/" : `/${code}`}
                className={`px-3 py-1 rounded-full border transition-colors ${
                  code === lang
                    ? "border-green-500 text-green-400"
                    : "border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4 text-sm text-zinc-500">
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
            <Link
              href="/terms"
              className="hover:text-zinc-300 transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/blog"
              className="hover:text-zinc-300 transition-colors"
            >
              Blog
            </Link>
            <span className="ml-auto text-zinc-600">Built by no-humans.app</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
