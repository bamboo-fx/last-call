import type { LastCallEvent } from "../types";
import { fetchTicketmaster } from "./ticketmaster";
import { fetchSeatGeek } from "./seatgeek";
import { fetchEventbrite } from "./eventbrite";

export interface IngestionParams {
  city?: string;
  lat?: number;
  lng?: number;
  radiusMiles?: number;
  startDate?: string;
  endDate?: string;
}

export async function ingestAllSources(params: IngestionParams): Promise<LastCallEvent[]> {
  const results = await Promise.allSettled([
    fetchTicketmaster(params),
    fetchSeatGeek(params),
    fetchEventbrite(params),
  ]);

  const events: LastCallEvent[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") events.push(...r.value);
  }
  return events;
}
