import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyCTA from "@/components/shared/StickyCTA";
import ExitIntentPopup from "@/components/shared/ExitIntentPopup";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vive Aesthetics & Wellness | Premium Med Spa Marlton, NJ",
  description: "South Jersey's premier luxury medical spa in Marlton, NJ. Experience advanced, medically-backed aesthetics and natural results with Botox, fillers, Morpheus8, Semaglutide weight loss, and clinical skin rejuvenation.",
  metadataBase: new URL("https://vivecenter.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vive Aesthetics & Wellness | Premium Med Spa Marlton, NJ",
    description: "Experience advanced, medically-backed aesthetics and natural results in Marlton, NJ. Offering custom fillers, Botox, Morpheus8, and body sculpting.",
    url: "https://vivecenter.com",
    siteName: "Vive Aesthetics & Wellness",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Vive Aesthetics & Wellness Clinic in Marlton, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vive Aesthetics & Wellness | Premium Med Spa Marlton, NJ",
    description: "Experience advanced, medically-backed aesthetics and natural results in Marlton, NJ. Offering custom fillers, Botox, Morpheus8, and body sculpting.",
    images: ["https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inject highly localized MedicalBusiness structured schema markup
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Vive Aesthetics & Wellness",
    "image": "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
    "telephone": "(856) 988-8483",
    "email": "info@vivecenter.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "514 Lippincott Drive",
      "addressLocality": "Marlton",
      "addressRegion": "NJ",
      "postalCode": "08053",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.891157,
      "longitude": -74.921867
    },
    "url": "https://vivecenter.com",
    "priceRange": "$$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "17:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/ViveCenter",
      "https://www.instagram.com/vivecenter"
    ]
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans selection:bg-beige selection:text-charcoal pt-[72px] lg:pt-[88px]">
        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Global Floating Elements */}
        <StickyCTA />
        <ExitIntentPopup />

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
