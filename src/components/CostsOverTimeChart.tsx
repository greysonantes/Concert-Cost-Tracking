"use client";

import type { Concert } from "@/lib/types";
import { formatMoney, monthlySpendingTotals } from "@/lib/metrics";
import { useChartColors } from "@/hooks/useChartColors";
import { motion } from "motion/react";
import { CostsOverTimeYearPie } from "./CostsOverTimeYearPie";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function CostsOverTimeChart({
  concerts,
  year,
}: {
  concerts: Concert[];
  year: number;
}) {
  const colors = useChartColors();
  const months = monthlySpendingTotals(concerts);
  const peakTotal = Math.max(...months.map((m) => m.total), 0);
  const primary = colors[0] ?? "#6366f1";
  const peakColor = colors[3] ?? colors[1] ?? "#f59e0b";

  const chartData = months;

  return (
    <motion.section
      className="space-y-6"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08 } },
      }}
    >
      <motion.article
        className="ui-card"
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.35 }}
      >
        <CostsOverTimeYearPie concerts={concerts} year={year} />
      </motion.article>

      <motion.article
        className="ui-card"
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.35 }}
      >
        <section className="card-body">
          <h2 className="card-title text-base">Spending by month (all years)</h2>
          <p className="text-sm text-base-content/70">
            See which months cost the most so you can plan savings ahead of busy
            concert seasons.
          </p>
          <ResponsiveContainer
            width="100%"
            height={320}
            className="mt-2 min-h-[280px] sm:min-h-[320px]"
          >
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11 }}
                interval={0}
                angle={months.length > 6 ? -35 : 0}
                textAnchor={months.length > 6 ? "end" : "middle"}
                height={months.length > 6 ? 70 : 30}
              />
              <YAxis tickFormatter={(v) => `$${v}`} />
              <Tooltip
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Total spent"]}
                labelFormatter={(label) => label}
              />
              <Bar dataKey="total" radius={[4, 4, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell
                    key={entry.monthKey}
                    fill={entry.total === peakTotal && peakTotal > 0 ? peakColor : primary}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>
      </motion.article>

      <motion.article
        className="ui-card overflow-x-auto"
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.35 }}
      >
        <section className="card-body">
          <h2 className="card-title text-base">Month-by-month breakdown</h2>
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Month</th>
                <th className="text-right">Concerts</th>
                <th className="text-right">Total spent</th>
              </tr>
            </thead>
            <tbody>
              {[...months].reverse().map((month) => (
                <tr key={month.monthKey}>
                  <td className="font-medium">{month.label}</td>
                  <td className="text-right">{month.concertCount}</td>
                  <td className="text-right font-semibold">
                    {formatMoney(month.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </motion.article>
    </motion.section>
  );
}
