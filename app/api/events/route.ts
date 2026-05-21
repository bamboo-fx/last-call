import { NextRequest, NextResponse } from "next/server";
import { filterEvents, getAllEvents } from "@/lib/events";
import type { Category, EventFilters, Location, WhenWindow } from "@/lib/types";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const filters: EventFilters = {
    cat: (sp.get("cat") as Category | "all") ?? "all",
    when: (sp.get("when") as WhenWindow) ?? "all",
    loc: (sp.get("loc") as Location) ?? "all",
    venue: sp.get("venue") ?? undefined,
    maxPrice: sp.get("maxPrice") ? Number(sp.get("maxPrice")) : undefined,
  };
  const events = filterEvents(getAllEvents(), filters);
  return NextResponse.json({ events, count: events.length });
}
