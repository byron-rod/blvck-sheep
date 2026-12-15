"use client";

import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Compact EN/ES switch for page content. From `md` up the navbar shows its own
 * toggle, so this one is hidden there to avoid two switches on screen.
 */
export default function LanguageToggle({ className }: { className?: string }) {
  const { activeLanguage, setActiveLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label={activeLanguage === "en" ? "Language selector" : "Selector de idioma"}
      className={twMerge(
        "relative inline-flex shrink-0 items-center rounded-full border border-white/15 bg-black p-0.5 md:hidden",
        className
      )}
    >
      {(["en", "es"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setActiveLanguage(lang)}
          aria-pressed={activeLanguage === lang}
          aria-label={lang === "en" ? "Switch to English" : "Cambiar a Español"}
          className={twMerge(
            "relative z-10 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest transition-colors",
            activeLanguage === lang ? "text-black" : "text-zinc-400 hover:text-white"
          )}
        >
          {activeLanguage === lang && (
            <motion.span
              layoutId="page-lang-toggle"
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
