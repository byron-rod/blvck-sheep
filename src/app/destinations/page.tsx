import { Metadata } from "next";
import DestinationsClient from "./DestinationsClient";

export const metadata: Metadata = {
  title: "Guatemala Shuttle Destinations — Antigua, Lake Atitlán, El Paredón & Lanquín",
  description:
    "Explore our top shuttle and private transfer destinations in Guatemala: Antigua, Lake Atitlán (Panajachel), El Paredón, Lanquín (Semuc Champey), and Flores (Tikal).",
  alternates: {
    canonical: "/destinations",
  },
};

export default function DestinationsPage() {
  return <DestinationsClient />;
}
