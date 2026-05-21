import type { LastCallEvent } from "../types";
import type { IngestionParams } from "./index";

// TODO: implement. Discovery API: https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/
// Auth: API key as `apikey` query param. Endpoint:
//   GET https://app.ticketmaster.com/discovery/v2/events.json
// Return events that already have a markdown vs. listed face value, mapped into LastCallEvent shape.
export async function fetchTicketmaster(_params: IngestionParams): Promise<LastCallEvent[]> {
  const key = process.env.TICKETMASTER_API_KEY;
  if (!key) return [];
  return [];
}
