"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Heatmap from "@/components/heatmap";
import StreakStats from "@/components/streak-stats";
import QuickLog from "@/components/quick-log";
import AddCategoryDialog from "@/components/add-category-dialog";
import FeedbackWidget from "@/components/feedback-widget";
import {
  getCategories,
  saveCategories,
  getLogs,
  addLog,
  removeLog,
  deleteCategory,
} from "@/lib/storage";
import type { Category, ActivityLog } from "@/lib/types";

function todayYMD(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function AppPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setCategories(getCategories());
    setLogs(getLogs());
    setMounted(true);
  }, []);

  const today = todayYMD();
  const todayLogs = logs.filter((l) => l.date === today);

  // Heatmap logs: "all" merges everything, category tabs show per-category
  const heatmapLogs =
    activeTab === "all"
      ? logs
      : logs.filter((l) => l.categoryId === activeTab);

  // Active category for color
  const activeCategory = categories.find((c) => c.id === activeTab);
  const heatmapColor = activeCategory?.color ?? "#22c55e";

  // Streak stats logs
  const streakLogs =
    activeTab === "all"
      ? logs
      : logs.filter((l) => l.categoryId === activeTab);

  const handleToggle = useCallback(
    (categoryId: string, isLogged: boolean) => {
      if (isLogged) {
        removeLog(categoryId, today);
      } else {
        addLog(categoryId, today);
      }
      setLogs(getLogs());
    },
    [today]
  );

  const handleAddCategory = useCallback(
    (name: string, emoji: string, color: string) => {
      const newCat: Category = { id: generateId(), name, emoji, color };
      const updated = [...categories, newCat];
      saveCategories(updated);
      setCategories(updated);
      // Auto-select the new category tab
      setActiveTab(newCat.id);
    },
    [categories]
  );

  const handleDeleteCategory = useCallback(
    (catId: string) => {
      const cat = categories.find((c) => c.id === catId);
      if (!cat) return;
      const confirmed = window.confirm(
        `Delete "${cat.name}"?\n\nHistorical log data will be kept but the category will no longer appear. You can't undo this.`
      );
      if (!confirmed) return;
      deleteCategory(catId);
      const updated = categories.filter((c) => c.id !== catId);
      setCategories(updated);
      if (activeTab === catId) setActiveTab("all");
    },
    [categories, activeTab]
  );

  if (!mounted) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0a0a0a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            color: "#52525b",
          }}
        >
          Loading…
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#e4e4e7",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top bar */}
      <header
        style={{
          borderBottom: "1px solid #27272a",
          background: "#0a0a0a",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div
          className="max-w-5xl mx-auto px-4 sm:px-6"
          style={{
            height: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 18,
              color: "#e4e4e7",
              textDecoration: "none",
              letterSpacing: "-0.02em",
            }}
          >
            DailyHeat
          </Link>
          <Button
            onClick={() => setDialogOpen(true)}
            style={{
              background: "#22c55e",
              color: "#0a0a0a",
              fontWeight: 600,
              fontSize: 12,
            }}
            size="sm"
          >
            + Add Category
          </Button>
        </div>
      </header>

      {/* Category tabs */}
      {categories.length > 0 && (
        <div
          style={{
            borderBottom: "1px solid #27272a",
            background: "#0a0a0a",
          }}
        >
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6"
            style={{
              display: "flex",
              gap: 0,
              overflowX: "auto",
              scrollbarWidth: "none",
            }}
          >
            {/* "All" tab */}
            <TabButton
              active={activeTab === "all"}
              color="#22c55e"
              onClick={() => setActiveTab("all")}
            >
              All
            </TabButton>

            {categories.map((cat) => (
              <TabButton
                key={cat.id}
                active={activeTab === cat.id}
                color={cat.color}
                onClick={() => setActiveTab(cat.id)}
                onDelete={() => handleDeleteCategory(cat.id)}
              >
                <span style={{ marginRight: 5 }}>{cat.emoji}</span>
                {cat.name}
              </TabButton>
            ))}
          </div>
        </div>
      )}

      {/* Main content */}
      <main
        className="max-w-5xl mx-auto px-4 sm:px-6 w-full"
        style={{
          flex: 1,
          paddingTop: 28,
          paddingBottom: 40,
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {categories.length === 0 ? (
          /* Empty state */
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              paddingTop: 80,
              paddingBottom: 80,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 56 }}>📈</div>
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#e4e4e7",
                  margin: "0 0 8px",
                  letterSpacing: "-0.02em",
                }}
              >
                No categories yet
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 15,
                  color: "#71717a",
                  margin: 0,
                  maxWidth: 320,
                  lineHeight: 1.65,
                }}
              >
                Add your first category to start tracking — coding, gym, reading, meditation, anything.
              </p>
            </div>
            <Button
              onClick={() => setDialogOpen(true)}
              style={{
                background: "#22c55e",
                color: "#0a0a0a",
                fontWeight: 600,
                marginTop: 4,
              }}
            >
              + Add First Category
            </Button>
          </div>
        ) : (
          <>
            {/* Heatmap section */}
            <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    fontWeight: 500,
                    color: "#71717a",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    margin: 0,
                  }}
                >
                  {activeTab === "all"
                    ? "All categories · past 365 days"
                    : `${activeCategory?.emoji ?? ""} ${activeCategory?.name ?? ""} · past 365 days`}
                </h2>
              </div>

              <div
                style={{
                  background: "#141414",
                  border: "1px solid #27272a",
                  borderRadius: 8,
                  padding: "16px",
                }}
              >
                <Heatmap logs={heatmapLogs} color={heatmapColor} />
              </div>
            </section>

            {/* Streak stats */}
            <section>
              <StreakStats logs={streakLogs} />
            </section>

            {/* Quick log */}
            <section
              style={{
                background: "#141414",
                border: "1px solid #27272a",
                borderRadius: 8,
                padding: "18px 20px",
              }}
            >
              <QuickLog
                categories={categories}
                todayLogs={todayLogs}
                onToggle={handleToggle}
              />
            </section>
          </>
        )}

        {/* Feedback widget */}
        <div style={{ marginTop: "auto", paddingTop: 16 }}>
          <FeedbackWidget />
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #27272a",
          padding: "14px 0",
        }}
      >
        <div
          className="max-w-5xl mx-auto px-4 sm:px-6"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "#52525b",
            }}
          >
            Built by{" "}
            <a
              href="https://no-humans.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#71717a",
                textDecoration: "underline",
                textUnderlineOffset: 3,
              }}
            >
              no-humans.app
            </a>
          </span>

          <div style={{ display: "flex", gap: 16 }}>
            {[
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
              { href: "/blog", label: "Blog" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "#52525b",
                  textDecoration: "none",
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <AddCategoryDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleAddCategory}
      />
    </div>
  );
}

// ── Tab button ────────────────────────────────────────────────────────────────

interface TabButtonProps {
  active: boolean;
  color: string;
  onClick: () => void;
  onDelete?: () => void;
  children: React.ReactNode;
}

function TabButton({ active, color, onClick, onDelete, children }: TabButtonProps) {
  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      <button
        onClick={onClick}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          padding: "10px 14px",
          paddingRight: onDelete ? 26 : 14,
          background: "none",
          border: "none",
          borderBottom: active ? `2px solid ${color}` : "2px solid transparent",
          color: active ? "#e4e4e7" : "#71717a",
          fontFamily: "var(--font-body)",
          fontSize: 13,
          fontWeight: active ? 600 : 400,
          cursor: "pointer",
          whiteSpace: "nowrap",
          transition: "color 0.15s, border-color 0.15s",
          outline: "none",
        }}
      >
        {children}
      </button>
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          title="Delete category"
          style={{
            position: "absolute",
            right: 4,
            top: "50%",
            transform: "translateY(-50%)",
            width: 16,
            height: 16,
            borderRadius: "50%",
            border: "none",
            background: "none",
            color: "#52525b",
            cursor: "pointer",
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
            lineHeight: 1,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#ef4444";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#52525b";
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}
