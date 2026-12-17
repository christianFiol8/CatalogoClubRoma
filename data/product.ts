export type Product = {
  id: string;
  number: string;
  name: string;
  tag: string;
  description: string;
  color: string;
  fabric: string;
  sizes: string[];
  price?: number; // opcional: aún no hay precios confirmados
  image?: string; // opcional: aún no hay fotos finales
};

export const products: Product[] = [
  {
    id: "no-risk-no-story",
    number: "01",
    name: "Members Club",
    tag: "Primaria",
    description:
      "Algodón peinado de alto gramaje. Cuello grueso reforzado de 3.2 cm en ribete elástico. Impresión dorsal a gran escala con la consigna del club.",
    color: "Negro carbón",
    fabric: "280 GSM",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "members-only-billar",
    number: "02",
    name: "Members Only Billar",
    tag: "Gráfica",
    description:
      "Inspirada en las noches de billar del malecón de La Paz. Gráfica central al dorso en pigmento hueso mate sobre negro puro.",
    color: "Negro carbón",
    fabric: "280 GSM",
    sizes: ["S", "M", "L", "XL"],
  },
  // TODO: Pieza 03 — en el diseño aparece repetida la 02; confirmar con el cliente
  {
    id: "man-essential-boxy",
    number: "04",
    name: "Man Essential Boxy",
    tag: "Esencial",
    description:
      "La silueta fundamental. Proporciones amplias que caen rectas sin ceñirse. Bordado microscópico en hilo crudo sobre el pectoral izquierdo.",
    color: "Negro mate",
    fabric: "280 GSM",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "friends-and-family",
    number: "05",
    name: "Friends & Family",
    tag: "Archivo",
    description:
      "Creada originalmente para el círculo íntimo de fundadores en La Paz. Tiraje extra numerado con tipografía serigráfica editorial.",
    color: "Negro carbón",
    fabric: "280 GSM",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "hoodie-monogram",
    number: "06",
    name: "Hoodie Monogram",
    tag: "Abrigo",
    description:
      "French Terry 100% algodón. Caída arquitectónica, bolsa canguro reforzada con remaches ciegos y estampado dorsal curado al calor.",
    color: "Negro",
    fabric: "450 GSM French Terry",
    sizes: ["S", "M", "L", "XL"],
  },
];