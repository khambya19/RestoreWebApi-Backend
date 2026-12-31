import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { footerColumns } from "@/lib/data/home";

export default function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-sm text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          <div className="col-span-2 text-white lg:col-span-1">
            <Logo light />
            <p className="mt-3 max-w-xs text-gray-300">Nepal&apos;s electronics-only peer-to-peer used marketplace. Safe, direct, local.</p>
          </div>
          {footerColumns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="font-semibold text-white">{title}</h2>
              <ul className="mt-3 space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>{href ? <Link href={href} className="hover:text-white hover:underline">{label}</Link> : label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-gray-700 pt-6 text-xs sm:flex-row">
          <p>© 2026 ReStore Nepal. Built for safe electronics exchange across Nepal.</p>
          <p className="flex items-center gap-1.5"><ShieldCheck aria-hidden className="size-4 text-emerald-400" /> Safe Meetup Protocol</p>
        </div>
      </div>
    </footer>
  );
}
