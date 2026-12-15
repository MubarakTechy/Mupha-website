import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE } from "@/lib/data/site";
import { businessJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/utils/seo";

const display = localFont({ src: "./fonts/fraunces-latin-wght-normal.woff2", weight: "100 900", variable: "--font-display", display: "swap" });
const sans = localFont({ src: "./fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Interior Designers in Abuja | Mupha Interior Design", template: "%s" },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  keywords: ["interior designers in Abuja", "gypsum ceiling installation Abuja", "POP ceiling designs Abuja", "interior finishing Nigeria", "TV wall design", "interior partitioning", "soundproofing Abuja"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#F8F6F0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-warmred focus:px-4 focus:py-3 focus:text-ivory">Skip to content</a>
        <JsonLd data={[businessJsonLd(), organizationJsonLd(), websiteJsonLd()]} />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
