"use client";

import { useMemo, useState } from "react";
import type { ActivityLog } from "@/lib/types";

interface HeatmapProps {
  logs: ActivityLog[];
  color?: string;
}

const DAY_SIZE = 12;
const DAY_GAP = 2;
const CELL = DAY_SIZE + DAY_GAP;

function toYMD(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function addDays(date: Date, n: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function Heatmap({ logs, color = "#22c55e" }: HeatmapProps) {
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    text: string;
  } | null>(null);

  // Build a map: date string -> count
  const countMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const log of logs) {
      map[log.date] = (map[log.date] ?? 0) + 1;
    }
    return map;
  }, [logs]);

  // Calculate the 365-day window ending today
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  // Start from 364 days ago, then pad back to the nearest Sunday
  const startDay = useMemo(() => {
    const s = addDays(today, -364);
    const dow = s.getDay(); // 0=Sun
    return addDays(s, -dow);
  }, [today]);

  // Build columns: array of weeks, each week is array of day-or-null
  const { weeks, monthLabels } = useMemo(() => {
    const weeks: Array<Array<{ date: string; count: number } | null>> = [];
    const seenMonths = new Set<string>();
    const monthLabels: Array<{ weekIndex: number; label: string }> = [];

    let cursor = new Date(startDay);
    while (true) {
      const week: Array<{ date: string; count: number } | null> = [];
      for (let dow = 0; dow < 7; dow++) {
        const ymd = toYMD(cursor);
        const diffMs = cursor.getTime() - today.getTime();
        const diffDays = Math.round(diffMs / 86400000);
        if (diffDays > 0) {
          week.push(null); // future
        } else if (diffDays < -364) {
          week.push(null); // before window
        } else {
          week.push({ date: ymd, count: countMap[ymd] ?? 0 });
        }

        // Track month labels (attach to first week that starts a new month)
        const monthKey = ymd.slice(0, 7);
        if (!seenMonths.has(monthKey) && dow === 0) {
          seenMonths.add(monthKey);
          monthLabels.push({
            weekIndex: weeks.length,
            label: MONTH_NAMES[cursor.getMonth()],
          });
        }

        cursor = addDays(cursor, 1);
      }
      weeks.push(week);
      if (cursor.getTime() > today.getTime() + 86400000) break;
    }

    return { weeks, monthLabels };
  }, [startDay, today, countMap]);

  function cellColor(count: number): string {
    if (count === 0) return "#141414";
    // Parse hex color and apply opacity via rgba
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    if (count === 1) return `rgba(${r},${g},${b},0.3)`;
    if (count === 2) return `rgba(${r},${g},${b},0.6)`;
    return `rgba(${r},${g},${b},1)`;
  }

  const gridWidth = weeks.length * CELL;
  const LEFT_GUTTER = 36; // space for day labels
  const TOP_GUTTER = 22; // space for month labels
  const ROW_LABELS = ["Mon", "", "Wed", "", "Fri", "", ""];

  return (
    <div className="overflow-x-auto w-full" style={{ fontFamily: "var(--font-mono)" }}>
      <div style={{ position: "relative", width: LEFT_GUTTER + gridWidth, minWidth: LEFT_GUTTER + gridWidth }}>
        {/* Month labels */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: LEFT_GUTTER,
            height: TOP_GUTTER,
            width: gridWidth,
          }}
        >
          {monthLabels.map(({ weekIndex, label }) => (
            <span
              key={`${weekIndex}-${label}`}
              style={{
                position: "absolute",
                left: weekIndex * CELL,
                top: 4,
                fontSize: 10,
                color: "#71717a",
                whiteSpace: "nowrap",
                userSelect: "none",
              }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Day-of-week labels + grid */}
        <div
          style={{
            position: "relative",
            top: TOP_GUTTER,
            display: "flex",
            gap: 0,
          }}
        >
          {/* DOW labels */}
          <div
            style={{
              width: LEFT_GUTTER,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              gap: DAY_GAP,
              paddingTop: 0,
            }}
          >
            {ROW_LABELS.map((label, i) => (
              <div
                key={i}
                style={{
                  height: DAY_SIZE,
                  fontSize: 9,
                  color: "#71717a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  paddingRight: 4,
                  userSelect: "none",
                }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div style={{ display: "flex", gap: DAY_GAP, position: "relative" }}>
            {weeks.map((week, wi) => (
              <div
                key={wi}
                style={{ display: "flex", flexDirection: "column", gap: DAY_GAP }}
              >
                {week.map((day, di) => (
                  <div
                    key={di}
                    style={{
                      width: DAY_SIZE,
                      height: DAY_SIZE,
                      borderRadius: 2,
                      backgroundColor: day ? cellColor(day.count) : "transparent",
                      border: day ? "1px solid rgba(255,255,255,0.04)" : "none",
                      cursor: day ? "default" : "default",
                      flexShrink: 0,
                      transition: "opacity 0.1s",
                    }}
                    onMouseEnter={(e) => {
                      if (!day) return;
                      const rect = (e.currentTarget as HTMLElement)
                        .closest("[data-heatmap-root]")!
                        .getBoundingClientRect();
                      const cellRect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                      setTooltip({
                        x: cellRect.left - rect.left + DAY_SIZE / 2,
                        y: cellRect.top - rect.top - 8,
                        text: `${day.date}: ${day.count} log${day.count !== 1 ? "s" : ""}`,
                      });
                    }}
                    onMouseLeave={() => setTooltip(null)}
                  />
                ))}
              </div>
            ))}

            {/* Tooltip */}
            {tooltip && (
              <div
                style={{
                  position: "absolute",
                  left: tooltip.x,
                  top: tooltip.y,
                  transform: "translate(-50%, -100%)",
                  background: "#1f1f1f",
                  border: "1px solid #27272a",
                  borderRadius: 4,
                  padding: "3px 8px",
                  fontSize: 11,
                  color: "#e4e4e7",
                  whiteSpace: "nowrap",
                  pointerEvents: "none",
                  zIndex: 10,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
                }}
              >
                {tooltip.text}
              </div>
            )}
          </div>
        </div>

        {/* Spacer for top gutter */}
        <div style={{ height: TOP_GUTTER + 7 * CELL }} />
      </div>
    </div>
  );
}
