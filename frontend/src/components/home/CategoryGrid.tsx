"use client";

import { categories } from "@/lib/data/categories";
import { scrollToResults, useMarketplace } from "./MarketplaceProvider";
import SectionHeading from "./SectionHeading";

export default function CategoryGrid() {
  const { category, setCategory, clearFilters } = useMarketplace();

  return (
    <section id="categories" className="scroll-mt-24">
      <SectionHeading
        title="Browse by category"
        text="Explore 5,000+ verified electronics listed across Nepal"
        action="All categories"
        onAction={() => { clearFilters(true); scrollToResults(); }}
      />
      <div className="mt-5 grid grid-cols-3 gap-3 lg:grid-cols-9">
        {categories.map(({ name, icon: Icon, count }) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => { setCategory(category === name ? "" : name); scrollToResults(); }}
            className={`flex min-w-0 cursor-pointer flex-col items-center rounded-xl border bg-white px-1 py-4 transition-colors hover:border-brand ${category === name ? "border-brand" : "border-transparent"}`}
          >
            <span className="grid size-11 place-items-center rounded-lg bg-brand/10 text-brand"><Icon aria-hidden className="size-5" /></span>
            <span className="mt-2.5 text-sm font-semibold">{name}</span>
            <span className="mt-0.5 text-xs text-gray-600">{count} items</span>
          </button>
        ))}
      </div>
    </section>
  );
}
