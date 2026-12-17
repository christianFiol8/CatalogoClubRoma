import { contact } from "@/data/contact";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { instagramLink } from "@/lib/instagram";
import SmartLink from "./SmartLink";

export default function Contact() {
  const channels = [
    {
      ...contact.whatsapp,
      href: site.whatsapp ? whatsappLink() : undefined,
    },
    {
      ...contact.instagram,
      title: site.instagram ? `@${site.instagram}` : "Instagram",
      href: instagramLink(),
    },
  ];

  return (
    <section id="contacto" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-hueso/60">
        {contact.eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl uppercase">{contact.title}</h2>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-hueso/70">
        {contact.intro}
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {channels.map((channel) => (
          <article
            key={channel.label}
            className="flex flex-col gap-4 border border-linea bg-superficie p-6"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-hueso/60">
              {channel.label}
            </p>
            <h3 className="font-display text-3xl">{channel.title}</h3>
            <p className="text-sm leading-relaxed text-hueso/70">
              {channel.description}
            </p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-linea pt-4 text-[10px] uppercase tracking-[0.15em]">
              {channel.href ? (
                <SmartLink href={channel.href} className="underline underline-offset-4">
                  {channel.cta}
                </SmartLink>
              ) : (
                <span className="text-hueso/60">{contact.unavailable}</span>
              )}
              <span className="text-hueso/60">{channel.note}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-4 border border-linea p-6 text-[10px] uppercase tracking-[0.15em] text-hueso/60 sm:grid-cols-2">
        <div>
          <p>{contact.delivery.local}</p>
          <p className="mt-1">{contact.delivery.localDetail}</p>
        </div>
        <p>
          {contact.delivery.national}:{" "}
          {site.carrier || contact.delivery.nationalFallback}
        </p>
      </div>
    </section>
  );
}