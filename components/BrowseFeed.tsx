"use client";

import { useMemo, useState } from "react";
import type { Category, EventFilters, LastCallEvent, Location, WhenWindow } from "@/lib/types";
import { filterEvents, locLabel } from "@/lib/events";
import EventCard from "./EventCard";
import LocationSearch from "./LocationSearch";

interface Props {
  events: LastCallEvent[];
  savedIds: Set<number>;
  onSave: (e: LastCallEvent) => void;
}

const CATEGORIES: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "concert", label: "🎵 Concerts" },
  { value: "sports", label: "🏀 Sports" },
  { value: "comedy", label: "🎤 Comedy" },
  { value: "theater", label: "🎭 Theater" },
  { value: "other", label: "✨ Other" },
];

const MAIN_TITLE: Record<WhenWindow, string> = {
  tonight: "Tonight",
  weekend: "This weekend",
  week: "This week",
  all: "Anytime",
};

export default function BrowseFeed({ events, savedIds, onSave }: Props) {
  const [cat, setCat] = useState<Category | "all">("all");
  const [when, setWhen] = useState<WhenWindow>("weekend");
  const [maxPrice, setMaxPrice] = useState(50);
  const [loc, setLoc] = useState<Location>("all");
  const [venueFilter, setVenueFilter] = useState<string | null>(null);
  const [locDisplay, setLocDisplay] = useState<string>("All NYC");

  const filters: EventFilters = { cat, when, loc, venue: venueFilter ?? undefined, maxPrice };

  const forYou = useMemo(
    () => filterEvents(events.filter((e) => e.trending || e.urgent).slice(0, 4), filters),
    [events, cat, when, loc, venueFilter, maxPrice]
  );
  const tonight = useMemo(
    () => filterEvents(events.filter((e) => e.when === "tonight" && e.price < 20), filters),
    [events, cat, when, loc, venueFilter, maxPrice]
  );
  const whenList = useMemo(() => {
    const list = events.filter((e) => when === "all" || e.when === when);
    return filterEvents(list, filters);
  }, [events, when, cat, loc, venueFilter, maxPrice]);
  const gems = useMemo(
    () => filterEvents(events.filter((e) => e.gem), filters),
    [events, cat, loc, venueFilter, maxPrice]
  );

  return (
    <main style={{ padding: "76px 16px 60px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 8 }}>
          What&apos;s{" "}
          <span
            style={{
              background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            happening
          </span>{" "}
          tonight
        </h1>
        <p style={{ color: "var(--ink-muted)", fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 7,
              height: 7,
              background: "var(--accent)",
              borderRadius: "50%",
              boxShadow: "0 0 12px var(--accent)",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          />
          <strong style={{ color: "var(--ink)", fontWeight: 600 }}>47 new drops</strong> in the last hour
          <span style={{ color: "var(--ink-faint)", margin: "0 6px" }}>·</span>
          <span style={{ color: "var(--ink)", fontWeight: 600 }}>{locDisplay}</span>
        </p>
      </div>

      <div
        style={{
          position: "sticky",
          top: 0,
          background: "rgba(10,10,10,0.92)",
          backdropFilter: "blur(20px)",
          zIndex: 30,
          padding: "12px 16px",
          margin: "0 -16px 24px",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="scrollbar-hide" style={{ display: "flex", gap: 8, overflowX: "auto" }}>
          <LocationSearch
            events={events}
            currentLoc={loc}
            currentVenue={venueFilter}
            onPick={(picked) => {
              setLoc(picked.loc);
              setVenueFilter(picked.venue);
              setLocDisplay(picked.display);
            }}
            onClear={() => {
              setLoc("all");
              setVenueFilter(null);
              setLocDisplay("All NYC");
            }}
          />

          <select
            value={when}
            onChange={(e) => setWhen(e.target.value as WhenWindow)}
            style={pillSelectStyle}
          >
            <option value="tonight">Tonight</option>
            <option value="weekend">This weekend</option>
            <option value="week">This week</option>
            <option value="all">Anytime</option>
          </select>

          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            style={pillSelectStyle}
          >
            <option value={25}>Under $25</option>
            <option value={50}>Under $50</option>
            <option value={100}>Under $100</option>
            <option value={999}>Any price</option>
          </select>

          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCat(c.value)}
              style={{
                background: cat === c.value ? "var(--ink)" : "var(--surface)",
                color: cat === c.value ? "var(--bg)" : "var(--ink)",
                border: `1px solid ${cat === c.value ? "var(--ink)" : "var(--line)"}`,
                padding: "7px 14px",
                borderRadius: 999,
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: 500,
                whiteSpace: "nowrap",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <Section title="Picked for you" badge="For you" items={forYou} savedIds={savedIds} onSave={onSave} />
      <Section title="Tonight, under $20" items={tonight} savedIds={savedIds} onSave={onSave} />
      <Section title={MAIN_TITLE[when]} items={whenList} savedIds={savedIds} onSave={onSave} />
      <Section title="💎 Off the beaten path" items={gems} savedIds={savedIds} onSave={onSave} />
    </main>
  );
}

const pillSelectStyle: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  color: "var(--ink)",
  padding: "7px 28px 7px 14px",
  borderRadius: 999,
  fontFamily: "inherit",
  fontSize: 13,
  fontWeight: 500,
  whiteSpace: "nowrap",
  cursor: "pointer",
  flexShrink: 0,
  appearance: "none",
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23a1a1aa' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 12px center",
  backgroundSize: 9,
};

function Section({
  title,
  badge,
  items,
  savedIds,
  onSave,
}: {
  title: string;
  badge?: string;
  items: LastCallEvent[];
  savedIds: Set<number>;
  onSave: (e: LastCallEvent) => void;
}) {
  return (
    <section style={{ marginBottom: 36 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
        <h2 style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: 6 }}>
          {title}
          {badge && (
            <span
              style={{
                background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
                color: "var(--bg)",
                fontSize: 10,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 6,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {badge}
            </span>
          )}
        </h2>
        <a href="#" style={{ color: "var(--ink-muted)", fontSize: 13, fontWeight: 500, textDecoration: "none" }}>
          See all →
        </a>
      </div>
      {items.length === 0 ? (
        <div style={{ color: "var(--ink-muted)", padding: 20, textAlign: "center", fontSize: 14 }}>
          Nothing matches your filters yet.
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
          {items.map((e) => (
            <EventCard key={e.id} event={e} saved={savedIds.has(e.id)} onSave={() => onSave(e)} />
          ))}
        </div>
      )}
    </section>
  );
}
