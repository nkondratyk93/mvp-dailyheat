"use client";

import { useEffect, useRef, useState } from "react";
import type { ActivityLog } from "@/lib/types";

interface StreakStatsProps {
  logs: ActivityLog[];
}

function toYMD(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function computeStreaks(logs: ActivityLog[]): {
  current: number;
  longest: number;
} {
  if (logs.length === 0) return { current: 0, longest: 0 };

  const dates = new Set(logs.map((l) => l.date));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Current streak: consecutive days ending today (or yesterday if today has no log)
  let current = 0;
  let cursor = new Date(today);
  while (dates.has(toYMD(cursor))) {
    current++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Longest streak: iterate through all dates sorted ascending
  const sorted = Array.from(dates).sort();
  let longest = 0;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]);
    const curr = new Date(sorted[i]);
    const diff = Math.round((curr.getTime() - prev.getTime()) / 86400000);
    if (diff === 1) {
      streak++;
    } else {
      streak = 1;
    }
    if (streak > longest) longest = streak;
  }
  if (sorted.length === 1) longest = 1;
  if (streak > longest) longest = streak;
  if (current > longest) longest = current;

  return { current, longest };
}

function useCountUp(target: number, duration = 800): number {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (target === 0) {
      setValue(0);
      return;
    }
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return value;
}

export default function StreakStats({ logs }: StreakStatsProps) {
  const { current, longest } = computeStreaks(logs);
  const displayCurrent = useCountUp(current);
  const displayLongest = useCountUp(longest);

  return (
    <div className="flex gap-6 sm:gap-10">
      <div className="flex flex-col gap-1">
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "#22c55e",
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          {displayCurrent}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "#71717a",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Current streak
        </span>
      </div>

      <div
        style={{
          width: 1,
          background: "#27272a",
          alignSelf: "stretch",
        }}
      />

      <div className="flex flex-col gap-1">
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "#e4e4e7",
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          {displayLongest}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "#71717a",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Longest streak
        </span>
      </div>
    </div>
  );
}
