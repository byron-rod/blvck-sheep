import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers: Join the Team",
  description: "Join Blvck Sheep, a modern transportation and travel company in Guatemala. See open roles for drivers, operations and guest experience.",
  path: "/careers",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
