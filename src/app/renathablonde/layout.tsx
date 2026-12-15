import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Renatha Blonde × Blvck Sheep: Discover Guatemala",
  description: "An exclusive Renatha Blonde and Blvck Sheep promotion for your trip to Guatemala, the land of eternal spring.",
  path: "/renathablonde",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
