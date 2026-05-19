"use client";

import type { Concert } from "@/lib/types";
import { pieSliceLabel } from "@/lib/chartUtils";
import {
  formatMoney,
  monthlySpendingForYear,
} from "@/lib/metrics";
import { useChartColors } from "@/hooks/useChartColors";
import { ChartEmpty } from "./ChartEmpty";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

type CostsOverTimeYearPieProps = {
  concerts: Concert[];
  year: number;
};

export function CostsOverTimeYearPie({
  concerts,
  year,
}: CostsOverTimeYearPieProps) {
  const colors = useChartColors();
  const months = monthlySpendingForYear(concerts, year);
  const yearTotal = months.reduce((sum, month) => sum + month.total, 0);

  return (
    <section className="card-body">
      <h2 className="card-title text-base">{year} spending by month</h2>
      <p className="text-sm text-base-content/70">
        Pie chart of how your concert dollars were split across months in {year}{" "}
        — useful for spotting when to save up.
      </p>

      {months.length === 0 ? (
        <ChartEmpty
          message={`No concerts dated in ${year} yet. Add shows from that year to see this chart.`}
        />
      ) : (
        <>
          <p className="text-sm text-base-content/60">
            Total in {year}:{" "}
            <span className="font-semibold text-primary">
              {formatMoney(yearTotal)}
            </span>
          </p>
          <ResponsiveContainer
            width="100%"
            height={300}
            className="min-h-[260px] sm:min-h-[300px]"
          >
            <PieChart>
              <Pie
                data={months}
                dataKey="total"
                nameKey="label"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={pieSliceLabel}
              >
                {months.map((month, i) => (
                  <Cell key={month.monthKey} fill={colors[i % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatMoney(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </>
      )}
    </section>
  );
}
