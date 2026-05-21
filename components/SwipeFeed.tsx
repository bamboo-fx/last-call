"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LastCallEvent } from "@/lib/types";
import { catLabel } from "@/lib/events";
import { Icon } from "./icons";

interface Props {
  events: LastCallEvent[];
  savedIds: Set<number>;
  onSave: (e: LastCallEvent) => void;
}

export default function SwipeFeed({ events, savedIds, onSave }: Props) {
  const feedRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const tonightEvents = useMemo(
    () =>
      events
        .filter((e) => e.when === "tonight" || e.urgent)
        .sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0))
        .slice(0, 8),
    [events]
  );

  useEffect(() => {
    const root = feedRef.current;
    if (!root) return;
    const cards = root.querySelectorAll<HTMLElement>("[data-card]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio > 0.6) {
            cards.forEach((c) => c.classList.remove("in-view"));
            entry.target.classList.add("in-view");
            const idx = Number((entry.target as HTMLElement).dataset.idx);
            setActiveIdx(idx);
          }
        });
      },
      { root, threshold: [0.6] }
    );
    cards.forEach((c) => observer.observe(c));
    if (cards[0]) cards[0].classList.add("in-view");
    return () => observer.disconnect();
  }, [tonightEvents]);

  if (tonightEvents.length === 0) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          textAlign: "center",
          color: "var(--ink-muted)",
        }}
      >
        <div>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📍</div>
          <div style={{ color: "var(--ink)", fontSize: 18, fontWeight: 600, marginBottom: 6 }}>
            No drops in this area tonight
          </div>
          <div style={{ fontSize: 14 }}>Try a different location or check back later.</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        ref={feedRef}
        className="scrollbar-hide"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflowY: "scroll",
          overflowX: "hidden",
          scrollSnapType: "y mandatory",
          overscrollBehavior: "contain",
        }}
      >
        {tonightEvents.map((e, i) => (
          <SwipeCard
            key={e.id}
            event={e}
            idx={i}
            saved={savedIds.has(e.id)}
            onSave={() => onSave(e)}
          />
        ))}
      </div>

      <div
        style={{
          position: "fixed",
          right: 12,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          pointerEvents: "none",
        }}
      >
        {tonightEvents.map((_, i) => (
          <div
            key={i}
            style={{
              width: 4,
              height: i === activeIdx ? 20 : 4,
              background: i === activeIdx ? "var(--accent)" : "rgba(255,255,255,0.25)",
              borderRadius: i === activeIdx ? 4 : 999,
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </>
  );
}

function SwipeCard({
  event: e,
  idx,
  saved,
  onSave,
}: {
  event: LastCallEvent;
  idx: number;
  saved: boolean;
  onSave: () => void;
}) {
  return (
    <div
      data-card
      data-idx={idx}
      style={{
        width: "100%",
        height: "100vh",
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "76px 16px 32px",
        position: "relative",
      }}
    >
      <div
        className="swipe-card-inner"
        style={{
          width: "100%",
          maxWidth: 440,
          height: "100%",
          borderRadius: 28,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        }}
      >
        <button
          onClick={(ev) => {
            ev.stopPropagation();
            onSave();
          }}
          aria-label="Save"
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 44,
            height: 44,
            background: saved ? "var(--accent)" : "rgba(0,0,0,0.4)",
            backdropFilter: "blur(10px)",
            border: `1px solid ${saved ? "var(--accent)" : "rgba(255,255,255,0.15)"}`,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: saved ? "var(--bg)" : "#fff",
            zIndex: 3,
          }}
        >
          <span style={{ width: 20, height: 20, display: "inline-flex" }}>
            <Icon.Heart />
          </span>
        </button>

        <div className={`cv-${e.cv} cv-overlay`} style={{
          flex: 1,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 20,
          overflow: "hidden",
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start", position: "relative", zIndex: 2 }}>
            <span style={badgeStyle}>{catLabel[e.cat]}</span>
            {e.urgent && (
              <span style={{ ...badgeStyle, background: "var(--hot)", animation: "shake 3s ease-in-out infinite", display: "inline-flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 6, height: 6, background: "#fff", borderRadius: "50%", animation: "pulse 1s ease-in-out infinite" }} />
                Selling fast
              </span>
            )}
          </div>

          <div style={{ position: "relative", zIndex: 2 }}>
            <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 500, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 13, height: 13, display: "inline-flex" }}><Icon.Clock /></span>
              {e.date}
            </div>
            <div style={{ color: "#fff", fontSize: 30, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.05, marginBottom: 8, textShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
              {e.title}
            </div>
            <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 15, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 14, height: 14, display: "inline-flex" }}><Icon.Pin /></span>
              {e.venue}
            </div>
          </div>
        </div>

        {e.urgent && (
          <div style={{
            background: "rgba(239,68,68,0.15)",
            borderTop: "1px solid rgba(239,68,68,0.3)",
            borderBottom: "1px solid rgba(239,68,68,0.3)",
            color: "#fca5a5",
            padding: "8px 20px",
            fontSize: 12,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 6, height: 6, background: "var(--hot)", borderRadius: "50%", animation: "pulse 1s ease-in-out infinite" }} />
              Only {e.left} left at this price
            </span>
            <Countdown seedId={e.id} />
          </div>
        )}

        <div style={{ background: "var(--surface)", padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 0.9, fontFeatureSettings: "'tnum'" }}>
              <span style={{ fontSize: 28, fontWeight: 700, verticalAlign: "top", marginRight: 1, opacity: 0.7 }}>$</span>
              {e.price}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 2 }}>
              <span style={{ fontSize: 14, color: "var(--ink-faint)", textDecoration: "line-through" }}>${e.old}</span>
              <span style={{ fontSize: 13, color: "var(--accent)", fontWeight: 600 }}>save ${e.old - e.price}</span>
            </div>
          </div>
          <button style={{
            background: "var(--accent)",
            color: "var(--bg)",
            border: "none",
            padding: "14px 22px",
            borderRadius: 14,
            fontFamily: "inherit",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
          }}>
            Grab it →
          </button>
        </div>
      </div>
    </div>
  );
}

const badgeStyle: React.CSSProperties = {
  background: "rgba(0,0,0,0.6)",
  backdropFilter: "blur(10px)",
  color: "#fff",
  fontSize: 11,
  fontWeight: 600,
  padding: "5px 10px",
  borderRadius: 999,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
};

function Countdown({ seedId }: { seedId: number }) {
  const [secs, setSecs] = useState(() => 4 * 3600 + 32 * 60 + 15 + (seedId % 60));
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => (s <= 1 ? 3 * 3600 : s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = String(Math.floor(secs / 3600)).padStart(2, "0");
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return (
    <span style={{ color: "#fff", fontFeatureSettings: "'tnum'", background: "var(--hot)", padding: "3px 8px", borderRadius: 6, fontWeight: 700 }}>
      {h}:{m}:{s}
    </span>
  );
}
