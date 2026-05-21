"use client";

import { useState } from "react";
import type { LastCallEvent } from "@/lib/types";
import { useSavedEvents } from "@/lib/saved";
import SwipeFeed from "./SwipeFeed";
import BrowseFeed from "./BrowseFeed";
import Toast from "./Toast";
import { Icon } from "./icons";

type Mode = "swipe" | "feed";

export default function AppShell({ events }: { events: LastCallEvent[] }) {
  const [mode, setMode] = useState<Mode>("swipe");
  const [toast, setToast] = useState<{ msg: string; show: boolean }>({ msg: "", show: false });
  const { saved, save } = useSavedEvents();

  const handleSave = (e: LastCallEvent) => {
    if (saved.has(e.id)) return;
    const dollars = e.old - e.price;
    save(e.id, dollars);
    setToast({ msg: `Saved · $${dollars} potential`, show: true });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 1800);
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 99,
          display: "flex",
          gap: 8,
        }}
      >
        <IconButton title="Notifications" notif>
          <Icon.Bell />
        </IconButton>
        <IconButton title="Menu">
          <Icon.Menu />
        </IconButton>
      </div>

      <div
        style={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          background: "rgba(20,20,20,0.85)",
          backdropFilter: "blur(20px)",
          border: "1px solid var(--line-strong)",
          borderRadius: 999,
          padding: 4,
          display: "flex",
          gap: 2,
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        }}
      >
        <ModeBtn active={mode === "swipe"} onClick={() => setMode("swipe")}>
          <span
            style={{
              width: 6,
              height: 6,
              background: "var(--hot)",
              borderRadius: "50%",
              animation: "pulse 1.4s ease-in-out infinite",
              display: "inline-block",
              marginRight: 5,
            }}
          />
          Tonight
        </ModeBtn>
        <ModeBtn active={mode === "feed"} onClick={() => setMode("feed")}>
          Browse
        </ModeBtn>
      </div>

      <Toast message={toast.msg} show={toast.show} />

      {mode === "swipe" ? (
        <SwipeFeed events={events} savedIds={saved} onSave={handleSave} />
      ) : (
        <BrowseFeed events={events} savedIds={saved} onSave={handleSave} />
      )}
    </>
  );
}

function ModeBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? "var(--ink)" : "transparent",
        color: active ? "var(--bg)" : "var(--ink-muted)",
        border: "none",
        padding: "8px 18px",
        borderRadius: 999,
        fontFamily: "inherit",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
      }}
    >
      {children}
    </button>
  );
}

function IconButton({
  title,
  notif,
  children,
}: {
  title: string;
  notif?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      title={title}
      style={{
        width: 38,
        height: 38,
        background: "rgba(20,20,20,0.85)",
        backdropFilter: "blur(20px)",
        border: "1px solid var(--line-strong)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "var(--ink)",
        position: "relative",
      }}
    >
      <span style={{ width: 18, height: 18, display: "inline-flex" }}>{children}</span>
      {notif && (
        <span
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            width: 8,
            height: 8,
            background: "var(--hot)",
            borderRadius: "50%",
            border: "2px solid var(--bg)",
          }}
        />
      )}
    </div>
  );
}
