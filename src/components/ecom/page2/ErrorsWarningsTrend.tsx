"use client";

import { useMemo } from "react";
import { useDashboardFilter } from "@/components/ecommerce/Dashboardfilter";
import { dashboardData } from "@/data/dashboard";
import { useTheme } from "@/context/ThemeContext";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function ErrorsWarningsTrend() {
  const { month } = useDashboardFilter();
  const { theme } = useTheme();
  const { validationRecordsChart, validationRecordsChart2 } = dashboardData;

  const months = validationRecordsChart.categories;

  const warningTotals = useMemo(() => {
    return months.map((_, index) =>
      validationRecordsChart.series.reduce((sum, series) => sum + (series.data[index] ?? 0), 0)
    );
  }, [months, validationRecordsChart.series]);

  const errorTotals = useMemo(() => {
    return months.map((_, index) =>
      validationRecordsChart2.series.reduce((sum, series) => sum + (series.data[index] ?? 0), 0)
    );
  }, [months, validationRecordsChart2.series]);

  const highlightedIndex = month === "All" ? -1 : months.findIndex((m) => m === month);

  const chartData = {
    labels: months,
    datasets: [
      {
        label: "WARN",
        data: warningTotals,
        borderColor: "rgba(56, 189, 248, 0.95)",
        backgroundColor: "rgba(56, 189, 248, 0.25)",
        tension: 0.35,
        pointRadius: months.map((_, idx) => (idx === highlightedIndex ? 6 : 3)),
        pointHoverRadius: 7,
      },
      {
        label: "ERROR",
        data: errorTotals,
        borderColor: "rgba(248, 113, 113, 0.95)",
        backgroundColor: "rgba(248, 113, 113, 0.25)",
        tension: 0.35,
        pointRadius: months.map((_, idx) => (idx === highlightedIndex ? 6 : 3)),
        pointHoverRadius: 7,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: theme === "dark" ? "rgba(226, 232, 240, 0.9)" : "rgba(15, 23, 42, 0.7)",
        },
      },
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.95)",
        titleColor: "#fff",
        bodyColor: "#e2e8f0",
      },
    },
    scales: {
      x: {
        ticks: {
          color: theme === "dark" ? "rgba(226, 232, 240, 0.8)" : "rgba(15, 23, 42, 0.7)",
        },
        grid: { color: "rgba(148, 163, 184, 0.12)" },
      },
      y: {
        ticks: {
          color: theme === "dark" ? "rgba(226, 232, 240, 0.8)" : "rgba(15, 23, 42, 0.7)",
        },
        grid: { color: "rgba(148, 163, 184, 0.12)" },
      },
    },
  } as const;

  return (
    <section className="relative flex h-full flex-col p-6">
      <div className="mb-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/50">
          Errors vs Warnings
        </div>
        <div className="text-lg font-semibold text-slate-900 dark:text-white">
          Monthly Trend Overview
        </div>
      </div>

      <div className="h-64 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-[0_0_0_1px_rgba(15,23,42,0.06)] transition-transform duration-500 hover:-translate-y-1 dark:border-white/20 dark:bg-neutral-950/50 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
        <Line data={chartData} options={chartOptions} />
      </div>
    </section>
  );
}
