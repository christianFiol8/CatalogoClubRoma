const links = [
  { href: "#catalogo", label: "Catálogo" },
  { href: "#como-comprar", label: "Cómo comprar" },
  { href: "#guia-de-tallas", label: "Guía de tallas" },
  { href: "#manifiesto", label: "Historia / Manifiesto" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-linea bg-carbon px-6 py-4">
      <a href="#inicio" className="font-display text-xl">
        Club Roma
      </a>
      <nav>
        <ul className="flex gap-6 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}