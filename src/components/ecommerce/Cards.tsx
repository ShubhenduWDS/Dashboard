"use client";

import React, { useState } from "react";
import Badge from "../ui/badge/Badge";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoxIconLine,
  CheckCircleIcon,
  AlertIcon,
  FileIcon,
  EnvelopeIcon,
} from "@/icons";
import { useDashboardFilter } from "../ecommerce/Dashboardfilter";
import Modal from "../ui/modal/Modal";
import CardSkeleton from "./Cardsloader";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "check-circle": CheckCircleIcon,
  alert: AlertIcon,
  file: FileIcon,
  "box-line": BoxIconLine,
  envelope: EnvelopeIcon,
};

export function EcommerceMetrics() {
  const { overallScore, dimensions, loading } = useDashboardFilter();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const getDimensionValue = (dimensionName: string) => {
    const dim = dimensions.find(d => d.dimension.toLowerCase() === dimensionName.toLowerCase());
    return dim ? dim.score.toFixed(2) : "0";
  };

  const metrics = [
    {
      id: "overall-dq",
      label: "Overall DQ",
      value: overallScore !== null ? overallScore.toFixed(2) : "0",
      change: "0%",
      changeType: "down",
      icon: "check-circle",
      gradient: "from-blue-600 to-blue-800",
    },
    {
      id: "accuracy",
      label: "Accuracy",
      value: getDimensionValue("accuracy"),
      change: "0%",
      changeType: "down",
      icon: "alert",
      gradient: "from-green-600 to-green-800",
    },
    {
      id: "completeness",
      label: "Completeness",
      value: getDimensionValue("completeness"),
      change: "0%",
      changeType: "down",
      icon: "file",
      gradient: "from-purple-600 to-purple-800",
    },
    {
      id: "validity",
      label: "Validity",
      value: getDimensionValue("validity"),
      change: "0%",
      changeType: "down",
      icon: "box-line",
      gradient: "from-red-700 to-red-900",
    },
    {
      id: "data-integrity",
      label: "Data Integrity",
      value: getDimensionValue("data-integrity"),
      change: "0%",
      changeType: "down",
      icon: "box-line",
      gradient: "from-red-800 to-red-950",
    },
    {
      id: "total-row",
      label: "Total Row Processed",
      value: "37633",
      change: "0%",
      changeType: "down",
      icon: "envelope",
      gradient: "from-blue-700 to-blue-900",
    },
  ];

  if (loading) {
    return <div><CardSkeleton /></div>;
  }

  return (
    <div className="relative rounded-2xl p-2 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]">
      <div className="mb-3 flex items-center justify-between px-1">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Metrics
        </h3>
        <button
          type="button"
          onClick={() => setIsViewModalOpen(true)}
          className="h-8 rounded-lg border border-black/10 bg-white px-3 text-[11px] font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        >
          Change view
        </button>
      </div>

      <div className={`grid gap-3 ${viewMode === "grid" ? "grid-cols-3" : "grid-cols-1"}`}>
        {metrics.map((metric) => {
          const Icon = iconMap[metric.icon] ?? CheckCircleIcon;
          const isUp = metric.changeType === "up";
          const isActive = activeId === metric.id;

          return (
            <div
              key={metric.id}
              onMouseEnter={() => setActiveId(metric.id)}
              onMouseLeave={() => setActiveId(null)}
              className={`relative rounded-xl border
                ${
                  isActive
                    ? "border-white/40 dark:border-white/30"
                    : "border-black/10 dark:border-white/10"
                }
                bg-gradient-to-br ${metric.gradient}
                p-3
                backdrop-blur-xl
                transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg
                ${viewMode === "list" ? "flex items-center justify-between gap-4" : "flex flex-col justify-between"}`}
            >
              <div className={viewMode === "list" ? "flex items-center gap-1" : ""}>
                <div className="flex h-8 w-8 items-center justify-center overflow-visible rounded-lg bg-white/20 shadow">
                  <Icon className="h-5 w-5 text-white shrink-0 scale-110" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase text-white/80">
                    {metric.label}
                  </span>
                  <h4 className="mt-1 text-xl font-bold leading-tight text-white">
                    {metric.value}
                  </h4>
                </div>
              </div>

              {/* <div className={viewMode === "list" ? "" : "mt-3 flex items-center justify-end"}>
                {isUp ? (
                  <Badge color="success" className="scale-90">
                    <ArrowUpIcon />
                    {metric.change}
                  </Badge>
                ) : (
                  <Badge color="error" className="scale-90">
                    <ArrowDownIcon />
                    {metric.change}
                  </Badge>
                )}
              </div> */}
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Change visualization"
      >
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Do you want to change the visualization form? Same data, new view.
        </p>
        <div className="mt-4">
          <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Representation type
          </label>
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as "grid" | "list")}
            className="mt-2 h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition hover:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-white/10 dark:bg-gray-800 dark:text-white"
          >
            <option value="grid">Card grid</option>
            <option value="list">List view</option>
          </select>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setIsViewModalOpen(false)}
            className="h-9 rounded-lg border border-black/10 bg-gray-50 px-3 text-xs font-semibold text-gray-900 transition hover:bg-gray-100 dark:border-white/10 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  );
}
