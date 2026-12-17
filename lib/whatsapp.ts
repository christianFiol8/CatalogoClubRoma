import { site } from "@/data/site";
import type { Product } from "@/data/product";

export function whatsappLink(
  product?: Product,
  customMessage?: string,
): string {
  // Mientras no haya número, el botón lleva a la sección de contacto
  if (!site.whatsapp) return "#contacto";

  const message =
    customMessage ??
    (product
      ? `Hola, me interesa la pieza "${product.name}". ¿Tienen disponibilidad?`
      : "Hola, me gustaría información sobre el catálogo.");

  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}