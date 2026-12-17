import { sizeChart, sizeGuide } from "@/data/sizes";
import { whatsappLink } from "@/lib/whatsapp";

export default function SizeGuide() {
  const href = whatsappLink(undefined, sizeGuide.ctaMessage);
  const external = href.startsWith("http");

  return (
    <section id="guia-de-tallas" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-hueso/60">
            {sizeGuide.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase">
            {sizeGuide.title}
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-hueso/70">
            {sizeGuide.intro}
          </p>

          <div className="mt-8 border border-linea bg-superficie p-4">
            <p className="text-[10px] uppercase tracking-[0.15em] text-hueso/60">
              {sizeGuide.noteTitle}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-hueso/70">
              {sizeGuide.note}
            </p>
          </div>
        </div>

        <div>
          <div className="overflow-x-auto border border-linea">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <caption className="sr-only">
                Medidas por talla, en centímetros
              </caption>
              <thead className="bg-superficie text-[10px] uppercase tracking-[0.15em] text-hueso/60">
                <tr>
                  <th scope="col" className="px-4 py-3 font-normal">Talla / código</th>
                  <th scope="col" className="px-4 py-3 font-normal">Pecho (ancho sisa)</th>
                  <th scope="col" className="px-4 py-3 font-normal">Largo total</th>
                  <th scope="col" className="px-4 py-3 font-normal">Manga (caída)</th>
                  <th scope="col" className="px-4 py-3 font-normal">Ajuste sugerido</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((row) => (
                  <tr key={row.size} className="border-t border-linea">
                    <th scope="row" className="px-4 py-4 font-normal">
                      {row.size}{" "}
                      <span className="text-hueso/60">[{row.name}]</span>
                    </th>
                    <td className="px-4 py-4">{row.chest} cm</td>
                    <td className="px-4 py-4">{row.length} cm</td>
                    <td className="px-4 py-4">{row.sleeve} cm</td>
                    <td className="px-4 py-4">{row.height}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-sm text-xs text-hueso/70">{sizeGuide.help}</p>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="text-xs uppercase tracking-[0.15em] underline underline-offset-4"
            >
              {sizeGuide.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}