import type { Concert, EventType, MusicGenre } from "./types";
import { COST_FIELDS, eventTypeLabel, genreLabel } from "./types";

export function totalCost(c: Concert): number {
  return (
    Number(c.ticket_cost) +
    Number(c.ticket_fees) +
    Number(c.parking_cost) +
    Number(c.food_drink_cost) +
    Number(c.merchandise_cost) +
    Number(c.lodging_cost) +
    Number(c.travel_cost) +
    Number(c.other_cost)
  );
}

export function costPerHour(c: Concert): number {
  const hours = Number(c.hours_at_event);
  if (hours <= 0) return 0;
  return totalCost(c) / hours;
}

export function funPointsPer100(c: Concert): number {
  const cost = totalCost(c);
  if (cost <= 0) return 0;
  return (Number(c.fun_rating) / cost) * 100;
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const MONTH_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const month = MONTH_SHORT[m - 1] ?? "";
  return `${month} ${d}, ${y}`;
}

export function funRatingLabel(rating: number): string {
  if (rating <= 1) return "Terrible Time";
  if (rating >= 10) return "Best Time Ever";
  return `${rating} / 10`;
}

export type CategoryTotal = { name: string; value: number };

export function categoryTotals(concerts: Concert[]): CategoryTotal[] {
  const sums: Record<string, number> = {};
  for (const { key, label } of COST_FIELDS) {
    sums[label] = 0;
    for (const c of concerts) {
      sums[label] += Number(c[key]);
    }
  }
  return Object.entries(sums)
    .map(([name, value]) => ({ name, value }))
    .filter((c) => c.value > 0);
}

export function eventTypeSpendingTotals(concerts: Concert[]): CategoryTotal[] {
  if (concerts.length === 0) return [];

  const sums: Record<EventType, number> = {
    not_festival: 0,
    festival: 0,
  };

  for (const concert of concerts) {
    const type: EventType =
      concert.event_type === "festival" ? "festival" : "not_festival";
    sums[type] += totalCost(concert);
  }

  return (["not_festival", "festival"] as const).map((eventType) => ({
    name: eventTypeLabel(eventType),
    value: sums[eventType],
  }));
}

export function genreSpendingTotals(concerts: Concert[]): CategoryTotal[] {
  if (concerts.length === 0) return [];

  const sums: Record<MusicGenre, number> = {
    country: 0,
    rap: 0,
    rock: 0,
    other: 0,
  };

  for (const concert of concerts) {
    const genre: MusicGenre =
      concert.genre === "country" ||
      concert.genre === "rap" ||
      concert.genre === "rock" ||
      concert.genre === "other"
        ? concert.genre
        : "other";
    sums[genre] += totalCost(concert);
  }

  return (["country", "rap", "rock", "other"] as const).map((genre) => ({
    name: genreLabel(genre),
    value: sums[genre],
  }));
}

export function bestValueConcert(concerts: Concert[]): Concert | null {
  if (concerts.length === 0) return null;
  return concerts.reduce((best, c) =>
    funPointsPer100(c) > funPointsPer100(best) ? c : best,
  );
}

export function mostExpensiveConcert(concerts: Concert[]): Concert | null {
  if (concerts.length === 0) return null;
  return concerts.reduce((max, c) => (totalCost(c) > totalCost(max) ? c : max));
}

export function highestFunConcert(concerts: Concert[]): Concert | null {
  if (concerts.length === 0) return null;
  return concerts.reduce((best, c) =>
    Number(c.fun_rating) > Number(best.fun_rating) ? c : best,
  );
}

export function dashboardSummary(concerts: Concert[]) {
  const count = concerts.length;
  const totalSpent = concerts.reduce((sum, c) => sum + totalCost(c), 0);
  const avgCost = count > 0 ? totalSpent / count : 0;
  const avgFun =
    count > 0
      ? concerts.reduce((sum, c) => sum + Number(c.fun_rating), 0) / count
      : 0;
  const avgCostPerHour =
    count > 0
      ? concerts.reduce((sum, c) => sum + costPerHour(c), 0) / count
      : 0;

  return {
    count,
    totalSpent,
    avgCost,
    avgFun,
    avgCostPerHour,
    bestValue: bestValueConcert(concerts),
    mostExpensive: mostExpensiveConcert(concerts),
    highestFun: highestFunConcert(concerts),
  };
}

export type MonthlySpending = {
  monthKey: string;
  label: string;
  total: number;
  concertCount: number;
};

function formatMonthLabel(monthKey: string): string {
  const [y, m] = monthKey.split("-").map(Number);
  const month = MONTH_SHORT[m - 1] ?? "";
  return `${month} ${y}`;
}

export function getPreviousCalendarYear(reference = new Date()): number {
  return reference.getFullYear() - 1;
}

function formatMonthOnlyLabel(monthKey: string): string {
  const [, m] = monthKey.split("-").map(Number);
  return MONTH_LONG[m - 1] ?? monthKey;
}

export function monthlySpendingForYear(
  concerts: Concert[],
  year: number,
): MonthlySpending[] {
  const yearPrefix = String(year);
  return monthlySpendingTotals(concerts)
    .filter((month) => month.monthKey.startsWith(yearPrefix))
    .map((month) => ({
      ...month,
      label: formatMonthOnlyLabel(month.monthKey),
    }));
}

export function monthlySpendingTotals(concerts: Concert[]): MonthlySpending[] {
  const byMonth = new Map<string, { total: number; concertCount: number }>();

  for (const concert of concerts) {
    const monthKey = concert.concert_date.slice(0, 7);
    const existing = byMonth.get(monthKey) ?? { total: 0, concertCount: 0 };
    existing.total += totalCost(concert);
    existing.concertCount += 1;
    byMonth.set(monthKey, existing);
  }

  return Array.from(byMonth.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, { total, concertCount }]) => ({
      monthKey,
      label: formatMonthLabel(monthKey),
      total,
      concertCount,
    }));
}

export function costsOverTimeSummary(concerts: Concert[]) {
  const months = monthlySpendingTotals(concerts);

  if (months.length === 0) {
    return {
      months,
      peakMonth: null as MonthlySpending | null,
      avgPerActiveMonth: 0,
    };
  }

  const peakMonth = months.reduce((peak, month) =>
    month.total > peak.total ? month : peak,
  );

  const avgPerActiveMonth =
    months.reduce((sum, month) => sum + month.total, 0) / months.length;

  return { months, peakMonth, avgPerActiveMonth };
}

export function mainCostCategories(c: Concert): string[] {
  const items: { label: string; value: number }[] = [
    { label: "Tickets", value: Number(c.ticket_cost) + Number(c.ticket_fees) },
    { label: "Parking", value: Number(c.parking_cost) },
    { label: "Food & drink", value: Number(c.food_drink_cost) },
    { label: "Merch", value: Number(c.merchandise_cost) },
    { label: "Lodging", value: Number(c.lodging_cost) },
    { label: "Travel", value: Number(c.travel_cost) },
    { label: "Other", value: Number(c.other_cost) },
  ];
  return items
    .filter((i) => i.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)
    .map((i) => i.label);
}
