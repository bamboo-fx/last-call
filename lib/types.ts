export type Category = "concert" | "sports" | "comedy" | "theater" | "other";
export type WhenWindow = "tonight" | "weekend" | "week" | "all";
export type Location = "all" | "manhattan" | "brooklyn" | "queens" | "bronx" | "nj";

export interface LastCallEvent {
  id: number;
  title: string;
  cat: Category;
  venue: string;
  date: string;
  when: Exclude<WhenWindow, "all">;
  loc: Exclude<Location, "all">;
  price: number;
  old: number;
  cv: number;
  viewers: number;
  left: number;
  trending?: boolean;
  urgent?: boolean;
  gem?: boolean;
}

export interface EventFilters {
  cat?: Category | "all";
  when?: WhenWindow;
  loc?: Location;
  venue?: string;
  maxPrice?: number;
}
