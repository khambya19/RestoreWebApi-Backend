import { hero, trustPoints } from "@/lib/data/home";
import HeroCards from "./HeroCards";
import HeroSearch from "./HeroSearch";

export default function Hero() {
  return (
    <section className="rounded-2xl bg-gradient-to-r from-cyan-100/80 via-indigo-50 to-teal-50 p-5 sm:p-8 lg:p-10">
      <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand-dark">
            <span className="size-1.5 rounded-full bg-brand-dark" /> {hero.badge}
          </p>
          <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">{hero.title}</h1>
          <p className="mt-3 max-w-xl text-gray-700">{hero.text}</p>
          <HeroSearch />
        </div>
        <HeroCards />
      </div>

      <ul className="mt-8 grid gap-4 rounded-xl bg-white/70 p-4 sm:grid-cols-2 xl:grid-cols-4">
        {trustPoints.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand"><Icon aria-hidden className="size-5" /></span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-gray-600">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
