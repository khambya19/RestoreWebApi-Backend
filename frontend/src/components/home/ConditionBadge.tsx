import type { Listing } from "@/lib/data/listings";

const styles = {
  "Like New": "bg-green-100 text-green-800",
  Good: "bg-blue-100 text-blue-800",
  Fair: "bg-red-100 text-red-800",
};

export default function ConditionBadge({ listing, className = "" }: { listing: Listing; className?: string }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[listing.condition]} ${className}`}>
      {listing.condition}
      {listing.conditionNote && <span className="max-sm:hidden"> ({listing.conditionNote})</span>}
    </span>
  );
}
