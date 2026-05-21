# LastCall

Discovery hub for cheap, last-minute tickets to anything happening near you. One feed. Tonight or this weekend. Already marked down.

This is the MVP scaffold ported from `lastcall.html` (kept in repo as the design reference).

## Stack

- **Next.js 15** App Router, React 19, TypeScript
- **Tailwind v4** + CSS variables ported from the prototype
- **NextAuth v5** (Credentials provider stub) for sign-in
- **localStorage** for saved events
- Seed JSON + `/api/events` filter API
- Source connector stubs: Ticketmaster, SeatGeek, Eventbrite

## Run

```bash
cp .env.example .env.local      # then generate AUTH_SECRET: openssl rand -base64 32
npm install
npm run dev                     # http://localhost:3000
```

## Layout

```
app/
  page.tsx                      Server page; loads seed events, renders AppShell
  api/events/route.ts           GET /api/events?cat=&when=&loc=&venue=&maxPrice=
  api/auth/[...nextauth]/       NextAuth handler
components/
  AppShell.tsx                  Mode switcher (Tonight / Browse), toast, saves
  SwipeFeed.tsx                 Tonight: vertical scroll-snap card feed
  BrowseFeed.tsx                Browse: filter bar + sectioned grid
  EventCard.tsx                 Grid card
  LocationSearch.tsx            Neighborhood + venue autocomplete
  Toast.tsx, icons.tsx
lib/
  types.ts                      LastCallEvent, EventFilters
  events.ts                     getAllEvents, filterEvents
  saved.ts                      useSavedEvents hook (localStorage)
  auth.ts                       NextAuth config
  sources/                      Connector stubs — fill in TODOs to wire real data
data/events.seed.json           Ported mock events
```

## Next steps

1. **Ingestion** — fill in `lib/sources/{ticketmaster,seatgeek,eventbrite}.ts`. Run on a cron, write into a real DB (Postgres + Prisma recommended), and replace `getAllEvents` with a DB query.
2. **Real geo** — replace borough filter with lat/lng + radius. Use the user's location for the swipe feed.
3. **Saved → cloud** — once auth has a real provider, move saves from `localStorage` to DB keyed by user.
4. **Affiliate links / deep links** — `Grab it` should deep-link to the source marketplace with referral params.
5. **Mobile shell** — the swipe feed is already touch-friendly; consider Capacitor or a React Native port for iOS.
