import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Booking Received",
  description: "Your Blvck Sheep booking request was received.",
  path: "/success",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
