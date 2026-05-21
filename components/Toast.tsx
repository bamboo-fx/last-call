"use client";

import { Icon } from "./icons";

export default function Toast({ message, show }: { message: string; show: boolean }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 80,
        left: "50%",
        transform: "translateX(-50%)",
        background: "var(--accent)",
        color: "var(--bg)",
        padding: "12px 20px",
        borderRadius: 999,
        fontWeight: 700,
        fontSize: 14,
        zIndex: 200,
        boxShadow: "0 20px 50px rgba(132,204,22,0.4)",
        display: "flex",
        alignItems: "center",
        gap: 8,
        opacity: show ? 1 : 0,
        pointerEvents: "none",
        transition: "all 0.3s ease",
        animation: show ? "bounceIn 0.5s ease" : undefined,
      }}
    >
      <span style={{ width: 16, height: 16, display: "inline-flex" }}>
        <Icon.Check />
      </span>
      <span>{message}</span>
    </div>
  );
}
