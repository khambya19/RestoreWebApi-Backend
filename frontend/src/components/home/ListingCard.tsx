import Image from "next/image";
import { formatPrice, type Listing } from "@/lib/data/listings";
import ConditionBadge from "./ConditionBadge";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <li className="flex min-w-0 flex-col rounded-xl bg-white p-2.5 shadow-sm sm:p-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
        <Image src={listing.image} alt={listing.title} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
        <ConditionBadge listing={listing} className="absolute left-2 top-2" />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <span className="truncate text-gray-600">{listing.brand} • {listing.type}</span>
        <span className="rounded bg-indigo-50 px-2 py-0.5 text-indigo-900 max-sm:hidden">{listing.pricing}</span>
      </div>
      <h3 title={listing.title} className="mt-1.5 truncate text-sm font-semibold sm:text-base">{listing.title}</h3>
      <p className="mt-0.5 font-bold text-brand sm:text-lg">{formatPrice(listing.price)}</p>

      <p className="mt-3 text-xs text-gray-600">{listing.postedAgo}</p>
    </li>
  );
}
