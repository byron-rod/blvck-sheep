"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WHATSAPP_NUMBER, trackWhatsAppClick } from "@/lib/whatsapp";

const content = {
  en: {
    badge: "Explore Guatemala in Comfort",
    title: "Blvck Sheep",
    subtitle: "Guatemala Shuttles",
    highlight: " & Private Transfers",
    cta: "Book Your Ride Now",
    quote: "Get an instant quote",
    message: "Hi, I would like to book a ride!",
    routesLabel: "Daily routes",
    routes: ["Airport (GUA)", "Antigua", "Lake Atitlán", "El Paredón", "Semuc Champey", "Flores"],
  },
  es: {
    badge: "Explora Guatemala con Comodidad",
    title: "Blvck Sheep",
    subtitle: "Shuttles en Guatemala",
    highlight: " y Transporte Privado",
    cta: "Reserva Tu Viaje Ahora",
    quote: "Cotiza al instante",
    message: "¡Hola, me gustaría reservar un viaje!",
    routesLabel: "Rutas diarias",
    routes: ["Aeropuerto (GUA)", "Antigua", "Lago de Atitlán", "El Paredón", "Semuc Champey", "Flores"],
  },
};

const ease = [0.23, 1, 0.32, 1] as const;

export default function Hero({
  activeLanguage = "en",
  setActiveLanguage,
}: {
  activeLanguage?: "en" | "es";
  setActiveLanguage: (lang: "en" | "es") => void;
}) {
  const t = content[activeLanguage];
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.message)}`;

  return (
    <section aria-labelledby="hero-heading" className="px-5 pb-16 pt-20 md:px-0 md:pb-20 md:pt-24">
      <div className="container max-w-5xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-2.5 pr-3.5 text-sm font-semibold text-black"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-black/40 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-black" />
              </span>
              {t.badge}
            </motion.div>

            {/* The heading is never hidden behind an opacity animation: it is the page's LCP element. */}
            <motion.h1
              id="hero-heading"
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mt-10"
            >
              <span className="block text-[4.75rem] font-medium leading-[0.9] tracking-[-0.04em] sm:text-[5.5rem] lg:text-[7.5rem]">
                {t.title}
              </span>
              <span className="mt-5 block text-xl font-bold md:mt-7 lg:text-2xl">
                {t.subtitle}
                <span className="font-medium text-zinc-500">{t.highlight}</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease }}
              className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("hero_cta")}
                className="group inline-flex h-14 items-center gap-2 rounded-full border border-white px-7 text-lg font-bold transition-colors hover:bg-white hover:text-black"
              >
                {t.cta}
                <ArrowUpRight
                  className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#quote"
                className="group inline-flex items-center gap-2 font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {t.quote}
                <ArrowDown
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          <nav
            aria-label={activeLanguage === "en" ? "Language selector" : "Selector de idioma"}
            className="relative flex shrink-0 items-center self-start rounded-full border border-zinc-800 bg-zinc-900/50 p-1 md:self-auto"
          >
            {(["en", "es"] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLanguage(lang)}
                aria-label={lang === "en" ? "Switch to English" : "Cambiar a Español"}
                aria-pressed={activeLanguage === lang}
                className={`relative z-10 rounded-full px-6 py-2.5 text-sm font-medium uppercase tracking-widest transition-colors ${
                  activeLanguage === lang ? "text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                {activeLanguage === lang && (
                  <motion.div
                    layoutId="active-lang-home"
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {lang === "en" ? "ENG" : "ESP"}
              </button>
            ))}
          </nav>
        </div>

        {/* Route strip: a quiet line of the places we connect every day */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm md:flex-row md:items-center md:gap-8"
        >
          <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-600">
            {t.routesLabel}
          </span>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-zinc-400">
            {t.routes.map((r, i) => (
              <li key={r} className="flex items-center gap-5">
                {i > 0 && <span className="text-zinc-700" aria-hidden="true">✶</span>}
                {r}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
