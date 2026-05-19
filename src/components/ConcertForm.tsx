"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { FormField } from "./FormField";
import { COST_FIELDS, EVENT_TYPE_OPTIONS, GENRE_OPTIONS } from "@/lib/types";
import { friendlyDbError } from "@/lib/errors";
import { formatMoney, funRatingLabel } from "@/lib/metrics";
import { toast } from "sonner";
import { AnimatedSection } from "./ConcertFormSections";
import { FeedbackAlert } from "./FeedbackAlert";

type FormState = {
  concert_name: string;
  artist: string;
  venue: string;
  city: string;
  state: string;
  concert_date: string;
  event_type: (typeof EVENT_TYPE_OPTIONS)[number]["value"];
  genre: (typeof GENRE_OPTIONS)[number]["value"];
  distance_from_home: string;
  hours_at_event: string;
  ticket_cost: string;
  ticket_fees: string;
  parking_cost: string;
  food_drink_cost: string;
  merchandise_cost: string;
  lodging_cost: string;
  travel_cost: string;
  other_cost: string;
  fun_rating: number;
  notes: string;
};

const emptyForm: FormState = {
  concert_name: "",
  artist: "",
  venue: "",
  city: "",
  state: "",
  concert_date: "",
  event_type: "not_festival",
  genre: "other",
  distance_from_home: "",
  hours_at_event: "3",
  ticket_cost: "",
  ticket_fees: "",
  parking_cost: "",
  food_drink_cost: "",
  merchandise_cost: "",
  lodging_cost: "",
  travel_cost: "",
  other_cost: "",
  fun_rating: 7,
  notes: "",
};

function parseNum(value: string): number {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
}

