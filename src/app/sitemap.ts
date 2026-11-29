import { MetadataRoute } from "next";
import { destinationsData } from "@/data/destinations";
import { journalData } from "@/data/journal";
import { itinerariesData } from "@/data/itineraries";
import { hotelsData } from "@/data/hotels";
import { hostelsData } from "@/data/hostels";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.blvck-sheep.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/detours`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/destinations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/itineraries`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/journal`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hotels`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hostels`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/shared-instructions`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/terms-conditions`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Unique destination slugs
  const uniqueDestinations = Array.from(
    new Set(destinationsData.map((d) => d.id))
  );
  const destinationRoutes: MetadataRoute.Sitemap = uniqueDestinations.map(
    (slug) => ({
      url: `${baseUrl}/destinations/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  // Unique itinerary IDs
  const uniqueItineraries = Array.from(
    new Set(itinerariesData.map((i) => i.id))
  );
  const itineraryRoutes: MetadataRoute.Sitemap = uniqueItineraries.map(
    (id) => ({
      url: `${baseUrl}/itineraries/${id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  // All journal articles (English & Spanish)
  const journalRoutes: MetadataRoute.Sitemap = journalData.map((article) => ({
    url: `${baseUrl}/journal/${article.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Hotels & Hostels
  const hotelRoutes: MetadataRoute.Sitemap = hotelsData.map((hotel) => ({
    url: `${baseUrl}/hotels/${hotel.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const hostelRoutes: MetadataRoute.Sitemap = hostelsData.map((hostel) => ({
    url: `${baseUrl}/hostels/${hostel.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...destinationRoutes,
    ...itineraryRoutes,
    ...journalRoutes,
    ...hotelRoutes,
    ...hostelRoutes,
  ];
}
