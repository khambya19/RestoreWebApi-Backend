import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";

export default function Select({ className = "", children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={`h-11 w-full cursor-pointer appearance-none rounded-lg pl-3 pr-8 text-base font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm ${className}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2" />
    </div>
  );
}
