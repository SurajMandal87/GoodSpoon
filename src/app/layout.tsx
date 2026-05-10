import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "Good Spoon | Best Multicuisine Fine Dining Restaurant in Ranchi",
  description:
    "Visit Good Spoon in Lalpur, Ranchi for premium fine dining, Chinese, North Indian, Mughlai, Pizza, desserts, and beverages. Reserve tables or order online today.",
  keywords: [
    "Good Spoon Ranchi",
    "Best restaurant in Ranchi",
    "Multicuisine restaurant Ranchi",
    "Fine dining restaurant Ranchi",
    "Restaurant near Nucleus Mall",
    "Best lounge in Ranchi",
    "Chinese restaurant Ranchi",
    "Pizza restaurant Lalpur",
    "North Indian food Ranchi",
    "Biryani restaurant Ranchi",
  ],
  openGraph: {
    title: "Good Spoon | Best Multicuisine Fine Dining Restaurant in Ranchi",
    description:
      "Visit Good Spoon in Lalpur, Ranchi for premium fine dining, Chinese, North Indian, Mughlai, Pizza, desserts, and beverages.",
    url: "https://goodspoon.in",
    siteName: "Good Spoon",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Good Spoon Restaurant Ranchi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Good Spoon | Best Multicuisine Fine Dining Restaurant in Ranchi",
    description:
      "Visit Good Spoon in Lalpur, Ranchi for premium fine dining, Chinese, North Indian, Mughlai, Pizza, desserts, and beverages.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://goodspoon.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Good Spoon",
    description:
      "Good Spoon is one of Ranchi's popular multicuisine fine dining restaurants located opposite Nucleus Mall, Lalpur.",
    url: "https://goodspoon.in",
    telephone: "+916287132132",
    servesCuisine: ["North Indian", "Chinese", "Mughlai", "Italian", "Sichuan"],
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Opposite Nucleus Mall, East Jail Road",
      addressLocality: "Lalpur, Ranchi",
      addressRegion: "Jharkhand",
      postalCode: "834001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.3763463,
      longitude: 85.33147,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "22:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.0",
      reviewCount: "1100",
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
