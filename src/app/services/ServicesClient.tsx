"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import blvckSheepLogo from "@/assets/images/blvck-sheep-new.png";
import { sharedRoutes } from "@/data/pricing";
import { useRouter } from "next/navigation";
import { IoChevronBack, IoShareOutline } from "react-icons/io5";
import {
  Bus,
  Car,
  Sparkle,
  MapPin,
  Clock,
  ShieldCheck,
  Briefcase,
  AlertTriangle,
  Compass,
  Star,
  Coffee,
  Wifi,
  CreditCard,
  ArrowRight,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesClient() {
  const router = useRouter();
  const { activeLanguage, setActiveLanguage } = useLanguage();
  const [selectedOrigin, setSelectedOrigin] = useState<string>("all");

  const locationLabels: Record<string, { en: string; es: string; hub: string }> = {
    Guate: {
      en: "Guatemala City (GUA)",
      es: "Ciudad de Guatemala",
      hub: "Guate",
    },
    Antigua: {
      en: "Antigua",
      es: "Antigua",
      hub: "Antigua",
    },
    Panajachel: {
      en: "Panajachel (Atitlán)",
      es: "Panajachel (Atitlán)",
      hub: "Atitlan",
    },
    "San Pedro La Laguna": {
      en: "San Pedro (Atitlán)",
      es: "San Pedro (Atitlán)",
      hub: "Atitlan",
    },
    Lanquin: {
      en: "Lanquín",
      es: "Lanquín",
      hub: "Lanquin",
    },
    Flores: {
      en: "Flores (Petén)",
      es: "Flores (Petén)",
      hub: "Flores",
    },
    "El Paredón": {
      en: "El Paredón",
      es: "El Paredón",
      hub: "El Paredón",
    },
    Chichicastenango: {
      en: "Chichicastenango",
      es: "Chichicastenango",
      hub: "Chichicastenango",
    },
  };

  const originFilters = [
    { key: "all", en: "All Routes", es: "Todas" },
    { key: "Antigua", en: "Antigua", es: "Antigua" },
    { key: "Guate", en: "Guate / Airport", es: "Guate / Aeropuerto" },
    { key: "Atitlan", en: "Lake Atitlán", es: "Lago de Atitlán" },
    { key: "Lanquin", en: "Lanquín", es: "Lanquín" },
    { key: "El Paredón", en: "El Paredón", es: "El Paredón" },
  ];

  const filteredRoutes =
    selectedOrigin === "all"
      ? sharedRoutes
      : sharedRoutes.filter(
          (r) => (locationLabels[r.from]?.hub || r.from) === selectedOrigin
        );

  const handleShare = async () => {
    const shareData = {
      title:
        activeLanguage === "en"
          ? `Our Services | Blvck Sheep`
          : `Nuestros Servicios | Blvck Sheep`,
      text:
        activeLanguage === "en"
          ? `Travel Differently. Find the perfect transit solution for your journey across Guatemala.`
          : `Viaja Diferente. Encuentra la solución de transporte perfecta para tu viaje por Guatemala.`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert(
          activeLanguage === "en"
            ? "Link copied to clipboard!"
            : "¡Enlace copiado al portapapeles!"
        );
      }
    } catch (err) {
      console.error(
        activeLanguage === "en" ? "Error sharing:" : "Error al compartir:",
        err
      );
    }
  };

  return (
    <div className="bg-black min-h-screen text-white selection:bg-zinc-800 selection:text-white relative">
      {/* Top Nav Overlay (Back & Share) */}
      <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-8 md:px-12 pointer-events-none">
        <button
          onClick={() => router.back()}
          className="group flex items-center gap-2 text-sm uppercase tracking-widest font-medium hover:opacity-70 transition-opacity pointer-events-auto text-white"
        >
          <IoChevronBack className="text-xl group-hover:-translate-x-1 transition-transform" />
          {activeLanguage === "en" ? "Back" : "Atrás"}
        </button>
        <button
          onClick={handleShare}
          className="text-xl hover:opacity-70 transition-opacity pointer-events-auto text-white"
        >
          <IoShareOutline />
        </button>
      </nav>

      {/* Language Toggle */}
      <div className="w-full pt-32 px-6 md:px-12 max-w-7xl mx-auto flex justify-end relative z-40">
        <div className="relative flex items-center bg-zinc-900/50 p-1 rounded-full border border-zinc-800 self-start md:self-auto shrink-0">
          {(["en", "es"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveLanguage(lang)}
              className={`relative px-6 py-2.5 text-sm font-medium uppercase tracking-widest rounded-full transition-colors z-10 ${
                activeLanguage === lang
                  ? "text-black"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {activeLanguage === lang && (
                <motion.div
                  layoutId="active-lang-services"
                  className="absolute inset-0 bg-white rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {lang === "en" ? "ENG" : "ESP"}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Cinematic Hero Section */}
      <section className="relative w-full pt-20 pb-24 px-6 overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-zinc-400 font-medium">
            {activeLanguage === "en"
              ? "Guatemala Shuttles & Private Transfers"
              : "Shuttles Compartidos y Transporte Privado en Guatemala"}
          </p>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white">
            {activeLanguage === "en"
              ? "Travel Differently."
              : "Viaja Diferente."}
            <br />
            <span className="text-zinc-500">
              {activeLanguage === "en"
                ? "Choose Your Experience."
                : "Elige tu Experiencia."}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
            {activeLanguage === "en"
              ? "From budget-friendly daily shared shuttles to 24/7 private transfers in modern SUVs and sedans. Compare routes, schedules, and rates across Antigua, Lake Atitlán, El Paredón, Lanquín, and Guatemala City Airport."
              : "Desde shuttles compartidos diarios y económicos hasta traslados privados 24/7 en SUVs y sedanes modernos. Compara rutas, horarios y tarifas entre Antigua, Lago de Atitlán, El Paredón, Lanquín y el Aeropuerto."}
          </p>
        </div>
      </section>

      {/* 2. The Tiers */}
      <section className="relative w-full py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1: Shared Transit */}
            <div className="group relative bg-zinc-950 border border-zinc-700 rounded-2xl p-8 hover:border-zinc-500 transition-colors duration-500 flex flex-col">
              <div className="mb-8">
                <Bus
                  strokeWidth={1}
                  className="w-12 h-12 text-zinc-300 mb-6 group-hover:text-white transition-colors duration-500"
                />
                <h3 className="text-3xl font-light tracking-tight mb-3">
                  {activeLanguage === "en"
                    ? "Shared Shuttle"
                    : "Shuttle Compartido"}
                </h3>
                <p className="text-zinc-400 text-sm font-medium tracking-wide uppercase">
                  {activeLanguage === "en"
                    ? "Practical & Budget-Friendly"
                    : "Practico y Económico"}
                </p>
              </div>
              <p className="text-zinc-300 font-light leading-relaxed mb-8">
                {activeLanguage === "en"
                  ? "The budget-friendly choice for flexible travelers."
                  : "La opción económica para viajeros flexibles."}
              </p>
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-3">
                    {activeLanguage === "en"
                      ? "Logistics & Rules"
                      : "Logística y Reglas"}
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-zinc-300 font-light">
                      <Check className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <span>
                        {activeLanguage === "en"
                          ? "Specific Pick-up & Drop-off areas (door-to-door not always available)"
                          : "Puntos específicos de recogida y bajada"}
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-zinc-300 font-light">
                      <Check className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <span>
                        {activeLanguage === "en"
                          ? "Fixed schedules with connections"
                          : "Horarios fijos con conexiones"}
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-zinc-300 font-light">
                      <Check className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <span>
                        {activeLanguage === "en"
                          ? "Wait-time windows of 10-90 mins"
                          : "Ventanas de espera de 10-90 minutos"}
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-zinc-300 font-light">
                      <Check className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <span>
                        {activeLanguage === "en"
                          ? "Strict Luggage Policy"
                          : "Límite de equipaje"}
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-3">
                    {activeLanguage === "en" ? "Fleet" : "Flota"}
                  </h4>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    {activeLanguage === "en"
                      ? "Operated via local transport companies using Vans and Microbuses."
                      : "Operado a través de empresas de transporte locales utilizando Vans y Microbuses."}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Private Transit */}
            <div className="group relative bg-zinc-950 border border-zinc-700 rounded-2xl p-8 hover:border-zinc-300 transition-colors duration-500 flex flex-col">
              <div className="mb-8">
                <Car
                  strokeWidth={1}
                  className="w-12 h-12 text-zinc-300 mb-6 group-hover:text-white transition-colors duration-500"
                />
                <h3 className="text-3xl font-light tracking-tight mb-3">
                  {activeLanguage === "en"
                    ? "Private Transit"
                    : "Transporte Privado"}
                </h3>
                <p className="text-zinc-300 text-sm font-medium tracking-wide uppercase">
                  {activeLanguage === "en"
                    ? "Flexible & Direct"
                    : "Flexible y Directo"}
                </p>
              </div>
              <p className="text-zinc-200 font-light leading-relaxed mb-8">
                {activeLanguage === "en"
                  ? "Your schedule, your route. Our 24 hour door to door service."
                  : "Tu horario, tu ruta. Nuestro servicio puerta a puerta, disponible las 24 horas."}
              </p>
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-3">
                    {activeLanguage === "en"
                      ? "Logistics & Rules"
                      : "Logística y Reglas"}
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-zinc-300 font-light">
                      <Check className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <span>
                        {activeLanguage === "en"
                          ? "Direct door-to-door service. You have more control of your journey"
                          : "Servicio directo puerta a puerta. Mayor control de tu viaje"}
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-zinc-300 font-light">
                      <Check className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <span>
                        {activeLanguage === "en"
                          ? "We work 24/7. You choose the exact departure time. No waiting times"
                          : "Trabajamos las 24 horas. Tú eliges la hora exacta de salida. Sin tiempos de espera"}
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-zinc-300 font-light">
                      <Check className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <span>
                        {activeLanguage === "en"
                          ? "Accommodates luggage according to your needs"
                          : "Acomoda equipaje según tus necesidades"}
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-3">
                    {activeLanguage === "en" ? "Fleet" : "Flota"}
                  </h4>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    {activeLanguage === "en"
                      ? "Exclusive experience for your group with our sedans and SUVs."
                      : "Sedanes y SUVs exclusivos para tu grupo."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 The Blvck Sheep Standard */}
      <section className="relative w-full py-24 px-6 bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto flex flex-col items-center">
            <div className="relative w-28 h-28 mb-8">
              <Image
                src={blvckSheepLogo}
                alt="Blvck Sheep Logo"
                fill
                className="object-contain"
              />
            </div>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-4">
              {activeLanguage === "en"
                ? "The Blvck Sheep Standard"
                : "The Blvck Sheep Standard"}
            </h2>
            <p className="text-zinc-400 font-light text-xl">
              {activeLanguage === "en"
                ? "Why traveling with us is different"
                : "Por qué viajar con nosotros es diferente"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-zinc-900/20 rounded-2xl p-8 hover:bg-zinc-900/40 transition-colors duration-500">
              <Compass strokeWidth={1} className="w-10 h-10 text-zinc-300 mb-6" />
              <h3 className="text-xl font-medium text-white mb-4">
                {activeLanguage === "en"
                  ? "Custom-Tailored Design"
                  : "Diseño a Medida"}
              </h3>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                {activeLanguage === "en"
                  ? "We optimize your itinerary's logistics so you can make the most of every destination, with perfect timing and zero stress."
                  : "Ayudamos a optimizar la logística de tu itinerario para que puedas aprovechar cada destino al máximo, con los tiempos perfectos y sin estrés."}
              </p>
            </div>

            <div className="bg-zinc-900/20 rounded-2xl p-8 hover:bg-zinc-900/40 transition-colors duration-500">
              <Star strokeWidth={1} className="w-10 h-10 text-zinc-300 mb-6" />
              <h3 className="text-xl font-medium text-white mb-4">
                {activeLanguage === "en"
                  ? "Curated Experiences"
                  : "Experiencias Únicas"}
              </h3>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                {activeLanguage === "en"
                  ? "We design your trip around your time and budget, recommending only the best-vetted hotels, activities, and local gastronomy."
                  : "Diseñamos tu viaje según tu tiempo y presupuesto, recomendando únicamente las mejores opciones probadas de hoteles, actividades y gastronomía local."}
              </p>
            </div>

            <div className="bg-zinc-900/20 rounded-2xl p-8 hover:bg-zinc-900/40 transition-colors duration-500">
              <MapPin strokeWidth={1} className="w-10 h-10 text-zinc-300 mb-6" />
              <h3 className="text-xl font-medium text-white mb-4">
                {activeLanguage === "en" ? "Express Detours" : "Desvios Express"}
              </h3>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                {activeLanguage === "en"
                  ? "The journey is as important as the destination. We offer strategic stops and en-route options to visit points of interest."
                  : "El viaje es tan importante como el destino. Ofrecemos paradas estratégicas y opciones en ruta para que puedas visitar puntos de interés."}
              </p>
            </div>

            <div className="bg-zinc-900/20 rounded-2xl p-8 hover:bg-zinc-900/40 transition-colors duration-500">
              <Sparkle strokeWidth={1} className="w-10 h-10 text-zinc-300 mb-6" />
              <h3 className="text-xl font-medium text-white mb-4">
                {activeLanguage === "en" ? "Total Comfort" : "Comodidad Total"}
              </h3>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                {activeLanguage === "en"
                  ? "Travel relaxed in our comfortable SUVs or Sedans. Our professional drivers are dedicated to assisting you with every detail on the road."
                  : "Viaja relajado en nuestras cómodas SUVs o Sedanes. Nuestros conductores profesionales están dedicados a asistirte en cada detalle de tu ruta."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN: BENTO BOX DE TÉRMINOS (The Essentials) --- */}
      <section className="relative w-full py-20 px-6 border-t border-zinc-900 bg-zinc-950/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-light tracking-tight text-white mb-4">
              {activeLanguage === "en" ? "The Essentials" : "Los Esenciales"}
            </h2>
            <p className="text-zinc-400 font-light text-lg max-w-2xl">
              {activeLanguage === "en"
                ? "A quick guide on how our services operate. Please review these key points before booking."
                : "Una guía rápida de cómo operan nuestros servicios. Por favor revisa estos puntos clave antes de reservar."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-min">
            <div className="md:col-span-2 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 md:p-8 hover:bg-zinc-900/60 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-zinc-600" />
                <h3 className="text-xl font-medium text-white">
                  {activeLanguage === "en"
                    ? "Blvck Sheep: Private Transit"
                    : "Blvck Sheep: Viajes Privados"}
                </h3>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Total control, our personalized service."
                      : "Control total, nuestro servicio personalizado."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Direct door-to-door for pick-ups and drop-offs."
                      : "Servicio directo puerta a puerta para abordajes y llegadas."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Zero wait times for other passengers."
                      : "Sin tiempos de espera por otros pasajeros."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Available 24 hours a day, this service adapts to all your needs."
                      : "Disponible 24 horas del día, este servicio se adapta a todas tus necesidades."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Operated by our own drivers in comfortable SUVs or Sedans."
                      : "Operado por nuestros propios pilotos en cómodas SUVs o Sedanes."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Express Detours available on routes."
                      : "Desvios Express disponibles en ruta."}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 md:p-8 hover:bg-zinc-900/60 transition-colors flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-6 h-6 text-amber-900" />
                <h3 className="text-xl font-medium text-white">
                  {activeLanguage === "en"
                    ? "The Luggage Rule"
                    : "Regla de Equipaje"}
                </h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {activeLanguage === "en"
                  ? "Standard allowance for ALL trips is 1 large (23kg) or medium bag (10kg) + 1 personal item per person. If you are bringing extra bags or oversized items, you MUST notify us in advance. Undeclared extra luggage may not fit in your assigned vehicle and may result in additional fees to provide a larger vehicle if available."
                  : "El límite estándar para TODOS los viajes es 1 maleta grande (23kg) o mediana (10kg) + 1 artículo personal por persona. Si traes maletas extra o equipaje muy grande, DEBES notificarnos con anticipación. El equipaje no declarado puede no caber en el vehículo asignado y puede resultar en tarifas adicionales para proporcionar un vehículo más grande si está disponible."}
              </p>
            </div>

            <div className="md:col-span-2 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 md:p-8 hover:bg-zinc-900/60 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-yellow-600" />
                <h3 className="text-xl font-medium text-white">
                  {activeLanguage === "en"
                    ? "Shared Transit Logistics"
                    : "Logística del Viaje Compartido"}
                </h3>
              </div>

              <ul className="space-y-3 mb-5">
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-yellow-600 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "We coordinate with external operators for shared routes."
                      : "Coordinamos con operadores externos para rutas compartidas."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-yellow-600 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Pick-up and drop-off are at specific meeting points. Door-to-door service is not always guaranteed."
                      : "Abordaje y llegadas son en puntos específicos. No siempre hay servicio puerta a puerta."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-yellow-600 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Please arrive at your meeting point 10 minutes before departure time."
                      : "Estar en puntos de abordaje 10 minutos antes de la hora de salida."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-yellow-600 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "The vehicles pick up multiple people, depending on your location, wait times can vary from 10 to 90 minutes."
                      : "Los vehículos recogen a múltiples personas, dependiendo de tu ubicación, los tiempos de espera pueden variar de 10 a 90 minutos."}
                  </span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-yellow-600 mt-0.5">•</span>
                  <span>
                    {activeLanguage === "en"
                      ? "Shared routes often involve connections. Departure and arrival times are approximate."
                      : "Las rutas compartidas tienen conexiones. Los tiempos de salida y llegada son aproximados."}
                  </span>
                </li>
              </ul>

              <div className="flex items-start gap-2 bg-yellow-950/20 text-yellow-600/80 p-3 rounded-lg border border-yellow-900/30 text-xs">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>
                  {activeLanguage === "en"
                    ? "We are not liable for missed flights or connections due to shared route delays."
                    : "No somos responsables por vuelos o conexiones perdidas por retrasos en estas rutas."}
                </p>
              </div>
            </div>

            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 md:p-8 hover:bg-zinc-900/60 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-6 h-6 text-green-400/80" />
                <h3 className="text-xl font-medium text-white">
                  {activeLanguage === "en"
                    ? "Payments, Changes & Cancellations"
                    : "Pagos, Cambios y Cancelaciones"}
                </h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {activeLanguage === "en"
                  ? "All reservation payments are processed securely via Recurrente.com with Visa or Master Card. You must cancel, change departure times or dates at least 24 hours before your scheduled departure time to qualify for a refund or for us to accomodate a schedule change. Cancellations made within 24 hours of the trip are strictly non-refundable. Last-minute schedule changes are not always possible as they may affect the logistics of other passengers."
                  : "Todos los pagos de reservaciones se procesan de forma segura a través de Recurrente.com con tarjeta Visa o Master Card. Debes cancelar, cambiar horarios de salida o fechas con al menos 24 horas de anticipación a tu salida para aplicar a un reembolso o para que podamos acomodar un cambio de horario. Las cancelaciones hechas con menos de 24 horas son estrictamente no reembolsables. Los cambios en horarios de ultima hora no siempre son posibles ya que pueden afectar la logística de otros pasajeros."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The A La Carte Collection */}
      <section className="relative w-full py-24 px-6 border-t border-zinc-900 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-4">
              {activeLanguage === "en" ? "A La Carte" : "A La Carta"}
            </h2>
            <p className="text-zinc-400 font-light text-xl">
              {activeLanguage === "en"
                ? "Elevate your journey. Exclusive add-ons available for our private routes. To ensure seamless logistics, all add-ons must be requested at least 24 hours in advance."
                : "Diseña tu experiencia. Complementos exclusivos disponibles en nuestras rutas privadas. Para garantizar una buena logística, deben solicitarse con al menos 24 horas de anticipación."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 hover:bg-zinc-900 hover:border-zinc-700 transition-colors duration-300 flex flex-col justify-between">
              <div>
                <MapPin strokeWidth={1} className="w-8 h-8 text-zinc-400 mb-4" />
                <h3 className="text-lg font-medium text-white mb-3">
                  {activeLanguage === "en"
                    ? "The Express Detours"
                    : "Los Desvíos Express"}
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed mb-6">
                  {activeLanguage === "en"
                    ? "Turn a transit day into an exploration. Add curated stops along your route, like the kaqchikel Mayan capital of Iximché, or enjoy local cuisine at restaurants along the way."
                    : "Convierte un día de tránsito en una exploración. Agrega paradas curadas en tu ruta, como la capital maya kaqchikel de Iximché, o disfruta de la cocina local en restaurantes en el camino."}
                </p>
              </div>
              <div className="mt-auto pt-4 border-t border-zinc-800/50">
                <Link
                  href="/services/detours"
                  className="group inline-flex items-center gap-2 text-xs font-medium tracking-widest text-zinc-400 hover:text-white uppercase transition-colors"
                >
                  {activeLanguage === "en"
                    ? "Explore detours"
                    : "Ver desvíos populares"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 hover:bg-zinc-900 hover:border-zinc-700 transition-colors duration-300">
              <Coffee strokeWidth={1} className="w-8 h-8 text-zinc-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-3">
                {activeLanguage === "en"
                  ? "The Road Cooler"
                  : "La Hielera de Viaje"}
              </h3>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                {activeLanguage === "en"
                  ? "Long trip? We can add a cooler to keep drinks cold. Enjoy ice-cold local beverages, mineral water, or select snacks waiting for you as soon as you board."
                  : "¿Viaje largo? Podemos agregar una hielera para mantener tus bebidas frías. Disfruta de bebidas refrescantes, agua mineral o snacks durante todo el viaje."}
              </p>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 hover:bg-zinc-900 hover:border-zinc-700 transition-colors duration-300 flex flex-col">
              <div>
                <Wifi strokeWidth={1} className="w-8 h-8 text-zinc-400 mb-4" />
                <h3 className="text-lg font-medium text-white mb-3">
                  {activeLanguage === "en"
                    ? "Instant Connectivity"
                    : "Conectividad Instantánea"}
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed mb-6">
                  {activeLanguage === "en"
                    ? "Don't waste time hunting for Wi-Fi. We provide ready-to-use local SIM cards upon boarding so you stay connected. Preorder this service before your arrival."
                    : "No pierdas tiempo buscando Wi-Fi. Proveemos tarjetas SIM o eSIM locales listas para usar al abordar para que te mantengas conectado. Pre-ordena este servicio antes de tu llegada."}
                </p>
              </div>
              <div className="mt-auto pt-4 border-t border-zinc-800/50">
                <Link
                  href={
                    activeLanguage === "en"
                      ? "/journal/guatemala-sim-card-esim-guide"
                      : "/journal/guia-sim-card-esim-guatemala"
                  }
                  className="group inline-flex items-center gap-2 text-xs font-medium tracking-widest text-zinc-400 hover:text-white uppercase transition-colors"
                >
                  {activeLanguage === "en"
                    ? "Read our SIM guide"
                    : "Lee nuestra guía de SIMs"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Compact Popular Routes, Schedules & Reference Rates (Placed after A La Carte) */}
      <section
        id="routes-pricing"
        className="relative w-full py-16 px-6 border-t border-zinc-900 bg-black"
      >
        <div className="max-w-5xl mx-auto">
          {/* Compact Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-500 font-medium mb-2">
                {activeLanguage === "en"
                  ? "Most Requested Shuttle Routes"
                  : "Rutas de Shuttle Más Solicitadas"}
              </p>
              <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white">
                {activeLanguage === "en"
                  ? "Schedules & Reference Rates"
                  : "Horarios y Tarifas de Referencia"}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-[11px] text-zinc-400 self-start md:self-auto">
              <AlertTriangle className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>
                {activeLanguage === "en"
                  ? "Prices in GTQ (Q) • Subject to change"
                  : "Precios en Quetzales (Q) • Sujetos a cambios"}
              </span>
            </div>
          </div>

          {/* Origin Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {originFilters.map((filter) => {
              const isActive = selectedOrigin === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setSelectedOrigin(filter.key)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium transition-all ${
                    isActive
                      ? "bg-white text-black"
                      : "bg-zinc-900/60 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  {activeLanguage === "en" ? filter.en : filter.es}
                </button>
              );
            })}
          </div>

          {/* Uniform Compact Table / List */}
          <div className="divide-y divide-zinc-800/80 border border-zinc-800/90 rounded-2xl bg-zinc-950 overflow-hidden">
            {filteredRoutes.map((route) => {
              const fromName =
                locationLabels[route.from]?.[activeLanguage] || route.from;
              const toName =
                locationLabels[route.to]?.[activeLanguage] || route.to;
              const isNightRoute =
                route.schedule.toLowerCase().includes("pm") &&
                route.schedule.includes("11:30");

              const waText =
                activeLanguage === "en"
                  ? `Hello! I would like to check availability and book a ride from ${fromName} to ${toName}.`
                  : `¡Hola! Me gustaría consultar disponibilidad y reservar un viaje de ${fromName} hacia ${toName}.`;
              const waLink = `https://wa.me/50255116881?text=${encodeURIComponent(
                waText
              )}`;

              return (
                <div
                  key={route.id}
                  className="p-4 md:px-6 md:py-3.5 hover:bg-zinc-900/40 transition-colors flex flex-col md:grid md:grid-cols-[1.7fr_1fr_1.1fr_auto] md:items-center gap-3 md:gap-4"
                >
                  {/* Column 1: Route & Schedule */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm md:text-base font-medium text-white truncate">
                      <span className="truncate">{fromName}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span className="truncate">{toName}</span>
                      {isNightRoute && (
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-700 text-[10px] uppercase tracking-wider text-zinc-300 shrink-0">
                          {activeLanguage === "en" ? "Night" : "Nocturno"}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mt-0.5">
                      <Clock className="w-3 h-3 text-zinc-500 shrink-0" />
                      <span className="text-zinc-500">
                        {activeLanguage === "en" ? "Shared:" : "Salidas:"}
                      </span>
                      <span className="text-zinc-300 font-mono truncate">
                        {route.schedule}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Price & CTA Row / Desktop Columns 2, 3, 4 */}
                  <div className="grid grid-cols-2 md:contents gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-zinc-900">
                    {/* Column 2: Shared Price */}
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        {activeLanguage === "en" ? "Shared" : "Compartido"}
                      </p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-base md:text-lg font-semibold text-white">
                          Q{route.price}
                        </span>
                        <span className="text-[11px] text-zinc-500">
                          {activeLanguage === "en" ? "/ pax" : "/ persona"}
                        </span>
                      </div>
                    </div>

                    {/* Column 3: Private Price */}
                    <div className="pl-3 md:pl-0 border-l md:border-l-0 border-zinc-800/80">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        {activeLanguage === "en"
                          ? "Private (1–3 Pax)"
                          : "Privado (1–3 Pax)"}
                      </p>
                      {route.privatePrice > 0 ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-base md:text-lg font-semibold text-white">
                            Q{route.privatePrice.toLocaleString("en-US")}
                          </span>
                          <span className="text-[11px] text-zinc-500">
                            {activeLanguage === "en" ? "/ vehicle" : "/ vehículo"}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center h-6 md:h-7">
                          <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                            {activeLanguage === "en"
                              ? "Not Available"
                              : "No Disponible"}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Column 4: Compact Book Button (Full-width on mobile, pill on desktop) */}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white text-black hover:bg-zinc-200 text-[11px] uppercase tracking-wider font-semibold transition-colors shrink-0"
                  >
                    <span>
                      {activeLanguage === "en" ? "Book" : "Reservar"}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Compact Bottom Note & Custom Route Inquiry */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 bg-zinc-950 border border-zinc-800/80 rounded-xl p-4 md:p-5 flex flex-col justify-center">
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                <strong className="text-zinc-200 font-medium">
                  {activeLanguage === "en" ? "Note: " : "Nota: "}
                </strong>
                {activeLanguage === "en"
                  ? "Reference base rates in Quetzales (GTQ), subject to change without prior notice according to season, exact pick-up zone, or schedule. Private rates shown apply for 1–3 passengers (4+ passengers quoted via WhatsApp)."
                  : "Tarifas base de referencia en Quetzales (GTQ), sujetas a cambios sin previo aviso según temporada, zona exacta de recogida u horario. Las tarifas privadas aplican de 1 a 3 pasajeros (4+ pasajeros se cotizan por WhatsApp)."}
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-4 md:p-5 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-sm font-medium text-white mb-1">
                  {activeLanguage === "en"
                    ? "Looking for another route?"
                    : "¿Buscas otra ruta o destino?"}
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {activeLanguage === "en"
                    ? "We operate transfers to many tourist destinations across Guatemala."
                    : "Operamos traslados a muchos destinos turísticos en Guatemala."}
                </p>
              </div>
              <a
                href={`https://wa.me/50255116881?text=${encodeURIComponent(
                  activeLanguage === "en"
                    ? "Hello! I would like to get a quote for a shuttle/private route in Guatemala."
                    : "¡Hola! Me gustaría cotizar una ruta de transporte en Guatemala que no veo en la lista."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-4 rounded-full border border-white/20 hover:bg-white hover:text-black text-white text-[11px] uppercase tracking-wider font-semibold transition-colors"
              >
                <span>
                  {activeLanguage === "en"
                    ? "Ask for Another Price"
                    : "Consultar Otro Precio"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer / CTA */}
      <section className="relative w-full py-32 px-6 flex flex-col items-center justify-center text-center border-t border-zinc-900 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-zinc-900/20 via-black to-black">
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-10">
          {activeLanguage === "en"
            ? "Ready to explore Guatemala?"
            : "¿Listo para explorar Guatemala?"}
        </h2>
        <Link
          href="/contact"
          className="group relative inline-flex items-center justify-center gap-3 bg-white text-black px-10 py-5 text-sm uppercase tracking-widest font-bold overflow-hidden rounded-full transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="relative z-10 flex items-center gap-3">
            {activeLanguage === "en" ? "Book Your Ride" : "Reserva Tu Viaje"}
          </span>
          <div className="absolute inset-0 bg-zinc-200 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
        </Link>
      </section>
    </div>
  );
}
