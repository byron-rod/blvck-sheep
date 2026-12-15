import { pageMetadata } from "@/lib/seo";
// src/app/contact/page.tsx
import { Metadata } from "next";
import ContactClient from "./ContactClient";

// AHORA SÍ: Como este es un Server Component, la metadata funciona perfecto
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Contact Us: WhatsApp & Email",
    description:
      "Contact Blvck Sheep for shuttles, private transfers, custom itineraries and tourist services across Guatemala. Reach us on WhatsApp or by email.",
    path: "/contact",
  }),
  keywords: "whatsapp, email, instagram, facebook, contact details, blvck sheep contact, guatemala tourist services",
};

export default function ContactPage() {
  return (
    <>
      {/* 
        Renderizamos el componente cliente. 
        Next.js unirá la metadata del servidor con tu interactividad del cliente.
      */}
      <ContactClient />
    </>
  );
}