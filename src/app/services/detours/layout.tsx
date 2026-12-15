import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Express Detours: Scenic Stops on Your Private Transfer",
  description: "Turn a transit day into an exploration. Add curated stops like Hobbitenango, Iximché, Chichicastenango or Pacaya to your private transfer in Guatemala.",
  path: "/services/detours",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
