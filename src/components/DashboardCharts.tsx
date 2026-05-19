"use client";

import type { Concert } from "@/lib/types";
import {
  categoryTotals,
  funPointsPer100,
  totalCost,
} from "@/lib/metrics";
import { useChartColors } from "@/hooks/useChartColors";
import { motion } from "motion/react";
import { ChartEmpty } from "./ChartEmpty";
import { CategorySpendingPieChart } from "./CategorySpendingPieChart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function truncate(name: string, max = 14): string {
  return name.length > max ? `${name.slice(0, max)}…` : name;
}

export function DashboardCharts({ concerts }: { concerts: Concert[] }) {
  const colors = useChartColors();
  const categories = categoryTotals(concerts);

  const byConcert = concerts.map((c) => ({
    name: truncate(c.concert_name),
    fullName: c.concert_name,
    totalCost: totalCost(c),
    funRating: Number(c.fun_rating),
    funPer100: funPointsPer100(c),
  }));

  if (concerts.length === 0) {
    return null;
  }

  const primary = colors[0] ?? "#6366f1";
  const secondary = colors[1] ?? "#ec4899";
  const success = colors[4] ?? colors[2] ?? "#10b981";

  return (
    <motion.section
      className="grid gap-6 lg:grid-cols-2"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08 } },
      }}
    >
      <ChartCard title="Spending by cost category" index={0}>
        {categories.length === 0 ? (
          <ChartEmpty message="No cost breakdown yet — add spending in your concert forms." />
        ) : (
          <CategorySpendingPieChart categories={categories} colors={colors} />
        )}
      </ChartCard>

      <ChartCard title="Total cost by concert" index={1}>
        <ResponsiveContainer
          width="100%"
          height={240}
          className="min-h-[220px] sm:min-h-[260px]"
        >
          <BarChart data={byConcert}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={(v) => `$${v}`} />
            <Tooltip
              formatter={(v: number) => [`$${v.toFixed(2)}`, "Total cost"]}
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullName ?? ""
              }
            />
            <Bar dataKey="totalCost" fill={primary} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Fun rating by concert" index={2}>
        <ResponsiveContainer
          width="100%"
          height={240}
          className="min-h-[220px] sm:min-h-[260px]"
        >
          <BarChart data={byConcert}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 10]} />
            <Tooltip
              formatter={(v: number) => [v, "Fun rating"]}
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullName ?? ""
              }
            />
            <Bar dataKey="funRating" fill={secondary} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Fun Points per $100 by concert" index={3}>
        <ResponsiveContainer
          width="100%"
          height={240}
          className="min-h-[220px] sm:min-h-[260px]"
        >
          <BarChart data={byConcert}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis />
            <Tooltip
              formatter={(v: number) => [v.toFixed(1), "Fun Points per $100"]}
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullName ?? ""
              }
            />
            <Bar dataKey="funPer100" fill={success} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </motion.section>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
  index?: number;
}) {
  return (
    <motion.article
      className="ui-card"
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.35 }}
    >
      <section className="card-body">
        <h3 className="card-title text-base">{title}</h3>
        {children}
      </section>
    </motion.article>
  );
}
