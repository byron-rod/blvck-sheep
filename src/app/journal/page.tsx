import { pageMetadata } from "@/lib/seo";
import JournalClient from "./JournalClient";

export const metadata = pageMetadata({
  title: "The Travelogue: Guatemala Travel Guides & Stories",
  description:
    "Guatemala travel guides written by locals: safety, routes and travel times, where to eat in Antigua, Lake Atitlán villages, Acatenango and SIM cards.",
  path: "/journal",
});

export default function JournalIndexPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <JournalClient />
      </div>
    </main>
  );
}
