"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { twMerge } from "tailwind-merge";
import Tag from "@/components/Tag";
import { sharedRoutes } from "@/data/pricing";
import { WHATSAPP_NUMBER, trackWhatsAppClick } from "@/lib/whatsapp";

type Lang = "en" | "es";
type ServiceType = "shared" | "private";

const content = {
  en: {
    tag: "Instant Quote",
    headingPart1: "Your ride, ",
    headingHighlight: "priced",
    headingPart2: " in seconds.",
    intro: "Pick your route and see the price and departure times right away. Send it to us on WhatsApp and we'll confirm your seat.",
    service: "Service type",
    from: "From",
    to: "To",
    date: "Date",
    pax: "Travelers",
    shared: "Shared shuttle",
    private: "Private ride",
    priceLabel: "Starting at",
    sharedUnit: "per person",
    privateUnit: "per vehicle (1–3 pax)",
    anyTime: "Any time, 24/7",
    groupLabel: "Groups of 4+",
    groupTitle: "Custom quote",
    groupText: "Private rates cover 1–3 travelers. Message us on WhatsApp and we'll quote the right vehicle for your group.",
    groupCta: "Get my group quote",
    cta: "Book on WhatsApp",
    allRoutes: "See all routes & prices",
    customRoute: "Different route? Ask us",
    note: "Reference rates in Quetzales (GTQ). Final price confirmed on WhatsApp.",
    message: (r: string, d: string, p: number, s: string) =>
      `Hi Blvck Sheep! I'd like to book a ${s}.\n• Route: ${r}\n• Date: ${d || "flexible"}\n• Travelers: ${p}`,
  },
  es: {
    tag: "Cotización Instantánea",
    headingPart1: "Tu viaje, ",
    headingHighlight: "cotizado",
    headingPart2: " en segundos.",
    intro: "Elige tu ruta y mira el precio y los horarios al instante. Envíanosla por WhatsApp y confirmamos tu lugar.",
    service: "Tipo de servicio",
    from: "Desde",
    to: "Hacia",
    date: "Fecha",
    pax: "Viajeros",
    shared: "Shuttle compartido",
    private: "Viaje privado",
    priceLabel: "Precio desde",
    sharedUnit: "por persona",
    privateUnit: "por vehículo (1–3 pax)",
    anyTime: "A cualquier hora, 24/7",
    groupLabel: "Grupos de 4+",
    groupTitle: "Cotización a medida",
    groupText: "Las tarifas privadas cubren de 1 a 3 viajeros. Escríbenos por WhatsApp y te cotizamos el vehículo ideal para tu grupo.",
    groupCta: "Cotizar mi grupo",
    cta: "Reservar por WhatsApp",
    allRoutes: "Ver todas las rutas y precios",
    customRoute: "¿Otra ruta? Escríbenos",
    note: "Tarifas de referencia en Quetzales (GTQ). Precio final confirmado por WhatsApp.",
    message: (r: string, d: string, p: number, s: string) =>
      `¡Hola Blvck Sheep! Quiero reservar un ${s}.\n• Ruta: ${r}\n• Fecha: ${d || "flexible"}\n• Viajeros: ${p}`,
  },
};

const placeLabel = (name: string, lang: Lang) =>
  name === "Guate" ? (lang === "en" ? "Guatemala City (GUA)" : "Ciudad de Guatemala (GUA)") : name;

/**
 * Route quoter: live price + schedule from data/pricing.ts, sends a
 * pre-filled booking request to WhatsApp.
 */
