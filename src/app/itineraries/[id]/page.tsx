import { Metadata } from "next";
import { itinerariesData } from "@/data/itineraries";
import ItineraryDetailClient from "./ItineraryDetailClient";

type Props = {
  params: Promise<{ id: string }>;
};

// Pre-render every entry at build time: instant loads and fully crawlable HTML.
export function generateStaticParams() {
  return Array.from(new Set(itinerariesData.map((item) => item.id))).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const normalizedId = id.replace(/-es$/, "");
  const itinerary =
    itinerariesData.find(
      (item) => item.id === normalizedId && item.language === "en"
    ) || itinerariesData.find((item) => item.id === normalizedId);

  if (!itinerary) {
    return {
      title: "Itinerary Not Found",
    };
  }

  return {
    title: `${itinerary.title} (${itinerary.duration}) — Guatemala Itinerary & Shuttles`,
    description: itinerary.description,
    alternates: {
      canonical: `/itineraries/${itinerary.id}`,
    },
    openGraph: {
      title: `${itinerary.title} (${itinerary.duration}) | Blvck Sheep Guatemala Shuttles`,
      description: itinerary.description,
      url: `https://www.blvck-sheep.com/itineraries/${itinerary.id}`,
      images: [{ url: itinerary.heroImage }],
    },
  };
}

export default function ItineraryDetailPage({ params }: Props) {
  return <ItineraryDetailClient params={params} />;
}
