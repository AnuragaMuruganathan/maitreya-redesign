import Image from "next/image";
import Link from "next/link";
import { footer, nav, site } from "@/lib/content";
import { footerStrip } from "@/lib/images";
import Newsletter from "./Newsletter";
import { InstagramIcon } from "./icons";

// Cached at build time; a redeploy refreshes it.
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  // On desktop the photo strip stretches so the footer fills the last screen.
  return (
    <footer id="footer" className="section-fit bg-forest text-ivory lg:flex lg:flex-col">

      <a
        href={site.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Follow ${site.instagramHandle} on Instagram`}
        className="group relative grid grid-cols-3 gap-1 sm:grid-cols-6 lg:min-h-0 lg:flex-1 lg:grid-rows-[minmax(0,1fr)]"
      >
        {footerStrip.map((src, i) => (
          <span key={i} className={`relative aspect-square overflow-hidden lg:aspect-auto ${i >= 3 ? "hidden sm:block" : ""}`}>
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 640px) 17vw, 33vw"
              className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
          </span>
        ))}
        <span className="caps absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap bg-ivory px-4 py-2.5 text-xs text-ink">
          <InstagramIcon className="size-4" aria-hidden />
          {site.instagramHandle}
        </span>
      </a>

      <div className="px-[var(--gutter)] pt-[clamp(2.5rem,7vh,4rem)] lg:shrink-0">
        <div className="grid gap-10 border-b border-ivory/15 pb-[clamp(2rem,5vh,3rem)] lg:grid-cols-12">
          <div className="flex items-start gap-5 lg:col-span-5">
            <span className="logo-mask logo-mark h-24 shrink-0 text-mist" aria-hidden />
            <div>
              <p className="caps text-[0.95rem] tracking-[0.45em]">Maitreya</p>
              <p className="caps mt-1 text-xs tracking-[0.4em] text-mist">Heartfulness</p>
              <p className="mt-5 max-w-sm font-serif text-[1.15rem] leading-snug text-ivory">“{footer.master}”</p>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <ul className="grid grid-cols-2 gap-x-6">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`/#${item.id}`} className="link-underline inline-flex min-h-11 items-center text-ivory hover:text-ivory">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <Newsletter />
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-[0.85rem] text-ivory sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name} · Ubud, Bali
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/terms" className="link-underline inline-flex min-h-11 items-center hover:text-ivory">
              Terms &amp; Conditions
            </Link>
            <p>
              Built with ♥ by{" "}
              <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ivory">
                {site.credit.label}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
