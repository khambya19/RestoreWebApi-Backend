"use client";

import { Search } from "lucide-react";
import Select from "@/components/ui/Select";
import { categories, type Category } from "@/lib/data/categories";
import { popularSearches } from "@/lib/data/listings";
import { scrollToResults, useMarketplace } from "./MarketplaceProvider";

export default function HeroSearch() {
  const { query, setQuery, category, setCategory, clearFilters } = useMarketplace();

  return (
    <>
      <form
        role="search"
        aria-label="Search listings"
        onSubmit={(e) => { e.preventDefault(); scrollToResults(); }}
        className="mt-6 grid gap-2 rounded-xl bg-white p-2 shadow-md shadow-gray-900/5 sm:grid-cols-[9.5rem_1fr_auto]"
      >
        <Select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value as Category | "")} className="bg-indigo-50">
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c.name}>{c.name}</option>)}
        </Select>
        <div className="relative">
          <Search aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
          <input
            type="search"
            aria-label="What are you looking for?"
            placeholder="Search items"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-11 w-full rounded-lg pl-9 pr-2 text-base outline-none placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-brand sm:text-sm"
          />
        </div>
        <button type="submit" className="h-11 cursor-pointer rounded-lg bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark">Search</button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-gray-600">Popular:</span>
        {popularSearches.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => { clearFilters(); setQuery(term); scrollToResults(); }}
            className="cursor-pointer rounded-full bg-white px-3 py-1.5 font-medium hover:text-brand"
          >
            {term}
          </button>
        ))}
      </div>
    </>
  );
}
