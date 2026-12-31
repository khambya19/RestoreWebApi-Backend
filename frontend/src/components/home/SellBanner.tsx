import Link from "next/link";
import { CirclePlus } from "lucide-react";

export default function SellBanner() {
  return (
    <section className="relative flex flex-col gap-6 overflow-hidden rounded-2xl bg-brand p-6 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
      <span className="absolute -right-10 -top-6 size-72 rounded-full bg-white/10" />
      <div className="relative">
        <p className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">Instant Listing</p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Have an old device lying around?</h2>
        <p className="mt-2 max-w-md text-sm text-teal-50">Turn your unused phones, laptops, and gadgets into cash today. Connect with tech buyers across Nepal.</p>
      </div>
      <div className="relative text-center">
        <Link href="/register" className="flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-7 font-semibold text-brand hover:bg-teal-50 focus-visible:outline-white">
          <CirclePlus aria-hidden className="size-5" /> List it for free
        </Link>
        <p className="mt-2 text-xs text-teal-50">Takes less than 2 minutes • 0% commission</p>
      </div>
    </section>
  );
}
