"use client";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useState } from "react";
import Modal from "../ui/modal/Modal";

// Dynamically import the ReactApexChart component
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function MonthlySalesChart() {
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [chartType, setChartType] = useState<
    "pie" | "donut" | "bar" | "line" | "area"
  >("pie");

  const categories = ["Errors", "Warnings"];
  const series = [4295, 3581];
  const isPie = chartType === "pie" || chartType === "donut";
  const chartSeries = isPie ? series : [{ name: "Count", data: series }];

  const baseOptions: ApexOptions = {
    colors: ["#ff6b35", "#465fff"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: chartType === "donut" ? "donut" : chartType,
      height: 350,
      toolbar: { show: false },
    },
    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      fontFamily: "Outfit",
    },
    tooltip: {
      enabled: true,
      theme: "dark",
      style: { fontSize: "12px" },
      y: { formatter: (val: number) => `${val}` },
    },
    states: {
      hover: { filter: { type: "darken" } },
      active: { filter: { type: "darken" } },
    },
  };

  const options: ApexOptions = isPie
    ? {
        ...baseOptions,
        labels: categories,
        plotOptions: {
          pie: {
            donut: {
              size: chartType === "donut" ? "60%" : "0%",
            },
          },
        },
        dataLabels: {
          enabled: true,
          formatter: function (val: any) {
            return val.toFixed(1) + "%";
          },
          style: {
            fontSize: "13px",
            fontWeight: "bold",
            fontFamily: "Outfit",
          },
        },
        stroke: {
          show: true,
          width: 2,
          colors: ["transparent"],
        },
      }
    : {
        ...baseOptions,
        xaxis: { categories },
        dataLabels: { enabled: false },
        stroke: { width: 3, curve: "smooth" },
        markers: { size: 4, strokeWidth: 0 },
      };
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-300 bg-white px-5 pt-5 shadow-theme-sm dark:border-gray-800 dark:bg-gray-800 dark:shadow-none sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white/90">
          Errors & Warnings
        </h3>

        <button
          type="button"
          onClick={() => setIsViewModalOpen(true)}
          className="h-9 rounded-lg border border-black/10 bg-white px-3 text-xs font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        >
          Change view
        </button>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="flex justify-center items-center py-6">
          <ReactApexChart
            key={chartType}
            options={options}
            series={chartSeries as any}
            type={chartType === "donut" ? "donut" : chartType}
            height={350}
          />
        </div>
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
            value={chartType}
            onChange={(e) =>
              setChartType(
                e.target.value as "pie" | "donut" | "bar" | "line" | "area"
              )
            }
            className="mt-2 h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition hover:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-white/10 dark:bg-gray-800 dark:text-white"
          >
            <option value="pie">Pie chart</option>
            <option value="donut">Donut chart</option>
            <option value="bar">Bar graph</option>
            <option value="line">Line chart</option>
            <option value="area">Area graph</option>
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
