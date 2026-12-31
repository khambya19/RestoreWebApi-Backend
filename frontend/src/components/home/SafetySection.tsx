import { Check, ShieldCheck } from "lucide-react";
import { safetyTips } from "@/lib/data/home";

export default function SafetySection() {
  return (
    <section id="safety" className="grid scroll-mt-24 gap-6 rounded-2xl bg-green-100/60 p-5 sm:p-8 lg:grid-cols-[1fr_2fr]">
      <div>
        <span className="grid size-12 place-items-center rounded-xl bg-green-700 text-white"><ShieldCheck aria-hidden className="size-6" /></span>
        <h2 className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">Stay safe on ReStore</h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          ReStore is built for local meetups. Following these simple community guidelines helps keep every transaction safe and genuine.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {safetyTips.map(({ title, text }) => (
          <li key={title} className="flex gap-3 rounded-xl bg-white p-4">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-green-100 text-green-700"><Check aria-hidden className="size-4" /></span>
            <div>
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
