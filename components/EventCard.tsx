"use client";

import type { LastCallEvent } from "@/lib/types";
import { catLabel } from "@/lib/events";
import { Icon } from "./icons";

interface Props {
  event: LastCallEvent;
  saved: boolean;
  onSave: () => void;
}

export default function EventCard({ event: e, saved, onSave }: Props) {
  return (
    <article
      style={{
        background: "var(--surface)",
        border: "1px solid var(--line)",
        borderRadius: 16,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.2s ease",
        cursor: "pointer",
        position: "relative",
      }}
    >
      <div
        className={`cv-${e.cv} cv-overlay`}
        style={{
          height: 120,
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: 10,
        }}
      >
        <span
          style={{
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(10px)",
            color: "#fff",
            fontSize: 10,
            fontWeight: 600,
            padding: "3px 8px",
            borderRadius: 999,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            zIndex: 1,
          }}
        >
          {catLabel[e.cat]}
        </span>
      </div>

      <div style={{ padding: "12px 14px 14px", display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3, letterSpacing: "-0.01em", margin: 0 }}>
          {e.title}
        </h3>
        <div style={{ color: "var(--ink-muted)", fontSize: 12, display: "flex", flexDirection: "column", gap: 2 }}>
          <span>{e.venue}</span>
          <span>{e.date}</span>
        </div>
        {e.urgent && (
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--hot)", display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
            <span style={{ width: 5, height: 5, background: "var(--hot)", borderRadius: "50%", animation: "pulse 1.2s ease-in-out infinite" }} />
            Only {e.left} left
          </div>
        )}
        <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid var(--line)", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, fontFeatureSettings: "'tnum'" }}>
              <span style={{ fontSize: 15, fontWeight: 700, verticalAlign: "top", marginRight: 1, opacity: 0.7 }}>$</span>
              {e.price}
            </span>
            <span style={{ fontSize: 12, color: "var(--ink-faint)", textDecoration: "line-through", marginLeft: 6 }}>
              ${e.old}
            </span>
          </div>
          <button
            onClick={(ev) => {
              ev.stopPropagation();
              onSave();
            }}
            aria-label="Save"
            style={{
              background: saved ? "var(--accent)" : "transparent",
              color: saved ? "var(--bg)" : "var(--ink-muted)",
              border: `1px solid ${saved ? "var(--accent)" : "var(--line)"}`,
              width: 32,
              height: 32,
              padding: 0,
              borderRadius: "50%",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ width: 16, height: 16, display: "inline-flex" }}>
              <Icon.Heart />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
