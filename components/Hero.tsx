import { site } from "@/data/site";

export default function Hero() {
  const { hero } = site;

  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-hueso/60">
          {hero.eyebrow}
        </p>
        <h1 className="mt-6 font-display text-6xl uppercase">{site.brand}</h1>
        <p className="mt-2 font-display text-2xl italic">“{site.tagline}”</p>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-hueso/70">
          {hero.description}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="#catalogo"
            className="bg-papel px-6 py-3 text-xs uppercase tracking-[0.15em] text-carbon"
          >
            {hero.cta}
          </a>
          <span className="text-xs uppercase tracking-[0.15em] text-hueso/60">
            {hero.edition}
          </span>
        </div>
      </div>

      <div className="relative aspect-[4/5] border border-linea bg-superficie">
        <p className="absolute bottom-4 left-4 font-display text-2xl">
          {hero.caption}
        </p>
      </div>

      <div className="flex flex-wrap justify-between gap-4 border-t border-linea pt-6 text-xs uppercase tracking-[0.15em] text-hueso/60 md:col-span-2">
        <span>{hero.fabric}</span>
        <span>{hero.availability}</span>
      </div>
    </section>
  );
}