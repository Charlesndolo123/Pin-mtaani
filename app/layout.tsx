import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://pinmtaani.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pin Mtaani | Get Your Apartment or Business on Google Maps",
    template: "%s | Pin Mtaani",
  },
  description:
    "Pin Mtaani helps apartments, residential estates and local businesses get accurately located on Google Maps. Serving Ruiru, Nairobi and Kiambu.",
  applicationName: "Pin Mtaani",
  keywords: [
    "Google Maps pinning Kenya",
    "apartment pinning Ruiru",
    "Google Maps business listing",
    "Google Business Profile Kenya",
    "local SEO Nairobi",
    "estate mapping Kiambu",
    "business location on Google Maps",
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
      "Accurate apartment gate pinning and local business visibility in Ruiru, Nairobi and Kiambu.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pin Mtaani | Get Found on Google Maps",
    description:
      "Accurate apartment gate pinning and local business visibility in Kenya.",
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
    "Apartment and estate location pinning, Google Maps setup and local SEO services.",
  telephone: "+254715024923",
  areaServed: [
    {
      "@type": "City",
      name: "Ruiru",
    },
    {
      "@type": "AdministrativeArea",
      name: "Kiambu County",
    },
    {
      "@type": "City",
      name: "Nairobi",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "KE",
    addressRegion: "Kiambu County",
    addressLocality: "Ruiru",
  },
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
