import { Metadata } from "next";
import { hotelsData } from "@/data/hotels";
import HotelDetailClient from "./HotelDetailClient";

type Props = {
  params: Promise<{ hotelId: string }>;
};

// Pre-render every entry at build time: instant loads and fully crawlable HTML.
export function generateStaticParams() {
  return Array.from(new Set(hotelsData.map((item) => item.id))).map((hotelId) => ({ hotelId }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hotelId } = await params;
  const hotel = hotelsData.find((item) => item.id === hotelId);

  if (!hotel) {
    return {
      title: "Hotel Not Found",
    };
  }

  return {
    title: `${hotel.name} (${hotel.location}) — Shuttle & Stay Guide`,
    description: `${hotel.description.substring(0, 145)}... Book direct shuttles and private transfers to ${hotel.name} with Blvck Sheep.`,
    alternates: {
      canonical: `/hotels/${hotel.id}`,
    },
    openGraph: {
      title: `${hotel.name} | Shuttles & Transfers by Blvck Sheep`,
      description: hotel.description,
      url: `https://www.blvck-sheep.com/hotels/${hotel.id}`,
      images: [{ url: hotel.heroImage }],
    },
  };
}

export default function HotelDetailPage({ params }: Props) {
  return <HotelDetailClient params={params} />;
}
