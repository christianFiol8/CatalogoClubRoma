import { howToBuy } from "@/data/how-to-buy";

export default function HowToBuy() {
  return (
    <section id="como-comprar" className="border-y border-linea bg-superficie">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs uppercase tracking-[0.2em] text-hueso/60">
          {howToBuy.eyebrow}
        </p>
        <h2 className="mt-4 font-display text-4xl uppercase">
          {howToBuy.title}
        </h2>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-hueso/70">
          {howToBuy.intro}
        </p>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {howToBuy.steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col gap-4 border border-linea bg-carbon p-6"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl">{step.number}</span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-hueso/60">
                  {step.label}
                </span>
              </div>
              <h3 className="font-display text-xl uppercase">{step.title}</h3>
              <p className="text-sm leading-relaxed text-hueso/70">
                {step.description}
              </p>
              <p className="mt-auto border-t border-linea pt-4 text-[10px] uppercase tracking-[0.15em] text-hueso/60">
                {step.note}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}