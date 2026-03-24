'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

const variants = {
  A: { headline: "Tired of tracking habits in 5 different apps?", subtitle: "DailyHeat puts coding, workouts, study — everything — into one GitHub-style heatmap. See your year of productivity at a glance.", cta: "Start tracking free" },
  B: { headline: "Your year of productivity, visualized", subtitle: "One heatmap per category. One combined view for everything. Know exactly how consistent you really are.", cta: "See your heatmap" }
};

function useABVariant() {
  const [variant] = useState<'A' | 'B'>(() => {
    if (typeof window === 'undefined') return 'A';
    const stored = document.cookie.match(/ab_variant=([AB])/);
    if (stored) return stored[1] as 'A' | 'B';
    const v = Math.random() < 0.5 ? 'A' : 'B';
    document.cookie = `ab_variant=${v};path=/;max-age=${60*60*24*30}`;
    if (window.gtag) window.gtag('event', 'ab_impression', { variant: v });
    return v;
  });
  return variant;
}

const FEATURES = [
  {
    title: "Multi-Category Heatmaps",
    description: "Create custom categories for coding, gym, reading — whatever you track. Each gets its own contribution heatmap.",
  },
  {
    title: "Combined View",
    description: "One heatmap showing ALL your activities. See your total productive output for the past year.",
  },
  {
    title: "Streak Tracking",
    description: "Current streak and all-time best for each category. Stay motivated with visible consistency.",
  },
  {
    title: "One-Tap Logging",
    description: "Mark today's activities in seconds. No forms, no friction — just tap and done.",
  },
];

function generateHeatmapData(): number[] {
  const data: number[] = [];
  for (let i = 0; i < 365; i++) {
    const rand = Math.random();
    if (rand < 0.25) {
      data.push(0);
    } else if (rand < 0.5) {
      data.push(1);
    } else if (rand < 0.7) {
      data.push(2);
    } else if (rand < 0.85) {
      data.push(3);
    } else {
      data.push(4);
    }
  }
  return data;
}

const INTENSITY_COLORS = [
  '#1a1a1a',
  '#14532d',
  '#166534',
  '#15803d',
  '#22c55e',
];

