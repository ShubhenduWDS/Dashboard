"use client";

import { useMemo } from "react";
import { dashboardData } from "@/data/dashboard";
import { useDashboardFilter } from "@/components/ecommerce/Dashboardfilter";

function getTopFields(series: { name: string; data: number[] }[], limit: number) {
  return [...series]
    .map((item) => ({
      name: item.name,
      total: item.data.reduce((sum, value) => sum + value, 0),
      data: item.data,
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, limit);
}

export default function ErrorDistributionBars() {
  const { month } = useDashboardFilter();
  const { validationRecordsChart2 } = dashboardData;
  const months = validationRecordsChart2.categories;
  const topFields = useMemo(
    () => getTopFields(validationRecordsChart2.series, 6),
    [validationRecordsChart2.series]
  );

  const selectedIndex = month === "All" ? -1 : months.findIndex((m) => m === month);
  const maxTotal = Math.max(...topFields.map((field) => field.total));

  return (
    <section className="relative flex h-full flex-col p-6">
      <div className="mb-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/50">
          Error Distribution
        </div>
        <div className="text-lg font-semibold text-slate-900 dark:text-white">
          Top Fields by Volume
        </div>
      </div>

      <div className="space-y-3">
        {topFields.map((field) => {
          const total = selectedIndex === -1 ? field.total : field.data[selectedIndex] ?? 0;
          const ratio = maxTotal === 0 ? 0 : total / maxTotal;
          return (
            <div key={field.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-white/70">
                <span className="font-semibold uppercase">{field.name}</span>
                <span className="text-slate-500 dark:text-white/50">
                  {total.toLocaleString()}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-400 to-rose-600 transition-all duration-500"
                  style={{ width: `${ratio * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
