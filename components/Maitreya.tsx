import Image from "next/image";
import { maitreya } from "@/lib/content";
import { img } from "@/lib/images";
import TextReveal from "./motion/TextReveal";
import { ImageReveal, Reveal } from "./motion/Reveal";

export default function Maitreya() {
  return (
    <section
      id="maitreya"
      aria-label="About Maitreya"
      className="section section-fit grid gap-8 bg-sage text-ivory lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-[clamp(2rem,4vw,4.5rem)]"
    >
      <ImageReveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:aspect-auto lg:h-full">
        <Image
          src={img.portrait}
          alt="Portrait of Maitreya"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="object-cover object-[50%_30%]"
        />
        <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-forest/85 to-transparent px-6 pb-5 pt-16 font-serif text-[clamp(1.15rem,0.9rem+0.7vw,1.6rem)] leading-snug">
          “{maitreya.quote}”
          <span className="caps mt-2 block font-sans text-xs text-mist">Maitreya</span>
        </p>
      </ImageReveal>

      <div className="flex flex-col justify-center gap-[clamp(1rem,3.2vh,2.5rem)] lg:col-span-7">
        <div>
          <p className="caps mb-3 text-xs text-mist">Maitreya</p>
          <TextReveal
            text={maitreya.title}
            className="max-w-[24ch] text-[clamp(2rem,min(1.2rem+2.3vw,0.4rem+5.6vh),3.6rem)] leading-[1.04]"
            stagger={0.035}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-[1.08rem] leading-snug text-ivory">
              Blessed by the masters, sharing the gift of meditation for almost two decades.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <ol className="grid gap-5 border-t border-ivory/20 pt-5 sm:grid-cols-3">
            {maitreya.journey.map((step) => (
              <li key={step.place} className="flex flex-col gap-1.5">
                <span className="caps text-xs text-mist">{step.place}</span>
                <p className="text-[1rem] leading-snug text-ivory">{step.line}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-5 border-t border-ivory/20 pt-5 sm:grid-cols-[1.5fr_1fr]">
          <div className="flex flex-col gap-2">
            <p className="caps text-xs text-mist">Teaching across</p>
            <ul className="flex flex-wrap gap-1">
              {maitreya.places.map((p) => (
                <li key={p} className="rounded-full border border-ivory/30 px-3 py-1 text-[0.9rem]">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <p className="caps text-xs text-mist">Inspired by</p>
            <p className="font-serif text-[1.15rem] leading-snug">{maitreya.influences.join(" · ")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
