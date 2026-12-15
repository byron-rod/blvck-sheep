"use client";

import Image from "next/image";
import logoImage from "@/assets/images/blvcksheep.svg";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

const navLinks = {
  en: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Destinations", href: "/destinations" },
    { label: "Itineraries", href: "/itineraries" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Blog", href: "/journal" },
  ],
  es: [
    { label: "Inicio", href: "/" },
    { label: "Servicios", href: "/services" },
    { label: "Destinos", href: "/destinations" },
    { label: "Itinerarios", href: "/itineraries" },
    { label: "Reseñas", href: "/#reviews" },
    { label: "Blog", href: "/journal" },
  ],
};

const copy = {
  en: {
    contact: "Contact Us",
    open: "Open navigation menu",
    close: "Close navigation menu",
    home: "Blvck Sheep home",
    main: "Main navigation",
    lang: "Language selector",
  },
  es: {
    contact: "Contáctanos",
    open: "Abrir menú de navegación",
    close: "Cerrar menú de navegación",
    home: "Inicio de Blvck Sheep",
    main: "Navegación principal",
    lang: "Selector de idioma",
  },
};

function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { activeLanguage, setActiveLanguage } = useLanguage();
  return (
    <div
      role="group"
      aria-label={copy[activeLanguage].lang}
      className="relative flex items-center rounded-full border border-white/15 bg-white/5 p-0.5"
    >
      {(["en", "es"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setActiveLanguage(lang)}
          aria-pressed={activeLanguage === lang}
          aria-label={lang === "en" ? "Switch to English" : "Cambiar a Español"}
          className={twMerge(
            "relative z-10 rounded-full font-semibold uppercase tracking-widest transition-colors",
            compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs",
            activeLanguage === lang ? "text-black" : "text-zinc-400 hover:text-white"
          )}
        >
          {activeLanguage === lang && (
            <motion.span
              layoutId={compact ? "nav-lang-compact" : "nav-lang"}
              className="absolute inset-0 -z-10 rounded-full bg-white"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          {lang}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { activeLanguage } = useLanguage();
  const links = navLinks[activeLanguage];
  const t = copy[activeLanguage];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change and with the Escape key.
  useEffect(() => setIsOpen(false), [pathname]);
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100000] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        {activeLanguage === "en" ? "Skip to content" : "Saltar al contenido"}
      </a>
      <header
        className={twMerge(
          "fixed top-0 z-[99999] w-full transform-gpu transition-[padding] duration-300",
          scrolled ? "py-2 lg:py-3" : "py-4 lg:py-6"
        )}
      >
        <div className="container max-w-6xl">
          <div
            className={twMerge(
              "rounded-[27px] border backdrop-blur-md transition-colors duration-300",
              scrolled || isOpen
                ? "border-white/15 bg-black/80"
                : "border-white/10 bg-black/40"
            )}
          >
            <div className="flex items-center justify-between gap-4 px-4 lg:px-3">
              <Link href="/" aria-label={t.home} className="shrink-0 p-1">
                <Image
                  src={logoImage}
                  alt="Blvck Sheep"
                  className="h-11 w-auto md:h-12 lg:h-14"
                  width={64}
                  height={64}
                  priority
                />
              </Link>

              <nav aria-label={t.main} className="hidden lg:block">
                <ul className="flex items-center gap-1 font-medium">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={twMerge(
                          "rounded-full px-3.5 py-2 text-sm transition-colors hover:bg-white/10 hover:text-white",
                          isActive(link.href) ? "text-white" : "text-zinc-300"
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center gap-2 md:gap-3">
                <div className="hidden md:block">
                  <LanguageToggle />
                </div>
                <Link
                  href="/contact"
                  className="hidden h-11 items-center rounded-full border border-white bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-transparent hover:text-white md:inline-flex"
                >
                  {t.contact}
                </Link>
                <button
                  type="button"
                  className="flex items-center justify-center p-2 text-white lg:hidden"
                  onClick={() => setIsOpen((v) => !v)}
                  aria-expanded={isOpen}
                  aria-controls="mobile-menu"
                  aria-label={isOpen ? t.close : t.open}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="3" y1="6" x2="21" y2="6" className={twMerge("origin-left transition", isOpen && "-translate-y-1 rotate-45")} />
                    <line x1="3" y1="12" x2="21" y2="12" className={twMerge("transition", isOpen && "opacity-0")} />
                    <line x1="3" y1="18" x2="21" y2="18" className={twMerge("origin-left transition", isOpen && "translate-y-1 -rotate-45")} />
                  </svg>
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id="mobile-menu"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden lg:hidden"
                >
                  <nav aria-label={t.main} className="flex flex-col items-center gap-1 pb-6 pt-2">
                    {links.map((link) => (
                      <Link
                        href={link.href}
                        key={link.href}
                        onClick={() => setIsOpen(false)}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className="w-full max-w-xs rounded-full py-2.5 text-center text-lg font-medium text-white transition-colors hover:bg-white/10"
                      >
                        {link.label}
                      </Link>
                    ))}
                    <div className="mt-4 flex items-center gap-3">
                      <LanguageToggle compact />
                      <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex h-10 items-center rounded-full bg-white px-5 font-semibold text-black"
                      >
                        {t.contact}
                      </Link>
                    </div>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Spacer so the fixed header never covers page content. The home hero
          cancels it with a matching negative margin to sit full-bleed. */}
      <div className="h-[86px] md:h-[94px] lg:h-[120px]" aria-hidden="true" />
    </>
  );
}
