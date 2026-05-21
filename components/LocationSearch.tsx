"use client";

import { useMemo, useRef, useState } from "react";
import type { LastCallEvent, Location } from "@/lib/types";
import { Icon } from "./icons";

type LocOption =
  | { value: Location; label: string; type: "borough" | "all" }
  | { value: Location; label: string; type: "venue"; venueName: string };

interface Props {
  events: LastCallEvent[];
  currentLoc: Location;
  currentVenue: string | null;
  onPick: (picked: { loc: Location; venue: string | null; display: string }) => void;
  onClear: () => void;
}

const BOROUGHS: LocOption[] = [
  { value: "manhattan", label: "Manhattan", type: "borough" },
  { value: "brooklyn", label: "Brooklyn", type: "borough" },
  { value: "queens", label: "Queens", type: "borough" },
  { value: "bronx", label: "Bronx", type: "borough" },
  { value: "nj", label: "New Jersey", type: "borough" },
];

export default function LocationSearch({ events, currentLoc, currentVenue, onPick, onClear }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const options = useMemo<LocOption[]>(() => {
    const seen = new Set<string>();
    const venues: LocOption[] = [];
    for (const e of events) {
      if (!seen.has(e.venue)) {
        seen.add(e.venue);
        venues.push({ value: e.loc, label: e.venue, type: "venue", venueName: e.venue });
      }
    }
    return [...BOROUGHS, ...venues];
  }, [events]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const hasValue = currentLoc !== "all" || !!currentVenue;

  return (
    <div style={{ position: "relative", flexShrink: 0 }}>
      <div
        style={{
          background: "var(--surface)",
          border: `1px solid ${hasValue ? "var(--ink)" : "var(--line)"}`,
          borderRadius: 999,
          padding: "0 10px 0 12px",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          height: 32,
          minWidth: 240,
        }}
      >
        <span style={{ width: 14, height: 14, display: "inline-flex", color: hasValue ? "var(--ink)" : "var(--ink-faint)" }}>
          <Icon.Search />
        </span>
        <input
          ref={inputRef}
          value={query}
          placeholder="Search neighborhood or venue"
          autoComplete="off"
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!e.target.value && hasValue) onClear();
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              inputRef.current?.blur();
            }
            if (e.key === "Enter" && filtered[0]) {
              e.preventDefault();
              pick(filtered[0]);
            }
          }}
          style={{
            background: "transparent",
            border: "none",
            outline: "none",
            color: "var(--ink)",
            fontFamily: "inherit",
            fontSize: 13,
            fontWeight: 500,
            flex: 1,
            minWidth: 0,
            padding: 0,
          }}
        />
        {hasValue && (
          <button
            type="button"
            aria-label="Clear"
            onMouseDown={(e) => {
              e.preventDefault();
              setQuery("");
              onClear();
              inputRef.current?.focus();
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--ink-faint)",
              cursor: "pointer",
              padding: 4,
              borderRadius: "50%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ width: 12, height: 12, display: "inline-flex" }}>
              <Icon.X />
            </span>
          </button>
        )}
      </div>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            zIndex: 100,
            background: "var(--surface)",
            border: "1px solid var(--line-strong)",
            borderRadius: 16,
            boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
            width: 280,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ maxHeight: 260, overflowY: "auto", padding: 6 }}>
            {filtered.length === 0 ? (
              <div style={{ padding: "20px 12px", textAlign: "center", color: "var(--ink-faint)", fontSize: 13 }}>
                No matches for &quot;{query}&quot;
              </div>
            ) : (
              filtered.map((o, i) => {
                const isActive =
                  (o.type === "venue" && currentVenue === o.venueName) ||
                  (o.type !== "venue" && currentLoc === o.value && !currentVenue);
                return (
                  <div
                    key={`${o.value}-${o.label}-${i}`}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      pick(o);
                    }}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 8,
                      fontSize: 14,
                      color: "var(--ink)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      background: isActive ? "var(--bg-soft)" : "transparent",
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        background: isActive ? "var(--accent)" : "var(--bg-soft)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isActive ? "var(--bg)" : "var(--ink-muted)",
                        flexShrink: 0,
                      }}
                    >
                      <span style={{ width: 14, height: 14, display: "inline-flex" }}>
                        {o.type === "venue" ? <Icon.Pin /> : <Icon.Building />}
                      </span>
                    </span>
                    <span style={{ fontWeight: 500, flex: 1 }}>{o.label}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );

  function pick(o: LocOption) {
    const isVenue = o.type === "venue";
    onPick({
      loc: o.value,
      venue: isVenue ? o.venueName : null,
      display: o.label,
    });
    setQuery(o.label);
    setOpen(false);
    inputRef.current?.blur();
  }
}
