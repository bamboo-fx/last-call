import { getAllEvents } from "@/lib/events";
import AppShell from "@/components/AppShell";

export default function Home() {
  const events = getAllEvents();
  return <AppShell events={events} />;
}