export function ConcertForm() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const liveTotal = useMemo(() => {
    return (
      parseNum(form.ticket_cost) +
      parseNum(form.ticket_fees) +
      parseNum(form.parking_cost) +
      parseNum(form.food_drink_cost) +
      parseNum(form.merchandise_cost) +
      parseNum(form.lodging_cost) +
      parseNum(form.travel_cost) +
      parseNum(form.other_cost)
    );
  }, [form]);

  function update(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const hours = parseNum(form.hours_at_event);
    if (hours <= 0) {
      setError("Hours at the event must be greater than zero.");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You must be logged in to save a concert.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("concerts").insert({
      user_id: user.id,
      concert_name: form.concert_name.trim(),
      artist: form.artist.trim(),
      venue: form.venue.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      concert_date: form.concert_date,
      event_type: form.event_type,
      genre: form.genre,
      distance_from_home: parseNum(form.distance_from_home),
      hours_at_event: hours,
      ticket_cost: parseNum(form.ticket_cost),
      ticket_fees: parseNum(form.ticket_fees),
      parking_cost: parseNum(form.parking_cost),
      food_drink_cost: parseNum(form.food_drink_cost),
      merchandise_cost: parseNum(form.merchandise_cost),
      lodging_cost: parseNum(form.lodging_cost),
      travel_cost: parseNum(form.travel_cost),
      other_cost: parseNum(form.other_cost),
      fun_rating: form.fun_rating,
      notes: form.notes.trim() || null,
    });

    setLoading(false);

    if (insertError) {
      setError(friendlyDbError(insertError.message));
      return;
    }

    setForm(emptyForm);
    toast.success("Concert saved!", {
      description: "Check My Concerts or add another show.",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-6 pb-24 md:pb-0">
      {error ? <FeedbackAlert type="error" message={error} /> : null}

      <AnimatedSection delay={0}>
        <div className="card-body space-y-4">
          <h2 className="card-title text-lg">Concert details</h2>
          <FormField label="Concert name" htmlFor="concert_name">
            <input
              id="concert_name"
              className="input input-bordered input-md w-full"
              value={form.concert_name}
              onChange={(e) => update("concert_name", e.target.value)}
              required
              placeholder="Summer Nights Tour"
            />
          </FormField>
          <FormField label="Artist / band" htmlFor="artist">
            <input
              id="artist"
              className="input input-bordered input-md w-full"
              value={form.artist}
              onChange={(e) => update("artist", e.target.value)}
              required
            />
          </FormField>
          <FormField label="Venue" htmlFor="venue">
            <input
              id="venue"
              className="input input-bordered input-md w-full"
              value={form.venue}
              onChange={(e) => update("venue", e.target.value)}
              required
            />
          </FormField>
          <section className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
            <FormField label="City" htmlFor="city">
              <input
                id="city"
                className="input input-bordered input-md w-full"
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                required
              />
            </FormField>
            <FormField label="State" htmlFor="state">
              <input
                id="state"
                className="input input-bordered input-md w-full"
                value={form.state}
                onChange={(e) => update("state", e.target.value)}
                required
                placeholder="CA"
              />
            </FormField>
          </section>
          <FormField label="Concert date" htmlFor="concert_date">
            <input
              id="concert_date"
              type="date"
              className="input input-bordered input-md w-full"
              value={form.concert_date}
              onChange={(e) => update("concert_date", e.target.value)}
              required
            />
          </FormField>
          <section className="grid gap-4 sm:grid-cols-2">
            <FormField label="Event type" htmlFor="event_type">
              <select
                id="event_type"
                className="select select-bordered select-md w-full"
                value={form.event_type}
                onChange={(e) => update("event_type", e.target.value)}
                required
              >
                {EVENT_TYPE_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Genre" htmlFor="genre">
              <select
                id="genre"
                className="select select-bordered select-md w-full"
                value={form.genre}
                onChange={(e) => update("genre", e.target.value)}
                required
              >
                {GENRE_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </FormField>
          </section>
          <FormField
            label="Distance (mi)"
            htmlFor="distance_from_home"
            helper="Miles from your home"
          >
            <input
              id="distance_from_home"
              type="number"
              min="0"
              step="0.1"
              className="input input-bordered input-md w-full"
              value={form.distance_from_home}
              onChange={(e) => update("distance_from_home", e.target.value)}
            />
          </FormField>
          <FormField
            label="Hours at event"
            htmlFor="hours_at_event"
            helper="Used for cost per hour"
          >
            <input
              id="hours_at_event"
              type="number"
              min="0.5"
              step="0.5"
              className="input input-bordered input-md w-full"
              value={form.hours_at_event}
              onChange={(e) => update("hours_at_event", e.target.value)}
              required
            />
          </FormField>
          <FormField label="Notes" htmlFor="notes">
            <textarea
              id="notes"
              className="textarea textarea-bordered w-full"
              rows={3}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Optional memories or details"
            />
          </FormField>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.06}>
        <div className="card-body space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="card-title text-lg">Costs</h2>
            <div className="stat rounded-box border border-primary/20 bg-primary/10 px-4 py-2">
              <div className="stat-title text-xs">Estimated total</div>
              <p
                key={liveTotal}
                className="stat-value animate-cost-pulse text-lg text-primary"
              >
                {formatMoney(liveTotal)}
              </p>
            </div>
          </div>
          {COST_FIELDS.map(({ key, label }) => (
            <FormField key={key} label={label} htmlFor={key}>
              <input
                id={key}
                type="number"
                min="0"
                step="0.01"
                className="input input-bordered input-md w-full"
                value={form[key]}
                onChange={(e) => update(key, e.target.value)}
                placeholder="0.00"
              />
            </FormField>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.12}>
        <div className="card-body space-y-4">
          <h2 className="card-title text-lg">How fun was it?</h2>
          <FormField
            label={`Rating: ${form.fun_rating}`}
            htmlFor="fun_rating"
            helper={`1 = Terrible Time · 10 = Best Time Ever · ${funRatingLabel(form.fun_rating)}`}
          >
            <input
              id="fun_rating"
              type="range"
              min={1}
              max={10}
              step={1}
              className="range range-primary"
              value={form.fun_rating}
              onChange={(e) => update("fun_rating", Number(e.target.value))}
            />
            <div className="mt-2 flex w-full justify-between text-xs text-base-content/60">
              <span>Terrible Time</span>
              <span>Best Time Ever</span>
            </div>
          </FormField>
        </div>
      </AnimatedSection>

      <div className="fixed bottom-16 left-0 right-0 z-20 border-t border-base-300/60 bg-base-100/95 p-4 backdrop-blur md:static md:border-0 md:bg-transparent md:p-0">
        <button
          type="submit"
          className="btn btn-primary btn-lg w-full"
          disabled={loading}
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : null}
          {loading ? "Saving…" : "Save concert"}
        </button>
      </div>
    </form>
  );
}


