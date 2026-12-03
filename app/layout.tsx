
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
    "Pin Mtaani helps apartments, estates and local businesses get accurately located on Google Maps. Serving Nairobi, Kiambu, Murang'a and surrounding areas in Kenya.",
  applicationName: "Pin Mtaani",
  keywords: [
    "Google Maps pinning Kenya",
    "apartment pinning Nairobi",
    "Google Maps business listing",
    "Google Business Profile Kenya",
    "local SEO Nairobi",
    "estate mapping Kiambu",
    "business location on Google Maps",
    "Google Maps pinning Murang'a",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "Pin Mtaani",
    title: "Pin Mtaani | Get Found on Google Maps",
    description:
      "Accurate apartment gate pinning and local business visibility across Nairobi, Kiambu, Murang'a and surrounding areas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pin Mtaani | Get Found on Google Maps",
    description:
      "Accurate apartment gate pinning and local business visibility across Kenya.",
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

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Pin Mtaani",
  url: siteUrl,
  description:
    "Apartment and estate location pinning, Google Maps setup and local SEO services across Nairobi, Kiambu, Murang'a and surrounding areas in Kenya.",
  telephone: "+254715024923",
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Nairobi County, Kenya",
    },
    {
      "@type": "AdministrativeArea",
      name: "Kiambu County, Kenya",
    },
    {
      "@type": "AdministrativeArea",
      name: "Murang'a County, Kenya",
    },
  ],
  priceRange: "KES 2500-4500",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
