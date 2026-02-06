"use client";

import { dashboardData } from "@/data/dashboard";
import { useDashboardFilter } from "@/components/ecommerce/Dashboardfilter";

function parseChange(change: string) {
  const value = Number.parseFloat(change.replace("%", ""));
  return Number.isNaN(value) ? 0 : value;
}

export default function MetricsHeatmap() {
  const { year, month } = useDashboardFilter();
  const metrics = dashboardData.metrics;

  const filtered = metrics.map((metric) => {
    const date = new Date(metric.value);
    const matchYear = date.getFullYear() === year;
    const matchMonth =
      month === "All" ||
      date.toLocaleString("en", { month: "short" }) === month;

    if (matchYear && matchMonth) return metric;

    return {
      ...metric,
      change: "0%",
    };
  });

  return (
    <section className="relative flex h-full flex-col p-6">
      <div className="mb-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/50">
          Metrics Heatmap
        </div>
        <div className="text-lg font-semibold text-slate-900 dark:text-white">
          Data Quality Signals
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {filtered.map((metric) => {
          const changeValue = parseChange(metric.change);
          const isUp = metric.changeType === "up";
          const intensity = Math.min(Math.abs(changeValue) / 15, 1);
          const base = isUp
            ? "from-emerald-500/25 to-emerald-900/60"
            : "from-rose-500/25 to-rose-900/60";
          const glow = isUp
            ? "shadow-[0_0_20px_rgba(16,185,129,0.15)]"
            : "shadow-[0_0_20px_rgba(244,63,94,0.15)]";

          return (
            <div
              key={metric.id}
              className={`rounded-2xl border border-slate-200/70 bg-gradient-to-br ${base} p-4 transition-all duration-300 hover:-translate-y-1 dark:border-white/10 ${glow}`}
              style={{ opacity: 0.6 + intensity * 0.4 }}
            >
              <div className="text-xs uppercase tracking-wide text-slate-700 dark:text-white/60">
                {metric.label}
              </div>
              <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                {metric.change}
              </div>
              <div className="text-xs text-slate-600 dark:text-white/50">
                {metric.value}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
