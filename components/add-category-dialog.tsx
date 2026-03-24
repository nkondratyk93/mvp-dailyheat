"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const PRESET_COLORS = [
  { value: "#22c55e", label: "Green" },
  { value: "#eab308", label: "Yellow" },
  { value: "#ef4444", label: "Red" },
  { value: "#3b82f6", label: "Blue" },
  { value: "#a855f7", label: "Purple" },
  { value: "#ec4899", label: "Pink" },
  { value: "#f97316", label: "Orange" },
];

interface AddCategoryDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (name: string, emoji: string, color: string) => void;
}

export default function AddCategoryDialog({
  open,
  onClose,
  onSave,
}: AddCategoryDialogProps) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("");
  const [color, setColor] = useState(PRESET_COLORS[0].value);
  const backdropRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setName("");
      setEmoji("");
      setColor(PRESET_COLORS[0].value);
      setTimeout(() => nameInputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function handleSave() {
    const trimmedName = name.trim();
    const trimmedEmoji = emoji.trim();
    if (!trimmedName) return;
    onSave(trimmedName, trimmedEmoji || "📌", color);
    onClose();
  }

  function handleBackdropClick(e: React.MouseEvent) {
    if (e.target === backdropRef.current) onClose();
  }

  if (!open) return null;

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          background: "#141414",
          border: "1px solid #27272a",
          borderRadius: 10,
          padding: "24px",
          width: "100%",
          maxWidth: 400,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              fontWeight: 600,
              color: "#e4e4e7",
              margin: 0,
            }}
          >
            Add Category
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "#71717a",
              margin: "4px 0 0",
            }}
          >
            Track a new daily habit or activity.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Name */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Label htmlFor="cat-name" style={{ color: "#a1a1aa", fontSize: 12 }}>
              Name
            </Label>
            <Input
              id="cat-name"
              ref={nameInputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Coding, Workout, Reading"
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              style={{
                background: "#0a0a0a",
                borderColor: "#27272a",
                color: "#e4e4e7",
              }}
            />
          </div>

          {/* Emoji */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Label htmlFor="cat-emoji" style={{ color: "#a1a1aa", fontSize: 12 }}>
              Emoji
            </Label>
            <Input
              id="cat-emoji"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              placeholder="e.g. 💻 🏋️ 📚"
              maxLength={4}
              style={{
                background: "#0a0a0a",
                borderColor: "#27272a",
                color: "#e4e4e7",
                width: 80,
              }}
            />
          </div>

          {/* Color */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Label style={{ color: "#a1a1aa", fontSize: 12 }}>Color</Label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {PRESET_COLORS.map((c) => (
                <button
                  key={c.value}
                  title={c.label}
                  onClick={() => setColor(c.value)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: c.value,
                    border:
                      color === c.value
                        ? "2px solid #e4e4e7"
                        : "2px solid transparent",
                    outline:
                      color === c.value ? "2px solid rgba(255,255,255,0.2)" : "none",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <Button variant="ghost" onClick={onClose} style={{ color: "#71717a" }}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!name.trim()}
            style={{
              background: "#22c55e",
              color: "#0a0a0a",
              fontWeight: 600,
            }}
          >
            Save Category
          </Button>
        </div>
      </div>
    </div>
  );
}
