import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BusinessJsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Ferrari & Exotic Car Specialist in Beverly Hills, CA · ${site.name}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  category: "automotive",
  other: {
    "geo.region": "US-CA",
    "geo.placename": "Beverly Hills",
    "geo.position": "34.0736;-118.4004",
    ICBM: "34.0736, -118.4004",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="relative flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 bg-charcoal px-5 py-3.5 label text-ivory transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <BusinessJsonLd />
      </body>
    </html>
  );
}
