import { footer } from "@/data/footer";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { instagramLink } from "@/lib/instagram";
import SmartLink from "./SmartLink";

const START_YEAR = 2025;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const years =
    currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : `${START_YEAR}`;

  // Solo se muestran los canales que ya tienen datos reales
  const channels = [
    { label: "WhatsApp", href: site.whatsapp ? whatsappLink() : undefined },
    {
      label: site.instagram ? `@${site.instagram}` : "Instagram",
      href: instagramLink(),
    },
  ].filter((channel) => channel.href);

  return (
    <footer className="border-t border-linea bg-superficie">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-2xl italic">{site.brand}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-hueso/70">
            {footer.description}
          </p>
        </div>

        <nav aria-label="Pie de página">
          <p className="text-[10px] uppercase tracking-[0.2em] text-hueso/60">
            {footer.exploreTitle}
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-hueso/70">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-hueso">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-hueso/60">
            {footer.contactTitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-hueso/70">
            {footer.contactText}
          </p>

          {channels.length > 0 && (
            <ul className="mt-6 flex flex-col gap-2 text-xs uppercase tracking-[0.15em]">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <span className="text-hueso/60">{footer.priorityLabel}: </span>
                  <SmartLink
                    href={channel.href}
                    className="underline underline-offset-4"
                  >
                    {channel.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-linea">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-6 py-6 text-[10px] uppercase tracking-[0.15em] text-hueso/60">
          <p>
            © {years} {footer.legalName}. {footer.rights}
          </p>
          <p>
            {footer.location} {footer.coordinates} • {footer.edition}
          </p>
        </div>
      </div>
    </footer>
  );
}