export default function QuickQuote({
  activeLanguage = "en",
  showAllRoutesLink = true,
  className,
}: {
  activeLanguage?: Lang;
  showAllRoutesLink?: boolean;
  className?: string;
}) {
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

  // When the origin changes and the destination no longer exists, fall back to the first valid one.
  const activeTo = destinations.includes(to) ? to : destinations[0];
  const routeOptions = sharedRoutes.filter((r) => r.from === from && r.to === activeTo);
  const route = routeOptions[0];
  const privateAvailable = routeOptions.some((r) => r.privatePrice > 0);
  const activeService: ServiceType = privateAvailable ? service : "shared";
  const schedule = routeOptions.map((r) => r.schedule).join(", ");
  // Private rates are published for 1–3 travelers only; larger groups are quoted on WhatsApp.
  const needsGroupQuote = activeService === "private" && pax >= 4;

  const routeText = `${placeLabel(from, activeLanguage)} → ${placeLabel(activeTo, activeLanguage)}`;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.message(routeText, date, pax, (activeService === "shared" ? t.shared : t.private).toLowerCase())
  )}`;
  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="quote" aria-labelledby="quote-heading" className={twMerge("bg-black py-24", className)}>
      <div className="container max-w-5xl">
        <div className="flex justify-center">
          <Tag>{t.tag}</Tag>
        </div>
        <h2 id="quote-heading" className="mt-6 text-center text-4xl lg:text-5xl">
          {t.headingPart1}
          <span className="text-blue-400">{t.headingHighlight}</span>
          {t.headingPart2}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-zinc-400">{t.intro}</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            trackWhatsAppClick(needsGroupQuote ? "quick_quote_group" : "quick_quote");
            window.open(whatsappHref, "_blank", "noopener,noreferrer");
          }}
          className="mx-auto mt-12 max-w-4xl rounded-3xl border border-white/15 bg-zinc-950 p-5 md:p-8"
        >
          <div role="radiogroup" aria-label={t.service} className="grid grid-cols-2 gap-1 rounded-full border border-white/10 p-1">
            {(["shared", "private"] as const).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={activeService === s}
                disabled={s === "private" && !privateAvailable}
                onClick={() => setService(s)}
                className={twMerge(
                  "whitespace-nowrap rounded-full px-2 py-2.5 text-[13px] font-semibold transition-colors md:px-3 md:text-sm disabled:cursor-not-allowed disabled:opacity-40",
                  activeService === s ? "bg-white text-black" : "text-zinc-400 hover:text-white"
                )}
              >
                {s === "shared" ? t.shared : t.private}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-12">
            <Field label={t.from} icon={<MapPin className="size-3.5" />} className="col-span-2 md:col-span-1 lg:col-span-4">
              <select value={from} onChange={(e) => setFrom(e.target.value)} className={inputClass}>
                {origins.map((o) => (
                  <option key={o} value={o} className="bg-zinc-900">
                    {placeLabel(o, activeLanguage)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t.to} icon={<MapPin className="size-3.5" />} className="col-span-2 md:col-span-1 lg:col-span-3">
              <select value={activeTo} onChange={(e) => setTo(e.target.value)} className={inputClass}>
                {destinations.map((d) => (
                  <option key={d} value={d} className="bg-zinc-900">
                    {placeLabel(d, activeLanguage)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t.date} icon={<CalendarDays className="size-3.5" />} className="lg:col-span-3">
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={twMerge(inputClass, "[color-scheme:dark]")}
              />
            </Field>
            <Field label={t.pax} icon={<Users className="size-3.5" />} className="lg:col-span-2">
              <select value={pax} onChange={(e) => setPax(Number(e.target.value))} className={inputClass}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n} className="bg-zinc-900">
                    {n}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="mt-6 flex flex-col gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
            {route && needsGroupQuote && (
              <div className="max-w-md">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{t.groupLabel}</p>
                <p className="mt-1 text-3xl font-medium">{t.groupTitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.groupText}</p>
              </div>
            )}
            {route && !needsGroupQuote && (
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{t.priceLabel}</p>
                <p className="mt-1 whitespace-nowrap text-4xl font-medium tabular-nums">
                  Q{activeService === "shared" ? route.price : route.privatePrice}
                  <span className="ml-2 text-sm font-normal text-zinc-400">
                    {activeService === "shared" ? t.sharedUnit : t.privateUnit}
                  </span>
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-400">
                  <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                  {activeService === "shared" ? schedule : t.anyTime}
                </p>
              </div>
            )}
            <button
              type="submit"
              className="group flex h-14 shrink-0 items-center justify-center gap-2 rounded-full border border-white bg-white px-8 font-semibold text-black transition-colors hover:bg-transparent hover:text-white"
            >
              {needsGroupQuote ? t.groupCta : t.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </form>

        <div className="mx-auto mt-5 flex max-w-4xl flex-col items-center justify-between gap-2 text-xs text-zinc-500 md:flex-row">
          <p>{t.note}</p>
          <div className="flex shrink-0 gap-4 whitespace-nowrap">
            {showAllRoutesLink && (
              <Link href="/services#routes-pricing" className="underline-offset-4 hover:text-white hover:underline">
                {t.allRoutes}
              </Link>
            )}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("quick_quote_custom_route")}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              {t.customRoute}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputClass = "w-full appearance-none bg-transparent text-sm font-medium text-white outline-none";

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
        "flex flex-col gap-1.5 rounded-2xl border border-white/10 px-4 py-3 transition-colors focus-within:border-white/50 hover:border-white/25",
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
