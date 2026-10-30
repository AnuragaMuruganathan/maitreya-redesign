import Image from "next/image";
import { experience } from "@/lib/content";
import { experienceImages } from "@/lib/images";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";

// Bento placement on desktop: one anchor tile, four squares, two wide tiles.
const layout: Record<string, string> = {
  fire: "col-span-2 row-span-2",
  chakras: "",
  mandala: "",
  sound: "",
  satsang: "",
  nature: "col-span-2",
  movement: "col-span-2",
};

// Keep the subject in frame when a portrait photo fills a wide tile.
const focus: Record<string, string> = {
  nature: "object-[50%_30%]",
  movement: "object-[50%_80%]",
};

export default function Experience() {
  return (
    <section
      id="experience"
      aria-label="What happens on retreat"
      className="section section-fit flex flex-col gap-[clamp(1.25rem,3vh,2.25rem)] bg-paper"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <TextReveal text={experience.title} className="display max-w-[16ch]" />
        <Reveal delay={0.15}>
          <p className="max-w-md text-[1.1rem] leading-snug text-sage-2 lg:text-right">{experience.line}</p>
        </Reveal>
      </div>

      <Reveal className="lg:min-h-0 lg:flex-1">
        <ul className="grid auto-rows-[200px] grid-cols-2 gap-1 sm:auto-rows-[230px] lg:h-full lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(0,1fr))]">
          {experience.items.map((item) => (
            <li key={item.id} className={`relative overflow-hidden text-ivory ${layout[item.id]}`}>
              <Image
                src={experienceImages[item.id]}
                alt=""
                fill
                placeholder="blur"
                sizes={item.id === "fire" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className={`object-cover ${focus[item.id] ?? ""}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-[clamp(0.9rem,1.6vw,1.5rem)]">
                <h3 className={item.id === "fire" ? "title" : "text-[1.3rem] leading-tight"}>{item.title}</h3>
                <p className={`leading-snug text-ivory ${item.id === "fire" ? "max-w-sm text-[1.02rem]" : "hidden text-[0.88rem] sm:block"}`}>
                  {item.line}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
