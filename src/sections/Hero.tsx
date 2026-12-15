"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Clock, MapPin, ShieldCheck, Users } from "lucide-react";
import { twMerge } from "tailwind-merge";
import heroImage from "@/assets/images/tiempo-rutas.webp";
import { sharedRoutes } from "@/data/pricing";
import { WHATSAPP_NUMBER, trackWhatsAppClick } from "@/lib/whatsapp";

type Lang = "en" | "es";
type ServiceType = "shared" | "private";

const content = {
  en: {
    badge: "Shuttles & private transfers across Guatemala",
    titleTop: "Travel Guatemala",
    titleAccent: "differently.",
    subtitle:
      "Daily shared shuttles and 24/7 door-to-door private rides between the Airport, Antigua, Lake Atitlán, El Paredón and Semuc Champey.",
    from: "From",
    to: "To",
    date: "Date",
    pax: "Travelers",
    shared: "Shared shuttle",
    private: "Private ride",
    priceLabel: "Starting at",
    sharedFrom: "per person",
    privateFrom: "per vehicle (1–3 pax)",
    departures: "Departures",
    anyTime: "Any time, 24/7",
    cta: "Get my ride on WhatsApp",
    allRoutes: "See all routes & prices",
    customRoute: "Different route? Ask us anything",
    trust: ["Daily departures", "Secure card payments", "English & Spanish support"],
    quote: "Quote",
    message: (r: string, d: string, p: number, s: string) =>
      `Hi Blvck Sheep! I'd like to book a ${s}.\n• Route: ${r}\n• Date: ${d || "flexible"}\n• Travelers: ${p}`,
  },
  es: {
    badge: "Shuttles y transporte privado en toda Guatemala",
    titleTop: "Viaja por Guatemala",
    titleAccent: "diferente.",
    subtitle:
      "Shuttles compartidos diarios y viajes privados puerta a puerta 24/7 entre el Aeropuerto, Antigua, el Lago de Atitlán, El Paredón y Semuc Champey.",
    from: "Desde",
    to: "Hacia",
    date: "Fecha",
    pax: "Viajeros",
    shared: "Shuttle compartido",
    private: "Viaje privado",
    priceLabel: "Precio desde",
    sharedFrom: "por persona",
    privateFrom: "por vehículo (1–3 pax)",
    departures: "Salidas",
    anyTime: "A cualquier hora, 24/7",
    cta: "Reservar por WhatsApp",
    allRoutes: "Ver todas las rutas y precios",
    customRoute: "¿Otra ruta? Escríbenos",
    trust: ["Salidas diarias", "Pagos seguros con tarjeta", "Atención en inglés y español"],
    quote: "Cotizar",
    message: (r: string, d: string, p: number, s: string) =>
      `¡Hola Blvck Sheep! Quiero reservar un ${s}.\n• Ruta: ${r}\n• Fecha: ${d || "flexible"}\n• Viajeros: ${p}`,
  },
};

const placeLabel = (name: string, lang: Lang) =>
  name === "Guate" ? (lang === "en" ? "Guatemala City (GUA)" : "Ciudad de Guatemala (GUA)") : name;

