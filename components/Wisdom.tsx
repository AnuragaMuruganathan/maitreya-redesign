import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { meditations, site, wisdom } from "@/lib/content";
import { wisdomImages } from "@/lib/images";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";
import { InstagramIcon } from "./icons";

// Each quote appears only here; the meditation panels no longer repeat them.
const quotes = meditations.map((m) => m.quote);

// Equal tiles in a checkerboard of quotes and photos (2 rows of 4 on desktop).
const q = quotes.map((x) => ({ kind: "quote" as const, ...x }));
const p = wisdomImages.map((x) => ({ kind: "image" as const, ...x }));
const tiles = [q[0], p[0], q[1], p[1], q[2], q[3], p[2], q[4]];

export default function Wisdom() {
  return (
    <section
      id="wisdom"
      aria-label="Teachings"
      className="section section-fit flex flex-col gap-[clamp(1.25rem,3vh,2.25rem)] bg-paper"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <TextReveal text={wisdom.title} className="display" />
          <Reveal delay={0.1}>
            <p className="mt-2 text-[1.1rem] text-sage-2">{wisdom.line}</p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-11 px-5">
            <InstagramIcon className="size-4" aria-hidden />
            {site.instagramHandle}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Reveal>
      </div>

      <Reveal className="lg:min-h-0 lg:flex-1">
        <ul className="grid grid-cols-2 gap-1 lg:h-full lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(0,1fr))]">
          {tiles.map((t, i) =>
            t.kind === "quote" ? (
              <li key={i} className="flex aspect-[4/5] flex-col justify-center bg-mist/60 p-[clamp(1rem,min(1.8vw,3vh),1.75rem)] text-ink lg:aspect-auto">
                <span className="block font-serif text-[2.2rem] leading-[0.6] text-maroon" aria-hidden>
                  “
                </span>
                <blockquote className="mt-2 text-[clamp(1rem,min(0.95rem+0.3vw,0.6rem+1.2vh),1.3rem)] leading-snug text-ink">{t.text}</blockquote>
                <p className="caps mt-3 text-xs text-sage-2">{t.by}</p>
              </li>
            ) : (
              <li key={i} className="relative aspect-[4/5] overflow-hidden lg:aspect-auto">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover object-[50%_25%]"
                />
              </li>
            ),
          )}
        </ul>
      </Reveal>
    </section>
  );
}
