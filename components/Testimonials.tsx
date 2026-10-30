"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { community, site, testimonials } from "@/lib/content";
import { bg, img } from "@/lib/images";
import Backdrop from "./Backdrop";
import { GoogleIcon } from "./icons";

const INTERVAL = 7000;

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  // once the visitor picks a testimonial, stop advancing for good
  const [chosen, setChosen] = useState(false);
  // pauses while the pointer or keyboard focus is inside the section
  const playing = !hovered && !reduce && !chosen;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(
      () => setIndex((i) => (i + 1) % testimonials.length),
      INTERVAL,
    );
    return () => clearTimeout(t);
  }, [playing, index]);

  const go = (d: number) => {
    setChosen(true);
    setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  };
  const t = testimonials[index];

  return (
    <section
      id="voices"
      aria-roledescription="carousel"
      aria-label="What students say"
      className="section section-fit relative isolate flex min-h-[600px] flex-col items-center justify-center overflow-hidden text-ivory lg:min-h-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <Backdrop src={bg.voices} className="object-[50%_55%]" tint="bg-forest/80" />

      {/* Framed photos at the edges (wide screens only) */}
      {img.voicesSide.map((src, i) => (
        <div
          key={i}
          aria-hidden
          className={`absolute top-1/2 hidden w-[clamp(9rem,13vw,13rem)] -translate-y-1/2 bg-ivory p-1.5 shadow-2xl shadow-forest/60 xl:block ${
            i === 0
              ? "left-[var(--gutter)] -rotate-3"
              : "right-[var(--gutter)] rotate-3"
          }`}
        >
          <div className="relative aspect-[3/4]">
            <Image
              src={src}
              alt=""
              fill
              sizes="210px"
              className="object-cover"
            />
          </div>
        </div>
      ))}

      <div className="flex w-full max-w-3xl flex-1 flex-col items-center justify-center text-center">
        <h2 className="caps mb-6 text-xs text-mist">Voices from the circle</h2>
        <span
          className="text-[clamp(4rem,3rem+4vw,7rem)] leading-[0.6] text-mist/60"
          aria-hidden
        >
          “
        </span>
        <div className="grid w-full" aria-live={playing ? "off" : "polite"}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`Testimonial from ${t.name}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.35 } }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="col-start-1 row-start-1"
            >
              <blockquote className="text-[clamp(1.5rem,1rem+1.5vw,2.5rem)] leading-[1.2]">
                {t.quote}
              </blockquote>
              <figcaption className="caps mt-6 text-mist">
                — {t.name}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-[clamp(1.5rem,4vh,2.5rem)] flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ivory/35 transition-colors hover:bg-ivory hover:text-sage"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <div className="flex items-center gap-1 px-2">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setChosen(true);
                  setIndex(i);
                }}
                aria-label={`Show testimonial from ${item.name}`}
                aria-current={i === index}
                className="grid h-11 w-7 cursor-pointer place-items-center"
              >
                <span
                  className={`block h-px transition-all duration-500 ${i === index ? "w-6 bg-ivory" : "w-3 bg-ivory/40"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ivory/35 transition-colors hover:bg-ivory hover:text-sage"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:gap-2">
        <div className="flex items-center gap-3">
          <span className="flex -space-x-3">
            {img.community.map((src, i) => (
              <span
                key={i}
                className="relative size-11 overflow-hidden rounded-full ring-2 ring-forest"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
            ))}
          </span>
          <span className="max-w-[14rem] text-left text-[0.92rem] leading-snug text-ivory">
            {community.line}
          </span>
        </div>
        <a
          href={site.reviews.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 border border-ivory/25 bg-forest/40 px-5 py-3 backdrop-blur-sm transition-colors hover:bg-forest/70"
        >
          <GoogleIcon className="size-5" aria-hidden />
          <span className="flex flex-col text-left leading-tight">
            <span className="text-[1.05rem]">
              {site.reviews.count} Google reviews
            </span>
            <span className="caps text-xs text-mist">
              Read · write a review
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
