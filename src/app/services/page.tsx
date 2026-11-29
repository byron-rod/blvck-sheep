import { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Shared Shuttles & Private Transfers in Guatemala",
  description:
    "Compare and book daily shared shuttles and 24/7 private transfers across Guatemala. View schedules and prices for routes between Guatemala City Airport, Antigua, Lake Atitlán, El Paredón, and Lanquín (Semuc Champey).",
  keywords:
    "shared shuttles guatemala, private transfers guatemala, guatemala shuttle schedule, antigua to lake atitlan shuttle, guatemala airport shuttle to antigua, el paredon shuttle, lanquin shuttle",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Shared Shuttles & Private Transfers in Guatemala | Blvck Sheep",
    description:
      "Daily shared shuttles and 24/7 private transfers across Guatemala: Antigua, Lake Atitlán, Airport (GUA), El Paredón, and Lanquín.",
    url: "https://www.blvck-sheep.com/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
