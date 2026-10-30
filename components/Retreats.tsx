"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { retreats, retreatsIntro, site } from "@/lib/content";
import { img, venue } from "@/lib/images";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";
import { WhatsAppIcon } from "./icons";

export default function Retreats() {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const retreat = retreats[index];
  const photos = img.retreats[retreat.id as keyof typeof img.retreats];

  function onTabKey(e: React.KeyboardEvent) {
    const last = retreats.length - 1;
    let next = index;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      id="retreats"
      aria-label="Retreats"
      className="section section-fit flex flex-col gap-[clamp(1rem,2.4vh,2.25rem)] bg-ivory"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <TextReveal text={retreatsIntro.title} className="display" />
          <Reveal delay={0.15}>
            <p className="mt-2 font-serif text-[1.15rem] text-sage-2">“{retreatsIntro.quote}”</p>
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label="Retreat types"
          className="flex"
          onKeyDown={onTabKey}
        >
          {retreats.map((r, i) => {
            const selected = i === index;
            return (
              <button
                key={r.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${r.id}`}
                aria-selected={selected}
                aria-controls={`panel-${r.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(i)}
                className={`caps relative min-h-12 flex-1 cursor-pointer border-b px-3 text-xs transition-colors duration-300 sm:flex-none sm:px-5 ${
                  selected ? "border-sage/20 text-ink" : "border-sage/20 text-sage-2 hover:text-ink"
                }`}
              >
                {r.tab}
                {selected && (
                  <motion.span
                    layoutId="retreat-tab"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-maroon"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={retreat.id}
          id={`panel-${retreat.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${retreat.id}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-1 md:grid-cols-2 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]"
        >
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[440px] lg:col-span-3 lg:min-h-0">
            <Image
              src={photos[0]}
              alt={retreat.title}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[clamp(0.5rem,1.8vh,1.5rem)] bg-paper p-[clamp(1rem,min(2vw,2.6vh),1.75rem)] lg:col-span-5">
            <div>
              <h3 className="title text-ink">{retreat.title}</h3>
              <p className="mt-2 text-[1.05rem] leading-snug text-sage-2">{retreat.line}</p>
            </div>
            <dl className="grid grid-cols-2 border-t border-sage/20">
              {retreat.facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`flex flex-col gap-1 border-b border-sage/20 py-[clamp(0.35rem,1vh,0.75rem)] ${i % 2 === 0 ? "pr-4" : "border-l pl-4"}`}
                >
                  <dt className="caps text-xs text-sage-2">{f.label}</dt>
                  <dd className="text-[1.05rem] leading-tight text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            {/* one row on desktop: the ask button drops to an icon so long CTAs never wrap */}
            <div className="flex flex-wrap gap-2 lg:flex-nowrap">
              <a href="#contact" className="btn btn-solid lg:min-w-0 lg:flex-1 lg:px-4 lg:tracking-[0.12em]">
                {retreat.cta}
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost lg:w-12 lg:shrink-0 lg:px-0" aria-label="Ask on WhatsApp">
                <WhatsAppIcon className="size-4" aria-hidden />
                <span className="lg:hidden">Ask</span>
              </a>
            </div>
          </div>

          {retreat.schedule ? (
            <ol className="flex flex-col bg-paper p-[clamp(1rem,min(2vw,3vh),1.75rem)] md:col-span-2 lg:col-span-4 lg:justify-between">
              {retreat.schedule.map((s) => (
                <li
                  key={s.time}
                  className="grid grid-cols-[4.2rem_1fr] items-baseline gap-3 border-b border-sage/15 py-[clamp(0.3rem,1.1vh,0.625rem)] first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="caps text-xs text-maroon">{s.time}</span>
                  <span className="leading-snug text-ink">
                    {s.title}
                    {s.note && <span className="block text-[0.88rem] text-sage-2">{s.note}</span>}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <div className="grid grid-cols-2 gap-1 md:col-span-2 lg:col-span-4">
              {photos.slice(1).map((p, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden lg:aspect-auto lg:min-h-0">
                  <Image
                    src={p}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 16vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Reveal>
        <ul className="grid grid-cols-2 gap-1 lg:grid-cols-4">
          {venue.map((v) => (
            <li key={v.label} className="relative aspect-[16/10] overflow-hidden text-ivory lg:aspect-auto lg:h-[clamp(80px,12vh,170px)]">
              <Image
                src={v.src}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 23vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <p className="font-serif text-[1.15rem] leading-tight">{v.label}</p>
                <p className="text-[0.85rem] leading-snug text-ivory">{v.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
