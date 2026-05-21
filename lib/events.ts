import seed from "@/data/events.seed.json";
import type { EventFilters, LastCallEvent } from "./types";

const allEvents = seed as LastCallEvent[];

export function getAllEvents(): LastCallEvent[] {
  return allEvents;
}

export function filterEvents(list: LastCallEvent[], f: EventFilters): LastCallEvent[] {
  return list.filter((e) => {
    if (f.cat && f.cat !== "all" && e.cat !== f.cat) return false;
    if (f.venue) {
      if (e.venue !== f.venue) return false;
    } else if (f.loc && f.loc !== "all" && e.loc !== f.loc) {
      return false;
    }
    if (f.when && f.when !== "all" && e.when !== f.when) return false;
    if (typeof f.maxPrice === "number" && e.price > f.maxPrice) return false;
    return true;
  });
}

export function dealPct(e: LastCallEvent): number {
  return Math.round(((e.old - e.price) / e.old) * 100);
}

export const catLabel: Record<LastCallEvent["cat"], string> = {
  concert: "Concert",
  sports: "Sports",
  theater: "Theater",
  comedy: "Comedy",
  other: "Event",
};

export const locLabel: Record<string, string> = {
  all: "All NYC",
  manhattan: "Manhattan",
  brooklyn: "Brooklyn",
  queens: "Queens",
  bronx: "Bronx",
  nj: "New Jersey",
};
