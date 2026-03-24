import type { Category, ActivityLog, FeedbackData } from "./types";

const KEYS = {
  categories: "dailyheat_categories",
  logs: "dailyheat_logs",
  feedback: "feedback_dailyheat",
  feedbackCount: "feedback_dailyheat_count",
} as const;

// ── Categories ──────────────────────────────────────────────────────────────

export function getCategories(): Category[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.categories);
    return raw ? (JSON.parse(raw) as Category[]) : [];
  } catch {
    return [];
  }
}

export function saveCategories(cats: Category[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.categories, JSON.stringify(cats));
}

export function deleteCategory(id: string): void {
  const cats = getCategories().filter((c) => c.id !== id);
  saveCategories(cats);
  // Logs are intentionally kept so historical data is preserved.
}

// ── Logs ─────────────────────────────────────────────────────────────────────

export function getLogs(): ActivityLog[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.logs);
    return raw ? (JSON.parse(raw) as ActivityLog[]) : [];
  } catch {
    return [];
  }
}

export function saveLogs(logs: ActivityLog[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.logs, JSON.stringify(logs));
}

export function addLog(
  categoryId: string,
  date: string,
  note?: string
): ActivityLog {
  const logs = getLogs();
  const existing = logs.find(
    (l) => l.categoryId === categoryId && l.date === date
  );
  if (existing) return existing;

  const newLog: ActivityLog = {
    id: `${categoryId}_${date}_${Date.now()}`,
    categoryId,
    date,
    note,
  };
  saveLogs([...logs, newLog]);
  return newLog;
}

export function removeLog(categoryId: string, date: string): void {
  const logs = getLogs().filter(
    (l) => !(l.categoryId === categoryId && l.date === date)
  );
  saveLogs(logs);
}

export function getLogsForCategory(categoryId: string): ActivityLog[] {
  return getLogs().filter((l) => l.categoryId === categoryId);
}

// ── Feedback ─────────────────────────────────────────────────────────────────

export function getFeedback(): FeedbackData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEYS.feedback);
    return raw ? (JSON.parse(raw) as FeedbackData) : null;
  } catch {
    return null;
  }
}

export function saveFeedback(data: FeedbackData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.feedback, JSON.stringify(data));
}

export function getFeedbackCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = localStorage.getItem(KEYS.feedbackCount);
    return raw ? parseInt(raw, 10) : 0;
  } catch {
    return 0;
  }
}

export function incrementFeedbackCount(): void {
  if (typeof window === "undefined") return;
  const current = getFeedbackCount();
  localStorage.setItem(KEYS.feedbackCount, String(current + 1));
}
