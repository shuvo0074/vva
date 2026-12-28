import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { Backdrop } from "@/components/Backdrop";
import { Cursor } from "@/components/Cursor";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { RouteTransition } from "@/components/motion/RouteTransition";
import { SITE } from "@/data/site";
import { DECK_SCRIPT } from "@/lib/deck";
import "./globals.css";

const manrope = localFont({ src: "../fonts/manrope.woff2", weight: "300 800", variable: "--font", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | People, Software and AI`, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
};

export const viewport: Viewport = { themeColor: "#0a0f2e" };

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: SITE.shortName,
      url: SITE.url,
      logo: `${SITE.url}/logo.png`,
      email: SITE.email,
      description: SITE.description,
      areaServed: SITE.regions,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email, availableLanguage: "English" },
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: SITE.url, publisher: { "@id": `${SITE.url}/#organization` } },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" className={manrope.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: DECK_SCRIPT }} />
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style></noscript>
        <MotionProvider>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd data={organization} />
        <Backdrop />
        <Header />
        <main id="main" className="dark" tabIndex={-1}><RouteTransition>{children}</RouteTransition></main>
        <Footer />
        <Dock />
        </MotionProvider>
        <Cursor />
        <Analytics />
      </body>
    </html>
  );
}
