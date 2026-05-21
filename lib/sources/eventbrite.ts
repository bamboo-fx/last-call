import type { LastCallEvent } from "../types";
import type { IngestionParams } from "./index";

// TODO: implement. Eventbrite API: https://www.eventbrite.com/platform/api
// Auth: Bearer token. Endpoint:
//   GET https://www.eventbriteapi.com/v3/events/search/
// Note: Eventbrite has deprecated public search — may require organizer-owned event listing.
export async function fetchEventbrite(_params: IngestionParams): Promise<LastCallEvent[]> {
  const token = process.env.EVENTBRITE_TOKEN;
  if (!token) return [];
  return [];
}
