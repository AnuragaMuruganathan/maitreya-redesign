"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";
import { WhatsAppIcon } from "./icons";

// Sections without their own nav item light up the item they belong to.
const parent: Record<string, string> = { experience: "retreats", wisdom: "meditation" };
const ids = ["home", ...nav.map((n) => n.id), ...Object.keys(parent)];

export default function Header() {
  const current = useActiveSection(ids);
  const active = parent[current] ?? current;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<string | null>(null);

  // lock page scroll while the mobile menu is open; Escape closes; Tab stays inside
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = [
        toggleRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a,button"),
      ].filter(Boolean) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // close the menu if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function goFromMenu(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    // jump once the panel has fully left and the scroll lock is gone
    pendingTarget.current = id;
    setOpen(false);
  }

  function onMenuExited() {
    const id = pendingTarget.current;
    pendingTarget.current = null;
    if (!id) return;
    const target = document.getElementById(id);
    // on other pages (e.g. /terms) the section lives on the homepage
    if (!target) return router.push(`/#${id}`);
    target.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <header className="sticky top-0 z-50 h-[var(--nav-h)] border-b border-sage/10 bg-ivory">
      <div className="mx-auto flex h-full items-center justify-between gap-4 px-[var(--gutter)]">
        <Link href="/#home" className="flex items-center gap-3 text-sage" aria-label={`${site.name}, back to top`}>
          <span className="logo-mask logo-mark h-9 text-maroon lg:h-11" aria-hidden />
          <span className="flex flex-col leading-none">
            <span className="logo-mask logo-wordmark h-7 lg:h-8" aria-hidden />
            <span className="caps mt-1 text-[0.625rem] tracking-[0.34em] text-sage-2">Heartfulness</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-[clamp(0.9rem,1.9vw,2.4rem)]">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <Link
                    href={`/#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`caps relative flex h-11 items-center transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-forest hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-maroon"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid size-11 place-items-center rounded-full border border-sage/25 text-ink transition-colors hover:bg-sage hover:text-ivory"
          >
            <WhatsAppIcon className="size-[18px]" aria-hidden />
          </a>
          <Link href="/#contact" className="btn btn-solid hidden min-h-11 px-5 sm:inline-flex">
            <span className="xl:hidden 2xl:inline">Book a session</span>
            <span className="hidden xl:inline 2xl:hidden">Book</span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="relative grid size-11 place-items-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-px w-6 bg-sage transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`}
            />
            <span
              className={`absolute h-px w-6 bg-sage transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={onMenuExited}>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 flex flex-col justify-between overflow-y-auto bg-ivory px-[var(--gutter)] pb-8 pt-6 xl:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  className="border-b border-sage/15"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    href={`/#${item.id}`}
                    onClick={(e) => goFromMenu(e, item.id)}
                    className="block py-3.5 font-serif text-[1.9rem] leading-none text-ink"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 text-sm text-sage-2">
              <Link href="/#contact" onClick={(e) => goFromMenu(e, "contact")} className="btn btn-solid w-full">
                Book a session
              </Link>
              <p className="text-center">
                {site.phones[0].label} · Ubud, Bali
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
