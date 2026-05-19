export const EVENT_TYPE_OPTIONS = [
  { value: "not_festival", label: "Not a Festival" },
  { value: "festival", label: "Festival" },
] as const;

export const GENRE_OPTIONS = [
  { value: "country", label: "Country" },
  { value: "rap", label: "Rap" },
  { value: "rock", label: "Rock" },
  { value: "other", label: "Other" },
] as const;

export type EventType = (typeof EVENT_TYPE_OPTIONS)[number]["value"];
export type MusicGenre = (typeof GENRE_OPTIONS)[number]["value"];

export type Concert = {
  id: string;
  user_id: string;
  concert_name: string;
  artist: string;
  venue: string;
  city: string;
  state: string;
  concert_date: string;
  event_type: EventType;
  genre: MusicGenre;
  distance_from_home: number;
  hours_at_event: number;
  ticket_cost: number;
  ticket_fees: number;
  parking_cost: number;
  food_drink_cost: number;
  merchandise_cost: number;
  lodging_cost: number;
  travel_cost: number;
  other_cost: number;
  fun_rating: number;
  notes: string | null;
  created_at: string;
};

export function eventTypeLabel(
  eventType: EventType | string | null | undefined,
): string {
  return (
    EVENT_TYPE_OPTIONS.find((o) => o.value === eventType)?.label ??
    EVENT_TYPE_OPTIONS[0].label
  );
}

export function genreLabel(genre: MusicGenre | string | null | undefined): string {
  return (
    GENRE_OPTIONS.find((o) => o.value === genre)?.label ??
    GENRE_OPTIONS[3].label
  );
}

export type ConcertInsert = Omit<Concert, "id" | "created_at">;

export const COST_FIELDS = [
  { key: "ticket_cost" as const, label: "Ticket cost" },
  { key: "ticket_fees" as const, label: "Ticket fees" },
  { key: "parking_cost" as const, label: "Parking" },
  { key: "food_drink_cost" as const, label: "Food & drink" },
  { key: "merchandise_cost" as const, label: "Merchandise" },
  { key: "lodging_cost" as const, label: "Hotel / lodging" },
  { key: "travel_cost" as const, label: "Travel / gas" },
  { key: "other_cost" as const, label: "Other" },
];

export const THEME_OPTIONS = [
  "light",
  "dark",
  "cupcake",
  "synthwave",
  "forest",
] as const;

export type ThemeName = (typeof THEME_OPTIONS)[number];
