"use client";

import RegionWiseDataQualityMap from "@/components/ecommerce/RegionWiseDataQualityMap";

export default function RegionMapCard() {
  return (
    <section className="relative flex h-full flex-col p-6">
      <div className="mb-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/50">
          Region Quality
        </div>
        <div className="text-lg font-semibold text-slate-900 dark:text-white">
          Geographic Coverage
        </div>
      </div>

      <RegionWiseDataQualityMap />
    </section>
  );
}
