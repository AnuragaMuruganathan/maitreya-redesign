import Image from "next/image";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { hero, site } from "@/lib/content";
import { bg, img } from "@/lib/images";
import Backdrop from "./Backdrop";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";
import { WhatsAppIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Welcome"
      className="section section-fit relative isolate grid gap-8 overflow-hidden text-ivory lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-[clamp(2rem,4vw,4.5rem)]"
    >
      <Backdrop
        src={bg.hero}
        eager
        className="object-[50%_40%]"
        tint="bg-gradient-to-r from-forest/95 via-forest/85 to-forest/60"
      />

      <div className="flex flex-col justify-center lg:col-span-7">
        <TextReveal
          as="h1"
          text="Maitreya"
          className="text-[clamp(4.2rem,2rem+9vw,10rem)] leading-[0.86] tracking-[-0.025em] text-ivory"
        />
        <Reveal delay={0.25} className="mt-[clamp(1rem,2.4vh,1.6rem)] flex items-center gap-5">
          <span className="h-px w-[clamp(2.5rem,6vw,6rem)] bg-mist" aria-hidden />
          <p className="caps text-[clamp(0.85rem,0.6rem+0.7vw,1.3rem)] tracking-[0.5em] text-mist">Heartfulness</p>
        </Reveal>

        <Reveal delay={0.4} className="mt-[clamp(1.25rem,3vh,2.25rem)] max-w-xl">
          <p className="font-serif text-[clamp(1.35rem,1rem+1vw,2rem)] leading-snug">{site.tagline}</p>
          <p className="mt-2 text-[1.05rem] text-ivory">{hero.lead}</p>
        </Reveal>

        <Reveal delay={0.55} className="mt-[clamp(1.25rem,3vh,2rem)] flex flex-wrap gap-2">
          <a href="#retreats" className="btn btn-light">
            Explore retreats
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
            <WhatsAppIcon className="size-4" aria-hidden />
            WhatsApp
          </a>
        </Reveal>
      </div>

      <Reveal
        delay={0.15}
        y={40}
        className="relative aspect-square overflow-hidden rounded-t-[999px] ring-1 ring-ivory/20 sm:aspect-[4/5] lg:col-span-5 lg:aspect-auto lg:h-full"
      >
        <Image
          src={img.hero}
          alt="Maitreya with hands in prayer among Bali greenery"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-[50%_18%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest/90 to-transparent" />

        {/* Next retreat card */}
        <a
          href="#retreats"
          className="group absolute inset-x-4 bottom-4 flex items-center gap-4 border border-ivory/25 bg-forest/60 p-3 pr-4 backdrop-blur-md transition-colors hover:bg-forest/80 lg:inset-x-6 lg:bottom-6"
        >
          <span className="relative size-16 shrink-0 overflow-hidden">
            <Image src={img.upcoming} alt="" fill sizes="64px" className="object-cover" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="caps flex items-center gap-2 text-xs text-mist">
              <CalendarDays className="size-3.5" aria-hidden />
              {hero.upcoming.label}
            </span>
            <span className="font-serif text-[1.2rem] leading-tight">{hero.upcoming.title}</span>
            <span className="line-clamp-2 text-[0.85rem] text-ivory">{hero.upcoming.meta}</span>
          </span>
          <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </a>
      </Reveal>
    </section>
  );
}
