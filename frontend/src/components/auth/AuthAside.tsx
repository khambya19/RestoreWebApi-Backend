import { Check, Laptop, ShieldCheck, Smartphone, UserRound } from "lucide-react";
import { authPoints } from "@/lib/data/auth";

export default function AuthAside() {
  return (
    <aside className="hidden bg-gradient-to-br from-brand to-brand-dark p-10 text-white lg:block xl:p-14">
      <div className="mx-auto max-w-lg">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-sm">
          <span className="size-2 rounded-full bg-emerald-400" /> Nepal&apos;s 100% Dedicated Electronics Exchange
        </p>
        <p className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight">Trade used electronics safely.</p>
        <p className="mt-4 text-teal-50">
          Join tech enthusiasts across Nepal buying and selling verified smartphones, laptops, cameras, and audio gear.
        </p>

        <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl shadow-black/10">
          <div aria-hidden className="relative flex items-center justify-center gap-4 py-8">
            <span className="grid size-14 place-items-center rounded-full bg-slate-200 text-brand-dark"><UserRound className="size-8" /></span>
            <Laptop className="size-20" strokeWidth={1.25} />
            <Smartphone className="size-14" strokeWidth={1.25} />
            <span className="grid size-14 place-items-center rounded-full bg-slate-200 text-brand-dark"><UserRound className="size-8" /></span>
            <span className="absolute bottom-3 grid size-11 place-items-center rounded-full border-2 border-white bg-green-700"><ShieldCheck className="size-6" /></span>
          </div>
          <div className="mt-2 flex justify-between gap-3 border-t border-white/15 pt-4 text-sm">
            <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-400" /> Physical inspection protocol</span>
            <span className="font-semibold">Zero upfront advance</span>
          </div>
        </div>

        <ul className="mt-8 space-y-5">
          {authPoints.map(({ title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-emerald-300/40 bg-emerald-400/15 text-emerald-300"><Check aria-hidden className="size-4" /></span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-teal-50">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-between border-t border-white/15 pt-5 text-sm">
          <span>© 2026 ReStore Nepal</span>
          <span className="flex items-center gap-1.5 text-emerald-300"><ShieldCheck aria-hidden className="size-4" /> Safe Meetup Protocol</span>
        </div>
      </div>
    </aside>
  );
}
