"use client";

import { SearchX } from "lucide-react";
import { allListings, recentListings } from "@/lib/data/listings";
import ListingCard from "./ListingCard";
import { useMarketplace } from "./MarketplaceProvider";
import SectionHeading from "./SectionHeading";

export default function RecentListings() {
  const { query, category, showAll, clearFilters } = useMarketplace();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filtering = words.length > 0 || category !== "";

  const items = filtering
    ? allListings.filter((item) => {
        const text = `${item.brand} ${item.type} ${item.title} ${item.category}`.toLowerCase();
        return (!category || item.category === category)
          && words.every((word) => text.includes(word));
      })
    : showAll ? allListings : recentListings;

  const heading = filtering
    ? { title: "Search results", text: `${items.length} ${items.length === 1 ? "item" : "items"} found`, action: "Clear filters" }
    : showAll
      ? { title: "All listings", text: `Showing ${items.length} items`, action: "Show less" }
      : { title: "Recently added", text: "Freshly submitted devices across Nepal inspected for authenticity", action: "View all" };

  return (
    <section id="browse" className="scroll-mt-24">
      <SectionHeading {...heading} onAction={() => clearFilters(!filtering && !showAll)} />
      {items.length > 0 ? (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => <ListingCard key={item.id} listing={item} />)}
        </ul>
      ) : (
        <div className="mt-5 rounded-xl bg-white px-4 py-12 text-center">
          <SearchX aria-hidden className="mx-auto size-8 text-brand" />
          <p className="mt-3 font-semibold">No items match your search</p>
          <p className="mt-1 text-sm text-gray-600">Try another word or category.</p>
        </div>
      )}
    </section>
  );
}
