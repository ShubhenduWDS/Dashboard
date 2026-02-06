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

export default function WarningDistributionHeatmap() {
  const { month } = useDashboardFilter();
  const { validationRecordsChart } = dashboardData;
  const months = validationRecordsChart.categories;
  const topFields = useMemo(
    () => getTopFields(validationRecordsChart.series, 5),
    [validationRecordsChart.series]
  );

  const maxValue = Math.max(
    ...topFields.flatMap((field) => field.data)
  );

  const selectedIndex = month === "All" ? -1 : months.findIndex((m) => m === month);

  return (
    <section className="relative flex h-full flex-col p-6">
      <div className="mb-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/50">
          Warning Distribution
        </div>
        <div className="text-lg font-semibold text-slate-900 dark:text-white">
          Heatmap by Field
        </div>
      </div>

      <div className="space-y-3">
        {topFields.map((field) => (
          <div key={field.name} className="space-y-2">
            <div className="text-xs font-semibold uppercase text-slate-700 dark:text-white/70">
              {field.name}
            </div>
            <div className="grid grid-cols-12 gap-1">
              {field.data.map((value, index) => {
                const intensity = maxValue === 0 ? 0 : value / maxValue;
                const highlight = index === selectedIndex;
                return (
                  <div
                    key={`${field.name}-${months[index]}`}
                    title={`${months[index]}: ${value}`}
                    className={`h-4 rounded-sm transition-all duration-300 ${
                      highlight ? "ring-2 ring-sky-300/80" : ""
                    }`}
                    style={{
                      backgroundColor: `rgba(56, 189, 248, ${0.15 + intensity * 0.7})`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
