"use client";
import { AnimationPlaybackControls, motion, useAnimate } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WHATSAPP_NUMBER, trackWhatsAppClick } from "@/lib/whatsapp";

const content = {
  en: {
    message: "Hi, I would like to book a ride!",
    buttonText: "Book Your Ride"
  },
  es: {
    message: "¡Hola, me gustaría reservar un viaje!",
    buttonText: "Reserva Tu Viaje"
  }
};

export default function CallToAction({ activeLanguage = "en" }: { activeLanguage?: "en" | "es" }) {
  const [isHovered, setIsHovered] = useState(false);
  const animation = useRef<AnimationPlaybackControls>(null);
  const [scope, animate] = useAnimate();
  const data = content[activeLanguage];

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.message)}`;

  useEffect(() => {
    if (!scope.current) return;
    animation.current = animate(
      scope.current,
      { x: "-50%" },
      { duration: 30, ease: "linear", repeat: Infinity }
    );
    // Stop the infinite marquee when the section unmounts.
    return () => animation.current?.stop();
  }, [animate, scope]);

  useEffect(() => {
    if (animation.current) {
      if (isHovered) {
        animation.current.speed = 0.5;
      } else {
        animation.current.speed = 1;
      }
    }
  }, [isHovered]);

  return (
    <section className="py-24">
      <h2 className="sr-only">{data.buttonText}</h2>
      <div className="overflow-x-clip p-4 flex">
        <motion.div
          ref={scope} // Attach the scope to the motion.div
          className="flex flex-none gap-16 text-5xl lg:text-6xl font-medium pr-16 group cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* The marquee repeats the same link: only the first copy is exposed to
              keyboard and screen-reader users, the rest are visual duplicates. */}
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex items-center gap-16" aria-hidden={i > 0 ? true : undefined}>
              <span aria-hidden="true">&#10038;</span>
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={i > 0 ? -1 : undefined}
                onClick={() => trackWhatsAppClick("footer_marquee")}
                className="group-hover:text-blue-400"
              >
                {data.buttonText}
              </Link>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
