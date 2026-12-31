"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authTabs } from "@/lib/data/auth";

// Where the highlight sits for each tab. The last tab is wider to fit "Forgot Password".
const highlight = ["left-0 w-[29%]", "left-[29%] w-[29%]", "left-[58%] w-[42%]"];

export default function AuthTabs() {
  const pathname = usePathname();
  const active = authTabs.findIndex((tab) => tab.href === pathname);

  return (
    <nav aria-label="Account forms" className="mb-5 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
      <div className="relative grid grid-cols-[29%_29%_42%] text-center text-sm font-semibold">
        {active >= 0 && (
          <span
            aria-hidden
            className={`absolute inset-y-0 rounded-full bg-gradient-to-r from-brand to-brand-dark shadow-md shadow-brand/30 transition-[left,width] duration-300 ease-out motion-reduce:transition-none ${highlight[active]}`}
          />
        )}
        {authTabs.map(({ label, href }, i) => (
          <Link
            key={href}
            href={href}
            aria-current={i === active ? "page" : undefined}
            className={`relative whitespace-nowrap rounded-full py-2.5 transition-colors duration-300 ${i === active ? "text-white" : "text-gray-600 hover:text-brand"}`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
