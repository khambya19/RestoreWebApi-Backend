import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { featuredListings, formatPrice } from "@/lib/data/listings";
import ConditionBadge from "./ConditionBadge";

const positions = ["right-0 top-0 z-10", "left-0 top-32", "bottom-0 right-6 z-10"];

export default function HeroCards() {
  return (
    <ul className="relative hidden h-96 lg:block">
      {featuredListings.map((item, i) => (
        <li key={item.id} className={`absolute w-64 rounded-xl bg-white p-3.5 shadow-lg shadow-gray-900/10 ${positions[i]}`}>
          <div className="flex items-center justify-between gap-2">
            <ConditionBadge listing={item} />
            <span className="flex items-center gap-1 text-xs text-gray-600">
              {item.detail === "Verified" && <BadgeCheck aria-hidden className="size-3.5 text-brand" />}
              {item.detail}
            </span>
          </div>
          <div className="mt-2.5 flex gap-3">
            <Image src={item.image} alt="" width={64} height={64} className="size-16 rounded-lg object-cover" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{item.title}</p>
              <p className="font-bold text-brand">{formatPrice(item.price)}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
