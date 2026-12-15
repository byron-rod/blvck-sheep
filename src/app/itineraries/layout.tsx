import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Curated Guatemala Itineraries: Multi-Day Trips with Transport",
  description: "Ready-made Guatemala itineraries from 7 to 14 days: Antigua, Lake Atitlán, El Paredón, Acatenango and Semuc Champey, with shuttles and private transfers included.",
  path: "/itineraries",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
