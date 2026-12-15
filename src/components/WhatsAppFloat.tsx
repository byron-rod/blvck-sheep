"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";
import { WHATSAPP_NUMBER, trackWhatsAppClick } from "@/lib/whatsapp";

const copy = {
  en: { label: "Chat with us on WhatsApp", message: "Hi Blvck Sheep! I have a question about a ride." },
  es: { label: "Escríbenos por WhatsApp", message: "¡Hola Blvck Sheep! Tengo una consulta sobre un viaje." },
};

/** Persistent WhatsApp button. Appears after the visitor scrolls past the hero. */
export default function WhatsAppFloat() {
  const { activeLanguage } = useLanguage();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const t = copy[activeLanguage];

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="wa-float"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.message)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.label}
          onClick={() => trackWhatsAppClick("floating_button")}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="group fixed bottom-5 right-5 z-[9999] flex h-14 items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-4 font-semibold text-black shadow-lg shadow-black/40 transition-[padding] md:bottom-8 md:right-8 md:hover:pr-5"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <FaWhatsapp className="size-6" aria-hidden="true" />
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-300 md:inline md:group-hover:max-w-[16rem]">
            {t.label}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
