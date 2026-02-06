"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardFilterProvider, useDashboardFilter } from "@/components/ecommerce/Dashboardfilter";
import DashboardFilters from "@/components/ecommerce/DashboardfilterCard";
import axios from "axios";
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
import { useTheme } from "../../../context/ThemeContext"; 

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type Report = {
  dimension: string;
  severity: "WARN" | "ERROR";
  errorRate: number;
};

export function Page2LineChartFilters({ children }: { children: React.ReactNode }) {
  return <DashboardFilterProvider>{children}</DashboardFilterProvider>;
}

export default function Page2LineChart() {
  const { year, month } = useDashboardFilter();
  const { theme } = useTheme(); 
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSeverities, setSelectedSeverities] = useState<("WARN" | "ERROR")[]>([
    "WARN",
    "ERROR",
  ]);

  // =========================
  // API FETCH 
  // =========================
  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get<Report[]>(
          `https://api-sennai.wizcondigital.com/api/reports/${month}`,
          { params: { year } }
        );
        setReports(data);
      } catch (err) {
        setError("NO REPORTS FOUND");
        setReports([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [year, month]);

  // =========================
  // Filter only by severity
  // =========================
  const filtered = useMemo(() => {
    return reports.filter((r) => selectedSeverities.includes(r.severity));
  }, [reports, selectedSeverities]);

  const labels = useMemo(
    () => Array.from(new Set(filtered.map((r) => r.dimension))),
    [filtered]
  );

  // =========================
  // DATASETS 
  // =========================
  const buildDataset = (
    severity: "WARN" | "ERROR",
    borderColor: string,
    backgroundColor: string
  ) => ({
    label: severity,
    data: labels.map(
      (dimension) =>
        filtered.find(
          (r) => r.dimension === dimension && r.severity === severity
        )?.errorRate ?? null
    ),
    borderColor,
    backgroundColor,
    tension: 0.35,
    pointRadius: 4,
    pointHoverRadius: 6,
  });

  const chartData = {
    labels,
    datasets: [
      ...(selectedSeverities.includes("WARN")
        ? [
            buildDataset(
              "WARN",
              "rgba(56, 189, 248, 0.9)",
              "rgba(56, 189, 248, 0.18)"
            ),
          ]
        : []),
      ...(selectedSeverities.includes("ERROR")
        ? [
            buildDataset(
              "ERROR",
              "rgba(248, 113, 113, 0.9)",
              "rgba(248, 113, 113, 0.18)"
            ),
          ]
        : []),
    ],
  };

  // =========================
  // OPTIONS (STYLING UNCHANGED)
  // =========================
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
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

  function toggleSeverity(value: "WARN" | "ERROR") {
    setSelectedSeverities((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    );
  }

  return (
    <section className="relative flex h-full flex-col border-b border-slate-200/70 p-6 md:border-b-0 md:border-r dark:border-white/20">
      <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.15)] dark:border-white/15 dark:bg-white/5 dark:shadow-[0_20px_60px_rgba(15,23,42,0.45)]">
      <div className="mt-4">
          <div className="text-lg font-semibold text-slate-900 dark:text-white">
            Data Quality Error and Warning
          </div>
        </div>
        <DashboardFilters
        
          extraControls={
            <>
              {(["WARN", "ERROR"] as const).map((severity) => {
                const active = selectedSeverities.includes(severity);
                return (
                  <button
                    key={severity}
                    type="button"
                    onClick={() => toggleSeverity(severity)}
                    className={`rounded-full border px-3 py-1 transition-all duration-300 ${
                      active
                        ? "border-slate-300 bg-slate-100 text-slate-900 shadow-[0_0_20px_rgba(59,130,246,0.2)] dark:border-white/60 dark:bg-white/15 dark:text-white dark:shadow-[0_0_20px_rgba(148,163,255,0.35)]"
                        : "border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:border-white/20 dark:text-white/50 dark:hover:border-white/40 dark:hover:text-white/80"
                    }`}
                  >
                    {severity}
                  </button>
                );
              })}
            </>
          }
        />
      </div>

      <div className="mt-4 h-56 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-[0_0_0_1px_rgba(15,23,42,0.06)] transition-transform duration-500 hover:-translate-y-1 dark:border-white/20 dark:bg-neutral-950/50 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
        {loading && (
          <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-white/60">
            Loading chart...
          </div>
        )}

        {!loading && error && (
          <div className="flex h-full items-center justify-center text-sm text-red-400">
            {error}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-white/60">
            No data for selected filters.
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <Line
            key={theme}
            data={chartData}
            options={chartOptions}
          />
        )}
      </div>
    </section>
  );
}
