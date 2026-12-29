import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import CookieBanner from "@/components/common/CookieBanner";
import SmoothScroll from "@/components/common/SmoothScroll";
import FloatingEnquiryTab from "@/components/common/FloatingEnquiryTab";
import { LanguageProvider } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stthira.vercel.app"),
  title: {
    default: "ROVERA — 3-Acre Luxury Plotted Sanctuary | Devanahalli–Doddaballapura Road",
    template: "%s | ROVERA Sanctuary",
  },
  description:
    "ROVERA is an exclusive 3-acre boutique luxury plotted sanctuary on Devanahalli–Doddaballapura Road, North Bengaluru. Limited to 24 sovereign villa plots with double-height entrance gates and 100% underground utilities.",
  keywords: [
    "ROVERA",
    "ROVERA Sanctuary",
    "Luxury Plotted Development Bengaluru",
    "Devanahalli Villa Plots",
    "North Bengaluru Luxury Plots",
    "STRR Corridor Residential Land",
    "Boutique Plotted Enclave",
  ],
  authors: [{ name: "ROVERA" }],
  creator: "ROVERA",
  publisher: "ROVERA",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/images/rovera/rovera-logo-color.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "ROVERA — 3-Acre Luxury Plotted Sanctuary",
    description:
      "24 sovereign luxury villa plots across 3 landscaped acres in North Bengaluru. Where luxury finds its address.",
    siteName: "ROVERA",
    images: [
      {
        url: "/images/rovera/rovera-grand-double-height-gate.jpg",
        width: 1600,
        height: 900,
        alt: "ROVERA Monumental Gatehouse Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ROVERA — 3-Acre Luxury Plotted Sanctuary",
    description: "24 sovereign luxury villa plots across 3 landscaped acres on Devanahalli–Doddaballapura Road.",
    images: ["/images/rovera/rovera-grand-double-height-gate.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "ROVERA Sanctuary",
    alternateName: "ROVERA",
    url: "https://stthira.vercel.app",
    logo: "https://stthira.vercel.app/images/rovera/rovera-logo-color.png",
    description:
      "Exclusive 3-acre boutique luxury plotted sanctuary on Devanahalli–Doddaballapura Road, North Bengaluru.",
    foundingDate: "2026",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Devanahalli, Doddaballapura Main Rd, Kasaba Hobli, Shivapura",
      addressLocality: "Doddaballapur",
      addressRegion: "Karnataka",
      postalCode: "562163",
      addressCountry: "IN",
    },
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased selection:bg-black selection:text-white overflow-x-hidden`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full w-full max-w-full flex flex-col bg-white text-neutral-900 font-sans-clean overflow-x-hidden">
        <LanguageProvider>
          <SmoothScroll>
            <Header />
            <FloatingEnquiryTab />
            <main className="flex-1 w-full max-w-full overflow-x-hidden">{children}</main>
            <Footer />
            <CookieBanner />
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
