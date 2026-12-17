import type { Product } from "@/data/product";
import { whatsappLink } from "@/lib/whatsapp";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(price);

export default function ProductCard({ product }: { product: Product }) {
  const href = whatsappLink(product);
  const external = href.startsWith("http");

  return (
    <article className="flex flex-col border border-linea bg-superficie">
      <div className="flex justify-between gap-4 border-b border-linea px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-hueso/60">
        <span>
          Pieza No. {product.number} • {product.tag}
        </span>
        <span>{product.fabric}</span>
      </div>

      <div className="relative aspect-[4/5] bg-carbon">
        <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.15em] text-hueso/60">
          {product.color}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl">{product.name}</h3>
          <span className="text-sm text-hueso/70">
            {product.price !== undefined
              ? formatPrice(product.price)
              : "Consultar"}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-hueso/70">
          {product.description}
        </p>

        <ul className="flex gap-2">
          {product.sizes.map((size) => (
            <li key={size} className="border border-linea px-2 py-1 text-xs">
              {size}
            </li>
          ))}
        </ul>

        <a
          href={href}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className="mt-auto border border-hueso px-4 py-3 text-center text-xs uppercase tracking-[0.15em]"
        >
          Preguntar disponibilidad
        </a>
      </div>
    </article>
  );
}