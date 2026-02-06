"use client";

import AppFooter from "@/layout/AppFooter";
import AppHeader from "@/layout/AppHeader";
import Page2LineChart, {
  Page2LineChartFilters,
} from "@/components/ecom/page2/LineChart";
import MetricsHeatmap from "@/components/ecom/page2/MetricsHeatmap";
import ErrorsWarningsTrend from "@/components/ecom/page2/ErrorsWarningsTrend";
import WarningDistributionHeatmap from "@/components/ecom/page2/WarningDistributionHeatmap";
import ErrorDistributionBars from "@/components/ecom/page2/ErrorDistributionBars";
import RegionMapCard from "@/components/ecom/page2/RegionMapCard";

function Page2Content() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900 dark:bg-neutral-950 dark:text-white">
      <div className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-white/20 dark:bg-neutral-950/95">
        <AppHeader />
      </div>

      <main className="flex-1 w-full">
        <div className="w-full">
          <div className="grid min-h-full w-full grid-cols-1 items-stretch divide-y divide-slate-200/70 overflow-hidden rounded-none border border-slate-200/70 bg-white/70 md:grid-cols-2 md:divide-x md:divide-y md:[grid-auto-rows:minmax(0,1fr)] dark:divide-white/15 dark:border-white/20 dark:bg-neutral-900/40">
            <Page2LineChart />
            <ErrorsWarningsTrend />
            <MetricsHeatmap />
            <WarningDistributionHeatmap />
            <ErrorDistributionBars />
            <RegionMapCard />
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-20 border-t border-slate-200/70 bg-white/90 backdrop-blur dark:border-white/20 dark:bg-neutral-950/95">
        <AppFooter />
      </div>
    </div>
  );
}

export default function Page2() {
  return (
    <Page2LineChartFilters>
      <Page2Content />
    </Page2LineChartFilters>
  );
}