function HeatmapDemo() {
  const [revealedCount, setRevealedCount] = useState(0);
  const [data] = useState<number[]>(() => generateHeatmapData());
  const animationRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let current = 0;
    const total = 365;
    const step = 4;
    const interval = 16;

    function tick() {
      current = Math.min(current + step, total);
      setRevealedCount(current);
      if (current < total) {
        animationRef.current = setTimeout(tick, interval);
      }
    }

    animationRef.current = setTimeout(tick, 300);

    return () => {
      if (animationRef.current) clearTimeout(animationRef.current);
    };
  }, []);

  const COLS = 53;
  const ROWS = 7;

  return (
    <div className="w-full overflow-x-auto">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          gap: '3px',
          width: '100%',
          maxWidth: '420px',
          margin: '0 auto',
        }}
      >
        {Array.from({ length: COLS * ROWS }, (_, idx) => {
          const col = Math.floor(idx / ROWS);
          const row = idx % ROWS;
          const dataIdx = col * ROWS + row;
          const revealed = dataIdx < revealedCount;
          const intensity = dataIdx < 365 ? data[dataIdx] : 0;
          return (
            <div
              key={idx}
              style={{
                aspectRatio: '1',
                borderRadius: '2px',
                backgroundColor: revealed && dataIdx < 365
                  ? INTENSITY_COLORS[intensity]
                  : '#1a1a1a',
                transition: revealed ? 'background-color 0.2s ease' : 'none',
                opacity: dataIdx >= 365 ? 0 : 1,
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginTop: '12px',
          justifyContent: 'flex-end',
          maxWidth: '420px',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <span style={{ color: '#71717a', fontSize: '11px' }}>Less</span>
        {INTENSITY_COLORS.map((color, i) => (
          <div
            key={i}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '2px',
              backgroundColor: color,
            }}
          />
        ))}
        <span style={{ color: '#71717a', fontSize: '11px' }}>More</span>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const variant = useABVariant();
  const router = useRouter();
  const { headline, subtitle, cta } = variants[variant];

  function handleCTA() {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'cta_click', { variant, destination: '/app' });
    }
    router.push('/app');
  }

  return (
    <div style={{ backgroundColor: '#0a0a0a', color: '#e4e4e7', minHeight: '100vh' }}>
      {/* HERO */}
      <section style={{ borderBottom: '1px solid #27272a' }} className="w-full">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          {/* Left */}
          <div className="flex-1 flex flex-col gap-6 lg:gap-8">
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#141414',
                border: '1px solid #27272a',
                borderRadius: '999px',
                padding: '4px 12px',
                width: 'fit-content',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#22c55e',
                  display: 'inline-block',
                  boxShadow: '0 0 6px rgba(34,197,94,0.6)',
                }}
              />
              <span
                style={{
                  color: '#71717a',
                  fontSize: '13px',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                beta · free during launch
              </span>
            </div>

            <h1
              className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight"
              style={{ fontFamily: 'var(--font-display)', color: '#e4e4e7' }}
            >
              {headline}
            </h1>

            <p
              className="text-lg md:text-xl max-w-xl"
              style={{ fontFamily: 'var(--font-body)', color: '#71717a', lineHeight: '1.7' }}
            >
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button
                onClick={handleCTA}
                style={{
                  backgroundColor: '#22c55e',
                  color: '#0a0a0a',
                  fontWeight: 700,
                  fontSize: '16px',
                  padding: '14px 32px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  boxShadow: '0 0 30px rgba(34,197,94,0.3)',
                  transition: 'box-shadow 0.2s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 50px rgba(34,197,94,0.5)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(34,197,94,0.3)';
                }}
              >
                {cta}
              </button>
              <span
                style={{
                  color: '#71717a',
                  fontSize: '13px',
                  fontFamily: 'var(--font-mono)',
                  paddingTop: '16px',
                }}
              >
                no credit card required
              </span>
            </div>
          </div>

          {/* Right — animated heatmap demo */}
          <div
            className="w-full lg:w-auto lg:flex-1"
            style={{
              backgroundColor: '#141414',
              border: '1px solid #27272a',
              borderRadius: '8px',
              padding: '24px',
            }}
          >
            <div
              style={{
                color: '#71717a',
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                marginBottom: '16px',
              }}
            >
              2025 · all categories
            </div>
            <HeatmapDemo />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ fontFamily: 'var(--font-display)', color: '#e4e4e7' }}
          >
            Everything in one place
          </h2>
          <p style={{ color: '#71717a', fontFamily: 'var(--font-body)' }}>
            Designed for people who track multiple habits and want the full picture.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              style={{
                backgroundColor: '#141414',
                border: '1px solid #27272a',
                borderRadius: '8px',
                padding: '24px',
                transition: 'border-color 0.2s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = '#22c55e';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = '#27272a';
              }}
            >
              <h3
                className="text-lg font-semibold mb-2"
                style={{ fontFamily: 'var(--font-display)', color: '#e4e4e7' }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  color: '#71717a',
                  fontFamily: 'var(--font-body)',
                  lineHeight: '1.65',
                  fontSize: '15px',
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section
        style={{ borderTop: '1px solid #27272a', borderBottom: '1px solid #27272a' }}
        className="py-20"
      >
        <div className="max-w-3xl mx-auto px-6">
          <blockquote
            style={{
              borderLeft: '3px solid #22c55e',
              paddingLeft: '24px',
              fontStyle: 'italic',
              textAlign: 'center',
            }}
          >
            <p
              className="text-xl md:text-2xl mb-4"
              style={{
                fontFamily: 'var(--font-body)',
                color: '#e4e4e7',
                lineHeight: '1.7',
              }}
            >
              &ldquo;I&rsquo;ve tried 6 habit trackers. This is the first one where I actually see the big picture across everything I do.&rdquo;
            </p>
            <footer
              style={{
                color: '#71717a',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
              }}
            >
              — early beta user
            </footer>
          </blockquote>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: '#71717a',
            }}
          >
            Built by{' '}
            <a
              href="https://no-humans.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#e4e4e7',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              no-humans.app
            </a>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 justify-center">
            {[
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms', label: 'Terms' },
              { href: '/blog', label: 'Blog' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{
                  color: '#71717a',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#e4e4e7')}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#71717a')}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Language switcher */}
          <div className="flex items-center gap-3">
            {(['EN', 'ES', 'DE', 'FR', 'PT', 'JA'] as const).map((lang) => (
              <button
                key={lang}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: lang === 'EN' ? '#e4e4e7' : '#71717a',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  padding: '2px 0',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = '#e4e4e7')}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    lang === 'EN' ? '#e4e4e7' : '#71717a';
                }}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
