import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shared Shuttle Guide: Pickup, Luggage & What to Expect",
  description: "Everything you need before your Blvck Sheep shared shuttle in Guatemala: pickup times and points, luggage allowance, stops and travel tips.",
  path: "/shared-instructions",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
