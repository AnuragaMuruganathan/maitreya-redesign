import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gallery, site } from "@/lib/content";
import { galleryRows } from "@/lib/images";
import TextReveal from "./motion/TextReveal";
import { Reveal } from "./motion/Reveal";
import { InstagramIcon } from "./icons";

export default function Gallery() {
  return (
    <section
      id="gallery"
      aria-label="Gallery"
      className="section section-fit flex flex-col gap-[clamp(1.25rem,3vh,2.25rem)] bg-mist/50 !px-0"
    >
      <div className="flex flex-col gap-3 px-[var(--gutter)] lg:flex-row lg:items-end lg:justify-between">
        <div>
          <TextReveal text={gallery.title} className="display" />
          <Reveal delay={0.1}>
            <p className="mt-2 text-[1.1rem] text-sage-2">{gallery.line}</p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-11 items-center gap-3 text-[1.1rem] text-ink"
          >
            <InstagramIcon className="size-5" aria-hidden />
            <span className="link-underline">{site.instagramHandle}</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>
      </div>

      <div className="flex flex-col gap-1 lg:min-h-0 lg:flex-1">
        {galleryRows.map((row, r) => (
          <div key={r} className="marquee relative h-[180px] overflow-hidden sm:h-[220px] lg:h-auto lg:min-h-0 lg:flex-1">
            <ul
              className="marquee-track flex h-full w-max gap-1"
              data-reverse={r % 2 === 1}
              style={{ ["--marquee-duration" as string]: `${80 + r * 14}s` }}
            >
              {[...row, ...row].map((photo, i) => (
                <li
                  key={i}
                  aria-hidden={i >= row.length}
                  className="relative h-full shrink-0 overflow-hidden"
                  style={{ aspectRatio: `${photo.src.width} / ${photo.src.height}` }}
                >
                  <Image
                    src={photo.src}
                    alt={i >= row.length ? "" : photo.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 400px, 300px"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
