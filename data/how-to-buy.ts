import { site } from "./site";

// Si aún no hay paquetería definida, el texto se mantiene genérico
const shipping = site.carrier
  ? `vía ${site.carrier} asegurado`
  : "mediante paquetería asegurada";

export const howToBuy = {
  eyebrow: "Método de adquisición • Trato directo y personalizado",
  title: "Cómo comprar",
  intro:
    "Preservamos la intimidad de la experiencia artesanal. Sin pasarelas de pago impersonales ni cestas de compra automatizadas; atendemos cada solicitud directamente de persona a persona desde nuestro taller.",
  steps: [
    {
      number: "01",
      label: "Paso inicial",
      title: "Explora y elige",
      description:
        "Navega por nuestro catálogo de archivo superior. Selecciona la silueta, colorimetría deseada y coteja tus proporciones corporales en la guía técnica de tallas inferior.",
      note: "Revisión de corte boxy fit",
    },
    {
      number: "02",
      label: "Concierge",
      title: "Contacta al estudio",
      description:
        "Haz clic en el botón “Preguntar disponibilidad” de cualquier prenda. Abrirás un canal directo de WhatsApp donde confirmamos inventario exacto en tiempo real.",
      note: "Respuesta directa • La Paz, BCS",
    },
    {
      number: "03",
      label: "Logística",
      title: "Pago y entrega",
      description: `Coordinamos transferencia bancaria inmediata (SPEI). Para clientes en La Paz, BCS entregamos personalmente en mano; para envíos nacionales despachamos ${shipping}.`,
      note: "Entrega local o envío asegurado",
    },
  ],
};