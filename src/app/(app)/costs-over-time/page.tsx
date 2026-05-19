import { LineChart, Music2 } from "lucide-react";
import { CostsOverTimeChart } from "@/components/CostsOverTimeChart";
import { CostsOverTimeStats } from "@/components/CostsOverTimeStats";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { getUserConcerts } from "@/lib/concerts";
import {
  costsOverTimeSummary,
  formatMoney,
  getPreviousCalendarYear,
} from "@/lib/metrics";

export default async function CostsOverTimePage() {
  const concerts = await getUserConcerts();
  const { peakMonth } = costsOverTimeSummary(concerts);
  const previousYear = getPreviousCalendarYear();

  return (
    <section className="space-y-8">
      <PageHeader
        title="Concert Costs Over Time"
        description="Track how much you spend on concerts each month so you know when to save up."
        icon={LineChart}
        badge={
          concerts.length > 0
            ? `${concerts.length} concert${concerts.length === 1 ? "" : "s"}`
            : undefined
        }
      />

      {peakMonth ? (
        <p className="animate-fade-in -mt-4 text-sm text-base-content/70">
          Your busiest month so far is{" "}
          <span className="font-semibold text-primary">{peakMonth.label}</span>{" "}
          at{" "}
          <span className="font-semibold text-primary">
            {formatMoney(peakMonth.total)}
          </span>
          .
        </p>
      ) : null}

      {concerts.length === 0 ? (
        <EmptyState
          icon={Music2}
          title="No concerts yet"
          description="Add concerts with dates and costs to see which months are most expensive."
          actionLabel="Add your first concert"
          actionHref="/add"
          tips={[
            "Use the concert date from when the show happened",
            "Include tickets, travel, food, and merch in your costs",
            "Come back here to spot your peak spending months",
          ]}
        />
      ) : (
        <>
          <CostsOverTimeStats concerts={concerts} />
          <CostsOverTimeChart concerts={concerts} year={previousYear} />
        </>
      )}
    </section>
  );
}
