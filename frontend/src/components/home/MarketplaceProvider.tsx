"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Category } from "@/lib/data/categories";

function useMarketplaceState() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [showAll, setShowAll] = useState(false);

  const clearFilters = (all = false) => {
    setQuery("");
    setCategory("");
    setShowAll(all);
  };

  return { query, setQuery, category, setCategory, showAll, clearFilters };
}

const MarketplaceContext = createContext<ReturnType<typeof useMarketplaceState> | null>(null);

// Shares search and category filters between the homepage sections.
export default function MarketplaceProvider({ children }: { children: ReactNode }) {
  return <MarketplaceContext value={useMarketplaceState()}>{children}</MarketplaceContext>;
}

export function useMarketplace() {
  const value = useContext(MarketplaceContext);
  if (!value) throw new Error("useMarketplace must be used inside MarketplaceProvider");
  return value;
}

export const scrollToResults = () => document.getElementById("browse")?.scrollIntoView();
