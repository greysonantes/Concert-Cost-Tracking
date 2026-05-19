import { LayoutDashboard, Music2 } from "lucide-react";
import { DashboardCharts } from "@/components/DashboardCharts";
import { DashboardStats } from "@/components/DashboardStats";
import { EventTypeSpendingChart } from "@/components/EventTypeSpendingChart";
import { GenreSpendingChart } from "@/components/GenreSpendingChart";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { getUserConcerts } from "@/lib/concerts";
import { dashboardSummary, formatMoney } from "@/lib/metrics";

export default async function DashboardPage() {
  const concerts = await getUserConcerts();
  const summary = dashboardSummary(concerts);

  return (
    <section className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="See how much you have spent and which concerts were the best value."
        icon={LayoutDashboard}
        badge={
          concerts.length > 0
            ? `${concerts.length} concert${concerts.length === 1 ? "" : "s"}`
            : undefined
        }
      />

      {concerts.length > 0 ? (
        <p className="animate-fade-in -mt-4 text-sm text-base-content/70">
          You have spent{" "}
          <span className="font-semibold text-primary">
            {formatMoney(summary.totalSpent)}
          </span>{" "}
          across {summary.count} show{summary.count === 1 ? "" : "s"}.
        </p>
      ) : null}

      {concerts.length === 0 ? (
        <EmptyState
          icon={Music2}
          title="No concerts yet"
          description="Add your first concert to unlock stats and charts that show your spending and fun scores."
          actionLabel="Add your first concert"
          actionHref="/add"
          tips={[
            "Track ticket, parking, food, and travel costs",
            "Rate how fun each show was from 1–10",
            "See Fun Points per $100 to find your best value shows",
          ]}
        />
      ) : (
        <>
          <DashboardStats concerts={concerts} />
          <EventTypeSpendingChart concerts={concerts} />
          <GenreSpendingChart concerts={concerts} />
          <DashboardCharts concerts={concerts} />
        </>
      )}
    </section>
  );
}
