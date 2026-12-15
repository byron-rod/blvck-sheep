import { Metadata } from "next";
import { destinationsData } from "@/data/destinations";
import DestinationSlugClient from "./DestinationSlugClient";

type Props = {
  params: Promise<{ slug: string }>;
};

// Pre-render every entry at build time: instant loads and fully crawlable HTML.
export function generateStaticParams() {
  return Array.from(new Set(destinationsData.map((item) => item.id))).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  
  // We just get the English one for default metadata
  const destination = destinationsData.find(
    (item) => item.id === slug && item.language === "en"
  );

  if (!destination) {
    return {
      title: "Destination Not Found - Black Sheep Tourist Services",
    };
  }

  return {
    title: `${destination.title} Travel Guide & Shuttles in Guatemala`,
    description: destination.overview.substring(0, 160),
    alternates: {
      canonical: `/destinations/${destination.id}`,
    },
    openGraph: {
      title: `${destination.title} Travel Guide & Shuttles | Blvck Sheep Guatemala`,
      description: destination.overview.substring(0, 160),
      url: `https://www.blvck-sheep.com/destinations/${destination.id}`,
      images: [{ url: destination.heroImage }],
    },
  };
}

export default function DestinationDetailPage({ params }: Props) {
  return <DestinationSlugClient params={params} />;
}
