import type { Metadata } from "next";

export const SITE_URL = "https://www.blvck-sheep.com";
const SITE_NAME = "Blvck Sheep Shuttles";
const DEFAULT_IMAGE = "/blvcksheeplogo.jpg";

type PageMetadataInput = {
  /** Page title; the root layout template appends the brand name. */
  title: string;
  description: string;
  /** Path of the page, e.g. "/journal". Used for canonical and Open Graph URLs. */
  path: string;
  /** Pages that must never appear in search results (thank-you pages, tools). */
  noIndex?: boolean;
};

/**
 * Builds consistent per-page metadata. Every indexable page needs its own
 * canonical URL: without it, pages inherit the home canonical and Google treats
 * them as duplicates of the home page.
 */
export function pageMetadata({ title, description, path, noIndex = false }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [{ url: DEFAULT_IMAGE, width: 500, height: 500, alt: "Blvck Sheep Guatemala Shuttles logo" }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_IMAGE] },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
