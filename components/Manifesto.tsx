import { manifesto } from "@/data/manifesto";
import { site } from "@/data/site";

export default function Manifesto() {
  return (
    <section id="manifiesto" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <figure className="flex flex-col justify-between gap-12 border border-linea bg-superficie p-8">
          <figcaption className="text-[10px] uppercase tracking-[0.2em] text-hueso/60">
            {manifesto.statementLabel}
          </figcaption>

          <blockquote className="font-display text-5xl italic leading-tight">
            “{site.tagline}.”
          </blockquote>

          <ul className="flex flex-col gap-1 border-t border-linea pt-4 text-[10px] uppercase tracking-[0.15em] text-hueso/60">
            {manifesto.statementMeta.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </figure>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-hueso/60">
            {manifesto.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase">
            {manifesto.title}
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-hueso/70">
            {manifesto.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}