"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { meditationIntro, meditations, sessionPrice } from "@/lib/content";
import { img } from "@/lib/images";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";

export default function Meditation() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="meditation"
      aria-label="Meditation"
      className="section section-fit flex flex-col gap-[clamp(1.25rem,3vh,2.25rem)] bg-forest text-ivory"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <TextReveal text={meditationIntro.title} className="display" />
        <Reveal delay={0.15} className="max-w-md lg:text-right">
          <p className="font-serif text-[1.15rem] leading-snug text-mist">“{meditationIntro.quote}”</p>
          <p className="caps mt-2 text-xs text-ivory">Maitreya</p>
        </Reveal>
      </div>

      {/* panels open on click only, so tabbing or moving the mouse never reshapes the row */}
      <ul className="flex flex-col gap-1 lg:min-h-0 lg:flex-1 lg:flex-row">
        {meditations.map((m, i) => {
          const open = i === active;
          return (
            <li
              key={m.id}
              style={{ flexGrow: open ? 5 : 1 }}
              className={`group relative overflow-hidden transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-auto lg:basis-0 ${
                open ? "h-[480px]" : "h-[76px]"
              }`}
            >
              <Image
                src={img.meditations[m.id as keyof typeof img.meditations]}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`object-cover object-[50%_25%] transition-transform duration-[1.4s] ${open ? "scale-100" : "scale-110"}`}
              />
              <div
                className={`absolute inset-0 transition-colors duration-700 ${
                  open ? "bg-gradient-to-t from-forest via-forest/70 via-45% to-forest/5" : "bg-forest/65 group-hover:bg-forest/50"
                }`}
              />

              <button
                type="button"
                aria-expanded={open}
                aria-controls={`med-${m.id}`}
                tabIndex={open ? -1 : 0}
                onClick={() => setActive(i)}
                className={`absolute inset-0 flex cursor-pointer items-center gap-4 px-5 text-left lg:flex-col lg:items-start lg:justify-end lg:px-0 lg:py-6 ${
                  open ? "pointer-events-none opacity-0" : ""
                }`}
              >
                <span className="font-serif text-[1.5rem] leading-none lg:mx-auto lg:[writing-mode:vertical-rl] lg:rotate-180">
                  {m.name}
                </span>
                <span className="sr-only">: {m.technique}</span>
              </button>

              <div
                id={`med-${m.id}`}
                hidden={!open}
                className="absolute inset-x-0 bottom-0 p-[clamp(1.25rem,2.4vw,2.25rem)]"
              >
                <motion.div
                  key={open ? "open" : "closed"}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="flex max-w-xl flex-col gap-3"
                >
                  <h3 className="text-[clamp(2rem,1.4rem+1.8vw,3.2rem)] leading-none">{m.name}</h3>
                  <p className="text-[0.95rem] text-mist">{m.subtitle}</p>
                  <p className="text-[1.08rem] leading-snug text-ivory">{m.line}</p>
                  <ul className="flex flex-wrap gap-1">
                    {m.benefits.map((b) => (
                      <li key={b} className="rounded-full border border-ivory/35 px-3 py-1 text-[0.9rem]">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-1 border-t border-ivory/20 pt-4">
                    {m.priced ? (
                      <a href="#contact" className="btn btn-light min-h-11 px-5">
                        Book this journey · {sessionPrice.price}
                      </a>
                    ) : (
                      <a href="#contact" className="btn btn-ghost-light min-h-11 px-5">
                        Join a session
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
