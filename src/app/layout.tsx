import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";
import "./globals.css";

const display = localFont({ src: "../fonts/familjen.woff2", weight: "400 700", variable: "--font-display", display: "swap" });
const text = localFont({ src: "../fonts/onest.woff2", weight: "300 800", variable: "--font-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Business Support and Software`, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
};

export const viewport: Viewport = { themeColor: "#dceefb" };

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
      areaServed: { "@type": "Country", name: "United States" },
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email, areaServed: "US", availableLanguage: "English" },
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: SITE.url, publisher: { "@id": `${SITE.url}/#organization` } },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd data={organization} />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
