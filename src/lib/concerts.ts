import type { Concert, EventType, MusicGenre } from "./types";
import { createClient } from "./supabase/server";

const GENRES: MusicGenre[] = ["country", "rap", "rock", "other"];

export function normalizeConcert(row: Concert): Concert {
  const event_type: EventType =
    row.event_type === "festival" ? "festival" : "not_festival";
  const genre: MusicGenre = GENRES.includes(row.genre as MusicGenre)
    ? (row.genre as MusicGenre)
    : "other";

  return { ...row, event_type, genre };
}

export async function getUserConcerts(): Promise<Concert[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("concerts")
    .select("*")
    .order("concert_date", { ascending: false });

  if (error) {
    console.error("Failed to load concerts:", error.message);
    return [];
  }

  return (data ?? []).map((row) => normalizeConcert(row as Concert));
}
