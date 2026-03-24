"use client";

import { useEffect, useState } from "react";
import {
  getFeedback,
  saveFeedback,
  getFeedbackCount,
  incrementFeedbackCount,
} from "@/lib/storage";

type Step = "prompt" | "comment" | "done";

export default function FeedbackWidget() {
  const [step, setStep] = useState<Step>("prompt");
  const [comment, setComment] = useState("");
  const [count, setCount] = useState(0);
  const [helpful, setHelpful] = useState<boolean | null>(null);

  useEffect(() => {
    const existing = getFeedback();
    if (existing) {
      setStep("done");
      setHelpful(existing.helpful);
    }
    setCount(getFeedbackCount());
  }, []);

  function handleVote(isHelpful: boolean) {
    setHelpful(isHelpful);
    if (isHelpful) {
      incrementFeedbackCount();
      setCount((prev) => prev + 1);
    }
    setStep("comment");
  }

  function handleSubmit() {
    saveFeedback({ helpful, comment, timestamp: Date.now() });
    setStep("done");
  }

  function handleSkip() {
    saveFeedback({ helpful, comment: "", timestamp: Date.now() });
    setStep("done");
  }

  const socialProof = count > 0 ? `${count} ${count === 1 ? "person" : "people"} found this helpful` : null;

  return (
    <div
      style={{
        background: "#141414",
        border: "1px solid #27272a",
        borderRadius: 8,
        padding: "14px 18px",
        display: "inline-flex",
        flexDirection: "column",
        gap: 10,
        maxWidth: 340,
      }}
    >
      {step === "prompt" && (
        <>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "#a1a1aa",
              margin: 0,
            }}
          >
            Was this tool helpful?
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => handleVote(true)}
              style={{
                padding: "5px 14px",
                borderRadius: 6,
                border: "1px solid #27272a",
                background: "#0a0a0a",
                color: "#e4e4e7",
                fontFamily: "var(--font-body)",
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#22c55e";
                (e.currentTarget as HTMLElement).style.color = "#22c55e";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#27272a";
                (e.currentTarget as HTMLElement).style.color = "#e4e4e7";
              }}
            >
              👍 Yes
            </button>
            <button
              onClick={() => handleVote(false)}
              style={{
                padding: "5px 14px",
                borderRadius: 6,
                border: "1px solid #27272a",
                background: "#0a0a0a",
                color: "#e4e4e7",
                fontFamily: "var(--font-body)",
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#71717a";
                (e.currentTarget as HTMLElement).style.color = "#a1a1aa";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#27272a";
                (e.currentTarget as HTMLElement).style.color = "#e4e4e7";
              }}
            >
              👎 No
            </button>
          </div>
          {socialProof && (
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "#71717a",
                margin: 0,
              }}
            >
              {socialProof}
            </p>
          )}
        </>
      )}

      {step === "comment" && (
        <>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "#a1a1aa",
              margin: 0,
            }}
          >
            {helpful
              ? "Glad it helped! Any thoughts to share?"
              : "Sorry to hear that. What could be better?"}
          </p>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Optional..."
            rows={3}
            style={{
              background: "#0a0a0a",
              border: "1px solid #27272a",
              borderRadius: 6,
              padding: "7px 10px",
              color: "#e4e4e7",
              fontFamily: "var(--font-body)",
              fontSize: 12,
              resize: "vertical",
              outline: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          />
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={handleSubmit}
              style={{
                padding: "5px 14px",
                borderRadius: 6,
                border: "none",
                background: "#22c55e",
                color: "#0a0a0a",
                fontFamily: "var(--font-body)",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Submit
            </button>
            <button
              onClick={handleSkip}
              style={{
                padding: "5px 14px",
                borderRadius: 6,
                border: "1px solid #27272a",
                background: "transparent",
                color: "#71717a",
                fontFamily: "var(--font-body)",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              Skip
            </button>
          </div>
        </>
      )}

      {step === "done" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "#71717a",
              margin: 0,
            }}
          >
            Thanks for your feedback!
          </p>
          {socialProof && (
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "#52525b",
                margin: 0,
              }}
            >
              {socialProof}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