export default function Hero({ activeLanguage = "en" }: { activeLanguage?: Lang }) {
  const t = content[activeLanguage];

  const origins = useMemo(() => Array.from(new Set(sharedRoutes.map((r) => r.from))), []);
  const [from, setFrom] = useState("Guate");
  const destinations = useMemo(
    () => Array.from(new Set(sharedRoutes.filter((r) => r.from === from).map((r) => r.to))),
    [from]
  );
  const [to, setTo] = useState("Antigua");
  const [date, setDate] = useState("");
  const [pax, setPax] = useState(2);
  const [service, setService] = useState<ServiceType>("shared");

  // If the origin changes and the destination is no longer valid, pick the first valid one.
  const activeTo = destinations.includes(to) ? to : destinations[0];
  const routeOptions = sharedRoutes.filter((r) => r.from === from && r.to === activeTo);
  const route = routeOptions[0];
  const privateAvailable = routeOptions.some((r) => r.privatePrice > 0);
  const activeService: ServiceType = privateAvailable ? service : "shared";
  const schedule = routeOptions.map((r) => r.schedule).join(", ");

  const routeText = `${placeLabel(from, activeLanguage)} → ${placeLabel(activeTo, activeLanguage)}`;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.message(routeText, date, pax, activeService === "shared" ? t.shared.toLowerCase() : t.private.toLowerCase())
  )}`;

  const today = new Date().toISOString().split("T")[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate -mt-[86px] flex min-h-[100svh] items-end overflow-hidden md:-mt-[94px] lg:-mt-[120px]"
    >
      <Image
        src={heroImage}
        alt={
          activeLanguage === "en"
            ? "Boats docked in Panajachel, Lake Atitlán"
            : "Lanchas en el muelle de Panajachel, Lago de Atitlán"
        }
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/30"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

      <div className="container max-w-6xl pb-12 pt-36 md:pb-16 lg:pb-20 lg:pt-44">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Copy */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/90 backdrop-blur">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {t.badge}
            </p>
            <h1 id="hero-heading" className="mt-6 text-5xl font-medium leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              {t.titleTop}
              <span className="block text-blue-400">{t.titleAccent}</span>
              <span className="sr-only"> — Blvck Sheep Guatemala Shuttles & Private Transfers</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">{t.subtitle}</p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <CalendarDays className="size-4 text-yellow-400" aria-hidden="true" />
                {t.trust[0]}
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-emerald-400" aria-hidden="true" />
                {t.trust[1]}
              </li>
              <li className="flex items-center gap-2">
                <Users className="size-4 text-blue-400" aria-hidden="true" />
                {t.trust[2]}
              </li>
            </ul>
          </div>

          {/* Quick booking card */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            onSubmit={(e) => {
              e.preventDefault();
              trackWhatsAppClick("hero_quick_book");
              window.open(whatsappHref, "_blank", "noopener,noreferrer");
            }}
            className="rounded-3xl border border-white/15 bg-zinc-950/80 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl md:p-6"
            aria-label={t.quote}
          >
            {/* Service type */}
            <div role="radiogroup" aria-label={t.quote} className="grid grid-cols-2 gap-1 rounded-full bg-white/5 p-1">
              {(["shared", "private"] as const).map((s) => {
                const disabled = s === "private" && !privateAvailable;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={activeService === s}
                    disabled={disabled}
                    onClick={() => setService(s)}
                    className={twMerge(
                      "rounded-full px-3 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                      activeService === s ? "bg-white text-black" : "text-zinc-300 hover:text-white"
                    )}
                  >
                    {s === "shared" ? t.shared : t.private}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label={t.from} icon={<MapPin className="size-4" />} className="col-span-2 md:col-span-1">
                <select value={from} onChange={(e) => setFrom(e.target.value)} className={inputClass}>
                  {origins.map((o) => (
                    <option key={o} value={o} className="bg-zinc-900">
                      {placeLabel(o, activeLanguage)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t.to} icon={<MapPin className="size-4" />} className="col-span-2 md:col-span-1">
                <select value={activeTo} onChange={(e) => setTo(e.target.value)} className={inputClass}>
                  {destinations.map((d) => (
                    <option key={d} value={d} className="bg-zinc-900">
                      {placeLabel(d, activeLanguage)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t.date} icon={<CalendarDays className="size-4" />}>
                <input
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={twMerge(inputClass, "[color-scheme:dark]")}
                />
              </Field>
              <Field label={t.pax} icon={<Users className="size-4" />}>
                <select value={pax} onChange={(e) => setPax(Number(e.target.value))} className={inputClass}>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n} className="bg-zinc-900">
                      {n}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            {/* Live price + schedule */}
            {route && (
              <div className="mt-4 flex flex-col gap-2 rounded-2xl md:flex-row md:items-end md:justify-between md:gap-4 border border-white/10 bg-white/[0.03] px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">{t.priceLabel}</p>
                  <p className="whitespace-nowrap text-2xl font-semibold tabular-nums">
                    Q{activeService === "shared" ? route.price : route.privatePrice}
                    <span className="ml-1.5 text-xs font-normal text-zinc-400">
                      {activeService === "shared" ? t.sharedFrom : t.privateFrom}
                    </span>
                  </p>
                </div>
                <p className="flex items-start gap-1.5 text-xs text-zinc-400 md:max-w-[50%] md:text-right">
                  <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  <span>{activeService === "shared" ? schedule : t.anyTime}</span>
                </p>
              </div>
            )}

            <button
              type="submit"
              className="group mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-white font-semibold text-black transition-transform active:scale-[0.98]"
            >
              {t.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <Link href="/services" className="underline-offset-4 hover:text-white hover:underline">
                {t.allRoutes}
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("hero_custom_route")}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {t.customRoute}
              </a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full appearance-none bg-transparent text-sm font-medium text-white outline-none";

function Field({
  label,
  icon,
  children,
  className,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      className={twMerge(
        "flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-colors focus-within:border-white/40",
        className
      )}
    >
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
        <span aria-hidden="true">{icon}</span>
        {label}
      </span>
      {children}
    </label>
  );
}
