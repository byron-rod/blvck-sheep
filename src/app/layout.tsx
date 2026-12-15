import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/sections/Navbar";
import Footer from "@/sections/Footer";
import Script from "next/script";
import { LanguageProvider } from "@/context/LanguageContext";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.blvck-sheep.com"),
  title: {
    default: "Blvck Sheep | Guatemala Shuttles & Private Transfers",
    template: "%s | Blvck Sheep Guatemala Shuttles",
  },
  description:
    "Book reliable shared shuttles and 24/7 private transfers across Guatemala. Daily routes between Guatemala City Airport (GUA), Antigua, Lake Atitlán (Panajachel), El Paredón, and Lanquín (Semuc Champey). Travel differently in modern, comfortable vehicles.",
  keywords:
    "shuttles guatemala, guatemala shuttles, private transfers guatemala, shuttle from guatemala city airport to antigua, shuttle antigua to lake atitlan, shuttle to el paredon, lanquin semuc champey shuttle, tourist transportation guatemala, Blvck Sheep Shuttles",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Blvck Sheep | Guatemala Shuttles & Private Transfers",
    description:
      "Book reliable shared shuttles and 24/7 private transfers across Guatemala: Antigua, Lake Atitlán, Guatemala City Airport, El Paredón, and Lanquín.",
    url: "https://www.blvck-sheep.com",
    siteName: "Blvck Sheep Shuttles",
    images: [
      {
        url: "/blvcksheeplogo.jpg",
        width: 500,
        height: 500,
        alt: "Blvck Sheep Guatemala Shuttles logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blvck Sheep | Guatemala Shuttles & Private Transfers",
    description:
      "Reliable shared shuttles and 24/7 private transfers across Guatemala: Antigua, Lake Atitlán, Airport (GUA), El Paredón, and Lanquín.",
    images: ["/blvcksheeplogo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Structured Data (TravelAgency & Shuttle Service + FAQPage) */}
        <Script
          id="structured-data-transportation"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": ["TravelAgency", "LocalBusiness"],
                name: "Blvck Sheep Shuttles Guatemala",
                alternateName: "Blvck Sheep Tourist & Shuttle Services",
                description:
                  "Shared shuttles and 24/7 private transfers across Guatemala connecting Guatemala City Airport (GUA), Antigua Guatemala, Lake Atitlán (Panajachel & San Pedro), El Paredón, Lanquín (Semuc Champey), and Flores (Tikal).",
                url: "https://www.blvck-sheep.com",
                logo: "https://www.blvck-sheep.com/blvcksheeplogo.jpg",
                sameAs: [
                  "https://www.instagram.com/blvcksheepgt",
                  "https://www.facebook.com/blvcksheepgt",
                  "https://www.tiktok.com/@blvcksheepgt",
                ],
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+50255116881",
                  contactType: "Customer Service",
                  availableLanguage: ["English", "Spanish"],
                },
                areaServed: {
                  "@type": "Country",
                  name: "Guatemala",
                },
                priceRange: "$$",
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Guatemala Shuttles & Private Transfers",
                  itemListElement: [
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Guatemala City Airport (GUA) to Antigua Shuttle & Private Transfer",
                        description:
                          "Daily shared shuttles and 24/7 private transfers from La Aurora International Airport (GUA) to Antigua Guatemala.",
                        category: "Shuttle Service",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Antigua to Lake Atitlán (Panajachel) Shuttle & Private Transfer",
                        description:
                          "Daily shared shuttles and private transfers from Antigua Guatemala to Panajachel and Lake Atitlán.",
                        category: "Shuttle Service",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Guatemala City to Lake Atitlán Shuttle & Private Transfer",
                        description:
                          "Direct private transfers and shared shuttles from Guatemala City Airport to Panajachel, Lake Atitlán.",
                        category: "Shuttle Service",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Antigua & Lake Atitlán to El Paredón Surf Shuttle",
                        description:
                          "Daily shared shuttles and private transfers to El Paredón on Guatemala's Pacific coast.",
                        category: "Shuttle Service",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Antigua & Lake Atitlán to Lanquín (Semuc Champey) Shuttle",
                        description:
                          "Daytime and overnight shuttles and private transfers to Lanquín and Semuc Champey.",
                        category: "Shuttle Service",
                      },
                    },
                  ],
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "How do I book a shuttle or private transfer in Guatemala with Blvck Sheep?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "You can book your shared shuttle or 24/7 private transfer directly via WhatsApp at +502 5511 6881. Choose your route, confirm your departure time, and pay securely online via Visa or Mastercard.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What are the most popular shuttle routes in Guatemala?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Our most popular daily shuttle and private transfer routes connect Guatemala City Airport (GUA), Antigua Guatemala, Lake Atitlán (Panajachel, San Pedro, San Marcos), El Paredón on the Pacific Coast, Lanquín (Semuc Champey), and Flores (Tikal).",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is the difference between shared shuttles and private transfers in Guatemala?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Shared shuttles operate on fixed daily departure schedules with minivans for budget-conscious travelers, while our Private Transfers operate 24/7 in modern SUVs and sedans with direct door-to-door pickup at the exact time you choose.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is your cancellation and schedule change policy?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Cancellations or schedule modifications requested at least 24 hours before your scheduled departure qualify for a full refund or rescheduling.",
                    },
                  },
                ],
              },
            ]),
          }}
        />
        
        {/* Travelpayouts Verification */}
        <Script
          id="travelpayouts-verification"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var script = document.createElement("script");
                script.async = 1;
                script.src = 'https://emrldtp.cc/NTE3NjUz.js?t=517653';
                document.head.appendChild(script);
              })();
            `,
          }}
        />

        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-T4HH8JKL')`,
          }}
        />

        {/* Google Tags (Conversion Tracking & Analytics) */}
        <Script
          id="google-tag"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-11538548523"
        />
        <Script
          id="google-tag-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              
              /* Google Ads Conversion */
              gtag('config', 'AW-11538548523');
              
              /* Google Analytics 4 (NUEVO) */
              gtag('config', 'G-GK9FX1JPWS');
            `,
          }}
        />
      </head>
      
      {/* 2. OPTIMIZACIÓN ACCESIBILIDAD/UI: Agregamos flexbox para el footer sticky y la etiqueta <main> */}
      <body 
        className={`${inter.variable} font-sans antialiased bg-black text-white flex flex-col min-h-screen`}
        suppressHydrationWarning
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T4HH8JKL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          ></iframe>
        </noscript>
        
        <LanguageProvider>
          <Navbar />
          
          <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
            {children}
          </main>
          
          <Footer />
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}