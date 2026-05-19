"use client";

import type { Concert } from "@/lib/types";
import type { LucideIcon } from "lucide-react";
import { CalendarRange, DollarSign, Music2, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { costsOverTimeSummary, formatMoney } from "@/lib/metrics";

type StatItem = {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  accent?: "primary" | "secondary" | "warning";
};

const accentClass: Record<NonNullable<StatItem["accent"]>, string> = {
  primary: "bg-primary/15 text-primary",
  secondary: "bg-secondary/15 text-secondary",
  warning: "bg-warning/15 text-warning",
};

export function CostsOverTimeStats({ concerts }: { concerts: Concert[] }) {
  const { months, peakMonth, avgPerActiveMonth } = costsOverTimeSummary(concerts);

  const stats: StatItem[] = [
    {
      label: "Months with concerts",
      value: String(months.length),
      icon: CalendarRange,
      accent: "primary",
    },
    {
      label: "Peak spending month",
      value: peakMonth?.label ?? "—",
      hint: peakMonth
        ? `${formatMoney(peakMonth.total)} · ${peakMonth.concertCount} show${peakMonth.concertCount === 1 ? "" : "s"}`
        : undefined,
      icon: TrendingUp,
      accent: "warning",
    },
    {
      label: "Avg spend / month",
      value: months.length ? formatMoney(avgPerActiveMonth) : "—",
      hint: "Average across months when you had at least one concert",
      icon: DollarSign,
    },
    {
      label: "Total concerts tracked",
      value: String(concerts.length),
      icon: Music2,
      accent: "secondary",
    },
  ];

  return (
    <motion.section
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.05 } },
      }}
    >
      {stats.map((item) => {
        const Icon = item.icon;
        const accent = item.accent ?? "primary";
        return (
          <motion.article
            key={item.label}
            className="ui-card"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -2, transition: { duration: 0.15 } }}
          >
            <section className="card-body gap-2 p-5">
              <section className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accentClass[accent]}`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="text-xs font-medium uppercase tracking-wide text-base-content/60">
                  {item.label}
                </p>
              </section>
              <p
                className="truncate text-xl font-bold leading-tight"
                title={item.value}
              >
                {item.value}
              </p>
              {item.hint ? (
                <p className="text-sm text-base-content/60">{item.hint}</p>
              ) : null}
            </section>
          </motion.article>
        );
      })}
    </motion.section>
  );
}
