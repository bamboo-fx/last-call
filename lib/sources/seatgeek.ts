import type { LastCallEvent } from "../types";
import type { IngestionParams } from "./index";

// TODO: implement. Platform API: https://platform.seatgeek.com/
// Auth: Basic auth with client_id (and optional client_secret). Endpoint:
//   GET https://api.seatgeek.com/2/events?client_id=...
// SeatGeek exposes a `stats.lowest_price` field — use that vs `stats.average_price` to compute discount.
export async function fetchSeatGeek(_params: IngestionParams): Promise<LastCallEvent[]> {
  const id = process.env.SEATGEEK_CLIENT_ID;
  if (!id) return [];
  return [];
}
