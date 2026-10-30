import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { sessions, site } from "@/lib/content";
import { img } from "@/lib/images";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";
import { WhatsAppIcon } from "./icons";

export default function Sessions() {
  const { oneToOne, online, invite, training } = sessions;
  return (
    <section
      id="sessions"
      aria-label="Sessions with Maitreya"
      className="section section-fit flex flex-col gap-[clamp(1.25rem,3vh,2.25rem)] bg-ivory"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <TextReveal text={sessions.title} className="display max-w-[14ch] lg:max-w-none" />
        <Reveal delay={0.15}>
          <p className="max-w-md font-serif text-[1.15rem] leading-snug text-sage-2 lg:text-right">“{sessions.quote}”</p>
        </Reveal>
      </div>

      <div className="grid gap-1 md:grid-cols-2 lg:min-h-0 lg:flex-1 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(0,1fr))]">
        {/* One-to-one: the anchor tile */}
        <Reveal className="relative min-h-[460px] overflow-hidden md:col-span-2 lg:row-span-2 lg:min-h-0">
          <Image
            src={img.oneToOne}
            alt="Maitreya guiding a one-to-one session"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-[clamp(1.25rem,2.4vw,2.25rem)] text-ivory">
            <h3 className="title">{oneToOne.title}</h3>
            <p className="max-w-md text-[1.05rem] leading-snug text-ivory">{oneToOne.line}</p>
            <ul className="flex flex-wrap gap-1">
              {oneToOne.points.map((p) => (
                <li key={p} className="rounded-full border border-ivory/35 px-3 py-1 text-[0.9rem]">
                  {p}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/20 pt-4">
              <p className="flex items-baseline gap-3">
                <span className="font-serif text-[1.8rem] leading-none">{oneToOne.price}</span>
                <span className="caps text-xs text-mist">{oneToOne.mode}</span>
              </p>
              <a href="#contact" className="btn btn-light min-h-11 px-5">
                Book a session
              </a>
            </div>
          </div>
        </Reveal>

        {/* Online meditation */}
        <Reveal delay={0.08} className="grid overflow-hidden bg-paper sm:grid-cols-2 md:col-span-2">
          <div className="relative min-h-[220px] lg:min-h-0">
            <Image
              src={img.online}
              alt="Maitreya meditating in a garden"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div className="flex flex-col justify-between gap-4 p-[clamp(1.1rem,2vw,1.75rem)]">
            <div>
              <h3 className="text-[1.45rem] leading-tight text-ink">{online.title}</h3>
              <p className="mt-2 leading-snug text-sage-2">{online.line}</p>
            </div>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-11 self-start px-5">
              <WhatsAppIcon className="size-4" aria-hidden />
              Join the group
            </a>
          </div>
        </Reveal>

        {/* Invite */}
        <Reveal delay={0.16} className="flex flex-col justify-end gap-4 bg-sage p-[clamp(1.1rem,2vw,1.75rem)] text-ivory">
          <div>
            <h3 className="text-[1.45rem] leading-tight">{invite.title}</h3>
            <p className="mt-1.5 text-[0.95rem] leading-snug text-ivory">{invite.line}</p>
          </div>
          <a href="#contact" className="caps link-underline flex min-h-11 items-center gap-2 self-start text-xs">
            Send an invitation <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Reveal>

        {/* Training */}
        <Reveal delay={0.24} className="relative min-h-[260px] overflow-hidden text-ivory lg:min-h-0">
          <Image
            src={img.training}
            alt=""
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-forest/60" />
          <div className="relative flex h-full flex-col justify-between gap-4 p-[clamp(1.1rem,2vw,1.75rem)]">
            <span className="caps self-start rounded-full bg-maroon px-3 py-1.5 text-xs text-ivory">{training.badge}</span>
            <div>
              <h3 className="text-[1.45rem] leading-tight">{training.title}</h3>
              <p className="mt-1 text-[0.95rem] leading-snug text-ivory">{training.line}</p>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="caps link-underline mt-1 inline-flex min-h-11 items-center gap-2 text-xs"
              >
                Join the waitlist <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
