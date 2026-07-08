import type { Metadata } from "next";
import { Playfair_Display, Inter, Poppins } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { BackToTop } from "@/components/layout/back-to-top";
import { Toaster } from "@/components/ui/sonner";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://www.fancyjamesboutique.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fancy James Boutique | Luxury Women's Fashion in Boca Raton, FL",
    template: "%s | Fancy James Boutique",
  },
  description:
    "Fancy James Boutique is a luxury women's fashion boutique in Boca Raton, Florida, offering curated designer dresses, evening wear, accessories, and modern glamour for the confident, stylish woman.",
  keywords: [
    "Luxury Boutique Boca Raton",
    "Women's Boutique Boca Raton",
    "Designer Fashion Boca Raton",
    "Luxury Dresses Boca Raton",
    "Fashion Boutique Florida",
    "Women's Clothing Store Boca Raton",
  ],
  authors: [{ name: "Fancy James Boutique" }],
  creator: "Fancy James Boutique",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Fancy James Boutique",
    title: "Fancy James Boutique | Luxury Women's Fashion in Boca Raton, FL",
    description:
      "Curated designer collections, evening wear, and modern glamour at Boca Raton's premier luxury women's boutique.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fancy James Boutique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fancy James Boutique | Luxury Women's Fashion in Boca Raton, FL",
    description:
      "Curated designer collections, evening wear, and modern glamour at Boca Raton's premier luxury women's boutique.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Fancy James Boutique",
  image: `${siteUrl}/og-image.jpg`,
  url: siteUrl,
  telephone: "+1-561-717-8936",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "111 E Palmetto Park Rd",
    addressLocality: "Boca Raton",
    addressRegion: "FL",
    postalCode: "33432",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "12:00",
      closes: "17:00",
    },
  ],
  sameAs: [],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "482",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${poppins.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-luxury-black focus:text-ivory focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1 pb-16 md:pb-0">
          {children}
        </main>
        <SiteFooter />
        <MobileBottomNav />
        <BackToTop />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
