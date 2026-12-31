"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "Categories", href: "/#categories" },
  { label: "Listings", href: "/#browse" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Safety", href: "/#safety" },
];

// One header for the landing page and the login, register and forgot password pages.
export default function SiteHeader() {
  const onLogin = usePathname() === "/login";

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200/80 bg-white/90 shadow-sm shadow-gray-900/5 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo tagline="Nepal Electronics Hub" />

        <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium text-gray-600 md:flex">
          {links.map(({ label, href }) => (
            <Link key={href} href={href} className="rounded-full px-3.5 py-2 transition-colors hover:bg-brand/10 hover:text-brand">
              {label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Account" className="flex items-center gap-2 text-sm font-semibold">
          <Link
            href="/login"
            aria-current={onLogin ? "page" : undefined}
            className={`rounded-full border px-3.5 py-2 transition-colors sm:px-5 ${
              onLogin ? "border-brand bg-brand/10 text-brand" : "border-gray-300 hover:border-brand hover:text-brand"
            }`}
          >
            Login
          </Link>
          <Link
            href="/register"
            className="group flex items-center gap-1.5 rounded-full border border-transparent bg-gradient-to-r from-brand to-brand-dark px-3.5 py-2 text-white shadow-md shadow-brand/25 transition-shadow hover:shadow-lg hover:shadow-brand/40 sm:px-5"
          >
            Register <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 max-sm:hidden" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
