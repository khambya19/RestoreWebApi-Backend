import Link from "next/link";
import { RefreshCcwDot } from "lucide-react";

export default function Logo({ tagline, light }: { tagline?: string; light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg bg-brand text-white">
        <RefreshCcwDot aria-hidden className="size-5" />
      </span>
      <span>
        <span className="block text-xl font-bold leading-tight tracking-tight">
          Re<span className={light ? "" : "text-brand"}>Store</span>
        </span>
        {tagline && <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-gray-500 sm:block">{tagline}</span>}
      </span>
    </Link>
  );
}
