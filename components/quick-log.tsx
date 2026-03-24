"use client";

import { useState } from "react";
import type { Category, ActivityLog } from "@/lib/types";

interface QuickLogProps {
  categories: Category[];
  todayLogs: ActivityLog[];
  onToggle: (categoryId: string, isLogged: boolean) => void;
}

export default function QuickLog({
  categories,
  todayLogs,
  onToggle,
}: QuickLogProps) {
  const [pulsing, setPulsing] = useState<string | null>(null);

  const loggedIds = new Set(todayLogs.map((l) => l.categoryId));

  function handleClick(categoryId: string) {
    const isLogged = loggedIds.has(categoryId);
    setPulsing(categoryId);
    setTimeout(() => setPulsing(null), 300);
    onToggle(categoryId, isLogged);
  }

  if (categories.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "#71717a",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 4,
        }}
      >
        Log today
      </p>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isLogged = loggedIds.has(cat.id);
          const isPulsing = pulsing === cat.id;

          // Parse color for tint
          const r = parseInt(cat.color.slice(1, 3), 16);
          const g = parseInt(cat.color.slice(3, 5), 16);
          const b = parseInt(cat.color.slice(5, 7), 16);

          return (
            <button
              key={cat.id}
              onClick={() => handleClick(cat.id)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 14px",
                borderRadius: 6,
                border: isLogged
                  ? `1.5px solid ${cat.color}`
                  : "1.5px solid #27272a",
                background: isLogged
                  ? `rgba(${r},${g},${b},0.12)`
                  : "#141414",
                color: isLogged ? cat.color : "#a1a1aa",
                fontFamily: "var(--font-body)",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.15s ease",
                transform: isPulsing ? "scale(0.92)" : "scale(1)",
                outline: "none",
                userSelect: "none",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ fontSize: 16, lineHeight: 1 }}>{cat.emoji}</span>
              <span>{cat.name}</span>
              {isLogged && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: cat.color,
                    color: "#0a0a0a",
                    fontSize: 9,
                    fontWeight: 700,
                  }}
                >
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
