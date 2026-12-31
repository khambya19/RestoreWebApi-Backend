import { steps } from "@/lib/data/home";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 text-center">
      <h2 className="text-xl font-bold tracking-tight sm:text-2xl">How ReStore Works</h2>
      <p className="mt-1 text-sm text-gray-600">A transparent peer-to-peer exchange designed to avoid scams and defective hardware</p>
      <ol className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
        {steps.map(({ title, text, icon: Icon, note }, i) => (
          <li key={title} className="flex flex-col items-center rounded-xl bg-white p-6">
            <span className="grid size-11 place-items-center rounded-full bg-brand font-semibold text-white">{i + 1}</span>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mb-4 mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            <p className="mt-auto flex items-center gap-1.5 text-xs font-semibold text-brand"><Icon aria-hidden className="size-4" /> {note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
