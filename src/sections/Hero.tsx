"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_NUMBER, trackWhatsAppClick } from "@/lib/whatsapp";
import LanguageToggle from "@/components/LanguageToggle";

const content = {
  en: {
    badge: "Explore Guatemala in Comfort",
    title: "Blvck Sheep",
    subtitle: "Guatemala Shuttles",
    highlight: " & Private Transfers",
    cta: "Book Your Ride Now",
    message: "Hi, I would like to book a ride!",
    routesLabel: "Daily routes",
    routes: ["Airport (GUA)", "Antigua", "Lake Atitlán", "Semuc Champey"],
  },
  es: {
    badge: "Explora Guatemala con Comodidad",
    title: "Blvck Sheep",
    subtitle: "Shuttles en Guatemala",
    highlight: " y Transporte Privado",
    cta: "Reserva Tu Viaje Ahora",
    message: "¡Hola, me gustaría reservar un viaje!",
    routesLabel: "Rutas diarias",
    routes: ["Aeropuerto (GUA)", "Antigua", "Lago de Atitlán", "Semuc Champey"],
  },
};

const ease = [0.23, 1, 0.32, 1] as const;

export default function Hero({ activeLanguage = "en" }: { activeLanguage?: "en" | "es" }) {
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
            </motion.div>
          </div>

          <LanguageToggle className="self-start" />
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
          <ul className="grid grid-cols-2 gap-y-1.5 text-zinc-400 md:flex md:flex-wrap md:gap-x-5">
            {t.routes.map((r, i) => (
              <li key={r} className="flex items-center gap-5">
                {i > 0 && <span className="hidden text-zinc-700 md:inline" aria-hidden="true">✶</span>}
                {r}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
