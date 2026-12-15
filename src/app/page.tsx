import type { Metadata } from "next";
import HomeClient from "./HomeClient";

// The canonical is declared here, not in the root layout, so other routes
// never inherit "/" as their canonical URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomeClient />;
}
