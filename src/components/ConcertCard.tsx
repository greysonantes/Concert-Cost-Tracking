import type { Concert } from "@/lib/types";
import { eventTypeLabel, genreLabel } from "@/lib/types";
import {
  costPerHour,
  formatDate,
  formatMoney,
  funPointsPer100,
  mainCostCategories,
  totalCost,
} from "@/lib/metrics";
import { Calendar, MapPin, Star } from "lucide-react";

function funAccentClass(rating: number): string {
  if (rating <= 3) return "border-l-error";
  if (rating <= 6) return "border-l-warning";
  return "border-l-success";
}

export function ConcertCard({ concert }: { concert: Concert }) {
  const total = totalCost(concert);
  const categories = mainCostCategories(concert);
  const rating = Number(concert.fun_rating);

  return (
    <article
      className={`ui-card border-l-4 ${funAccentClass(rating)} transition-transform duration-200 hover:-translate-y-0.5`}
    >
      <section className="card-body gap-3">
        <section className="flex flex-wrap items-start justify-between gap-2">
          <section>
            <h2 className="card-title text-xl">{concert.concert_name}</h2>
            <p className="text-sm text-base-content/70">{concert.artist}</p>
          </section>
          <span className="badge badge-primary gap-1">
            <Star className="h-3 w-3" aria-hidden />
            {rating}/10
          </span>
        </section>

        <p className="flex items-center gap-1 text-sm">
          <MapPin className="h-4 w-4 shrink-0 opacity-60" aria-hidden />
          {concert.venue} · {concert.city}, {concert.state}
        </p>
        <p className="flex items-center gap-1 text-sm text-base-content/60">
          <Calendar className="h-4 w-4 shrink-0" aria-hidden />
          {formatDate(concert.concert_date)}
        </p>

        <section className="flex flex-wrap gap-2">
          <span className="badge badge-ghost badge-sm">
            {eventTypeLabel(concert.event_type)}
          </span>
          <span className="badge badge-outline badge-sm">
            {genreLabel(concert.genre)}
          </span>
        </section>

        <section className="stats stats-vertical rounded-xl bg-base-200/80 shadow-inner sm:stats-horizontal">
          <section className="stat py-3">
            <p className="stat-title text-xs">Total cost</p>
            <p className="stat-value text-lg text-primary">
              {formatMoney(total)}
            </p>
          </section>
          <section className="stat py-3">
            <p className="stat-title text-xs">Cost / hour</p>
            <p className="stat-value text-lg">
              {formatMoney(costPerHour(concert))}
            </p>
          </section>
          <section className="stat py-3">
            <p className="stat-title text-xs">Fun Points per $100</p>
            <p className="stat-value text-lg text-success">
              {funPointsPer100(concert).toFixed(1)}
            </p>
          </section>
        </section>

        {categories.length > 0 ? (
          <section className="flex flex-wrap gap-1">
            <span className="text-xs font-medium text-base-content/60">
              Top costs:
            </span>
            {categories.map((c) => (
              <span key={c} className="badge badge-outline badge-sm">
                {c}
              </span>
            ))}
          </section>
        ) : null}

        {concert.notes ? (
          <p className="rounded-xl bg-base-200/80 p-3 text-sm italic text-base-content/80">
            {concert.notes}
          </p>
        ) : null}
      </section>
    </article>
  );
}
