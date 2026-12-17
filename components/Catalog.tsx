import { products } from "@/data/product";
import ProductCard from "./ProductCard";

export default function Catalog() {
  const total = String(products.length).padStart(2, "0");

  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-linea pb-6">
        <h2 className="font-display text-4xl uppercase">Catálogo de piezas</h2>
        <span className="text-xs uppercase tracking-[0.15em] text-hueso/60">
          [ {total} modelos ]
        </span>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}