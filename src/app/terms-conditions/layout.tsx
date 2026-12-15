import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Booking, payment, cancellation and travel terms for Blvck Sheep shared shuttles and private transfers in Guatemala.",
  path: "/terms-conditions",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
