
import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://pinmtaani.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pin Mtaani | Google Maps Pinning & Local SEO Kenya",
    template: "%s | Pin Mtaani",
  },
  description:
    "Professional Google Maps pinning, apartment gate mapping and Google Business Profile services in Ruiru, Nairobi and Kiambu, Kenya.",
  applicationName: "Pin Mtaani",
  keywords: [
    "Google Maps pinning Kenya",
    "Google Maps business listing",
    "Apartment gate pinning",
    "Google Business Profile Kenya",
    "Local SEO Ruiru",
    "Google Maps Ruiru",
    "Business listing Nairobi",
    "Kiambu local SEO",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pin Mtaani | Get Found on Google Maps",
    description:
      "Get your apartment, estate or business accurately pinned on Google Maps.",
    url: siteUrl,
    siteName: "Pin Mtaani",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pin Mtaani",
    description: "Professional Google Maps pinning and Local SEO in Kenya.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#059669",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Pin Mtaani",
  url: siteUrl,
  description:
    "Professional Google Maps pinning, apartment gate mapping and local SEO services in Kenya.",
  telephone: "+254715024923",
  priceRange: "KES 2500 - KES 4500",
  areaServed: [
    { "@type": "City", name: "Ruiru" },
    { "@type": "City", name: "Nairobi" },
    { "@type": "AdministrativeArea", name: "Kiambu County" },
    { "@type": "Country", name: "Kenya" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+254715024923",
    contactType: "customer service",
    availableLanguage: ["English", "Swahili"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
