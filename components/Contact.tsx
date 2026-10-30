import { MapPin, Phone } from "lucide-react";
import { contact, site } from "@/lib/content";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";
import ContactForm from "./ContactForm";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, XIcon } from "./icons";

const socials = [
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.social.x, label: "X", Icon: XIcon },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="section-fit grid lg:grid-cols-12"
    >
      <div className="flex flex-col gap-[clamp(1.5rem,5vh,2.5rem)] bg-sage px-[var(--gutter)] py-[var(--section-y)] text-ivory lg:col-span-5">
        <div>
          <TextReveal text={contact.title} className="display max-w-[12ch]" />
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-sm text-[1.08rem] leading-snug text-ivory">{contact.line}</p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="flex flex-col gap-5">
          <address className="flex items-start gap-3 not-italic leading-snug">
            <MapPin className="mt-1 size-4 shrink-0 text-mist" aria-hidden />
            <span>
              {site.address.street}
              <br />
              {site.address.locality}, {site.address.region}, {site.address.country}
            </span>
          </address>
          <div className="flex items-start gap-3">
            <Phone className="mt-3.5 size-4 shrink-0 text-mist" aria-hidden />
            <div className="flex flex-col">
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="link-underline inline-flex min-h-11 items-center self-start">
                  {p.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-light min-h-11 px-5">
              <WhatsAppIcon className="size-4" aria-hidden />
              WhatsApp
            </a>
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-ivory/30 transition-colors hover:bg-ivory hover:text-sage"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </Reveal>

      </div>

      <div className="flex flex-col justify-center bg-paper px-[var(--gutter)] py-[var(--section-y)] lg:col-span-7 lg:py-[clamp(1rem,3.5vh,4rem)]">
        <div className="border border-sage/15 bg-ivory p-[clamp(1.25rem,min(3vw,4.5vh),2.75rem)]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
