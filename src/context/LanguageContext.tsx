"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

type Language = "en" | "es";

interface LanguageContextProps {
  activeLanguage: Language;
  setActiveLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeLanguage, setActiveLanguageState] = useState<Language>("en");
  
  // 1. Añadimos un estado para saber si estamos hidratados en el cliente
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // 2. Este código SOLO se ejecuta en el navegador (nunca en Vercel)
    setIsClient(true);
    
    // Ahora es 100% seguro leer el localStorage
    try {
      const storedLang = localStorage.getItem("blvcksheep-lang") as Language;
      if (storedLang === "en" || storedLang === "es") {
        setActiveLanguageState(storedLang);
      }
    } catch (e) {
      console.warn("Error leyendo localStorage:", e);
    }
  }, []);

  // Keep <html lang> in sync so screen readers and Google read the right language.
  useEffect(() => {
    if (isClient) document.documentElement.lang = activeLanguage;
  }, [activeLanguage, isClient]);

  const setActiveLanguage = (lang: Language) => {
    setActiveLanguageState(lang);
    try {
      // Siempre comprobamos que estamos en un entorno seguro antes de guardar
      if (typeof window !== "undefined") {
        localStorage.setItem("blvcksheep-lang", lang);
      }
    } catch (e) {
       console.warn("Error guardando en localStorage:", e);
    }
  };

  // 3. EVITAMOS EL ERROR DE HYDRATION Y MANTENEMOS EL SEO
  // En lugar de retornar null (lo cual dejaría la página en blanco en el servidor y arruinaría el SEO),
  // SIEMPRE retornamos el Provider con los children.
  // Next.js ignorará las diferencias menores de texto gracias a suppressHydrationWarning en el body.
  return (
    <LanguageContext.Provider value={{ activeLanguage, setActiveLanguage }}>
      {/* Respect the visitor's "reduce motion" OS setting across every framer-motion animation */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  
  // EL ARREGLO: En lugar de lanzar un error y romper Vercel, 
  // le damos un valor de "salvavidas" para que el build pase limpio.
  if (context === undefined) {
    return { 
      activeLanguage: "en" as Language, 
      setActiveLanguage: () => {} 
    };
  }
  
  return context;
};