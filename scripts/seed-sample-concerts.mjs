/**
 * Inserts sample concerts for a Supabase user (dev/demo).
 *
 * Usage:
 *   node scripts/seed-sample-concerts.mjs your@email.com
 *
 * Requires in .env.local (or environment):
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY  (Dashboard → Settings → API Keys → service_role)
 *
 * Never commit or expose the service role key.
 */

import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync } from "fs";
import { join } from "path";

function loadEnvLocal() {
  const path = join(process.cwd(), ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = process.argv[2];

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local",
  );
  process.exit(1);
}

if (!email) {
  console.error("Usage: node scripts/seed-sample-concerts.mjs your@email.com");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const SAMPLE_CONCERTS = [
  {
    concert_name: "Eras Tour Night 1",
    artist: "Taylor Swift",
    venue: "Caesars Superdome",
    city: "New Orleans",
    state: "LA",
    concert_date: "2025-04-12",
    distance_from_home: 320,
    hours_at_event: 4.5,
    ticket_cost: 285,
    ticket_fees: 42.5,
    parking_cost: 35,
    food_drink_cost: 48,
    merchandise_cost: 75,
    lodging_cost: 189,
    travel_cost: 95,
    other_cost: 12,
    fun_rating: 10,
    notes: "Floor seats — worth every penny",
  },
  {
    concert_name: "Neon Garden Sessions",
    artist: "Fred Again..",
    venue: "Brooklyn Mirage",
    city: "Brooklyn",
    state: "NY",
    concert_date: "2025-06-14",
    distance_from_home: 890,
    hours_at_event: 5,
    ticket_cost: 95,
    ticket_fees: 18,
    parking_cost: 0,
    food_drink_cost: 62,
    merchandise_cost: 40,
    lodging_cost: 210,
    travel_cost: 180,
    other_cost: 25,
    fun_rating: 9,
    notes: "Flew in for the weekend",
  },
  {
    concert_name: "Bonnaroo Friday",
    artist: "Various Artists",
    venue: "Great Stage Park",
    city: "Manchester",
    state: "TN",
    concert_date: "2025-06-20",
    distance_from_home: 45,
    hours_at_event: 10,
    ticket_cost: 349,
    ticket_fees: 28,
    parking_cost: 0,
    food_drink_cost: 85,
    merchandise_cost: 55,
    lodging_cost: 0,
    travel_cost: 40,
    other_cost: 30,
    fun_rating: 8,
    notes: "Camping pass included in ticket bundle",
  },
  {
    concert_name: "Summer Jam Fest",
    artist: "Lizzo",
    venue: "Red Rocks Amphitheatre",
    city: "Morrison",
    state: "CO",
    concert_date: "2025-07-19",
    distance_from_home: 1100,
    hours_at_event: 6,
    ticket_cost: 125,
    ticket_fees: 22,
    parking_cost: 28,
    food_drink_cost: 54,
    merchandise_cost: 90,
    lodging_cost: 165,
    travel_cost: 320,
    other_cost: 18,
    fun_rating: 9,
    notes: "Mountain views were incredible",
  },
  {
    concert_name: "Indie Night at The Lyric",
    artist: "Big Thief",
    venue: "The Lyric",
    city: "Oxford",
    state: "MS",
    concert_date: "2025-02-08",
    distance_from_home: 12,
    hours_at_event: 2.5,
    ticket_cost: 35,
    ticket_fees: 8.5,
    parking_cost: 8,
    food_drink_cost: 22,
    merchandise_cost: 28,
    lodging_cost: 0,
    travel_cost: 0,
    other_cost: 0,
    fun_rating: 8,
    notes: "Small venue, great vibe",
  },
  {
    concert_name: "Jazz & Blues Evening",
    artist: "Norah Jones",
    venue: "Thalia Mara Hall",
    city: "Jackson",
    state: "MS",
    concert_date: "2025-03-15",
    distance_from_home: 65,
    hours_at_event: 3,
    ticket_cost: 72,
    ticket_fees: 12,
    parking_cost: 15,
    food_drink_cost: 38,
    merchandise_cost: 0,
    lodging_cost: 0,
    travel_cost: 28,
    other_cost: 0,
    fun_rating: 7,
    notes: "Classy night out",
  },
  {
    concert_name: "Southern Soul Showcase",
    artist: "Cody Johnson",
    venue: "Landers Center",
    city: "Southaven",
    state: "MS",
    concert_date: "2025-03-28",
    distance_from_home: 78,
    hours_at_event: 3.5,
    ticket_cost: 58,
    ticket_fees: 14,
    parking_cost: 18,
    food_drink_cost: 45,
    merchandise_cost: 35,
    lodging_cost: 0,
    travel_cost: 22,
    other_cost: 0,
    fun_rating: 8,
    notes: "Met friends in the pit",
  },
  {
    concert_name: "New Year Arena Bash",
    artist: "Post Malone",
    venue: "FedExForum",
    city: "Memphis",
    state: "TN",
    concert_date: "2025-01-04",
    distance_from_home: 55,
    hours_at_event: 4,
    ticket_cost: 110,
    ticket_fees: 19.5,
    parking_cost: 22,
    food_drink_cost: 52,
    merchandise_cost: 48,
    lodging_cost: 0,
    travel_cost: 18,
    other_cost: 0,
    fun_rating: 7,
    notes: "Crowded but fun",
  },
  {
    concert_name: "Hip-Hop Live",
    artist: "Kendrick Lamar",
    venue: "State Farm Arena",
    city: "Atlanta",
    state: "GA",
    concert_date: "2025-08-09",
    distance_from_home: 340,
    hours_at_event: 4,
    ticket_cost: 155,
    ticket_fees: 24,
    parking_cost: 30,
    food_drink_cost: 40,
    merchandise_cost: 65,
    lodging_cost: 0,
    travel_cost: 55,
    other_cost: 10,
    fun_rating: 10,
    notes: "Best show of the year",
  },
  {
    concert_name: "Punk in the Pit",
    artist: "Turnstile",
    venue: "The Masquerade",
    city: "Atlanta",
    state: "GA",
    concert_date: "2025-11-22",
    distance_from_home: 280,
    hours_at_event: 3,
    ticket_cost: 42,
    ticket_fees: 10,
    parking_cost: 0,
    food_drink_cost: 18,
    merchandise_cost: 25,
    lodging_cost: 0,
    travel_cost: 35,
    other_cost: 0,
    fun_rating: 9,
    notes: "Mosh pit energy",
  },
  {
    concert_name: "Holiday Lights Concert",
    artist: "Trans-Siberian Orchestra",
    venue: "Landers Center",
    city: "Southaven",
    state: "MS",
    concert_date: "2025-12-13",
    distance_from_home: 42,
    hours_at_event: 3.5,
    ticket_cost: 68,
    ticket_fees: 11,
    parking_cost: 14,
    food_drink_cost: 32,
    merchandise_cost: 22,
    lodging_cost: 0,
    travel_cost: 0,
    other_cost: 0,
    fun_rating: 6,
    notes: "Family outing",
  },
  {
    concert_name: "Classic Rock Reunion",
    artist: "Fleetwood Mac",
    venue: "Bridgestone Arena",
    city: "Nashville",
    state: "TN",
    concert_date: "2024-09-21",
    distance_from_home: 210,
    hours_at_event: 4,
    ticket_cost: 98,
    ticket_fees: 16,
    parking_cost: 25,
    food_drink_cost: 44,
    merchandise_cost: 55,
    lodging_cost: 0,
    travel_cost: 48,
    other_cost: 0,
    fun_rating: 8,
    notes: "Nostalgia trip",
  },
  {
    concert_name: "Fall Country Night",
    artist: "Luke Combs",
    venue: "Vaught-Hemingway Stadium",
    city: "Oxford",
    state: "MS",
    concert_date: "2024-10-05",
    distance_from_home: 8,
    hours_at_event: 4.5,
    ticket_cost: 88,
    ticket_fees: 15,
    parking_cost: 12,
    food_drink_cost: 36,
    merchandise_cost: 42,
    lodging_cost: 0,
    travel_cost: 0,
    other_cost: 0,
    fun_rating: 7,
    notes: "Home game weekend show",
  },
  {
    concert_name: "Memorial Day Weekend Show",
    artist: "The Killers",
    venue: "Orpheum Theatre",
    city: "Memphis",
    state: "TN",
    concert_date: "2024-05-25",
    distance_from_home: 48,
    hours_at_event: 3.5,
    ticket_cost: 76,
    ticket_fees: 13.5,
    parking_cost: 10,
    food_drink_cost: 28,
    merchandise_cost: 30,
    lodging_cost: 0,
    travel_cost: 15,
    other_cost: 0,
    fun_rating: 8,
    notes: "Downtown Memphis night",
  },
];

const { data: users, error: listError } = await supabase.auth.admin.listUsers();

if (listError) {
  console.error("Could not list users:", listError.message);
  process.exit(1);
}

const user = users.users.find(
  (u) => u.email?.toLowerCase() === email.toLowerCase(),
);

if (!user) {
  console.error(`No user found with email: ${email}`);
  process.exit(1);
}

function enrichSample(concert) {
  const festivals = new Set(["Bonnaroo Friday", "Summer Jam Fest"]);
  const country = new Set([
    "Southern Soul Showcase",
    "Fall Country Night",
    "Eras Tour Night 1",
    "Summer Jam Fest",
    "Bonnaroo Friday",
  ]);
  const rap = new Set(["Hip-Hop Live", "New Year Arena Bash"]);
  const rock = new Set([
    "Punk in the Pit",
    "Classic Rock Reunion",
    "Holiday Lights Concert",
    "Memorial Day Weekend Show",
    "Indie Night at The Lyric",
  ]);

  let genre = "other";
  if (country.has(concert.concert_name)) genre = "country";
  else if (rap.has(concert.concert_name)) genre = "rap";
  else if (rock.has(concert.concert_name)) genre = "rock";

  return {
    ...concert,
    user_id: user.id,
    event_type: festivals.has(concert.concert_name) ? "festival" : "not_festival",
    genre,
  };
}

const rows = SAMPLE_CONCERTS.map(enrichSample);

const { error: insertError } = await supabase.from("concerts").insert(rows);

if (insertError) {
  console.error("Insert failed:", insertError.message);
  process.exit(1);
}

console.log(`Inserted ${rows.length} sample concerts for ${email}`);
