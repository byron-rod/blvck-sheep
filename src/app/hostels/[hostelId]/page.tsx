import { Metadata } from "next";
import { hostelsData } from "@/data/hostels";
import HostelDetailClient from "./HostelDetailClient";

type Props = {
  params: Promise<{ hostelId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hostelId } = await params;
  const hostel = hostelsData.find((item) => item.id === hostelId);

  if (!hostel) {
    return {
      title: "Hostel Not Found",
    };
  }

  return {
    title: `${hostel.name} (${hostel.location}) — Shuttle & Hostel Guide`,
    description: `${hostel.description.substring(0, 145)}... Book daily shuttles and private transfers to ${hostel.name} with Blvck Sheep.`,
    alternates: {
      canonical: `/hostels/${hostel.id}`,
    },
    openGraph: {
      title: `${hostel.name} | Shuttles & Transfers by Blvck Sheep`,
      description: hostel.description,
      url: `https://www.blvck-sheep.com/hostels/${hostel.id}`,
      images: [{ url: hostel.heroImage }],
    },
  };
}

export default function HostelDetailPage({ params }: Props) {
  return <HostelDetailClient params={params} />;
}
