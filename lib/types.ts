export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface ActivityLog {
  id: string;
  categoryId: string;
  date: string; // YYYY-MM-DD
  note?: string;
}

export interface FeedbackData {
  helpful: boolean | null;
  comment: string;
  timestamp: number;
}
